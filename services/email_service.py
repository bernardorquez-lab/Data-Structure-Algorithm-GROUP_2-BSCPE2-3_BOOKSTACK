import os
import ssl
import smtplib
import sqlite3
import threading
import time
from contextlib import contextmanager
from datetime import date, datetime, timedelta, timezone
from email.message import EmailMessage
from email.utils import formataddr
from pathlib import Path
from flask import render_template


TIME_ZONE = timezone(timedelta(hours=8), name="Asia/Manila")
PROJECT_ROOT = Path(__file__).resolve().parent.parent


def _load_env_file():
    env_path = PROJECT_ROOT / ".env"
    if not env_path.is_file():
        return
    allowed_keys = {
        "BOOKSTACK_GMAIL_ADDRESS",
        "BOOKSTACK_GMAIL_APP_PASSWORD",
        "BOOKSTACK_EMAIL_DB",
    }
    for raw_line in env_path.read_text(encoding="utf-8-sig").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#"):
            continue
        if line.startswith("export "):
            line = line[7:].strip()
        if "=" not in line:
            continue
        key, value = line.split("=", 1)
        key, value = key.strip(), value.strip()
        if key not in allowed_keys or key in os.environ:
            continue
        if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
            value = value[1:-1]
        else:
            value = value.split("#", 1)[0].strip()
        os.environ[key] = value


_load_env_file()
DATABASE_PATH = Path(os.environ.get("BOOKSTACK_EMAIL_DB", PROJECT_ROOT / "instance" / "bookstack_emails.sqlite3"))
DAILY_FINE = 5
_scheduler_lock = threading.Lock()
_scheduler_started = False


def _connect():
    DATABASE_PATH.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DATABASE_PATH, timeout=20)
    connection.row_factory = sqlite3.Row
    return connection


@contextmanager
def _database():
    connection = _connect()
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


def initialize_email_database():
    with _database() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS email_transactions (
                transaction_id TEXT PRIMARY KEY,
                book_id TEXT NOT NULL DEFAULT '',
                book_title TEXT NOT NULL,
                borrower_name TEXT NOT NULL,
                borrower_email TEXT NOT NULL,
                borrow_date TEXT NOT NULL,
                borrow_time TEXT NOT NULL DEFAULT '',
                due_date TEXT NOT NULL,
                return_date TEXT NOT NULL DEFAULT '',
                return_time TEXT NOT NULL DEFAULT '',
                fine_amount REAL NOT NULL DEFAULT 0,
                paid INTEGER NOT NULL DEFAULT 0,
                return_email_sent INTEGER NOT NULL DEFAULT 0,
                last_reminder_date TEXT NOT NULL DEFAULT '',
                last_attempt_date TEXT NOT NULL DEFAULT ''
            )
            """
        )
        columns = {row["name"] for row in connection.execute("PRAGMA table_info(email_transactions)")}
        migrations = {
            "return_time": "TEXT NOT NULL DEFAULT ''",
            "fine_amount": "REAL NOT NULL DEFAULT 0",
            "paid": "INTEGER NOT NULL DEFAULT 0",
            "return_email_sent": "INTEGER NOT NULL DEFAULT 0",
        }
        for column, definition in migrations.items():
            if column not in columns:
                connection.execute(f"ALTER TABLE email_transactions ADD COLUMN {column} {definition}")


def _record_from_payload(payload):
    if not isinstance(payload, dict):
        return None
    transaction_id = str(payload.get("id", payload.get("transaction_id", ""))).strip()
    book_id = str(payload.get("bookId", payload.get("book_id", ""))).strip()
    book_title = str(payload.get("bookTitle", payload.get("book_title", ""))).strip()
    borrower_name = str(payload.get("name", payload.get("borrower_name", ""))).strip()
    borrower_email = str(payload.get("email", payload.get("borrower_email", ""))).strip()
    borrow_date = str(payload.get("borrowDate", payload.get("borrow_date", ""))).strip()
    borrow_time = str(payload.get("borrowTime", payload.get("borrow_time", ""))).strip()
    due_date = str(payload.get("dueDate", payload.get("due_date", ""))).strip()
    return_date = str(payload.get("returnDate", payload.get("return_date", "")) or "").strip()
    return_time = str(payload.get("returnTime", payload.get("return_time", "")) or "").strip()
    try:
        fine_amount = float(payload.get("fine", payload.get("fine_amount", 0)) or 0)
    except (TypeError, ValueError):
        fine_amount = 0
    paid = bool(payload.get("paid", False))

    if not all((transaction_id, book_title, borrower_name, borrow_date, due_date)):
        return None
    if "@" not in borrower_email or borrower_email.startswith("@") or borrower_email.endswith("@"):
        return None
    return {
        "transaction_id": transaction_id,
        "book_id": book_id,
        "book_title": book_title,
        "borrower_name": borrower_name,
        "borrower_email": borrower_email,
        "borrow_date": borrow_date,
        "borrow_time": borrow_time,
        "due_date": due_date,
        "return_date": return_date,
        "return_time": return_time,
        "fine_amount": fine_amount,
        "paid": paid,
    }


def _upsert_record(connection, record):
    connection.execute(
        """
        INSERT INTO email_transactions (
            transaction_id, book_id, book_title, borrower_name, borrower_email,
            borrow_date, borrow_time, due_date, return_date, return_time, fine_amount, paid
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(transaction_id) DO UPDATE SET
            book_id=excluded.book_id,
            book_title=excluded.book_title,
            borrower_name=excluded.borrower_name,
            borrower_email=excluded.borrower_email,
            borrow_date=excluded.borrow_date,
            borrow_time=excluded.borrow_time,
            due_date=excluded.due_date,
            return_date=excluded.return_date,
            return_time=excluded.return_time,
            fine_amount=excluded.fine_amount,
            paid=excluded.paid
        """,
        (
            record["transaction_id"], record["book_id"], record["book_title"],
            record["borrower_name"], record["borrower_email"], record["borrow_date"],
            record["borrow_time"], record["due_date"], record["return_date"],
            record["return_time"], record["fine_amount"], int(record["paid"]),
        ),
    )


def sync_transactions(payload_records):
    initialize_email_database()
    synced = 0
    with _database() as connection:
        for payload in payload_records:
            if not isinstance(payload, dict):
                continue
            record = _record_from_payload(payload)
            if record is None:
                continue
            _upsert_record(connection, record)
            synced += 1
    return {"ok": True, "synced": synced}


def _plain_body(email_type, data):
    if email_type == "receipt":
        return (
            f"Borrowing receipt\nTransaction: {data['transaction_id']}\nBook: {data['book_title']}\n"
            f"Borrowed: {data['borrow_date']} {data['borrow_time']}\nDue date: {data['due_date']}\n"
            f"Overdue fine: ₱{DAILY_FINE} per day."
        )
    if email_type == "due":
        return (
            f"Book due today: {data['book_title']}\nTransaction: {data['transaction_id']}\n"
            f"Due date: {data['due_date']}\nOverdue fine: ₱{DAILY_FINE} per day."
        )
    if email_type == "return":
        return (
            f"Book return confirmation\nTransaction: {data['transaction_id']}\nBook: {data['book_title']}\n"
            f"Returned: {data['return_date']} {data['return_time']}\nFine: ₱{data['fine_amount']}\n"
            f"Payment status: {data['payment_status']}"
        )
    return (
        f"Overdue book: {data['book_title']}\nTransaction: {data['transaction_id']}\n"
        f"Due date: {data['due_date']}\nDays overdue: {data['overdue_days']}\n"
        f"Estimated fine: ₱{data['estimated_fine']}\nThe fine accrues at ₱{DAILY_FINE} per day."
    )


def send_notification(app, email_type, record, today=None):
    sender = os.environ.get("BOOKSTACK_GMAIL_ADDRESS", "").strip()
    app_password = os.environ.get("BOOKSTACK_GMAIL_APP_PASSWORD", "").replace(" ", "")
    if not sender or not app_password:
        raise RuntimeError("Set BOOKSTACK_GMAIL_ADDRESS and BOOKSTACK_GMAIL_APP_PASSWORD to enable Gmail sending.")

    today = today or datetime.now(TIME_ZONE).date()
    due_date = date.fromisoformat(record["due_date"])
    overdue_days = max(0, (today - due_date).days)
    data = {
        "transaction_id": record["transaction_id"],
        "book_title": record["book_title"],
        "borrower_name": record["borrower_name"],
        "borrow_date": record["borrow_date"],
        "borrow_time": record["borrow_time"],
        "due_date": record["due_date"],
        "overdue_days": overdue_days,
        "estimated_fine": overdue_days * DAILY_FINE,
        "daily_fine": DAILY_FINE,
        "return_date": record.get("return_date", ""),
        "return_time": record.get("return_time", ""),
        "fine_amount": record.get("fine_amount", 0),
        "payment_status": "Paid" if record.get("paid") else ("Not required" if not record.get("fine_amount") else "Unpaid"),
    }
    subjects = {
        "receipt": "Borrowing receipt | BookStack Public Library",
        "return": "Book return confirmation | BookStack Public Library",
        "due": "Reminder: your BookStack book is due today",
        "overdue": "Overdue reminder: please return your BookStack book",
    }
    with app.app_context():
        html_body = render_template("email_notifications.html", email_type=email_type, **data)

    message = EmailMessage()
    message["Subject"] = subjects[email_type]
    message["From"] = formataddr(("BookStack.", sender))
    message["To"] = record["borrower_email"]
    message.set_content(_plain_body(email_type, data))
    message.add_alternative(html_body, subtype="html")

    with smtplib.SMTP("smtp.gmail.com", 587, timeout=25) as smtp:
        smtp.ehlo()
        smtp.starttls(context=ssl.create_default_context())
        smtp.ehlo()
        smtp.login(sender, app_password)
        smtp.send_message(message)
    return True


def register_borrow(app, payload):
    initialize_email_database()
    record = _record_from_payload(payload)
    if record is None:
        return {"ok": False, "error": "Check that the full name, email address, selected book, transaction ID, borrow date, and due date are valid."}
    with _database() as connection:
        cursor = connection.execute(
            """
            INSERT OR IGNORE INTO email_transactions (
                transaction_id, book_id, book_title, borrower_name, borrower_email,
                borrow_date, borrow_time, due_date, return_date
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                record["transaction_id"], record["book_id"], record["book_title"],
                record["borrower_name"], record["borrower_email"], record["borrow_date"],
                record["borrow_time"], record["due_date"], record["return_date"],
            ),
        )
        created = cursor.rowcount == 1
    if not created:
        return {"ok": True, "email_sent": False, "duplicate": True}
    try:
        send_notification(app, "receipt", record)
        return {"ok": True, "email_sent": True}
    except Exception:
        app.logger.exception("Could not send borrowing receipt for %s", record["transaction_id"])
        return {"ok": True, "email_sent": False}


def register_return(app, payload):
    initialize_email_database()
    record = _record_from_payload(payload)
    if record is None or not record["return_date"]:
        return {"ok": False, "error": "A complete returned transaction is required."}
    with _database() as connection:
        connection.execute("BEGIN IMMEDIATE")
        existing = connection.execute(
            "SELECT return_email_sent FROM email_transactions WHERE transaction_id=?",
            (record["transaction_id"],),
        ).fetchone()
        already_sent = bool(existing and existing["return_email_sent"])
        _upsert_record(connection, record)
    if already_sent:
        return {"ok": True, "email_sent": True, "duplicate": True}
    try:
        send_notification(app, "return", record)
        with _database() as connection:
            connection.execute(
                "UPDATE email_transactions SET return_email_sent=1 WHERE transaction_id=?",
                (record["transaction_id"],),
            )
        return {"ok": True, "email_sent": True}
    except Exception:
        app.logger.exception("Could not send return confirmation for %s", record["transaction_id"])
        return {"ok": True, "email_sent": False}


def send_due_reminders(app):
    if not os.environ.get("BOOKSTACK_GMAIL_ADDRESS") or not os.environ.get("BOOKSTACK_GMAIL_APP_PASSWORD"):
        return 0
    initialize_email_database()
    today = datetime.now(TIME_ZONE).date()
    today_string = today.isoformat()
    with _database() as connection:
        connection.execute("BEGIN IMMEDIATE")
        rows = connection.execute(
            """
            SELECT * FROM email_transactions
            WHERE return_date='' AND due_date<=? AND last_attempt_date<>?
            """,
            (today_string, today_string),
        ).fetchall()
        for row in rows:
            connection.execute(
                "UPDATE email_transactions SET last_attempt_date=? WHERE transaction_id=?",
                (today_string, row["transaction_id"]),
            )

    sent_count = 0
    for row in rows:
        record = dict(row)
        email_type = "due" if record["due_date"] == today_string else "overdue"
        try:
            send_notification(app, email_type, record, today=today)
            with _database() as connection:
                connection.execute(
                    "UPDATE email_transactions SET last_reminder_date=? WHERE transaction_id=?",
                    (today_string, record["transaction_id"]),
                )
            sent_count += 1
        except Exception:
            app.logger.exception("Could not send %s reminder for %s", email_type, record["transaction_id"])
    return sent_count


def start_reminder_scheduler(app, interval_seconds=60):
    global _scheduler_started
    with _scheduler_lock:
        if _scheduler_started:
            return
        _scheduler_started = True

    def run_scheduler():
        while True:
            try:
                send_due_reminders(app)
            except Exception:
                app.logger.exception("BookStack email reminder scheduler failed")
            time.sleep(interval_seconds)

    threading.Thread(target=run_scheduler, name="bookstack-email-reminders", daemon=True).start()

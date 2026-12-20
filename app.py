
from flask import Flask, jsonify, render_template, request

from services.borrow_validation import validate_borrow_request
from services.contact_validation import PHONE_COUNTRIES
from services.email_service import register_borrow, register_return, start_reminder_scheduler, sync_transactions

app = Flask(__name__)


@app.before_request
def ensure_email_reminder_scheduler():
    start_reminder_scheduler(app)


@app.route("/")
@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


@app.route("/borrow-book")
def borrow_book():
    return render_template("borrow_book.html", phone_countries=PHONE_COUNTRIES)


@app.route("/return-book")
def return_book():
    return render_template("return_book.html")


@app.route("/book-stack")
def book_stack():
    return render_template("book_stack.html")


@app.route("/process-book")
def process_book():
    return render_template("process_book.html")


@app.route("/history")
def history():
    return render_template("history.html")


@app.route("/books")
def books():
    return render_template("books.html")


@app.route("/about")
def about():
    return render_template("about.html")


@app.post("/api/email/borrow")
def email_borrow():
    payload = request.get_json(silent=True) or {}
    error = validate_borrow_request(payload)
    if error:
        return jsonify({"ok": False, "error": error}), 400
    result = register_borrow(app, payload)
    return jsonify(result), (200 if result.get("ok") else 400)


@app.post("/api/email/return")
def email_return():
    payload = request.get_json(silent=True) or {}
    result = register_return(app, payload)
    return jsonify(result), (200 if result.get("ok") else 400)


@app.post("/api/email/sync")
def email_sync():
    payload = request.get_json(silent=True) or {}
    records = payload.get("records", [])
    if not isinstance(records, list):
        return jsonify({"ok": False, "error": "Records must be a list."}), 400
    return jsonify(sync_transactions(records))


if __name__ == "__main__":
    start_reminder_scheduler(app)
    app.run(host="0.0.0.0", port=5000, debug=False)

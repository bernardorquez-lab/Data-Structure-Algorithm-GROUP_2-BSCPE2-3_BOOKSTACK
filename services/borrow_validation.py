import re
from datetime import date

from services.contact_validation import PHONE_COUNTRIES, validate_contact


EMAIL_PATTERN = re.compile(
    r"^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+"
    r"[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$"
)
NAME_PUNCTUATION = set(" .'-’")


def validate_borrow_request(payload):
    if not isinstance(payload, dict):
        return "Borrow request data is missing. Refresh the page and try again."

    name = str(payload.get("name") or payload.get("borrower_name") or "").strip()
    if not name:
        return "Please enter the borrower's full name."
    if (
        len(name) < 2
        or len(name) > 100
        or not any(character.isalpha() for character in name)
        or not all(character.isalpha() or character in NAME_PUNCTUATION for character in name)
    ):
        return "Please enter a valid full name (2–100 characters; use letters and common name punctuation)."

    email = str(payload.get("email") or payload.get("borrower_email") or "").strip()
    local_part = email.split("@", 1)[0] if "@" in email else ""
    if not email:
        return "Please enter the borrower's email address."
    if (
        len(email) > 254
        or not EMAIL_PATTERN.fullmatch(email)
        or local_part.startswith(".")
        or local_part.endswith(".")
        or ".." in local_part
    ):
        return "Please enter a valid email address, for example name@example.com."

    country_key = str(payload.get("contactCountry") or "")
    if country_key not in PHONE_COUNTRIES:
        return "Please choose a country for the contact number."
    contact_number = str(payload.get("contactNumber") or "")
    if not contact_number:
        return "Please enter a contact number for the selected country."
    valid_contact, contact_error = validate_contact(country_key, contact_number)
    if not valid_contact:
        return contact_error

    transaction_id = str(payload.get("id") or payload.get("transaction_id") or "").strip()
    if not transaction_id:
        return "The transaction reference is missing. Refresh the page and try again."

    book_id = str(payload.get("bookId") or payload.get("book_id") or "").strip()
    book_title = str(payload.get("bookTitle") or payload.get("book_title") or "").strip()
    if not book_id or not book_title:
        return "Please select a book from the catalog before confirming the borrow request."

    borrow_date = str(payload.get("borrowDate") or payload.get("borrow_date") or "").strip()
    due_date = str(payload.get("dueDate") or payload.get("due_date") or "").strip()
    if not borrow_date or not due_date:
        return "The borrow date and due date are required. Refresh the page and try again."
    try:
        date.fromisoformat(borrow_date)
        date.fromisoformat(due_date)
    except ValueError:
        return "The borrow date or due date is invalid. Refresh the page and try again."

    return ""

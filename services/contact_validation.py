import re


PHONE_COUNTRIES = {
    "ph": {
        "name": "Philippines",
        "dial_code": "+63",
        "digits": 11,
        "pattern": r"09\d{9}",
        "example": "09123456789",
        "hint": "Use 11 digits starting with 09.",
        "strip_trunk": True,
    },
    "us": {
        "name": "United States",
        "dial_code": "+1",
        "digits": 10,
        "pattern": r"[2-9]\d{2}[2-9]\d{6}",
        "example": "2025550123",
        "hint": "Use 10 digits in US format.",
        "strip_trunk": False,
    },
    "ca": {
        "name": "Canada",
        "dial_code": "+1",
        "digits": 10,
        "pattern": r"[2-9]\d{2}[2-9]\d{6}",
        "example": "4165550123",
        "hint": "Use 10 digits in Canadian format.",
        "strip_trunk": False,
    },
    "gb": {
        "name": "United Kingdom",
        "dial_code": "+44",
        "digits": 11,
        "pattern": r"07(?:[1-5]|[7-9])\d{8}",
        "example": "07123456789",
        "hint": "Use 11 digits starting with a UK mobile prefix (071–075 or 077–079).",
        "strip_trunk": True,
    },
    "in": {
        "name": "India",
        "dial_code": "+91",
        "digits": 10,
        "pattern": r"[6-9]\d{9}",
        "example": "9876543210",
        "hint": "Use 10 digits starting with 6, 7, 8, or 9.",
        "strip_trunk": False,
    },
    "jp": {
        "name": "Japan",
        "dial_code": "+81",
        "digits": 11,
        "pattern": r"0(?:60|70|80|90)\d{8}",
        "example": "09012345678",
        "hint": "Use 11 digits starting with 060, 070, 080, or 090.",
        "strip_trunk": True,
    },
    "au": {
        "name": "Australia",
        "dial_code": "+61",
        "digits": 10,
        "pattern": r"04\d{8}",
        "example": "0412345678",
        "hint": "Use 10 digits starting with 04.",
        "strip_trunk": True,
    },
    "sg": {
        "name": "Singapore",
        "dial_code": "+65",
        "digits": 8,
        "pattern": r"[89]\d{7}",
        "example": "91234567",
        "hint": "Use 8 digits starting with 8 or 9.",
        "strip_trunk": False,
    },
    "ae": {
        "name": "United Arab Emirates",
        "dial_code": "+971",
        "digits": 10,
        "pattern": r"05\d{8}",
        "example": "0501234567",
        "hint": "Use 10 digits starting with 05.",
        "strip_trunk": True,
    },
    "sa": {
        "name": "Saudi Arabia",
        "dial_code": "+966",
        "digits": 10,
        "pattern": r"05\d{8}",
        "example": "0512345678",
        "hint": "Use 10 digits starting with 05.",
        "strip_trunk": True,
    },
}


def validate_contact(country_key, contact_number):
    country = PHONE_COUNTRIES.get(str(country_key or ""))
    if country is None:
        return False, "Choose a supported country."

    number = str(contact_number or "")
    if not re.fullmatch(country["pattern"], number):
        return False, f"Enter a valid {country['name']} mobile number. {country['hint']}"

    return True, ""

"""Input validation for CampusGear Equipment Loan Request Checker."""

import re

MIN_QTY = 1
MAX_QTY = 3
MIN_DAYS = 1
MAX_DAYS = 7
VALID_STATUSES = {"online", "offline"}
ID_PATTERN = re.compile(r"^[A-Za-z0-9_-]{3,20}$")


def parse_positive_int(value):
    """Parse an integer value strictly, rejecting booleans, floats, and decimal strings."""
    if isinstance(value, bool):
        return None
    if isinstance(value, int):
        return value
    if isinstance(value, str):
        cleaned = value.strip()
        if not re.fullmatch(r"-?\d+", cleaned):
            return None
        return int(cleaned)
    return None


def validate_request(payload: dict) -> tuple[bool, dict | None, str | None, str | None]:
    """
    Validate raw loan request payload.
    Returns: (is_valid, normalized_data, error_code, error_message)
    """
    if not isinstance(payload, dict):
        return False, None, "invalid_payload", "Request payload must be a JSON object."

    request_id = payload.get("request_id", "")
    if not isinstance(request_id, str) or not ID_PATTERN.match(request_id.strip()):
        return False, None, "invalid_request_id", "request_id must be 3-20 alphanumeric/dash/underscore characters."

    student_code = payload.get("student_code", "")
    if not isinstance(student_code, str) or not ID_PATTERN.match(student_code.strip()):
        return False, None, "invalid_student_code", "student_code must be 3-20 alphanumeric/dash/underscore characters."

    qty = parse_positive_int(payload.get("quantity"))
    if qty is None or qty < MIN_QTY or qty > MAX_QTY:
        return False, None, "invalid_quantity", f"Quantity must be an integer between {MIN_QTY} and {MAX_QTY}."

    days = parse_positive_int(payload.get("days"))
    if days is None or days < MIN_DAYS or days > MAX_DAYS:
        return False, None, "invalid_days", f"Loan duration must be an integer between {MIN_DAYS} and {MAX_DAYS} days."

    system_status = str(payload.get("system_status", "online")).strip().lower()
    if system_status not in VALID_STATUSES:
        return False, None, "invalid_status", "system_status must be 'online' or 'offline'."

    normalized = {
        "request_id": request_id.strip().upper(),
        "student_code": student_code.strip().upper(),
        "quantity": qty,
        "days": days,
        "system_status": system_status,
    }
    return True, normalized, None, None

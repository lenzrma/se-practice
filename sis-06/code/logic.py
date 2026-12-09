"""Core business logic for CampusGear Equipment Loan Request Checker."""

INITIAL_STOCK = 10


def evaluate_loan(
    normalized: dict,
    submitted_ids: set[str],
    available_stock: int = INITIAL_STOCK,
) -> dict:
    """
    Evaluate a validated loan request against system status, duplicate IDs, and stock.
    Does not mutate submitted_ids; caller decides whether to record approved/seen IDs.
    """
    req_id = normalized["request_id"]
    qty = normalized["quantity"]
    days = normalized["days"]
    status = normalized["system_status"]

    if status == "offline":
        return {
            "status": "ERROR",
            "code": "service_unavailable",
            "request_id": req_id,
            "message": "Equipment catalog is offline for maintenance.",
            "remaining_stock": available_stock,
        }

    if req_id in submitted_ids:
        return {
            "status": "REJECTED",
            "code": "duplicate_request",
            "request_id": req_id,
            "message": f"Request {req_id} has already been submitted.",
            "remaining_stock": available_stock,
        }

    if qty > available_stock:
        return {
            "status": "REJECTED",
            "code": "insufficient_stock",
            "request_id": req_id,
            "message": f"Requested {qty} item(s), but only {available_stock} available.",
            "remaining_stock": available_stock,
        }

    new_stock = available_stock - qty
    return {
        "status": "APPROVED",
        "code": "approved",
        "request_id": req_id,
        "message": f"Loan approved for {qty} item(s) for {days} day(s).",
        "remaining_stock": new_stock,
    }

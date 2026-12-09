"""User-facing CLI and output formatting for CampusGear Equipment Loan Request Checker."""

import argparse
import json
import sys

from logic import INITIAL_STOCK, evaluate_loan
from validate import validate_request


def format_result(result: dict) -> str:
    """Format a decision dictionary into a human-readable line."""
    status = result["status"]
    code = result["code"]
    msg = result["message"]
    stock = result.get("remaining_stock", INITIAL_STOCK)
    return f"[{status}] ({code}) {msg} | Remaining stock: {stock}"


def process_request(
    payload: dict,
    submitted_ids: set[str] | None = None,
    available_stock: int = INITIAL_STOCK,
) -> tuple[dict, set[str], int]:
    """Run validation -> logic -> state update for one request."""
    seen = set(submitted_ids) if submitted_ids is not None else set()
    ok, normalized, err_code, err_msg = validate_request(payload)
    if not ok:
        result = {
            "status": "REJECTED",
            "code": err_code,
            "request_id": str(payload.get("request_id", "")) if isinstance(payload, dict) else "",
            "message": err_msg,
            "remaining_stock": available_stock,
        }
        return result, seen, available_stock

    result = evaluate_loan(normalized, seen, available_stock)
    if result["status"] == "APPROVED":
        seen.add(normalized["request_id"])
        available_stock = result["remaining_stock"]
    return result, seen, available_stock


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="CampusGear Equipment Loan Request Checker")
    parser.add_argument("--request-id", required=True, help="Unique request ID (e.g. REQ-101)")
    parser.add_argument("--student-code", required=True, help="Student code (e.g. ST-01)")
    parser.add_argument("--quantity", required=True, help="Number of items (1-3)")
    parser.add_argument("--days", required=True, help="Loan duration in days (1-7)")
    parser.add_argument("--system-status", default="online", help="Catalog status: online or offline")
    parser.add_argument("--seen-ids", default="", help="Comma-separated already submitted request IDs")
    parser.add_argument("--stock", type=int, default=INITIAL_STOCK, help="Current available stock")
    parser.add_argument("--json", action="store_true", help="Print JSON output")
    args = parser.parse_args(argv)

    seen = {s.strip() for s in args.seen_ids.split(",") if s.strip()}
    payload = {
        "request_id": args.request_id,
        "student_code": args.student_code,
        "quantity": args.quantity,
        "days": args.days,
        "system_status": args.system_status,
    }
    result, _, _ = process_request(payload, seen, args.stock)
    if args.json:
        print(json.dumps(result, ensure_ascii=False))
    else:
        print(format_result(result))
    return 0


if __name__ == "__main__":
    sys.exit(main())

"""Eight-case common test suite (T1-T8) for CampusGear Equipment Loan Request Checker."""

import sys
from output import process_request

CASES = [
    ("T1", "normal", {"request_id": "REQ-101", "student_code": "ST-01", "quantity": 2, "days": 3, "system_status": "online"}, set(), "APPROVED", "approved"),
    ("T2", "boundary", {"request_id": "REQ-102", "student_code": "ST-02", "quantity": 1, "days": 1, "system_status": "online"}, set(), "APPROVED", "approved"),
    ("T3", "boundary", {"request_id": "REQ-103", "student_code": "ST-03", "quantity": 3, "days": 7, "system_status": "online"}, set(), "APPROVED", "approved"),
    ("T4", "invalid", {"request_id": "REQ-104", "student_code": "ST-04", "quantity": 0, "days": 3, "system_status": "online"}, set(), "REJECTED", "invalid_quantity"),
    ("T5", "invalid", {"request_id": "REQ-105", "student_code": "ST-05", "quantity": "2.5", "days": 3, "system_status": "online"}, set(), "REJECTED", "invalid_quantity"),
    ("T6", "invalid", {"request_id": "REQ-106", "student_code": "ST-06", "quantity": 2, "days": 8, "system_status": "online"}, set(), "REJECTED", "invalid_days"),
    ("T7", "repeated", {"request_id": "REQ-101", "student_code": "ST-01", "quantity": 2, "days": 3, "system_status": "online"}, {"REQ-101"}, "REJECTED", "duplicate_request"),
    ("T8", "error", {"request_id": "REQ-108", "student_code": "ST-08", "quantity": 1, "days": 2, "system_status": "offline"}, set(), "ERROR", "service_unavailable"),
]


def main() -> int:
    passed = 0
    for tid, cat, payload, seen, exp_status, exp_code in CASES:
        res, _, _ = process_request(payload, seen, 10)
        ok = (res["status"] == exp_status and res["code"] == exp_code)
        verdict = "PASS" if ok else "FAIL"
        if ok:
            passed += 1
        print(f"{tid} [{cat}] -> {verdict} | observed={res['status']}:{res['code']} ({res['message']})")
    print(f"Summary: {passed}/{len(CASES)} PASS")
    return 0 if passed == len(CASES) else 1


if __name__ == "__main__":
    sys.exit(main())

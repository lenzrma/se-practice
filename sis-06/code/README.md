# CampusGear — Equipment Loan Request Checker

Python 3 standard-library CLI for validating student equipment loan requests.

## Structure
- `validate.py` — input validation and normalization (`validate_request`)
- `logic.py` — core approval/rejection rules (`evaluate_loan`)
- `output.py` — CLI entry point and user-facing formatting (`process_request`, `format_result`)
- `test_suite.py` — automated 8-case suite (T1–T8)

## Build and Run

No third-party dependencies are required (Python 3.10+ standard library only).

```bash
cd sis-06/code
python3 output.py --request-id REQ-101 --student-code ST-01 --quantity 2 --days 3 --system-status online
python3 test_suite.py
```

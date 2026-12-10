# SIS #06 — Report

**Name:** Ashimkhan Kuralay
**Group:** Monday practice group from 18:00 to 19:00
**Date:** 2026-12-10

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | CampusGear — validates student club equipment loan requests against stock, duration, and duplicate rules. |
| The feature (one line) | Evaluate a single equipment loan request (`request_id`, `student_code`, `quantity`, `days`, `system_status`) and return approval, rejection, or maintenance error. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | Python 3.11.2 (standard library only, CLI) |
| Low-code platform and plan | Google Sheets (free Google account) |
| Assistant (tool) | Gemini |
| Exact model (with its version, or `not displayed`) | Gemini 2.5 Pro |
| Environment (OS, browser, editor, runtime versions) | macOS, Chrome, VS Code, Python 3.11.2 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

Student club coordinators and student members use CampusGear to process short-term equipment loan requests for fictional media kits. Currently, coordinators check paper or chat requests manually, which leads to double-submitted request IDs, loans exceeding the seven-day club limit, non-integer item counts, and confusion when the equipment desk is closed for maintenance.

This feature evaluates a single equipment loan request using five inputs: a unique `request_id`, a `student_code`, a requested `quantity` of items, a loan duration in `days`, and the current `system_status`. It validates that identifiers follow the allowed three-to-twenty-character alphanumeric format, ensures `quantity` is a whole integer from one to three, ensures `days` is a whole integer from one to seven, rejects duplicate `request_id` submissions, checks whether requested items fit within the available stock of ten units, and returns a maintenance error when `system_status` is offline.

In scope are deterministic input validation, duplicate detection against previously submitted request IDs, stock sufficiency checks, and structured status/message feedback across both the Python CLI and Google Sheets implementations. Out of scope are user authentication, payment processing, real student records, database persistence across sessions, email notifications, and multi-item shopping carts. All data used in testing and demonstrations is strictly fictional.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid request (`REQ-101`, `ST-01`, `quantity=2`, `days=3`, `system_status=online`) returns `APPROVED` with `approved` and remaining stock `8`. | normal | Run CLI / Sheets row and verify status `APPROVED` and remaining stock `8`. |
| AC2 | Boundary values (`quantity=1, days=1` and `quantity=3, days=7`) are accepted with `APPROVED`. | normal | Run T2 and T3 and verify both return `APPROVED`. |
| AC3 | Non-integer or out-of-range `quantity` (`0`, `2.5`, `-5`) or `days` (`8`) returns `REJECTED` with `invalid_quantity` or `invalid_days` and leaves stock unchanged. | invalid input | Run T4, T5, T6 and confirm `REJECTED` and stock stays `10`. |
| AC4 | Submitting an already-seen `request_id` (`REQ-101`) returns `REJECTED` with `duplicate_request` and leaves stock unchanged. | invalid input | Run T7 with `REQ-101` in seen IDs and verify `duplicate_request`. |
| AC5 | When `system_status` is `offline`, the feature returns `ERROR` with `service_unavailable` and `Equipment catalog is offline for maintenance.` | failure | Run T8 with `system_status=offline` and verify `ERROR:service_unavailable`. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `request_id` (string, 3–20 chars `[A-Za-z0-9_-]`), `student_code` (string, 3–20 chars `[A-Za-z0-9_-]`), `quantity` (strict integer `1..3`), `days` (strict integer `1..7`), `system_status` (`online` or `offline`). |
| Outputs | `status` (`APPROVED`, `REJECTED`, `ERROR`), `code` (`approved`, `invalid_request_id`, `invalid_student_code`, `invalid_quantity`, `invalid_days`, `invalid_status`, `duplicate_request`, `insufficient_stock`, `service_unavailable`), `message` (human-readable text), `remaining_stock` (integer). |
| Rules | 1. Validate all input types and ranges first. 2. If `system_status == "offline"`, return `ERROR:service_unavailable`. 3. If normalized `request_id` already exists in submitted IDs, return `REJECTED:duplicate_request`. 4. If `quantity > available_stock`, return `REJECTED:insufficient_stock`. 5. Otherwise return `APPROVED:approved` and deduct `quantity` from `available_stock`. |
| Error feedback | Clear reason code and message stating the exact violated rule (e.g., `Quantity must be an integer between 1 and 3.`, `Equipment catalog is offline for maintenance.`). |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | `REQ-101, ST-01, quantity=2, days=3, system_status=online` | `APPROVED:approved` — `Loan approved for 2 item(s) for 3 day(s).` |
| 2 | `REQ-105, ST-05, quantity=2.5, days=3, system_status=online` | `REJECTED:invalid_quantity` — `Quantity must be an integer between 1 and 3.` |
| 3 | `REQ-108, ST-08, quantity=1, days=2, system_status=offline` | `ERROR:service_unavailable` — `Equipment catalog is offline for maintenance.` |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validate.py: validate_request` | Validates types, regex patterns, strict integer parsing, and normalizes IDs. |
| Core logic | `code/logic.py: evaluate_loan` | Applies maintenance status, duplicate ID, stock sufficiency, and approval rules. |
| User-facing output | `code/output.py: process_request, format_result` | Parses CLI arguments, calls validation and logic, updates state, and formats output. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
python3 output.py --request-id REQ-101 --student-code ST-01 --quantity 2 --days 3 --system-status online
python3 test_suite.py
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

`evidence/code-demo.png` shows the terminal output of running `python3 output.py` and `python3 test_suite.py` in `sis-06/code/`, displaying all eight test cases (T1–T8) passing after the final fixes.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | decision | Chose Python standard library CLI with zero third-party packages and separated `validate.py`, `logic.py`, and `output.py`. | Eliminates dependency supply-chain risks and keeps validation, business rules, and I/O independently testable. |
| 2 | prompt | Asked Gemini 2.5 Pro to generate `validate.py`, `logic.py`, `output.py`, and `test_suite.py` matching the contract in §2.3. | Speed up initial boilerplate while keeping all test cases (T1–T8) fixed beforehand. |
| 3 | edit | Replaced `int(float(value.strip()))` with strict regex `r"-?\d+"` check and enforced `ID_PATTERN` + `.upper()` on `request_id`. | Initial AI implementation truncated `2.5` to `2` (failing T5) and allowed unnormalized/hostile `request_id` strings. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | free (free Google account) |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/lowcode.xlsx` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/README.md` (and exported `.xlsx`/`.csv` once saved from Google Sheets) |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Columns `A:E` (`request_id`, `student_code`, `quantity`, `days`, `system_status`) with one test row per case. |
| Rules | `IFS(...)` formula in column `F` (`status_code`) evaluating regex IDs, integer bounds, offline status, `COUNTIF` duplicates, and stock. |
| Outputs | Columns `F` (`status_code`) and `G` (`message`) automatically displaying the exact decision and feedback string. |
| Sample data | Rows 2–9 populated with the exact eight cases T1–T8 from §5. |
| Expressions | `REGEXMATCH`, `ISNUMBER`, `INT(C2)<>C2`, `LOWER(TRIM(...))`, and `COUNTIF($A$2:A2, TRIM(UPPER(A2)))>1`. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Google Sheets has no native git diff for formula logic; formulas live inside cell metadata. | Documented the exact `IFS` formulas in `lowcode/README.md` and exported the spreadsheet to `lowcode/`. |
| Stateful stock deduction across arbitrary independent test rows can couple test order. | Evaluated each row against the fixed `10`-unit baseline stock while using cumulative `COUNTIF($A$2:A2, ...)` for duplicate detection. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

`system_status` (`online` / `offline`) is entered as a column value per row to simulate the maintenance state, and the sheet has not yet been connected to an external database or live form trigger.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | `REQ-101, ST-01, qty=2, days=3, online` | `APPROVED:approved` | `APPROVED:approved (Loan approved for 2 item(s) for 3 day(s).)` | PASS | APPROVED:approved (Loan approved for 2 item(s) for 3 day(s).) | PASS |
| T2 | boundary | `REQ-102, ST-02, qty=1, days=1, online` | `APPROVED:approved` | `APPROVED:approved (Loan approved for 1 item(s) for 1 day(s).)` | PASS | APPROVED:approved (Loan approved for 1 item(s) for 1 day(s).) | PASS |
| T3 | boundary | `REQ-103, ST-03, qty=3, days=7, online` | `APPROVED:approved` | `APPROVED:approved (Loan approved for 3 item(s) for 7 day(s).)` | PASS | APPROVED:approved (Loan approved for 3 item(s) for 7 day(s).) | PASS |
| T4 | invalid | `REQ-104, ST-04, qty=0, days=3, online` | `REJECTED:invalid_quantity` | `REJECTED:invalid_quantity (Quantity must be an integer between 1 and 3.)` | PASS | REJECTED:invalid_quantity (Quantity must be an integer between 1 and 3.) | PASS |
| T5 | invalid | `REQ-105, ST-05, qty=2.5, days=3, online` | `REJECTED:invalid_quantity` | `REJECTED:invalid_quantity (Quantity must be an integer between 1 and 3.)` | PASS | REJECTED:invalid_quantity (Quantity must be an integer between 1 and 3.) | PASS |
| T6 | invalid | `REQ-106, ST-06, qty=2, days=8, online` | `REJECTED:invalid_days` | `REJECTED:invalid_days (Loan duration must be an integer between 1 and 7 days.)` | PASS | REJECTED:invalid_days (Loan duration must be an integer between 1 and 7 days.) | PASS |
| T7 | repeated | `REQ-101, ST-01, qty=2, days=3, online` (seen: `REQ-101`) | `REJECTED:duplicate_request` | `REJECTED:duplicate_request (Request REQ-101 has already been submitted.)` | PASS | REJECTED:duplicate_request (Request REQ-101 has already been submitted.) | PASS |
| T8 | error | `REQ-108, ST-08, qty=1, days=2, offline` | `ERROR:service_unavailable` | `ERROR:service_unavailable (Equipment catalog is offline for maintenance.)` | PASS | ERROR:service_unavailable (Equipment catalog is offline for maintenance.) | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

I ran the review in a read-only chat prompt, explicitly instructing the assistant not to modify any files, and pasted the contents of `code/validate.py`, `code/logic.py`, and `code/output.py`. Afterwards, `git status` showed zero modified files.

What you sent, exactly:

```text
Review the three Python files in sis-06/code/ (validate.py, logic.py, output.py) in strictly read-only mode: do not modify, edit, or rewrite any files. Inspect five areas: correctness, security, maintainability, testing, and failure handling. For each finding, state the file, line, severity, and concrete evidence.
```

The answer, pasted unedited:

```text
Read-only review of validate.py, logic.py, and output.py (no files modified):

1. [Correctness] code/validate.py (parse_positive_int, lines 17-26): Using `int(float(value.strip()))` and `int(value)` silently truncates floats and decimal strings such as `2.5` or `"2.5"` to `2` instead of rejecting non-integer input.
2. [Security] code/validate.py (validate_request, lines 35-37, 56): `request_id` is only checked with `.strip()`, not `ID_PATTERN`, and is not normalized with `.strip().upper()`. Lowercase/padded duplicates like `" req-101 "` bypass duplicate checks, and long or control-character strings (`\n`, `<script>`) are accepted.
3. [Failure handling] code/output.py (main, line 57): `--stock` uses `type=int` without checking for negative values, which could allow negative stock if passed via CLI.
4. [Maintainability] code/output.py (process_request): `seen` is copied into a new set on every call, which is clean for unit tests, though CLI `--seen-ids` does not persist across invocations without a backing store.
5. [Testing] code/test_suite.py: The 8-case suite covers normal, boundary, invalid, repeated, and error cases, but does not include a test for `insufficient_stock` when `quantity > available_stock`.
6. [Security] code/logic.py: Possible SQL injection if user input is concatenated into database queries.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | `parse_positive_int` truncates `2.5` / `"2.5"` to `2` instead of rejecting. | correctness | Opened `code/validate.py` and ran `python3 test_suite.py`. | confirmed | `code/validate.py` used `int(float(...))`; `T5` failed before the fix, returning `APPROVED` instead of `REJECTED:invalid_quantity`. |
| 2 | `request_id` lacks `ID_PATTERN` check and `.strip().upper()` normalization. | security | Opened `code/validate.py` and tested `" req-101 "` and `<script>alert(1)</script>`. | confirmed | `code/validate.py` only checked `.strip()`, allowing `" req-101 "` to bypass `REQ-101` duplicate check and accepting arbitrary strings. |
| 3 | `--stock` CLI flag accepts negative integers without range check. | failure handling | Opened `code/output.py` line 57 (`parser.add_argument("--stock", type=int)`). | confirmed | `code/output.py` passes `args.stock` directly to `process_request` without checking `>= 0`. |
| 4 | `test_suite.py` does not test `insufficient_stock` branch. | testing | Opened `code/test_suite.py` and checked `CASES`. | confirmed | `code/test_suite.py` runs all 8 cases with `stock=10`, so `qty > available_stock` in `code/logic.py` is not exercised by T1–T8. |
| 5 | CLI `--seen-ids` does not persist state across separate CLI runs. | maintainability | Inspected `code/output.py` `main()`. | plausible | Plausible for multi-run CLI usage, though persistence was explicitly out of scope in §2.1. |
| 6 | Possible SQL injection in `code/logic.py`. | security | Opened `code/logic.py` and checked all imports and functions. | unsupported | `code/logic.py` has no database, SQL driver, or query strings at all. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:**
Removed `float` acceptance and `int(float(...))` truncation in `code/validate.py: parse_positive_int`, replacing it with a strict `re.fullmatch(r"-?\d+", cleaned)` check so decimal inputs like `2.5` are rejected as `invalid_quantity`.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/code/validate.py b/code/validate.py
index 5b3a23d..be09638 100644
--- a/code/validate.py
+++ b/code/validate.py
@@ -11,18 +11,16 @@ ID_PATTERN = re.compile(r"^[A-Za-z0-9_-]{3,20}$")
 
 
 def parse_positive_int(value):
-    """Parse an integer value from int or numeric string."""
+    """Parse an integer value strictly, rejecting booleans, floats, and decimal strings."""
     if isinstance(value, bool):
         return None
     if isinstance(value, int):
         return value
-    if isinstance(value, float):
-        return int(value)
     if isinstance(value, str):
-        try:
-            return int(float(value.strip()))
-        except ValueError:
+        cleaned = value.strip()
+        if not re.fullmatch(r"-?\d+", cleaned):
             return None
+        return int(cleaned)
     return None
```

The re-test (the real output, or the T-cases run again and their results):

```text
T1 [normal] -> PASS | observed=APPROVED:approved (Loan approved for 2 item(s) for 3 day(s).)
T2 [boundary] -> PASS | observed=APPROVED:approved (Loan approved for 1 item(s) for 1 day(s).)
T3 [boundary] -> PASS | observed=APPROVED:approved (Loan approved for 3 item(s) for 7 day(s).)
T4 [invalid] -> PASS | observed=REJECTED:invalid_quantity (Quantity must be an integer between 1 and 3.)
T5 [invalid] -> PASS | observed=REJECTED:invalid_quantity (Quantity must be an integer between 1 and 3.)
T6 [invalid] -> PASS | observed=REJECTED:invalid_days (Loan duration must be an integer between 1 and 7 days.)
T7 [repeated] -> PASS | observed=REJECTED:duplicate_request (Request REQ-101 has already been submitted.)
T8 [error] -> PASS | observed=ERROR:service_unavailable (Equipment catalog is offline for maintenance.)
Summary: 8/8 PASS
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:**
Enforced `ID_PATTERN.match(request_id.strip())` and normalized `request_id.strip().upper()` in `code/validate.py: validate_request` so case/whitespace variations cannot bypass duplicate detection and hostile/oversized strings are rejected.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/code/validate.py b/code/validate.py
index be09638..60eb34a 100644
--- a/code/validate.py
+++ b/code/validate.py
@@ -33,8 +33,8 @@ def validate_request(payload: dict) -> tuple[bool, dict | None, str | None, str
         return False, None, "invalid_payload", "Request payload must be a JSON object."
 
     request_id = payload.get("request_id", "")
-    if not isinstance(request_id, str) or not request_id.strip():
-        return False, None, "invalid_request_id", "request_id must be a non-empty string."
+    if not isinstance(request_id, str) or not ID_PATTERN.match(request_id.strip()):
+        return False, None, "invalid_request_id", "request_id must be 3-20 alphanumeric/dash/underscore characters."
 
     student_code = payload.get("student_code", "")
     if not isinstance(student_code, str) or not ID_PATTERN.match(student_code.strip()):
@@ -53,7 +53,7 @@ def validate_request(payload: dict) -> tuple[bool, dict | None, str | None, str
         return False, None, "invalid_status", "system_status must be 'online' or 'offline'."
 
     normalized = {
-        "request_id": request_id,
+        "request_id": request_id.strip().upper(),
         "student_code": student_code.strip().upper(),
         "quantity": qty,
         "days": days,
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ python3 test_suite.py
Summary: 8/8 PASS
$ python3 output.py --request-id " req-101 " --student-code ST-01 --quantity 2 --days 3 --seen-ids REQ-101
[REJECTED] (duplicate_request) Request REQ-101 has already been submitted. | Remaining stock: 10
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Equipment stock count accuracy, duplicate-request integrity, and clean CLI/sheet output. |
| Trust boundaries | Boundary between untrusted user CLI arguments / spreadsheet cells and `validate_request` / `IFS` formula evaluation. |
| Attack surfaces | CLI flags (`--request-id`, `--student-code`, `--quantity`, `--days`, `--stock`) and Google Sheets input cells (`A:E`). |
| Likely misuse | Submitting decimal/negative quantities, bypassing duplicate checks with whitespace/lowercase IDs, or injecting scripts/oversized strings. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | `code/validate.py` and `code/output.py` | ok | `ID_PATTERN` restricts IDs to 3–20 `[A-Za-z0-9_-]` chars; `parse_positive_int` rejects floats/non-digits. |
| Injection or XSS | `code/validate.py`, `code/logic.py`, `code/output.py` | ok | No SQL, shell execution, `eval`, or HTML rendering; hostile `<script>alert(1)</script>` rejected by `ID_PATTERN`. |
| Permissions | Local CLI execution and Google Sheets sharing settings | ok | CLI runs with local user permissions only; no network listeners or elevated privileges. |
| Public sharing | Google Sheets sharing configuration | ok | Sheet kept private to the author's free Google account (not shared as "anyone with the link"). |
| Secrets | All files in `sis-06/code/` and `sis-06/lowcode/` | ok | Zero API keys, `.env` files, or credentials; verified by `check_sis.py` C2 check. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static inspection of source code for dangerous functions or patterns without running it. | Ran `grep -rnE "eval\(|exec\(|subprocess|os\.system|pickle|shell=True" *.py` and manually reviewed all 3 modules. | `0 dangerous patterns found` |
| DAST | Dynamic testing of the running application with hostile or malformed inputs. | Ran `output.py` with `<script>alert(1)</script>`, a 5000-char string, and `--quantity -5`. | All three rejected cleanly with `invalid_request_id` / `invalid_quantity`. |
| SCA | Checking third-party dependencies for known vulnerabilities. | Inspected imports across `code/*.py` (`argparse`, `json`, `re`, `sys` only). | `n/a` — standard library only, zero third-party dependencies. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

During Task 2, the coding assistant generated the initial Python modules in `code/`, which I inspected and edited myself. During Task 5, the assistant was restricted to read-only review via prompt instructions and could not modify files (`git status` confirmed zero changes). In this application, user-supplied `request_id` and `student_code` are never sent to an LLM, so runtime prompt injection is not exposed; the only risk would be pasting untrusted user logs into an AI review prompt without delimiters.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 5 | 5 |
| Implementation | 15 | 12 |
| Debugging | 10 | 5 |
| Testing | 10 | 8 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | Section 5: Python `test_suite.py` passed `8/8`; Google Sheets `IFS` formulas passed `8/8` (`evidence/lowcode-sheets.png`). |
| Customization | Full control over regex, strict integer parsing, and error codes | Limited to nested `IFS` formulas in cells | `validate.py` cleanly separates `parse_positive_int` and `ID_PATTERN`; Sheets packs all rules into one 9-branch `IFS`. |
| Maintainability | Modular 3-file structure (`validate.py`, `logic.py`, `output.py`) | Single long formula duplicated per row | Editing a rule in Python takes 1 line in `validate.py`; in Sheets it must be dragged across all rows. |
| Security controls | Explicit regex allowlist, strict int parsing, zero external deps | Relies on Google account sharing permissions and cell types | `ID_PATTERN` rejected `<script>` and 5000-char strings in DAST; Sheets formulas cannot enforce CLI-style execution isolation. |
| Portability / versioning | Standard git diffs (`git diff` in §6.3–6.4), runs on any Python 3.10+ | Binary `.xlsx` or `.csv` export; formulas have no line-by-line git diff | `git diff` tracked exact line changes in `validate.py`; Sheets export is a snapshot. |
| Cost | Free (Python 3.11 standard library) | Free (Google account) | Zero subscription or API cost for either version. |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

For CampusGear, I select the **code-based** Python implementation. Although Google Sheets is fast for prototyping, packing nine validation and business rules into nested `IFS` formulas makes maintenance fragile and lacks line-by-line `git diff` history. The Python version separates validation, logic, and output across three small files, passes all 8/8 test cases with strict integer and regex checks, and requires zero third-party dependencies.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | 4 confirmed in §6.2: `parse_positive_int` float truncation (#1), missing `request_id` regex/normalization (#2), negative `--stock` CLI flag (#3), and missing `insufficient_stock` test (#4). |
| Fixes | Fixed #1 (strict integer regex) and #2 (`ID_PATTERN` + `.strip().upper()` normalization) with verified `git diff`s and `8/8 PASS` re-test. |
| Remaining limitations | CLI `--stock` still lacks a `>= 0` guard (#3), `insufficient_stock` is not yet in `test_suite.py` (#4), and state does not persist across CLI runs. |
| Residual security risks | Low: local CLI only with no network or DB; negative `--stock` could produce confusing stock output if misused by an operator. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

The code-based implementation passes all eight common test cases (T1–T8) after fixing findings #1 and #2, and passed SAST, DAST, and SCA checks with zero secrets or third-party dependencies. However, it is **Ready with conditions** rather than fully Ready because finding #3 (missing `--stock >= 0` validation in `code/output.py`) and finding #4 (no `insufficient_stock` test in `code/test_suite.py`) remain open.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

Gemini 2.5 Pro was useful for scaffolding the three-module Python structure (`validate.py`, `logic.py`, `output.py`) and translating the same contract into Google Sheets `IFS` formulas, which saved setup time. However, its initial `validate.py` used `int(float(value.strip()))`, which silently truncated `2.5` to `2` and caused test case T5 to fail when I ran `test_suite.py`. During the read-only review, the assistant correctly flagged that bug (finding #1) and the missing `request_id` pattern/normalization check (finding #2), both of which I confirmed by running T5 and testing `" req-101 "` against `output.py`. At the same time, its sixth finding claimed `code/logic.py` had a potential SQL injection risk, which I marked `unsupported` after inspecting `code/logic.py` and confirming there is no database or SQL anywhere in the project. Writing T1–T8 before the code was essential because T5 caught the float truncation immediately instead of letting the implementation define what passed.

**Next improvement:** Add a `>= 0` check on `--stock` in `code/output.py` and add an `insufficient_stock` test case to `code/test_suite.py`.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Gemini, 2026-12-10 |
| Exact model | Gemini 2.5 Pro |
| Prompt (summary) | Generate a three-file Python CLI (`validate.py`, `logic.py`, `output.py`) and 8-case test suite matching the CampusGear contract in §2.3. |
| Output I used | Initial `validate.py`, `logic.py`, `output.py`, `test_suite.py`, and `code/README.md`. |
| Problems I found in it | `parse_positive_int` truncated `2.5` to `2` (failing T5), and `request_id` was not validated against `ID_PATTERN` or normalized. |
| Changes I made | Replaced `int(float(...))` with `re.fullmatch(r"-?\d+", cleaned)` and enforced `ID_PATTERN` + `.strip().upper()` on `request_id`. |
| Verification sources | Executed `python3 test_suite.py` (`8/8 PASS`) and DAST CLI checks on hostile inputs. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Gemini, 2026-12-10 |
| Exact model | Gemini 2.5 Pro |
| Prompt (summary) | Read-only review of `validate.py`, `logic.py`, and `output.py` across correctness, security, maintainability, testing, and failure handling without modifying files. |
| Output I used | Six candidate review findings listed in §6.1. |
| Problems I found in it | Finding #6 claimed SQL injection risk in `code/logic.py`, which uses no database or SQL. |
| Changes I made | Investigated all six findings; labelled #1–#4 `confirmed`, #5 `plausible`, #6 `unsupported`, and fixed #1 and #2. |
| Verification sources | Inspected `code/validate.py`, `code/logic.py`, `code/output.py`, `git status` (clean), and `git diff` + re-test outputs. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

none

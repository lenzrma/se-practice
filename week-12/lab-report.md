# Week 12 — Lab report

**Name:** Ashimkhan Kuralay Galymzhankyzy
**Group:** Monday from 16:00 to 19:00
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-08 |
| Baseline commit — Part 1, step 5 | d584c85 |
| Code-based stack (language, framework, test runner) | TypeScript, React, Vite, Vitest |
| Low-code builder | Google Sheets |
| Assistant (tool) | Gemini |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | d584c85 |
| The availability function (file and name) | week-12/app/src/booking.ts — canBook |
| The booking data the page holds now | Room A-101 with one booking 10:00-11:00 (600-660 min), current time 09:00, blocked = false |
| The behaviour I expect, in one sentence | The baseline checker evaluates a start and end time against a single booking (10:00-11:00), current time, max 120-minute duration, and blocked flag to return a boolean availability status without reason codes or B2. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
cd /Users/ashimkhankuralay/Desktop/se-practice/week-12/app && npx vitest run

 RUN  v3.2.4 /Users/ashimkhankuralay/Desktop/se-practice/week-12/app

 ✓ src/booking.test.ts (19 tests) 2ms
   ✓ canBook > T01 AC4: touching after the booking is allowed 1ms
   ✓ canBook > T02 AC1: start equal to now is rejected 0ms
   ✓ canBook > T03 AC1: zero duration is rejected 0ms
   ✓ canBook > T04 AC1: reversed interval is rejected 0ms
   ✓ canBook > T05 AC1: end past the end of the day is rejected 0ms
   ✓ canBook > T06 AC2: exactly 120 minutes is allowed 0ms
   ✓ canBook > T07 AC2: 121 minutes is rejected 0ms
   ✓ canBook > T08 AC4: touching before the booking is allowed 0ms
   ✓ canBook > T09 AC4: partial overlap is rejected 0ms
   ✓ canBook > T10 AC4: interval containing the booking is rejected 0ms
   ✓ canBook > T11 AC4: interval inside the booking is rejected 0ms
   ✓ canBook > T12 AC4: identical interval is rejected 0ms
   ✓ canBook > T13 AC3: blocked room is rejected 0ms
   ✓ canBook > T14 AC4: no existing bookings, free interval is allowed 0ms
   ✓ canBook > AC5: an Available request leaves the bookings unchanged 0ms
   ✓ canBook > X1 AC1: interval ending exactly at 1440 is allowed 0ms
   ✓ canBook > X2 AC4: gap between two bookings, touching both, is allowed 0ms
   ✓ canBook > BUG-A 0ms
   ✓ canBook > BUG-B 0ms

 Test Files  1 passed (1)
      Tests  19 passed (19)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->


evidence/baseline.png shows the unmodified Smart Campus Room Availability page running on localhost with Room A-101, Current time 09:00, Start 11:00, End 12:00, checkboxes for Ends at 24:00 and Room blocked, and Existing bookings showing 10:00-11:00.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student checking campus room availability, I want to enter a start time, duration, current time, and room-blocked status for Room A-101 (with bookings B1 10:00-11:00 and B2 14:00-15:00) and receive a clear availability decision with an exact reason code and message without modifying existing bookings, so that I know whether the room can be used before trying to book it.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Reads `start` (`HH:MM`) and `now` (`HH:MM`); if `start <= now` (after rule 1), returns `isAvailable: false`, `reasonCode: "past_time"`, and a message stating the start time must be later than current time. | Reads Start Time and Current Time fields; if `start <= now` (after rule 1), sets availability to false, `reasonCode` to `past_time`, and displays a message that start time must be after current time. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Reads `durationMinutes` (whole minutes); `<= 0` or non-integer or `end > 24:00` gives `invalid_time`, `> 120` gives `too_long`, with clear messages. | Reads Duration control; `<= 0` or non-whole or past 24:00 sets `invalid_time`, `> 120` sets `too_long`, with clear explanatory messages. |
| SC3 | Overlapping bookings are unavailable. | Checks `bookings` (`10:00-11:00` B1, `14:00-15:00` B2) using `start < b.end && end > b.start`; if true, returns `isAvailable: false`, `reasonCode: "overlap"`, and message naming the overlapping slot. | Evaluates B1 and B2 against `[start, start + duration)`; if `start < b.end && end > b.start`, sets unavailable, `reasonCode: "overlap"`, and overlap message. |
| SC4 | Blocked room is unavailable. | Reads `roomBlocked` (`yes` / `no`); when `yes` (and rules 1–3 pass), returns `isAvailable: false`, `reasonCode: "room_blocked"`, and message that Room A-101 is blocked. | Reads Room Blocked control (`yes` / `no`); when `yes` (after rules 1–3), sets unavailable, `reasonCode: "room_blocked"`, and blocked-room message. |
| SC5 | Display a clear decision without changing existing bookings. | Renders `isAvailable` (`true`/`false`), `reasonCode`, and `message` without mutating the fixed `bookings` array (`B1 10:00-11:00`, `B2 14:00-15:00`). | Displays availability result, `reasonCode`, and `message` while keeping `B1 10:00-11:00` and `B2 14:00-15:00` unchanged in the bookings data. |
| SC6 | Invalid input receives understandable feedback. | Displays a human-readable `message` alongside `reasonCode` (`invalid_time`, `too_long`, `past_time`, `room_blocked`, `overlap`, or `available`). | Displays a clear `message` explaining the result and matching `reasonCode` for every evaluation. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | input: time `HH:MM`, same day | `<input type="time">` control for start time (`HH:MM`) | Start time input control (`HH:MM`) |
| `durationMinutes` | input: whole number of minutes | `<input type="number" step="1">` control for duration in minutes | Duration numeric input control (whole minutes) |
| `roomBlocked` | input: `yes` / `no` | Checkbox / select control mapped to `yes` / `no` | Toggle / checkbox / dropdown control (`yes` / `no`) |
| `now` | input: time `HH:MM` (`09:00` in tests) | `<input type="time">` control defaulting to `09:00` | Current time input control defaulting to `09:00` |
| `bookings` | input: fixed list `B1 10:00-11:00`, `B2 14:00-15:00`, never mutated | Fixed constant array for Room A-101 (`10:00-11:00`, `14:00-15:00`) | Fixed bookings records/table (`B1 10:00-11:00`, `B2 14:00-15:00`) |
| `isAvailable` | output: `true` / `false` | Displayed boolean/status (`Available` / `Unavailable`) | Displayed availability status (`true`/`false` or `Available`/`Unavailable`) |
| `reasonCode` | output: one of `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` | Displayed exact string code (`reasonCode`) | Displayed exact string code (`reasonCode`) |
| `message` | output: clear sentence shown to the student | Displayed explanatory text (`message`) | Displayed explanatory text (`message`) |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | app/src/validation.ts (parseHhMmToMinutes, validateTimeWindow) | Parses HH:MM and checks that durationMinutes is a finite integer > 0 and end <= 1440 (24:00). |
| Availability calculation | app/src/booking.ts (checkAvailability) | Applies rules in order (invalid_time, past_time, too_long, room_blocked, overlap, available) against B1 and B2 without mutating bookings. |
| UI display | app/src/App.tsx (App) | Renders inputs (start, durationMinutes, now, roomBlocked) and outputs (isAvailable, reasonCode, message) with responsive layout. |

### 4.2 How to run it

```text
cd /Users/ashimkhankuralay/Desktop/se-practice/week-12/app && npx vitest run
cd /Users/ashimkhankuralay/Desktop/se-practice/week-12/app && npx vite
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my local Vite + React + TypeScript project in week-12/app. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Implemented the Room A-101 availability contract across separated modules in week-12/app/src:
- src/validation.ts: time parsing/formatting helpers and validateTimeWindow for whole positive duration and <= 24:00 end time.
- src/booking.ts: Room A-101 constants with B1 (10:00-11:00) and B2 (14:00-15:00), default now 09:00, roomBlocked default no, and checkAvailability enforcing exact precedence across invalid_time, past_time, too_long, room_blocked, overlap, and available without mutating bookings.
- src/App.tsx: form inputs for start, durationMinutes, now, and roomBlocked, plus output display for isAvailable, reasonCode, and message.
- src/booking.test.ts: Vitest unit tests covering rule precedence, boundary touching (13:00 + 60 min before 14:00), and immutability of bookings.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| app/src/validation.ts | Added time/duration parsing and window validation (invalid_time conditions) | accept | Cleanly separates validation from availability calculation and matches contract rules 1 and 2/3 bounds. |
| app/src/booking.ts | Added Room A-101, B1 (10:00-11:00), B2 (14:00-15:00), and checkAvailability with all six reasonCode values in order | accept | Implements the exact rule order and half-open overlap check without mutating bookings. |
| app/src/App.tsx | Updated UI controls to start, durationMinutes, now, roomBlocked and rendered isAvailable, reasonCode, and message | accept | Matches contract inputs/outputs and renders cleanly on desktop and mobile widths. |
| app/src/booking.test.ts | Replaced old tests with 7 contract/precedence/boundary/immutability tests | accept | Verifies the new contract rules and passes with npx vitest run. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->


     evidence/code-desktop.png shows the full desktop view of Room A-101 Availability with Fixed bookings B1 10:00-11:00 and B2 14:00-15:00, inputs for Start Time, Duration, Current Time Now, and Room Blocked, and output fields (isAvailable, reasonCode, message). evidence/code-narrow.png shows Safari Responsive Design Mode at narrow width (438x889), where controls stack cleanly without horizontal overflow.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets |
| Plan (must be a free one: say so) | Free Google account plan (no paid subscription) |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | Low-Code.xlsx exported from Google Sheets |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Input cell on Checker sheet (start, default 11:30) |
| Duration control | Numeric input cell on Checker sheet (durationMinutes, default 60) |
| Room-status control | Input cell on Checker sheet (roomBlocked, no / yes) |
| Current-time control | Input cell on Checker sheet (now, default 9:00 / 09:00) |
| Bookings data (where B1 and B2 live) | Bookings sheet: B1 (600 to 660, 10:00-11:00) and B2 (840 to 900, 14:00-15:00) |
| Availability workflow (the rules, in order) | Nested IF formula evaluating invalid_time -> past_time -> too_long -> room_blocked -> overlap -> available, followed by isAvailable and IFS message |
| Expressions or scripts (paste each one) | =IF(OR(NOT(ISNUMBER(C2));MOD(C2;1)<>0;C2<=0;(C1*1440+C2)>1440);"invalid_time";IF((C1*1440)<=(C4*1440);"past_time";IF(C2>120;"too_long";IF(C3="yes";"room_blocked";IF(SUMPRODUCT(((C1*1440)<Bookings!$C$2:$C$3)*((C1*1440+C2)>Bookings!$B$2:$B$3))>0;"overlap";"available"))))) ; =IF(C6="available";TRUE;FALSE) ; =IFS(C6="invalid_time";"Enter a whole duration (> 0) ending by 24:00.";C6="past_time";"Start time must be after current time.";C6="too_long";"Duration cannot exceed 120 minutes.";C6="room_blocked";"Room A-101 is blocked.";C6="overlap";"Requested slot overlaps an existing booking.";C6="available";"Room A-101 is available.") |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Dedicated web form UI with strict typed input widgets and automated unit test runner inside the spreadsheet | Used labeled cells on the Checker sheet for inputs/outputs and ran manual test cases T1–T8 directly in the cells. |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

None for the formula evaluation of T1–T7 using the fixed Bookings table (B1 and B2), though cell-based manual entry is used instead of a standalone web UI.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · `available` | PASS | Available · `available` | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · `overlap` | PASS | Unavailable · `overlap` | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · `room_blocked` | PASS | Unavailable · `room_blocked` | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · `invalid_time` | PASS | Unavailable · `invalid_time` | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · `too_long` | PASS | Unavailable · `too_long` | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · `past_time` | PASS | Unavailable · `past_time` | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · `available` | PASS | Available · `available` | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | Still B1 (10:00-11:00) and B2 (14:00-15:00) unchanged | PASS | Bookings sheet still has only B1 and B2 unchanged | PASS |
---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 10 | 5 |
| Implementation | 15 | 25 |
| Debugging | 5 | 10 |
| Testing | 5 | 10 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0| 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Git diff and Vitest test suite in week-12/app | Visual inspection of cell formulas and calculated outputs in Google Sheets |
| How it is exported | Committed directly in Git under week-12/app | Downloaded as Low-Code.xlsx into week-12/lowcode |
| How it is version-controlled | Git commits on branch week-12 | Exported snapshot file committed in Git (week-12/lowcode/Low-Code.xlsx) |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Implementation plus debugging took 20 minutes on the code-based build versus 35 minutes on the low-code spreadsheet. | measured |
| Writing nested spreadsheet formulas in the browser felt more tedious to edit than modular TypeScript files in VS Code. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Inspected App.tsx, validation.ts, and booking.ts for JSX rendering vs innerHTML, and tested abc, -5, and <img src=x onerror=alert(1)> | ok | ok | React renders text safely without dangerouslySetInnerHTML; spreadsheet cells treat hostile strings as literal text/non-numeric input without executing scripts. |
| Permissions and public sharing | Checked local app hosting and Google Sheets sharing settings | ok | ok | Local Vite dev server ran locally; Google Sheet remained private to own account without public link sharing. |
| Secrets | Searched week-12/ for API keys, tokens, passwords, or .env files | ok | ok | No .env files, keys, or secrets exist in week-12/app, week-12/lowcode, or screenshots. |
| Connector access | Checked external data sources or connectors used by both builds | ok | ok | Code build uses in-memory FIXED_BOOKINGS; Google Sheet only references the local Bookings tab. |
| Dependency and platform updates (SCA) | Checked week-12/app dependencies and Google Sheets platform patching | ok | ok | Local week-12/app has no committed node_modules and uses pinned Vite/React/Vitest config; Google patches hosted Sheets automatically. |
| Safe manual runtime checks (DAST) | Entered abc, -5, and <img src=x onerror=alert(1)> into own running builds | ok | ok | Both builds returned safe non-crashing handling (invalid_time / literal text) with no alert execution. |

**Only my own builds and my own account were tested:** yes 

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests |8/8 | 8/8 | Both passed T1–T8 on Room A-101 with B1 (10:00-11:00) and B2 (14:00-15:00). |
| Build and repair time | 20 | 35 | Code build took 15m implementation + 5m debugging (20m); low-code took 25m + 10m (35m). |
| Customization | High | Limited | TypeScript modules (validation.ts, booking.ts, App.tsx) easily extend rules/tests; long nested formulas are harder to refactor. |
| Security controls | Explicit in code | Platform-managed | Code avoids innerHTML and keeps data in memory; spreadsheet relies on Google account access and formula syntax rules. |
| Versioning / portability | Full Git + Vitest | Exported .xlsx | Full source history and automated tests in Git vs manual .xlsx export losing live sheet history. |
| Ongoing cost | Free / local |Free plan| Both ran free on local machine and free Google account with zero subscription cost. |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The answer, unedited:

```text
Both the TypeScript/React implementation and the Google Sheets low-code implementation satisfy the Room A-101 availability contract across T1-T8 (8/8 passed) when configured with identical ordering (invalid_time, past_time, too_long, room_blocked, overlap, available) and non-mutating bookings (B1 10:00-11:00, B2 14:00-15:00). Maintainability favors the code build because validation, rule evaluation, and UI rendering are separated into testable modules with Vitest tests, whereas deeply nested spreadsheet formulas become brittle as rules grow. Portability is stronger in code because source and tests live natively in Git, whereas exporting a spreadsheet to .xlsx can alter locale-specific formula separators or formatting. Cost is zero on both free setups. For security, neither build uses innerHTML or embeds secrets, but spreadsheet sharing settings and formula parsing edge cases require explicit verification rather than assuming safety from low-code status. Unsupported assumptions include assuming formula behavior is identical across spreadsheet locales without testing, or assuming private sharing settings stay unchanged after edits. Observable evidence needed: Vitest test runs and code diffs for correctness/maintainability, re-imported formula evaluation outputs for portability, and sharing permissions / hostile input outputs (abc, -5, <img src=x onerror=alert(1)>) for security.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both implementations pass T1-T8 (8/8) under the same contract rules and fixed bookings. | Checked both builds against T1-T8 including boundary case T7 (13:00, 60 min) and immutability case T8. | confirmed |
| Exporting spreadsheet to .xlsx can affect formula/locale behavior compared to Git source files. |Checked week-12/lowcode/Low-Code.xlsx export vs week-12/app/src/ TypeScript files and Vitest suite. | plausible|
|Low-code platforms automatically prevent all permission or formula risks without checking. | Checked sharing state and tested hostile inputs (abc, -5, <img src=x onerror=alert(1)>) directly on own builds. | unsupported |

### 9.4 My recommendation

**Recommended:** code-based 

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

I recommend the code-based approach for this feature because it achieved 8/8 passing tests just like the low-code build while taking less build-and-repair time (20 minutes vs. 35 minutes), providing automated Vitest tests, keeping validation, rules, and UI separated in Git, and avoiding formula-nesting complexity.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All required deliverables and checks are addressed. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->


In this lab, the AI assistant generated the TypeScript structure for validation, availability checking, UI rendering, and Vitest tests in week-12/app/src, while I built the low-code version in Google Sheets using nested IF and IFS formulas. At first, placing formulas in the wrong cells produced FALSE and #N/A outputs on the sheet until I placed the reasonCode, isAvailable, and message formulas into cells C6:C8. I verified all eight cases T1 through T8 on both builds, confirming boundary handling in T7 (13:00, 60 min returning available before 14:00 B2) and unchanged bookings in T8. I also checked hostile inputs like `abc`, `-5`, and `<img src=x onerror=alert(1)>` directly on both builds and critically evaluated the comparison claims rather than accepting them blindly.

# Week 12 — Lab report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | |
| Baseline commit — Part 1, step 5 | |
| Code-based stack (language, framework, test runner) | |
| Low-code builder | |
| Assistant (tool) | |
| Its exact model (with its version, or `not displayed`) | |
| Where the code build ran (Bolt.new / my computer / Codespace) | |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | |
| The availability function (file and name) | |
| The booking data the page holds now | |
| The behaviour I expect, in one sentence | |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
(paste here)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student checking campus room availability, I want to enter a start time, duration, current time, and room-blocked status for Room A-101 (with bookings B1 10:00–11:00 and B2 14:00–15:00) and receive a clear availability decision with an exact reason code and message without modifying existing bookings, so that I know whether the room can be used before trying to book it.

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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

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

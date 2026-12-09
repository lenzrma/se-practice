# Low-Code Implementation — Google Sheets

- **Platform:** Google Sheets (free Google account)
- **Built-in AI used:** No (formulas written manually)
- **Export:** After entering the 8 test rows (T1–T8) and the `IFS` formulas below, export the sheet via **File → Download → Microsoft Excel (.xlsx)** or **Comma Separated Values (.csv)** and save it in this `lowcode/` folder.

## Sheet Columns (`A1:G1`)
`request_id | student_code | quantity | days | system_status | status_code | message`

## Formula for `F2` (`status_code`)
```excel
=IFS(
  NOT(REGEXMATCH(TRIM(TO_TEXT(A2)), "^[A-Za-z0-9_-]{3,20}$")), "REJECTED:invalid_request_id",
  NOT(REGEXMATCH(TRIM(TO_TEXT(B2)), "^[A-Za-z0-9_-]{3,20}$")), "REJECTED:invalid_student_code",
  OR(NOT(ISNUMBER(C2)), INT(C2)<>C2, C2<1, C2>3), "REJECTED:invalid_quantity",
  OR(NOT(ISNUMBER(D2)), INT(D2)<>D2, D2<1, D2>7), "REJECTED:invalid_days",
  AND(LOWER(TRIM(E2))<>"online", LOWER(TRIM(E2))<>"offline"), "REJECTED:invalid_status",
  LOWER(TRIM(E2))="offline", "ERROR:service_unavailable",
  COUNTIF($A$2:A2, TRIM(UPPER(A2)))>1, "REJECTED:duplicate_request",
  C2>10, "REJECTED:insufficient_stock",
  TRUE, "APPROVED:approved"
)
```

## Formula for `G2` (`message`)
```excel
=IFS(
  F2="REJECTED:invalid_request_id", "request_id must be 3-20 alphanumeric/dash/underscore characters.",
  F2="REJECTED:invalid_student_code", "student_code must be 3-20 alphanumeric/dash/underscore characters.",
  F2="REJECTED:invalid_quantity", "Quantity must be an integer between 1 and 3.",
  F2="REJECTED:invalid_days", "Loan duration must be an integer between 1 and 7 days.",
  F2="REJECTED:invalid_status", "system_status must be 'online' or 'offline'.",
  F2="ERROR:service_unavailable", "Equipment catalog is offline for maintenance.",
  F2="REJECTED:duplicate_request", "Request " & TRIM(UPPER(A2)) & " has already been submitted.",
  F2="REJECTED:insufficient_stock", "Requested " & C2 & " item(s), but only 10 available.",
  F2="APPROVED:approved", "Loan approved for " & C2 & " item(s) for " & D2 & " day(s)."
)
```

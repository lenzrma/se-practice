# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Gemini | not displayed | the code-based build, with the deck's implementation prompt (Task 3) |  week-12/app/src/validation.ts, week-12/app/src/booking.ts, week-12/app/src/App.tsx, week-12/app/src/booking.test.ts |
| None (Google Sheets) |Free plan | the low-code build: the builder's own AI, if you used it (Task 4) | week-12/lowcode/Low-Code.xlsx |
| Gemini | not displayed | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes 
<!-- Name anything you accepted without reading. -->

**The contract and T1–T8's expected results were committed before either build:** yes 

**No booking rule was changed to make one build pass:** yes 

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes 

**I tested only my own builds and my own account in §8:** yes 

**I labelled every claim in §9.3 after checking it myself:** yes 

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes 
<!-- If "yes": which one, the exact model, and for which section. -->Gemini assistant in chat helped structure and draft sections of lab-report.md, AI_USAGE.md, and submission.yml based on real outputs and runs.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes 

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one t3hat turns out to be untrue. -->None — I reviewed the generated TypeScript files, ran Vitest, and manually tested T1–T8 and security inputs on both builds.

Signed: Ashimkhan Kuralay Galymzhankyzy
Date: 2026-12-06

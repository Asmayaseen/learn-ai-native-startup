# Step 45: Your Moat — Notes

**Done when:** `test/edge-cases/edge-cases.test.ts` (20 cases), `src/dsor/qbo-adapter.ts` + test, `venture/docs/integration-audit.md`, `venture/docs/growth-and-platform-risk.md`, and `venture/docs/moat.md` are committed and tagged `step-45-done`.

## What I Did
- Added 20 real-world bookkeeping edge cases in `test/edge-cases/edge-cases.test.ts` and the growth process in `docs/edge-cases.md`.
- Implemented the QuickBooks Online DSoR adapter contract (`src/dsor/qbo-adapter.ts`) with per-company OAuth token keys (`org:<id>:qbo`) and `OUTCOME_UNKNOWN` timeout handling.
- Documented `integration-audit.md`, `growth-and-platform-risk.md`, and `moat.md` with the five-moat scorecard, feature test, and pivot triggers.

## Practice Questions
- **Score:** Record your score out of 14 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Features are easy to copy—real moats come from edge-case judgment, permitted per-company corrections, workflow lock-in, and owning direct distribution.
- **What was hard and how I got past it:** Scoring our own Data and Distribution moats honestly at `1/3` instead of inflating them before live pilot numbers exist.
- **What I will learn next on my own:** Running internal company functions on AI workers in **Step 46 (The Company Runs on Workers)**.
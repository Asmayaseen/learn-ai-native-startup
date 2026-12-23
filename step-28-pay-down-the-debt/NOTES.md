# Step 28: Pay Down the Debt — Notes

**Done when:** `debt-audit.md`, `debt-plan.md`, Sprint 1 tests (`test/debt/sprint1.test.ts`), blocking CI (`.github/workflows/ci.yml`), and updated `CLAUDE.md` are committed and tagged `step-28-done`.

## What I Did
- Audited `venture/product/` at 10× load in `docs/debt-audit.md`.
- Triaged findings across 3 sprints in `docs/debt-plan.md` (`Fix Now`, `Fix in Parallel`, and `Acceptable Debt` with revisit date `2027-03-31`).
- Completed Sprint 1 with regression tests (`test/debt/sprint1.test.ts`) and added `.github/workflows/ci.yml` running `npm run build` and `npm test` on every push/PR.
- Added Step 28 decisions to `venture/product/CLAUDE.md` and `venture/docs/decision-log.md`.

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Triage by risk and blocking CI checks stop new technical debt from piling up faster than old debt is paid down.
- **What was hard and how I got past it:** Avoiding a full rewrite and instead keeping acceptable debt written, reasoned, and dated.
- **What I will learn next on my own:** Building the multi-worker platform and routing layer in **Step 29 (The Worker Platform)**.
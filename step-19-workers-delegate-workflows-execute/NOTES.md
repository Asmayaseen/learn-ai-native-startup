# Step 19: Workers Delegate, Workflows Execute — Notes

**Done when:** `venture/product/src/workflow/monthly-close.ts` implements the stable-ID `MonthlyClose` Workflow, signed accept-once webhooks, append-only SSoR case file, and coordinator stop switch; all tests pass; and tag `step-19-done` is pushed.

## What I Did
- Built `MonthlyCloseEngine` with stable process ID (`company:<companyId>:close:<yyyy-mm>`), guaranteeing duplicate starts find the existing run.
- Added signed webhook handling with accept-once event deduplication (`companyId:eventId`) and server-assigned `origin: "reported"` for external events.
- Built the append-only SSoR case file (`CaseRecord` with `trueAt`, `recordedAt`, `origin`, `ksorVersions`, and `supersedesId`) isolated per company.
- Added Coordinator stop switch and budget tracking, verified by `test/workflow.test.ts`.

## Practice Questions
- **Score:** Record your score out of 12 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** The worker decides and delegates; the Workflow executes fixed steps once, with an append-only SSoR case file that lets any fresh worker resume without chat history.
- **What was hard and how I got past it:** Designing safe duplicate-event handling and superseding corrections without ever mutating historical records.
- **What I will learn next on my own:** Adding authentication, tenant isolation, and the customer door in Step 20.
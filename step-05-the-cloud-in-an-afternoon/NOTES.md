# Step 05: The Cloud in an Afternoon — Notes

**Done when:** `venture/toolkit/cloud-afternoon/` has the Worker design (`/hello`, `/count/<company>`, `/rows`), the Neon SQL migration with `ENABLE` and `FORCE ROW LEVEL SECURITY`, passing tenant-isolation tests, `.dev.vars` git-ignored, `CLEANUP.md`, and tag `step-05-done` pushed.

## Billing & Plan Limits (Checked Before Deploy)
- **Cloudflare:** Enable billing usage alert (`billing_usage_alert`) in Notifications before deploying any paid resource.
- **Neon:** Free tier limits verified (no unexpected charges on idle serverless scale-to-zero).

## What I Did
- Created `migrations/001_notes_rls.sql` with `app_worker` (`NOBYPASSRLS`), `ENABLE ROW LEVEL SECURITY`, `FORCE ROW LEVEL SECURITY`, and `USING`/`WITH CHECK` policy on `current_setting('app.company_id', true)`.
- Added `src/index.ts` demonstrating per-company Durable Object counters and RLS-enforced note reads.
- Added `test/rls.test.ts` proving all 3 isolation cases plus demonstrating the leak when `FORCE ROW LEVEL SECURITY` is disabled.
- Kept secrets out of Git (`.dev.vars` ignored, `.dev.vars.example` placeholder committed).
- Documented resource teardown in `CLEANUP.md`.

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Multi-tenancy starts in the database itself with `FORCE ROW LEVEL SECURITY` and `set_config(..., true)` per transaction, not just `WHERE` clauses in app code.
- **What was hard and how I got past it:** Remembering that a table owner bypasses RLS unless `FORCE ROW LEVEL SECURITY` is set, which the test case made crystal clear.
- **What I will learn next on my own:** Building a golden set, judge, and cost-per-job comparison in Step 6.
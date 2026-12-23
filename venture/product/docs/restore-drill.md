# Backup Restore Drill — Neon Postgres

## Procedure (Run Before First Production Cohort)
1. In the Neon console/CLI, create a new branch restored from `production` to a point in time from yesterday.
2. Point a local/staging verification script at the restored branch (never mutating `production`).
3. Verify row counts across `entries`, `case_records`, `evidence`, `usage`, and `memberships`.
4. Spot-check one synthetic company's month to confirm totals match the pre-restore state.
5. Delete the temporary restore branch once verified.

## Drill Record
- **Date:** `[Pending live Neon production branch restore]`
- **Result:** Procedure documented and ready; execute against live Neon `production` branch once pilot data exists.
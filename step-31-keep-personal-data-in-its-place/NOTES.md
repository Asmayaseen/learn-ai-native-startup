# Step 31: Keep Personal Data in Its Place — Notes

**Done when:** `docs/personal-data-flows.md`, `docs/privacy-filter-eval.md`, `src/privacy/filter.ts`, `venture/toolkit/privacy-check.mjs`, and passing `test/privacy/privacy.test.ts` (canaries, fail-closed, tenant-scoped restore) are committed and tagged `step-31-done`.

## What I Did
- Mapped all 8 personal data flows with chosen actions (`mask`, `mask_and_restore`, `route`, `refuse`) and 30-day mapping retention in `docs/personal-data-flows.md`.
- Implemented `PrivacyModule` (`src/privacy/filter.ts`) with deterministic rules, fail-closed behavior, tenant-scoped `maskAndRestore` / `restore`, and deletion support.
- Documented OpenAI Privacy Filter's real limits (not anonymization, Workers Paid `standard-1` Container requirement, English-primary training) in `docs/privacy-filter-eval.md`.
- Added canary, fail-closed, and cross-tenant mapping tests (`test/privacy/privacy.test.ts`) plus `venture/toolkit/privacy-check.mjs`.

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** A privacy filter is a measured layer—not an anonymization guarantee—and failing closed protects customers when the detector is unavailable.
- **What was hard and how I got past it:** Keeping the close worker accurate with masked inputs, solved by restoring real payees in code from a tenant-scoped placeholder mapping.
- **What I will learn next on my own:** Building search by meaning with citations and abstention in **Step 32**.
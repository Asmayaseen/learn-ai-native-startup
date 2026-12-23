# Step 26: First Users — Notes

**Done when:** `deploy.md`, `contract-of-success.md`, `onboarding.md`, validated CSV import (`src/import/csv-importer.ts` + passing test), and honest pilot tracking templates (`iteration-log.md`, `week-01.md`) are committed and pushed.

## What I Did
- Created `venture/product/docs/deploy.md` with staging-first deploy gates, secret update steps, and post-deploy cross-tenant checks.
- Created `venture/docs/contract-of-success.md` (roles only, no personal details) and `venture/docs/onboarding.md`.
- Implemented `validateBankImport` in `src/import/csv-importer.ts` with `test/import/csv-importer.test.ts` refusing malformed dates, amounts, and currencies.
- Created honest templates for `venture/evidence/pilots/iteration-log.md` and `week-01.md` (zero fabricated pilots).

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** A real pilot needs a named sponsor, a written contract of success, validated governed imports, and a repeatable hear-change-measure loop.
- **What was hard and how I got past it:** Keeping pilot records strictly free of personal data while making onboarding simple for small shop owners.
- **What I will learn next on my own:** Preparing the honest **PMF Verdict** framework in **Step 27**.
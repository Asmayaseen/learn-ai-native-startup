# Step 33: Security and Compliance as Product Work — Notes

**Done when:** `venture/docs/security/` (`framework-review.md`, `security-page.md`, `subprocessors.md`, `questionnaire.md`), `src/security/compliance.ts`, and passing `test/security/compliance.test.ts` are committed and tagged `step-33-done`.

## What I Did
- Created `framework-review.md` mapping Ledger Desk to a SOC 2 + GDPR-aligned baseline (honestly stating it is not a certification).
- Wrote customer-facing `security-page.md` (describing the Step 31 privacy filter as a measured control, not anonymization), `subprocessors.md`, and `questionnaire.md`.
- Implemented `ComplianceService` (`src/security/compliance.ts`) for owner-only append-only audit logs, monthly access reviews, and automated data retention expiry.
- Updated `venture/product/docs/deploy.md` so security docs stay current with every release.

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Security questionnaires become fast and honest when controls live in code and docs stay versioned beside the release checklist.
- **What was hard and how I got past it:** Avoiding over-claiming certification or anonymization, solved by marking gaps explicitly and linking every claim to repo evidence.
- **What I will learn next on my own:** Building cross-client connector evals in **Step 34**.
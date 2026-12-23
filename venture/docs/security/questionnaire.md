# Standard Security Questionnaire — Ledger Desk

| Question | Answer | Evidence / Gap |
| :--- | :--- | :--- |
| Are you SOC 2 certified? | **No** (Gap). Controls are mapped to SOC 2 baseline in progress. | `venture/docs/security/framework-review.md` |
| How do you isolate customer companies? | Enforced by verified session/token `companyId`, code-level role table, and tenant keys across every store. | `src/auth/tenant.ts`, `test/cross-tenant/cross-tenant.test.ts` |
| Can a customer see an audit log? | **Yes.** Owners see append-only sign-in/role/export/deletion events beside DSoR evidence. | `src/security/compliance.ts` |
| Do you run periodic access reviews? | **Yes.** Monthly per-company member/role report generated for the `owner`. | `src/security/compliance.ts` |
| How do you handle data deletion? | Deletes mutable stores/R2/phone links, appends erasure records on append-only tables, and states external platform limits. | `venture/product/docs/deletion.md`, `scripts/delete-company.ts` |
| Which AI providers see customer data? | Listed in our subprocessor list; `customer-financial` and `personal` classes never fall back to forbidden models. | `venture/docs/security/subprocessors.md`, `src/platform/control-plane.ts` |
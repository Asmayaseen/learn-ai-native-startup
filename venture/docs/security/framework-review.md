# Framework Review — Ledger Desk (SOC 2 & GDPR-Aligned Baseline)

> **Important:** This review is preparation for customer security questionnaires—**not a certification, audit opinion, or legal advice**. Qualified professionals must review before claiming formal compliance.

## Chosen Framework
- **Primary:** **SOC 2 Trust Services Criteria (Security & Confidentiality)** — most commonly requested by accounting practices and B2B buyers.
- **Secondary:** **GDPR data-protection principles** (purpose limitation, retention, deletion with lineage).

## Control Mapping & Gaps

| Control | Product Evidence (File / Control) | Status | Remediation Sequence |
| :--- | :--- | :---: | :--- |
| Tenant isolation | `src/auth/tenant.ts`, `src/dsor/port.ts`, `test/cross-tenant/cross-tenant.test.ts` | **Met** | Keep CI cross-tenant suite blocking on every push. |
| Role-based access control | `src/auth/roles.ts`, `assertRoleAllowed` on MCP/API/Workflow | **Met** | Re-check live membership on every consequential step. |
| Audit logging (non-DSoR events) | `src/security/compliance.ts` (`ComplianceService`) | **Met** | Owner-only append-only log for sign-ins, role changes, exports, deletions. |
| Periodic access reviews | `src/security/compliance.ts` (`generateAccessReview`) | **Met** | Send monthly report to each company's `owner`. |
| Data retention & expiry | `src/security/compliance.ts` (`purgeExpiredRecords`) | **Met** | Run on scheduled Cron Trigger per data class. |
| Formal SOC 2 Type I/II audit | Not started yet | **Gap** | Schedule once paying customer count justifies audit cost. |
| Production Worker secrets wiring | Dev HMAC fallback noted in Step 24 `F4` | **Gap** | Replace with `cf workers secrets update` before live pilot traffic. |
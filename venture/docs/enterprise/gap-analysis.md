# Enterprise Gap Analysis — Ledger Desk

*Prepared by segment and size only (no account names in Git).*

| Requirement | Account A (Accounting Practice, 15–40 staff) | Account B (Multi-Outlet Retail Group, 10–25 shops) | Account C (Franchise Operator, 30+ sites) | Current Status | Priority / Plan |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Per-company SSO (OIDC / SAML)** | Yes | Yes | Yes | **Built (Step 47)** | `src/auth/sso.ts` (Better Auth SSO plugin model) |
| **Role-based access & audit log** | Yes | Yes | Yes | **Met (Step 33)** | `src/security/compliance.ts` + DSoR evidence |
| **Subprocessor list & privacy docs** | Yes | Yes | Yes | **Met (Step 33)** | `venture/docs/security/subprocessors.md` |
| **Sandbox tenant with made-up data** | Yes | Yes | Yes | **Built (Step 47)** | `sandbox:demo` tenant with nightly reset |
| **Measured SLA + remedy** | Yes | Yes | No | **Built (Step 47)** | `enterprise/service-levels.md` (backed by Step 35) |
| **Formal SOC 2 Type I/II report** | Preferred | Required | Required | **Gap** | Schedule once paying volume justifies audit cost |
| **Dedicated DB per tenant** | No | No | Optional | **Gap** | Offer as paid enterprise add-on later (Neon DB-per-tenant) |
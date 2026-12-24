# Universal AI Application — Five Tests (Ledger Desk)

| Test | Status | Evidence | Gap / Plan |
| :--- | :---: | :--- | :--- |
| **1. Works where customers work (Claude & ChatGPT)** | **Built / Staging Pending** | `venture/product/docs/client-matrix.md`, `venture/plugin/`, `venture/docs/listing/{claude,chatgpt}/` | Capture live `claude.png`, `claude-desktop.png`, `chatgpt.png` after public staging deploy. |
| **2. Works on its own (no AI app open)** | **Pass (Local/Tests)** | `MonthlyClose` Workflow (`src/workflow/monthly-close.ts`), `reports/weekly-brief.ts`, `src/platform/internal-workers.ts` | Enable live Cron triggers on production Cloudflare deploy. |
| **3. One core behind both faces** | **Pass** | Shared tools, DSoR port, `BillingService` paid check, and `ComplianceService` behind MCP, screens, and Workflows | Keep CI eval gate blocking drift. |
| **4. You own it (accounts, data, knowledge)** | **Pass** | Code, KSoR (`venture/ksor/`), `experience`/`memory` tables, direct `/mcp` URL, and QBO adapter contract live on our infrastructure | Complete Intuit production review after sandbox tests. |
| **5. Safe in every channel (tenant isolation)** | **Pass** | `test/cross-tenant/`, `test/auth/sso.test.ts`, `test/skills/skills-mcp.test.ts`, `test/billing/billing.test.ts`, `test/platform/internal-workers.test.ts` | Re-run live against production staging before first cohort. |
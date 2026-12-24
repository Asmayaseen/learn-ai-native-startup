# Ledger Desk — Investor & Partner Memo

*Every claim links directly to evidence in this repository. Synthetic/assumed values are labelled explicitly.*

## 1. The Problem
Small retail shops and the independent accountants serving them spend month-end chasing receipts, resolving ambiguous bank lines, and checking spreadsheets. Ledger Desk prepares draft monthly closes with exact code totals, exception queues, and cited policy answers so a qualified reviewer signs off faster.

## 2. The Product (Built & Verified)
- **Standalone durable worker:** `MonthlyClose` Workflow with deterministic IDs and idempotency (`venture/product/src/workflow/monthly-close.ts`).
- **Universal AI surfaces:** MCP connector (`/mcp`), Approved-Parts Generative UI (`venture/product/src/screens/dashboard.ts`), Skills over MCP (`venture/product/src/mcp/skills-server.ts`), and versioned plugin (`venture/plugin/plugin.json`).
- **Security & governance:** Strict tenant isolation, owner-only audit logs, monthly access reviews, retention job (`venture/product/src/security/compliance.ts`), and per-company SSO (`venture/product/src/auth/sso.ts`).
- **External adapter:** QuickBooks Online DSoR adapter contract with per-company OAuth token keys and `OUTCOME_UNKNOWN` timeout handling (`venture/product/src/dsor/qbo-adapter.ts`).

## 3. Business Model & Unit Economics
- **Pricing:** Per accepted monthly close — **`$49/mo` Starter** / **`$129/mo` Growth**; rejected closes cost `$0` (`venture/docs/pricing.md`).
- **Contribution (synthetic baseline, Step 36):** Revenue `~$50.00`, direct cost `~$13.32` (`~$0.49` model + `~$0.18` runtime + `~$0.15` privacy container + `~$12.50` human review), **Contribution I `~$36.68`**, **Contribution II `~$34.68`** (`venture/docs/unit-economics.md`).
- **Break-even & funding (`ASSUMED`):** At `$1,500/mo` fixed cost, break-even is **`43` shops** (`venture/product/reports/financial-model.ts`). Decision: **Bootstrap first** until live CAC and retention are measured (`venture/docs/finance/plan.md`).

## 4. Moat & Honest Traction Status
- **Five-moat scorecard:** Niche `2/3`, Data `1/3`, Workflow `2/3`, Distribution `1/3`, Choice of Model `2/3` (`venture/docs/moat.md`).
- **Edge-case suite:** 20 domain-specific bookkeeping edge cases in CI (`venture/product/test/edge-cases/edge-cases.test.ts`).
- **Live traction status:** **Pre-revenue / pilot-prep.** Zero paying stranger customers yet; Step 41 accountant referral channel experiments are queued.

## 5. What We Are Asking For
Partner introductions to **independent accounting practices serving 5–30 small retail shops** for a free-data `sandbox:demo` walkthrough and pilot `contract-of-success.md`.
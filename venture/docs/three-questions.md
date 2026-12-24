# Three Questions, One Academy — Ledger Desk

## 1. What We Built (Universal AI Application)
**Ledger Desk** prepares draft monthly closes for independent retail shops and the accounting practices serving them—running both as a **standalone durable AI Worker** (`MonthlyClose` Workflow) and **inside Claude and ChatGPT** via MCP connector, Approved-Parts Generative UI, Skills over MCP, and a versioned free-door plugin (`venture/plugin/`).
- **Evidence:** `venture/docs/universal-ai-application.md`, `venture/product/src/screens/dashboard.ts`, `venture/product/src/mcp/skills-server.ts`.

## 2. How We Built It
Built on serverless primitives with strict tenant isolation (`company_id` enforced across every store), governed records (DSoR + QBO external adapter contract with `OUTCOME_UNKNOWN` handling), deterministic math, hybrid privacy filtering, owner-only audit logs, candidate-only self-improvement with independent held-out gates, and zero-model typed tools.
- **Evidence:** `venture/product/test/` (full Vitest suite including cross-tenant, billing, learning, releases, SSO, and 20 edge cases).

## 3. How We Entered Our Market
**PPP Strategy (Piggyback → Protocol → Pivot):** Start with one focused referral channel (**independent accountants serving small retail shops**), keep **4 distinct distribution deliverables** (Plugin, Claude Directory, ChatGPT Directory, Direct `/mcp` URL), and measure direct vs. marketplace CAC before deciding on any deeper pivot.
- **Evidence:** `venture/docs/channel.md`, `venture/docs/distribution.md`, `venture/docs/moat.md`, `venture/docs/gtm/`.
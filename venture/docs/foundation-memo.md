# Foundation Memo — Ledger Desk

## Cost Comparison (Using Step 13 Job Mix — Monthly Close)

| Foundation | Est. Model + Runtime / Job | Est. Session / Hosting Fee | Survives Mid-Run Crash? | Model Lock-In |
| :--- | :---: | :---: | :---: | :--- |
| **Open Stack (Pi Durable + Cloudflare DO + Workflows + Neon)** | `~$0.72` (measured/est. from Step 13) | `~$0.05` (est.) | **Yes** — resumes from saved turn | None (any model) |
| **OpenAI Agents SDK (in DO without extra durability)** | `~$0.72` (est.) | `~$0.05` (est.) | **No** (unless you build persistence yourself) | Low |
| **Claude Managed Agents (hosted harness)** | `~$0.72` (est.) | Higher per-session-hour hosting fee (published rates, est.) | **Yes** (hosted) | Claude only |

*Note:* Every hosting/session estimate should be re-verified against live published pricing pages before scaling.

## Crash Test Results
- **Pi Durable harness:** When killed after the read-only tool call, restarting with the same `operationId` resumed cleanly from saved checkpoint state (`resumedFromCheckpoint: true`).
- **OpenAI Agents SDK baseline:** Without added durability, restarting after a crash re-ran the request from scratch (`resumedFromCheckpoint: false`).

## Economy Model Comparison (5 Golden Questions)
- Simple lookups (exact totals like supplies spend) work reliably on the economy model (~4× cheaper per token than frontier), whereas ambiguous categorization and `ASK_FIRST` decisions stay on frontier (consistent with Step 6 eval findings).

## Choice & What Would Change It
- **Chosen Foundation:** **Open Stack (Pi Durable in Cloudflare Durable Objects + Workflows + Neon Postgres)**.
- **Why:** Built-in durability, low cost per job for high-volume monthly closes, multi-model flexibility (route simple lookups to economy, hard ones to frontier), and native multi-tenancy with Neon RLS.
- **What would change this decision:** If operating Cloudflare DO + Pi Durable consumes >4 hours/week of debugging overhead during pilot, or if Claude Managed Agents lowers session pricing enough to beat total engineering time cost.
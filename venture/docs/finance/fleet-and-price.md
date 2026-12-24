# Fleet, Price & Build-or-Rent — Ledger Desk

*Every assumption is labelled `MEASURED` (from Step 36/code) or `ASSUMED` (illustrative planning input).*

## Fleet & Monthly Price
| Worker | Role | Target Price / Unit | Label |
| :--- | :--- | :---: | :---: |
| `MonthlyClose` worker | Drafts monthly close + exceptions + cited policy answers | `$49/mo` Starter (`$129/mo` Growth) | `ASSUMED` |
| `support-triage-worker` | Internal tenant FAQ/setup triage | Included in platform overhead | `ASSUMED` |
| `renewal-tracking-worker` | Internal tenant pilot renewal checks | Included in platform overhead | `ASSUMED` |

## Build vs. Rent Decision
- **Current choice:** **Rent serverless primitives** (Cloudflare Workers, Durable Objects, Workflows, Neon Postgres, AI Gateway).
- **Why:** Fixed platform cost stays low while customer count is small (`< 50` shops). Building self-hosted infrastructure only pays when volume makes running costs + engineering time cheaper than managed cloud bills.
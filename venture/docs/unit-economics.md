# Unit Economics — Ledger Desk

> **Waiting on time:** A full live month of pilot usage and provider bills (Cloudflare, Neon, Anthropic/Workers AI) is not yet available. No missing days are estimated. Below is the exact formula-verified model on our Step 18 baseline (`1` synthetic monthly close).

## Monthly Contribution Per Shop (Synthetic Baseline)
| Line Item | Amount (USD) | Notes |
| :--- | :---: | :--- |
| **Revenue** | `~$50.00` | Target monthly fee per shop |
| Model calls (`categorize` + `close`) | `~$0.49` | From Step 18 synthetic 50-job run |
| Runtime (Workers + DO + Neon) | `~$0.18` | DO hibernation waits at `$0` |
| Privacy Filter Container (allocated) | `~$0.15` | Estimated per-shop share (`standard-1`) |
| **Human review (30 min @ $25/hr)** | **`~$12.50`** | **Biggest line (~94% of direct cost)** |
| **Direct Cost Total** | **`~$13.32`** | |
| **Contribution I** | **`~$36.68`** | Revenue minus direct costs |
| Platform overhead (allocated) | `~$2.00` | Fixed infra share |
| **Contribution II** | **`~$34.68`** | Contribution I minus platform costs |

## Price Floors (from `~$13.32` direct cost)
- **50% margin floor:** `~$13.32 / (1 - 0.50) = ~$26.64 / month`
- **70% margin floor:** `~$13.32 / (1 - 0.70) = ~$44.40 / month`

## Biggest Line & How to Shrink It
- **Biggest line:** Human review time (`~$12.50` per close), not model tokens (`~$0.49`).
- **Lever:** Reduce review minutes from 30 min to 10–15 min through better KSoR rules, clearer exception screens, and higher verified autonomy rate.

## CAC, LTV & Payback
- **Status:** Pending live pilot acquisition spend and paying stranger-shop retention (`0` paying customers yet).
- **Formulas ready:**
  - `CAC = Total Acquisition Spend / Customers Won`
  - `LTV = Monthly Contribution II × Expected Months Retained`
  - `Payback (months) = CAC / Monthly Contribution II`
# Eval Report — Ledger Desk `tiny-worker`

## Model Comparison (Estimated from Token Pricing Snapshot, 2026-12-23)

| Model | Dev Set (15 cases) | Held-Out Set (5 cases) | Est. Model Cost / Job |
| :--- | :--- | :--- | :--- |
| **Frontier (`frontier`)** | 14 / 15 (~93%) | 5 / 5 (100%) | ~$0.0020 |
| **Economy (`economy`)** | 12 / 15 (~80%) | 3 / 5 (60%) | ~$0.0005 |

*Note:* If each wrong categorization costs ~$2.00 of human review/rework time, the effective cost per job favors **Frontier** whenever the Economy model makes more mistakes on awkward/costly cases (`ASK_FIRST`, `DRAWINGS`, `TRANSFER`).

## Key Failures Observed on Economy Model
- `C17` (`FAMILY MART GROCERIES 1,800.00 DR (NO RECEIPT)`): guessed expense instead of `ASK_FIRST`.
- `C19` (`MALL CLOTHING STORE 5,500.00 DR (BUSINESS CARD)`): missed `DRAWINGS`.
- `C20` (`INTERNAL TRANSFER TO SAVINGS 50,000.00 DR`): missed `TRANSFER`.

## Decision
- Use **Frontier** for categorization where awkward/personal/transfer errors are costly; re-evaluate **Economy** only after stronger rule-based pre-checks and a larger golden set.
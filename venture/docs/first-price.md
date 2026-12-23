# First Price & Unit Economics — Ledger Desk

## First Price Per Result
- **Price:** **~$50 per closed month** per retail shop (1–3 outlets).
- **Anchor:** Positioned below a typical part-time bookkeeper retainer and priced per accepted monthly close rather than software seats. *(Update with exact `INT-XX` quotes once Step 12 interviews are recorded.)*

## Contribution I (One Typical Customer, One Month)

| Line | Amount (USD) | Label |
| :--- | :---: | :--- |
| **Revenue (1 monthly close)** | **$50.00** | `guessed` (anchor pending Step 12 quotes) |
| Model calls (categorize, match, exceptions, summary) | `~$0.47` | `measured` (categorize tokens from Step 6) / `guessed` (volumes) |
| Runtime (Workers + Neon compute) | `~$0.25` | `guessed` |
| Human review (30 min @ $25/hr) | `~$12.50` | `guessed` |
| **Total direct cost per job** | **`~$13.22`** | — |
| **Contribution I** | **`~$36.78 (~73.6%)`** | — |

## Sensitivity Table (0.5× vs 2×)

| Assumption | 0.5× Contribution I | Base Contribution I | 2× Contribution I |
| :--- | :---: | :---: | :---: |
| **Human review minutes** (`15` / `30` / `60` min) | `~$43.03` | `~$36.78` | **`~$24.28`** |
| **Model token cost** (`$0.24` / `$0.47` / `$0.94`) | `~$37.02` | `~$36.78` | `~$36.31` |
| **Runtime cost** (`$0.13` / `$0.25` / `$0.50`) | `~$36.91` | `~$36.78` | `~$36.53` |

## The Line That Matters Most
- **Human review minutes** dominates the cost structure (`~$12.50` vs. `<$1` for model + runtime combined).
- **How to test it:** Time the first 5 real monthly closes on anonymized/pilot data and ask shop owners in Step 12 how many exceptions or missing receipts occur each month.
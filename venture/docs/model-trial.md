# Open-Weight Model Trial — Ledger Desk

## Routine Activity Tested
Categorizing routine shop bank lines (`customer-financial` data class, never `personal`).

## Decision Rule (Cost Per Successful Job)
A cheaper model wins **only** on total **cost per successful job** (including human review cost for mistakes):
`Effective Cost = Model Cost per Job + (Error Rate × Review Cost per Mistake)`

| Model | Provider | Data Classes Allowed | Status |
| :--- | :--- | :--- | :--- |
| `frontier-claude` | Anthropic (via AI Gateway) | `public`, `customer-financial`, `personal` | Production default |
| `open-weight-workers-ai` | Cloudflare Workers AI | `public`, `customer-financial` | Candidate for routine categorization trial on Promptfoo golden set |

## Verdict
Keep `frontier-claude` as default for ambiguous/approval decisions; enable `open-weight-workers-ai` for routine categorization **only after** held-out Promptfoo golden set confirms equal or lower cost per successful job with zero role/data-class violations.
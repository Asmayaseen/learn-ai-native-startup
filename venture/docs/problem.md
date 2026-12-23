# Problem Hypothesis — Ledger Desk

## 1. The Problem Statement (Final — v3)
Owners of independent retail shops with 1 to 3 outlets reconcile bank statements, WhatsApp receipt photos, and cash notebooks **every month**, spending roughly **6 to 10 hours a month** (or paying a part-time bookkeeper) and frequently closing **2 to 4 weeks late**, which causes missed supplier discrepancies or surprise cash shortfalls. Today they rely on **spreadsheets, paper notebooks, and manual WhatsApp message threads** because dedicated accounting software feels too complex to keep updated daily.

## 2. Version History (Sharpening Rounds)

| Version | Statement | Testability Score | What Changed |
| :--- | :--- | :---: | :--- |
| **v1 (initial)** | Small businesses hate bookkeeping and find it stressful to keep their monthly accounts updated. | `3/10` | Too vague ("small businesses", "hate", "stressful") — nothing a stranger can disprove. |
| **v2 (sharpened)** | Independent shop owners with 1–3 outlets spend hours every month matching receipts and bank lines using notebooks and WhatsApp. | `7/10` | Named the buyer and current alternative; still missing quantified time/cost and failure impact. |
| **v3 (final)** | Owners of independent retail shops (1–3 outlets) spend ~6–10 hours/month (or pay a part-time bookkeeper) reconciling bank statements, WhatsApp receipt photos, and notebooks, often closing 2–4 weeks late and catching cash shortfalls too late. | `9.5/10` | Quantified time, cadence, current alternative, and observable consequence — directly testable in Step 12 interviews. |

## 3. Three Riskiest Assumptions

| # | Assumption | Must Be True | Interview Question (About the Last Time) | Kill Criterion (If False) |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Pain & Frequency:** Shop owners actually lose meaningful time or money on monthly reconciliation. | At least 6 of 10 interviewed owners report spending 5+ hours/month or paying for bookkeeping help last month. | *"Walk me through the last time you closed your shop's month — how many hours did it take and what went wrong?"* | Fewer than 4 of 10 report 5+ hours or paid help -> pivot buyer or problem. |
| **2** | **Willingness to Share Data:** Owners will share read-only bank exports and receipt photos with an outside service. | At least 5 of 10 say they already send statements/photos to a bookkeeper or accountant, or agree to share an anonymized sample. | *"The last time someone helped with your accounts, how did you hand over your bank statements and receipts?"* | Fewer than 3 of 10 are willing to share exports -> redesign intake to local/on-device or stop. |
| **3** | **Switching From Current Alternative:** Notebooks/WhatsApp + occasional help is painful enough to pay a monthly fee. | At least 4 of 10 already paid for bookkeeping help or suffered a late-close mistake/penalty in the past 6 months. | *"In the last six months, did you pay anyone for bookkeeping or miss a payment/tax deadline because books were late?"* | Zero owners paid or experienced a costly miss -> narrow beachhead to shops with higher transaction volume or compliance pressure. |

## 4. The Case Against (Devil's Advocate)
- **Strongest objection:** Most micro-retailers tolerate messy books because they track cash mentally in the register; they may complain about bookkeeping without ever paying a monthly fee to fix it.
- **What I changed because of it:** Replaced vague pain ("hate bookkeeping") with observable events (hours spent last month, paid help, late-close cash surprises) and added Kill Criterion #3 specifically checking past spending or penalties.
- **What I chose not to change (and why):** Kept the 1–3 outlet retail beachhead for now because I can reach them quickly for Step 11–12 interviews; I will narrow to multi-outlet or VAT/tax-registered shops only if interviews trigger a kill criterion.
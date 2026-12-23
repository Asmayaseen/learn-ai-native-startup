# PMF Verdict — Ledger Desk (MVP Exit Gate)

> **Honesty rule:** No fabricated pilot numbers, survey scores, or referral counts are recorded here. All pre-committed targets from `venture/docs/metrics.md` (dated `2026-12-23`) remain unchanged—no goalposts moved.

## 1. Numbers Against Step 25 Pre-Committed Targets

| Metric | Step 25 Target (`metrics.md`) | Live Pilot Result | Status | False Positive Check |
| :--- | :--- | :--- | :---: | :--- |
| **Activation** | `>= 60%` of onboarded shops complete & sign first monthly close within 14 days | Pending live pilot onboarding (`0 / 2`) | **Not Met Yet** | Avoid counting sign-ups or test chats as activation. |
| **Day 7 Retention** | `>= 50%` send a follow-up receipt/question or check status within 7 days | Pending live pilot data | **Not Met Yet** | Avoid counting pinged replies after founder reminders. |
| **Day 30 Retention** | `>= 60%` run a second consecutive monthly close | Pending Month 2 close | **Not Met Yet** | Avoid counting polite WhatsApp praise as retention. |
| **Revenue** | `>= 3` paying stranger shops (~$50/mo) within 60 days | Pending live pilot close & payment | **Not Met Yet** | Exclude any friend/family discount revenue. |
| **Referral** | `>= 1` unprompted referral per 5 activated shops | Pending live pilot data | **Not Met Yet** | Promises ("I'll tell my friends") do not count. |

## 2. Sean Ellis Survey Result
- **Sample size:** `0 of 0` eligible pilot users (sent only after a customer completes their second monthly close).
- **Result:** Pending live pilot data. Always report sample size alongside any percentage (never report a small sample as a percentage alone).

## 3. The Effort Test (Push vs. Pull)
- **Current state:** **Push** — the founder is still preparing pilot onboarding and infrastructure.
- **What will show Pull:** Pilot owners uploading monthly exports and answering the 3-question review screen without weekly founder reminders, and asking to add a second outlet or refer another shop.

## 4. Verified Autonomy Rate
- **Step 25 baseline (synthetic):** `50.0%` accepted without correction on the test split.
- **Live pilot rate:** Pending real monthly closes logged through `UsageTracker`.

## 5. The Case Against (Devil's Advocate)
- **Strongest argument:** Without live pilot usage, paying stranger shops, or completed Month 2 closes, Ledger Desk has **no validated product-market fit yet**—only a well-engineered durable worker and clean architecture. Expanding spend on growth now would amplify risk before proving retention or willingness to pay.
- **Honest answer:** Agreed. That is why growth spending stays paused until at least 2 real pilot shops complete 3 logged iteration cycles and produce real activation, retention, and payment numbers.

## 6. Diagnosis (Three Questions)
1. **Is one segment responding differently?** Cannot be answered yet; compare 1-outlet vs. 2–3 outlet retailers once pilot closes run.
2. **Is it a positioning problem or a product problem?** Unknown until live feedback arrives; the product passes technical, cross-tenant, and security tests, so the next test is customer pull via WhatsApp + CSV intake.
3. **What would have to be true for the next cycles to reach the targets, and is that plausible?** Onboarding 2+ shops with written `contract-of-success.md`, completing 2 monthly closes per shop, timing real reviewer minutes (`<= 30 min`), and collecting non-friend payment. Yes, plausible within a 60-day pilot window.

## 7. The Decision
- **Verdict:** **Adjust and Run More Cycles** (complete live pilot onboarding, run 3 real iteration cycles, and return to this verdict with measured numbers).
- **What would reverse this decision:**
  - **Upgrade to Launch:** Live pilot meets Step 25 targets (`>= 60%` activation, `>= 60%` Day 30 retention, `>= 3` paying stranger shops, pull without constant nudging).
  - **Downgrade to Pivot / Return to Idea Stage:** After 2 pilot cohorts and 3 iteration cycles, shops drop off after Month 1, refuse to pay at ~$50/mo, or real review time exceeds 60 min/job.
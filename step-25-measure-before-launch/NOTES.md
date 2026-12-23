# Step 25: Measure Before Launch — Notes

**Done when:** `venture/docs/metrics.md` (with targets & false positives), `sean-ellis-survey.md`, `src/metrics/usage.ts`, and passing `test/metrics/usage.test.ts` are committed and tagged `step-25-done` before any live user arrives.

## Pre-Launch Predictions (Before Seeing Real Data)
- **Activation:** ~60% of pilot shops will complete their first close within 14 days if intake stays inside WhatsApp + CSV.
- **Day 30 Retention:** ~50–60% will return for Month 2.
- **Revenue:** At least 3 non-friend shops willing to pay once Month 1 saves real Sunday-night hours.
- **Verified autonomy baseline (synthetic):** `50%` on test split; real baseline starts in Step 26.

## What I Did
- Wrote `venture/docs/metrics.md` with pre-committed targets and false positives for Activation, Day 7/30 Retention, Revenue, Referral, and Verified Autonomy Rate.
- Created `venture/docs/sean-ellis-survey.md` (sent after the 2nd completed close, stored anonymously).
- Built `UsageTracker` (`src/metrics/usage.ts`) with `correlationId`, tenant isolation, and weekly report calculation, verified by `test/metrics/usage.test.ts`.

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Writing targets and false positives before the first user arrives keeps post-launch decisions honest.
- **What was hard and how I got past it:** Defining a real activation event (completed & signed close) instead of counting sign-ups or chats.
- **What I will learn next on my own:** Onboarding the first real pilot users and recording real usage in **Step 26 (First Users)**.
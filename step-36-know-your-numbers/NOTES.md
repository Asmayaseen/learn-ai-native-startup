# Step 36: Know Your Numbers — Notes

**Done when:** `reports/contribution.ts`, `reports/sensitivity.ts`, passing `test/reports/contribution.test.ts`, and `venture/docs/unit-economics.md` are committed and tagged `step-36-done`.

**Waiting on time:** A full live month of production usage rows and provider bills (Cloudflare, Neon, AI providers) is still pending; no missing days were estimated.

## What I Did
- Built `computeContribution` and `calculatePriceFloor` in `venture/product/reports/contribution.ts`.
- Built `runSensitivity` in `venture/product/reports/sensitivity.ts` testing review rate, model mix, and context length.
- Verified math and sensitivity findings in `test/reports/contribution.test.ts` (review minutes dominate contribution swings far more than model cost).
- Documented synthetic baseline unit economics, 50%/70% price floors, and CAC/LTV/Payback formulas in `venture/docs/unit-economics.md`.

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** In AI-native services, human review time is usually the biggest cost line—reducing review minutes beats chasing slightly cheaper model tokens.
- **What was hard and how I got past it:** Keeping the unit economics honest while waiting on a full month of live bills, solved by marking `Waiting on time:` clearly and building tested report code.
- **What I will learn next on my own:** Adding billing, entitlements, and Stripe checkout in **Step 37 (Get Paid)**.
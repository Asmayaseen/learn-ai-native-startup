# Step 49: The Financial Model — Notes

**Done when:** `reports/financial-model.ts`, passing `test/reports/financial-model.test.ts`, and `venture/docs/finance/` (`fleet-and-price.md`, `plan.md`, `raising.md`, `reference-worker.md`) are committed and tagged `step-49-done`.

## What I Did
- Built `calculateBreakEvenShops`, `calculateRunwayMonths`, `runTwelveMonthModel`, and `calculateFounderShareAfterRounds` in `venture/product/reports/financial-model.ts`.
- Verified all calculations (43-shop break-even, monthly cash across 3 earning routes, sequential dilution `100% -> 80% -> 60% -> 51%`) in `test/reports/financial-model.test.ts`.
- Documented `fleet-and-price.md`, `plan.md`, `raising.md` (with legal/tax disclaimer), and `reference-worker.md` with honest limits.

## Practice Questions
- **Score:** Record your score out of 12 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Break-even and sequential dilution numbers make funding decisions concrete—bootstrapping preserves ownership when break-even is reachable on lean serverless costs.
- **What was hard and how I got past it:** Labelling every single number honestly as `MEASURED` or `ASSUMED` instead of blending synthetic baselines with live projections.
- **What I will learn next on my own:** Writing the one-page company narrative and investor data room in **Step 50 (The Company Story)**.
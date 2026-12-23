# Step 06: Measure an AI Worker — Notes

**Done when:** `venture/toolkit/tiny-worker/` contains `golden/cases.jsonl` (20 cases, 5 held out), `prices.ts`, `provider.ts`, `promptfooconfig.yaml`, and `eval-report.md` comparing two models, with Defence 1 link recorded and tag `step-06-done` pushed.

**Defence 1 link:** `[Add your 5-minute video link here after recording]`

## What I Did
- Built `golden/cases.jsonl` with 20 anonymized Ledger Desk bank-line cases (15 common, 3 awkward, 2 costly; 5 marked `held_out: true`).
- Created `prices.ts` (dated 2026-12-23), `provider.ts` (Promptfoo custom provider), and `promptfooconfig.yaml` (code assertion for exact category, LLM rubric only for reason).
- Documented Frontier vs Economy quality, held-out scores, and rework-adjusted cost per job in `eval-report.md`.

## Model Choice
- **Chosen model:** **Frontier** for now, because awkward/costly errors (`ASK_FIRST`, `DRAWINGS`, `TRANSFER`) cost far more in human rework than the ~$0.0015 token savings per job.

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Cost per token is misleading; what matters is quality on held-out/awkward cases and total cost per successful job including rework.
- **What was hard and how I got past it:** Avoiding tuning to the test cases, solved by marking 5 cases `held_out: true` and separating them in the report.
- **What I will learn next on my own:** Moving from the Founder's Toolkit into **Step 7 (Choose Your Vertical)** and validating the company idea.
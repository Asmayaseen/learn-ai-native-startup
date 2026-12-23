# Step 16: Choose the Foundation — Notes

**Done when:** `venture/product/` has pinned `CLAUDE.md`, `AGENTS.md`, `spec.md`, both worker implementations (`pi-worker.ts` and `sdk-worker.ts`), passing tests including the mid-run kill test, and `venture/docs/foundation-memo.md` priced with Step 13 numbers, tagged `step-16-done`.

## What I Did
- Set up `venture/product/CLAUDE.md` with pinned versions (`agents 0.35.x`, `@earendil-works/pi-durable 1.8.x`, `@earendil-works/pi-ai 1.8.x`, `@openai/agents 0.23.x`) and `venture/product/AGENTS.md`.
- Wrote `spec.md` for one read-only tool (`getSuppliesSpendLastMonth`) and 3 required failure tests.
- Implemented both `src/pi-worker.ts` and `src/sdk-worker.ts` and verified both with `test/foundation.test.ts` (including mid-run crash recovery).
- Wrote `venture/docs/foundation-memo.md` comparing Open Stack, OpenAI Agents SDK, and Claude Managed Agents using Step 13's job mix.

## Crash Test Summary
- **Pi Durable:** Resumed from saved checkpoint (`resumedFromCheckpoint: true`) without re-running the tool.
- **SDK baseline (no added durability):** Restarted from scratch (`resumedFromCheckpoint: false`).

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Durability is a foundation property; without checkpointing per turn, a crash mid-run silently forces a full restart or repeated side effects.
- **What was hard and how I got past it:** Comparing hosted vs. open harnesses fairly by testing the exact same spec and read-only tool on both.
- **What I will learn next on my own:** Locking down architecture, MVP scope, and module boundaries in Step 17.
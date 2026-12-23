# Spec: Ledger Desk Cost Model (`model.ts`)

## Purpose
Calculate the total direct cost and Contribution I for closing **one month of books for one small retail shop (1–3 outlets)**.

## Parts of One Monthly Job
1. **Categorizing transactions** (AI model call, `measured` tokens per item from Step 6)
2. **Matching bank lines** (mostly plain code, fallback AI call for ambiguous items)
3. **Chasing exceptions / missing receipts** (AI drafting + owner nudge)
4. **Preparing month-end P&L / close summary** (AI model call)
5. **Runtime** (Cloudflare Workers + Neon serverless compute per job)
6. **Human review** (accountant review minutes × hourly cost)

## Required Tests
1. **Sum of parts:** Total job cost equals `modelCost + runtimeCost + reviewCost` for hand-worked inputs.
2. **Negative contribution below cost:** When `pricePerJobUsd < totalCostUsd`, `contributionI` is negative.
3. **Isolation:** Doubling review minutes changes `reviewCost` and `totalCostUsd` only, leaving `modelCost` and `runtimeCost` unchanged.
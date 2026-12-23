# Step 18: Build the Durable Worker — Notes

**Done when:** `venture/product/` contains the DSoR governed door (`src/dsor/port.ts`), single tool registry (`src/tools/registry.ts`), durable worker & signed approval logic (`src/worker.ts`), passing hard tests (`test/durable.test.ts`), `docs/cost-report.md`, and tag `step-18-done` pushed.

## What I Did
- Built the DSoR governed door (`LedgerPort` + `FakeLedgerAdapter` + `governedPostEntry` pipeline) checking tenant context, role, amount readability, duplicate receipt hashes, approval thresholds, idempotency keys, and evidence recording.
- Defined all 6 core tools once in `src/tools/registry.ts` so Step 21 MCP can reuse them without duplication.
- Built Durable Object naming (`company:<companyId>:conversation:<conversationId>`) and signed expiring approval handling (`approve` / `reject` / `expiry` / invalid signature).
- Passed all hard tests in `test/durable.test.ts` and wrote `docs/cost-report.md` comparing 50 jobs against Step 13.

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Putting every write behind a single governed door (`src/dsor/`) keeps idempotency, approval gates, and audit evidence in one place across both Worker and MCP.
- **What was hard and how I got past it:** Designing replay-safe crash recovery and duplicate receipt detection, solved by checking idempotency keys and receipt hashes inside the door pipeline before posting.
- **What I will learn next on my own:** Moving long-running monthly closes and retries into durable **Workflows** in Step 19.
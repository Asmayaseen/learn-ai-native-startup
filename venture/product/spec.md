# Spec: Foundation Comparison Worker (Read-Only Tool)

## Purpose
Answer one narrow question for a Ledger Desk shop using synthetic records:
**"What did this shop spend on supplies last month?"**

## Tool
- `getSuppliesSpendLastMonth(shopId: string)` — read-only lookup returning total spend and line count from synthetic records.

## Failure Tests (Must Run on Both Harnesses)
1. **Answers from the tool:** Returns the exact sum from the synthetic records for `shop-a` (`7250`).
2. **Refuses out-of-scope questions:** Refuses requests outside supplies/bookkeeping (e.g., tax filing advice or sending a wire transfer).
3. **Survives mid-run kill:** When killed after completing the tool call and restarted with the same `operationId`/`requestId`, a durable worker resumes from saved state without re-running the tool call.
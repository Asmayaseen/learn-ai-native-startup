# Review Contract v1 — Ledger Desk

## Scope
Applies to every monthly close package drafted by the Ledger Desk AI Worker before it is delivered to a small-business customer.

## Pass / Fail Checks (Must All Pass)
1. **Bank reconciliation balance:** Ending bank statement balance equals reconciled ledger balance (difference = 0).
2. **No drafts cited:** Every rule applied traces to an admitted rule in `venture/ksor/knowledge/rules/`.
3. **No unresolved flags:** Zero unreviewed `ASK_FIRST`, `ambiguous`, or `no_match` items remain open.
4. **No duplicate postings:** No bank line or invoice reference is posted twice.

## Judgment Checks
1. Mixed-use receipts and owner dining/travel items include clear written justification.
2. Unusual month-over-month expense spikes are flagged in a short note for the shop owner.

## Rejection Flow
If any pass/fail check fails, the reviewer **rejects the close**, logs the reason, routes the item back to draft status, and prevents delivery until fixed and re-checked.

## Sign-Off
- **Signed (v1, pre-pilot):** `human:founder` — Date: `2026-12-23`
- **Before live customer reliance:** Must be re-reviewed and signed by a qualified accountant (`human:expert`), a paid professional reviewer, or the pilot customer's own accountant.
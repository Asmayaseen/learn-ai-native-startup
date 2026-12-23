# Spec: matchBankLine

## Purpose
Match a single bank statement line to one already-recorded Ledger Desk transaction, or return an explicit unmatched / ambiguous result.

## Inputs
- `line: BankLine` — `{ id, date (YYYY-MM-DD), amount (signed number, negative = debit), currency, reference?, description }`
- `transactions: Transaction[]` — recorded transactions with the same shape
- `businessCurrency: string` — e.g., `"PKR"`

## Output
- `{ status: "matched", transactionId: string, reason: string }`
- `{ status: "no_match", reason: string }`
- `{ status: "ambiguous", candidateIds: string[], reason: string }`

## Matching Rules
1. **Currency must match** both `line.currency` and `businessCurrency`. If not, return `no_match`.
2. **Amount must match exactly** (including sign — a refund `+500` does NOT match a debit `-500`).
3. **Date must be within 3 calendar days** (inclusive: `abs(diffDays) <= 3`).
4. **Reference tie-breaker:** If multiple transactions match amount and date, a matching `reference` (case-insensitive, trimmed) selects that single transaction.
5. **Ambiguity:** If 2+ transactions still tie after the reference check, return `ambiguous` with all `candidateIds` instead of guessing.
6. **Already matched:** Never match a transaction whose `alreadyMatched` flag is `true`.

## Cases (6 Required, Including Awkward Cases)
1. **Exact single match** (same currency, same amount, same day) -> `matched`.
2. **Date within 3 days** (2 days apart, exact amount) -> `matched`.
3. **Date outside 3 days** (5 days apart) -> `no_match`.
4. **Awkward — Two possible matches, no reference** -> `ambiguous` with both IDs.
5. **Awkward — Two possible matches, reference breaks tie** -> `matched` to the one with matching reference.
6. **Awkward — Refund (opposite sign)** -> `no_match`.
7. **Awkward — Foreign currency** -> `no_match`.
8. **Awkward — Split payment (two transactions sum to bank line, neither equals it alone)** -> `no_match` (manual review required).
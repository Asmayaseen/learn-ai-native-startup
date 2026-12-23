# MVP Slice Spec — Ledger Desk Monthly Close

## The Job
Keep and close **one month of books** for one small retail shop (1–3 outlets), plus handle two quick conversations:
1. **Telling:** Record an expense from a message/receipt photo.
2. **Asking:** Answer a financial question strictly from that shop's books.

## Inputs, Tools & Approvals
- **Inputs:** Monthly bank CSV export, receipt photos/messages, owner answers to unclear items.
- **Tools (all writes go through `src/dsor/`):** `ingestBankLines`, `categorizeTransaction`, `matchBankLine`, `flagException`, `draftMonthlyClose`, `answerBooksQuestion`.
- **Approvals:**
  - Owner approves unclear transactions via signed link (Face 1) or interactive card in Claude/ChatGPT (Face 2).
  - Qualified reviewer (`human:expert`) signs the monthly close against `venture/docs/review-contract.md`.
- **Outputs:** Reconciled ledger, P&L summary, list of missing receipts, and signed close record.

## Eight Failure Cases (Must Handle Correctly)
1. **Duplicate bank line:** Same transaction/reference uploaded twice -> recorded once, second skipped via idempotency key.
2. **Supplier refund:** Credit line (e.g., `1,200 CR`) -> recorded as contra-expense reducing the supplier category, never as revenue.
3. **Missing receipt:** Unclear expense with no receipt -> flagged as `ASK_FIRST` / missing receipt; blocks final close until resolved or noted.
4. **Foreign currency transaction:** Charge in another currency (e.g., USD on PKR account) -> held for manual FX rate verification; never silently posted at 1:1.
5. **Owner never answers:** Workflow waits durably at zero compute cost, sends bounded reminders, and escalates rather than guessing.
6. **Accountant rejects close:** Any pass/fail check in `review-contract.md` fails -> close returns to draft with logged reason; never delivered to customer.
7. **Crash after posting:** Worker killed immediately after writing an entry -> resumes from checkpoint using `api.memo()` key with zero duplicate entries.
8. **Two messages at once:** Two receipts/updates arrive simultaneously for the same shop -> serialized per Durable Object so state never overwrites.
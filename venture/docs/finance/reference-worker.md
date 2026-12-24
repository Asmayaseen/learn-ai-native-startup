# First Reference Worker — Ledger Desk (`MonthlyClose`)

## What It Does Today
- Runs end-to-end monthly close preparation as a durable Workflow (`company:<id>:close:YYYY-MM`).
- Uses exact decimal code for totals, cites policy documents/lines (or abstains plainly), and routes open questions through interactive MCP App screens with plain-text fallback.
- Enforces tenant isolation (RLS + per-company keys), hybrid privacy filtering (measured control), and human approval before locking books.

## Honest Limits (What It Cannot Do Yet)
- **Not a replacement for a qualified accountant:** Final tax filings, statutory audits, and judgment calls stay with a human reviewer.
- **No live multi-shop network effect:** Each shop learns only from its own approved corrections.
- **No formal SOC 2 certification yet:** Controls are mapped and tested; formal external audit is pending.
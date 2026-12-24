# Case Study — Ledger Desk (Draft / Anonymized)

> **Approval status:** **Pending live client written approval.** No real customer name, invoice, or unverified outcome is claimed here. Numbers below reflect our synthetic reference workflow (`sandbox:demo` / `shop-a`).

- **Client profile (role):** Independent retail shop owner + part-time qualified accountant (`reviewer`).
- **Problem:** Receipts, bank lines, and supplier questions pile up in chats and spreadsheets every month-end.
- **What Ledger Desk did:**
  - Ingested structured bank lines via zero-model typed tool (`src/tools/parse-statement-line.ts`).
  - Flagged missing receipts and duplicate hashes automatically (`test/workflow.test.ts`).
  - Routed open questions through interactive MCP App screens with plain-text fallback (`src/screens/review-app.ts`).
  - Enforced exact code arithmetic and cited policy answers / plain abstention (`test/search/search.test.ts`).
- **Next step:** Replace synthetic placeholders with the first paying pilot client's approved numbers and save redacted written permission in `venture/evidence/`.
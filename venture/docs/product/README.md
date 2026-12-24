# Ledger Desk — Product Documentation

1. **Getting Started:** Sign in via Better Auth (or your company's SSO provider), link your company organization, and connect via MCP URL, Plugin (`venture/plugin/`), Claude, or ChatGPT.
2. **Roles & Permissions:** Three roles enforced in code — `owner` (admin, billing, SSO, audit log), `reviewer` (approve/reject closes & answer exceptions), and `viewer` (read-only status & books).
3. **Review Screens:** Interactive MCP App screens (`ui://ledger-desk/review-open-questions`) with complete plain-text fallbacks where screens are unsupported.
4. **Connector & Plugin:** Free-door plugin (`v1.0.0`) ships `/close-status`, `/open-questions`, and the shared monthly-close skill. Paid close work stays on the server.
5. **API & Integrations:** Signed `close.ready` webhooks, QuickBooks Online DSoR adapter (`src/dsor/qbo-adapter.ts`), and `search_documents` with exact citations and abstention.
6. **Data Protection & Deletion:** Hybrid privacy layer (fixed-format rules + OpenAI Privacy Filter on our Container infrastructure; **a measured control, not anonymization**). Customers can request deletion per `venture/product/docs/deletion.md`.
7. **FAQ:** Unpaid companies retain read-only access to historical books. Rejected monthly closes are never charged.
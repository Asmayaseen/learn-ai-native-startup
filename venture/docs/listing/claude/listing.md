# Claude Connector Directory Listing Package — Ledger Desk

- **Rules checked date:** `2026-12-23` (re-check official [Anthropic connectors directory FAQ](https://support.claude.com/en/articles/11596036-anthropic-connectors-directory-faq) before submitting).
- **Name:** Ledger Desk — Monthly Close Assistant
- **Summary:** Review open bookkeeping questions, query your books with exact code arithmetic, search expense policies with citations, and approve monthly closes without leaving Claude.
- **Privacy & subprocessors:** See `venture/docs/security/security-page.md` and `venture/docs/security/subprocessors.md` (names Cloudflare, Neon, Anthropic, OpenAI/Workers AI).
- **Reviewer test account:** Synthetic company `shop-a` only (never real customer data). Credentials shared privately at submission time, never committed to Git.
- **Test steps:** (1) Connect via OAuth, (2) Ask "What's open for 2026-12?", (3) Ask "What did we spend on flour in 2026-12?", (4) Verify unpaid company gets external payment URL before starting a new close.
- **Status:** Prepared locally; live submission pending staging/prod public URL.
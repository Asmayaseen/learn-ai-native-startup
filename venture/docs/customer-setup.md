# Customer Setup, Approval & Update Guide

1. **Install:** Customer adds Ledger Desk via one of the four routes (Plugin `venture/plugin/`, Claude Connector Directory, ChatGPT App Directory, or direct `/mcp` URL).
2. **Organization Admin Approval:** The company's `owner` (admin) approves the connector in their AI app workspace and sets allowed roles via `McpSkillsService.setAllowedConnectRoles`.
3. **OAuth Sign-In:** Each invited member signs in with Better Auth; no passwords are shared with AI apps.
4. **Paid Gate:** Unpaid organizations can read existing status/books; starting a new close redirects outside the chat to `https://billing.ledgerdesk.example/pay`.
5. **Updates:** Plugin updates bump `version` in `plugin.json` and log changes in `CHANGELOG.md`; server-side tools and skills update centrally with zero customer data loss.
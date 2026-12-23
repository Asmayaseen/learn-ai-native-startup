# Step 39: Skills over MCP — Notes

**Done when:** `docs/skills-over-mcp.md`, `src/mcp/skills-server.ts`, and passing `test/skills/skills-mcp.test.ts` are committed and tagged `step-39-done`.

## What I Did
- Documented shared vs. per-company skill tiers, approval rules, and private caching in `venture/product/docs/skills-over-mcp.md`.
- Implemented `McpSkillsService` (`src/mcp/skills-server.ts`) enforcing `private, no-store` caching for caller-specific responses, draft blocking, expert/owner approval gates logged to `ComplianceService`, and per-company allowed-connect roles.
- Verified cross-company isolation, draft exclusion, audit logging, and connect-role enforcement in `test/skills/skills-mcp.test.ts`.

## Client Support Note
- Check live support on the [MCP extensions client matrix](https://modelcontextprotocol.io/extensions/client-matrix) during staging deploy; add `skills.png` once verified. Where an app does not yet load Skills over MCP, the shared skill ships inside the **Step 40 plugin**.

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Per-company skills must be treated like sensitive tenant data—approved before serving, privately cached, and guarded by admin connection rules.
- **What was hard and how I got past it:** Separating shared expert-approved skills from owner-approved per-company skills inside one listing call without leaking across companies.
- **What I will learn next on my own:** Packaging the connector, skills, and commands into **Plugins and the Directories** in **Step 40**.
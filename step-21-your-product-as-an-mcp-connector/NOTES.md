# Step 21: Your Product as an MCP Connector — Notes

**Done when:** `venture/product/docs/mcp-tools.md`, stateless MCP server (`src/mcp/server.ts`), passing tests (`test/mcp/mcp.test.ts`), and 20-case `evals/tool-selection.jsonl` are committed and tagged `step-21-done`.

## What I Did
- Documented all 7 MCP tools, 2 resources, and 1 prompt in `venture/product/docs/mcp-tools.md` (no `company_id` or `user_id` inputs).
- Implemented `LedgerMcpServer` in `src/mcp/server.ts` reusing `TOOL_REGISTRY` and `assertRoleAllowed`, using integer cents for exact decimal arithmetic in `ask_books`, and logging `correlationId`, `companyId`, and `tool` without record contents.
- Added `test/mcp/mcp.test.ts` verifying cross-tenant isolation, prompt-injection safety, viewer restrictions (`approve_close` + payroll), expired token refusal, and strict `YYYY-MM` validation.
- Created `evals/tool-selection.jsonl` with 20 customer requests (including 3 no-tool and 2 ambiguous cases).

## Live Client Screenshots (Pending Staging Deploy)
- `claude.png` & `chatgpt.png` to be added once deployed to staging Worker with Better Auth OAuth.

## Practice Questions
- **Score:** Record your score out of 11 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** A tool's description is a prompt for the model, while exact arithmetic, role checks, and tenant isolation belong strictly in code.
- **What was hard and how I got past it:** Ensuring untrusted text inside bank records can never trigger actions like `approve_close`.
- **What I will learn next on my own:** Building the first interactive **MCP App** screen (approve in the chat) in Step 22.
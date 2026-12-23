# Step 20: The Customer Door — Notes

**Done when:** `venture/product/` has the tenant module (`src/auth/tenant.ts`), code-enforced role table (`src/auth/roles.ts`), WhatsApp channel guardrails (`src/channels/whatsapp.ts`), passing cross-tenant & WhatsApp tests, and tag `step-20-done` pushed.

## Three Attempts to Break the Wall (All Blocked)
1. Passing `claimedCompanyId: "shop-b"` with `shop-a`'s session -> **Rejected** (`FORBIDDEN: cross-tenant company override rejected`).
2. Using a removed member's session -> **Rejected** (`FORBIDDEN: membership revoked or not found`).
3. Sending `"approve"` or referencing `shop-b` via WhatsApp -> **Rejected** (approvals require signed link; linked phone locks tenant).

## Practice Questions
- **Score:** Record your score out of 10 here after answering on your own.
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** Authority and tenant identity must come from one verified module and be re-checked in code on every call—never from request bodies, headers, or chat text.
- **What was hard and how I got past it:** Keeping the WhatsApp channel convenient for recording expenses while strictly blocking approvals over chat replies.
- **What I will learn next on my own:** Exposing the shared tool registry over MCP in **Step 21 (Your Product as an MCP Connector)**.
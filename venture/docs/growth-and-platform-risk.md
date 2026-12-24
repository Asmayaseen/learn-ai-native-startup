# Growth Loops & Platform Cut-Off Test — Ledger Desk

## Part 1: Growth Loops & Network Effects
- **Accountant referral loop:** When an accountant sees `close.ready` and saves review time on 1 shop, they may refer additional retail clients. **Today's value:** `0` live referrals yet (pending Step 41 experiments).
- **Per-company learning loop:** Each owner correction improves that shop's future closes (never pooled across companies).
- **Network effects:** **None yet.** Honest status: a cross-company network effect does not exist today.

## Part 2: Platform Cut-Off Test (Directory / Main Model Provider)
1. **Can the product still run?** Yes — core Worker, Neon Postgres, R2, and direct `/mcp` URL / WhatsApp channel belong to Ledger Desk.
2. **Can we reach customers directly?** Yes — direct OAuth accounts, WhatsApp links, and our own billing relationship survive directory removal.
3. **Second model provider:** Control plane routes to a policy-compliant fallback model (`src/platform/control-plane.ts`) if primary model pricing or terms change.
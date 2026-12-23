# Architecture — Ledger Desk (Universal AI Application)

## Four-Layer Map (Ownership Line: Host AI Apps vs. Ledger Desk)
- **Above the line (Host-owned):** Claude, ChatGPT, and other MCP hosts (chat UI, model invocation).
- **Below the line (Ledger Desk-owned):** Everything across Layers 1–4 below.

| Layer | Book Layer | Component in Ledger Desk | Slice or Later | Step |
| :--- | :--- | :--- | :---: | :---: |
| **Layer 1: Two Faces** | Channels | Face 1: Standalone Worker (chat intake, signed approval links, email/schedules) | **Slice** | Step 18–19 |
| **Layer 1: Two Faces** | Channels | Face 2: MCP Server + MCP Apps (tools, resources, interactive cards inside Claude/ChatGPT) | **Slice** | Step 21 / 38 |
| **Layer 2: Product Core** | Runtime | Shared tool layer, Pi Durable workflows, role contract, approvals | **Slice** | Step 18–19 |
| **Layer 2: Product Core** | Memory | Conversation context (remembers preferences, **never decides** rules) | **Slice** | Step 24 |
| **Layer 2: Product Core** | **KSoR (Knows)** | `venture/ksor/` — 20 approved bookkeeping/reconciliation rules (citations or abstention) | **Slice** | Step 8 / 25 |
| **Layer 2: Product Core** | **SSoR (Tracks)** | Append-only case file per monthly close in Neon (claim origins + decisions before acting) | **Slice** | Step 18 / 25 |
| **Layer 2: Product Core** | **DSoR (Acts)** | `src/dsor/` governed door: identity -> authority -> rules -> approval -> evidence | **Slice** | Step 18 / 22 |
| **Layer 3: Trust** | Trust | Better Auth sign-in/roles, tenant module, Neon FORCED RLS, audit log, evals | **Slice** | Step 20 / 30 |
| **Layer 4: Data & Infra** | Data / Infra | Neon Postgres (`pgvector`), Durable Objects, Workflows, Queues, Cloudflare Workers, AI Gateway | **Slice** | Step 16–20 |
| **Layer 4: External Systems** | External | Swappable adapters behind `src/dsor/` (Neon native store now; QuickBooks/Xero adapters later) | **Later** | Gate / Post-MVP |
# Ledger Desk Product — Architecture & Standing Instructions (CLAUDE.md)

## Complete Slice (MVP)
One month of books kept and closed for one small retail shop (1–3 outlets): bank lines & receipts in, categorized, matched to bank, exceptions chased, monthly report out, signed by reviewer. Includes two conversations: **telling** (record an expense/receipt) and **asking** (answer a question from the books).

## Pinned Versions (Checked Dec 2026)
- `agents`: `0.35.x` | `@earendil-works/pi-durable`: `1.8.x` | `@earendil-works/pi-ai`: `1.8.x` | `@openai/agents`: `0.23.x`
- Runtime: Node 24, TypeScript strict, Cloudflare CLI (`cf` 1.0), Vitest

## Architecture Decisions (One Core, Two Faces)
- **One Durable Object per conversation:** Keeps turn state strongly consistent and isolated by company/session.
- **One Workflow per business process:** Monthly close runs durably and waits cheaply for human answers.
- **Neon Postgres with FORCED RLS:** Tenant isolation enforced by the database on every query; company ID always comes from verified sign-in, never from a client header.
- **Idempotency first:** Side-effect tools save their key with `api.memo()` before making any outside call.
- **Three governed records:**
  - `KSoR` (`venture/ksor/`): Only approved source of expert rules (drafts never reach the worker).
  - `SSoR` (case files in Neon): One append-only case file per monthly close/matter with claim origins.
  - `DSoR` (`src/dsor/`): Single governed door for customer books (port + swappable adapters); no tool queries the database or vendor APIs directly.
- **Two faces, one core:** Standalone AI Worker (Face 1) and MCP connector/apps (Face 2) live in the same Worker and share the core without duplicating rules.

## Dependencies to Avoid & Trade-Offs
- Avoid ORMs that hide SQL transactions (we need explicit `set_config('app.company_id', ..., true)` per transaction).
- Trade-off accepted: Slightly more adapter boilerplate in `src/dsor/` in exchange for future QuickBooks/Xero portability and centralized checks.

## Commands
- `npm test` — run Vitest suite
- `npm run build` — TypeScript strict type-check (`tsc --noEmit`)

## Never List
- Never guess a Pi Durable API; read `node_modules/@earendil-works/pi-durable/README.md` first.
- Never commit secrets, `.dev.vars`, or real customer/personal data.
- Never query customer books outside `src/dsor/`.
- Never alter failing tests to make code pass.
## Step 28 Debt Decisions
- CI (.github/workflows/ci.yml) must pass 
pm run build and 
pm test before merging to main.
- FakeLedgerAdapter stays in-memory strictly for fast contract tests; production uses Neon Postgres.

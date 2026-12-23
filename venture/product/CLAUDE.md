# Ledger Desk Product — Standing Instructions (CLAUDE.md)

## Pinned Versions (Checked Dec 2026)
- `agents`: `0.35.x`
- `@earendil-works/pi-durable`: `1.8.x`
- `@earendil-works/pi-ai`: `1.8.x`
- `@openai/agents`: `0.23.x`
- Runtime: Node 24, TypeScript strict, Cloudflare CLI (`cf` 1.0), Vitest

## Rules for Every Session
- Read `node_modules/@earendil-works/pi-durable/README.md` before using any Pi Durable API. Never guess an API.
- Tools with side effects must save their idempotency key with `api.memo()` before executing.
- Never commit secrets, API keys, or `.dev.vars`.
- Run tests before reporting a task complete.
- Never modify failing tests to make code pass.
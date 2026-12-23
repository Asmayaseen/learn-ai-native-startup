# Load Report — 10× Pilot Volume (`20` Synthetic Companies)

## What Held
- **Workflow starts:** 20 simultaneous `MonthlyClose` starts with deterministic IDs (`company:<companyId>:close:2026-12`) succeeded with zero collisions or duplicates.
- **Tenant isolation:** Every company's `UsageTracker` rows and `correlationId` remained strictly isolated under concurrent execution.

## Bottlenecks to Watch on Live Staging / Production
- **Neon connection pooling:** At 10× live Postgres load, use pooled connection strings so morning bursts do not exhaust direct connections.
- **Model rate limits / cost:** Enforce per-worker budget caps and route routine categorizations through AI Gateway caching and open-weight fallbacks where policy allows.

## Cost of Run
- Local synthetic load test: **`$0.00`** (recorded/deterministic logic).
- Staging live-model run should be capped (e.g., `<= $5.00` budget) before executing.
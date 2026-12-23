# Data Stores & Tenant Keys — Ledger Desk

| Store | What It Holds | Tenant Key | Deletion Method |
| :--- | :--- | :--- | :--- |
| **Neon Postgres (`entries`, `usage`, `memberships`)** | Ledger lines, usage metrics, company roles | `company_id` (FORCED RLS) | Delete rows matching `company_id` |
| **Neon Postgres (`case_records` — SSoR)** | Append-only matter history & claim origins | `company_id` | Erase personal content field; append `erasure` record |
| **Neon Postgres (`evidence` — DSoR)** | Door decisions, intents & audit trail | `company_id` | Erase personal content; retain required audit metadata per law/contract |
| **Cloudflare Durable Objects** | Conversation state, review drafts (`org:<orgId>:user:<userId>`) | `company:<companyId>:...` | `storage.deleteAll()` for matching prefix |
| **Cloudflare Workflows** | MonthlyClose runs & step history | `company:<companyId>:close:<yyyy-mm>` | Mark cancelled / purge payload on close |
| **Cloudflare R2** | Receipt photos & PDFs | `org:<companyId>/...` | Delete all objects under `org:<companyId>/` prefix |
| **Caches** | Read-only query caches | `cache:<companyId>:...` | Evict keys by company prefix |
| **Application Logs** | Correlation ID, tool name, status (no record contents) | `companyId` | Auto-expire per log retention policy |
| **Cloudflare AI Gateway** | Request metadata & routing stats | `metadata.companyId` | Delete logs via gateway API where supported |
| **WhatsApp Channel** | Phone-to-member links | `companyId` | Unlink phone numbers from `linked` table |
| **External Providers (Model / WhatsApp)** | Transient prompts / delivered chat copies | Per provider terms | Subject to provider retention limits (documented in `deletion.md`) |
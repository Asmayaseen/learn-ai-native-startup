# Cleanup Log — Step 05

| Resource | Platform | How to Delete | Status |
| :--- | :--- | :--- | :--- |
| Worker `ledger-desk-toolkit` | Cloudflare | Dashboard → Workers & Pages → Delete (or `npx cf workers delete ledger-desk-toolkit`) | Pending / Delete after live test |
| Durable Object namespace `company:*` | Cloudflare | Deleted automatically when Worker is removed | Pending |
| Neon project `ledger-desk-toolkit` | Neon | Console → Project Settings → Delete Project | Pending / Delete after live test |
| Local `.dev.vars` | Local | Git-ignored, never committed | Verified ignored |
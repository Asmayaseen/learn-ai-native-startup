# Client Matrix & Cross-Client Test Plan — Ledger Desk

*Check live support against the official [MCP extensions client matrix](https://modelcontextprotocol.io/extensions/client-matrix) before each major release.*

| Client | MCP Apps (Screens) | Tasks | Events | Elicitation | Fallback Used | Manual Test |
| :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| **Claude on the web** | Check matrix | Check matrix | Check matrix | Check matrix | Text answer + `get_job_status` + 2-call confirmation | Connect staging `/mcp`, ask for open questions, approve close, capture `claude.png`. |
| **Claude Desktop** | Check matrix | Check matrix | Check matrix | Check matrix | Text answer + `get_job_status` + 2-call confirmation | Same flow in Desktop app; capture `claude-desktop.png`. |
| **ChatGPT** | Check matrix | Check matrix | Check matrix | Check matrix | Text answer + `get_job_status` + 2-call confirmation | Same flow in ChatGPT connector; capture `chatgpt.png`. |
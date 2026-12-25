# Pure-HTTP B2B Data Actors — Workflows, MCP Configs & SDK Examples

Production-ready integration templates, **Apify MCP Server** configs, **n8n** JSON workflows, **Make** scenario blueprints, and **Node.js / Python / cURL** examples for two pure-HTTP B2B Apify Actors:

| Actor | Apify Store | What It Does | Pricing (PPE) |
| :--- | :--- | :--- | :--- |
| **`biomee/b2b-domain-lead-enricher`** | [Open on Apify](https://apify.com/biomee/b2b-domain-lead-enricher) | B2B lead enrichment, domain email finder, live DNS MX/SPF/DMARC verification, 40+ tech stack signatures, hiring & pricing signals (`$0` on 404/parked domains) | `$0.003` / enriched domain + `$0.001` / MX-verified email |
| **`biomee/ats-expansion-jobs-api`** | [Open on Apify](https://apify.com/biomee/ats-expansion-jobs-api) | Career site & ATS jobs API across Greenhouse, Lever (US & EU), Ashby, and SmartRecruiters with 45+ tech stack signals (`$0` on 404/empty boards) | `$0.003` / job extracted |

---

## Why Pure HTTP?

- **1–3s single-target latency:** No headless browser startup delay — fast enough for synchronous AI agent calls via `mcp.apify.com`.
- **Flat, workflow-ready JSON:** Clean `camelCase` fields map directly into **n8n**, **Make**, **Clay**, **HubSpot**, and **Google Sheets**.
- **Zero charge on dead or empty targets:** Unreachable domains, parked pages, 404 boards, and zero-match filters cost `$0`.

---

## Repository Structure

```text
├── mcp/
│   ├── claude-desktop-config.json   # Hosted Apify MCP Server config for Claude Desktop
│   └── cursor-mcp.json              # Hosted Apify MCP Server config for Cursor / Windsurf
├── n8n/
│   ├── README.md
│   ├── google-maps-to-domain-enricher-sheets.json
│   └── ats-hiring-signals-to-slack.json
├── make/
│   └── make-scenarios.md            # Step-by-step Make.com scenario blueprints & filters
├── examples/
│   ├── curl-examples.sh
│   ├── node-enrich-domain.mjs
│   └── python-ats-jobs.py
└── SHOWCASE_CHECKLIST.md            # Free directory listing & distribution checklist
```

---

## Quickstart (30 Seconds)

### 1. Apify MCP Server (Claude / Cursor / n8n AI Agent)

Copy [`mcp/claude-desktop-config.json`](mcp/claude-desktop-config.json), replace `YOUR_APIFY_TOKEN` with your Apify API token, and restart your client:

```json
{
  "mcpServers": {
    "biomee-b2b-data": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?actors=biomee/b2b-domain-lead-enricher,biomee/ats-expansion-jobs-api",
        "--header",
        "Authorization: Bearer YOUR_APIFY_TOKEN"
      ]
    }
  }
}
```

### 2. Direct Sync HTTP API (cURL)

**Enrich a domain:**
```bash
curl -X POST "https://api.apify.com/v2/acts/biomee~b2b-domain-lead-enricher/run-sync-get-dataset-items?token=YOUR_APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"singleDomain":"copper.com","verifyMx":true,"detectTechStack":true}'
```

**Extract hiring signals from an ATS board:**
```bash
curl -X POST "https://api.apify.com/v2/acts/biomee~ats-expansion-jobs-api/run-sync-get-dataset-items?token=YOUR_APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"singleCompany":"https://jobs.ashbyhq.com/linear","keywords":["TypeScript","AI"],"maxJobsPerCompany":10}'
```

---

## License

MIT — see [`LICENSE`](LICENSE).

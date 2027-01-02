# Pure-HTTP B2B Data Actors — MCP Server, n8n Workflows & Make Blueprints
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-biome-venture-apify-b2b-workflows-f583aefd/badge.svg)](https://www.tensorblock.co/mcp/servers/github-biome-venture-apify-b2b-workflows-f583aefd)


Zero-dependency **MCP server** (`npx`), **Apify MCP** configs, **n8n** JSON workflows, **Make** blueprints, and **Node.js / Python / cURL** examples for two pure-HTTP B2B Apify Actors:

> **Free to test:** Apify gives every new account **$5/month in free usage credits** (~1,000+ enriched domains/month, no credit card required). Dead, 404, or parked domains cost **$0**.

| Actor | Apify Store | What It Does | Pricing (PPE) |
| :--- | :--- | :--- | :--- |
| **`biomee/b2b-domain-lead-enricher`** | [Open on Apify](https://apify.com/biomee/b2b-domain-lead-enricher?utm_source=github&utm_medium=readme&utm_campaign=b2b_workflows) | B2B lead enrichment, domain email finder, live DNS MX/SPF/DMARC verification, 40+ tech stack signatures, hiring & pricing signals (`$0` on 404/parked domains) | `$0.003` / enriched domain + `$0.001` / MX-verified email |
| **`biomee/ats-expansion-jobs-api`** | [Open on Apify](https://apify.com/biomee/ats-expansion-jobs-api?utm_source=github&utm_medium=readme&utm_campaign=b2b_workflows) | Career site & ATS jobs API across Greenhouse, Lever (US & EU), Ashby, and SmartRecruiters with 45+ tech stack signals (`$0` on 404/empty boards) | `$0.003` / job extracted |

---

## Verified 50-Domain Benchmark (`b2b-domain-lead-enricher`)

Measured in a live Apify Cloud run (`1024 MB`, build `1.0.6`+) across 50 mixed domains (US SMBs, Brazilian companies, SaaS startups, parked/dead domains, and bot-protected sites):

| Metric | Result |
| :--- | :--- |
| **Live sites enriched** | **40 / 40 (100%)** |
| **Email coverage on live sites** | **33 / 40 (82.5%)** |
| **Invalid / mockup emails returned** | **0 / 103 (0%)** |
| **Dead or parked domains charged** | **0 ($0 billed)** |
| **Single-domain latency** | **~1–3 seconds** (`copper.com` in `2,790 ms`, zero Playwright startup) |

---

## Quickstart 1: Local Stdio MCP Server (`npx`, Zero Dependencies)

Works out of the box with **Claude Desktop, Cursor, VS Code, Windsurf, and Claude Code** (`Node >= 18`):

[![Install in Cursor](https://img.shields.io/badge/Cursor-1--Click_Install_MCP-000000?style=flat-square)](cursor://anysphere.cursor-deeplink/mcp/install?name=biomee-b2b-data&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImdpdGh1YjpiaW9tZS12ZW50dXJlL2FwaWZ5LWIyYi13b3JrZmxvd3MiXSwiZW52Ijp7IkFQSUZZX1RPS0VOIjoiWU9VUl9BUElGWV9UT0tFTiJ9fQ%3D%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-1--Click_Install_MCP-0098FF?style=flat-square&logo=visualstudiocode&logoColor=white)](https://vscode.dev/redirect?url=vscode:mcp/install?%7B%22name%22%3A%22biomee-b2b-data%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22github%3Abiome-venture%2Fapify-b2b-workflows%22%5D%7D)

```json
{
  "mcpServers": {
    "biomee-b2b-data": {
      "command": "npx",
      "args": ["-y", "github:biome-venture/apify-b2b-workflows"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### Tools Exposed
- **`enrich_b2b_domain`** — Enrich one (`singleDomain`) or multiple (`domains`) company domains with emails, live DNS MX/SPF/DMARC, email provider, 40+ tech stack signatures, and hiring/pricing/`llms.txt` signals.
- **`search_ats_jobs`** — Query open roles and tech stack signals across Greenhouse, Lever (US & EU), Ashby, and SmartRecruiters (`singleCompany` or `companies`).

### Option B: Hosted Apify MCP Server (`mcp.apify.com`)

Copy [`mcp/claude-desktop-config.json`](mcp/claude-desktop-config.json) (or [`mcp/cursor-mcp.json`](mcp/cursor-mcp.json)) and replace `YOUR_APIFY_TOKEN`:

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

---

## Quickstart 1B: AI Coding Agent Skill (`npx skills`)

Install the [`b2b-domain-lead-enrichment`](skills/b2b-domain-lead-enrichment/SKILL.md) skill for Claude Code, Cursor, Codex, and Antigravity:

```bash
npx skills add biome-venture/apify-b2b-workflows --skill b2b-domain-lead-enrichment
```

---

## Quickstart 2: n8n & Make Workflows

- **n8n (Recommended):** Import [`n8n/enrich-b2b-company-domains-email-mx-tech-stack.json`](n8n/enrich-b2b-company-domains-email-mx-tech-stack.json) or [`n8n/google-maps-to-domain-enricher-sheets.json`](n8n/google-maps-to-domain-enricher-sheets.json) — includes domain normalization, `maxTotalChargeUsd=0.25` budget cap, `hasValidMx` gate, and flat CRM mapping.
- **n8n ATS Monitor:** Import [`n8n/ats-hiring-signals-to-slack.json`](n8n/ats-hiring-signals-to-slack.json).
- **Make.com:** Import [`make/enrich-b2b-domains-make-blueprint.json`](make/enrich-b2b-domains-make-blueprint.json) directly (**More -> Import Blueprint**) or follow [`make/make-scenarios.md`](make/make-scenarios.md).

### Ready-to-Run Apify Presets (1-Click Examples)
- [Website Contact & Email Scraper with MX Check](https://apify.com/biomee/b2b-domain-lead-enricher/examples/website-contact-email-scraper?utm_source=github&utm_medium=readme&utm_campaign=b2b_workflows)
- [Google Maps Website Email Enricher (Post-Scrape)](https://apify.com/biomee/b2b-domain-lead-enricher/examples/google-maps-website-email-enricher?utm_source=github&utm_medium=readme&utm_campaign=b2b_workflows)
- [Clay HTTP Enrichment: Emails, MX & Tech Stack](https://apify.com/biomee/b2b-domain-lead-enricher/examples/clay-company-domain-enricher?utm_source=github&utm_medium=readme&utm_campaign=b2b_workflows)
- [n8n B2B Lead Enricher & MX Deliverability Gate](https://apify.com/biomee/b2b-domain-lead-enricher/examples/n8n-b2b-lead-enrichment-pipeline?utm_source=github&utm_medium=readme&utm_campaign=b2b_workflows)
- [Make.com B2B Domain & Email Enricher](https://apify.com/biomee/b2b-domain-lead-enricher/examples/make-com-b2b-domain-enricher?utm_source=github&utm_medium=readme&utm_campaign=b2b_workflows)
- [Cold Email MX, SPF & DMARC Checker](https://apify.com/biomee/b2b-domain-lead-enricher/examples/cold-email-domain-hygiene-checker?utm_source=github&utm_medium=readme&utm_campaign=b2b_workflows)
- [Bulk Domain Email MX, SPF & DMARC Verifier](https://apify.com/biomee/b2b-domain-lead-enricher/examples/domain-mx-spf-dmarc-verifier?utm_source=github&utm_medium=readme&utm_campaign=b2b_workflows)
- [Company Tech Stack & SaaS Signal Scraper](https://apify.com/biomee/b2b-domain-lead-enricher/examples/company-tech-stack-detector?utm_source=github&utm_medium=readme&utm_campaign=b2b_workflows)
- [B2B Hiring, Pricing & llms.txt Signal Finder](https://apify.com/biomee/b2b-domain-lead-enricher/examples/b2b-hiring-pricing-signal-finder?utm_source=github&utm_medium=readme&utm_campaign=b2b_workflows)
- [Single Domain B2B Lead Enricher (MCP & n8n)](https://apify.com/biomee/b2b-domain-lead-enricher/examples/single-domain-mcp-lead-enricher?utm_source=github&utm_medium=readme&utm_campaign=b2b_workflows)

---

## Quickstart 3: Direct Sync HTTP API (cURL)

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

## Repository Structure

```text
├── package.json                     # npx bin entrypoint + MCP package metadata
├── server.json                      # Official MCP Registry schema
├── glama.json                       # Glama MCP maintainer verification
├── smithery.yaml                    # Smithery stdio MCP config
├── mcp-server/
│   └── index.mjs                    # Zero-dependency Node.js stdio MCP server
├── skills/
│   └── b2b-domain-lead-enrichment/
│       └── SKILL.md                 # Agent Skill (npx skills add)
├── mcp/
│   ├── claude-desktop-config.json   # Hosted Apify MCP config for Claude Desktop
│   └── cursor-mcp.json              # Hosted Apify MCP config for Cursor / Windsurf
├── n8n/
│   ├── README.md
│   ├── enrich-b2b-company-domains-email-mx-tech-stack.json
│   ├── google-maps-to-domain-enricher-sheets.json
│   └── ats-hiring-signals-to-slack.json
├── make/
│   └── make-scenarios.md            # Step-by-step Make.com blueprints & filters
├── examples/
│   ├── curl-examples.sh
│   ├── node-enrich-domain.mjs
│   └── python-ats-jobs.py
└── SHOWCASE_CHECKLIST.md            # Free directory listing & distribution checklist
```

---

## License

MIT — see [`LICENSE`](LICENSE).

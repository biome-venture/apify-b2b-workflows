# Free Directory & Showcase Distribution Checklist

Zero-paid-ads distribution checklist for `biomee/b2b-domain-lead-enricher` and `biomee/ats-expansion-jobs-api`.

## 1. GitHub Public Toolkit (Automated / Ready)
- Repository: `https://github.com/biome-venture/apify-b2b-workflows`
- Topics to keep active: `apify`, `mcp-server`, `n8n-workflow`, `b2b-lead-enrichment`, `email-finder`, `ats-jobs`, `clay`

## 2. MCP Directories (Zero-Cost AI Agent Traffic)
Copy-paste metadata for submitting the hosted Apify MCP Server URL (`https://mcp.apify.com/?actors=biomee/b2b-domain-lead-enricher,biomee/ats-expansion-jobs-api`):

| Directory | Submission URL | Status |
| :--- | :--- | :--- |
| **Glama.ai MCP Directory** | `https://glama.ai/mcp/servers` -> Submit Server (link GitHub repo `biome-venture/apify-b2b-workflows`) | Ready (needs browser login/submit) |
| **Smithery.ai** | `https://smithery.ai` -> Publish MCP Server (reference GitHub repo + remote Apify MCP URL) | Ready (needs browser login/submit) |
| **PulseMCP** | `https://www.pulsemcp.com/submit` | Ready (needs browser submit) |
| **mcp.so** | `https://mcp.so/submit` | Ready (needs browser submit) |
| **punkpeye/awesome-mcp-servers** | PR adding entry pointing to `biome-venture/apify-b2b-workflows` | Ready |

## 3. API Marketplaces (Direct HTTP Worker Front)
Worker base URL: `https://domain-lead-enrichment-api.calcflow.workers.dev` (`openapi.json` ready in `distribution/enricher-api/`).
> **Margin guard:** Set `MAX_DOMAINS_PER_CALL = "1"` on the Cloudflare Worker before going live on RapidAPI/Zyla so 1 billed API call = 1 domain (`$9.99 / 1,500 calls` preserves > 90% gross margin).

| Platform | Target Action | Status |
| :--- | :--- | :--- |
| **RapidAPI Hub** | Add payout/tax info, set proxy secret `RAPIDAPI_PROXY_SECRET`, publish listing (`1 call = 1 domain`) | Drafted (`LISTINGS.md`) — needs Jeff payout/publish |
| **Zyla API Hub** | Add payout info, set `ZYLA_ORIGIN_KEY`, publish listing (`1 call = 1 domain`) | Drafted (`LISTINGS.md`) — needs Jeff payout/publish |

## 4. Automation Community Templates (High-Intent RevOps Traffic)
| Channel | Asset to Share | Status |
| :--- | :--- | :--- |
| **n8n Creators / Community Templates** | Upload `n8n/google-maps-to-domain-enricher-sheets.json` & `n8n/ats-hiring-signals-to-slack.json` | JSON templates ready |
| **Apify Discord (`#showcase`)** | Concise benchmark post (50-domain QA: 82.5% email coverage, 0 false positives, 1-3s single domain, $0 on 404) | Ready to post |
| **Reddit (`r/n8n`, `r/coldemail`, `r/clay`)** | Technical breakdown sharing free JSON templates & live output (never spammy) | Ready to post |

---
name: b2b-domain-lead-enrichment
description: Enrich company domains with deduplicated business emails, live DNS MX/SPF/DMARC verification, technology stack detection, and hiring or pricing signals via pure HTTP using the biomee/b2b-domain-lead-enricher Apify Actor or MCP server.
---

# B2B Domain Lead Enrichment

Use `biomee/b2b-domain-lead-enricher` when an agent or workflow needs verified contact emails, DNS deliverability checks, tech stack signatures, or buying signals from one or more company domains without launching a headless browser.

## Prerequisites

- An `APIFY_TOKEN` from Apify Console (`https://console.apify.com/settings/integrations`).

## Option 1: Direct Sync HTTP Call (Fastest for Single or Small Batches)

Run synchronously and receive flat JSON items in ~1–3 seconds per domain:

```bash
curl -X POST "https://api.apify.com/v2/acts/biomee~b2b-domain-lead-enricher/run-sync-get-dataset-items?token=${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "singleDomain": "copper.com",
    "maxPagesPerDomain": 5,
    "verifyMx": true,
    "detectTechStack": true
  }'
```

For multiple domains, pass `"domains": ["copper.com", "stripe.com"]` with `"concurrency": 5` and `"requestTimeoutMs": 8000`.

## Option 2: MCP Server (`stdio` or Hosted Streamable HTTP)

Local `stdio` (Node >= 18):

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

Hosted Apify MCP endpoint:

```text
https://mcp.apify.com/?actors=biomee/b2b-domain-lead-enricher,biomee/ats-expansion-jobs-api
```

## Key Output Fields (Flat JSON)

- `domain`, `url`, `status` (`"enriched"`, `"no_signal"`, or `"unreachable"`), `httpStatus`
- `primaryEmail`, `emailCount`, `emails[]` (`email`, `type`: `"role" | "personal"`, `isRoleBased`, `sourceUrl`, `mxValid`)
- `hasValidMx`, `hasSpf`, `hasDmarc`, `mxRecords[]`, `emailProvider`
- `techStack[]`, `socials` (`linkedin`, `x`, `github`, `youtube`, `instagram`, `facebook`)
- `isHiring`, `careersUrl`, `hasPricingPage`, `pricingUrl`, `hasLlmsTxt`, `llmsTxtUrl`

## Cost & Budget Guardrails

- Unreachable, 404, empty, or parked domains return `status: "unreachable"` or `"no_signal"` and trigger **$0** in Pay-Per-Event charges.
- Always pass `?maxTotalChargeUsd=0.25` (or set `ACTOR_MAX_TOTAL_CHARGE_USD`) on automated batch runs to cap spend.

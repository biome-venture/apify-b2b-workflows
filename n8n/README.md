# n8n Workflows (Ready to Import)

Both templates use standard **HTTP Request** nodes (no custom community plugins required) and read `APIFY_TOKEN` from your n8n environment variables (`$env.APIFY_TOKEN`).

## 1. B2B Lead Enrichment (`google-maps-to-domain-enricher-sheets.json`)
- **Input:** Any list of domains (swap the sample Code node for Google Maps Scraper, HubSpot, or Google Sheets).
- **Actor:** [`biomee/b2b-domain-lead-enricher`](https://apify.com/biomee/b2b-domain-lead-enricher)
- **Filter:** Keeps only `status === "enriched"` and `hasValidMx === true`.
- **Output columns:** `domain`, `companyName`, `primaryEmail`, `emailProvider`, `techStack`, `linkedin`, `isHiring`, `hasPricingPage`.

## 2. ATS Hiring Signals Monitor (`ats-hiring-signals-to-slack.json`)
- **Trigger:** Weekly schedule (adjust cron/interval as needed).
- **Actor:** [`biomee/ats-expansion-jobs-api`](https://apify.com/biomee/ats-expansion-jobs-api)
- **Filter:** Keeps only `status === "ok"`.
- **Output columns:** `companySlug`, `ats`, `title`, `department`, `location`, `isRemote`, `techSignals`, `jobUrl`.

## Import Steps
1. Open n8n -> **Workflows** -> **Import from File**.
2. Set `APIFY_TOKEN` in your n8n environment (or replace `={{ $env.APIFY_TOKEN }}` in the HTTP Request query parameter).
3. Attach your destination node (Google Sheets, HubSpot, Airtable, or Slack) after the **Format** node.

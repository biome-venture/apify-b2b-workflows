# n8n Workflows (Ready to Import)

All templates use standard **HTTP Request** nodes (no custom community plugins required), enforce a `maxTotalChargeUsd=0.25` safety cap, and read `APIFY_TOKEN` from your n8n environment variables (`$env.APIFY_TOKEN`).

## 1. Enrich B2B Company Domains (Recommended) (`enrich-b2b-company-domains-email-mx-tech-stack.json`)
- **Input:** Any list of domains or URLs (includes built-in URL-to-domain normalizer + validator).
- **Actor:** [`biomee/b2b-domain-lead-enricher`](https://apify.com/biomee/b2b-domain-lead-enricher?utm_source=github&utm_medium=n8n_readme&utm_campaign=b2b_enricher)
- **Filter:** Keeps only `status === "enriched"` and `hasValidMx === true`.
- **Output columns:** `domain`, `companyName`, `primaryEmail`, `emailCount`, `emailProvider`, `hasSpf`, `hasDmarc`, `techStack`, `linkedin`, `isHiring`, `careersUrl`, `hasPricingPage`, `hasLlmsTxt`.

## 2. Google Maps / Sheets to Domain Enricher (`google-maps-to-domain-enricher-sheets.json`)
- **Input:** Raw domains from Google Maps Scraper, HubSpot, or Google Sheets.
- **Actor:** [`biomee/b2b-domain-lead-enricher`](https://apify.com/biomee/b2b-domain-lead-enricher?utm_source=github&utm_medium=n8n_readme&utm_campaign=b2b_enricher)

## 3. ATS Hiring Signals Monitor (`ats-hiring-signals-to-slack.json`)
- **Trigger:** Weekly schedule (adjust cron/interval as needed).
- **Actor:** [`biomee/ats-expansion-jobs-api`](https://apify.com/biomee/ats-expansion-jobs-api?utm_source=github&utm_medium=n8n_readme&utm_campaign=ats_jobs)
- **Filter:** Keeps only `status === "ok"`.
- **Output columns:** `companySlug`, `ats`, `title`, `department`, `location`, `isRemote`, `techSignals`, `jobUrl`.

## Import Steps
1. Open n8n -> **Workflows** -> **Import from File**.
2. Set `APIFY_TOKEN` in your n8n environment (or replace `={{ $env.APIFY_TOKEN }}` in the HTTP Request query parameter).
3. Attach your destination node (Google Sheets, HubSpot, Airtable, or Slack) after the **Format** node.

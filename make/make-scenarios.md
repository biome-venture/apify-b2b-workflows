# Make (Integromat) Scenario Blueprints

Both scenarios run via pure HTTP (1–3s per target, `$0` on 404 or dead domains).

- **Importable Blueprint JSON:** [`enrich-b2b-domains-make-blueprint.json`](enrich-b2b-domains-make-blueprint.json) — download and click **More (...) -> Import Blueprint** in Make.com, then paste your Apify token in Module 2 (`Authorization: Bearer YOUR_APIFY_TOKEN`).

## Scenario 1: B2B Domain & Email Enrichment
- **Actor:** [`biomee/b2b-domain-lead-enricher`](https://apify.com/biomee/b2b-domain-lead-enricher?utm_source=make&utm_medium=blueprint&utm_campaign=b2b_enricher)
- **Pricing:** `$0.003` per enriched domain + `$0.001` per MX-verified email (`$0` on 404/parked domains).

### Steps
1. **Trigger:** Google Sheets (*Watch Rows*), Airtable, or Webhook delivering `domain`.
2. **Module 1 — Apify (`Run an Actor`)** *(or HTTP `Make a request` to `run-sync-get-dataset-items`)*:
   - Actor: `biomee/b2b-domain-lead-enricher`
   - Wait for finish: `Yes`
   - Input JSON:
     ```json
     {
       "singleDomain": "{{1.domain}}",
       "maxPagesPerDomain": 5,
       "verifyMx": true,
       "detectTechStack": true
     }
     ```
3. **Module 2 — Apify (`Get Dataset Items`):**
   - Dataset ID: `{{2.defaultDatasetId}}`
4. **Filter (`Deliverable Only`):**
   - `status` Equal to `enriched`
   - AND `hasValidMx` Equal to `true`
5. **Destination (HubSpot / Pipedrive / Google Sheets):**
   - Map `primaryEmail`, `emailProvider`, `techStack`, `socials.linkedin`, `isHiring`, `careersUrl`, `hasPricingPage`.

---

## Scenario 2: Weekly ATS Hiring Signal Alert
- **Actor:** [`biomee/ats-expansion-jobs-api`](https://apify.com/biomee/ats-expansion-jobs-api?utm_source=make&utm_medium=blueprint&utm_campaign=ats_jobs)
- **Pricing:** `$0.003` per job extracted (`$0` on 404/zero-match boards).

### Steps
1. **Trigger:** Schedule (*Every Monday 08:00*).
2. **Module 1 — Apify (`Run an Actor`):**
   - Actor: `biomee/ats-expansion-jobs-api`
   - Wait for finish: `Yes`
   - Input JSON:
     ```json
     {
       "companies": ["figma", "linear", "https://jobs.lever.co/zoox"],
       "keywords": ["RevOps", "Account Executive", "AI", "Snowflake"],
       "maxJobsPerCompany": 25,
       "includeDescriptionText": false
     }
     ```
3. **Module 2 — Apify (`Get Dataset Items`):**
   - Dataset ID: `{{2.defaultDatasetId}}`
4. **Filter (`Active Jobs`):**
   - `status` Equal to `ok`
5. **Destination (Slack / CRM):**
   - Route `companySlug`, `ats`, `title`, `location`, `detectedTechSignals`, and `jobUrl`.

# Make (Integromat) Scenario Blueprints

## Scenario 1: B2B Domain & Email Enrichment
1. **Trigger:** Google Sheets (*Watch Rows*), Airtable, or Webhook delivering `domain`.
2. **Module 1 — Apify (`Run an Actor`):**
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

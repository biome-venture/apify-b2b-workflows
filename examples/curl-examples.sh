#!/usr/bin/env bash
set -euo pipefail

: "${APIFY_TOKEN:?Set APIFY_TOKEN in your environment}"

echo "=== 1. Enrich a single domain ==="
curl -sS -X POST \
  "https://api.apify.com/v2/acts/biomee~b2b-domain-lead-enricher/run-sync-get-dataset-items?token=${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{"singleDomain":"copper.com","verifyMx":true,"detectTechStack":true}' | head -c 1200
echo ""

echo "=== 2. Extract ATS job postings + tech signals ==="
curl -sS -X POST \
  "https://api.apify.com/v2/acts/biomee~ats-expansion-jobs-api/run-sync-get-dataset-items?token=${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{"singleCompany":"https://jobs.ashbyhq.com/linear","keywords":["TypeScript","AI"],"maxJobsPerCompany":5}' | head -c 1200
echo ""

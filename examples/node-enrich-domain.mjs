// Usage: APIFY_TOKEN=apify_api_... node examples/node-enrich-domain.mjs copper.com
const token = process.env.APIFY_TOKEN;
if (!token) {
  console.error("Missing APIFY_TOKEN environment variable.");
  process.exit(1);
}

const domain = process.argv[2] || "copper.com";
const url = `https://api.apify.com/v2/acts/biomee~b2b-domain-lead-enricher/run-sync-get-dataset-items?token=${encodeURIComponent(token)}`;

const res = await fetch(url, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({
    singleDomain: domain,
    maxPagesPerDomain: 5,
    verifyMx: true,
    detectTechStack: true,
  }),
});

if (!res.ok) {
  throw new Error(`Apify API error ${res.status}: ${await res.text()}`);
}

const items = await res.json();
console.log(JSON.stringify(items, null, 2));

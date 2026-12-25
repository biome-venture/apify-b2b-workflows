"""Usage: APIFY_TOKEN=apify_api_... python examples/python-ats-jobs.py https://jobs.ashbyhq.com/linear"""
import json
import os
import sys
import urllib.parse
import urllib.request

token = os.environ.get("APIFY_TOKEN")
if not token:
    raise SystemExit("Missing APIFY_TOKEN environment variable.")

company = sys.argv[1] if len(sys.argv) > 1 else "https://jobs.ashbyhq.com/linear"
url = (
    "https://api.apify.com/v2/acts/biomee~ats-expansion-jobs-api/"
    f"run-sync-get-dataset-items?token={urllib.parse.quote(token)}"
)

payload = json.dumps({
    "singleCompany": company,
    "keywords": ["TypeScript", "AI"],
    "maxJobsPerCompany": 10,
    "includeDescriptionText": False,
}).encode("utf-8")

req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
with urllib.request.urlopen(req, timeout=90) as resp:
    items = json.load(resp)

print(json.dumps(items, indent=2))

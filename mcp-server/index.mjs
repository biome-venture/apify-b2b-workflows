#!/usr/bin/env node
/**
 * Zero-dependency stdio MCP Server for biomee's pure-HTTP Apify B2B Actors:
 *   - biomee/b2b-domain-lead-enricher
 *   - biomee/ats-expansion-jobs-api
 *
 * Works with `npx -y github:biome-venture/apify-b2b-workflows` (requires Node >= 18).
 * Set APIFY_TOKEN in env to execute live tool calls; `tools/list` works without a token.
 */
import readline from "node:readline";

const SERVER_INFO = {
  name: "biomee-b2b-mcp",
  version: "1.0.0",
};

const SUPPORTED_PROTOCOLS = new Set(["2024-11-05", "2025-03-26", "2025-06-18"]);

const TOOLS = [
  {
    name: "enrich_b2b_domain",
    description:
      "Enrich one or more company domains with deduplicated emails, live DNS MX/SPF/DMARC verification, email provider detection, 40+ tech stack signatures, social links, and hiring/pricing/llms.txt buying signals via pure HTTP (1-3s per domain, $0 on 404/parked domains).",
    inputSchema: {
      type: "object",
      properties: {
        singleDomain: {
          type: "string",
          description: "Single company domain or URL (e.g. 'copper.com').",
        },
        domains: {
          type: "array",
          items: { type: "string" },
          description: "Optional batch list of company domains or URLs.",
        },
        maxPagesPerDomain: {
          type: "integer",
          minimum: 1,
          maximum: 10,
          default: 5,
          description: "Maximum HTML pages crawled per domain (1-10).",
        },
        verifyMx: {
          type: "boolean",
          default: true,
          description: "Run live DNS MX, SPF, and DMARC verification.",
        },
        detectTechStack: {
          type: "boolean",
          default: true,
          description: "Detect hosting, frameworks, CMS, CRM, analytics, and payment tools.",
        },
        maxTotalChargeUsd: {
          type: "number",
          minimum: 0.01,
          description: "Optional Apify budget cap in USD for this call (e.g. 0.10).",
        },
      },
    },
  },
  {
    name: "search_ats_jobs",
    description:
      "Extract normalized open job postings and 45+ detected tech stack signals from Greenhouse, Lever (US & EU), Ashby, and SmartRecruiters career boards via pure HTTP ($0 on 404 or zero-match boards).",
    inputSchema: {
      type: "object",
      properties: {
        singleCompany: {
          type: "string",
          description: "Company ATS board URL or slug (e.g. 'https://jobs.ashbyhq.com/linear' or 'figma').",
        },
        companies: {
          type: "array",
          items: {
            oneOf: [
              { type: "string" },
              {
                type: "object",
                properties: {
                  ats: {
                    type: "string",
                    enum: ["greenhouse", "lever", "lever-eu", "ashby", "smartrecruiters"],
                  },
                  slugOrUrl: { type: "string" },
                },
                required: ["slugOrUrl"],
              },
            ],
          },
          description: "Optional list of company ATS boards to query in one run.",
        },
        keywords: {
          type: "array",
          items: { type: "string" },
          description: "Optional title/description keyword filter (e.g. ['RevOps', 'TypeScript']).",
        },
        locationFilter: {
          type: "string",
          description: "Optional case-insensitive location substring filter.",
        },
        remoteOnly: {
          type: "boolean",
          default: false,
          description: "Return only remote roles when true.",
        },
        maxJobsPerCompany: {
          type: "integer",
          minimum: 1,
          maximum: 200,
          default: 20,
          description: "Maximum jobs returned per company board.",
        },
        includeDescriptionText: {
          type: "boolean",
          default: false,
          description: "Include plain-text job description (keep false for compact LLM context).",
        },
      },
    },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function sendResult(id, result) {
  send({ jsonrpc: "2.0", id, result });
}

function sendError(id, code, message, data) {
  const error = { code, message };
  if (data !== undefined) error.data = data;
  send({ jsonrpc: "2.0", id, error });
}

async function runApifyActor(actorSlug, input, maxTotalChargeUsd) {
  const token = (process.env.APIFY_TOKEN || "").trim();
  if (!token) {
    return {
      isError: true,
      content: [
        {
          type: "text",
          text: "Missing APIFY_TOKEN environment variable. Get your Apify API token at https://console.apify.com/settings/integrations or use https://apify.com/biomee/b2b-domain-lead-enricher?utm_source=mcp&utm_medium=stdio&utm_campaign=b2b_enricher",
        },
      ],
    };
  }

  const url = new URL(
    `https://api.apify.com/v2/acts/${actorSlug}/run-sync-get-dataset-items`
  );
  url.searchParams.set("token", token);
  url.searchParams.set("format", "json");
  if (typeof maxTotalChargeUsd === "number" && maxTotalChargeUsd > 0) {
    url.searchParams.set("maxTotalChargeUsd", String(maxTotalChargeUsd));
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 120000);
  try {
    const res = await fetch(url.toString(), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(input),
      signal: controller.signal,
    });
    const text = await res.text();
    if (!res.ok) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Apify API returned HTTP ${res.status}: ${text.slice(0, 800)}`,
          },
        ],
      };
    }
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = text;
    }
    return {
      content: [
        {
          type: "text",
          text: typeof parsed === "string" ? parsed : JSON.stringify(parsed, null, 2),
        },
      ],
    };
  } catch (err) {
    return {
      isError: true,
      content: [
        {
          type: "text",
          text: `Request failed: ${err instanceof Error ? err.message : String(err)}`,
        },
      ],
    };
  } finally {
    clearTimeout(timer);
  }
}

async function handleToolCall(name, args) {
  const safeArgs = args && typeof args === "object" ? args : {};
  if (name === "enrich_b2b_domain") {
    const { maxTotalChargeUsd, ...rest } = safeArgs;
    if (!rest.singleDomain && (!Array.isArray(rest.domains) || rest.domains.length === 0)) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: "Provide either 'singleDomain' (e.g. 'copper.com') or a non-empty 'domains' array.",
          },
        ],
      };
    }
    return runApifyActor("biomee~b2b-domain-lead-enricher", rest, maxTotalChargeUsd);
  }

  if (name === "search_ats_jobs") {
    const { maxTotalChargeUsd, ...rest } = safeArgs;
    if (!rest.singleCompany && (!Array.isArray(rest.companies) || rest.companies.length === 0)) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: "Provide either 'singleCompany' (e.g. 'https://jobs.ashbyhq.com/linear') or a non-empty 'companies' array.",
          },
        ],
      };
    }
    return runApifyActor("biomee~ats-expansion-jobs-api", rest, maxTotalChargeUsd);
  }

  return null;
}

async function handleMessage(msg) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0") {
    if (msg && msg.id !== undefined) {
      sendError(msg.id, -32600, "Invalid Request");
    }
    return;
  }

  const { id, method, params } = msg;

  // Notifications have no id and expect no response.
  if (id === undefined) {
    return;
  }

  if (method === "initialize") {
    const reqVersion = params?.protocolVersion;
    const protocolVersion = SUPPORTED_PROTOCOLS.has(reqVersion) ? reqVersion : "2024-11-05";
    sendResult(id, {
      protocolVersion,
      capabilities: {
        tools: { listChanged: false },
      },
      serverInfo: SERVER_INFO,
    });
    return;
  }

  if (method === "ping") {
    sendResult(id, {});
    return;
  }

  if (method === "tools/list") {
    sendResult(id, { tools: TOOLS });
    return;
  }

  if (method === "tools/call") {
    const toolName = params?.name;
    const toolArgs = params?.arguments;
    const out = await handleToolCall(toolName, toolArgs);
    if (out === null) {
      sendError(id, -32601, `Unknown tool: ${String(toolName)}`);
      return;
    }
    sendResult(id, out);
    return;
  }

  sendError(id, -32601, `Method not found: ${String(method)}`);
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    sendError(null, -32700, "Parse error");
    return;
  }
  void handleMessage(parsed);
});

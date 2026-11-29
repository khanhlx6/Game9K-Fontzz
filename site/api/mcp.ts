import { FAMILIES, fallback, SITE_URL as APP_SITE_URL, type Family } from "../src/data";

const runtimeEnv = (globalThis as any).process?.env as Record<string, string | undefined> | undefined;
const SITE_URL = (runtimeEnv?.FONTZZ_PUBLIC_URL || APP_SITE_URL).replace(/\/+$/, "");
const MCP_URL = `${SITE_URL}/mcp`;
const REPOSITORY_URL = "https://github.com/khanhlx6/Game9K-Fontzz";
const LICENSE_URL = `${REPOSITORY_URL}/blob/main/LICENSE`;
const VERSION = "1.0.0";
const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const WEIGHTS = [100, 200, 300, 400, 500, 600, 700, 800, 900];
const GROUPS = ["sans", "serif", "display", "mono"] as const;

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Authorization, Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Protocol-Version, Mcp-Session-Id",
  "Cache-Control": "no-store",
};

const SERVER_INSTRUCTIONS = [
  "Game9K Fontzz is a read-only MCP server for 36 original variable-font families.",
  "Use list_font_families to browse by style or keyword, get_font_family for a complete family spec and install CSS, and generate_font_css for one or more hosted WOFF2 fonts.",
  "Font assets are served from the Game9K Fontzz Vercel site and licensed under SIL Open Font License 1.1.",
  "To use this alongside the Game9K theme server, add https://game9k-fontzz.vercel.app/mcp as a second Streamable HTTP MCP server next to https://game9k-theme.vercel.app/mcp.",
].join("\n");

const TOOL_DEFINITIONS = [
  {
    name: "list_font_families",
    title: "Browse Game9K Fontzz families",
    description:
      "Browse and filter all 36 Game9K Fontzz variable-font families. Returns family names, style/category, usage description, hosted WOFF2 URL, download ZIP URL, weights, and license.",
    inputSchema: {
      type: "object",
      properties: {
        group: {
          type: "string",
          enum: [...GROUPS],
          description: "Optional family group: sans, serif, display, or mono.",
        },
        query: {
          type: "string",
          description: "Optional keyword search across family name, style, description, sample, and group.",
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: FAMILIES.length,
          default: FAMILIES.length,
          description: "Maximum number of families to return.",
        },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_font_family",
    title: "Get a Game9K Fontzz family",
    description:
      "Get full details for one family, including its hosted variable WOFF2 file, ZIP download, available weights, SIL OFL license, fallback stack, and copy-ready @font-face CSS.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          enum: FAMILIES.map((family) => family.key),
          description: "Family slug, for example halden, folio, signal, or vesper.",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "generate_font_css",
    title: "Generate hosted font CSS",
    description:
      "Generate @font-face CSS for selected Game9K Fontzz variable fonts. Use slugs: [\"all\"] to export all families. Hosted font URLs support cross-origin web use.",
    inputSchema: {
      type: "object",
      properties: {
        slugs: {
          type: "array",
          minItems: 1,
          items: { type: "string" },
          description: "One or more family slugs, or [\"all\"] for the complete collection.",
        },
      },
      required: ["slugs"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
];

function fontUrl(family: Family): string {
  return `${SITE_URL}/fonts/${family.key}.woff2`;
}

function zipUrl(family: Family): string {
  return `${SITE_URL}/downloads/${encodeURIComponent(family.name)}.zip`;
}

function cssFamilyName(family: Family): string {
  return `"${family.name.replace(/\\/g, "\\\\").replace(/"/g, "\\\"")}"`;
}

function fontFaceCss(family: Family): string {
  return [
    "@font-face {",
    `  font-family: ${cssFamilyName(family)};`,
    `  src: url("${fontUrl(family)}") format("woff2");`,
    "  font-style: normal;",
    "  font-weight: 100 900;",
    "  font-display: swap;",
    "}",
  ].join("\n");
}

function toFontRecord(family: Family) {
  return {
    slug: family.key,
    name: family.name,
    group: family.group,
    style: family.kind,
    description: family.blurb,
    sample: family.sample,
    suggestedHeadline: family.headline,
    accent: family.accent,
    accentDark: family.accentDark,
    weights: WEIGHTS,
    variable: true,
    format: "WOFF2",
    fontUrl: fontUrl(family),
    downloadUrl: zipUrl(family),
    fallback: fallback(family),
    license: "SIL Open Font License 1.1",
    licenseUrl: LICENSE_URL,
    css: fontFaceCss(family),
  };
}

function resourceList() {
  return [
    {
      uri: "fontzz://catalog.json",
      name: "Game9K Fontzz family catalog",
      description: "JSON metadata and hosted assets for all 36 variable-font families.",
      mimeType: "application/json",
    },
    {
      uri: "fontzz://fonts/all.css",
      name: "All hosted font-face declarations",
      description: "Copy-ready @font-face CSS for all 36 hosted WOFF2 font files.",
      mimeType: "text/css",
    },
    {
      uri: "fontzz://license",
      name: "Font license information",
      description: "SIL Open Font License 1.1 details and the repository license URL.",
      mimeType: "text/plain",
    },
    ...FAMILIES.map((family) => ({
      uri: `fontzz://fonts/${family.key}.json`,
      name: `${family.name} font specification`,
      description: `${family.kind} variable font, with hosted WOFF2 and installation CSS.`,
      mimeType: "application/json",
    })),
  ];
}

function rpcResult(id: unknown, result: unknown) {
  return { jsonrpc: "2.0", id, result };
}

function rpcError(id: unknown, code: number, message: string) {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

function toolText(value: unknown) {
  return {
    content: [{ type: "text", text: JSON.stringify(value, null, 2) }],
  };
}

function toolError(message: string) {
  return { content: [{ type: "text", text: message }], isError: true };
}

function asRecord(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function resourceContents(uri: string) {
  if (uri === "fontzz://catalog.json") {
    return {
      uri,
      mimeType: "application/json",
      text: JSON.stringify(
        {
          name: "Game9K Fontzz",
          count: FAMILIES.length,
          siteUrl: SITE_URL,
          license: "SIL Open Font License 1.1",
          licenseUrl: LICENSE_URL,
          fonts: FAMILIES.map(toFontRecord),
        },
        null,
        2,
      ),
    };
  }

  if (uri === "fontzz://fonts/all.css") {
    return {
      uri,
      mimeType: "text/css",
      text: `/* Game9K Fontzz — ${FAMILIES.length} variable families; SIL Open Font License 1.1 */\n\n${FAMILIES.map(fontFaceCss).join("\n\n")}\n`,
    };
  }

  if (uri === "fontzz://license") {
    return {
      uri,
      mimeType: "text/plain",
      text: `All Game9K Fontzz fonts are licensed under the SIL Open Font License 1.1. The full license is available at ${LICENSE_URL}. Family ZIP downloads also include the license file.`,
    };
  }

  const match = /^fontzz:\/\/fonts\/([a-z0-9-]+)\.json$/.exec(uri);
  if (match) {
    const family = FAMILIES.find((item) => item.key === match[1]);
    if (!family) return null;
    return { uri, mimeType: "application/json", text: JSON.stringify(toFontRecord(family), null, 2) };
  }

  return null;
}

function handleTool(name: unknown, rawArgs: unknown) {
  const args = asRecord(rawArgs);

  if (name === "list_font_families") {
    const rawGroup = args.group;
    if (rawGroup !== undefined && !GROUPS.includes(rawGroup as (typeof GROUPS)[number])) {
      return toolError(`Unknown group. Choose one of: ${GROUPS.join(", ")}.`);
    }

    const query = typeof args.query === "string" ? args.query.trim().toLowerCase() : "";
    const requestedLimit = Number.isInteger(args.limit) ? Number(args.limit) : FAMILIES.length;
    const limit = Math.max(1, Math.min(FAMILIES.length, requestedLimit));
    const matches = FAMILIES.filter((family) => {
      if (rawGroup && family.group !== rawGroup) return false;
      if (!query) return true;
      return [family.name, family.key, family.group, family.kind, family.blurb, family.sample]
        .join(" ")
        .toLowerCase()
        .includes(query);
    }).slice(0, limit);

    return toolText({ count: matches.length, total: FAMILIES.length, fonts: matches.map(toFontRecord) });
  }

  if (name === "get_font_family") {
    if (typeof args.slug !== "string") return toolError("Provide a font family slug.");
    const slug = args.slug.trim().toLowerCase();
    const family = FAMILIES.find((item) => item.key === slug);
    if (!family) {
      return toolError(`Unknown font family. Available slugs: ${FAMILIES.map((item) => item.key).join(", ")}.`);
    }
    return toolText(toFontRecord(family));
  }

  if (name === "generate_font_css") {
    if (!Array.isArray(args.slugs) || args.slugs.length === 0 || args.slugs.some((slug) => typeof slug !== "string")) {
      return toolError('Provide slugs as a non-empty array of family names, or ["all"].');
    }

    const slugs = (args.slugs as string[]).map((slug) => slug.trim().toLowerCase());
    const selected = slugs.includes("all")
      ? FAMILIES
      : FAMILIES.filter((family) => slugs.includes(family.key));
    const unknown = slugs.filter((slug) => slug !== "all" && !FAMILIES.some((family) => family.key === slug));
    if (unknown.length > 0) {
      return toolError(`Unknown family slug(s): ${unknown.join(", ")}. Use list_font_families to find valid slugs.`);
    }
    if (selected.length === 0) return toolError("No font families matched the supplied slugs.");

    return toolText({
      count: selected.length,
      families: selected.map((family) => family.name),
      css: `/* Game9K Fontzz hosted fonts — SIL Open Font License 1.1 */\n\n${selected.map(fontFaceCss).join("\n\n")}\n`,
    });
  }

  return toolError(`Unknown tool: ${String(name)}. Available tools: ${TOOL_DEFINITIONS.map((tool) => tool.name).join(", ")}.`);
}

function handleRpcMessage(message: unknown) {
  const request = asRecord(message);
  const id = Object.prototype.hasOwnProperty.call(request, "id") ? request.id : undefined;
  const method = request.method;
  const params = asRecord(request.params);

  if (request.jsonrpc !== "2.0" || typeof method !== "string") {
    return { notification: false, body: rpcError(id ?? null, -32600, "Invalid Request") };
  }

  // MCP notifications, including notifications/initialized, intentionally have no response body.
  if (id === undefined) return { notification: true, body: undefined };

  if (method === "initialize") {
    const requestedVersion = params.protocolVersion;
    const protocolVersion =
      typeof requestedVersion === "string" && PROTOCOL_VERSIONS.includes(requestedVersion)
        ? requestedVersion
        : PROTOCOL_VERSIONS[0];
    return {
      notification: false,
      body: rpcResult(id, {
        protocolVersion,
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
          prompts: { listChanged: false },
        },
        serverInfo: { name: "game9k-fontzz", title: "Game9K Fontzz MCP", version: VERSION },
        instructions: SERVER_INSTRUCTIONS,
      }),
    };
  }

  if (method === "ping") return { notification: false, body: rpcResult(id, {}) };

  if (method === "tools/list") {
    return { notification: false, body: rpcResult(id, { tools: TOOL_DEFINITIONS }) };
  }

  if (method === "tools/call") {
    return {
      notification: false,
      body: rpcResult(id, handleTool(params.name, params.arguments)),
    };
  }

  if (method === "resources/list") {
    return { notification: false, body: rpcResult(id, { resources: resourceList() }) };
  }

  if (method === "resources/read") {
    const uri = params.uri;
    if (typeof uri !== "string") {
      return { notification: false, body: rpcError(id, -32602, "A resource URI is required.") };
    }
    const contents = resourceContents(uri);
    if (!contents) return { notification: false, body: rpcError(id, -32602, `Unknown resource: ${uri}`) };
    return { notification: false, body: rpcResult(id, { contents: [contents] }) };
  }

  if (method === "prompts/list") {
    return { notification: false, body: rpcResult(id, { prompts: [] }) };
  }

  return { notification: false, body: rpcError(id, -32601, `Method not found: ${method}`) };
}

function sendJson(res: any, status: number, body?: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  for (const [key, value] of Object.entries(CORS_HEADERS)) res.setHeader(key, value);
  res.setHeader("Mcp-Protocol-Version", PROTOCOL_VERSIONS[0]);
  if (body === undefined) return res.end();
  return res.end(JSON.stringify(body));
}

function sendEmpty(res: any, status: number) {
  res.statusCode = status;
  for (const [key, value] of Object.entries(CORS_HEADERS)) res.setHeader(key, value);
  res.setHeader("Allow", "GET, POST, OPTIONS");
  return res.end();
}

async function readBody(req: any): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === "string") return JSON.parse(req.body);
    const nodeBuffer = (globalThis as any).Buffer;
    if (nodeBuffer?.isBuffer(req.body)) return JSON.parse(req.body.toString("utf8"));
    return req.body;
  }

  const raw = await new Promise<string>((resolve, reject) => {
    let body = "";
    req.on("data", (chunk: any) => {
      body += typeof chunk === "string" ? chunk : chunk?.toString?.("utf8") ?? String(chunk);
      if (body.length > 1_000_000) reject(new Error("Request body exceeds 1 MB."));
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
  return JSON.parse(raw);
}

export default async function handler(req: any, res: any) {
  if (req.method === "OPTIONS") return sendEmpty(res, 204);

  if (req.method === "GET") {
    const accept = Array.isArray(req.headers?.accept) ? req.headers.accept.join(",") : String(req.headers?.accept || "");
    if (accept.includes("text/event-stream")) return sendEmpty(res, 405);
    return sendJson(res, 200, {
      name: "Game9K Fontzz MCP",
      version: VERSION,
      description: "Read-only MCP server for 36 hosted Game9K Fontzz variable-font families.",
      endpoint: MCP_URL,
      transport: "Streamable HTTP (stateless)",
      authorization: "none",
      protocolVersions: PROTOCOL_VERSIONS,
      tools: TOOL_DEFINITIONS.map(({ name, title, description }) => ({ name, title, description })),
      resources: resourceList().map(({ uri, name, description, mimeType }) => ({ uri, name, description, mimeType })),
    });
  }

  if (req.method !== "POST") return sendEmpty(res, 405);

  let message: unknown;
  try {
    message = await readBody(req);
  } catch {
    return sendJson(res, 400, rpcError(null, -32700, "Parse error: expected a valid JSON-RPC request."));
  }

  if (Array.isArray(message)) {
    return sendJson(res, 400, rpcError(null, -32600, "Batch JSON-RPC requests are not supported."));
  }

  const result = handleRpcMessage(message);
  if (result.notification) return sendEmpty(res, 202);
  return sendJson(res, 200, result.body);
}

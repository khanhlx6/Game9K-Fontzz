# Game9K Fontzz MCP

Game9K Fontzz exposes its 36 variable-font families as a public, read-only **Streamable HTTP MCP** server.

- **Endpoint:** `https://game9k-fontzz.vercel.app/mcp`
- **Transport:** Streamable HTTP, stateless JSON-RPC
- **Authentication:** none; the server only reads font metadata and generates CSS
- **Font assets:** `https://game9k-fontzz.vercel.app/fonts/<slug>.woff2`
- **License:** SIL Open Font License 1.1

## Tools

- `list_font_families` — search by style/group or keyword; returns metadata, WOFF2 URLs, ZIP downloads, weights, and license.
- `get_font_family` — fetch a family specification and ready-to-use `@font-face` CSS.
- `generate_font_css` — generate CSS for selected families, or pass `slugs: ["all"]` for the full collection.

The server also exposes MCP resources for the full catalog (`fontzz://catalog.json`), all CSS (`fontzz://fonts/all.css`), individual family specs (`fontzz://fonts/<slug>.json`), and license details (`fontzz://license`).

## Connect it alongside Game9K Themes

In the `hallmark-designai` project, add Fontzz as a second remote server. Keep the existing Game9K theme server entry and add `fontzz-fonts`:

```json
{
  "mcpServers": {
    "game9k-themes": {
      "type": "http",
      "url": "https://game9k-theme.vercel.app/mcp"
    },
    "fontzz-fonts": {
      "type": "http",
      "url": "https://game9k-fontzz.vercel.app/mcp"
    }
  }
}
```

For Claude Code, the equivalent command is:

```sh
claude mcp add --transport http fontzz-fonts https://game9k-fontzz.vercel.app/mcp
```

Once connected, an agent can browse fonts with `list_font_families`, inspect a candidate with `get_font_family`, then use `generate_font_css` to apply the hosted variable font in a project. The hosted WOFF2 files allow cross-origin use and are served with long-lived cache headers.

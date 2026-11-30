# This Is The Way

To build the future.

Guides for improving AI agents and practicing continuous agentic engineering.

## Development

All build tooling lives in the `site/` directory:

```bash
cd site
bun install
bun run dev
```

## Build

```bash
cd site
bun run build
```

Output goes to `site/dist/`.

To check fragment scrolling and agent-text links in a real browser, serve `site/dist/` on localhost and run `node --test scripts/check-fragment-navigation.mjs` from `site/`. The check uses Node.js 22+ and installed Chrome; set `CHROME_BIN` for another Chromium browser and `PREVIEW_URL` if the server is not at `http://127.0.0.1:4187`.

## Deployment

Pushes to `main` automatically deploy to GitHub Pages via GitHub Actions.

To enable deployment:
1. Go to repo Settings > Pages
2. Set "Source" to "GitHub Actions"

## License

[ISC](LICENSE)

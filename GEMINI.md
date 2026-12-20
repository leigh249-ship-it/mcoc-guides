# MCOC Guides – rules for AI assistants

Astro 5 + Tailwind 4 static site (Marvel Contest of Champions guides). Deployed to Cloudflare; every push to `main` publishes automatically.

## Workflow
- Work only on the `gemini-work` branch. Never push to `main` and never merge into it.
- Run `npm run build` before every commit. It validates references, fails if any champion file still contains "TBD", runs the Astro schema checks, and builds search.
- Do not edit `.github/workflows/`, `wrangler.jsonc` or anything secret. Never commit tokens or `.env` files.

## Content rules
- Guides are JSON files in `src/content/{story,epilogue,everest,carina}/`. The schemas are in `src/content.config.ts`.
- Champions are JSON files in `src/content/champions/` (slug like `magneto-red.json`). Create stubs with `npm run scaffold:champs` (edit `scripts/roster-seed.txt` first), then fill in every TBD.
- Every `champId`, `defenderId`, counter and synergy `partnerId` must match a champion file name. Every node id must exist in `src/data/nodes.json`.
- Guide filenames must not contain dots (use `6-1-1.json`, not `6.1.1.json`).
- Do not invent game facts. If unsure about a champion, node, or counter, say so and leave it out.

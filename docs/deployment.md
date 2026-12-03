# Deployment — Cloudflare Pages

Live setup as of 2026-12-03.

- Account: Transcend Systems (David's Cloudflare account, holds the `perceptivehealing.com` zone)
- Project: `perceptive-healing` (Pages project names are not renamable — repo is `perceptive-healing-website`, project keeps the original name), production branch `main`
- Production URL: https://perceptive-healing.pages.dev
- Deploy method: direct upload (no build step)
  - `wrangler pages deploy public --project-name perceptive-healing` from the repo root
  - `functions/` is picked up automatically (Pages Functions: `functions/api/contact.js` → `POST /api/contact`)
- Custom domains attached to the project: `perceptivehealing.com`, `www.perceptivehealing.com`
  - DNS activation pending: apex + www need proxied CNAME records pointing at `perceptive-healing.pages.dev`
  - Old origin (previous site) is dead (522s), so flipping DNS disrupts nothing live

## Layout rule

Only the contents of `public/` are served. Everything else (`docs/`, `research/`) is repository-only and must never land in the deploy directory — a 2026-12-03 mid-run deploy root-served the repo and briefly exposed `research/` drafts; this layout prevents a repeat.

Reference commands used to create the project:

```
wrangler pages project create perceptive-healing --production-branch main
wrangler pages deploy public --project-name perceptive-healing
```

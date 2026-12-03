# perceptive-healing-website

Static site for **Perceptive Healing** — Melissa's massage therapy, bodywork/somatic healing, and life coaching practice. Deployed on Cloudflare Pages, custom domain `perceptivehealing.com`.

## Stack

Deliberately plain: raw HTML, CSS, and vanilla JavaScript. No framework, no build step, no CMS. Pages Functions (in `functions/`) provide the contact form backend.

## Layout

- `public/` — **the deploy directory.** Only files in here are served by Cloudflare Pages:
  - `index.html`, `contact.html` — pages (more added as content lands)
  - `css/`, `js/` — styles and progressive enhancement
  - `images/` — optimized web images only (pipeline in `docs/image-pipeline.md`; originals are NOT committed)
- `functions/` — Cloudflare Pages Functions at repo root (`functions/api/contact.js` handles the contact form; auto-detected from the project root on deploy)
- `research/` — salvage from the archived old site (Wayback scrape; reference only, never deployed)
- `docs/` — deployment notes, content drafts, decisions
- Everything outside `public/` must never be deployed — see `docs/deployment.md` (2026-12-03 lesson).

## Deployment (Cloudflare Pages)

- Production branch: `main`
- Build command: none (static output lives in `public/`; Pages Functions auto-detected from `functions/`)
  - Deploy: `wrangler pages deploy public --project-name perceptive-healing`
- Custom domains: `perceptivehealing.com` and `www.perceptivehealing.com`
- Project managed via Wrangler (`wrangler pages`); no secrets live in this repo

See `docs/deployment.md` for the live setup details.

## Conventions

- Public repo: only site content and reference material. **Never** commit credentials, API tokens, or client personal information.
- Design/branding pending: styling is placeholder until mockups are approved.
- Image optimization pass required before any photo ships (source photos are ~10MB).

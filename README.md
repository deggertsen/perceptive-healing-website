# perceptive-healing

Static site for **Perceptive Healing** — Melissa's massage therapy, bodywork/somatic healing, and life coaching practice. Deployed on Cloudflare Pages, custom domain `perceptivehealing.com`.

## Stack

Deliberately plain: raw HTML, CSS, and vanilla JavaScript. No framework, no build step, no CMS. Pages Functions (in `functions/`) provide the contact form backend.

## Layout

- `index.html`, `contact.html` — pages (more added as content lands)
- `css/`, `js/` — styles and progressive enhancement
- `functions/` — Cloudflare Pages Functions (`functions/api/contact.js` handles the contact form)
- `images/` — optimized web images (see `images/README.md`; originals are NOT committed)
- `research/` — salvage from the archived old site (Wayback scrape; reference only, not published)
- `docs/` — deployment notes and decisions

## Deployment (Cloudflare Pages)

- Production branch: `main`
- Build command: none (static output at repo root; Pages Functions auto-detected from `functions/`)
- Custom domains: `perceptivehealing.com` and `www.perceptivehealing.com`
- Project managed via Wrangler (`wrangler pages`); no secrets live in this repo

See `docs/deployment.md` for the live setup details.

## Conventions

- Public repo: only site content and reference material. **Never** commit credentials, API tokens, or client personal information.
- Design/branding pending: styling is placeholder until mockups are approved.
- Image optimization pass required before any photo ships (source photos are ~10MB).

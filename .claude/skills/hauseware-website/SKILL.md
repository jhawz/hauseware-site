---
name: hauseware-website
description: Change, check or publish the HauseWare company website (Astro static site). Use for any page, product, legal or styling change, or a release of the site.
---

# HauseWare website workflow

Economical and correct: change the smallest thing, keep facts in one place, prove it with the Docker check.

## 1. Before you edit
- Read `AGENTS.md` (hard rules) and `src/data/company.ts` (facts).
- A product status, email, price, legal name or domain change goes in `company.ts` ONLY. Pages read from it.
- If the change needs a fact nobody confirmed, leave a `TODO:` value and ask Joe. Never guess.

## 2. Make the change
- New page: `src/pages/<path>.astro` using `layouts/Base.astro` (title + description props required, description 50-160 chars).
- New legal doc: `src/pages/legal/<slug>.mdx` with `layout: ../../layouts/LegalMd.astro`; link it from `legal/index.astro` and `components/Footer.astro`.
- Styling: extend `src/styles/global.css` tokens; keep contrast AA in both light and dark (`prefers-color-scheme`).
- No external scripts/fonts/embeds/analytics (privacy promise on the site).
- Headings in order (one h1), every link with discernible text, images with alt.
- Screenshots: add to `src/data/screenshots.ts` (WebP under `public/images/`), demo data only or hosts/IPs/usernames blurred.
- Link previews: `Base.astro` emits Open Graph + `summary_large_image` tags with an absolute https image. Pass `image` to use a page-specific 1200x630 card. After changing screenshots or the tagline, run `npm run social-card` (in the check image) to re-render `public/og/hauseware-suite.jpg` from `scripts/social/card.html`. The release gate fails any page without preview tags.

## 3. Check (must pass before handing over)
- Fast loop: `npm run build && npm run check:html && npm run check:links`.
- Full gate: `tools/check.sh` (Linux/macOS) or `powershell -ExecutionPolicy Bypass -File tools\check.ps1` (Windows Docker Desktop). Runs astro check, build, html-validate, link check, axe on every page (light/dark, 1280px/390px, no sideways scroll), Lighthouse thresholds.
- Re-run only the failed step while fixing; run the full gate once at the end.
- Release: `SITE_URL=https://www.<domain> tools/check.sh --release` must pass (no `TODO:` facts, real domain, legal not draft unless `ALLOW_DRAFT_LEGAL=1`).

## 4. Publish (needs Joe's OK each time)
- Commit with an `Assistant: Claude` trailer, push to `main`.
- Run the "Check and deploy website" workflow (manual) or, once Joe enables the push trigger, pushing deploys.
- After deploy: open the live home page, `/legal/privacy/`, `/.well-known/security.txt`; confirm HTTPS and the www/apex redirect.

## 5. Keep in sync
- App privacy changes: update `/legal/privacy/`, the OmniShell in-app text and the Google Sites policy together; note it in `docs/legal-review.md`.
- New product release (Desktop, Wear OS, Pro on sale): update `company.ts` statuses, product page, refund/EULA wording, Play/Store links.
- `security.txt` Expires is build-time + 1 year: redeploy at least yearly.
- Full feature lists live in `src/data/features.ts` and show behind "Show all features" (`AllFeatures.astro`, a native `<details>`) on each app page. When an app ships an update, move its tagged group ("Next update", "Being built") into the untagged groups, and only then. Never list Pro, prices or limits there.

## Common failures
- `valid-id` from html-validate on numbered headings is already relaxed; other html-validate errors are real.
- axe `color-contrast`: adjust tokens in `global.css`, check both schemes.
- Lighthouse SEO < 0.95: usually a missing/short meta description or non-descriptive link text ("click here").
- Docker image tag in `Dockerfile.check` and the workflow must equal the `playwright` version in package.json.

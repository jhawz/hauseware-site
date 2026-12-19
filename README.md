# HauseWare website

The company website for HauseWare (OmniShell for Android, OmniShell Desktop, OmniShell for Wear OS),
built with [Astro](https://astro.build) as a fully static site: no cookies, no analytics, no third-party requests.

## Quick start

```sh
npm ci
npm run dev        # http://localhost:4321
```

## Checks (run before every push)

Everything runs in Docker so results match on any machine and in GitHub Actions:

```sh
tools/check.sh                    # macOS/Linux
powershell -ExecutionPolicy Bypass -File tools\check.ps1   # Windows (Docker Desktop)
```

The check runs, in order: `astro check` (types), build, HTML validation (html-validate),
internal link check (linkinator; `CHECK_EXTERNAL=1` adds external links), accessibility with axe-core
on every page in light/dark mode at desktop and phone widths (plus a no-sideways-scroll check),
and Lighthouse (performance ≥ 0.9, accessibility = 1, best practices ≥ 0.95, SEO ≥ 0.95).
Reports go to `reports/lighthouse/`.

Release gate (`tools/check.sh --release` or `npm run check:release`): fails while any company fact in
`src/data/company.ts` is still a `TODO:` placeholder, `SITE_URL` is unset, or legal pages are marked draft
(unless `ALLOW_DRAFT_LEGAL=1`).

## Deploy

`.github/workflows/deploy.yml` runs the same checks in the same container image, then publishes to GitHub Pages.
Every push to `main` runs it and publishes automatically; it can still be started by hand (`workflow_dispatch`). See `docs/hosting-and-dns.md`.

## Where things live

| What | Where |
|---|---|
| Company facts (name, email, legal entity, domain) | `src/data/company.ts` (single source of truth) |
| Pages | `src/pages/` (`.astro`, legal pages are `.mdx`) |
| Layout, header, footer, styles | `src/layouts/`, `src/components/`, `src/styles/global.css` |
| Check scripts | `scripts/`, `lighthouserc.cjs`, `.htmlvalidate.json`, `Dockerfile.check` |
| Hosting/DNS plan | `docs/hosting-and-dns.md` |
| Legal review checklist | `docs/legal-review.md` |
| Assistant rules | `AGENTS.md`, `.claude/skills/hauseware-website/SKILL.md` |

## Known

`npm audit` reports moderate advisories in build-time-only dependencies (svgo/css-what via Astro). They don't
ship to visitors (the output is static HTML/CSS) and the site processes no untrusted input at build time.

# HauseWare website edge-case catalog

The website's part of the OmniShell suite edge-case catalog. The apps share one list (`docs/edge-cases.md`
in the OmniShell Android, Desktop and Wear OS repositories); this file holds the `EC-WEB-*` cases. IDs are
never reused; a case that stops applying is marked `retired` with the date and reason.

Most cases are checked automatically on every page by `scripts/check-edge-cases.mjs` (`npm run check:edge`),
which runs inside the Docker check (`tools/check.sh` or `tools\check.ps1`) after the axe check and before
Lighthouse. **Before asking Joe to merge or deploy, the Docker check must pass.** When a bug is found on the
site, add a row here and a check in `check-edge-cases.mjs` (or the right script) in the same change.

Status: `auto: <script>` checked by the Docker check; `manual: <how>`; `OPEN` known and not fixed; `GAP` should be checked and is not.

| ID | Edge case | Origin | Status |
| --- | --- | --- | --- |
| EC-WEB-001 | Light and dark colour scheme on every page, at phone (390px) and desktop (1280px) width: contrast AA, nothing hidden | Joe, 2026-12-19 | auto: check-a11y.mjs (axe, light 1280px and dark 390px), check-edge-cases.mjs (all four combinations: sideways scroll, images, clipping) |
| EC-WEB-002 | 390px phone width: no sideways scrolling, nothing cut off | Joe | auto: check-a11y.mjs, check-edge-cases.mjs |
| EC-WEB-003 | 200% and 400% page zoom (640 and 320 CSS px) and 200% text-only zoom: no sideways scrolling, no clipped text. **Found by the first run**: the Contact table scrolled sideways at 400% because the email address could not wrap; table cells now wrap long words | Joe; first run 2026-12-19 | auto: check-edge-cases.mjs (zoom 200%, zoom 400%, text 200%) |
| EC-WEB-004 | Missing image, stylesheet, font or icon (any same-site request that fails or returns 400+); an image without `alt` | Joe | auto: check-edge-cases.mjs; alt also html-validate and axe |
| EC-WEB-005 | Broken link between pages; a same-page `#anchor` with no target | Joe | auto: check-links.mjs (linkinator, pages), check-edge-cases.mjs (anchors). External links: `CHECK_EXTERNAL=1` only |
| EC-WEB-006 | Legal pages while drafts: each shows the "Draft for review" notice; once `legalDraft` is false none does, and a release needs `ALLOW_DRAFT_LEGAL=1` to publish drafts | Joe; legal review | auto: check-edge-cases.mjs, release-gate.mjs |
| EC-WEB-007 | No request to another site (the privacy promise: no external scripts, fonts, analytics or embeds) | AGENTS.md | auto: check-edge-cases.mjs |
| EC-WEB-008 | A mistyped address gets the 404 page with a 404 status and a link home | Hunt | auto: check-edge-cases.mjs |
| EC-WEB-009 | Page works with JavaScript off (static site): one h1, no sideways scroll, images load | Hunt | auto: check-edge-cases.mjs (no JavaScript view) |
| EC-WEB-010 | Exactly one h1 and a non-empty title on every page | Hunt | auto: check-edge-cases.mjs; meta description length in Lighthouse SEO |
| EC-WEB-011 | `TODO:` company facts or the placeholder domain never reach a release | AGENTS.md | auto: release-gate.mjs (`--release`) |
| EC-WEB-012 | `security.txt` Expires is build time plus one year: the site must be redeployed yearly | SKILL.md | manual: check the date after each deploy |
| EC-WEB-013 | Product status on the site matches the apps (Android available US only, Desktop and Watch not yet) | Release 1.0 | manual: compare `src/data/company.ts` with the Android resume handoff before a release |
| EC-WEB-014 | Reduced motion and forced colours (Windows High Contrast) | Hunt | GAP |
| EC-WEB-015 | Very long words or product names in headings at 320px | Hunt | auto (zoom 400% view catches sideways scroll); GAP for a dedicated fixture |
| EC-WEB-016 | An old URL kept as a redirect stub (`/products/omnishell/` after the rename to Mobile) points at a page that exists and shows a visible link. Found when the first check crashed on the redesign's stub | Hunt, 2026-12-19 | auto: check-edge-cases.mjs |

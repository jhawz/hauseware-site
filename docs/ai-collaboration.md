# Working with AI assistants on the HauseWare website

This site is built by the owner with AI assistants: Claude (Anthropic) and, when
the owner chooses, ChatGPT/Codex (OpenAI). The assistants cannot see each other's
conversations, so this repository is the only shared memory. Write down what the
next assistant needs here before a session ends.

**This repository is public.** Never write local folder paths, personal email
addresses, phone numbers, account names, secrets or private project details in
it, including in this file and in commit messages.

Start with `AGENTS.md` (Claude through `CLAUDE.md`), `README.md`, then this file.
For any change, follow `.claude/skills/hauseware-website/SKILL.md`.

## Current state (updated 2026-12-19)

- Astro static site, no cookies, analytics or third-party requests. Company facts
  live only in `src/data/company.ts`; unknown facts stay `TODO:` values, and the
  release check refuses to publish while any remain.
- Product status as published: OmniShell for Android available (US only);
  OmniShell Desktop in development; OmniShell for Wear OS planned; Pro not on
  sale yet. Change it only in `company.ts`, and only when the owner confirms.
  The Wear OS app is now being built as a standalone watch app, so its
  description may need an update once the owner approves the wording.
- Legal pages are drafts (`legalDraft = true`) until the owner approves reviewed
  text (`docs/legal-review.md`).
- Hosting: GitHub Pages from a public repository, DNS kept at the current
  registrar (`docs/hosting-and-dns.md`). The deploy workflow is manual only
  (`workflow_dispatch`). On 2026-12-19 the repository was being created on
  GitHub and pushed for the first time, with the owner's approval. DNS changes,
  enabling the push trigger and publishing still need the owner.
- Checks: `tools/check.sh` or `tools/check.ps1` (Docker) must pass before any
  commit is handed over.

## Related projects

The site describes the OmniShell apps (Android, Desktop, Wear OS). Each app has
its own repository and its own handoff doc; this site never copies their code or
internal notes.

## Ending a session

1. Run the Docker check and record the result in your handoff entry.
2. Update "Current state" above and add a Handoff log entry below.
3. List anything uncommitted and say whether it is ready.

## Handoff log

### 2026-12-19, Claude (edge-case checks)
- Joe asked for a maintained edge-case suite across the OmniShell repos, website included ("Ok to everything you ask for in relation to this whole project").
- Branch `claude/edge-case-suite` (worktree `..\hauseware-site-edge-cases`), rebased on `origin/main` ae2adba (link-preview thumbnails). Merged into `main` and pushed on 2026-12-20 (this deploys the site), under Joe's "Ok to everything" and after the Docker check below.
- New `scripts/check-edge-cases.mjs` (`npm run check:edge`, in the Docker check after axe): both colour schemes at 390px and 1280px, 200% and 400% zoom, 200% text, no JavaScript; fails on sideways scroll, clipped text, missing files or images, other-site requests, dead #anchors, legal draft notice, 404 status, broken redirect stubs. Catalog `docs/edge-cases.md` (EC-WEB-001..016).
- Found and fixed: the Contact table scrolled sideways at 400% zoom (long email could not wrap); table cells now use `overflow-wrap: anywhere`.
- Verified: Docker check (image tag `hauseware-site-check-edge`, so the main tag is untouched) EXIT 0 on ae2adba + this branch: links 32 checked, 0 broken; axe 15 pages x 2 modes, 0 problems; edge cases 16 pages x 8 views + 1 redirect, 0 problems; html-validate 0 errors; Lighthouse all results processed.

Newest first.

### 2026-12-19, Claude (this handoff doc)
- The owner asked that every ChatGPT/Codex handoff doc be current. This file is new.
- Branch `claude/ai-handoff-docs-1219` from `main` `c7ae190`. Docs only; no site code changed, so the Docker check was not rerun.
- Next: the owner decides on merging this branch.

### Template
```
### YYYY-MM-DD, <assistant> (<topic>)
- What the owner asked for.
- Branch, base commit, new commit hashes.
- Checks run and their result.
- Not done / known gaps.
- Next step and who decides.
```

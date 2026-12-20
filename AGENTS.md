# Rules for AI assistants (Claude, Codex, others)

Read `README.md` first, then `docs/ai-collaboration.md` (current state and handoff log). Use the skill at `.claude/skills/hauseware-website/SKILL.md` for any change.

1. **Facts only from Joe.** Company facts live in `src/data/company.ts`. Never invent a legal name, address,
   founder name, price, release date, customer count, certification or testimonial. Unknown = `TODO:` value.
2. **Don't impersonate.** No other company's logos or trade dress. Third-party trademarks only to describe compatibility, with the attribution line in the footer.
3. **Products' status is honest.** OmniShell for Android: available (US only as of 2026-12-19). Desktop: in development. Wear OS: planned. Pro: not on sale yet. Update `company.ts` when this changes, never page by page.
4. **Legal pages stay drafts** (`legalDraft = true`) until Joe says a reviewed version is approved. Any change to app data handling must update `/legal/privacy/`, the in-app privacy text and the Google Sites policy together.
5. **No tracking.** No analytics, cookies, external fonts, CDNs or embeds without Joe's explicit OK (and a privacy policy update).
6. **Run the Docker check** (`tools/check.sh` / `tools/check.ps1`) before every commit you hand over; it must pass.
7. **Needs Joe's OK:** creating/renaming the GitHub repo, publishing, DNS changes at Dynu, changing Play's privacy URL.
   Note: every push to `main` publishes to the live site (https://www.hauseware.com), so run `tools/check.ps1` first.
8. Commits get an `Assistant: Claude` / `Assistant: Codex` trailer.

- **Driving any UI** (web page, Windows app, Android phone or emulator, Wear emulator): load the `ui-operator` skill first (`%USERPROFILE%\.claude\skills\ui-operator\SKILL.md`; source in `%USERPROFILE%\Documents\code\agency-agents\skills\ui-operator`). Claim the device with its `ui_claim.ps1`, never screenshot sensitive screens, and add what you learn to its `LESSONS.md`.
9. **Edge cases.** The Docker check includes `npm run check:edge` (`docs/edge-cases.md`, `EC-WEB-*`). A site bug found gets a
   row there and a check in `scripts/check-edge-cases.mjs` in the same change. Skill `omnishell-edge-cases`, agent `edge-case-hunter`.

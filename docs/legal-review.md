# Legal pages: review checklist

All legal pages show a **"Draft for review"** banner while `legalDraft = true` in `src/data/company.ts`.
These drafts were written by an AI assistant from the app's real behaviour. They are not legal advice.
Have a lawyer review them before relying on them, especially before Pro goes on sale.

## Facts Joe must supply (`src/data/company.ts`; the release gate blocks publishing until set)

- [ ] `legalName`: the legal entity (LLC? sole proprietor "Joe … doing business as HauseWare"?). If no entity exists yet, consider forming one before selling; it limits personal liability.
- [ ] `governingLaw`: usually the state where the business is registered.
- [ ] `postalAddress`: a business address or PO box (Play's trader declaration, due Feb 1 2027, will show an address publicly too; use the same one).
- [ ] Domain → `SITE_URL`.

## Decisions for Joe

- [ ] **Refunds after 48 hours**: draft offers refunds within 14 days only if a paid feature doesn't work and can't be fixed, or for duplicate charges. Change the window or terms if you prefer.
- [ ] **EULA liability cap**: greater of what the user paid in 12 months or US $10.
- [ ] **EULA "won't remove a paid feature you bought"** promise (section 6). Keep or drop.
- [ ] **Privacy policy**: should the site's `/legal/privacy/` replace the Google Sites policy as Play's privacy URL? (Keep the Google Sites page live until Play is switched; Play reviews the change.)
- [ ] Existing 1.0 users get Pro automatically: say it on the site when Pro launches?

## Things a lawyer should look at

- Disclaimer and limitation-of-liability wording for your state.
- Whether a separate Desktop (Microsoft Store) EULA is needed; the Store has its own standard licence terms.
- State privacy laws (for example California) if you ever add analytics, accounts or sync.
- Wear OS / Desktop sync: the privacy policy must be updated before any feature sends data between devices or through a server.

## Keep in sync

The OmniShell section of `/legal/privacy/` mirrors the live policy at https://sites.google.com/view/omnishell-privacy (Dec 14 2026) and the in-app privacy text in the OmniShell repo. Change all three together.

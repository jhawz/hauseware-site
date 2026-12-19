# Hosting and DNS

## Decision (recommended, pending Joe's OK)

| Option | Cost | Verdict |
|---|---|---|
| **GitHub Pages** (public repo, deploy from GitHub Actions) | Free | **Recommended.** Free HTTPS, global CDN, apex + www with DNS kept at Dynu, deploy is a push. Public repos get free Actions minutes on standard runners. |
| Cloudflare Pages | Free | Good fallback if GitHub Actions stays blocked: Cloudflare builds the site itself (no GitHub minutes). But an apex domain on Cloudflare Pages requires moving the domain's nameservers to Cloudflare; with DNS staying at Dynu only `www` (CNAME) works. |
| Dynu web hosting | Paid | Not worth it for a static site: you'd pay for shared/VPS hosting and deploy by FTP/SSH, and you'd own patching and TLS renewals. |
| William & Mary resources | — | **Don't.** University acceptable-use policies generally forbid commercial use, and the site would vanish if the affiliation ends. A company site must be on infrastructure the company controls. |

Sources: [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/platform/custom-domains/).

Note: GitHub Pages on a **private** repo needs a paid GitHub plan. The site source has nothing secret, so a public repo is fine and is normal for company websites.

## DNS records at Dynu (GitHub Pages)

Do these **after** the repo exists and Pages is set to "GitHub Actions" with the custom domain entered in Settings > Pages (GitHub then verifies it).

| Host | Type | Value |
|---|---|---|
| `hauseware.com` (apex, blank host) | A | 185.199.108.153 |
| `hauseware.com` | A | 185.199.109.153 |
| `hauseware.com` | A | 185.199.110.153 |
| `hauseware.com` | A | 185.199.111.153 |
| `hauseware.com` | AAAA | 2606:50c0:8000::153 |
| `hauseware.com` | AAAA | 2606:50c0:8001::153 |
| `hauseware.com` | AAAA | 2606:50c0:8002::153 |
| `hauseware.com` | AAAA | 2606:50c0:8003::153 |
| `www` | CNAME | `jhawz.github.io` |

- Remove any existing A/AAAA/CNAME/redirect records for the apex and `www` first (Dynu "web redirect" or parked-page records conflict).
- Do **not** touch MX/TXT records used for email.
- Recommended: verify the domain under GitHub account Settings > Pages > Verified domains (adds a `_github-pages-challenge-<user>` TXT record) so nobody else can claim it.
- Set the primary custom domain to `www.hauseware.com` in the repo's Pages settings; GitHub redirects the apex to it. Tick "Enforce HTTPS" once the certificate is issued (can take up to 24 hours).
- Then set the repo variable `SITE_URL=https://www.hauseware.com`.

## Company email (recommended)

Use `support@hauseware.com` and `security@hauseware.com` instead of a Gmail address on a company site. Dynu offers email forwarding; point both at the existing inbox, then update `contactEmail`/`securityEmail` in `src/data/company.ts`.

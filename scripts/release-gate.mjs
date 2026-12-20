// Release gate: refuses to publish while confirmed company facts are still placeholders,
// or while the site URL is the placeholder domain. Legal pages may stay marked "Draft" only
// if ALLOW_DRAFT_LEGAL=1 is set on purpose.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const problems = [];
const company = readFileSync('src/data/company.ts', 'utf8');
for (const m of company.matchAll(/^\s*(\w+):\s*(['"`])TODO:(.*?)\2/gm)) problems.push(`company.ts: ${m[1]} is still a placeholder (${m[3].trim()})`);
const site = process.env.SITE_URL ?? '';
if (!site || site.includes('example')) problems.push('SITE_URL is not set to the real domain (for example SITE_URL=https://www.hauseware.com)');
if (/legalDraft\s*=\s*true/.test(company) && process.env.ALLOW_DRAFT_LEGAL !== '1') problems.push('legal pages are still marked as drafts (legalDraft = true). Set ALLOW_DRAFT_LEGAL=1 to publish drafts on purpose.');

// Belt and braces: nothing in the built HTML may contain a TODO placeholder.
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
try {
  for (const f of walk('dist').filter((f) => /\.(html|txt|xml)$/.test(f))) if (readFileSync(f, 'utf8').includes('TODO:')) problems.push(`${f} contains "TODO:"`);
} catch { problems.push('dist/ not found: run the build first'); }

// Link previews (Teams, Slack, LinkedIn, Facebook, X): every page needs og:title, og:image and a large
// Twitter card, and og:image must be an absolute https URL on SITE_URL whose file was built.
try {
  for (const f of walk('dist').filter((f) => f.endsWith('.html') && !f.endsWith('404.html'))) {
    const html = readFileSync(f, 'utf8');
    const meta = (k) => html.match(new RegExp(`<meta (?:property|name)="${k}" content="([^"]*)"`))?.[1];
    for (const k of ['og:title', 'og:description', 'og:image', 'twitter:card']) if (!meta(k)) problems.push(`${f}: missing ${k} (link previews)`);
    const img = meta('og:image');
    if (img && (!img.startsWith('https://') || (site && !img.startsWith(site.replace(/\/$/, ''))))) problems.push(`${f}: og:image must be an absolute https URL on SITE_URL, got ${img}`);
    if (img) { try { statSync(join('dist', new URL(img).pathname)); } catch { problems.push(`${f}: og:image file not in dist (${img})`); } }
    if (meta('twitter:card') && meta('twitter:card') !== 'summary_large_image') problems.push(`${f}: twitter:card should be summary_large_image`);
  }
} catch { /* dist missing is reported above */ }

if (problems.length) { console.error('Release gate FAILED:\n- ' + problems.join('\n- ')); process.exit(1); }
console.log('Release gate passed.');

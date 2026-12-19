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

if (problems.length) { console.error('Release gate FAILED:\n- ' + problems.join('\n- ')); process.exit(1); }
console.log('Release gate passed.');

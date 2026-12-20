// Edge-case checks for every built page (docs/edge-cases.md, EC-WEB-*). Complements check-a11y.mjs (axe rules)
// and check-links.mjs (links between pages): this one looks at what a visitor actually gets on screen.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { startServer } from './serve.mjs';
import { listPages } from './list-pages.mjs';

const port = 4324;
const origin = `http://127.0.0.1:${port}`;
const server = await startServer('dist', port);
const browser = await chromium.launch();
// EC-WEB-016: old URLs kept as redirect stubs (meta refresh). They are checked once, below, not as pages.
const htmlFile = (path) => join('dist', path.endsWith('/') ? `${path}index.html` : path);
const redirectOf = (path) => readFileSync(htmlFile(path), 'utf8').match(/<meta[^>]+http-equiv=["']refresh["'][^>]*url=([^"'>\s]+)/i)?.[1] ?? null;
const allPages = listPages();
const redirects = allPages.filter((p) => redirectOf(p)).map((p) => ({ path: p, target: redirectOf(p) }));
const pages = allPages.filter((p) => !redirectOf(p));
const legalDraft = /legalDraft\s*=\s*true/.test(readFileSync('src/data/company.ts', 'utf8'));

// EC-WEB-001/002/003: both colour schemes at phone and desktop width, 200% page zoom (a 1280px window shows
// 640 CSS px) and 400% (320 CSS px, WCAG 1.4.10 reflow), and text-only zoom to 200% (WCAG 1.4.4).
const variants = [
  { name: 'light 1280px', colorScheme: 'light', viewport: { width: 1280, height: 900 } },
  { name: 'dark 1280px', colorScheme: 'dark', viewport: { width: 1280, height: 900 } },
  { name: 'light 390px', colorScheme: 'light', viewport: { width: 390, height: 844 } },
  { name: 'dark 390px', colorScheme: 'dark', viewport: { width: 390, height: 844 } },
  { name: 'zoom 200%', colorScheme: 'light', viewport: { width: 640, height: 450 } },
  { name: 'zoom 400%', colorScheme: 'dark', viewport: { width: 320, height: 256 } },
  { name: 'text 200%', colorScheme: 'light', viewport: { width: 1280, height: 900 }, textZoom: 2 },
  { name: 'no JavaScript', colorScheme: 'light', viewport: { width: 390, height: 844 }, javaScriptEnabled: false },
];

let failures = 0;
const fail = (where, message) => { failures++; console.error(`[${where}] ${message}`); };

for (const v of variants) {
  const context = await browser.newContext({ colorScheme: v.colorScheme, viewport: v.viewport, javaScriptEnabled: v.javaScriptEnabled ?? true });
  for (const path of pages) {
    const where = `${v.name}] [${path}`;
    const page = await context.newPage();
    const badResponses = [];
    const outside = [];
    page.on('request', (r) => { if (!r.url().startsWith(origin) && !r.url().startsWith('data:')) outside.push(r.url()); });
    page.on('response', (r) => { if (r.status() >= 400 && r.url() !== `${origin}${path}`) badResponses.push(`${r.status()} ${r.url()}`); });
    page.on('requestfailed', (r) => { if (r.url().startsWith(origin)) badResponses.push(`failed ${r.url()}`); });
    const response = await page.goto(`${origin}${path}`, { waitUntil: 'load' });
    if (v.textZoom) await page.addStyleTag({ content: `html { font-size: ${v.textZoom * 100}% !important; }` });

    // EC-WEB-004: a missing image, stylesheet, font or icon; EC-WEB-007: nothing loads from another site.
    for (const r of badResponses) fail(where, `resource missing: ${r}`);
    for (const u of outside) fail(where, `loads from another site (privacy promise): ${u}`);

    const report = await page.evaluate(() => {
      const out = { overflow: false, wide: [], brokenImages: [], noAlt: [], clipped: [], missingAnchors: [], h1: 0, title: document.title };
      out.overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
      if (out.overflow) {
        for (const el of document.body.querySelectorAll('*')) {
          const r = el.getBoundingClientRect();
          if (r.right > window.innerWidth + 1 && r.width > 0 && out.wide.length < 3) out.wide.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''}`);
        }
      }
      for (const img of document.images) {
        if (img.loading === 'lazy') img.loading = 'eager';
        if (img.complete && img.naturalWidth === 0) out.brokenImages.push(img.currentSrc || img.src);
        if (!img.hasAttribute('alt')) out.noAlt.push(img.currentSrc || img.src);
      }
      // Text cut off by a fixed-size box: clipping is only a problem when the box hides its own text.
      for (const el of document.body.querySelectorAll('a, button, h1, h2, h3, p, li, label, span, td, th')) {
        const s = getComputedStyle(el);
        if (!['hidden', 'clip'].includes(s.overflowX) && !['hidden', 'clip'].includes(s.overflowY)) continue;
        if (el.classList.contains('sr-only') || el.closest('.sr-only, [hidden], [aria-hidden="true"]')) continue;
        if ((el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) && el.textContent.trim() && out.clipped.length < 3)
          out.clipped.push(`${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 40)}"`);
      }
      // EC-WEB-005: same-page anchors (#section) must land on an element; linkinator does not check fragments.
      for (const a of document.querySelectorAll('a[href*="#"]')) {
        const url = new URL(a.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash.length < 2) continue;
        const id = decodeURIComponent(url.hash.slice(1));
        if (!document.getElementById(id) && !document.getElementsByName(id).length) out.missingAnchors.push(url.hash);
      }
      out.h1 = document.querySelectorAll('h1').length;
      out.draftBanner = !!document.querySelector('.draft-banner');
      return out;
    });

    if (report.overflow) fail(where, `page scrolls sideways (wider than ${v.viewport.width}px): ${report.wide.join(', ')}`);
    for (const src of report.brokenImages) fail(where, `image did not load: ${src}`);
    for (const src of report.noAlt) fail(where, `image has no alt attribute: ${src}`);
    for (const c of report.clipped) fail(where, `text is cut off: ${c}`);
    for (const h of report.missingAnchors) fail(where, `link to ${h} has no target on the page`);
    if (path !== '/404.html' && response?.status() !== 200) fail(where, `status ${response?.status()}`);
    if (report.h1 !== 1) fail(where, `${report.h1} h1 headings (want exactly 1)`);
    if (!report.title.trim()) fail(where, 'page has no title');
    // EC-WEB-006: while legal pages are drafts, each says so; once approved, none still does.
    if (/^\/legal\/.+/.test(path)) {
      if (legalDraft && !report.draftBanner) fail(where, 'legal page is a draft but shows no "Draft for review" notice');
      if (!legalDraft && report.draftBanner) fail(where, 'legal pages are approved but this one still shows the draft notice');
    }
    await page.close();
  }
  await context.close();
}

// EC-WEB-016: each redirect stub points at a page that exists, and shows a link for anyone it does not move.
for (const { path, target } of redirects) {
  const response = await fetch(new URL(target, `${origin}${path}`));
  if (response.status !== 200) fail(`redirect ${path}`, `points at ${target}, which answers ${response.status}`);
  if (!readFileSync(htmlFile(path), 'utf8').includes(`href="${target}"`)) fail(`redirect ${path}`, `has no visible link to ${target}`);
}

// EC-WEB-008: a mistyped address gets the site's 404 page with a 404 status and a way back home.
{
  const page = await browser.newPage();
  const response = await page.goto(`${origin}/no-such-page-${Date.now()}/`);
  if (response?.status() !== 404) fail('404', `unknown page answered ${response?.status()}, want 404`);
  if (!(await page.locator('a[href="/"]').count())) fail('404', 'the 404 page has no link to the home page');
  await page.close();
}

await browser.close();
server.close();
console.log(`Edge cases: ${pages.length} pages x ${variants.length} views, ${redirects.length} redirect(s), ${failures} problem(s)`);
process.exit(failures ? 1 : 0);

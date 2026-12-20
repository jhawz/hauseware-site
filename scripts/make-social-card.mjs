// Renders the link-preview image (1200x630 JPEG, small enough for WhatsApp) used by Open Graph, Twitter/X, Teams, Slack and LinkedIn.
// Run after changing scripts/social/card.html or the screenshots it uses: npm run social-card
// (needs Playwright's Chromium; the check Docker image has it).
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mkdirSync } from 'node:fs';

const root = fileURLToPath(new URL('..', import.meta.url));
mkdirSync(`${root}public/og`, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(`${root}scripts/social/card.html`).href, { waitUntil: 'load' });
await page.screenshot({ path: `${root}public/og/hauseware-suite.jpg`, type: 'jpeg', quality: 88 });
// Apple touch icon (also used by some link unfurlers that ignore SVG favicons).
const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
await icon.setContent(`<html><body style="margin:0;background:#0b6e6e"><svg xmlns="http://www.w3.org/2000/svg" viewBox="4 4 24 24" width="180" height="180"><path d="M9 11l5 5-5 5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.5 21.5H23" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg></body></html>`);
await icon.screenshot({ path: `${root}public/apple-touch-icon.png`, type: 'png' });
await browser.close();
console.log('Wrote public/og/hauseware-suite.jpg and public/apple-touch-icon.png');

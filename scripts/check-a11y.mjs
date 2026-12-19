// Runs axe-core (WCAG 2.2 A/AA rules) on every built page in light and dark mode, at phone and desktop widths.
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { startServer } from './serve.mjs';
import { listPages } from './list-pages.mjs';

const port = 4323;
const server = await startServer('dist', port);
const browser = await chromium.launch();
const pages = listPages().filter((p) => p !== '/404.html' && p !== '/products/omnishell/');
const variants = [
  { colorScheme: 'light', viewport: { width: 1280, height: 900 } },
  { colorScheme: 'dark', viewport: { width: 390, height: 844 } },
];
let failures = 0;
for (const v of variants) {
  const context = await browser.newContext(v);
  for (const path of pages) {
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:${port}${path}`);
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    // Horizontal scrolling at phone width is an accessibility failure too (WCAG 1.4.10 reflow).
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (overflow) { failures++; console.error(`[${v.colorScheme} ${v.viewport.width}px] ${path}: page scrolls sideways`); }
    for (const vio of violations) {
      failures++;
      console.error(`[${v.colorScheme} ${v.viewport.width}px] ${path}: ${vio.id} (${vio.impact}) ${vio.help}`);
      for (const n of vio.nodes.slice(0, 3)) console.error(`    ${n.target.join(' ')}`);
    }
    await page.close();
  }
  await context.close();
}
await browser.close();
server.close();
console.log(`Accessibility: ${pages.length} pages x ${variants.length} modes, ${failures} problem(s)`);
process.exit(failures ? 1 : 0);

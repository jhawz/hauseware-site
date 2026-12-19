// Crawls the built site and fails on any broken internal link.
// External links are checked too when CHECK_EXTERNAL=1 (off by default: flaky, and some sites block bots).
import { LinkChecker } from 'linkinator';
import { startServer } from './serve.mjs';

const port = 4322;
const server = await startServer('dist', port);
const base = `http://127.0.0.1:${port}/`;
const checkExternal = process.env.CHECK_EXTERNAL === '1';
const checker = new LinkChecker();
const result = await checker.check({
  path: base,
  recurse: true,
  timeout: 15000,
  retry: true,
  linksToSkip: checkExternal ? ['^mailto:'] : ['^mailto:', `^(?!${base.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')})`],
});
server.close();
const broken = result.links.filter((l) => l.state === 'BROKEN');
const checked = result.links.filter((l) => l.state !== 'SKIPPED').length;
for (const l of broken) console.error(`BROKEN ${l.status ?? ''} ${l.url}  (on ${l.parent})`);
console.log(`Links: ${checked} checked, ${broken.length} broken${checkExternal ? '' : ' (external links skipped; set CHECK_EXTERNAL=1 to include)'}`);
process.exit(broken.length ? 1 : 0);

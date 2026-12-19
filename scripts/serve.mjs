// Tiny static server for dist/ used by the link, accessibility and Lighthouse checks.
// Mimics GitHub Pages: /foo/ -> foo/index.html, unknown paths -> 404.html with status 404.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon' };

export function startServer(root = 'dist', port = 4321) {
  const server = createServer(async (req, res) => {
    try {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      p = normalize(p).replace(/^(\.\.[/\\])+/, '');
      let file = join(root, p);
      try { if ((await stat(file)).isDirectory()) file = join(file, 'index.html'); } catch {}
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
      res.end(body);
    } catch {
      try { res.writeHead(404, { 'Content-Type': TYPES['.html'] }); res.end(await readFile(join(root, '404.html'))); }
      catch { res.writeHead(404); res.end('Not found'); }
    }
  });
  return new Promise((resolve) => server.listen(port, '127.0.0.1', () => resolve(server)));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.argv[2] ?? 4321);
  await startServer('dist', port);
  console.log(`Serving dist/ on http://127.0.0.1:${port}`);
}

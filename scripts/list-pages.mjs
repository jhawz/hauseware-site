// Lists every built HTML page as a site path ("/", "/legal/privacy/", ...). Shared by the checks.
import { readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

export function listPages(dist = 'dist') {
  const out = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith('.html')) {
        const rel = relative(dist, full).split(sep).join('/');
        out.push(rel === 'index.html' ? '/' : rel.endsWith('/index.html') ? `/${rel.slice(0, -'index.html'.length)}` : `/${rel}`);
      }
    }
  };
  walk(dist);
  return out.sort();
}

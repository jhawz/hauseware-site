// Lighthouse CI: audits key pages against the built site and fails below the thresholds.
const { execFileSync } = require('node:child_process');
const chromePath = process.env.CHROME_PATH || execFileSync('node', ['-e', "import('playwright').then(p=>console.log(p.chromium.executablePath()))"]).toString().trim();
const pages = ['/', '/products/mobile/', '/products/watch/', '/support/', '/legal/privacy/', '/legal/eula/'];
module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist',
      url: pages.map((p) => `http://localhost${p}`),
      numberOfRuns: 1,
      chromePath,
      settings: { chromeFlags: '--no-sandbox --headless=new', preset: 'desktop' },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 0.95 }],
      },
    },
    upload: { target: 'filesystem', outputDir: './reports/lighthouse' },
  },
};

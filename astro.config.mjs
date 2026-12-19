// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // `||`, not `??`: tools/check.ps1 and the deploy workflow pass SITE_URL even when it is unset, as an empty string.
  site: process.env.SITE_URL || 'https://www.hauseware.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/products/omnishell/') })],
});

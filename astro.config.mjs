// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { externalLinks } from './src/lib/external-links.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://davidgildeh.com',
  // Match WordPress permalinks: /2018/11/06/slug/
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-light', wrap: true },
    processor: satteri({ hastPlugins: [externalLinks] }),
  },
});

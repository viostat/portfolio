import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeWrapTables from './src/lib/rehype/wrap-tables.mjs';
import { notebookTheme } from './src/styles/shiki-notebook.mjs';

export default defineConfig({
  site: 'https://aidanerguner.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !page.includes('/404') }),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeKatex, { strict: false }], rehypeWrapTables],
    }),
    shikiConfig: { theme: notebookTheme, wrap: false },
  },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});

// @ts-check
/**
 * PREVIEW-ONLY CONFIG — builds the site with NO base path so it can be served
 * at a domain root (localhost:8080, sandbox preview, Cloudflare Pages, custom
 * domain). The production/deploy config lives in astro.config.mjs.
 *
 *   bun run build:preview      → dist-preview/
 *   bun run preview:serve      → serve dist-preview on :8080
 */
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://syedadua.github.io',
  // no `base` — everything resolves from the root
  trailingSlash: 'ignore',
  outDir: './dist-preview',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});

// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Project-page deploy target. By default this assumes the repo is named
// `portfolio` → https://syeda-duaa.github.io/portfolio/
//
// Override with env vars if the repo name differs, e.g.
//   REPO_NAME=my-site bun run build
// GitHub Actions sets GITHUB_REPOSITORY, so the workflow stays correct
// automatically for any repo name.
//
// For a custom domain (e.g. dua.is-a.dev): set SITE_URL, clear BASE_PATH,
// and add a CNAME file to /public.
const OWNER = process.env.GITHUB_REPOSITORY_OWNER || 'syeda-duaa';
const REPO = process.env.GITHUB_REPOSITORY?.split('/')[1] || process.env.REPO_NAME || 'portfolio';
const IS_USER_PAGE = REPO.toLowerCase() === `${OWNER.toLowerCase()}.github.io`;

const site = process.env.SITE_URL || `https://${OWNER}.github.io`;
const base = process.env.BASE_PATH ?? (IS_USER_PAGE ? '/' : `/${REPO}`);

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});

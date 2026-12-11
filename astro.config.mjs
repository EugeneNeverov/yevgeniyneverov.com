import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const customSite = process.env.SITE_URL?.trim() || undefined;
const site = customSite ?? 'https://eugeneneverov.github.io';
const base = customSite ? undefined : '/yevgeniyneverov.com';

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [mdx(), sitemap()],
  markdown: { shikiConfig: { theme: 'github-dark' } },
});

import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// The site is served from the custom domain at the host root.
// SITE_URL (repository variable) can still override the origin.
const site = process.env.SITE_URL?.trim() || 'https://yevgeniyneverov.com';
const base = undefined;

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'en', locales: ['en', 'ru'], routing: { prefixDefaultLocale: false } },
  redirects: { '/leadership/': `${base ?? ''}/approach/`, '/knowledge/': `${base ?? ''}/` },
  integrations: [mdx(), sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', ru: 'ru' } } })],
  markdown: { shikiConfig: { theme: 'github-dark' } },
});

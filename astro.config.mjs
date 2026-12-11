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
  trailingSlash: 'always',
  i18n: { defaultLocale: 'en', locales: ['en', 'ru'], routing: { prefixDefaultLocale: false } },
  redirects: { '/leadership/': `${base ?? ''}/approach/`, '/knowledge/': `${base ?? ''}/` },
  integrations: [mdx(), sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', ru: 'ru' } } })],
  markdown: { shikiConfig: { theme: 'github-dark' } },
});

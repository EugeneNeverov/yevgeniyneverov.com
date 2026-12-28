# Yevgeniy Neverov — Executive Website

Static executive website built with Astro, TypeScript and content collections.

## Current deployment target

The site is served from the custom domain at the host root:

`https://yevgeniyneverov.com/`

The domain is set in **Settings → Pages → Custom domain** and mirrored in `public/CNAME`. The repository variable `SITE_URL` can override the origin if the domain ever changes.

## Local development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run check
npm run build
```

## GitHub Pages

The workflow in `.github/workflows/deploy.yml`:

1. validates pull requests;
2. builds every push to `main`;
3. deploys `main` to GitHub Pages.

After creating `EugeneNeverov/yevgeniyneverov.com`, set **Settings → Pages → Source** to **GitHub Actions**.

## Content

- Contacts, social links, partners, portrait and testimonials: `src/data/site.ts`.
- All interface copy in English and Russian: `src/i18n/ui.ts`.
- Case studies: `src/content/work/en/` and `src/content/work/ru/` (same `page` value links the two languages).
- Partner logos: put files in `public/logos/` and set `logo` in `src/data/site.ts`.
- Portrait: put the photo in `public/` and set `portrait` in `src/data/site.ts`.
- Open Graph images: `python3 scripts/make-og.py` regenerates `public/og/en.png` and `public/og/ru.png`.

English lives at the site root, Russian under `/ru/`.

## SEO and AI search

- Structured data (schema.org JSON-LD graph: WebSite, Person, page type, plus Article, Service, FAQPage, BreadcrumbList where relevant) is built in `src/layouts/BaseLayout.astro`.
- `/llms.txt` is generated from site data for AI assistants and answer engines.
- Search Console and Yandex Webmaster: set repository variables `PUBLIC_GOOGLE_SITE_VERIFICATION` / `PUBLIC_YANDEX_VERIFICATION`, then submit `sitemap-index.xml`.
- `robots.txt` is only read by crawlers at the host root, so it takes effect once a custom domain is connected.

## Analytics

Set the repository variable `PUBLIC_CF_ANALYTICS_TOKEN` (Cloudflare Web Analytics, free) or `PUBLIC_PLAUSIBLE_DOMAIN` (Plausible) to enable cookieless analytics. The MVP intentionally avoids advertising pixels and non-essential cookies.

## Support

If this site or its articles are useful to you, you can support my work on [Ko-fi](https://ko-fi.com/yevgeniy).

# Yevgeniy Neverov — Executive Website

Static executive website built with Astro, TypeScript and content collections.

## Current deployment target

Until a custom domain is configured, the site is built for:

`https://eugeneneverov.github.io/yevgeniyneverov.com/`

When a custom domain is ready, set the repository variable `SITE_URL` to the full origin, for example `https://yevgeniyneverov.com`, and add `public/CNAME` with the domain name.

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

## Contact form

GitHub Pages is static. The contact form sends requests to a separate Cloudflare Worker in `worker/`, which stores qualified inbound opportunities in Notion. Never expose the Notion token in Astro public variables.

Required Worker secrets:

- `NOTION_TOKEN`
- `NOTION_DATA_SOURCE_ID`
- `ALLOWED_ORIGIN`

Public Astro variable:

- `PUBLIC_CONTACT_ENDPOINT`

## Analytics

Set `PUBLIC_PLAUSIBLE_DOMAIN` only after Plausible is configured. The MVP intentionally avoids advertising pixels and non-essential cookies.

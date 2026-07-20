# yevgeniyneverov.com

Executive-first personal website built with Astro and deployed to GitHub Pages.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Deployment

1. Create repository `EugeneNeverov/yevgeniyneverov.com`.
2. Push this project to `main`.
3. In **Settings → Pages**, set Source to **GitHub Actions**.
4. Configure the custom domain after registration and DNS setup.
5. Add repository variables `PUBLIC_PLAUSIBLE_DOMAIN` and `PUBLIC_CONTACT_ENDPOINT` when ready.

The contact endpoint is a separate Cloudflare Worker under `/worker`; Notion credentials must never be exposed in GitHub Pages client code.

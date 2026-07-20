# Technical architecture

Astro 7 + TypeScript + content collections + GitHub Pages + GitHub Actions. Forms post to a separate Cloudflare Worker because GitHub Pages cannot safely store a Notion secret. Plausible is optional and cookieless.

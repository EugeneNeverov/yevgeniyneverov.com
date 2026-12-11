import type { APIRoute } from 'astro';

export const prerender = true;

// Note: crawlers only read robots.txt at the host root. While the site lives under a
// GitHub Pages sub-path, this file is informative; it becomes effective on a custom domain.
const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'YandexAdditional'];

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const sitemap = new URL(`${base}/sitemap-index.xml`, site).toString();
  const lines = ['User-agent: *', 'Allow: /', ''];
  for (const bot of aiBots) lines.push(`User-agent: ${bot}`, 'Allow: /', '');
  lines.push(`Sitemap: ${sitemap}`);
  return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};

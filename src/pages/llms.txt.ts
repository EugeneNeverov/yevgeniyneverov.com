import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { contact, socials, testimonials } from '../data/site';
import { t } from '../i18n/ui';
import { projects } from '../data/projects';

export const prerender = true;

// llms.txt (https://llmstxt.org): a plain-text summary for AI assistants and answer engines.
export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const url = (p: string) => new URL(`${base}${p}`, site).toString();
  const en = t('en');
  const articles = (await getCollection('articles', ({ data }) => data.lang === 'en' && !data.draft));
  const work = (await getCollection('work', ({ data }) => data.lang === 'en' && !data.draft)).sort((a, b) => a.data.order - b.data.order);

  const lines = [
    '# Yevgeniy Neverov',
    '',
    `> ${en.meta.defaultDescription}`,
    '',
    'Also known as Eugene Neverov (Евгений Неверов). Based in Cyprus, works remotely.',
    '',
    '## Key facts',
    '',
    '- Product leader with 12+ years across GameTech, fintech and B2B platforms.',
    '- Xsolla, Product Owner, Launcher Platform (2024 to October 2026): roadmap and cross-product prioritization for a global gaming commerce platform, aligned across ten departments.',
    '- RedPad Games, CPO and co-founder (2017 to 2024): product portfolio, P&L, monetization, publishing and go-to-market; helped raise $3M+ and build an organization of about 70 people; partnerships with NVIDIA, Epic Games and AWS.',
    '- DAR, Senior Marketing Manager, Strategic Office (2018 to 2019): strategy across seven digital products; a bank-connected loyalty ecosystem grew transactions by 50% and revenue by 30% during the engagement.',
    '- Mentor at IGDA.',
    '- Open to Head of Product and CPO roles and to fractional CPO engagements.',
    '',
    '## Services',
    '',
    ...en.advisory.formats.map((f) => `- ${f.title}: ${f.text}`),
    '',
    '## Expertise',
    '',
    ...en.advisory.expertise.map((e) => `- ${e}`),
    '',
    '## Own projects',
    '',
    ...projects.map((p) => `- ${p.name.en}${p.name.ru !== p.name.en ? ` (${p.name.ru})` : ''}: ${p.tagline.en} Status: ${p.status.en}.${p.links.length ? ' ' + p.links.map((l) => l.url).join(' ') : ''}`),
    '',
    '## Recommendations (LinkedIn)',
    '',
    ...testimonials.map((q) => `- ${q.name}, ${q.role}: "${q.quote}"`),
    '',
    '## Pages',
    '',
    `- [Home](${url('/')}): positioning and the two ways to work together`,
    `- [Fractional CPO](${url('/advisory/')}): formats, fit, how an engagement starts, FAQ`,
    `- [Projects](${url('/projects/')}): products I build myself`,
    `- [Articles](${url('/articles/')}): notes on product leadership and AI tooling`,
    `- [Approach](${url('/approach/')}): leadership principles`,
    `- [About](${url('/about/')}): biography and career`,
    `- [Contact](${url('/contact/')}): email and social links`,
    `- [Russian version](${url('/ru/')})`,
    '',
    '## Case studies',
    '',
    ...work.map((w) => `- [${w.data.title}](${url(`/work/${w.data.page}/`)}): ${w.data.company}, ${w.data.role}, ${w.data.period}. ${w.data.summary}`),
    '',
    '## Articles',
    '',
    ...articles.map((a) => `- [${a.data.title}](${url(`/articles/${a.data.page}/`)}): ${a.data.description}`),
    '',
    '## Contact',
    '',
    `- Email: ${contact.email}`,
    ...socials.map((s) => `- ${s.label}: ${s.url}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};

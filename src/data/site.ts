// Single source of truth for contacts, social links, partners and testimonials.

export const contact = {
  email: 'yev.neverov@gmail.com',
};

export const socials = [
  { id: 'linkedin', label: 'LinkedIn', handle: 'yevgeniyvneverov', url: 'https://www.linkedin.com/in/yevgeniyvneverov/' },
  { id: 'telegram', label: 'Telegram', handle: '@eugene_neverov', url: 'https://t.me/eugene_neverov' },
  { id: 'x', label: 'X', handle: '@eugene_neverov', url: 'https://x.com/eugene_neverov' },
  { id: 'instagram', label: 'Instagram', handle: '@eugene_neverov', url: 'https://www.instagram.com/eugene_neverov/' },
] as const;

export const linkedinRecommendations = 'https://www.linkedin.com/in/yevgeniyvneverov/details/recommendations/';

/**
 * Companies and partners. `height` balances the logos optically (px).
 * Logos are trademarks of their owners and are shown to indicate past work and partnerships.
 */
export const partners: { name: string; logo?: string; height?: number; ratio?: number }[] = [
  { name: 'Xsolla', logo: '/logos/xsolla.svg', height: 22, ratio: 4.59 },
  { name: 'RedPad Games', logo: '/logos/redpad-games.png', height: 44, ratio: 1.42 },
  { name: 'NVIDIA', logo: '/logos/nvidia.svg', height: 26, ratio: 5.47 },
  { name: 'Epic Games', logo: '/logos/epic-games.svg', height: 42, ratio: 1 },
  { name: 'AWS', logo: '/logos/aws.svg', height: 32, ratio: 1.67 },
  { name: 'DAR', logo: '/logos/dar.png', height: 24, ratio: 2.73 },
];

/** Photos under /public/photos. */
export const portrait: string | null = '/photos/portrait.jpg';
export const avatar: string | null = '/photos/avatar.jpg';
export const speakingPhoto: string | null = '/photos/speaking.jpg';

/** Recommendations from LinkedIn, quoted in the original English. */
export const testimonials = [
  {
    name: 'Gennady Klyachman',
    role: 'Product Director, Xsolla Publishing Suite',
    relation: { en: 'Managed Yevgeniy directly', ru: 'Был непосредственным руководителем' },
    date: '2026-11-21',
    quote:
      'I managed Eugene at Xsolla, and what I valued most was how reliable he was: when he took something on, I knew it would get done, and he was always the first to jump in when a teammate needed help. He knows D2C for games and the PC market inside out, and he’s genuinely skilled with AI tools, which he uses to get real work done rather than for show.',
  },
  {
    name: 'Tatiana Shatskaya',
    role: 'Publishing and Marketing Director, RedPad Games',
    relation: { en: 'Worked on the same team', ru: 'Работали в одной команде' },
    date: '2024-02-26',
    quote:
      'Eugene has consistently demonstrated a remarkable ability to lead our product strategy with creativity, insight, and agility. […] Eugene is not only a skilled leader but also a dedicated mentor who invests in the growth and development of their team members.',
  },
];

/** Topics for structured data (schema.org knowsAbout). */
export const knowsAbout = [
  'Product management',
  'Product strategy',
  'Product portfolio management',
  'Product operations',
  'Fractional CPO',
  'Platform strategy',
  'Game publishing',
  'Direct-to-consumer (D2C) monetization for games',
  'PC games market',
  'GameTech',
  'Fintech',
  'Go-to-market strategy',
  'Fundraising',
];

/** Past organizations (schema.org alumniOf). */
export const pastOrganizations = ['Xsolla', 'RedPad Games', 'DAR'];

/** Cloudflare Web Analytics site token (public; it appears in every page's HTML). */
export const cfAnalyticsToken = '2a05a4ada3bb49a287e5630e838caa2c';

/** Google Analytics 4 measurement ID (G-XXXXXXX). Loaded only after the visitor accepts cookies. Empty = off. */
export const gaMeasurementId = 'G-Z1FNCM9LM6';

/**
 * Google Tag Manager container. When set, it is loaded instead of the direct GA4 tag
 * (the container sends data to GA4 itself), and only after the visitor accepts cookies.
 */
export const gtmContainerId = 'GTM-MW4GBWL3';

/**
 * MailerLite signup form endpoints, one form per language:
 * https://assets.mailerlite.com/jsonp/<account>/forms/<form>/subscribe
 * While a value is empty, the signup block and its privacy section stay off for that language.
 */
export const newsletterForms: Record<'en' | 'ru', string> = {
  en: 'https://assets.mailerlite.com/jsonp/2882288/forms/207552271874000751/subscribe',
  ru: 'https://assets.mailerlite.com/jsonp/2882288/forms/207552173059344301/subscribe',
};

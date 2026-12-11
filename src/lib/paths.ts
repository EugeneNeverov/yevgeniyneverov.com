export type Lang = 'en' | 'ru';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a site-root path with the deployment base (e.g. /yevgeniyneverov.com). */
export function sitePath(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}` || '/';
}

/** Localized link: English lives at the root, Russian under /ru/. */
export function langPath(lang: Lang, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return sitePath(lang === 'ru' ? `/ru${normalized}` : normalized);
}

/** Path of the current page with base and language prefix removed. */
export function pagePath(pathname: string): string {
  let p = pathname;
  if (base && p.startsWith(base)) p = p.slice(base.length) || '/';
  if (p === '/ru' || p.startsWith('/ru/')) p = p.slice(3) || '/';
  return p;
}

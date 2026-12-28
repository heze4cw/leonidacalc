export const SITE_URL = 'https://leonidacalc.com';
export const LAST_VERIFIED = '2026-12-28';
export const VERIFIED_PATCH = 'v2.0 · Official Rockstar Source Index 2026.12';
export const SITEMAP_STAGE = 'stage1' as const;

export const LOCALES = ['en', 'de', 'fr', 'es', 'it', 'pt-br', 'ja', 'ko'] as const;
export type Locale = (typeof LOCALES)[number];

/** Staged indexing: ja/ko await native-speaker proofreading and are noindex,follow for now. */
export const INDEXED_LOCALES = ['en', 'de', 'fr', 'es', 'it', 'pt-br'] as const;
export const REVIEW_LOCALES = ['ja', 'ko'] as const;
export function isIndexable(locale: Locale): boolean {
  return (INDEXED_LOCALES as readonly string[]).includes(locale);
}

export const LOCALE_META: Record<Locale, { label: string; htmlLang: string; hreflang: string; dir: 'ltr' | 'rtl' }> = {
  en: { label: 'English', htmlLang: 'en', hreflang: 'en', dir: 'ltr' },
  de: { label: 'Deutsch', htmlLang: 'de', hreflang: 'de', dir: 'ltr' },
  fr: { label: 'Français', htmlLang: 'fr', hreflang: 'fr', dir: 'ltr' },
  es: { label: 'Español (LatAm)', htmlLang: 'es', hreflang: 'es', dir: 'ltr' },
  it: { label: 'Italiano', htmlLang: 'it', hreflang: 'it', dir: 'ltr' },
  'pt-br': { label: 'Português (BR)', htmlLang: 'pt-BR', hreflang: 'pt-BR', dir: 'ltr' },
  ja: { label: '日本語', htmlLang: 'ja', hreflang: 'ja', dir: 'ltr' },
  ko: { label: '한국어', htmlLang: 'ko', hreflang: 'ko', dir: 'ltr' },
};

export function localePrefix(locale: Locale): string {
  return locale === 'en' ? '' : `/${locale}`;
}

export function localizedPath(route: string, locale: Locale): string {
  const p = localePrefix(locale);
  if (!route) return `${p}/`;
  return `${p}/${route}/`;
}

export function canonicalUrl(route: string, locale: Locale): string {
  return `${SITE_URL}${localizedPath(route, locale)}`;
}

export function hreflangList(route: string, onlyIndexed = false): { hreflang: string; href: string }[] {
  const locs: readonly Locale[] = onlyIndexed ? INDEXED_LOCALES : LOCALES;
  return [
    ...locs.map((loc) => ({ hreflang: LOCALE_META[loc].hreflang, href: canonicalUrl(route, loc) })),
    { hreflang: 'x-default', href: canonicalUrl(route, 'en') },
  ];
}

export function localeFromRoute(route: string): Locale {
  const first = route.split('/')[0];
  return (LOCALES as readonly string[]).includes(first) ? (first as Locale) : 'en';
}

export function routeWithoutLocale(route: string): { locale: Locale; key: string } {
  const first = route.split('/')[0];
  if ((LOCALES as readonly string[]).includes(first)) {
    return { locale: first as Locale, key: route.split('/').slice(1).join('/') };
  }
  return { locale: 'en', key: route };
}

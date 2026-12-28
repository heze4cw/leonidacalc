import manifest from '../data/route-manifest.json';
import { LOCALES, type Locale, localizedPath } from '../i18n/index';
import { HOME_TITLE, PAGE_NAMES, DESC_TEMPLATE, DESC_SHORT_TAIL, DETAIL_PREFIX, type PageKey } from '../i18n/pages';
import { UI } from '../i18n/ui';
import { officialVehicles as vehicles, officialProperties as properties, officialCheats as cheats } from './data';
import { communityDetailByRoute, communityDetailIndex, type CommunityDetailEntry } from './community-detail';
import { eligibleDetailRoute } from './detail-gate';

export type PageKind = 'home' | 'hub' | 'core' | 'detail';
export type DetailType = 'vehicle' | 'cheat' | 'property';

export interface PageDef {
  route: string;           // route without locale prefix, e.g. "tools/cheat-pad/invincibility"
  slug: string[];          // Astro catch-all segments including locale prefix (empty for en home)
  locale: Locale;
  key: string;             // core/hub key or detail route
  kind: PageKind;
  detailType?: DetailType;
  detailId?: number;
  detailCommunity?: CommunityDetailEntry;
  canonical: string;
  h1: string;
  title: string;
  description: string;
}

function detailFor(route: string): { type: DetailType; id: number; community?: CommunityDetailEntry } | null {
  const communityEntry = communityDetailByRoute(route);
  if (communityEntry) {
    const idx = communityDetailIndex(communityEntry.type, communityEntry.slug);
    if (idx !== null) return { type: communityEntry.type, id: idx, community: communityEntry };
  }
  const parts = route.split('/');
  if (parts[0] === 'database' && parts[1] === 'vehicles' && parts[2]) {
    const v = vehicles.find((x) => x.slug === parts[2]);
    return v ? { type: 'vehicle', id: v.id } : null;
  }
  if (parts[0] === 'tools' && parts[1] === 'cheat-pad' && parts[2]) {
    const c = cheats.find((x) => x.slug === parts[2]);
    return c ? { type: 'cheat', id: c.id } : null;
  }
  if (parts[0] === 'database' && parts[1] === 'properties-businesses' && parts[2]) {
    const p = properties.find((x) => x.slug === parts[2]);
    return p ? { type: 'property', id: p.id } : null;
  }
  return null;
}

function compactTitle(h1: string, locale: Locale): string {
  const suffix = ' | LeonidaCalc';
  let base = h1.trim();
  // Keep the explicit disclaimer in the visible H1; use a concise title for SERP display.
  if (base.length > 50) base = base.replace(/\s*\([^)]*\)\s*$/, '').trim();
  const maxBase = 66 - suffix.length;
  if (base.length > maxBase) {
    base = base.slice(0, maxBase).replace(/\s+\S*$/, '').trim();
  }
  // Never leave a dangling ampersand or connector after truncation (e.g. "Équipement & | LeonidaCalc").
  base = base.replace(/[\s&]+$/g, '').replace(/[·:：\-–—,，]+$/g, '').trim();
  return `${base}${suffix}`;
}

function buildPage(route: string, locale: Locale, kind: PageKind): PageDef {
  const prefix = locale === 'en' ? [] : [locale];
  const slug = [...prefix, ...(route ? route.split('/') : [])];
  const detail = kind === 'detail' ? detailFor(route) : null;
  const detailName = detail
    ? detail.community
      ? detail.community.name
      : detail.type === 'vehicle'
        ? vehicles.find((v) => v.id === detail.id)!.name
        : detail.type === 'cheat'
          ? cheats.find((c) => c.id === detail.id)!.slug.replace(/-/g, ' ')
          : properties.find((p) => p.id === detail.id)!.name
    : '';

  let h1: string;
  if (kind === 'home') {
    h1 = HOME_TITLE[locale];
  } else if (detail) {
    const label = DETAIL_PREFIX[locale][detail.type];
    h1 = `${label}: ${detailName}`;
  } else {
    h1 = PAGE_NAMES[locale][route as PageKey];
  }

  const title = compactTitle(kind === 'home' ? HOME_TITLE[locale] : h1, locale);

  let description = DESC_TEMPLATE[locale]
    .replace('{name}', h1)
    .replace('{tagline}', UI[locale].brandTagline);
  if (description.length > 175) description = `${h1} ${DESC_SHORT_TAIL[locale]}`;

  return {
    route,
    slug,
    locale,
    key: route,
    kind,
    detailType: detail?.type,
    detailId: detail?.id,
    detailCommunity: detail?.community,
    canonical: `${manifest.siteUrl}${localizedPath(route, locale)}`,
    h1,
    title,
    description,
  };
}

// Anti-Thin Content gate: only 100% complete, officially evidenced detail routes may build.
export const DETAIL_ROUTES = manifest.detailRoutes.filter((r) => eligibleDetailRoute(r));

export const ALL_ROUTES = [...manifest.coreRoutes, ...manifest.hubRoutes, ...DETAIL_ROUTES];

export const ALL_PAGE_DEFS: PageDef[] = LOCALES.flatMap((locale) => [
  ...manifest.coreRoutes.map((route) => buildPage(route, locale, route === '' ? 'home' : 'core')),
  ...manifest.hubRoutes.map((route) => buildPage(route, locale, 'hub')),
  ...DETAIL_ROUTES.map((route) => buildPage(route, locale, 'detail')),
]).map((p) => (p.route === '' ? { ...p, kind: 'home' as PageKind } : p));

// English home is served by src/pages/index.astro; catch-all handles the rest.
export const CATCH_ALL_PATHS = ALL_PAGE_DEFS.filter((p) => !(p.locale === 'en' && p.route === ''));

export const CORE_ROUTES = manifest.coreRoutes;
export const HUB_ROUTES = manifest.hubRoutes;

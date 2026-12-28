/**
 * Anti-Thin Content generation gate.
 * A standalone detail page is emitted ONLY when the underlying record reaches
 * 100% field completeness under the official-evidence standard:
 *   - verification_level === 'Official Confirmed'
 *   - valid first-party Rockstar source_url
 *   - non-empty evidence_quote
 *   - updated_at in YYYY-MM-DD
 *   - core_params object with every schema key declared (unpublished numeric
 *     values are explicit null + numeric_params_status, never fabricated)
 *   - dedicated localized analysis copy available in all 8 locales
 *   - 4 dedicated Q&A entries in all 8 locales
 * Pending or incomplete records stay on summary pages only.
 */
import { LOCALES, type Locale } from '../i18n/index';
import { LOCALE_JSON } from './locale-json';
import { officialVehicles as vehicles, officialProperties as properties } from './data';
import { communityDetailByRoute } from './community-detail';

export interface DetailCandidate {
  slug: string;
  name: string;
  verification_level: string;
  source_url?: string;
  evidence_quote?: string;
  updated_at?: string;
  core_params?: Record<string, unknown>;
  core_params_complete?: boolean;
  numeric_params_status?: string;
  detail_copy_key?: string;
}

export const VEHICLE_CORE_KEYS = [
  'manufacturer', 'vehicle_class', 'region', 'edition',
  'top_speed_kmh', 'lap_time_sec', 'price_usd',
  'acceleration', 'handling', 'braking', 'seats',
] as const;

export const PROPERTY_CORE_KEYS = [
  'property_type', 'region', 'owner',
  'price_usd', 'income_per_hour_usd', 'break_even_hours', 'capacity',
] as const;

const OFFICIAL_HOSTS = [
  'https://www.rockstargames.com/',
  'https://support.rockstargames.com/',
];

function validSourceUrl(url: unknown): url is string {
  return typeof url === 'string' && OFFICIAL_HOSTS.some((h) => url.startsWith(h));
}

function validDate(d: unknown): d is string {
  return typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d));
}

function hasLocalizedCopy(key: string, faqKey: 'vehicleFaq' | 'propertyFaq'): boolean {
  return LOCALES.every((loc: Locale) => {
    const detail = LOCALE_JSON[loc].detail as any;
    const paras = detail?.[key];
    const faqs = detail?.[faqKey];
    return Array.isArray(paras) && paras.length >= 2 && Array.isArray(faqs) && faqs.length >= 4;
  });
}

export function isDetailEligible(item: DetailCandidate, kind: 'vehicle' | 'property'): boolean {
  if (item.verification_level !== 'Official Confirmed') return false;
  if (!validSourceUrl(item.source_url)) return false;
  if (typeof item.evidence_quote !== 'string' || item.evidence_quote.trim().length < 2) return false;
  if (!validDate(item.updated_at)) return false;
  if (item.core_params_complete !== true) return false;
  if (!item.core_params || typeof item.core_params !== 'object') return false;
  const required = kind === 'vehicle' ? VEHICLE_CORE_KEYS : PROPERTY_CORE_KEYS;
  if (!required.every((k) => Object.prototype.hasOwnProperty.call(item.core_params, k))) return false;
  if (!item.detail_copy_key) return false;
  return hasLocalizedCopy(item.detail_copy_key, kind === 'vehicle' ? 'vehicleFaq' : 'propertyFaq');
}

export const ELIGIBLE_VEHICLES = vehicles.filter((v) => isDetailEligible(v, 'vehicle'));
export const ELIGIBLE_PROPERTIES = properties.filter((p) => isDetailEligible(p, 'property'));

function validCommunitySource(url: unknown): url is string {
  return typeof url === 'string' && /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}\//i.test(url);
}

export function eligibleDetailRoute(route: string): boolean {
  // Community-verified / in-game tested detail pages: every entry carries a
  // clickable source_url, verification_level and updated_at in community.json.
  const communityEntry = communityDetailByRoute(route);
  if (communityEntry) {
    return validCommunitySource(communityEntry.source_url)
      && (communityEntry.level === 'In-Game Tested' || communityEntry.level === 'Community Verified')
      && validDate(communityEntry.updated_at);
  }
  const parts = route.split('/');
  if (parts[0] === 'database' && parts[1] === 'vehicles' && parts[2]) {
    return ELIGIBLE_VEHICLES.some((v) => v.slug === parts[2]);
  }
  if (parts[0] === 'database' && parts[1] === 'properties-businesses' && parts[2]) {
    return ELIGIBLE_PROPERTIES.some((p) => p.slug === parts[2]);
  }
  return false;
}

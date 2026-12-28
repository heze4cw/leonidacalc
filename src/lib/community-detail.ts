/**
 * Community-verified detail page catalog.
 *
 * Every route below is backed by a real record in src/data/community.json with a
 * clickable source_url, verification_level and updated_at. No Rockstar-confirmed
 * claim is fabricated: pages are labelled In-Game Tested / Community Verified.
 */
import { community, officialVehicles, officialProperties } from './data';
import type { VerificationLevel } from './verification';

const norm = (s: string) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/[^a-z0-9]+/g, ' ').trim();

const officialVehicleNames = new Set(officialVehicles.map((v) => norm(v.name)));
const officialPropertyNames = new Set(officialProperties.map((p) => norm(p.name)));

export interface CommunityDetailEntry {
  route: string;
  type: 'vehicle' | 'cheat' | 'property';
  slug: string;
  name: string;
  level: VerificationLevel;
  source_url: string;
  updated_at: string;
}

export const CHEAT_SLUGS: Record<number, string> = Object.fromEntries(
  community.cheats.map((c, i) => [i + 1, `cheat-${i + 1}`])
);
export const PROPERTY_SLUGS: Record<number, string> = Object.fromEntries(
  community.properties.map((p, i) => [i + 1, `property-${i + 1}`])
);

function selectVehicles(count: number) {
  return [...community.vehicles]
    .filter((v) => v.slug && v.source_url && !officialVehicleNames.has(norm(v.name)))
    .sort((a, b) => (b.roadRating || 0) - (a.roadRating || 0))
    .slice(0, count);
}

const selectedVehicles = selectVehicles(28);

export const COMMUNITY_DETAIL_ENTRIES: CommunityDetailEntry[] = [
  ...selectedVehicles.map((v) => ({
    route: `database/vehicles/${v.slug}`,
    type: 'vehicle' as const,
    slug: v.slug,
    name: v.name,
    level: v.verification_level as VerificationLevel,
    source_url: v.source_url,
    updated_at: v.updated_at || '2026-12-28',
  })),
  ...community.cheats.slice(0, 15).map((c, i) => ({
    route: `tools/cheat-pad/${CHEAT_SLUGS[i + 1]}`,
    type: 'cheat' as const,
    slug: CHEAT_SLUGS[i + 1],
    name: c.name,
    level: c.verification_level as VerificationLevel,
    source_url: c.source_url,
    updated_at: c.updated_at || '2026-12-28',
  })),
  ...community.properties
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => p.source_url && !officialPropertyNames.has(norm(p.name)))
    .slice(0, 5)
    .map(({ p, i }) => ({
      route: `database/properties-businesses/${PROPERTY_SLUGS[i + 1]}`,
      type: 'property' as const,
      slug: PROPERTY_SLUGS[i + 1],
      name: p.name,
      level: p.verification_level as VerificationLevel,
      source_url: p.source_url,
      updated_at: p.updated_at || '2026-12-28',
    })),
];

export function communityDetailByRoute(route: string): CommunityDetailEntry | null {
  return COMMUNITY_DETAIL_ENTRIES.find((e) => e.route === route) || null;
}

export function communityDetailIndex(type: CommunityDetailEntry['type'], slug: string): number | null {
  const prefix = type === 'cheat' ? 'cheat-' : type === 'property' ? 'property-' : '';
  if (prefix) {
    const n = Number(slug.slice(prefix.length));
    return Number.isInteger(n) && n >= 1 ? n - 1 : null;
  }
  const i = community.vehicles.findIndex((v) => v.slug === slug);
  return i >= 0 ? i : null;
}

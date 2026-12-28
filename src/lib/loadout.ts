/**
 * Shared loadout formula and presets used by both SSR output and browser script.
 * DATA PROVENANCE (100% explicit):
 *  - Weapon prices and 0-10 damage ratings: In-Game Tested (community dataset, source_url per weapon).
 *  - Fire rate (RPM), attachment prices and attachment DPS modifiers: editable
 *    Model Estimate assumptions, NOT Rockstar-published figures.
 */
import { weapons } from './data';

export const DEFAULT_RPM = 600;

export interface AttachmentDef {
  key: string;
  price: number;
  dpsMod: number;
}

export const ATTACHMENTS: AttachmentDef[] = [
  { key: 'suppressor', price: 14500, dpsMod: 0.95 },
  { key: 'extended_mag', price: 9800, dpsMod: 1.06 },
  { key: 'holo_sight', price: 12200, dpsMod: 1.00 },
  { key: 'heavy_barrel', price: 18700, dpsMod: 1.12 },
  { key: 'ap_ammo', price: 6400, dpsMod: 1.08 },
];

export const DEFAULT_WEAPON_NAME = 'ADB FRA';
export const DEFAULT_SECONDARY_NAME = 'Vom Feuer VF5';
export const DEFAULT_ATTACHMENTS = ['suppressor', 'extended_mag'];

export function weaponByName(name: string) {
  return weapons.find((w) => w.name === name) || weapons[0];
}

export function loadoutResult(
  primaryName: string,
  secondaryName: string,
  attachmentKeys: string[],
  hourlyRate: number,
  rpm: number = DEFAULT_RPM,
) {
  const primary = weaponByName(primaryName);
  const secondary = weaponByName(secondaryName);
  const mods = ATTACHMENTS.filter((a) => attachmentKeys.includes(a.key));
  const modFactor = mods.reduce((n, a) => n * a.dpsMod, 1);
  const purchase = (primary.price || 0) + (secondary.price || 0) + mods.reduce((n, a) => n + a.price, 0);
  const dps = ((primary.damage || 0) * 10) * (rpm / 60) * modFactor;
  const hours = hourlyRate > 0 ? purchase / hourlyRate : 0;
  return { primary, secondary, mods, purchase, dps, hours, rpm };
}

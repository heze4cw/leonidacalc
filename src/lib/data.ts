/** Single entry point for official facts, community-verified datasets and calculator-only parameters. */
import vehiclesRaw from '../data/vehicles.json';
import cheatsRaw from '../data/cheats.json';
import weaponsRaw from '../data/weapons.json';
import propertiesRaw from '../data/properties.json';
import outfitsRaw from '../data/outfits.json';
import radioRaw from '../data/radio.json';
import wildlifeRaw from '../data/wildlife.json';
import missionsRaw from '../data/missions.json';
import collectiblesRaw from '../data/collectibles.json';
import mapPinsRaw from '../data/map_pins.json';
import pcHardwareRaw from '../data/pc_hardware.json';
import pcModsRaw from '../data/pc_mods.json';
import officialFacts from '../data/official_facts.json';
import simulatorParamsRaw from '../data/simulator_params.json';
import communityRaw from '../data/community.json';
import pcStatusSignal from '../data/pc-status-signal.json';

export { officialFacts, pcStatusSignal };
export const community = communityRaw;

const norm = (s: string) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, ' ').trim();

export const communityVehicleMap = new Map(community.vehicles.map((v) => [norm(v.name), v]));
export const communityWeaponMap = new Map(community.weapons.map((w) => [norm(w.name), w]));
export const communityPropertyMap = new Map(community.properties.map((p) => [norm(p.name), p]));

/** Official Rockstar-named records only — used for evidence-gated detail pages. */
export const officialVehicles = vehiclesRaw.items;
export const officialProperties = propertiesRaw.items;
export const officialCheats = cheatsRaw.items;

/** Full player-facing datasets (official names + community-verified / in-game tested stats). */
export const vehicles = community.vehicles;
export const weapons = community.weapons;
export const properties = community.properties;
export const radio = community.radio;
export const cheats = community.cheats;
export const collectibles = community.collectibles;
export const chapters = community.chapters;
export const heists = community.heists;
export const trophies = community.trophies;
export const topSpeedsTested = community.topSpeedsTested;
export const moneyMethods = community.moneyMethods;

export const outfits = outfitsRaw.items;
export const officialReleases = radioRaw.officialReleases;
export const wildlife = wildlifeRaw.items;
export const missions = missionsRaw.items;
export const officialStoryFacts = missionsRaw.officialStoryFacts;
export const mapPins = mapPinsRaw.items;
export const pcHardware = pcHardwareRaw;
export const pcMods = pcModsRaw.items;

export const simulatorParams = Object.fromEntries(
  simulatorParamsRaw.items.map((p) => [p.key, p.value])
) as Record<string, number>;

export const sim = (key: string): number => simulatorParams[key] ?? 0;

/** Look up community-measured stats for an official Rockstar-named vehicle. */
export const vehicleStatsFor = (name: string) => communityVehicleMap.get(norm(name));
export const weaponStatsFor = (name: string) => communityWeaponMap.get(norm(name));
export const propertyStatsFor = (name: string) => communityPropertyMap.get(norm(name));

export const DATA_META = {
  vehicles: vehiclesRaw,
  cheats: cheatsRaw,
  weapons: weaponsRaw,
  properties: propertiesRaw,
  outfits: outfitsRaw,
  radio: radioRaw,
  wildlife: wildlifeRaw,
  missions: missionsRaw,
  collectibles: collectiblesRaw,
  mapPins: mapPinsRaw,
  pcHardware: pcHardwareRaw,
  pcMods: pcModsRaw,
  simulatorParams: simulatorParamsRaw,
  community: communityRaw,
};

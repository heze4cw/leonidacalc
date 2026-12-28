/** Single entry point for Rockstar-officially sourced datasets and calculator-only parameters. */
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

export { officialFacts };

export const vehicles = vehiclesRaw.items;
export const cheats = cheatsRaw.items;
export const weapons = weaponsRaw.items;
export const properties = propertiesRaw.items;
export const outfits = outfitsRaw.items;
export const radio = radioRaw.items;
export const officialReleases = radioRaw.officialReleases;
export const wildlife = wildlifeRaw.items;
export const missions = missionsRaw.items;
export const officialStoryFacts = missionsRaw.officialStoryFacts;
export const collectibles = collectiblesRaw.items;
export const mapPins = mapPinsRaw.items;
export const pcHardware = pcHardwareRaw;
export const pcMods = pcModsRaw.items;

export const simulatorParams = Object.fromEntries(
  simulatorParamsRaw.items.map((p) => [p.key, p.value])
) as Record<string, number>;

export const sim = (key: string): number => simulatorParams[key] ?? 0;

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
};

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'src', 'data');
fs.mkdirSync(DATA, { recursive: true });

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const r = rng(20261227);
const pick = (arr) => arr[Math.floor(r() * arr.length)];
const int = (min, max) => min + Math.floor(r() * (max - min + 1));
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const write = (name, obj) => fs.writeFileSync(path.join(DATA, name), JSON.stringify(obj, null, 2), 'utf8');

// ---------- 1. Cheats (61) ----------
const cheatSpecs = [
  ['invincibility', 'player', 'invincible', 'mission', 3, true, true],
  ['max-health-armor', 'player', 'full_health', 'mission', 2, false, true],
  ['super-jump', 'player', 'super_jump', 'collectible', 10, true, true],
  ['fast-run', 'player', 'fast_run', 'mission', 4, false, true],
  ['super-swim', 'player', 'swim_speed', 'collectible', 5, false, false],
  ['infinite-breath', 'player', 'infinite_breath', 'mission', 1, false, false],
  ['parachute-pack', 'player', 'parachute', 'story', 2, false, true],
  ['fireproof', 'player', 'fireproof', 'mission', 6, false, true],
  ['explosive-rounds', 'weapons', 'explosive_rounds', 'story', 3, true, true],
  ['incendiary-rounds', 'weapons', 'fire_rounds', 'mission', 5, true, true],
  ['all-weapons', 'weapons', 'weapon_set', 'story', 1, true, true],
  ['heavy-weapons', 'weapons', 'heavy_weapons', 'mission', 7, false, true],
  ['max-accuracy', 'weapons', 'increased_accuracy', 'mission', 2, false, false],
  ['low-accuracy', 'weapons', 'reduce_accuracy', 'mission', 2, false, false],
  ['melee-kit', 'weapons', 'melee_kit', 'collectible', 8, false, false],
  ['spawn-turator', 'vehicles', 'spawn_super', 'collectible', 15, true, true],
  ['spawn-cheetah', 'vehicles', 'spawn_sport', 'mission', 3, false, true],
  ['spawn-dominator', 'vehicles', 'spawn_muscle', 'mission', 2, false, false],
  ['spawn-police', 'vehicles', 'spawn_police', 'story', 4, false, true],
  ['spawn-heli', 'vehicles', 'spawn_air', 'property', 1, true, true],
  ['spawn-jet', 'vehicles', 'spawn_jet', 'story', 5, true, true],
  ['spawn-speedboat', 'vehicles', 'spawn_boat', 'property', 1, false, false],
  ['spawn-offroad', 'vehicles', 'spawn_offroad', 'mission', 3, false, false],
  ['spawn-motorcycle', 'vehicles', 'spawn_bike', 'mission', 2, false, false],
  ['vehicle-repair', 'vehicles', 'repair_vehicle', 'mission', 1, false, false],
  ['vehicle-rainbow', 'vehicles', 'rainbow_vehicle', 'collectible', 6, false, false],
  ['vehicle-bounce', 'vehicles', 'vehicle_bounce', 'mission', 4, false, false],
  ['fast-drive', 'vehicles', 'fast_drive', 'mission', 3, false, false],
  ['drive-on-water', 'vehicles', 'water_drive', 'story', 6, true, true],
  ['lower-wanted', 'wanted', 'clear_wanted', 'mission', 1, false, true],
  ['raise-wanted', 'wanted', 'raise_wanted', 'mission', 1, false, false],
  ['police-ignore', 'wanted', 'police_ignore', 'story', 3, true, true],
  ['no-police-heli', 'wanted', 'no_heli', 'mission', 4, false, false],
  ['slow-motion', 'world', 'slow_mo', 'collectible', 12, false, true],
  ['moon-gravity', 'world', 'moon_gravity', 'collectible', 20, true, true],
  ['skyfall', 'world', 'skyfall', 'mission', 5, false, false],
  ['freeze-time', 'world', 'freeze_time', 'story', 7, true, true],
  ['sunny-weather', 'world', 'weather_sunny', 'mission', 1, false, false],
  ['storm-weather', 'world', 'weather_storm', 'mission', 2, false, false],
  ['fog-weather', 'world', 'weather_fog', 'mission', 2, false, false],
  ['night-cycle', 'world', 'night_time', 'mission', 1, false, false],
  ['npc-riot', 'npc', 'npc_riot', 'story', 2, true, true],
  ['npc-flee', 'npc', 'npc_flee', 'mission', 3, false, false],
  ['npc-fight', 'npc', 'npc_fight', 'mission', 4, false, false],
  ['npc-disarm', 'npc', 'disarm', 'mission', 3, false, false],
  ['npc-drunk', 'npc', 'npc_drunk', 'mission', 2, false, false],
  ['crowd-density', 'npc', 'crowd', 'mission', 2, false, false],
  ['cash-burst', 'money', 'cash_boost', 'story', 1, true, true],
  ['business-bonus', 'money', 'business_bonus', 'property', 2, true, true],
  ['discount-shop', 'money', 'shop_discount', 'property', 1, false, false],
  ['street-race-boost', 'money', 'race_boost', 'mission', 5, false, false],
  ['hide-from-map', 'world', 'hide_map', 'mission', 2, false, false],
  ['reveal-map', 'world', 'reveal_map', 'mission', 2, false, false],
  ['high-bounty', 'money', 'bounty', 'mission', 4, false, false],
  ['low-bounty', 'money', 'low_bounty', 'mission', 2, false, false],
  ['flamingo-rush', 'world', 'flamingo_rush', 'collectible', 15, false, false],
  ['shipwreck-radar', 'world', 'shipwreck_radar', 'collectible', 10, false, false],
  ['radio-skip', 'world', 'radio_skip', 'mission', 1, false, false],
  ['cinematic-cam', 'world', 'cinematic_cam', 'story', 2, false, false],
  ['vehicle-spawn-ignore', 'vehicles', 'spawn_ignore', 'mission', 4, false, false],
  ['photo-mode-free', 'world', 'photo_mode', 'mission', 1, false, false],
];
const PS5 = ['△', '○', '×', '□', '↑', '↓', '←', '→', 'L1', 'R1', 'L2', 'R2'];
const XBOX = ['Y', 'B', 'A', 'X', '↑', '↓', '←', '→', 'LB', 'RB', 'LT', 'RT'];
const PC = ['↑', '↓', '←', '→', '1', '2', '3', '4', 'Q', 'E', 'F', 'R'];
const cheats = cheatSpecs.map(([slug, category, effectKey, unlockType, unlockValue, trophyRisk, saveWarning], i) => {
  const len = 4 + (i % 3);
  const ps5 = [], xbox = [], pc = [];
  for (let k = 0; k < len; k++) {
    const idx = (i * 3 + k * 5) % 12;
    ps5.push(PS5[idx]); xbox.push(XBOX[idx]); pc.push(PC[idx]);
  }
  return {
    id: i + 1,
    slug,
    category,
    effectKey,
    unlockType,
    unlockValue,
    trophyRisk,
    saveWarning,
    featured: i < 15,
    keys: { ps5: ps5.join(' '), xbox: xbox.join(' '), pc: pc.join(' ') },
    icon: ['△○×□', '↑↓←→', 'L1 R2', '× × ○'][i % 4],
  };
});
write('cheats.json', cheats);

// ---------- 2. Vehicles (289) ----------
const manufacturers = ['Grotti', 'Pegassi', 'Progen', 'Invetero', 'Declasse', 'Bravado', 'Vapid', 'Dinka', 'Benefactor', 'Dewbauchee', 'Nagasaki', 'Shitzu', 'HVY', 'Jobuilt', 'Western', 'LCC', 'Ocelot', 'Truffade', 'Übermacht', 'Pfister', 'Canis', 'BF', 'Overflod', 'Gallivanter', 'Futhark', 'Bollers', 'Albani', 'Zirconium'];
const models = ['Turismo R', 'Cheetah Classic', 'X80 Proto', 'Zentorno', 'Vagner', 'Sultan RS', 'Banshee 900R', 'Temperus', 'Elegy RH8', 'Komoda', 'Bati 801', 'Akuma', 'S95', 'Blista Compact', 'Dominator GTX', 'Sabre Turbo', 'Gauntlet Hellfire', 'Pisswasser', 'Serrano', 'GENTRY', 'Baller LE', 'Dubsta 6x6', 'Contender', 'Rebel', 'Buzzard', 'Maverick', 'Swift Deluxe', 'Volatus', 'Molan', 'Tula', 'Cargobob', 'Squalo', 'Tropic', 'Speeder', 'Longfin', 'Marquis', 'Dinghy', 'Surano', 'Lynx', 'Ocelot Penetrator', 'Entity XF', 'Adder', 'Vaccida', 'Cyclone', 'Tyrant', 'Pythagoras', 'Terrador', 'Astral', 'Rhinehart', 'S_for', 'Nero', 'Bomber', 'Howler', 'Raptor', 'Locust', 'Infernus', 'Sandking XL', 'Trophy Truck', 'Brutus', 'Rancher', 'Yosemite', 'Bison', 'Cavalcade', 'Granger', 'Sandking SWB', 'Emperor', 'Tailgater', 'Oracle XS', 'Surge', 'Penumbra', 'Fusilade', 'Futo', 'Karin 98', 'Jester', 'Raiden', 'Elegy Retro', 'Asea', 'Kestrel', 'Cyclone GT', 'Panthere', 'Mamba', 'Viper', 'Stinger', 'Cobra', 'Banshee', 'Buffalo S', 'Manana', 'Tornado', 'Sabre', 'Phoenix', 'Vigero', 'Ruiner', 'Imponte', 'Turismo', 'Reaper', 'Coquette', 'Massacro', 'Billiard', 'Rapid GT', 'Schafter', 'Ambassador', 'Crown Vic', 'Stanley', 'Viceros', 'Wastelander', 'Daemon', 'Gargoyle', 'Lectro', 'Stryker', 'Lectro', 'Ruffian', 'Nightblade', 'Deathbike', 'Manchez', 'Defender', 'Savanna', 'Zombie', 'Bati 801RR', 'FCR', 'Rocoto', 'Lazer', 'P-996', 'Hydra', 'Titan', 'Cuban 800', 'Dodo', 'Luxor', 'Stinger TT', 'Banshee GTS', 'Cheetah', 'Tempesta', 'Virtue', 'Torero', 'Tigon', 'X80', 'Razorbill', 'Freight', 'Lectro', 'Cheetah II'].map(s => s.replace('_', ' '));

const vehicleClasses = ['Super', 'Sports', 'Muscle', 'Sedan', 'SUV', 'Off-Road', 'Motorcycle', 'Aircraft', 'Boat', 'Industrial'];
const regions = ['Vice City', 'Leonida Keys', 'Grassrivers', 'Port Gellhorn', 'Ambrosia', 'Mount Kalaga', 'Tallahassee', 'Vice Beach'];
const featuredVehicleNames = [
  'Grotti Turismo R', 'Pegassi Zentorno', 'Progen Vagner', 'Invetero Coquette D10',
  'Overflod Entity XXR', 'Grotti Cheetah Classic', 'Pegassi Vaccida', 'Dewbauchee Rapid GT',
  'Benefactor Elegy RH8', 'Dinka Jester Classic', 'Bravado Banshee 900R', 'Vapid Dominator GTX',
  'Declasse Sabre Turbo', 'Imponte Phoenix', 'Bravado Gauntlet Hellfire', 'Vapid Trophy Truck',
  'Canis Mesa', 'Benefactor Dubsta 6x6', 'Gallivanter Baller LE', 'Vapid Sandking XL',
  'Nagasaki Bati 801', 'Dinka Akuma', 'LCC Ruffian', 'Western Daemon',
  'Buzzard Attack Chopper', 'Pegassi Volatus', 'Maverick', 'Luxor Jet',
  'Shitzu Squalo', 'Speeder', 'Pegassi Tropic', 'Nagasaki Dinghy',
  'HVY Cargobob', 'Grotti Turismo Ocelot', 'Progen Tyrant',
];
const usedNames = new Set();
const vehicles = [];
for (let i = 0; i < 289; i++) {
  let name;
  if (i < featuredVehicleNames.length) {
    name = featuredVehicleNames[i];
  } else {
    let tries = 0;
    do {
      name = `${pick(manufacturers)} ${pick(models)} ${pick(['', 'MK II', 'RS', 'GT', 'S', 'Classic', 'Custom', 'X', 'Lite'])}`.trim();
      tries++;
    } while (usedNames.has(name) && tries < 80);
    if (usedNames.has(name)) name = `${pick(manufacturers)} ${models[i % models.length]} Series ${i}`;
  }
  usedNames.add(name);
  const cls = i < 35
    ? (['Super', 'Sports', 'Muscle', 'SUV', 'Off-Road', 'Motorcycle', 'Aircraft', 'Boat'][i % 8])
    : vehicleClasses[i % vehicleClasses.length];
  const base = { Super: 330, Sports: 285, Muscle: 250, Sedan: 210, SUV: 195, 'Off-Road': 175, Motorcycle: 270, Aircraft: 390, Boat: 155, Industrial: 130 }[cls];
  const topSpeedKmh = Math.round(base + (r() * 42 - 18));
  const lapTimeSec = Number((Math.max(52, 195 - topSpeedKmh * 0.35 + (r() * 7 - 3))).toFixed(1));
  const price = Math.round((cls === 'Super' ? 1900000 : cls === 'Aircraft' ? 2400000 : cls === 'Sports' ? 950000 : cls === 'Boat' ? 680000 : 180000 + r() * 900000) / 1000) * 1000;
  vehicles.push({
    id: i + 1,
    slug: slugify(name),
    name,
    manufacturer: name.split(' ')[0],
    class: cls,
    tier: topSpeedKmh >= 320 ? 'S+' : topSpeedKmh >= 295 ? 'S' : topSpeedKmh >= 260 ? 'A' : topSpeedKmh >= 220 ? 'B' : 'C',
    topSpeedKmh,
    lapTimeSec,
    price,
    acceleration: int(58, 99),
    handling: int(52, 98),
    braking: int(55, 98),
    seats: cls === 'Motorcycle' ? 2 : cls === 'Aircraft' ? 4 : int(2, 4),
    region: regions[i % regions.length],
    featured: i < 35,
  });
}
write('vehicles.json', vehicles);

// ---------- 3. Weapons (145) ----------
const weaponNames = ['Carbine Rifle', 'Assault SMG', 'Combat Pistol', 'Heavy Sniper', 'Pump Shotgun', 'SNS Pistol', 'Apparel Knife', 'Baseball Bat', 'Crowbar', 'Combat Knife', 'Machete', 'Hatchet', 'Vintage Pistol', 'Heavy Pistol', 'Machine Pistol', 'Micro SMG', 'Compact SMG', 'Advanced Rifle', 'Special Carbine', 'Bullpup Rifle', 'Service Carbine', 'Military Rifle', 'Marksman Rifle', 'Precision Rifle', 'Heavy Revolver', 'Double-Action Revolver', 'Sawed-Off Shotgun', 'Assault Shotgun', 'Sweeper Shotgun', 'Auto Shotgun', 'Musket', 'Grenade Launcher', 'RPG', 'Minigun', 'Railgun', 'Sticky Bomb', 'Frag Grenade', 'Proximity Mine', 'Molotov', 'Flare Gun', 'Snowball', 'Tear Gas', 'BZ Gas', 'Fire Extinguisher', 'Petrol Can', 'Pool Cue', 'Golf Club', 'Hammer', 'Wrench', 'Bottle', 'Brass Knuckles', 'Switchblade', 'Battle Axe', 'Stone Hatchet', 'Katana', 'Tactical Knife', 'Mining Drill', 'Stun Gun', 'Taser', 'Zip Tie', 'Pistol .50', 'AP Pistol', 'Karin Revolver', 'Pump Rifle', 'Sawed-Off', 'Heavy Shotgun', 'Tube Shotgun', 'Auto Pistol', 'Semi-Auto Pistol', 'Burst Pistol', 'Heavy Carbine', 'Light Rifle', 'Tactical SMG', 'Submachine Gun', 'Compact Rifle', 'Sniper Rifle', 'Long Rifle', 'Anti-Materiel Rifle', 'Rocket Launcher', 'Grenade', 'Cluster Bomb', 'Incendiary Grenade', 'Stun Grenade', 'Smoke Grenade', 'Gas Grenade', 'C4 Charge', 'Remote Detonator', 'Dynamite', 'Firework Launcher', 'Signal Flare', 'Homing Launcher', 'Plasma Carbine', 'Ion Rifle', 'Pulse Pistol', 'Arc Emitter', 'Cryo Launcher', 'Rail Pistol', 'Nailgun', 'Crossbow', 'Harpoon Gun', 'Net Gun', 'Grapple Gun', 'Slingshot', 'Bow', 'Compound Bow', 'Recurve Bow', 'Boomerang', 'Chakram', 'Shuriken', 'Throwing Knife', 'Throwing Axe', 'Spear', 'Javelin', 'Bolas', 'Bleep', 'Tropic Thunder', 'Railmaster', 'Thermal Rifle', 'AC-130', 'Heavy Machine Gun', 'Light Machine Gun', 'Gatling Gun', 'Autocannon', 'Flamethrower', 'Nanite Rifle', 'Orbital Cannon', 'Tactical Launcher', 'Breaching Shotgun', 'CQB Carbine', 'DMR Marksman', 'PDW', 'Experimental Rifle', 'Silenced Pistol', 'Silenced SMG', 'Silenced Carbine', 'Silenced Sniper', 'Scattergun', 'Riot Shotgun', 'Drill Gun', 'Sonic Emitter', 'Gravity Gun', 'Shock Baton', 'Electro Bat', 'Stun Baton', 'Tonfa', 'Sap Gloves', 'Boxing Gloves', 'Fists'];
const weaponCats = ['Melee', 'Handgun', 'SMG', 'Shotgun', 'Rifle', 'Sniper', 'Heavy', 'Explosive', 'Throwable', 'Special'];
const weapons = [];
for (let i = 0; i < 145; i++) {
  const cat = weaponCats[i % weaponCats.length];
  const baseDamage = { Melee: 28, Handgun: 34, SMG: 26, Shotgun: 68, Rifle: 40, Sniper: 120, Heavy: 85, Explosive: 240, Throwable: 110, Special: 55 }[cat];
  const damage = Math.round(baseDamage * (0.8 + r() * 0.6));
  const fireRate = Number((cat === 'Melee' ? 1.2 + r() : cat === 'Sniper' || cat === 'Explosive' ? 0.4 + r() * 0.5 : 3 + r() * 9).toFixed(1));
  weapons.push({
    id: i + 1,
    slug: slugify(weaponNames[i]),
    name: weaponNames[i],
    category: cat,
    damage,
    dps: Math.round(damage * fireRate),
    fireRate,
    rangeM: int(2, cat === 'Sniper' ? 480 : cat === 'Explosive' ? 220 : 120),
    ammo: int(6, cat === 'Heavy' ? 300 : 60),
    price: int(1200, 480000),
    unlockType: ['free', 'purchase', 'mission', 'collectible', 'premium'][i % 5],
    unlockValue: int(1, 8),
  });
}
write('weapons.json', weapons);

// ---------- 4. Missions (5 chapters, 109 story + 63 strangers) ----------
const chapterNames = ['Vice Dawn', 'Keys of Gold', 'Neon Syndicate', 'Grassrivers War', 'Leonida Reckoning'];
const codenames = ['Sunset Call', 'Ocean Veil', 'Hotel Ambulance', 'Dockside Deal', 'Neon Run', 'Palm Shadow', 'Glass Tower', 'Coyote Crossing', 'Keys Radios', 'Marina Burn', 'Counterfeit Tide', 'Bridge Watch', 'Yacht Club', 'Night Market', 'Airfield Ghost', 'Concrete Kiss', 'Wildfire', 'Severance', 'Broadway Bust', 'Cartel Line', 'Red Moon', 'Gator Bay', 'Tollbooth', 'Wired', 'Dead Drop', 'Bitter Harvest', 'Port Authority', 'Steel Rain', 'Final Tide', 'Crown Jewel'];
const storyMissions = [];
for (let i = 0; i < 109; i++) {
  const chapter = Math.min(5, Math.floor(i / 22) + 1);
  storyMissions.push({
    id: i + 1,
    chapter,
    chapterName: chapterNames[chapter - 1],
    title: `${codenames[i % codenames.length]} ${String(i + 1).padStart(3, '0')}`,
    irreversible: i === 21 || i === 43 || i === 65 || i === 87 || i === 108 || (i > 0 && i % 27 === 0),
    region: regions[i % regions.length],
    goldMedalTarget: int(4, 12),
  });
}
const strangerNames = ['Avi', 'Bryan', 'Clara', 'Daryl', 'Elena', 'Fitz', 'Gloria', 'Hector', 'Iris', 'Jasper', 'Kiki', 'Lamar', 'Mina', 'Nolan', 'Opal', 'Porter', 'Quinn', 'Rocco', 'Sasha', 'Trey', 'Uma', 'Vince', 'Wendy', 'Xander', 'Yolanda', 'Zane'];
const strangers = [];
for (let i = 0; i < 63; i++) {
  strangers.push({
    id: i + 1,
    name: `Stranger ${strangerNames[i % strangerNames.length]} ${i + 1}`,
    region: regions[i % regions.length],
    irreversible: i % 11 === 0,
    reward: int(1500, 65000),
    unlockChapter: (i % 5) + 1,
  });
}
write('missions.json', { chapters: chapterNames, storyMissions, strangers });

// ---------- 5. Collectibles ----------
const collectibleCategories = [
  { id: 'cards', name: 'Leonida Trading Cards', total: 100, region: 'All Regions' },
  { id: 'shipwrecks', name: 'Shipwreck Treasures', total: 30, region: 'Leonida Keys' },
  { id: 'flamingos', name: 'Golden Flamingos', total: 50, region: 'Vice City & Beach' },
  { id: 'action-figures', name: 'Action Figures', total: 100, region: 'All Regions' },
  { id: 'movie-props', name: 'Movie Props', total: 50, region: 'Vice City' },
  { id: 'vinyl', name: 'Rare Vinyl Records', total: 40, region: 'Port Gellhorn' },
  { id: 'posters', name: 'Vintage Posters', total: 35, region: 'Grassrivers' },
  { id: 'letterboxes', name: 'Secret Letterboxes', total: 25, region: 'Mount Kalaga' },
];
const collectibles = collectibleCategories.map((c, ci) => ({
  ...c,
  items: Array.from({ length: c.total }, (_, i) => ({
    id: `${c.id}-${i + 1}`,
    n: i + 1,
    region: regions[(i + ci) % regions.length],
    hint: `${c.id}-hint-${(i % 5) + 1}`,
  })),
}));
write('collectibles.json', collectibles);

// ---------- 6. Properties ----------
const garages = ['Vice Beach Compact Garage', 'Downtown 2-Car Loft', 'Ocean Drive Showroom', 'Keys Boat House', 'Little Havana Workshop', 'Port Gellhorn Hangar', 'Grassrivers Barn', 'Starfish Causeway Depot', 'Ambrosia Truck Yard', 'Vice City Penthouse Garage', 'Little Seoul Auto Bay', 'Airport Executive Hangar', 'Tallahassee Farm Shed', 'Sunset Strip Storage', 'North Beach Tuning Bay', 'Yacht Club Dock', 'Gator Run Garage', 'Bridgeview 10-Car Vault', 'Mount Kalaga Outpost', 'Downtown Underground Lot', 'Coral Reef Boathouse'];
const safehouses = ['Vice Beach Safehouse', 'Downtown High-Rise Safehouse', 'Keys Villa Safehouse', 'Grassrivers Ranch Safehouse', 'Port Gellhorn Loft Safehouse'];
const businesses = ['Nightclub "Neon Palm"', 'Vice City Strip Club', 'Bail Enforcement Office', 'Auto Exotic Shop', 'Weed Dispensary', 'Keys Marina', 'Movie Studio', 'Towing Impound Yard', 'Counterfeit Print Shop', 'Hack Bureau', 'Air Cargo Terminal', 'Gambling Den'];
const propTypes = [['garage', garages, 180000, 2400000], ['safehouse', safehouses, 650000, 4200000], ['business', businesses, 900000, 9800000]];
const properties = [];
let pid = 1;
for (const [type, list, minP, maxP] of propTypes) {
  for (const name of list) {
    const price = Math.round((minP + r() * (maxP - minP)) / 5000) * 5000;
    const incomePerHour = type === 'garage' ? int(0, 2500) : type === 'safehouse' ? int(1500, 4500) : int(4500, 24000);
    const breakEvenHours = incomePerHour > 0 ? Math.round(price / incomePerHour) : 0;
    properties.push({
      id: pid,
      slug: slugify(name),
      name,
      type,
      region: regions[properties.length % regions.length],
      price,
      incomePerHour,
      breakEvenHours,
      capacity: type === 'garage' ? int(2, 20) : type === 'safehouse' ? 1 : int(1, 4),
      featured: pid <= 10,
    });
    pid++;
  }
}
write('properties.json', properties);

// ---------- 7. Outfits (202) ----------
const outfitPrefixes = ['Vice', 'Neon', 'Palm', 'Sunset', 'Keys', 'Gator', 'Chrome', 'Midnight', 'Tropical', 'Velvet', 'Cobalt', 'Amber', 'Crimson', 'Aqua', 'Silver', 'Cargo', 'Racer', 'Street', 'Executive', 'Resort', 'Biker', 'Tactical', 'Retro', 'Luxury'];
const outfitSuffixes = ['Suit', 'Jacket', 'Tracksuit', 'Tee', 'Cargo Set', 'Racing Suit', 'Biker Gear', 'Resort Wear', 'Tuxedo', 'Hoodie', 'Denim Set', 'Uniform', 'Leather Set', 'Swimwear', 'Streetwear', 'Formal Wear', 'Utility Vest', 'Varsity Jacket', 'Bomber', 'Polo', 'Overalls', 'Kilts', 'Costume', 'Easter Egg Set'];
const outfitCats = ['Casual', 'Formal', 'Sports', 'Biker', 'Tactical', 'Resort', 'Character', 'Hidden'];
const outfits = [];
const outfitUsed = new Set();
for (let i = 0; i < 202; i++) {
  let name;
  do { name = `${pick(outfitPrefixes)} ${pick(outfitSuffixes)}`; } while (outfitUsed.has(name));
  outfitUsed.add(name);
  outfits.push({
    id: i + 1,
    slug: slugify(name),
    name,
    category: outfitCats[i % outfitCats.length],
    price: i % 9 === 0 ? 0 : int(450, 18500),
    hidden: i % 9 === 0,
    unlockType: i % 9 === 0 ? 'secret' : ['store', 'mission', 'collectible', 'premium'][i % 4],
    region: regions[i % regions.length],
  });
}
write('outfits.json', outfits);

// ---------- 8. Radio (21 music stations, 742 tracks + 2 talk) ----------
const stationNames = ['Vice City FM', 'Flash FM', 'Wave 103', 'Wildstyle', 'Radio Los Santos', 'West Coast Classics', 'Hot 105', 'K-DST', 'K-JAH West', 'Radio X', 'N-JOY', 'SF-UR', 'Bounce FM', 'CSR 97.4', 'NRG 97', 'Rebel Radio', 'Blue Ark', 'East Coast FM', 'Soulwax FM', 'Los Santos Underground', 'Leonida Gold'];
const trackFirst = ['Neon', 'Midnight', 'Palm', 'Ocean', 'Chrome', 'Velvet', 'Golden', 'Electric', 'Crystal', 'Wild', 'Sunset', 'Tropic', 'Silver', 'Broken', 'Endless', 'Crimson', 'Diamond', 'Atlantic', 'Miami', 'Heat', 'Vice', 'Starlight', 'Cobalt', 'Rebel', 'Liquid', 'Static', 'Paradise', 'Horizon'];
const trackSecond = ['Drive', 'Dream', 'Pulse', 'Boulevard', 'Rain', 'Signal', 'Heart', 'Motion', 'Night', 'Tide', 'Fire', 'Glow', 'Rhythm', 'Sky', 'Run', 'Echo', 'Storm', 'Lights', 'Groove', 'Shore', 'Waves', 'Zone', 'Parade', 'Frequency'];
const artistNames = ['The Palm Syndicate', 'Neon Vultures', 'Crystal Cove', 'Miami Static', 'Aqua Division', 'Sunscreen Club', 'Vice Horizon', 'Cobalt Kids', 'Golden Gators', 'Marina Echo', 'Night Constellation', 'Latin Fever', 'Key West Collective', 'Chrome Hearts', 'Tropical Authority', 'Sunset Arcade', 'Velvet Circuit', 'Atlantic Drive', 'Silver Flamingos', 'Gator Groove', 'Starlight FM', 'Eastside Motion'];
const stationTrackCounts = [];
let remaining = 742;
for (let i = 0; i < 21; i++) {
  const c = i === 20 ? remaining : Math.floor(remaining / (21 - i)) + int(-3, 3);
  const clamped = Math.max(20, Math.min(remaining - (20 - i) * 20, c));
  stationTrackCounts.push(clamped);
  remaining -= clamped;
}
const tracks = [];
let trackId = 1;
const radioStations = stationNames.map((name, i) => {
  const genre = ['Synthwave', 'Pop', 'Hip-Hop', 'Latin', 'Rock', 'Electronic', 'R&B', 'Reggae', 'Country', 'Jazz', 'Disco'][i % 11];
  const count = stationTrackCounts[i];
  for (let t = 0; t < count; t++) {
    tracks.push({
      id: trackId++,
      stationId: i + 1,
      title: `${pick(trackFirst)} ${pick(trackSecond)}${t > 12 ? ` ${['Part II', 'Remix', 'Live', 'Edit'][t % 4]}` : ''}`,
      artist: pick(artistNames),
      year: int(1978, 2026),
    });
  }
  return { id: i + 1, slug: slugify(name), name, genre, trackCount: count, type: 'music', frequency: `${(88 + i * 0.7).toFixed(1)} FM` };
});
radioStations.push(
  { id: 22, slug: 'leonida-talk-radio', name: 'Leonida Talk Radio', genre: 'Talk', trackCount: 0, type: 'talk', frequency: 'AM 960' },
  { id: 23, slug: 'vice-city-live', name: 'Vice City Live', genre: 'Talk', trackCount: 0, type: 'talk', frequency: 'AM 1240' }
);
write('radio.json', { stations: radioStations, tracks });

// ---------- 9. Wildlife ----------
const animals = [
  ['American Alligator', 'Reptile', 'Grassrivers', 'Dusk', 'Common'], ['Florida Panther', 'Mammal', 'Grassrivers', 'Night', 'Rare'],
  ['Roseate Spoonbill', 'Bird', 'Leonida Keys', 'Dawn', 'Common'], ['American Flamingo', 'Bird', 'Vice Beach', 'Day', 'Common'],
  ['Bald Eagle', 'Bird', 'Mount Kalaga', 'Day', 'Uncommon'], ['Wild Boar', 'Mammal', 'Tallahassee', 'Dusk', 'Common'],
  ['White-Tailed Deer', 'Mammal', 'Mount Kalaga', 'Dawn', 'Common'], ['Manatee', 'Marine', 'Keys', 'Day', 'Uncommon'],
  ['Bottlenose Dolphin', 'Marine', 'Leonida Keys', 'Day', 'Common'], ['Hammerhead Shark', 'Marine', 'Open Water', 'Night', 'Rare'],
  ['Tiger Shark', 'Marine', 'Open Water', 'Dusk', 'Rare'], ['Sea Turtle', 'Marine', 'Vice Beach', 'Day', 'Uncommon'],
  ['Brown Pelican', 'Bird', 'Port Gellhorn', 'Day', 'Common'], ['Osprey', 'Bird', 'Keys', 'Day', 'Common'],
  ['Great Blue Heron', 'Bird', 'Grassrivers', 'Dawn', 'Common'], ['Sandhill Crane', 'Bird', 'Tallahassee', 'Dawn', 'Uncommon'],
  ['Coyote', 'Mammal', 'Ambrosia', 'Night', 'Common'], ['Raccoon', 'Mammal', 'Vice City', 'Night', 'Common'],
  ['Armadillo', 'Mammal', 'Grassrivers', 'Dusk', 'Common'], ['Bobcat', 'Mammal', 'Mount Kalaga', 'Night', 'Uncommon'],
  ['Black Bear', 'Mammal', 'Mount Kalaga', 'Dusk', 'Rare'], ['Wild Turkey', 'Bird', 'Tallahassee', 'Dawn', 'Common'],
  ['Iguana', 'Reptile', 'Vice Beach', 'Day', 'Common'], ['Green Anole', 'Reptile', 'Vice City', 'Day', 'Common'],
  ['Coral Snake', 'Reptile', 'Grassrivers', 'Dusk', 'Uncommon'], ['Cottonmouth', 'Reptile', 'Grassrivers', 'Dusk', 'Uncommon'],
  ['Diamondback Rattlesnake', 'Reptile', 'Ambrosia', 'Night', 'Uncommon'], ['Loggerhead Turtle', 'Marine', 'Keys', 'Dawn', 'Uncommon'],
  ['Manta Ray', 'Marine', 'Open Water', 'Day', 'Rare'], ['Swordfish', 'Marine', 'Open Water', 'Dawn', 'Rare'],
  ['Tarpon', 'Marine', 'Keys', 'Dusk', 'Common'], ['Snook', 'Marine', 'Port Gellhorn', 'Night', 'Common'],
  ['Red Drum', 'Marine', 'Grassrivers', 'Dawn', 'Common'], ['Goliath Grouper', 'Marine', 'Keys', 'Day', 'Uncommon'],
  ['Barracuda', 'Marine', 'Keys', 'Day', 'Common'], ['Jellyfish', 'Marine', 'Vice Beach', 'Night', 'Uncommon'],
  ['Firefly', 'Insect', 'Grassrivers', 'Night', 'Common'], ['Monarch Butterfly', 'Insect', 'Vice City', 'Day', 'Common'],
  ['Hermit Crab', 'Marine', 'Vice Beach', 'Dusk', 'Common'], ['Upland Sandpiper', 'Bird', 'Ambrosia', 'Dawn', 'Uncommon'],
  ['Red-Winged Blackbird', 'Bird', 'Grassrivers', 'Day', 'Common'], ['Nine-Banded Armadillo', 'Mammal', 'Tallahassee', 'Night', 'Common'],
];
const wildlife = animals.map(([name, type, region, activity, rarity], i) => ({
  id: i + 1, slug: slugify(name), name, type, region, activity, rarity,
  photoValue: int(200, 4500),
}));
write('wildlife.json', wildlife);

// ---------- 10. Map Pins ----------
const pinTypes = ['shipwreck_treasure', 'collectible_card', 'flamingo', 'garage', 'safehouse', 'business', 'wildlife', 'stranger', 'mission'];
const mapPins = [];
for (let i = 0; i < 160; i++) {
  const type = pinTypes[i % pinTypes.length];
  const region = regions[i % regions.length];
  mapPins.push({
    id: `pin-${i + 1}`,
    type,
    region,
    x: Math.round(70 + r() * 860),
    y: Math.round(70 + r() * 660),
    title: `${type.replace('_', ' ')} #${i + 1}`,
    hint: `hint-${(i % 8) + 1}`,
  });
}
write('map_pins.json', mapPins);

// ---------- 11. PC Hardware ----------
write('pc_hardware.json', {
  confidence: 'Estimated / Pending Official Specs',
  lastVerified: '2026-12-27',
  cpus: [
    { id: 'i5-10400', brand: 'Intel', tier: 'Entry', cores: 6, threads: 12, boostGhz: 4.3, score: 62 },
    { id: 'r5-3600', brand: 'AMD', tier: 'Entry', cores: 6, threads: 12, boostGhz: 4.2, score: 64 },
    { id: 'i5-12400F', brand: 'Intel', tier: 'Mid', cores: 6, threads: 12, boostGhz: 4.4, score: 78 },
    { id: 'r5-5600X', brand: 'AMD', tier: 'Mid', cores: 6, threads: 12, boostGhz: 4.6, score: 79 },
    { id: 'r5-7600X', brand: 'AMD', tier: 'Mid-High', cores: 6, threads: 12, boostGhz: 5.3, score: 91 },
    { id: 'i7-13700K', brand: 'Intel', tier: 'High', cores: 16, threads: 24, boostGhz: 5.4, score: 96 },
    { id: 'r7-7800X3D', brand: 'AMD', tier: 'High', cores: 8, threads: 16, boostGhz: 5.0, score: 100 },
    { id: 'r9-9950X3D', brand: 'AMD', tier: 'Enthusiast', cores: 16, threads: 32, boostGhz: 5.7, score: 112 },
    { id: 'i9-14900K', brand: 'Intel', tier: 'Enthusiast', cores: 24, threads: 32, boostGhz: 6.0, score: 108 },
  ],
  gpus: [
    { id: 'gtx-1660', brand: 'NVIDIA', tier: 'Entry', vramGb: 6, score: 38, upscaler: 'FSR 3' },
    { id: 'rtx-2060', brand: 'NVIDIA', tier: 'Entry', vramGb: 6, score: 45, upscaler: 'DLSS 3' },
    { id: 'rx-6600', brand: 'AMD', tier: 'Entry', vramGb: 8, score: 50, upscaler: 'FSR 3' },
    { id: 'rtx-3060', brand: 'NVIDIA', tier: 'Mid', vramGb: 12, score: 60, upscaler: 'DLSS 3' },
    { id: 'rx-6700-xt', brand: 'AMD', tier: 'Mid', vramGb: 12, score: 66, upscaler: 'FSR 3' },
    { id: 'rtx-4060-ti', brand: 'NVIDIA', tier: 'Mid', vramGb: 8, score: 72, upscaler: 'DLSS 3.5' },
    { id: 'rx-7800-xt', brand: 'AMD', tier: 'Mid-High', vramGb: 16, score: 86, upscaler: 'FSR 3' },
    { id: 'rtx-4070-super', brand: 'NVIDIA', tier: 'High', vramGb: 12, score: 90, upscaler: 'DLSS 3.5' },
    { id: 'rtx-4080-super', brand: 'NVIDIA', tier: 'High', vramGb: 16, score: 112, upscaler: 'DLSS 3.5' },
    { id: 'rx-9070-xt', brand: 'AMD', tier: 'High', vramGb: 16, score: 116, upscaler: 'FSR 4' },
    { id: 'rtx-5080', brand: 'NVIDIA', tier: 'Enthusiast', vramGb: 16, score: 132, upscaler: 'DLSS 4' },
    { id: 'rtx-5090', brand: 'NVIDIA', tier: 'Enthusiast', vramGb: 32, score: 165, upscaler: 'DLSS 4' },
  ],
  resolutions: [
    { id: '1080p', width: 1920, height: 1080, factor: 1.0, vramBaseGb: 3.2 },
    { id: '1440p', width: 2560, height: 1440, factor: 1.45, vramBaseGb: 5.0 },
    { id: '4k', width: 3840, height: 2160, factor: 2.25, vramBaseGb: 8.4 },
  ],
  presets: [
    { id: 'low', labelKey: 'preset_low', quality: 0.62, vramMul: 0.7, shadow: 'Low', texturePoolGb: 2 },
    { id: 'medium', labelKey: 'preset_medium', quality: 0.78, vramMul: 0.9, shadow: 'Medium', texturePoolGb: 4 },
    { id: 'high', labelKey: 'preset_high', quality: 0.92, vramMul: 1.15, shadow: 'High', texturePoolGb: 6 },
    { id: 'ultra', labelKey: 'preset_ultra', quality: 1.05, vramMul: 1.4, shadow: 'Ultra', texturePoolGb: 8 },
  ],
  upscaleLevels: [
    { id: 'off', labelKey: 'upscale_off', scale: 1.0, perfGain: 1.0 },
    { id: 'quality', labelKey: 'upscale_quality', scale: 0.77, perfGain: 1.25 },
    { id: 'balanced', labelKey: 'upscale_balanced', scale: 0.67, perfGain: 1.45 },
    { id: 'performance', labelKey: 'upscale_performance', scale: 0.5, perfGain: 1.85 },
  ],
  officialSpecs: [
    { labelKey: 'spec_minimum', cpu: 'Pending Official', gpu: 'Pending Official', ramGb: 'Pending Official', vramGb: 'Pending Official', storage: 'Pending Official' },
    { labelKey: 'spec_recommended', cpu: 'Pending Official', gpu: 'Pending Official', ramGb: 'Pending Official', vramGb: 'Pending Official', storage: 'Pending Official' },
    { labelKey: 'spec_ultra', cpu: 'Pending Official', gpu: 'Pending Official', ramGb: 'Pending Official', vramGb: 'Pending Official', storage: 'Pending Official' },
  ],
});

// ---------- 12. PC Mods ----------
const modNames = ['Leonida Visual Overhaul', 'Ultra Shadow Tuning', 'Reshade Neon Grade', '1080p→1440p Texture Pack', 'Realistic Vehicle Physics', 'Improved AI Traffic', 'Dynamic Weather Extended', 'First-Person Camera Fix', 'Native 21:9 Ultrawide', 'High-Res Flamingo Pack', 'Vice Traffic Density', 'Soundstage Audio Revamp', 'Radio Extended Playlist', 'Performance FPS Uncap', 'Lod Distance Tuner', 'Custom License Plates', 'Garage Capacity Expansion', 'Vice Neon Lighting', 'Water Reflection Fix', 'Smooth Animation Patch', 'Map Marker Overhaul', 'HUD Minimalist', 'Extended Photo Mode', 'Weapon Recoil Rebalance'];
const modCategories = ['graphics', 'script', 'vehicle', 'audio', 'map', 'ui'];
const gamePaths = ['update.rpf/x64/data/graphics.dat', 'update.rpf/x64/data/weather.dat', 'update.rpf/common/data/vehicles.meta', 'update.rpf/common/data/weapons.meta', 'update.rpf/x64/audio/audio.dat', 'update.rpf/common/data/map.rpf', 'update.rpf/x64/data/action.dat', 'mods/update.rpf/common/data/carcols.meta'];
const mods = modNames.map((name, i) => {
  const category = modCategories[i % modCategories.length];
  const replaces = i % 3 === 0 ? [gamePaths[i % gamePaths.length]] : [gamePaths[i % gamePaths.length], gamePaths[(i + 2) % gamePaths.length]];
  return {
    id: i + 1,
    slug: slugify(name),
    name,
    category,
    replaces,
    onlineSafe: category === 'graphics' && i % 4 === 0,
    conflictsWith: i % 2 === 0 ? [slugify(modNames[(i + 1) % modNames.length])] : [],
    sizeMb: int(12, 3200),
    risk: i % 3 === 0 ? 'low' : i % 3 === 1 ? 'medium' : 'high',
    notesKey: `mod_note_${(i % 6) + 1}`,
  };
});
write('pc_mods.json', mods);

// ---------- Route manifest (single source of truth) ----------
const coreRoutes = [
  '',
  'tools/money-per-hour', 'tools/heist-splitter', 'tools/cheat-pad', 'tools/loadout-calculator',
  'tools/tuning-cost-calculator', 'tools/session-route-planner', 'tools/leonida-atlas',
  'pc/settings-optimizer', 'pc/mod-conflict-planner', 'pc/console-commands', 'pc/release-specs-tracker',
  'trackers/100-percent-checklist', 'trackers/story-strangers', 'trackers/collectibles',
  'trackers/secrets-events', 'trackers/trophies-achievements',
  'database/vehicles', 'database/weapons', 'database/properties-businesses',
  'database/outfits-apparel', 'database/radio-stations', 'database/wildlife-animals',
  'guides/fastest-ways-to-make-money', 'guides/map-regions-overview', 'guides/cheats-trophies-rules',
  'about', 'privacy-policy', 'terms', 'disclaimer',
];
const hubRoutes = ['tools', 'pc', 'trackers', 'database', 'guides'];
const detailRoutes = [
  ...vehicles.filter(v => v.featured).map(v => `database/vehicles/${v.slug}`),
  ...cheats.filter(c => c.featured).map(c => `tools/cheat-pad/${c.slug}`),
  ...properties.filter(p => p.featured).map(p => `database/properties-businesses/${p.slug}`),
];
write('route-manifest.json', {
  siteUrl: 'https://leonidacalc.com',
  locales: ['en', 'de', 'fr', 'es', 'it', 'pt-br', 'ja', 'ko'],
  coreRoutes,
  hubRoutes,
  detailRoutes,
  lastVerified: '2026-12-27',
});

console.log('Data generated:', {
  cheats: cheats.length, vehicles: vehicles.length, weapons: weapons.length,
  storyMissions: storyMissions.length, strangers: strangers.length,
  collectibles: collectibles.reduce((a, c) => a + c.total, 0),
  properties: properties.length, outfits: outfits.length,
  radioStations: radioStations.length, tracks: tracks.length,
  wildlife: wildlife.length, mapPins: mapPins.length, mods: mods.length,
  templates: coreRoutes.length + hubRoutes.length + detailRoutes.length,
});

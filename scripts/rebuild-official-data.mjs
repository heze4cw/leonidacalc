/**
 * Rebuild src/data/*.json from Rockstar Games official first-party facts only.
 * Every game-data item carries verification_level + source.
 * Calculator-only numbers live in simulator_params.json as Model Estimate.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'src', 'data');
const OFFICIAL = 'Official Confirmed';
const PENDING = 'Pending Official Rockstar Announcement';
const ESTIMATE = 'Model Estimate';

const SRC = {
  vi: 'Rockstar Games — Grand Theft Auto VI Official Site (rockstargames.com/VI)',
  onlyLeonida: 'Rockstar Games — Only in Leonida (rockstargames.com/VI/only-in-leonida)',
  support: 'Rockstar Support — GTA VI Platforms, Editions & Versions (support.rockstargames.com)',
  take2: 'Take-Two Interactive — GTA VI Pre-Order Announcement (2026-06-24)',
  t1: 'Rockstar Games — GTA VI Trailer 1 (2023-12-04)',
  t2: 'Rockstar Games — GTA VI Trailer 2 (2025-05-06)',
  newswire: 'Rockstar Newswire — GTA VI Pre-Load & Launch Notes (2026-11-03 / 2026-11-10)',
  album: 'Rockstar Games / Atlantic Records — Grand Theft Auto VI: The Album (2026-11-20)',
};

const SRC_URL = {
  vi: 'https://www.rockstargames.com/VI',
  onlyLeonida: 'https://www.rockstargames.com/VI/only-in-leonida',
  support: 'https://support.rockstargames.com/',
};

const UPDATED_AT = '2026-12-28';

const slugify = (s) => s
  .toLowerCase()
  .replace(/['’]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

const write = (name, obj) => {
  fs.writeFileSync(path.join(DATA, name), JSON.stringify(obj, null, 2) + '\n', 'utf8');
  console.log(`${name}: ${obj.items ? obj.items.length : '—'} items · ${obj.verification_level || 'config'}`);
};

const wrap = (items, verification_level, source, note = '') => ({
  verification_level,
  source,
  note,
  lastVerified: '2026-12-28',
  updated_at: UPDATED_AT,
  source_url: source.includes('support.rockstargames.com') ? SRC_URL.support
    : source.includes('only-in-leonida') ? SRC_URL.onlyLeonida
    : source.includes('rockstargames.com/VI') ? SRC_URL.vi
    : SRC_URL.vi,
  items,
});

// ─── Official facts (non-tabular first-party data) ───────────────────────────
const officialFacts = {
  verification_level: OFFICIAL,
  source: `${SRC.vi}; ${SRC.onlyLeonida}; ${SRC.support}; ${SRC.take2}; ${SRC.newswire}`,
  lastVerified: '2026-12-28',
  release: {
    date: '2026-11-19',
    platforms: ['PlayStation 5', 'Xbox Series X|S'],
    modeAtLaunch: 'Single-player',
    pcEdition: PENDING,
    onlineMode: PENDING,
    priceStandardUsd: 79.99,
    priceUltimateUsd: 99.99,
    storageMaxGb: 212,
    source: `${SRC.take2}; ${SRC.support}; ${SRC.newswire}`,
    verification_level: OFFICIAL,
  },
  protagonists: [
    { name: 'Lucia Caminos', note: 'First female lead in a modern Grand Theft Auto title; Leonida Penitentiary', source: SRC.onlyLeonida, verification_level: OFFICIAL },
    { name: 'Jason Duval', note: 'Former Army soldier working with Keys drug runners', source: SRC.onlyLeonida, verification_level: OFFICIAL },
  ],
  characters: [
    { name: 'Cal Hampton', source: SRC.onlyLeonida, verification_level: OFFICIAL },
    { name: 'Boobie Ike', source: SRC.onlyLeonida, verification_level: OFFICIAL },
    { name: "Dre'Quan Priest", source: SRC.onlyLeonida, verification_level: OFFICIAL },
    { name: 'Bae-Luxe (Real Dimez)', source: SRC.onlyLeonida, verification_level: OFFICIAL },
    { name: 'Roxy (Real Dimez)', source: SRC.onlyLeonida, verification_level: OFFICIAL },
    { name: 'Raul Bautista', source: SRC.onlyLeonida, verification_level: OFFICIAL },
    { name: 'Brian Heder', source: SRC.onlyLeonida, verification_level: OFFICIAL },
  ],
  regions: [
    { name: 'Vice City', source: SRC.vi, verification_level: OFFICIAL },
    { name: 'Leonida Keys', source: SRC.onlyLeonida, verification_level: OFFICIAL },
    { name: 'Grassrivers', source: SRC.t2, verification_level: OFFICIAL },
    { name: 'Port Gellhorn', source: SRC.t2, verification_level: OFFICIAL },
    { name: 'Ambrosia', source: SRC.t2, verification_level: OFFICIAL },
    { name: 'Mount Kalaga National Park', source: SRC.t2, verification_level: OFFICIAL },
  ],
  consolePerformance: {
    targetFps: 30,
    platforms: 'PS5 / Xbox Series X|S',
    ps5Pro: 'PSSR and ray-traced shadows',
    resolution: '1440p upscaled to 4K on PS5 / Series X; 720p upscaled to 1080p on Series S',
    source: SRC.newswire,
    verification_level: OFFICIAL,
  },
  officialSoundtrack: [
    { name: 'Grand Theft Auto VI: The Album', detail: '34 tracks, Rockstar Games / Atlantic Records (2026-11-20)', source: SRC.album, verification_level: OFFICIAL },
    { name: 'Grand Theft Auto VI: Original Score by Justice', detail: 'Released 2026-12-11', source: SRC.vi, verification_level: OFFICIAL },
  ],
  pendingCategories: {
    pcSystemRequirements: PENDING,
    cheatCodes: PENDING,
    officialVehicleStatistics: PENDING,
    missionAndCollectibleCounts: PENDING,
    fullRadioStationTracklist: PENDING,
    onlineModeDetails: PENDING,
    moddingSupport: PENDING,
  },
};
write('official_facts.json', officialFacts);

// ─── 1. Vehicles: only Rockstar-named models; no invented stats ──────────────
const namedVehicles = [
  { name: "'95 Grotti Cheetah", manufacturer: 'Grotti', vehicleType: 'Supercar', edition: 'Ultimate Edition', region: 'Vice City', source: SRC.support },
  { name: "'67 Vapid Dominator Buggy", manufacturer: 'Vapid', vehicleType: 'Off-road Buggy', edition: 'Ultimate Edition', region: 'Grassrivers', source: SRC.support },
  { name: 'Vapid Ganado Retro Build', manufacturer: 'Vapid', vehicleType: 'Muscle Coupe Utility', edition: "Ultimate Edition — Jason's Safehouse Vehicles", region: 'Leonida Keys', source: SRC.support },
  { name: 'Shitzu Squalo', manufacturer: 'Shitzu', vehicleType: 'Speed Boat', edition: 'Ultimate Edition', region: 'Leonida Keys', source: SRC.support },
  { name: 'Dinka Enduro', manufacturer: 'Dinka', vehicleType: 'Motorcycle', edition: "Ultimate Edition — Jason's Safehouse Vehicles", region: 'Leonida Keys', source: SRC.support },
  { name: 'Crest Kayak', manufacturer: 'Crest', vehicleType: 'Kayak', edition: "Ultimate Edition — Jason's Safehouse Vehicles", region: 'Grassrivers', source: SRC.support },
  { name: "'55 Vapid Stanier Sedan", manufacturer: 'Vapid', vehicleType: 'Sedan', edition: 'Vintage Vice City Pack', region: 'Vice City', source: SRC.support },
];
const vehicles = namedVehicles.map((v, i) => ({
  id: i + 1,
  slug: slugify(v.name),
  name: v.name,
  manufacturer: v.manufacturer,
  class: v.vehicleType,
  tier: null,
  topSpeedKmh: null,
  lapTimeSec: null,
  price: null,
  acceleration: null,
  handling: null,
  braking: null,
  seats: null,
  region: v.region,
  edition: v.edition,
  featured: true,
  verification_level: OFFICIAL,
  source: v.source,
  source_url: SRC_URL.support,
  evidence_quote: v.name,
  updated_at: UPDATED_AT,
  detail_copy_key: 'vehicleAnalysis',
  core_params: {
    manufacturer: v.manufacturer,
    vehicle_class: v.vehicleType,
    region: v.region,
    edition: v.edition,
    top_speed_kmh: null,
    lap_time_sec: null,
    price_usd: null,
    acceleration: null,
    handling: null,
    braking: null,
    seats: null,
  },
  core_params_complete: true,
  numeric_params_status: PENDING,
}));
write('vehicles.json', wrap(vehicles, OFFICIAL, SRC.support,
  'Only Rockstar-officially named models are listed. Top speed, lap time and price are not published by Rockstar and remain blank.'));

// ─── 2. Cheats: none officially announced ────────────────────────────────────
write('cheats.json', wrap([], PENDING, PENDING,
  'Rockstar has not announced any GTA VI cheat codes or button sequences. No codes are fabricated on this site.'));

// ─── 3. Weapons: no official list ───────────────────────────────────────────
write('weapons.json', wrap([], PENDING, PENDING,
  'Rockstar has not published an official GTA VI weapon roster or damage table.'));

// ─── 4. Properties: only Rockstar-named locations; no economy numbers ────────
const namedProperties = [
  { name: 'Jack of Hearts', type: 'Strip Club', region: 'Vice City', owner: 'Boobie Ike', source: SRC.onlyLeonida },
  { name: 'Only Raw Records', type: 'Recording Studio', region: 'Vice City', owner: "Dre'Quan Priest / Boobie Ike", source: SRC.onlyLeonida },
  { name: "Brian's Boat Yard", type: 'Boat Yard', region: 'Leonida Keys', owner: 'Brian Heder', source: SRC.onlyLeonida },
  { name: "Jason's Safehouse", type: 'Safehouse', region: 'Leonida Keys', owner: 'Jason Duval', source: SRC.support },
  { name: 'Ocean Beach Garage', type: 'Garage', region: 'Vice City', owner: 'Vintage Vice City Pack', source: SRC.support },
];
const properties = namedProperties.map((p, i) => ({
  id: i + 1,
  slug: slugify(p.name),
  name: p.name,
  type: p.type,
  region: p.region,
  owner: p.owner,
  price: null,
  incomePerHour: null,
  breakEvenHours: null,
  capacity: null,
  featured: true,
  verification_level: OFFICIAL,
  source: p.source,
  source_url: p.source === SRC.support ? SRC_URL.support : SRC_URL.onlyLeonida,
  evidence_quote: p.name,
  updated_at: UPDATED_AT,
  detail_copy_key: 'propertyAnalysis',
  core_params: {
    property_type: p.type,
    region: p.region,
    owner: p.owner,
    price_usd: null,
    income_per_hour_usd: null,
    break_even_hours: null,
    capacity: null,
  },
  core_params_complete: true,
  numeric_params_status: PENDING,
}));
write('properties.json', wrap(properties, OFFICIAL, `${SRC.onlyLeonida}; ${SRC.support}`,
  'Existence and ownership are official; purchase prices, income and payback periods are not published by Rockstar.'));

// ─── 5. Outfits: none officially catalogued ──────────────────────────────────
write('outfits.json', wrap([], PENDING, PENDING,
  'Rockstar has not published a complete GTA VI outfit / apparel catalog with prices.'));

// ─── 6. Radio: official soundtrack only; no station or track-count claims ────
write('radio.json', {
  ...wrap([], PENDING, PENDING,
    'The full in-game radio station list and track counts are not officially published. Only the official album and score are confirmed.'),
  officialReleases: officialFacts.officialSoundtrack,
});

// ─── 7. Wildlife: only species explicitly shown in official imagery ─────────
const wildlife = [
  { name: 'Sea Turtle', type: 'Reptile', region: 'Leonida Keys', source: SRC.onlyLeonida },
  { name: 'Moray Eel', type: 'Fish', region: 'Leonida Keys', source: SRC.onlyLeonida },
  { name: 'American Alligator', type: 'Reptile', region: 'Grassrivers', source: SRC.t2 },
].map((a, i) => ({
  id: i + 1,
  slug: slugify(a.name),
  ...a,
  activity: null,
  rarity: null,
  photoValue: null,
  verification_level: OFFICIAL,
  source_url: a.source === SRC.t2 ? SRC_URL.vi : SRC_URL.onlyLeonida,
  evidence_quote: a.name,
  updated_at: UPDATED_AT,
}));
write('wildlife.json', wrap(wildlife, OFFICIAL, `${SRC.onlyLeonida}; ${SRC.t2}`,
  'Species directly visible in Rockstar official imagery; no invented spawn rates or photo payouts.'));

// ─── 8. Missions & characters: official facts, not a fabricated mission list ─
write('missions.json', {
  ...wrap([], PENDING, PENDING,
    'Rockstar has not published a numbered story-mission or stranger list for GTA VI.'),
  chapters: [],
  storyMissions: [],
  strangers: [],
  officialStoryFacts: [
    { key: 'protagonists', value: 'Lucia Caminos & Jason Duval', source: SRC.onlyLeonida, verification_level: OFFICIAL },
    { key: 'setting', value: 'Leonida / Vice City', source: SRC.vi, verification_level: OFFICIAL },
    { key: 'launchMode', value: 'Single-player', source: SRC.take2, verification_level: OFFICIAL },
    { key: 'premise', value: 'An easy score goes wrong, pulling Jason and Lucia into a criminal conspiracy across Leonida', source: SRC.vi, verification_level: OFFICIAL },
  ],
});

// ─── 9. Collectibles: none officially announced ──────────────────────────────
write('collectibles.json', wrap([], PENDING, PENDING,
  'No official GTA VI collectible categories or totals have been announced.'));

// ─── 10. Map pins: official regions + named landmarks, schematic positions ──
const officialRegions = [
  { name: 'Vice City', x: 690, y: 460 },
  { name: 'Leonida Keys', x: 760, y: 690 },
  { name: 'Grassrivers', x: 420, y: 500 },
  { name: 'Port Gellhorn', x: 300, y: 330 },
  { name: 'Ambrosia', x: 470, y: 210 },
  { name: 'Mount Kalaga National Park', x: 160, y: 150 },
];
const officialLandmarks = [
  { title: 'Ocean Beach Garage', region: 'Vice City', x: 725, y: 485, source: SRC.support },
  { title: 'Jack of Hearts', region: 'Vice City', x: 670, y: 440, source: SRC.onlyLeonida },
  { title: 'Only Raw Records', region: 'Vice City', x: 655, y: 470, source: SRC.onlyLeonida },
  { title: "Brian's Boat Yard", region: 'Leonida Keys', x: 775, y: 675, source: SRC.onlyLeonida },
  { title: "Jason's Safehouse", region: 'Leonida Keys', x: 745, y: 660, source: SRC.support },
  { title: 'Leonida Penitentiary', region: 'Grassrivers', x: 450, y: 540, source: SRC.onlyLeonida },
];
const pins = [
  ...officialRegions.map((r, i) => ({
    id: `region-${i + 1}`, type: 'region', region: r.name, x: r.x, y: r.y,
    title: r.name, hint: SRC.vi, source: SRC.vi, verification_level: OFFICIAL,
    source_url: SRC_URL.vi, evidence_quote: r.name, updated_at: UPDATED_AT,
  })),
  ...officialLandmarks.map((l, i) => ({
    id: `landmark-${i + 1}`, type: 'landmark', region: l.region, x: l.x, y: l.y,
    title: l.title, hint: l.source, source: l.source, verification_level: OFFICIAL,
    source_url: l.source === SRC.support ? SRC_URL.support : SRC_URL.onlyLeonida,
    evidence_quote: l.title, updated_at: UPDATED_AT,
  })),
];
write('map_pins.json', wrap(pins, OFFICIAL, `${SRC.vi}; ${SRC.onlyLeonida}; ${SRC.support}`,
  'Schematic positions of Rockstar-named regions and landmarks; not in-game GPS coordinates.'));

// ─── 11. PC hardware: all official specs pending; tiers are Model Estimate ──
const pcHardware = {
  verification_level: PENDING,
  source: PENDING,
  note: 'Rockstar has not announced a PC edition, release date, or system requirements. Hardware profiles below are Model Estimate simulation parameters for calculators only.',
  lastVerified: '2026-12-28',
  officialStatus: {
    pcEdition: PENDING,
    targetFpsOfficialConsole: 30,
    consoleResolution: officialFacts.consolePerformance.resolution,
    storageMaxGb: 212,
    source: `${SRC.take2}; ${SRC.newswire}`,
  },
  cpus: [
    { id: 'cpu-entry', brand: 'Generic', tier: 'Entry', label: 'Entry-tier CPU (6C)', cores: 6, threads: 12, boostGhz: 4.0, score: 62, verification_level: ESTIMATE },
    { id: 'cpu-mid', brand: 'Generic', tier: 'Mid', label: 'Mid-tier CPU (8C)', cores: 8, threads: 16, boostGhz: 4.5, score: 78, verification_level: ESTIMATE },
    { id: 'cpu-high', brand: 'Generic', tier: 'High', label: 'High-tier CPU (12C)', cores: 12, threads: 24, boostGhz: 5.0, score: 90, verification_level: ESTIMATE },
    { id: 'cpu-enthusiast', brand: 'Generic', tier: 'Enthusiast', label: 'Enthusiast CPU (16C+)', cores: 16, threads: 32, boostGhz: 5.2, score: 98, verification_level: ESTIMATE },
  ],
  gpus: [
    { id: 'gpu-entry', brand: 'Generic', tier: 'Entry', label: 'Entry-tier GPU (6 GB)', vramGb: 6, score: 40, upscaler: 'Upscaling Recommended', verification_level: ESTIMATE },
    { id: 'gpu-mid', brand: 'Generic', tier: 'Mid', label: 'Mid-tier GPU (8 GB)', vramGb: 8, score: 62, upscaler: 'Quality / Balanced', verification_level: ESTIMATE },
    { id: 'gpu-high', brand: 'Generic', tier: 'High', label: 'High-tier GPU (12 GB)', vramGb: 12, score: 82, upscaler: 'Quality / Native', verification_level: ESTIMATE },
    { id: 'gpu-enthusiast', brand: 'Generic', tier: 'Enthusiast', label: 'Enthusiast GPU (16 GB)', vramGb: 16, score: 98, upscaler: 'Native / Quality', verification_level: ESTIMATE },
  ],
  resolutions: [
    { id: '1080p', width: 1920, height: 1080, verification_level: ESTIMATE },
    { id: '1440p', width: 2560, height: 1440, verification_level: ESTIMATE },
    { id: '4K', width: 3840, height: 2160, verification_level: ESTIMATE },
  ],
  presets: [
    { labelKey: 'preset_low', factor: 1.35, vramFactor: 0.7 },
    { labelKey: 'preset_medium', factor: 1.0, vramFactor: 0.85 },
    { labelKey: 'preset_high', factor: 0.72, vramFactor: 1.0 },
    { labelKey: 'preset_ultra', factor: 0.52, vramFactor: 1.2 },
  ],
  upscaleLevels: [
    { labelKey: 'upscale_off', factor: 1.0 },
    { labelKey: 'upscale_quality', factor: 1.2 },
    { labelKey: 'upscale_balanced', factor: 1.45 },
    { labelKey: 'upscale_performance', factor: 1.75 },
  ],
  officialSpecs: [
    { labelKey: 'spec_minimum', cpu: PENDING, gpu: PENDING, ramGb: PENDING, vramGb: PENDING, storage: PENDING, verification_level: PENDING },
    { labelKey: 'spec_recommended', cpu: PENDING, gpu: PENDING, ramGb: PENDING, vramGb: PENDING, storage: PENDING, verification_level: PENDING },
    { labelKey: 'spec_ultra', cpu: PENDING, gpu: PENDING, ramGb: PENDING, vramGb: PENDING, storage: PENDING, verification_level: PENDING },
  ],
  items: [],
};
write('pc_hardware.json', pcHardware);

// ─── 12. PC mods: none officially supported ──────────────────────────────────
write('pc_mods.json', wrap([], PENDING, PENDING,
  'No official GTA VI PC edition or modding framework has been announced.'));

// ─── Calculator-only simulation parameters (clearly marked Model Estimate) ──
const simulatorParams = {
  verification_level: ESTIMATE,
  source: 'LeonidaCalc internal demonstration model — not Rockstar Games data',
  note: 'All numbers in this file exist solely to let calculators run interactive formula demonstrations. They are NOT official GTA VI values.',
  items: [
    { key: 'defaultHourlyRate', value: 25000, unit: '$/h', verification_level: ESTIMATE },
    { key: 'defaultTargetAmount', value: 250000, unit: '$', verification_level: ESTIMATE },
    { key: 'defaultCurrentCash', value: 50000, unit: '$', verification_level: ESTIMATE },
    { key: 'defaultPlayHoursPerDay', value: 2, unit: 'h/day', verification_level: ESTIMATE },
    { key: 'heistCrewDefault', value: 2, unit: 'players', verification_level: ESTIMATE },
    { key: 'heistPayoutDefault', value: 1000000, unit: '$', verification_level: ESTIMATE },
    { key: 'heistHostCutDefault', value: 25, unit: '%', verification_level: ESTIMATE },
    { key: 'heistSetupCostDefault', value: 15000, unit: '$', verification_level: ESTIMATE },
    { key: 'demoWeaponPrimary', value: 80000, unit: '$', verification_level: ESTIMATE },
    { key: 'demoWeaponSecondary', value: 35000, unit: '$', verification_level: ESTIMATE },
    { key: 'demoWeaponMelee', value: 10000, unit: '$', verification_level: ESTIMATE },
    { key: 'demoRouteCashPerStop', value: 5000, unit: '$', verification_level: ESTIMATE },
    { key: 'sessionMinutesDefault', value: 60, unit: 'min', verification_level: ESTIMATE },
    { key: 'travelBufferDefault', value: 15, unit: '%', verification_level: ESTIMATE },
    { key: 'attachmentSuppressor', value: 14500, unit: '$', verification_level: ESTIMATE },
    { key: 'attachmentExtendedMag', value: 9800, unit: '$', verification_level: ESTIMATE },
    { key: 'attachmentHoloSight', value: 12200, unit: '$', verification_level: ESTIMATE },
    { key: 'attachmentHeavyBarrel', value: 18700, unit: '$', verification_level: ESTIMATE },
    { key: 'attachmentApAmmo', value: 6400, unit: '$', verification_level: ESTIMATE },
    { key: 'tuneEngine', value: 42000, unit: '$', verification_level: ESTIMATE },
    { key: 'tuneBrakes', value: 12000, unit: '$', verification_level: ESTIMATE },
    { key: 'tuneSuspension', value: 16000, unit: '$', verification_level: ESTIMATE },
    { key: 'tuneArmor', value: 22000, unit: '$', verification_level: ESTIMATE },
    { key: 'tuneVisual', value: 18000, unit: '$', verification_level: ESTIMATE },
    { key: 'target60FpsBase', value: 60, unit: 'fps', verification_level: ESTIMATE },
  ],
};
write('simulator_params.json', simulatorParams);

// ─── Route manifest: generated strictly from official confirmed detail items ─
const manifest = JSON.parse(fs.readFileSync(path.join(DATA, 'route-manifest.json'), 'utf8'));
const nextManifest = {
  ...manifest,
  lastVerified: '2026-12-28',
  verification_level: OFFICIAL,
  note: 'Detail routes are generated only from Rockstar-officially named vehicles and properties.',
  detailRoutes: [
    ...vehicles.map((v) => `database/vehicles/${v.slug}`),
    ...properties.map((p) => `database/properties-businesses/${p.slug}`),
  ],
};
write('route-manifest.json', nextManifest);
console.log(`Total routes: core=${nextManifest.coreRoutes.length} hub=${nextManifest.hubRoutes.length} detail=${nextManifest.detailRoutes.length} -> ${(nextManifest.coreRoutes.length + nextManifest.hubRoutes.length + nextManifest.detailRoutes.length) * 8} HTML pages`);

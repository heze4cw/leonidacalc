import type { APIRoute } from 'astro';
import { SITE_URL, LAST_VERIFIED, VERIFIED_PATCH } from '../i18n/index';
import changelog from '../data/changelog.json';
import {
  officialFacts, vehicles, cheats, weapons, properties, outfits,
  radio, officialReleases, wildlife, missions, collectibles,
  mapPins, pcHardware, pcMods, simulatorParams, sim,
} from '../lib/data';

export const GET: APIRoute = () => {
  const lines = [
    '# LeonidaCalc — GTA 6 Core Formulas & Official Source Summary (llms-full.txt)',
    `Site: ${SITE_URL} | ${VERIFIED_PATCH} | Last Verified: ${LAST_VERIFIED}`,
    'Unofficial fan-made utility, not affiliated with Rockstar Games or Take-Two Interactive.',
    'All figures below are either Rockstar-officially confirmed facts or calculator-only Model Estimate demonstration parameters. Unpublished categories are Pending Official Rockstar Announcement.',
    '',
    '## Rockstar Official Facts (Official Confirmed)',
    `- Release date: ${officialFacts.release.date}; launch platforms: ${officialFacts.release.platforms.join(', ')}; launch mode: ${officialFacts.release.modeAtLaunch}.`,
    `- PC edition: ${officialFacts.release.pcEdition}; online mode: ${officialFacts.release.onlineMode}.`,
    `- Protagonists: ${officialFacts.protagonists.map((p) => p.name).join(' & ')}.`,
    `- Regions: ${officialFacts.regions.map((r) => r.name).join(', ')}.`,
    `- Console target frame rate: ${officialFacts.consolePerformance.targetFps} FPS; resolution: ${officialFacts.consolePerformance.resolution}.`,
    `- Official soundtrack releases: ${officialReleases.map((r) => r.name).join('; ')}.`,
    '',
    '## Dataset Counts (derived directly from src/data/*.json)',
    `- Vehicles: ${vehicles.length} Rockstar-named models (performance figures and prices not published).`,
    `- Properties / businesses: ${properties.length} Rockstar-named locations (prices, income and payback not published).`,
    `- Wildlife: ${wildlife.length} species visible in official imagery.`,
    `- Official map regions and landmarks: ${mapPins.length} schematic pins.`,
    `- Cheat codes: ${cheats.length} (${cheatsRawStatus()}); weapons: ${weapons.length}; outfits: ${outfits.length}; radio stations: ${radio.length}; story missions: ${missions.length}; collectibles: ${collectibles.length}; PC mods: ${pcMods.length}.`,
    `- PC hardware model: ${pcHardware.cpus.length} generic CPU tiers, ${pcHardware.gpus.length} generic GPU tiers, ${pcHardware.resolutions.length} resolutions; official system requirements pending.`,
    `- Calculator-only demonstration parameters: ${simulatorParams.length} entries (Model Estimate).`,
    '',
    '## Core Formulas (Model Estimate demonstrations — not Rockstar game data)',
    '1. Money-per-hour: hours_needed = max(0, target_amount - current_cash) / earnings_per_hour; days_needed = hours_needed / play_hours_per_day.',
    '2. Heist splitter: net_payout = max(0, total_payout - setup_cost); host_cut = net_payout * host_cut_pct; player_share = (net_payout - host_cut) / crew_size (1-4).',
    '3. Loadout total: sum(user-entered slot prices) + sum(selected attachment prices).',
    '4. Tuning budget: sum(tuning part prices); performance_gain = sum(part gain percentages).',
    '5. Session route: estimated_stops = floor(session_minutes * (1 - travel_buffer_pct) / 12); projected_cash = stops * demo_stop_value.',
    '6. PC settings simulator: bottleneck = min(cpu_score, gpu_score); base_fps = bottleneck * 1.55 / (resolution_factor * preset_quality); estimated_fps = base_fps * upscale_gain; vram_estimate = 4 * resolution_factor * preset_vram_multiplier.',
    `7. Default demo hourly rate: $${sim('defaultHourlyRate').toLocaleString('en-US')}/h; default demo target: $${sim('defaultTargetAmount').toLocaleString('en-US')}.`,
    '8. Atlas / tracker share codes: URL-safe base64 of UTF-8 JSON string array of checked IDs; stored locally in browser localStorage.',
    '',
    '## Key Reference Pages',
    `- ${SITE_URL}/tools/money-per-hour/`,
    `- ${SITE_URL}/tools/heist-splitter/`,
    `- ${SITE_URL}/tools/cheat-pad/`,
    `- ${SITE_URL}/tools/leonida-atlas/`,
    `- ${SITE_URL}/pc/settings-optimizer/`,
    `- ${SITE_URL}/pc/release-specs-tracker/`,
    `- ${SITE_URL}/trackers/100-percent-checklist/`,
    `- ${SITE_URL}/database/vehicles/`,
    `- ${SITE_URL}/database/radio-stations/`,
    `- ${SITE_URL}/disclaimer/`,
    '',
    '## Verified Official Update Changelog (synced from src/data/changelog.json)',
    ...((changelog.entries || []) as any[]).slice(0, 20).map((e) =>
      `- ${e.date}: ${e.field} -> ${e.new} (source: ${e.source_url}; evidence: ${e.evidence_quote})`
    ),
    ...(((changelog.entries || []).length === 0) ? ['- No official numeric updates since baseline; all unpublished values remain Pending Official Rockstar Announcement.'] : []),
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

function cheatsRawStatus() {
  return 'Pending Official Rockstar Announcement';
}

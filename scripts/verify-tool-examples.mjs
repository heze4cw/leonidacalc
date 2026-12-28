/**
 * Recompute and patch every numeric example in src/data/tool-editorial.json
 * using the exact same formulas as the live calculators.
 * Run: node scripts/verify-tool-examples.mjs [--fix]
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const EDITORIAL = path.join(ROOT, 'src', 'data', 'tool-editorial.json');
const FIX = process.argv.includes('--fix');

const sim = Object.fromEntries(
  JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'simulator_params.json'), 'utf8'))
    .items.map((x) => [x.key, x.value]),
);
const community = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'community.json'), 'utf8'));
const weapon = (name) => community.weapons.find((w) => w.name === name);

const ATTACHMENTS = {
  suppressor: { price: sim.attachmentSuppressor, mod: 0.95 },
  extended_mag: { price: sim.attachmentExtendedMag, mod: 1.06 },
  holo_sight: { price: sim.attachmentHoloSight, mod: 1.0 },
  heavy_barrel: { price: sim.attachmentHeavyBarrel, mod: 1.12 },
  ap_ammo: { price: sim.attachmentApAmmo, mod: 1.08 },
};

const computed = {
  'tools/money-per-hour': [
    (() => {
      const hours = (250000 - 50000) / 25000;
      return { hours, days: hours / 2, sessions: Math.ceil(hours / 1.5) };
    })(),
    (() => {
      const hours = (1000000 - 50000) / 25000;
      return { hours, days: hours / 2, sessions: Math.ceil(hours / 1.5) };
    })(),
  ],
  'tools/heist-splitter': [
    (() => { const net = 1000000 - 15000; return (net - net * 0.25) / 2; })(),
    (205000 - 5000) / 4,
  ],
  'tools/loadout-calculator': [
    (() => {
      const p = weapon('ADB FRA'), s = weapon('Vom Feuer VF5');
      const mods = [ATTACHMENTS.suppressor, ATTACHMENTS.extended_mag];
      const total = p.price + s.price + mods.reduce((n, a) => n + a.price, 0);
      const dps = p.damage * 10 * (600 / 60) * mods.reduce((n, a) => n * a.mod, 1);
      return { total, dps, hours: total / sim.defaultHourlyRate };
    })(),
    (() => {
      const p = weapon('Mason & Keen Longshot'), s = weapon('Vom Feuer VF5');
      const mods = [ATTACHMENTS.heavy_barrel, ATTACHMENTS.ap_ammo];
      const total = p.price + s.price + mods.reduce((n, a) => n + a.price, 0);
      const dps = p.damage * 10 * (90 / 60) * mods.reduce((n, a) => n * a.mod, 1);
      return { total, dps, hours: total / sim.defaultHourlyRate };
    })(),
  ],
  'tools/tuning-cost-calculator': [
    (() => {
      const total = sim.tuneEngine + sim.tuneBrakes + sim.tuneSuspension * 0.5;
      const gain = 12.5 + 4.5 + 1.8;
      return { total, gain, hours: total / sim.defaultHourlyRate };
    })(),
    (() => {
      const total = sim.tuneVisual + sim.tuneArmor * 0.5;
      const gain = 1.2;
      return { total, gain, hours: total / sim.defaultHourlyRate };
    })(),
  ],
  'tools/session-route-planner': [
    (() => {
      const stops = Math.max(1, Math.floor(60 * (1 - 0.15) / 12));
      const cash = stops * sim.demoRouteCashPerStop;
      return { stops, cash, rate: cash / 60 * 60 };
    })(),
    (() => {
      const stops = Math.max(1, Math.floor(120 * (1 - 0.10) / 12));
      const cash = stops * Math.round(sim.demoRouteCashPerStop * 1.2);
      return { stops, cash, rate: cash / 120 * 60 };
    })(),
  ],
};

const NUM = {
  en: { t: ',', d: '.', cur: (n) => `$${Math.round(n).toLocaleString('en-US')}`, h: (n) => `${n.toFixed(1)} h`, pct: (n) => `+${n.toFixed(1)}%` },
  de: { t: '.', d: ',', cur: (n) => `${Math.round(n).toLocaleString('de-DE')} $`, h: (n) => `${n.toFixed(1).replace('.', ',')} h`, pct: (n) => `+${n.toFixed(1).replace('.', ',')} %` },
  fr: { t: ' ', d: ',', cur: (n) => `${Math.round(n).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ')} $`, h: (n) => `${n.toFixed(1).replace('.', ',')} h`, pct: (n) => `+${n.toFixed(1).replace('.', ',')} %` },
  es: { t: '.', d: ',', cur: (n) => `$${Math.round(n).toLocaleString('de-DE')}`, h: (n) => `${n.toFixed(1).replace('.', ',')} h`, pct: (n) => `+${n.toFixed(1).replace('.', ',')} %` },
  it: { t: '.', d: ',', cur: (n) => `$${Math.round(n).toLocaleString('de-DE')}`, h: (n) => `${n.toFixed(1).replace('.', ',')} h`, pct: (n) => `+${n.toFixed(1).replace('.', ',')} %` },
  'pt-br': { t: '.', d: ',', cur: (n) => `$${Math.round(n).toLocaleString('de-DE')}`, h: (n) => `${n.toFixed(1).replace('.', ',')} h`, pct: (n) => `+${n.toFixed(1).replace('.', ',')} %` },
  ja: { t: ',', d: '.', cur: (n) => `$${Math.round(n).toLocaleString('en-US')}`, h: (n) => `${n.toFixed(1)} 時間`, pct: (n) => `+${n.toFixed(1)}%` },
  ko: { t: ',', d: '.', cur: (n) => `$${Math.round(n).toLocaleString('en-US')}`, h: (n) => `${n.toFixed(1)}시간`, pct: (n) => `+${n.toFixed(1)}%` },
};

const PER_PLAYER = {
  en: (s) => `$${s} per player`,
  de: (s) => `${s} $ pro Spieler`,
  fr: (s) => `${s} $ par joueur`,
  es: (s) => `$${s} por jugador`,
  it: (s) => `$${s} a giocatore`,
  'pt-br': (s) => `$${s} por jogador`,
  ja: (s) => `1人あたり $${s}`,
  ko: (s) => `1인당 $${s}`,
};

const data = JSON.parse(fs.readFileSync(EDITORIAL, 'utf8'));
let patches = 0;
for (const [locale, tools] of Object.entries(data)) {
  const n = NUM[locale];
  const int = (v) => Math.round(v).toLocaleString(locale === 'fr' ? 'fr-FR' : (n.t === ',' ? 'en-US' : 'de-DE')).replace(/\u202f|\u00a0/g, ' ');
  const dec = (v) => v.toFixed(1).replace('.', n.d);
  const dps = (v) => `${Math.round(v).toLocaleString('en-US')} DPS`;

  // heist-splitter
  const hs = computed['tools/heist-splitter'];
  tools['tools/heist-splitter'].examples[0].result = PER_PLAYER[locale](int(hs[0]));
  tools['tools/heist-splitter'].examples[1].result = PER_PLAYER[locale](int(hs[1]));

  // loadout-calculator
  const lo = computed['tools/loadout-calculator'];
  tools['tools/loadout-calculator'].examples[0].result = `${n.cur(lo[0].total)} · ${dps(lo[0].dps)} · ${n.h(lo[0].hours)}`;
  tools['tools/loadout-calculator'].examples[1].result = `${n.cur(lo[1].total)} · ${dps(lo[1].dps)} · ${n.h(lo[1].hours)}`;
  const ex2Title = tools['tools/loadout-calculator'].examples[1].title;
  if (!ex2Title.includes('Vom Feuer VF5')) {
    tools['tools/loadout-calculator'].examples[1].title = ex2Title.replace(
      /Mason & Keen Longshot \+ /, 'Mason & Keen Longshot + Vom Feuer VF5 + ',
    );
  }

  // tuning-cost-calculator
  const tc = computed['tools/tuning-cost-calculator'];
  tools['tools/tuning-cost-calculator'].examples[0].result = `${n.cur(tc[0].total)} · ${n.pct(tc[0].gain)} · ${n.h(tc[0].hours)}`;
  tools['tools/tuning-cost-calculator'].examples[1].result = `${n.cur(tc[1].total)} · ${n.pct(tc[1].gain)} · ${n.h(tc[1].hours)}`;

  // money-per-hour
  const mph = computed['tools/money-per-hour'];
  const unitH = { en: 'h', de: 'h', fr: 'h', es: 'h', it: 'h', 'pt-br': 'h', ja: '時間', ko: '시간' }[locale];
  const unitD = { en: 'days', de: 'Tage', fr: 'jours', es: 'días', it: 'giorni', 'pt-br': 'dias', ja: '日', ko: '일' }[locale];
  const unitS = { en: 'sessions', de: 'Sitzungen', fr: 'séances', es: 'sesiones', it: 'sessioni', 'pt-br': 'sessões', ja: 'セッション', ko: '세션' }[locale];
  mph.forEach((v, i) => {
    tools['tools/money-per-hour'].examples[i].result = `${dec(v.hours)} ${unitH} · ${dec(v.days)} ${unitD} · ${v.sessions} ${unitS}`;
  });

  // session-route-planner
  const srp = computed['tools/session-route-planner'];
  const stopsW = { en: 'stops', de: 'Stopps', fr: 'arrêts', es: 'paradas', it: 'tappe', 'pt-br': 'paradas', ja: '箇所', ko: '곳' }[locale];
  srp.forEach((v, i) => {
    tools['tools/session-route-planner'].examples[i].result = `${v.stops} ${stopsW} · ${n.cur(v.cash)} · ${n.cur(v.rate)}/h`;
  });
  patches += 12;
}

const current = JSON.parse(fs.readFileSync(EDITORIAL, 'utf8'));
const mismatches = [];
for (const [locale, tools] of Object.entries(data)) {
  for (const [route, entry] of Object.entries(tools)) {
    entry.examples.forEach((ex, i) => {
      const got = current[locale]?.[route]?.examples?.[i];
      if (!got || got.result !== ex.result || got.title !== ex.title) {
        mismatches.push(`${locale}/${route} example #${i + 1}: "${got?.result}" != "${ex.result}"`);
      }
    });
  }
}
if (mismatches.length) {
  console.log(`VERIFY-TOOL-EXAMPLES FAILED (${mismatches.length} mismatches)`);
  for (const m of mismatches.slice(0, 20)) console.log('  - ' + m);
  if (FIX) {
    fs.writeFileSync(EDITORIAL, JSON.stringify(data, null, 2) + '\n', 'utf8');
    console.log(`patched ${patches} example strings`);
  }
  process.exit(FIX ? 0 : 1);
}
console.log(`VERIFY-TOOL-EXAMPLES: PASS (${patches} numeric examples across 8 locales match live formulas)`);

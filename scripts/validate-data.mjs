/**
 * Hard data & interaction assertions for every tool page (8 locales × 7 tools).
 * Enforces the P0 user requirements:
 *  - visible input controls (never results-only)
 *  - non-zero SSR initial state (never $0 / 0 DPS / 0.0 h)
 *  - no empty container taller than 200px
 *  - tool-specific H1, formula, >=2 worked examples, >=3 tool-specific FAQ
 *  - FAQ Jaccard similarity vs generic channel FAQ below threshold
 *  - JSON-LD SoftwareApplication / HowTo / FAQPage / BreadcrumbList consistent with content
 *  - visible tool-level Citable Fact Capsule + Load Example / Reset
 *  - Amazon compliance & single disclosure sentence
 *  - full-site hard gates: no ad scripts, no tall empty/black overlay bars, clean vehicle names,
 *    no duplicate Related tools blocks, real <a href> links, no literal ellipsis or double escapes,
 *    canonical/hreflang/sitemap/robots/llms integrity, disclaimer & verification taxonomy
 *
 * Run: node scripts/validate-data.mjs (also enforced at the end of `npm run build`)
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const LOCALES = ['en', 'de', 'fr', 'es', 'it', 'pt-br', 'ja', 'ko'];
const TOOLS = [
  'tools/money-per-hour',
  'tools/heist-splitter',
  'tools/cheat-pad',
  'tools/loadout-calculator',
  'tools/tuning-cost-calculator',
  'tools/session-route-planner',
  'tools/leonida-atlas',
];
const errors = [];
const fail = (msg) => errors.push(msg);
const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
const section = (html, attr) => {
  const i = html.indexOf(`data-${attr}`);
  if (i < 0) return '';
  const start = html.lastIndexOf('<section', i);
  const end = html.indexOf('</section>', i);
  return end > start ? html.slice(start, end) : html.slice(i, i + 9000);
};
const tokens = (s) => new Set((s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []).filter((w) => w.length > 2));
const jaccard = (a, b) => {
  const A = tokens(a), B = tokens(b);
  if (!A.size || !B.size) return 1;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return inter / (A.size + B.size - inter);
};

const pagePath = (locale, route) => path.join(DIST, ...(locale === 'en' ? [] : [locale]), route, 'index.html');
const relPath = (locale, route) => (locale === 'en' ? '' : `${locale}/`) + `${route}/index.html`;

let checked = 0;
for (const locale of LOCALES) {
  const hubHtml = fs.readFileSync(pagePath(locale, 'tools'), 'utf8');
  const genericQuestions = [...hubHtml.matchAll(/<h3 class="font-semibold text-sm text-\[#E5EEF7\]">([\s\S]*?)<\/h3>/g)].map((m) => strip(m[1]));
  const genericText = genericQuestions.join(' ');

  for (const route of TOOLS) {
    const rel = relPath(locale, route);
    const file = pagePath(locale, route);
    if (!fs.existsSync(file)) { fail(`MISSING FILE ${rel}`); continue; }
    const html = fs.readFileSync(file, 'utf8');
    checked++;

    // 1. Input controls present (not results-only)
    const inputs = (html.match(/<input\b/g) || []).length;
    const selects = (html.match(/<select\b/g) || []).length;
    if (!html.includes('data-tool=')) fail(`NO TOOL ROOT ${rel}`);
    if (inputs + selects < 3) fail(`NO INPUT CONTROLS ${rel}: ${inputs} inputs + ${selects} selects`);

    // 2. Non-zero SSR initial result
    if (route === 'tools/cheat-pad') {
      if ((html.match(/data-cheat-card/g) || []).length < 50) fail(`EMPTY CHEAT LIST ${rel}`);
    } else if (route === 'tools/leonida-atlas') {
      const found = html.match(/data-atlas-found[^>]*>([\s\S]*?)<\/div>/)?.[1] || '';
      const denom = Number(found.split('/')[1]);
      if (!(denom > 0) || (html.match(/data-pin-id=/g) || []).length < 10) fail(`EMPTY ATLAS ${rel}`);
    } else {
      const outs = [...html.matchAll(/data-out-[a-z-]+[^>]*>([\s\S]*?)<\/(?:div|span)>/g)]
        .map((m) => strip(m[1]))
        .filter((v) => v !== '');
      const nums = outs.flatMap((v) => (v.replace(/[$,%+]/g, '').match(/-?\d+(?:\.\d+)?/g) || []).map(Number));
      if (!nums.length || nums.every((n) => n <= 0)) fail(`ALL-ZERO INITIAL STATE ${rel}: ${outs.join(' | ')}`);
    }

    // 3. No empty container > 200px
    if (/vc-ad-250|vc-ad-90|min-height:\s*2[1-9]\d|height:\s*2[1-9]\dpx|h-\[2[1-9]\dpx\]/.test(html)) {
      fail(`TALL EMPTY CONTAINER ${rel}`);
    }

    // 4. Tool-specific H1 matches search index title
    const searchMatch = html.match(/window\.__LEONIDA_SEARCH__=(\[[\s\S]*?\]);<\/script>/);
    if (!searchMatch) fail(`NO SEARCH INDEX ${rel}`);
    else {
      const index = JSON.parse(searchMatch[1]);
      const entry = index.find((x) => x.url.endsWith(`/${route}/`));
      const h1 = strip(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || '');
      if (!entry || !h1 || h1 !== entry.title) fail(`H1 MISMATCH ${rel}: "${h1}" vs "${entry?.title}"`);
    }

    // 5. Formula, examples (>=2), FAQ (>=3)
    const formulaSec = section(html, 'tool-formula');
    if (strip(formulaSec).length < 60) fail(`NO FORMULA SECTION ${rel}`);
    const exampleSec = section(html, 'tool-examples');
    const exampleCards = (exampleSec.match(/bg-\[#0B1220\] p-3 text-xs/g) || []).length
      + (html.match(/p-2\.5 flex flex-wrap items-center justify-between/g) || []).length;
    if (exampleCards < 2) fail(`FEWER THAN 2 EXAMPLES ${rel}: ${exampleCards}`);
    const faqSec = section(html, 'tool-faq');
    const faqQuestions = [...faqSec.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) => strip(m[1]));
    if (faqQuestions.length < 3) fail(`FEWER THAN 3 TOOL FAQ ${rel}: ${faqQuestions.length}`);

    // 6. FAQ Jaccard vs generic channel FAQ
    const sim = jaccard(faqQuestions.join(' '), genericText);
    if (sim > 0.35) fail(`FAQ TOO SIMILAR TO GENERIC TEMPLATE ${rel}: ${sim.toFixed(3)} > 0.35`);

    // 7. JSON-LD consistency
    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!ldMatch) fail(`NO JSON-LD ${rel}`);
    else {
      const nodes = JSON.parse(ldMatch[1]);
      const byType = (ty) => nodes.filter((n) => n['@type'] === ty);
      for (const ty of ['SoftwareApplication', 'HowTo', 'FAQPage', 'BreadcrumbList']) {
        if (!byType(ty).length) fail(`MISSING JSON-LD ${ty} ${rel}`);
      }
      const faqNode = byType('FAQPage')[0];
      if (faqNode && faqNode.mainEntity.length !== faqQuestions.length) {
        fail(`JSON-LD FAQ COUNT MISMATCH ${rel}: ${faqNode.mainEntity.length} vs ${faqQuestions.length}`);
      }
      if (faqNode && faqNode.mainEntity.some((q, i) => q.name !== faqQuestions[i])) {
        fail(`JSON-LD FAQ TEXT MISMATCH ${rel}`);
      }
      const howTo = byType('HowTo')[0];
      if (howTo && (!howTo.step || howTo.step.length < 3)) fail(`JSON-LD HOWTO STEPS ${rel}`);
      const software = byType('SoftwareApplication')[0];
      const h1 = strip(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || '');
      if (software && software.name !== h1) fail(`JSON-LD SOFTWARE NAME MISMATCH ${rel}: ${software.name} vs ${h1}`);
    }

    // 8. Visible tool-level capsule + Load Example / Reset
    if (!html.includes('data-tool-capsule')) fail(`NO TOOL CAPSULE ${rel}`);
    const capsuleIdx = html.indexOf('data-tool-capsule');
    const detailsIdx = html.indexOf('<details');
    if (detailsIdx >= 0 && capsuleIdx > detailsIdx) fail(`CAPSULE NOT ABOVE THE FOLD ${rel}`);
    if (!html.includes('data-tool-example') || !html.includes('data-tool-reset')) fail(`NO EXAMPLE/RESET BUTTONS ${rel}`);
    if (!html.includes('data-last-verified')) fail(`NO LAST VERIFIED IN CAPSULE ${rel}`);

    // 9b. Tuning calculator: visible editable hourly rate + documented default result
    if (route === 'tools/tuning-cost-calculator') {
      if (!html.includes('data-tuning-rate') || !html.includes('type="number"')) {
        fail(`NO VISIBLE HOURLY RATE INPUT ${rel}`);
      }
      if (locale === 'en' && !html.includes('Earnings per hour ($)')) {
        fail(`NO EARNINGS PER HOUR LABEL ${rel}`);
      }
      if (!html.includes('$62,000') || !html.includes('+18.8%') || !html.includes('2.5')) {
        fail(`TUNING DEFAULT EXAMPLE NOT STATIC ${rel}: expected $62,000 / +18.8% / 2.5 h`);
      }
    }

    // 9. Amazon compliance + single disclosure
    const disclosures = (html.match(/Recommended Gaming Setup & Gear|Sponsored product links|Amazon Associates|Disclosure/gi) || []).length;
    const badRel = [...html.matchAll(/<a[^>]+href="https:\/\/amazon\.com\/s\?k=[^"]+"[^>]*>/gi)]
      .filter((m) => !/rel="[^"]*nofollow[^"]*sponsored[^"]*noopener[^"]*"/i.test(m[0]));
    if (badRel.length) fail(`BAD AFFILIATE REL ${rel}: ${badRel.length}`);
    if (disclosures > 1) fail(`MULTIPLE DISCLOSURES ${rel}: ${disclosures}`);
    if (locale === 'en' && !html.includes('Not affiliated with Rockstar Games')) fail(`MISSING FAN DISCLAIMER ${rel}`);
    if (locale === 'ja' && !html.includes('非公式ファン制作')) fail(`MISSING FAN DISCLAIMER ${rel}`);
    if (locale === 'ko' && !html.includes('비공식 팬 제작')) fail(`MISSING FAN DISCLAIMER ${rel}`);
    if (!['en', 'ja', 'ko'].includes(locale) && !html.includes('Rockstar Games') && !html.includes('Take-Two')) fail(`MISSING FAN DISCLAIMER ${rel}`);
  }
}

// ============================================================================
// FULL-SITE HARD GATES — all 768 built pages + source data layer
// Any failure exits non-zero from `npm run build`, blocking deployment.
// ============================================================================
const SITE = 'https://leonidacalc.com';
const LAST_VERIFIED = '2026-12-28';
function walkHtml(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(p, out);
    // 404.html is a branded error page, not part of the 768 localized route set / sitemap.
    else if (e.name.endsWith('.html') && e.name !== '404.html') out.push(p);
  }
  return out;
}
const visible = (s) => (s.split('<body')[1] || '')
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ');
const rel = (f) => path.relative(DIST, f).replace(/\\/g, '/');

const allHtml = walkHtml(DIST);
const astroAssets = fs.existsSync(path.join(DIST, '_astro'))
  ? fs.readdirSync(path.join(DIST, '_astro')).map((x) => path.join(DIST, '_astro', x))
  : [];

// Gate 1: Adsterra / atOptions / bauval.org must never appear in shipped HTML or JS
const AD_RE = /adsterra|atOptions|bauval\.org/i;
for (const f of [...allHtml, ...astroAssets]) {
  if (AD_RE.test(fs.readFileSync(f, 'utf8'))) fail(`AD SCRIPT LEAK ${rel(f)}`);
}

// Gate 2: no >200px empty/dark container, no black overlay truncation bar
const BLACK_BAR_RE = /vc-ad-250|vc-ad-90|bg-black\b|min-height:\s*2[1-9]\d|height:\s*2[1-9]\dpx|h-\[2[1-9]\dpx\]|min-h-\[2[1-9]\dpx\]|why and intended/i;

// Gate 3: vehicle data hygiene (548 community rows + 7 official rows)
// Possessive names below are verified Standout variant names from gta6pocket.com/en/vehicles/;
// any NEW possessive / author-username concatenation is blocked at build time.
const ALLOWED_POSSESSIVE = new Set([
  'Pegassi Dante’s Vitello', 'Pegassi Raul’s Tempesta', 'Bravado Devil’s Rope Gauntlet',
  'Dundreary Sal’s Chino', 'Vapid Grady’s Slamvan', 'Invetero Raul’s Coquette Classic',
  'Declasse Martha’s Vamos', 'Annis Yago’s Elegy', 'Declasse Cousin Carlo’s Akane',
  'Benefactor DWNPLY’s Schutzen', 'Benefactor Freddie’s Dubsta', 'Canis Nancy’s Crawler',
  'Karin Bret’s Rebel', 'Willard Preacher’s Moocher', 'Vapid Wyman’s Dominator Buggy',
  'Nagasaki KD’s SFB 1000', 'Principe Emilio’s Lectro', 'Lapwing Kyle’s Mallard',
  'Airgator Dr Sheehan’s Airboat', 'Maibatsu Swampy Sal’s Caddy',
  'She’s All That Blista', 'Vanessa’s Growler',
]);
const BAD_NAME = [
  ['ANDREW-NODE', /Andrew Node/i],
  ['DOUBLE-SPACE', /\s{2,}/],
  ['CLASS-SUFFIX', /\s[-–—]\s*(?:Supercars?|Sports cars?|Muscle cars?|Coupes?|Sedans?|SUVs?|Pickups?|Vans?|Off-road|Motorcycles?|Boats?)\b/i],
  ['ESCAPE', /&amp;|&lt;|&gt;/],
  ['NAKED-UNICODE', /\\u[0-9a-fA-F]{4}/],
  ['INVISIBLE', /[\u200B\uFEFF\uFFFD]/],
];
const communityData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'community.json'), 'utf8'));
const officialVehiclesData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'vehicles.json'), 'utf8')).items;
const VALID_LEVELS = new Set(['Official Confirmed', 'Community Verified', 'In-Game Tested', 'Model Estimate', 'Pending']);
for (const sectionRows of [communityData.vehicles, communityData.weapons, communityData.cheats, communityData.properties, communityData.collectibles]) {
  for (const row of sectionRows) {
    if (row.verification_level && !VALID_LEVELS.has(row.verification_level)) {
      fail(`INVALID VERIFICATION LEVEL ${row.verification_level}: ${row.name || row.slug || ''}`);
    }
  }
}
for (const [file, arr] of [['community.json', communityData.vehicles], ['vehicles.json', officialVehiclesData]]) {
  const seenVehicleNames = new Map();
  for (const [i, v] of arr.entries()) {
    const n = String(v.name ?? '').trim();
    if (!n) fail(`EMPTY VEHICLE NAME ${file}[${i}]`);
    for (const [tag, re] of BAD_NAME) if (re.test(n)) fail(`DIRTY VEHICLE ${tag} ${file}[${i}]: "${n}"`);
    if (/['’]s\b/i.test(n) && !ALLOWED_POSSESSIVE.has(n)) fail(`ABNORMAL POSSESSIVE VEHICLE ${file}[${i}]: "${n}"`);
    if (seenVehicleNames.has(n) && seenVehicleNames.get(n) !== v.slug) {
      fail(`DUPLICATE VEHICLE NAME ${file}[${i}]: "${n}" collides with ${seenVehicleNames.get(n)}`);
    }
    seenVehicleNames.set(n, v.slug);
    for (const [k, val] of Object.entries(v)) {
      if (typeof val !== 'string') continue;
      if (!val.trim()) fail(`EMPTY VEHICLE FIELD ${file}[${i}].${k}`);
      if (/\s{2,}/.test(val) || /[\u200B\uFEFF\uFFFD]/.test(val) || /&amp;|&lt;|&gt;/.test(val)) {
        fail(`DIRTY VEHICLE FIELD ${file}[${i}].${k}: "${val}"`);
      }
    }
  }
}

// Gates 5–11 across every generated HTML page
const VERIF_MARKERS = /Official Confirmed|Community Verified|In-Game Tested|Model Estimate|Pending Announcement|Offiziell bestätigt|Community-verifiziert|Im Spiel getestet|Modellschätzung|Ausstehende Ankündigung|Confirmé officiellement|Vérifié par la communauté|Testé en jeu|Estimation modèle|Annonce en attente|Confirmado oficialmente|Verificado por la comunidad|Probado en juego|Estimación del modelo|Anuncio pendiente|Confermato ufficialmente|Verificato dalla community|Testato in gioco|Stima del modello|Annuncio in attesa|公式確認済み|コミュニティ検証済み|ゲーム内実測|モデル推定値|公式発表待ち|공식 확인됨|커뮤니티 검증됨|게임 내 실측|모델 추정치|공식 발표 대기/;
let siteChecked = 0;
const seenTitles = new Map();
const seenDescriptions = new Map();
const inlinks = new Map();
const decodeAttr = (s) => String(s || '')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>');
for (const f of allHtml) {
  const r = rel(f);
  const html = fs.readFileSync(f, 'utf8');
  const vis = visible(html);
  siteChecked++;
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    inlinks.set(m[1], (inlinks.get(m[1]) || 0) + 1);
  }

  // Gate 12: unique, non-truncated title and meta description (prevents duplicate-content pages)
  const title = decodeAttr(html.match(/<title>([^<]*)<\/title>/)?.[1] || '');
  const desc = decodeAttr(html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '');
  if (!title || !desc) fail(`MISSING TITLE/DESCRIPTION ${r}`);
  if (title.length > 65) fail(`TITLE TOO LONG (${title.length}) ${r}: ${title}`);
  // Gate 15: SERP title hygiene — single brand, no dangling connector, CJK-safe visual width.
  if ((title.match(/LeonidaCalc/g) || []).length > 1) fail(`DUPLICATE BRAND IN TITLE ${r}: ${title}`);
  if (/(?:\s+(?:and|or|und|oder|et|ou|y|o|e|de|do|da|of|for|mit|avec|con|per|para))+$/i.test(title)
      || /[\s&+·:：\-–—,，/()（）]$/.test(title)) fail(`DANGLING TITLE ${r}: ${title}`);
  const titleVis = [...title].reduce((w, ch) =>
    w + (/[\u2E80-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF\u3000-\u303F]/.test(ch) ? 2 : 1), 0);
  if (titleVis > 65) fail(`TITLE VISUAL WIDTH ${titleVis} (<=65) ${r}: ${title}`);
  if (seenTitles.has(title)) fail(`DUPLICATE TITLE ${r} == ${seenTitles.get(title)}: ${title}`);
  seenTitles.set(title, r);
  if (seenDescriptions.has(desc)) fail(`DUPLICATE DESCRIPTION ${r} == ${seenDescriptions.get(desc)}`);
  seenDescriptions.set(desc, r);

  // Gate 13: Ahrefs/GSC technical hygiene (no CF email-obfuscation 404 links, complete OG, valid JSON-LD, descriptive length)
  if (/cdn-cgi\/l\/email-protection|__cf_email__|email-decode\.min\.js/.test(html)) fail(`CF EMAIL OBFUSCATION LINK ${r}`);
  for (const tag of ['og:image', 'og:image:width', 'og:image:height', 'og:image:alt', 'twitter:image']) {
    if (!html.includes(`property="${tag}"`) && !html.includes(`name="${tag}"`)) fail(`MISSING ${tag} ${r}`);
  }
  const cjk = /[\u3040-\u30ff\uac00-\ud7af]/.test(desc);
  const minDesc = cjk ? 95 : 105;
  if (desc.length < minDesc || desc.length > 155) fail(`DESCRIPTION LENGTH ${desc.length} (${minDesc}-155) ${r}`);
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  if (!ld) fail(`MISSING JSON-LD ${r}`);
  else {
    let nodes;
    try { nodes = JSON.parse(ld); } catch { fail(`INVALID JSON-LD ${r}`); }
    if (Array.isArray(nodes)) {
      const types = nodes.map((n) => n['@type']);
      if (types.filter((x) => x === 'WebSite').length !== 1) fail(`DUPLICATE/MISSING WebSite SCHEMA ${r}`);
      if (types.filter((x) => x === 'SoftwareApplication').length !== 1) fail(`DUPLICATE/MISSING SoftwareApplication SCHEMA ${r}`);
      if (types.filter((x) => x === 'Organization').length !== 1) fail(`DUPLICATE/MISSING Organization SCHEMA ${r}`);
      if (types.filter((x) => x === 'ItemList').length !== 1) fail(`DUPLICATE/MISSING ItemList SCHEMA ${r}`);
      const sw = nodes.find((n) => n['@type'] === 'SoftwareApplication');
      if (!sw || !sw.offers?.price) fail(`SOFTWARE APPLICATION MISSING OFFERS ${r}`);
      if (!types.includes('BreadcrumbList')) fail(`MISSING BREADCRUMB SCHEMA ${r}`);
      for (const ty of ['WebSite', 'SoftwareApplication', 'FAQPage']) {
        const n = nodes.find((x) => x['@type'] === ty);
        if (n && n.dateModified !== LAST_VERIFIED) fail(`MISSING FRESHNESS dateModified (${ty}) ${r}`);
      }
      const org = nodes.find((n) => n['@type'] === 'Organization');
      if (org && (!org.logo?.url || !org['@id'])) fail(`INCOMPLETE Organization SCHEMA ${r}`);
      const list = nodes.find((n) => n['@type'] === 'ItemList');
      if (list) {
        const bodyHtml = html.split('<body')[1] || '';
        if (!Array.isArray(list.itemListElement) || list.itemListElement.length < 2) fail(`EMPTY ItemList SCHEMA ${r}`);
        if (list.numberOfItems !== list.itemListElement.length) fail(`ItemList COUNT MISMATCH ${r}`);
        for (const it of list.itemListElement) {
          const p = String(it.url || '').replace(SITE, '');
          if (!bodyHtml.includes(`href="${p}"`)) fail(`FABRICATED ItemList LINK ${p} ${r}`);
        }
      }
      const isEditorial = /(?:^|\/)(?:guides\/|methodology\/|about\/)/.test('/' + r);
      const art = nodes.find((n) => n['@type'] === 'Article');
      if (isEditorial && (!art || art.dateModified !== LAST_VERIFIED || !art.author?.['@id'])) {
        fail(`MISSING/INCOMPLETE Article SCHEMA ${r}`);
      }
      if (!isEditorial && art) fail(`UNEXPECTED Article SCHEMA ${r}`);
    } else fail(`JSON-LD NOT ARRAY ${r}`);
  if (!html.includes(`<time datetime="${LAST_VERIFIED}">`)) fail(`MISSING SEMANTIC LAST VERIFIED DATE ${r}`);
  }

  // Gate 2 (per page)
  if (BLACK_BAR_RE.test(html)) fail(`BLACK/OVERLAY/EMPTY BAR ${r}`);

  // Gate 5: exactly one primary Related tools block; second module must be "Next in workflow"
  const relatedModules = (html.match(/data-related-module/g) || []).length;
  const toolRelated = (html.match(/data-tool-related/g) || []).length;
  if (relatedModules > 1 || toolRelated > 1) fail(`DUPLICATE RELATED BLOCKS ${r}`);
  if (relatedModules && toolRelated && !/data-related-module[^>]*data-mode="next"/.test(html)) {
    fail(`SECOND RELATED BLOCK IS NOT NEXT IN WORKFLOW ${r}`);
  }
  const relatedHeadings = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)]
    .map((m) => strip(m[1])).filter((t) => /Related tools/i.test(t));
  if (relatedHeadings.length > 1) fail(`DUPLICATE RELATED HEADING TEXT ${r}: ${relatedHeadings.join(' | ')}`);

  // Gate 6: all core cards/buttons use real <a href>, never '#', '' or javascript:
  if (/href="#|href=""|href="javascript:/i.test(html)) fail(`FAKE LINK ${r}`);
  for (const m of html.matchAll(/<a\b[^>]*data-hub-card[^>]*>/g)) {
    if (!/href="\/[^"]+\/"/.test(m[0])) fail(`HUB CARD MISSING REAL LINK ${r}`);
  }
  for (const m of html.matchAll(/<article\b[^>]*data-cheat-card[\s\S]*?<\/article>/g)) {
    if (!/<a\s+href="https?:\/\/[^"]+"/.test(m[0])) fail(`CHEAT CARD MISSING SOURCE LINK ${r}`);
  }

  // Gate 7: static SSR text contains formula / examples / FAQ / Last Verified on tool pages, date site-wide
  const pageRoute = r.replace(/index\.html$/, '').replace(/\/$/, '');
  const isToolPage = TOOLS.some((tr) => pageRoute === tr || pageRoute.endsWith('/' + tr));
  if (isToolPage) {
    for (const marker of ['data-tool-formula', 'data-tool-examples', 'data-tool-faq', 'data-tool-capsule']) {
      if (!html.includes(marker)) fail(`MISSING STATIC TOOL SECTION ${marker} ${r}`);
    }
  }
  if (!vis.includes(LAST_VERIFIED) && !html.includes(LAST_VERIFIED)) fail(`MISSING LAST VERIFIED ${r}`);

  // Gate 8: no double-escaped entities, zero-width chars, naked unicode escapes or literal '...' truncation
  if (/&amp;(?:amp|lt|gt|quot|#39);/.test(vis)) fail(`DOUBLE ESCAPE ${r}`);
  if (/[\u200B\uFEFF\uFFFD]/.test(vis)) fail(`INVISIBLE/REPLACEMENT CHAR ${r}`);
  if (/\\u[0-9a-fA-F]{4}/.test(vis)) fail(`NAKED UNICODE ESCAPE ${r}`);
  if (/\.\.\./.test(vis)) fail(`LITERAL ELLIPSIS TRUNCATION ${r}`);

  // Gate 9: Amazon rel compliance, exactly one disclosure, no affiliate links in share/export markup
  const badAff = [...html.matchAll(/<a[^>]+href="https:\/\/amazon\.com\/s\?k=[^"]+"[^>]*>/gi)]
    .filter((m) => !/rel="[^"]*nofollow[^"]*sponsored[^"]*noopener[^"]*"/i.test(m[0]));
  if (badAff.length) fail(`BAD AFFILIATE REL ${r}: ${badAff.length}`);
  const disclosures = (html.match(/Recommended Gaming Setup & Gear|Sponsored product links|Amazon Associates|Disclosure/gi) || []).length;
  if (disclosures !== 1) fail(`DISCLOSURE COUNT ${disclosures} != 1 ${r}`);
  const shareExport = html.match(/data-share-export[\s\S]*?<\/section>/)?.[0] || '';
  if (/amazon\.com\/s\?k=/.test(shareExport)) fail(`AFFILIATE LINK IN SHARE/EXPORT ${r}`);

  // Gate 10: self-referencing canonical + 9 bidirectional hreflang
  const expectedCanonical = SITE + (r === 'index.html' ? '/' : '/' + r.replace(/index\.html$/, ''));
  if (!html.includes(`rel="canonical" href="${expectedCanonical}"`)) fail(`CANONICAL MISMATCH ${r}: ${expectedCanonical}`);
  const hreflangs = (html.match(/rel="alternate" hreflang="/g) || []).length;
  if (hreflangs !== 9) fail(`HREFLANG COUNT ${hreflangs} != 9 ${r}`);
  const segs = r.split('/');
  const locSeg = ['de', 'fr', 'es', 'it', 'pt-br', 'ja', 'ko'].includes(segs[0]) ? segs[0] : 'en';
  const enRel = locSeg === 'en' ? r : segs.slice(1).join('/');
  const xDefault = SITE + (enRel === 'index.html' ? '/' : '/' + enRel.replace(/index\.html$/, ''));
  if (!html.includes(`hreflang="x-default" href="${xDefault}"`)) fail(`X-DEFAULT NOT EN ${r}: ${xDefault}`);

  // Gate 11: unofficial disclaimer + consistent verification taxonomy (no legacy mixed labels)
  const loc = r.split('/')[0];
  const disclaimerOk = ['ja', 'ko'].includes(loc)
    ? vis.includes('非公式ファン制作') || vis.includes('비공식 팬 제작')
    : vis.includes('Not affiliated with Rockstar Games') || vis.includes('Rockstar Games');
  if (!disclaimerOk) fail(`MISSING UNOFFICIAL DISCLAIMER ${r}`);
  if (!VERIF_MARKERS.test(vis)) fail(`MISSING VERIFICATION LABEL ${r}`);
  if (!r.includes('methodology/') && /Pending Official Rockstar Announcement/i.test(vis)) {
    fail(`LEGACY MIXED VERIFICATION LABEL ${r}`);
  }
}

// Gate 10 (artifacts): single sitemap covering all pages, robots bots, llms endpoints
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const smLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (smLocs.length !== allHtml.length) fail(`SITEMAP ${smLocs.length} != HTML ${allHtml.length}`);
// Gate 14: every canonical page has >=2 internal dofollow inlinks (prevents orphan / low-link detail pages)
for (const u of smLocs) {
  const p = new URL(u).pathname;
  const n = inlinks.get(p) || 0;
  if (n < 2) fail(`LOW INTERNAL INLINKS (${n}) ${p}`);
}
for (const bot of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'ChatGPT-User']) {
  const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
  if (!new RegExp(`User-agent: ${bot}\\nAllow: /`).test(robots)) fail(`ROBOTS MISSING ${bot}`);
}
for (const art of ['llms.txt', 'llms-full.txt', 'robots.txt', 'sitemap.xml']) {
  const p = path.join(DIST, art);
  if (!fs.existsSync(p) || fs.statSync(p).size < 20) fail(`MISSING SEO ARTIFACT ${art}`);
}
const notFound = path.join(DIST, '404.html');
if (!fs.existsSync(notFound)) fail('MISSING BRANDED 404.HTML');
else {
  const nf = fs.readFileSync(notFound, 'utf8');
  if (!/name="robots" content="noindex, follow"/.test(nf)) fail('404 NOT NOINDEX');
  if (!/href="\/"/.test(nf)) fail('404 MISSING REAL HOME LINK');
  if (!/Not affiliated with Rockstar Games/.test(nf)) fail('404 MISSING FAN DISCLAIMER');
}

console.log(`VALIDATE-DATA: checked ${checked} tool pages + ${siteChecked} full-site pages, ${errors.length} errors`);
if (errors.length) {
  for (const e of errors.slice(0, 100)) console.log('  - ' + e);
  if (errors.length > 60) console.log(`  ... and ${errors.length - 60} more`);
  process.exit(1);
}
console.log('VALIDATE-DATA: PASS');

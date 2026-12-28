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
 *
 * Run: node scripts/validate-data.mjs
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

console.log(`VALIDATE-DATA: checked ${checked} tool pages, ${errors.length} errors`);
if (errors.length) {
  for (const e of errors.slice(0, 60)) console.log('  - ' + e);
  if (errors.length > 60) console.log(`  ... and ${errors.length - 60} more`);
  process.exit(1);
}
console.log('VALIDATE-DATA: PASS');

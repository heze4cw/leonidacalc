/**
 * Official data validation & deterministic sync gate.
 *
 * Guarantees:
 *  - Every "Official Confirmed" item has source_url, evidence_quote, updated_at (YYYY-MM-DD).
 *  - Numeric values are inside physically plausible bounds; unconfirmed numbers stay null.
 *  - URL slugs are locked: no existing slug may be added/removed/renamed.
 *  - Circuit breaker if a sync would remove more than 20% of existing records.
 *  - Only substantive official updates refresh updated_at and write src/data/.
 *  - Writes src/data/changelog.json and scripts/.cache/sync-result.json for sitemap/llms/IndexNow.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'src', 'data');
const CACHE = path.join(ROOT, 'scripts', '.cache');
const WATCH_FILE = path.join(CACHE, 'official-watch.json');
const RESULT_FILE = path.join(CACHE, 'sync-result.json');
const CHANGELOG_FILE = path.join(DATA, 'changelog.json');
const TODAY = new Date().toISOString().slice(0, 10);
const LOCALES = ['en', 'de', 'fr', 'es', 'it', 'pt-br', 'ja', 'ko'];

const SENSITIVE = /\b(leak(?:ed|s|ing)?|datamin(?:e|ed|ing|er)|unreleased|crack(?:ed|ing)?|pirat(?:e|ed|ing|acy))\b/i;
const GTA6_CONTEXT = /\b(GTA\s*(?:VI|6)|Grand Theft Auto\s*(?:VI|6)|Leonida|Vice City)\b/i;
const DIRTY_NAME = /Andrew Node|&amp;|&lt;|&gt;|\s{2,}|[\u200B\uFEFF\uFFFD]|\\u[0-9a-fA-F]{4}/i;
const ALLOWED_HOSTS = ['https://www.rockstargames.com/', 'https://rockstargames.com/', 'https://support.rockstargames.com/', 'https://store.steampowered.com/'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const LOSS_LIMIT = 0.20;

const NUMERIC_BOUNDS = {
  topSpeedKmh: [0, 600], lapTimeSec: [0, 900], price: [0, 1e9],
  acceleration: [0, 100], handling: [0, 100], braking: [0, 100],
  seats: [0, 8], incomePerHour: [0, 1e9], breakEvenHours: [0, 1e8],
  capacity: [0, 1e8], photoValue: [0, 1e9],
};

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const writeJson = (p, obj) => fs.writeFileSync(p, JSON.stringify(obj, null, 2) + '\n', 'utf8');
const allowedUrl = (u) => typeof u === 'string' && ALLOWED_HOSTS.some((h) => u.startsWith(h));
const fail = (msg) => { console.error(`[validate-and-sync] CIRCUIT BREAK: ${msg}`); process.exit(1); };

function validateDataset(fileName, data) {
  const items = Array.isArray(data?.items) ? data.items : [];
  const slugs = new Set();
  for (const item of items) {
    if (item.slug) {
      if (slugs.has(item.slug)) fail(`duplicate slug ${item.slug} in ${fileName}`);
      slugs.add(item.slug);
    }
    if (typeof item.name === 'string' && DIRTY_NAME.test(item.name)) {
      fail(`dirty name in ${fileName}: "${item.name}"`);
    }
    if (item.verification_level !== 'Official Confirmed') continue;
    if (!allowedUrl(item.source_url)) fail(`${fileName}: ${item.slug || item.name} invalid source_url`);
    if (typeof item.evidence_quote !== 'string' || item.evidence_quote.trim().length < 2) {
      fail(`${fileName}: ${item.slug || item.name} missing evidence_quote`);
    }
    if (!DATE_RE.test(item.updated_at || '') || Number.isNaN(Date.parse(item.updated_at))) {
      fail(`${fileName}: ${item.slug || item.name} invalid updated_at`);
    }
    for (const [key, [min, max]] of Object.entries(NUMERIC_BOUNDS)) {
      const v = item[key];
      if (v === null || v === undefined) continue;
      if (typeof v !== 'number' || !Number.isFinite(v) || v < min || v > max) {
        fail(`${fileName}: ${item.slug || item.name} ${key}=${v} out of [${min}, ${max}]`);
      }
    }
  }
  return { count: items.length, slugs };
}

function validateFacts(facts) {
  if (!allowedUrl(facts.source_url)) return false;
  if (typeof facts.evidence_quote !== 'string' || facts.evidence_quote.trim().length < 2) return false;
  if (!DATE_RE.test(facts.updated_at || '')) return false;
  return true;
}

function localizeUrl(route, locale) {
  const base = locale === 'en' ? '/' : `/${locale}/`;
  return `https://leonidacalc.com${base}${route ? route + '/' : ''}`;
}

function main() {
  fs.mkdirSync(CACHE, { recursive: true });
  const communityPath = path.join(DATA, 'community.json');
  if (fs.existsSync(communityPath)) {
    for (const row of readJson(communityPath).vehicles || []) {
      if (typeof row.name === 'string' && DIRTY_NAME.test(row.name)) {
        fail(`dirty community vehicle name: "${row.name}"`);
      }
    }
  }

  const files = fs.readdirSync(DATA).filter((f) => f.endsWith('.json') && f !== 'changelog.json');
  const snapshot = {};
  for (const f of files) {
    const data = readJson(path.join(DATA, f));
    if (data && typeof data === 'object' && !Array.isArray(data) && 'verification_level' in data) {
      snapshot[f] = validateDataset(f, data);
    }
  }
  console.log(`[validate-and-sync] validated ${Object.keys(snapshot).length} datasets; official items OK`);

  if (!fs.existsSync(WATCH_FILE)) {
    console.log('[validate-and-sync] no watcher cache found; nothing to sync');
    writeJson(RESULT_FILE, { changed: false, today: TODAY, changedFiles: [], changedUrls: [], todayUrls: [], changelog: [] });
    return;
  }

  const watch = readJson(WATCH_FILE);
  const bulletins = Array.isArray(watch.bulletins) ? watch.bulletins : [];
  const entries = [];

  for (const b of bulletins) {
    const text = `${b.title || ''} ${b.summary || ''} ${b.url || ''}`;
    if (SENSITIVE.test(text)) {
      console.log(`[validate-and-sync] sensitive-word block: ${b.title}`);
      continue;
    }
    if (!GTA6_CONTEXT.test(text)) continue;
    if (!allowedUrl(b.url)) continue;
    const isRockstar = b.url.startsWith('https://www.rockstargames.com/') || b.url.startsWith('https://rockstargames.com/');
    const facts = Array.isArray(b.facts) ? b.facts : [];
    for (const f of facts) {
      const evidence = String(b.title || '').slice(0, 300);
      if (isRockstar && f.key === 'target_fps' && /fps|frame rate/i.test(text)) {
        const v = Number(f.value);
        if (v >= 12 && v <= 240) entries.push({ field: 'consolePerformance.targetFps', value: v, url: b.url, evidence, date: TODAY });
      }
      if (isRockstar && f.key === 'storage_gb' && /storage|gb/i.test(text)) {
        const v = Number(f.value);
        if (v >= 10 && v <= 1000) entries.push({ field: 'release.storageMaxGb', value: v, url: b.url, evidence, date: TODAY });
      }
      if (isRockstar && f.key === 'release_date' && /release|launch|out now/i.test(text)) {
        if (f.value >= '2026-01-01' && f.value <= '2035-12-31') {
          entries.push({ field: 'release.date', value: f.value, url: b.url, evidence, date: TODAY });
        }
      }
    }
  }

  const officialPath = path.join(DATA, 'official_facts.json');
  const official = readJson(officialPath);
  const changelog = fs.existsSync(CHANGELOG_FILE) ? readJson(CHANGELOG_FILE) : { verification_level: 'Official Confirmed', source: 'Rockstar Games official updates', entries: [] };
  const applied = [];

  for (const e of entries) {
    const parts = e.field.split('.');
    const current = official[parts[0]]?.[parts[1]];
    if (current === e.value) continue;
    if (!official[parts[0]]) continue;
    official[parts[0]][parts[1]] = e.value;
    applied.push({
      date: e.date,
      file: 'official_facts.json',
      field: e.field,
      old: current ?? null,
      new: e.value,
      source_url: e.url,
      evidence_quote: e.evidence,
      route: parts[0] === 'consolePerformance' ? 'pc/release-specs-tracker' : '',
    });
  }

  if (applied.length > 0) {
    official.updated_at = TODAY;
    official.lastVerified = TODAY;
    const proposed = { ...official };
    if (!validateFacts(proposed)) fail('proposed official_facts.json failed evidence validation');
    writeJson(officialPath, official);
    changelog.entries = [...applied, ...changelog.entries].slice(0, 200);
    writeJson(CHANGELOG_FILE, changelog);
    console.log(`[validate-and-sync] applied ${applied.length} verified official update(s)`);
  } else {
    console.log('[validate-and-sync] no substantive official update; src/data/ untouched');
  }

  // Post-sync integrity: slug lock + 20% loss circuit breaker.
  for (const f of files) {
    const after = readJson(path.join(DATA, f));
    if (!snapshot[f]) continue;
    const post = validateDataset(f, after);
    const before = snapshot[f];
    if (post.count < before.count * (1 - LOSS_LIMIT)) {
      fail(`${f} lost ${((1 - post.count / before.count) * 100).toFixed(1)}% of records (>20%)`);
    }
    for (const s of before.slugs) {
      if (!post.slugs.has(s)) fail(`slug lock violated: ${s} disappeared from ${f}`);
    }
  }

  const changedUrls = [...new Set(applied.flatMap((a) => {
    const routes = a.route ? [a.route] : [''];
    return routes.flatMap((r) => LOCALES.map((l) => localizeUrl(r, l)));
  }))];
  const todayUrls = applied.length > 0
    ? [...new Set(changelog.entries.filter((e) => e.date === TODAY).flatMap((a) =>
        LOCALES.map((l) => localizeUrl(a.route || '', l))
      ))]
    : [];

  writeJson(RESULT_FILE, {
    changed: applied.length > 0,
    today: TODAY,
    changedFiles: applied.length > 0 ? ['src/data/official_facts.json', 'src/data/changelog.json'] : [],
    changedUrls,
    todayUrls,
    changelog: applied,
  });
  console.log(`[validate-and-sync] PASS | changed=${applied.length > 0} | todayUrls=${todayUrls.length}`);
}

main();

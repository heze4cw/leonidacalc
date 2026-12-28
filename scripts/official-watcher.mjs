/**
 * Official-source watcher — zero paid APIs, Node.js native fetch + deterministic regex only.
 *
 * Allowed feeds (first-party / official public endpoints):
 *   - Rockstar Games official GTA VI pages + linked Newswire articles (public SSR metadata):
 *     https://www.rockstargames.com/VI , https://www.rockstargames.com/VI/only-in-leonida
 *     https://www.rockstargames.com/newswire/article/<id>
 *   - Steam official store API: https://store.steampowered.com/api/appdetails?appids=<STEAM_APP_ID>
 *     and https://store.steampowered.com/api/appnews?appid=<STEAM_APP_ID>&count=10&maxlength=500
 *
 * Sensitive-word circuit breaker: any item containing leak/leaked/datamine/datamined/
 * unreleased/crack/pirate is discarded immediately and never written to src/data/.
 * Output goes to scripts/.cache/official-watch.json (outside src/data/), so an unchanged
 * run produces zero git changes in src/data/ and never wastes a Cloudflare Pages build.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CACHE_DIR = path.join(ROOT, 'scripts', '.cache');
const CACHE_FILE = path.join(CACHE_DIR, 'official-watch.json');

const TIMEOUT_MS = 12000;
const STEAM_APP_ID = (process.env.STEAM_APP_ID || '').trim();
const ROCKSTAR_ENTRY_PAGES = [
  'https://www.rockstargames.com/VI',
  'https://www.rockstargames.com/VI/only-in-leonida',
];

const ALLOWED_HOSTS = [
  'https://www.rockstargames.com/',
  'https://rockstargames.com/',
  'https://store.steampowered.com/',
];

const SENSITIVE = /\b(leak(?:ed|s|ing)?|datamin(?:e|ed|ing|er)|unreleased|crack(?:ed|ing)?|pirat(?:e|ed|ing|acy))\b/i;
// Topic gate: Rockstar / Steam feeds also carry other titles. Never extract GTA VI
// facts (FPS, GB, release date) from off-topic articles — that previously risked
// publishing another game's numbers as Official Confirmed GTA VI facts.
const GTA6_CONTEXT = /\b(GTA\s*(?:VI|6)|Grand Theft Auto\s*(?:VI|6)|Leonida|Vice City)\b/i;

// Deterministic fact extractors — never infer numbers from prose.
const FACT_PATTERNS = [
  { key: 'release_date', re: /\b(20\d{2}-\d{2}-\d{2})\b/g, field: 'match1' },
  { key: 'target_fps', re: /\b(\d{2,3})\s*(?:FPS|fps)\b/g, field: 'match1' },
  { key: 'storage_gb', re: /\b(\d{2,4})\s*GB\b/g, field: 'match1' },
  { key: 'track_count', re: /\b(\d{1,4})\s+tracks?\b/gi, field: 'match1' },
  { key: 'platform', re: /\b(PlayStation 5|Xbox Series X\|S)\b/g, field: 'match1' },
];

const stripTags = (s) => String(s || '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/\s+/g, ' ').trim();

function isAllowedUrl(url) {
  return typeof url === 'string' && ALLOWED_HOSTS.some((h) => url.startsWith(h));
}

function isSensitive(text) {
  return SENSITIVE.test(String(text || ''));
}

function decodeEntities(s) {
  return stripTags(s);
}

async function fetchText(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'LeonidaCalc-OfficialWatcher/1.0 (+https://leonidacalc.com)', Accept: '*/*' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchJson(url) {
  return JSON.parse(await fetchText(url));
}

function parseRss(xml) {
  const items = [];
  const blockRe = /<item\b[^>]*>([\s\S]*?)<\/item>/gi;
  for (const m of xml.matchAll(blockRe)) {
    const b = m[1];
    const pick = (tag) => {
      const r = b.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
      return r ? decodeEntities(r[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')) : '';
    };
    items.push({ title: pick('title'), url: pick('link'), date: pick('pubDate'), summary: pick('description').slice(0, 1200) });
  }
  return items;
}

/** Deterministic SSR metadata extraction from Rockstar official pages. */
function parseRockstarPage(html, fallbackUrl) {
  const pick = (re) => {
    const m = html.match(re);
    return m ? decodeEntities(m[1]) : '';
  };
  const canonical = pick(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i) || fallbackUrl;
  const title = pick(/<title>([\s\S]*?)<\/title>/i) || pick(/<meta[^>]+property="og:title"[^>]+content="([^"]+)"/i);
  const summary = pick(/<meta[^>]+name="description"[^>]+content="([^"]+)"/i)
    || pick(/<meta[^>]+property="og:description"[^>]+content="([^"]+)"/i);
  return { title, url: canonical, date: '', summary: summary.slice(0, 1200) };
}

function extractNewswireLinks(html) {
  const re = /https?:\/\/(?:www\.)?rockstargames\.com\/newswire\/article\/[a-z0-9-]+(?:\/[a-z0-9-]+)?/gi;
  return [...new Set((html.match(re) || []).map((u) => u.replace(/\/$/, '')))];
}

function parseSteamNews(json) {
  const items = [];
  const list = json?.appnews?.newsitems;
  if (!Array.isArray(list)) return items;
  for (const n of list.slice(0, 10)) {
    items.push({
      title: String(n.title || ''),
      url: String(n.url || ''),
      date: n.date ? new Date(Number(n.date) * 1000).toISOString().slice(0, 10) : '',
      summary: String(n.contents || '').slice(0, 1200),
    });
  }
  return items;
}

function extractFacts(text) {
  const facts = [];
  for (const p of FACT_PATTERNS) {
    for (const m of String(text || '').matchAll(p.re)) {
      facts.push({ key: p.key, value: m[1] });
      if (facts.length >= 24) return facts;
    }
  }
  return facts;
}

function normalizeBulletin(raw, source) {
  const title = stripTags(raw.title).slice(0, 300);
  const url = String(raw.url || '').trim();
  const summary = stripTags(raw.summary).slice(0, 1200);
  const date = String(raw.date || '').slice(0, 40);
  if (!title || !isAllowedUrl(url)) return null;
  if (isSensitive(title) || isSensitive(summary) || isSensitive(url)) return 'SENSITIVE';
  if (!GTA6_CONTEXT.test(`${title} ${summary}`)) return 'OFF-TOPIC';
  return {
    title,
    url,
    date,
    summary,
    source,
    facts: extractFacts(`${title} ${summary}`),
  };
}

async function main() {
  const started = new Date().toISOString();
  const sources = [];
  const rawBulletins = [];
  let rejected = 0;
  let sensitiveRejected = 0;
  let offTopicRejected = 0;

  const articleUrls = new Set();
  for (const url of ROCKSTAR_ENTRY_PAGES) {
    try {
      const body = await fetchText(url);
      const parsed = parseRss(body);
      if (parsed.length > 0) {
        sources.push({ url, status: 'ok (rss)', count: parsed.length });
        for (const item of parsed) rawBulletins.push({ ...item, source: 'rockstar-newswire' });
      } else {
        const meta = parseRockstarPage(body, url);
        sources.push({ url, status: 'ok (ssr)', count: 1 });
        rawBulletins.push({ ...meta, source: 'rockstar-official-page' });
        for (const link of extractNewswireLinks(body)) articleUrls.add(link);
      }
    } catch (err) {
      sources.push({ url, status: `unavailable: ${err.message}`, count: 0 });
    }
  }

  // Rockstar Newswire public articles linked from the first-party GTA VI pages.
  let articleOk = 0;
  for (const url of [...articleUrls].slice(0, 20)) {
    try {
      const body = await fetchText(url);
      const meta = parseRockstarPage(body, url);
      if (meta.title) {
        rawBulletins.push({ ...meta, source: 'rockstar-newswire' });
        articleOk++;
      }
    } catch (err) {
      // Individual article failures are non-fatal; keep monitoring other official endpoints.
    }
  }
  sources.push({ url: 'https://www.rockstargames.com/newswire/article/*', status: 'ok', count: articleOk });

  if (STEAM_APP_ID && /^\d+$/.test(STEAM_APP_ID)) {
    const endpoints = [
      { url: `https://store.steampowered.com/api/appnews?appid=${STEAM_APP_ID}&count=10&maxlength=500`, kind: 'steam-appnews' },
      { url: `https://store.steampowered.com/api/appdetails?appids=${STEAM_APP_ID}&l=english`, kind: 'steam-appdetails' },
    ];
    for (const ep of endpoints) {
      try {
        const json = await fetchJson(ep.url);
        if (ep.kind === 'steam-appnews') {
          const parsed = parseSteamNews(json);
          sources.push({ url: ep.url, status: 'ok', count: parsed.length });
          for (const item of parsed) rawBulletins.push({ ...item, source: ep.kind });
        } else {
          const detail = json?.[STEAM_APP_ID]?.data;
          if (detail) {
            const blob = `${detail.name || ''} ${detail.release_date?.date || ''} ${detail.short_description || ''}`;
            sources.push({ url: ep.url, status: 'ok', count: 1 });
            rawBulletins.push({
              title: String(detail.name || `Steam App ${STEAM_APP_ID}`),
              url: `https://store.steampowered.com/app/${STEAM_APP_ID}/`,
              date: String(detail.release_date?.date || ''),
              summary: String(detail.short_description || '').slice(0, 1200),
              source: ep.kind,
              facts: extractFacts(blob),
            });
          } else {
            sources.push({ url: ep.url, status: 'ok', count: 0 });
          }
        }
      } catch (err) {
        sources.push({ url: ep.url, status: `unavailable: ${err.message}`, count: 0 });
      }
    }
  } else {
    sources.push({ url: 'STEAM_APP_ID', status: 'not configured (skipped)', count: 0 });
  }

  const seen = new Set();
  const bulletins = [];
  for (const raw of rawBulletins) {
    const norm = normalizeBulletin(raw, raw.source);
    if (norm === 'SENSITIVE') { rejected++; sensitiveRejected++; continue; }
    if (norm === 'OFF-TOPIC') { rejected++; offTopicRejected++; continue; }
    if (!norm) { rejected++; continue; }
    if (seen.has(norm.url)) continue;
    seen.add(norm.url);
    bulletins.push(norm);
  }

  const cache = {
    fetched_at: started,
    sensitive_word_breaker: ['leak', 'leaked', 'datamine', 'datamined', 'unreleased', 'crack', 'pirate'],
    rejected,
    sensitiveRejected,
    offTopicRejected,
    sources,
    bulletins: bulletins.slice(0, 60),
  };

  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2) + '\n', 'utf8');
  console.log(`[official-watcher] fetched ${bulletins.length} approved bulletins; rejected=${rejected} sensitive=${sensitiveRejected} off_topic=${offTopicRejected}`);
  for (const s of sources) console.log(`  - ${s.url}: ${s.status} (${s.count})`);
  console.log(`[official-watcher] cache -> ${path.relative(ROOT, CACHE_FILE)}`);
}

main().catch((err) => {
  console.error('[official-watcher] fatal:', err);
  process.exit(1);
});

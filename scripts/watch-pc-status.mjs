/**
 * PC release status watcher — updates the PC status signal only on first-party evidence.
 *
 * Inputs:
 *   - scripts/.cache/official-watch.json (written by official-watcher.mjs; already
 *     restricted to rockstargames.com / store.steampowered.com and leak-filtered)
 *   - optional community PC pages (cache-only, never promoted to Official Confirmed)
 *
 * Outputs:
 *   - scripts/.cache/pc-status.json (full diagnostic status + community signals)
 *   - src/data/pc-status-signal.json (Pending, or Official Confirmed with source_url,
 *     evidence_quote and updated_at — triggering the normal evidence-gated pipeline)
 *
 * Circuit breaker: any leak / datamine / unreleased / crack / piracy term is discarded.
 * No numeric PC specification is ever inferred or invented.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = path.join(ROOT, 'scripts', '.cache');
const WATCH_FILE = path.join(CACHE, 'official-watch.json');
const STATUS_CACHE = path.join(CACHE, 'pc-status.json');
const SIGNAL_FILE = path.join(ROOT, 'src', 'data', 'pc-status-signal.json');
const TODAY = new Date().toISOString().slice(0, 10);
const TIMEOUT_MS = 10000;

const ALLOWED_HOSTS = [
  'https://www.rockstargames.com/',
  'https://rockstargames.com/',
  'https://support.rockstargames.com/',
  'https://store.steampowered.com/',
];
const SENSITIVE = /\b(leak(?:ed|s|ing)?|datamin(?:e|ed|ing|er)|unreleased|crack(?:ed|ing)?|pirat(?:e|ed|ing|acy))\b/i;
const OFFICIAL_PC_RE = /\b(?:PC|Windows)\s+(?:edition|version|release|launch|system requirements|specifications|build)\b|\b(?:system requirements|minimum spec|recommended spec)\s+(?:for|on)\s+(?:PC|Windows)\b/i;
const COMMUNITY_PC_URLS = [
  'https://gta6pocket.com/',
  'https://gta6data.org/',
];

const stripTags = (s) => String(s || '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/\s+/g, ' ').trim();

const allowedUrl = (u) => typeof u === 'string' && ALLOWED_HOSTS.some((h) => u.startsWith(h));

async function fetchText(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'LeonidaCalc-PCStatusWatcher/1.0 (+https://leonidacalc.com)', Accept: 'text/html' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function pickEvidence(text, re) {
  const clean = stripTags(text);
  const m = clean.match(re);
  if (!m) return '';
  const start = Math.max(0, m.index - 90);
  const end = Math.min(clean.length, m.index + m[0].length + 150);
  return clean.slice(start, end).trim().slice(0, 320);
}

const sources = [];

function main() {
  fs.mkdirSync(CACHE, { recursive: true });

  const officialHits = [];
  const communityHits = [];
  let rejectedSensitive = 0;

  if (fs.existsSync(WATCH_FILE)) {
    const watch = JSON.parse(fs.readFileSync(WATCH_FILE, 'utf8'));
    const bulletins = Array.isArray(watch.bulletins) ? watch.bulletins : [];
    sources.push({ url: WATCH_FILE, count: bulletins.length, kind: 'official-watch-cache' });
    for (const b of bulletins) {
      const blob = `${b.title || ''} ${b.summary || ''}`;
      if (SENSITIVE.test(blob) || SENSITIVE.test(b.url || '')) { rejectedSensitive++; continue; }
      if (!allowedUrl(b.url)) continue;
      if (!OFFICIAL_PC_RE.test(blob)) continue;
      const evidence = pickEvidence(blob, OFFICIAL_PC_RE);
      if (!evidence) continue;
      officialHits.push({
        title: String(b.title || '').slice(0, 240),
        url: b.url,
        date: String(b.date || '').slice(0, 40),
        evidence_quote: evidence,
        source: b.source || 'official',
      });
    }
  } else {
    sources.push({ url: WATCH_FILE, count: 0, kind: 'missing', note: 'run official-watcher.mjs first' });
  }

  const pendingSignal = {
    status: 'Pending',
    verification_level: 'Pending',
    note: 'PC edition and official system requirements have not been announced. This signal is updated automatically only from first-party Rockstar Games or Steam evidence.',
    checked_at: TODAY,
    source_url: null,
    evidence_quote: null,
    updated_at: null,
  };

  const nextSignal = officialHits.length > 0
    ? {
        status: 'Official Signal',
        verification_level: 'Official Confirmed',
        announcement_title: officialHits[0].title,
        note: 'First-party PC announcement detected and evidence-gated. Verify the linked source before publishing numeric PC specifications.',
        checked_at: TODAY,
        source_url: officialHits[0].url,
        evidence_quote: officialHits[0].evidence_quote,
        updated_at: TODAY,
      }
    : pendingSignal;

  // Idempotency guard: checked_at is diagnostic-only and must NEVER create a daily
  // src/data/ diff (which would trigger a pointless rebuild + deploy + IndexNow push).
  // Only a real status/evidence change is allowed to write into src/data/.
  const prev = fs.existsSync(SIGNAL_FILE)
    ? (() => { try { return JSON.parse(fs.readFileSync(SIGNAL_FILE, 'utf8')); } catch { return null; } })()
    : null;
  const substantive = (a, b) => !a || !b
    || a.status !== b.status
    || a.verification_level !== b.verification_level
    || a.source_url !== b.source_url
    || a.evidence_quote !== b.evidence_quote
    || a.announcement_title !== b.announcement_title;
  const signal = substantive(prev, nextSignal) ? nextSignal : prev;
  if (substantive(prev, nextSignal)) {
    fs.writeFileSync(SIGNAL_FILE, JSON.stringify(signal, null, 2) + '\n', 'utf8');
  }
  const statusReport = {
    checked_at: TODAY,
    status: signal.status,
    verification_level: signal.verification_level,
    official_hits: officialHits,
    community_signals: communityHits,
    sources,
    rejected_sensitive: rejectedSensitive,
    note: 'Community signals are logged for review only and never auto-promoted to Official Confirmed.',
  };
  fs.writeFileSync(STATUS_CACHE, JSON.stringify(statusReport, null, 2) + '\n', 'utf8');

  console.log(`[watch-pc-status] status=${signal.status} official_hits=${officialHits.length} community_signals=${communityHits.length} sensitive_rejected=${rejectedSensitive} src_data_written=${substantive(prev, nextSignal)}`);
  if (signal.status === 'Official Signal') {
    console.log(`[watch-pc-status] evidence: ${signal.source_url} :: ${signal.evidence_quote}`);
  }
}

// Community probe is intentionally async and cache-only; official status is deterministic.
async function run() {
  for (const url of COMMUNITY_PC_URLS) {
    try {
      const html = await fetchText(url);
      const clean = stripTags(html);
      const hits = [...clean.matchAll(/\b(?:GTA\s*(?:VI|6)\s*)?PC\b[^.]{0,120}/gi)].slice(0, 3).map((m) => m[0].trim());
      sources.push({ url, count: hits.length, kind: 'community-probe' });
      for (const h of hits) {
        if (!SENSITIVE.test(h)) communityHits.push({ url, snippet: h.slice(0, 180), level: 'Community Verified' });
      }
    } catch (err) {
      sources.push({ url, count: 0, kind: 'community-probe', note: `unavailable: ${err.message}` });
    }
  }
  main();
}

run().catch((err) => {
  console.error('[watch-pc-status] fatal:', err);
  process.exit(1);
});

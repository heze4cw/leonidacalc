/**
 * IndexNow submission for every production deployment that passed verification.
 *
 * - Official data sync (sync-result.changed=true): submit the verified changed URLs.
 * - Full-site template/schema deploy (force_publish or code change): submit all
 *   sitemap URLs, because every page's markup/description/schema was rebuilt.
 * - Tries api.indexnow.org first, falls back to www.bing.com (api endpoint can 403).
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SITE = 'https://leonidacalc.com';
const KEY = process.env.INDEXNOW_KEY || 'leonidacalc-indexnow-2026';
const sitemap = fs.readFileSync(path.join(ROOT, 'dist/sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const allowed = new Set(sitemapUrls);

const syncPath = path.join(ROOT, 'scripts/.cache/sync-result.json');
let sync = {};
try { sync = JSON.parse(fs.readFileSync(syncPath, 'utf8')); } catch { /* no official sync in this run */ }

let urls = [];
if (sync.changed) {
  urls = [...new Set([...(sync.changedUrls || []), ...(sync.todayUrls || [])])].filter((u) => allowed.has(u));
}
if (!urls.length) {
  urls = sitemapUrls;
  console.log(`Full-site deploy: submitting all ${urls.length} sitemap URLs to IndexNow`);
} else {
  console.log(`Official data sync: submitting ${urls.length} verified changed URLs to IndexNow`);
}

const body = JSON.stringify({
  host: 'leonidacalc.com',
  key: KEY,
  keyLocation: `${SITE}/${KEY}.txt`,
  urlList: urls.slice(0, 10000),
});

let ok = false;
for (const ep of ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow']) {
  try {
    const res = await fetch(ep, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body,
    });
    const txt = await res.text();
    console.log('IndexNow', ep, res.status, txt.slice(0, 160));
    if (res.ok) { ok = true; break; }
  } catch (e) {
    console.log('IndexNow endpoint error', ep, e.message);
  }
}
if (!ok) {
  console.error('All IndexNow endpoints failed');
  process.exit(1);
}

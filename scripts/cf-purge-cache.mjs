/**
 * Purge the Cloudflare edge cache after a Pages Direct Upload deployment.
 * Static HTML on Cloudflare Pages may stay cached at the edge after a new deployment,
 * causing post-deploy verification (and search crawlers) to see stale markup.
 *
 * Credentials: CLOUDFLARE_API_TOKEN (Bearer) or CLOUDFLARE_EMAIL + CLOUDFLARE_API_KEY.
 */
const ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID || '';
const EMAIL = process.env.CLOUDFLARE_EMAIL || '';
const KEY = process.env.CLOUDFLARE_API_KEY || '';
const TOKEN = process.env.CLOUDFLARE_API_TOKEN || '';
const ZONE = process.env.CLOUDFLARE_ZONE || 'leonidacalc.com';
const API = 'https://api.cloudflare.com/client/v4';

if (!ACCOUNT || (!TOKEN && !(EMAIL && KEY))) {
  console.error('Missing Cloudflare credentials for cache purge.');
  process.exit(1);
}
const headers = TOKEN
  ? { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }
  : { 'X-Auth-Email': EMAIL, 'X-Auth-Key': KEY, 'Content-Type': 'application/json' };

const req = async (path, options = {}) => {
  const res = await fetch(`${API}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(`Cloudflare ${path} failed (${res.status}): ${JSON.stringify(data.errors || [])}`);
  }
  return data.result;
};

const zones = await req(`/zones?name=${encodeURIComponent(ZONE)}&account.id=${encodeURIComponent(ACCOUNT)}&status=active`);
if (!zones.length) throw new Error(`No active Cloudflare zone found for ${ZONE}`);
await req(`/zones/${zones[0].id}/purge_cache`, {
  method: 'POST',
  body: JSON.stringify({ purge_everything: true }),
});
console.log(`CLOUDFLARE CACHE PURGE: OK (zone ${ZONE})`);

// Warm up high-traffic and AI-crawler entry points so cold origin fetches do not
// produce >2s TTFB on the first crawl after a purge.
const WARM = [
  'https://leonidacalc.com/',
  'https://leonidacalc.com/sitemap.xml',
  'https://leonidacalc.com/robots.txt',
  'https://leonidacalc.com/llms.txt',
  'https://leonidacalc.com/llms-full.txt',
  'https://leonidacalc.com/tools/tuning-cost-calculator/',
  'https://leonidacalc.com/pt-br/tools/cheat-pad/cheat-14/',
  ...['de', 'fr', 'es', 'it', 'pt-br', 'ja', 'ko'].map((l) => `https://leonidacalc.com/${l}/`),
];
const results = await Promise.all(WARM.map(async (u) => {
  const t0 = Date.now();
  try {
    const r = await fetch(u, { method: 'GET' });
    await r.arrayBuffer();
    return { u, ms: Date.now() - t0, status: r.status };
  } catch { return { u, ms: Date.now() - t0, status: 0 }; }
}));
const bad = results.filter((r) => r.status !== 200);
console.log(`CACHE WARM-UP: ${results.length - bad.length}/${results.length} HTTP 200, max=${Math.max(...results.map((r) => r.ms))}ms`);
if (bad.length) console.log('Warm-up non-200:', bad.map((r) => `${r.status} ${r.u}`).join(', '));

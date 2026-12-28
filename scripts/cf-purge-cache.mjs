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

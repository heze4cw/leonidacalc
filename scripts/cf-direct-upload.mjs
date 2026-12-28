/**
 * Cloudflare Pages Direct Upload (two-phase, zero dependencies).
 *
 * Phase 1: upload every asset hash via POST /pages/assets/upload in small batches
 *          using the short-lived JWT from /upload-token.
 * Phase 2: create deployment with the manifest (plain string field) plus
 *          _redirects / _headers as named file parts.
 *
 * Credentials are read ONLY from environment variables and never written to disk:
 *   CLOUDFLARE_API_TOKEN                  (preferred: fine-grained Bearer token)
 *   CLOUDFLARE_EMAIL / CF_EMAIL + CLOUDFLARE_API_KEY / CF_KEY (legacy Global API Key)
 *   CLOUDFLARE_ACCOUNT_ID / CF_ACCOUNT
 * Optional:
 *   CF_PAGES_PROJECT (default: leonidacalc)
 *   CF_DIST_DIR      (default: dist)
 *   CF_BRANCH        (default: main)
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { createBLAKE3 } = require('hash-wasm');

const TOKEN = process.env.CLOUDFLARE_API_TOKEN || '';
const EMAIL = process.env.CLOUDFLARE_EMAIL || process.env.CF_EMAIL || '';
const KEY = process.env.CLOUDFLARE_API_KEY || process.env.CF_KEY || '';
const ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID || process.env.CF_ACCOUNT || '';
const PROJECT = process.env.CF_PAGES_PROJECT || 'leonidacalc';
const DIST = path.resolve(process.env.CF_DIST_DIR || 'dist');
const BRANCH = process.env.CF_BRANCH || 'main';
const API = 'https://api.cloudflare.com/client/v4';

const hasBearer = Boolean(TOKEN);
const hasGlobalKey = Boolean(KEY && EMAIL);
if (!ACCOUNT || !(hasBearer || hasGlobalKey) || !fs.existsSync(DIST)) {
  console.error('Missing credentials/account or dist directory.');
  process.exit(1);
}
const headers = hasBearer
  ? { Authorization: `Bearer ${TOKEN}` }
  : { 'X-Auth-Email': EMAIL, 'X-Auth-Key': KEY };

function listFiles(dir, base = dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) listFiles(abs, base, out);
    else out.push(path.relative(base, abs).split(path.sep).join('/'));
  }
  return out;
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff',
};

async function main() {
  let files = listFiles(DIST);
  if (process.env.CF_EXCLUDE_REDIRECTS === '1') files = files.filter((f) => f !== '_redirects');
  const hasher = await createBLAKE3();
  const manifest = {};
  const assetByHash = new Map();
  for (const rel of files) {
    const buf = fs.readFileSync(path.join(DIST, rel));
    const ext = path.extname(rel).replace(/^\./, '');
    hasher.init();
    hasher.update(Buffer.from(buf.toString('base64') + ext));
    const assetId = hasher.digest('hex').slice(0, 32);
    manifest[`/${rel}`] = assetId;
    if (!assetByHash.has(assetId)) {
      assetByHash.set(assetId, {
        key: assetId,
        base64: true,
        value: buf.toString('base64'),
        metadata: { contentType: MIME[path.extname(rel).toLowerCase()] || 'application/octet-stream' },
      });
    }
  }
  const allAssets = [...assetByHash.values()];
  console.log(`Manifest: ${files.length} paths, ${allAssets.length} unique assets (${(files.reduce((n, r) => n + fs.statSync(path.join(DIST, r)).size, 0) / 1048576).toFixed(1)} MB)`);

  // Phase 1: upload asset hashes in small batches using short-lived JWT
  const tokenRes = await fetch(`${API}/accounts/${ACCOUNT}/pages/projects/${PROJECT}/upload-token`, { headers });
  const tokenJson = await tokenRes.json();
  if (!tokenRes.ok || !tokenJson.success) throw new Error(`upload-token failed: ${JSON.stringify(tokenJson.errors || tokenJson)}`);
  const jwt = tokenJson.result.jwt;
  const authJwt = { Authorization: `Bearer ${jwt}` };

  const BATCH = 20;
  let uploaded = 0;
  for (let i = 0; i < allAssets.length; i += BATCH) {
    const chunk = allAssets.slice(i, i + BATCH);
    const res = await fetch(`${API}/pages/assets/upload`, {
      method: 'POST',
      headers: { ...authJwt, 'Content-Type': 'application/json' },
      body: JSON.stringify(chunk),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.success === false) throw new Error(`asset upload failed at batch ${i}: ${JSON.stringify(json.errors || json)}`);
    const bad = json.result?.unsuccessful_keys || [];
    if (bad.length) throw new Error(`asset upload rejected keys: ${bad.join(', ')}`);
    uploaded += json.result?.successful_key_count || chunk.length;
  }
  console.log(`Assets uploaded: ${uploaded}/${allAssets.length}`);

  // Phase 2: create deployment with manifest string + config file parts
  const form = new FormData();
  form.append('manifest', JSON.stringify(manifest));
  form.append('branch', BRANCH);
  for (const cfg of ['_redirects', '_headers', '_routes.json']) {
    const p = path.join(DIST, cfg);
    if (fs.existsSync(p)) form.append(cfg, new Blob([fs.readFileSync(p)]), cfg);
  }
  const res = await fetch(`${API}/accounts/${ACCOUNT}/pages/projects/${PROJECT}/deployments`, {
    method: 'POST',
    headers,
    body: form,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    console.error('UPLOAD FAILED:', res.status, JSON.stringify(json.errors || json));
    process.exit(1);
  }
  const d = json.result || {};
  console.log('DEPLOY ID:', d.id);
  console.log('URL:', d.url);
  console.log('ENVIRONMENT:', d.environment || 'production');
}

main().catch((err) => {
  console.error('UPLOAD ERROR:', err.message);
  process.exit(1);
});

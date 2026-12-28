/**
 * Cloudflare Pages Direct Upload (zero dependencies, native fetch/FormData).
 *
 * Credentials are read ONLY from environment variables and never written to disk:
 *   CLOUDFLARE_EMAIL / CF_EMAIL
 *   CLOUDFLARE_API_KEY / CF_KEY       (Global API Key or scoped API Token via Bearer alternative)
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
let createBLAKE3;
try {
  ({ createBLAKE3 } = require('hash-wasm')); // npm i --no-save hash-wasm
} catch {
  console.error('Missing hash-wasm. Install with: npm i --no-save hash-wasm');
  process.exit(1);
}

const EMAIL = process.env.CLOUDFLARE_EMAIL || process.env.CF_EMAIL || '';
const KEY = process.env.CLOUDFLARE_API_KEY || process.env.CF_KEY || '';
const ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID || process.env.CF_ACCOUNT || '';
const PROJECT = process.env.CF_PAGES_PROJECT || 'leonidacalc';
const DIST = path.resolve(process.env.CF_DIST_DIR || 'dist');
const BRANCH = process.env.CF_BRANCH || 'main';
const API = 'https://api.cloudflare.com/client/v4';

if (!KEY || !ACCOUNT || !fs.existsSync(DIST)) {
  console.error('Missing credentials/account or dist directory.');
  process.exit(1);
}

const headers = EMAIL
  ? { 'X-Auth-Email': EMAIL, 'X-Auth-Key': KEY }
  : { Authorization: `Bearer ${KEY}` };

function listFiles(dir, base = dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) listFiles(abs, base, out);
    else out.push(path.relative(base, abs).split(path.sep).join('/'));
  }
  return out;
}

async function main() {
  let files = listFiles(DIST);
  if (process.env.CF_EXCLUDE_REDIRECTS === '1') files = files.filter((f) => f !== '_redirects');
  const manifest = {};
  const form = new FormData();
  const hasher = await createBLAKE3();
  const uploaded = new Set();
  for (const rel of files) {
    const buf = fs.readFileSync(path.join(DIST, rel));
    const ext = path.extname(rel).replace(/^\./, '');
    hasher.init();
    hasher.update(Buffer.from(buf.toString('base64') + ext));
    const assetId = hasher.digest('hex').slice(0, 32);
    manifest[`/${rel}`] = assetId;
    if (!uploaded.has(assetId)) {
      uploaded.add(assetId);
      form.append(assetId, new Blob([buf]), assetId);
    }
  }
  form.append('manifest', JSON.stringify(manifest));
  form.append('branch', BRANCH);

  console.log(`Uploading ${files.length} files (${(files.reduce((n, r) => n + fs.statSync(path.join(DIST, r)).size, 0) / 1048576).toFixed(1)} MB) to ${PROJECT}...`);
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
  console.log('STATUS:', d.status);
}

main().catch((err) => {
  console.error('UPLOAD ERROR:', err.message);
  process.exit(1);
});

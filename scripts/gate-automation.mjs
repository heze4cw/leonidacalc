/**
 * Automation guardrail gate — encodes every production incident into a build-time
 * assertion so the GitHub Actions auto-update pipeline can never reintroduce it.
 *
 * Historical incidents encoded here:
 *  1. wrangler single-form Pages upload -> missing asset hashes -> site-wide 500.
 *     Must use scripts/cf-direct-upload.mjs (two-phase BLAKE3 asset upload).
 *  2. Missing Cloudflare secrets silently skipped deploy -> workflow "success"
 *     while production stayed stale. Must fail loudly.
 *  3. Daily checked_at writes to src/data/pc-status-signal.json -> fake diff ->
 *     pointless builds/deploys/IndexNow pushes. Watchers must be idempotent.
 *  4. Off-topic Rockstar/Steam articles -> other games' FPS/GB/date extracted as
 *     Official Confirmed GTA VI facts. Must pass GTA6_CONTEXT + SENSITIVE gates.
 *  5. stage1 sitemap (288 URLs) vs 768 generated pages -> Google saw 480 missing.
 *     Must be full sitemap, 1:1 with every HTML page.
 *  6. ja/ko noindex staging left behind after localization was completed.
 *  7. Adsterra / bauval.org injected dating/casino ads -> must stay at zero.
 *  8. "Andrew Node’s Thrax" scraped author concatenation -> dirty vehicle names.
 *  9. Stale same-day changelog entries re-submitted to IndexNow when nothing changed.
 * 10. Deploy succeeded but broken content shipped -> post-deploy health-check must
 *     gate commit/push and IndexNow.
 *
 * Run: node scripts/gate-automation.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const errors = [];
const fail = (code, msg) => errors.push(`${code}: ${msg}`);
const ok = (code, cond, msg) => { if (!cond) fail(code, msg); };

const wf = read('.github/workflows/watch-official.yml');
const pkg = JSON.parse(read('package.json'));
const i18n = read('src/i18n/index.ts');
const watcher = read('scripts/official-watcher.mjs');
const pcWatcher = read('scripts/watch-pc-status.mjs');
const syncer = read('scripts/validate-and-sync.mjs');
const health = read('scripts/health-check.mjs');

// 1. Two-phase Direct Upload only; never wrangler single-form deploy.
ok('AUTO-01', !/wrangler\s+pages\s+deploy/i.test(wf), 'workflow reintroduced wrangler pages deploy (500 incident)');
ok('AUTO-01', wf.includes('node scripts/cf-direct-upload.mjs'), 'workflow must deploy via two-phase cf-direct-upload.mjs');

// 2. Missing deploy credentials must fail loudly, never silently skip.
ok('AUTO-02', !/Cloudflare secrets not configured[\s\S]{0,120}exit 0/.test(wf), 'workflow silently skips deploy when secrets are missing');
ok('AUTO-02', /CLOUDFLARE_ACCOUNT_ID/.test(wf) && /CLOUDFLARE_API_KEY|CLOUDFLARE_API_TOKEN/.test(wf), 'workflow must pass Cloudflare credentials');

// 3. All hard gates must run in the automation pipeline.
for (const gate of [
  'npm run build', 'scripts/verify-tool-examples.mjs', 'scripts/check-seo.mjs',
  'scripts/validate-data.mjs', 'scripts/verify-final.mjs', 'scripts/gate-automation.mjs',
  'scripts/health-check.mjs',
]) {
  ok('AUTO-03', wf.includes(gate), `workflow missing required gate: ${gate}`);
}
ok('AUTO-03', /"build":\s*"[^"]*validate-data\.mjs/.test(JSON.stringify(pkg)), 'npm run build must enforce validate-data.mjs');
ok('AUTO-03', /"build":\s*"[^"]*augment-machine-readability\.mjs/.test(JSON.stringify(pkg)), 'npm run build must enforce machine-readability augmentation');
ok('AUTO-03', /DUPLICATE BRAND IN TITLE/.test(read('scripts/validate-data.mjs')) && /DANGLING TITLE/.test(read('scripts/validate-data.mjs')), 'build gate must block duplicate-brand and truncated titles');
ok('AUTO-03', wf.includes('TITLE_OK=1') && wf.includes('SCHEMA_READY=1'), 'post-deploy title check must retry with propagation loop');

// 4. Deployment order: gates -> build -> deploy -> online health check -> commit/push -> IndexNow.
const idx = (needle) => wf.indexOf(needle);
ok('AUTO-04', idx('npm run build') < idx('node scripts/cf-direct-upload.mjs'), 'build must precede deploy');
ok('AUTO-04', idx('node scripts/cf-direct-upload.mjs') < idx('node scripts/cf-purge-cache.mjs'), 'cache purge must follow deploy');
ok('AUTO-04', idx('node scripts/cf-purge-cache.mjs') < idx('node scripts/health-check.mjs'), 'cache purge must precede online health-check');
ok('AUTO-04', idx('node scripts/health-check.mjs') < idx('git push origin HEAD:main'), 'online verification must gate git push');
ok('AUTO-04', idx('git push origin HEAD:main') < idx('node scripts/indexnow-push.mjs'), 'IndexNow must follow successful deploy + verification');
ok('AUTO-04', wf.includes('node scripts/cf-purge-cache.mjs') && wf.includes('node scripts/indexnow-push.mjs'), 'post-deploy purge and IndexNow must be wired');

// 5. Watcher idempotency & evidence gates.
ok('AUTO-05', pcWatcher.includes('src_data_written') && pcWatcher.includes('substantive('), 'PC status watcher must be idempotent (checked_at must not create daily diffs)');
ok('AUTO-06', watcher.includes('GTA6_CONTEXT') && watcher.includes('SENSITIVE'), 'official-watcher must enforce GTA VI topic + sensitive-word gates');
ok('AUTO-06', syncer.includes('GTA6_CONTEXT') && syncer.includes('DIRTY_NAME'), 'validate-and-sync must enforce GTA VI topic + dirty-name gates');
ok('AUTO-06', syncer.includes('applied.length > 0') && syncer.includes('todayUrls = applied.length > 0'), 'sync-result must not emit stale same-day IndexNow URLs when nothing changed');

// 6. Full sitemap, all 8 locales indexable.
ok('AUTO-07', /SITEMAP_STAGE\s*=\s*'full'/.test(i18n), 'SITEMAP_STAGE must stay full (288-URL incident)');
ok('AUTO-07', !/noindex,\s*follow/.test(read('src/layouts/BaseLayout.astro')), 'BaseLayout must not reintroduce ja/ko noindex');
const indexHtml = [];
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name === 'index.html') indexHtml.push(p);
  }
};
if (fs.existsSync(DIST)) {
  walk(DIST);
  const sm = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  ok('AUTO-07', locs.length === indexHtml.length, `sitemap ${locs.length} != HTML ${indexHtml.length}`);
  for (const l of ['en', 'de', 'fr', 'es', 'it', 'pt-br', 'ja', 'ko']) {
    ok('AUTO-07', locs.some((u) => u.startsWith(`https://leonidacalc.com/${l === 'en' ? '' : l + '/'}`)), `sitemap missing locale ${l}`);
  }
}

// 7. No ad-network / dirty-data regression anywhere in shipped output or workflow.
const AD = /adsterra|atOptions|bauval\.org/i;
const DIRTY = /Andrew Node/i;
const wfActive = wf.split('\n')
  .filter((l) => !l.trim().startsWith('#') && !/grep\s+-iE/.test(l))
  .join('\n');
ok('AUTO-08', !AD.test(wfActive) && !DIRTY.test(wfActive), 'workflow contains forbidden ad/dirty-data tokens');
if (fs.existsSync(DIST)) {
  const allFiles = [];
  const walkAll = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walkAll(p);
      else allFiles.push(p);
    }
  };
  walkAll(DIST);
  const dirty = allFiles.filter((f) => {
    const body = fs.readFileSync(f, 'utf8');
    const rel = path.relative(DIST, f).replace(/\\/g, '/');
    // Methodology changelog legitimately records old_value -> new_value for provenance audits.
    return AD.test(body) || (DIRTY.test(body) && !/^(?:[a-z-]+\/)?methodology\/index\.html$/.test(rel));
  });
  ok('AUTO-08', dirty.length === 0, `forbidden ad/dirty-data tokens in dist: ${dirty.slice(0, 3).map((f) => path.relative(DIST, f)).join(', ')}`);
}
const community = JSON.parse(read('src/data/community.json'));
ok('AUTO-08', !community.vehicles.some((v) => /Andrew Node/i.test(v.name || '')), 'dirty vehicle name regressed in community.json');

// 8. Health check covers all critical production assertions.
for (const marker of ['expectedPages', 'expectedSitemap', 'cleanAds', '301', '核心路由']) {
  ok('AUTO-09', health.includes(marker), `health-check.mjs missing coverage: ${marker}`);
}

// 9. Every runtime dependency of the two-phase deployer must be declared in
//    package.json AND package-lock.json (hash-wasm was previously installed only
//    locally, so `npm ci` in CI would crash on deploy).
const lock = JSON.parse(read('package-lock.json'));
const declared = new Set([...Object.keys(pkg.dependencies || {}), ...Object.keys(pkg.devDependencies || {})]);
for (const mod of ['hash-wasm']) {
  ok('AUTO-10', declared.has(mod), `deployer dependency ${mod} missing from package.json (npm ci would fail)`);
  ok('AUTO-10', !!lock.packages?.[`node_modules/${mod}`], `deployer dependency ${mod} missing from package-lock.json`);
}

if (errors.length) {
  console.error(`GATE-AUTOMATION: FAILED (${errors.length} errors)`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log('GATE-AUTOMATION: PASS (10 anti-regression groups, all historical incidents blocked)');

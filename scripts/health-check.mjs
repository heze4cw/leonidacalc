/**
 * Comprehensive site health check for leonidacalc.com (static + live).
 * Run: node scripts/health-check.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://leonidacalc.com';
const GA_ID = 'G-TTT5WZ517X';
const AD_SRC = 'https://bauval.org/21/3eb508e83b0862e19c2550d1e88c6282';
const AD_ID = 'container-3eb508e83b0862e19c2550d1e88c6282';
const ALLOWED_EXTERNAL_SCRIPTS = [
  'https://www.googletagmanager.com/gtag/js?id=',
  'https://www.google-analytics.com/',
  'https://pagead2.googlesyndication.com/',
  'https://googleads.g.doubleclick.net/',
  'https://static.cloudflareinsights.com/',
];

const sections = [];
const problems = [];

function add(section, rows) { sections.push({ section, rows }); }
function note(label, value, ok = true, detail = '') {
  if (!ok) problems.push(`${label}: ${detail || value}`);
  return { label, value, ok, detail };
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('index.html'));
const htmlSet = new Set(htmlFiles.map((f) => '/' + path.relative(DIST, f).replace(/\\/g, '/')));
const staticSet = new Set(files.map((f) => '/' + path.relative(DIST, f).replace(/\\/g, '/')));

// 1. Static build integrity
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'route-manifest.json'), 'utf8'));
const expectedPages = (manifest.coreRoutes.length + manifest.hubRoutes.length + manifest.detailRoutes.length) * 8;
const expectedPerLocale = expectedPages / 8;
const expectedSitemap = expectedPages;
{
  const rows = [];
  rows.push(note('HTML 页面数', htmlFiles.length, htmlFiles.length === expectedPages, `expect ${expectedPages}`));
  const locales = {};
  for (const f of htmlFiles) {
    const seg = path.relative(DIST, f).replace(/\\/g, '/').split('/')[0];
    const loc = ['de', 'fr', 'es', 'it', 'pt-br', 'ja', 'ko'].includes(seg) ? seg : 'en';
    locales[loc] = (locales[loc] || 0) + 1;
  }
  rows.push(note(`8 语种各 ${expectedPerLocale} 页`, Object.values(locales).every((n) => n === expectedPerLocale) && Object.keys(locales).length === 8, JSON.stringify(locales)));
  const totalBytes = files.reduce((n, f) => n + fs.statSync(f).size, 0);
  rows.push(note('静态文件总数/体积', `${files.length} files / ${(totalBytes / 1048576).toFixed(2)} MB`, true));

  let ga = 0, cleanAds = 0, canonical = 0, hreflang = 0, jsonld = 0, brokenInternal = 0, stagedRobots = 0;
  const brokenExamples = [];
  for (const f of htmlFiles) {
    const rel = '/' + path.relative(DIST, f).replace(/\\/g, '/');
    const h = fs.readFileSync(f, 'utf8');
    if (h.includes(`googletagmanager.com/gtag/js?id=${GA_ID}`) && h.includes(`gtag('config', '${GA_ID}')`)) ga++;
    const externalScripts = [...h.matchAll(/<script[^>]+src="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
    const badScripts = externalScripts.filter((u) => !ALLOWED_EXTERNAL_SCRIPTS.some((ok) => u.startsWith(ok)));
    if (badScripts.length === 0 && !h.includes(AD_SRC) && !h.includes(AD_ID)) cleanAds++;
    const wantRobots = 'index, follow';
    if (h.includes(`name="robots" content="${wantRobots}"`)) stagedRobots++;
    const expected = SITE + (rel === '/index.html' ? '/' : rel.replace(/index\.html$/, ''));
    if (h.includes(`rel="canonical" href="${expected}"`)) canonical++;
    if ((h.match(/rel="alternate" hreflang="/g) || []).length === 9) hreflang++;
    if (h.includes('application/ld+json')) jsonld++;
    for (const mm of h.matchAll(/(?:href|src)="(\/[^"#?]*)"/g)) {
      const target = mm[1];
      if (target.startsWith('//') || target.endsWith('.svg') === false && !staticSet.has(target) && !htmlSet.has(target + 'index.html') && !htmlSet.has(target)) {
        brokenInternal++;
        if (brokenExamples.length < 5) brokenExamples.push(`${rel} -> ${target}`);
      }
    }
  }
  rows.push(note('GA4 统计注入', `${ga}/${htmlFiles.length}`, ga === htmlFiles.length, GA_ID));
  rows.push(note('低质/未知第三方广告脚本清零', `${cleanAds}/${htmlFiles.length}`, cleanAds === htmlFiles.length, '仅允许 GA4 与未来 AdSense 官方脚本'));
  rows.push(note('全 8 语种 index, follow', `${stagedRobots}/${htmlFiles.length}`, stagedRobots === htmlFiles.length));
  rows.push(note('canonical 自指', `${canonical}/${htmlFiles.length}`, canonical === htmlFiles.length));
  rows.push(note('hreflang 9 条完整', `${hreflang}/${htmlFiles.length}`, hreflang === htmlFiles.length));
  rows.push(note('JSON-LD 结构化数据', `${jsonld}/${htmlFiles.length}`, jsonld === htmlFiles.length));
  rows.push(note('站内本地资源引用', brokenInternal === 0 ? '0 broken' : `${brokenInternal} broken`, brokenInternal === 0, brokenExamples.join('; ')));
  add('静态构建完整性', rows);
}

// 2. SEO / GEO artifacts
{
  const rows = [];
  for (const f of ['sitemap.xml', 'robots.txt', 'llms.txt', 'llms-full.txt', '_redirects', 'favicon.svg']) {
    const p = path.join(DIST, f);
    rows.push(note(f, fs.existsSync(p) ? `${fs.statSync(p).size} B` : 'MISSING', fs.existsSync(p)));
  }
  const sm = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  rows.push(note('Sitemap URL 数', locs.length, locs.length === expectedSitemap, `full = ${expectedSitemap / 8} routes × 8 locales (all indexable)`));
  const htmlUrlSet = new Set(htmlFiles.map((f) => {
    const rel = '/' + path.relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, '');
    return SITE + (rel === '/' ? '/' : rel);
  }));
  const smDiff = [...htmlUrlSet].filter((u) => !locs.includes(u)).concat(locs.filter((u) => !htmlUrlSet.has(u)));
  rows.push(note('Sitemap 与静态 HTML 1:1 对应', smDiff.length === 0 ? `${locs.length}/${locs.length}` : `${smDiff.length} 差异`, smDiff.length === 0, smDiff.slice(0, 3).join('; ')));
  rows.push(note('Sitemap 含全部 8 语种（含 ja/ko）', ['ja', 'ko'].every((l) => locs.some((u) => u.startsWith(`${SITE}/${l}/`))), ['ja', 'ko'].every((l) => locs.some((u) => u.startsWith(`${SITE}/${l}/`)))));
  rows.push(note('Sitemap 全部 https 主域名', locs.every((u) => u.startsWith(SITE + '/')), locs.every((u) => u.startsWith(SITE + '/'))));
  rows.push(note('单一 sitemap.xml（无 index/分片）', !fs.existsSync(path.join(DIST, 'sitemap-index.xml')) && !fs.existsSync(path.join(DIST, 'sitemap-0.xml'))));
  const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
  rows.push(note('robots.txt 声明 sitemap', robots.includes(`${SITE}/sitemap.xml`), robots.includes(`${SITE}/sitemap.xml`)));
  const redirects = fs.readFileSync(path.join(DIST, '_redirects'), 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#'));
  rows.push(note('301 规范化规则数', redirects.length, redirects.length > 300));
  rows.push(note('无双斜杠自循环', !redirects.some((l) => /\s\/[^/]*\/\//.test(l)), !redirects.some((l) => /\s\/[^/]*\/\//.test(l))));
  add('SEO / GEO 产物', rows);
}

// 3. Live HTTP checks
async function head(url) {
  try {
    const res = await fetch(url, { method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(8000) });
    return { status: res.status, location: res.headers.get('location') || '', headers: res.headers };
  } catch {
    // Node fetch ignores HTTP(S)_PROXY on some Windows setups; curl honors it.
    const out = execFileSync('curl', ['-sSI', '--max-time', '15', url], { encoding: 'utf8' });
    const lines = out.replace(/\r/g, '').split('\n');
    const statuses = lines.filter((l) => /^HTTP\/\S+\s+\d{3}/.test(l)).map((l) => Number(l.split(/\s+/)[1]));
    const hs = new Map();
    for (const l of lines) {
      const m = l.match(/^([^:\s]+):\s*(.*)$/);
      if (m) hs.set(m[1].toLowerCase(), m[2].trim());
    }
    return { status: statuses.at(-1) || 0, location: hs.get('location') || '', headers: hs };
  }
}

{
  const rows = [];
  const home = await head(`${SITE}/`);
  rows.push(note('主域名首页', `HTTP ${home.status}`, home.status === 200));
  rows.push(note('HTTPS / Server', `${home.headers.get('server') || ''} | CF-Ray: ${home.headers.get('cf-ray') || ''}`, home.status === 200));
  rows.push(note('HSTS', home.headers.get('strict-transport-security') || 'none', !!home.headers.get('strict-transport-security')));
  rows.push(note('X-Content-Type-Options', home.headers.get('x-content-type-options') || 'none', home.headers.get('x-content-type-options') === 'nosniff'));
  rows.push(note('Referrer-Policy', home.headers.get('referrer-policy') || 'none', !!home.headers.get('referrer-policy')));

  const paths = ['/de/', '/fr/', '/es/', '/it/', '/pt-br/', '/ja/', '/ko/', '/tools/', '/pc/', '/trackers/', '/database/', '/guides/', '/about/', '/disclaimer/', '/tools/money-per-hour/', '/sitemap.xml', '/robots.txt', '/llms.txt', '/llms-full.txt', '/favicon.svg'];
  const bad = [];
  for (const p of paths) {
    const r = await head(SITE + p);
    if (r.status !== 200) bad.push(`${p} -> ${r.status}`);
  }
  rows.push(note('核心路由与 SEO 产物抽检', bad.length ? bad.join(', ') : `${paths.length}/${paths.length} 200`, bad.length === 0));

  const redirects = [
    [`${SITE.replace('https://', 'https://www.')}/`, SITE + '/'],
    ['https://leonidacalc.pages.dev/', SITE + '/'],
    ['https://leonidacalc.pages.dev/de/', SITE + '/de/'],
    [`${SITE}/en/`, '/'],
    [`${SITE}/pt-BR/`, '/pt-br/'],
    [`${SITE}/tools/money-per-hour`, '/tools/money-per-hour/'],
  ];
  const redirBad = [];
  for (const [from, to] of redirects) {
    const r = await head(from);
    if (r.status !== 301 || !r.location.endsWith(to)) redirBad.push(`${from} -> ${r.status} ${r.location}`);
  }
  rows.push(note('301 规范化与去重复内容', redirBad.length ? redirBad.join('; ') : `${redirects.length}/${redirects.length} 正确`, redirBad.length === 0));

  const liveHtml = await (await fetch(SITE + '/', { signal: AbortSignal.timeout(15000) })).text();
  rows.push(note('线上 GA4 代码', liveHtml.includes(GA_ID), liveHtml.includes(GA_ID)));
  const liveScripts = [...liveHtml.matchAll(/<script[^>]+src="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
  const liveBad = liveScripts.filter((u) => !ALLOWED_EXTERNAL_SCRIPTS.some((ok) => u.startsWith(ok)));
  rows.push(note('线上低质/未知第三方广告脚本清零', liveBad.length === 0 && !liveHtml.includes(AD_SRC), liveBad.length === 0 && !liveHtml.includes(AD_SRC) ? '0 unknown scripts' : liveBad.join('; ')));
  add('线上运行与跳转', rows);
}

console.log('\n=== LEONIDACALC.COM 全面体检 ===');
for (const s of sections) {
  console.log(`\n[${s.section}]`);
  for (const r of s.rows) console.log(`  ${r.ok ? 'PASS' : 'FAIL'}  ${r.label}: ${r.value}${r.detail ? ` (${r.detail})` : ''}`);
}
console.log(`\n总计问题: ${problems.length}`);
if (problems.length) {
  for (const p of problems) console.error('  - ' + p);
  process.exit(1);
}
console.log('HEALTH CHECK: PASS');

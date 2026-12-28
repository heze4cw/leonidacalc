/** Full-site acceptance check: official provenance, 8-locale SEO, affiliate compliance, sitemap stage1.
 *  Note: scripts/check-seo.mjs is the authoritative SEO/localization gate; this script checks
 *  structural completeness and affiliate compliance only. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'route-manifest.json'), 'utf8'));
const locales = manifest.locales;
const routes = [...manifest.coreRoutes, ...manifest.hubRoutes, ...manifest.detailRoutes];

const htmlFiles = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name === 'index.html') htmlFiles.push(p);
  }
};
walk(DIST);

const expected = new Set();
for (const loc of locales) {
  for (const r of routes) {
    const rel = loc === 'en' ? `/${r}/index.html` : `/${loc}/${r}/index.html`;
    expected.add(path.join(DIST, rel.replace(/\/+/g, '/')));
  }
}
const missing = [...expected].filter((p) => !fs.existsSync(p));
const extra = htmlFiles.filter((p) => !expected.has(p));

const perLocale = Object.fromEntries(locales.map((l) => [l, 0]));
let canonicalErrors = 0, hreflangErrors = 0;
const banned = [
  /Tallahassee/gi, /タラハシー/g, /탤러해시/g,
  /set_time/g, /give_weapon/g, /set_wanted/g, /vehicle_spawn/g,
  /rtx-5080/gi, /rtx-4090/gi, /ADVERTISEMENT/g, />広告</g,
];
const bannedHits = new Map();

let amazonLinks = 0, badAmazonLinks = 0, priceInAffiliate = 0, disclosureMissing = 0;
const EN_UI = /(?<![A-Za-zÀ-ÿ])(Calculate|Search|Filter|Price|Warning|Language|Menu|Reset|Copy|Share Code|Export JSON|Import JSON|Yes|Total|Progress|Select|Details|Live Results|Controls|Home|Tools|PC Edition|View details|Sessions needed|Hours needed|Target amount|Current cash|Hourly rate|Remaining|Formula|Estimated|Official Confirmed|Pending Official|Model Estimate|Entries|Class|Tracks|Sections|Related|Updated|Editorial|Advertisement|Frequently Asked Questions|No conflicts detected|Replaced files|Selected mods|File replacement conflicts)(?![A-Za-zÀ-ÿ])/g;
const SIMPLE_PHRASES = /这个|我们|他们|计算|数据|地图|游戏|金币|车辆|价格|搜索|设置|优化|进度|财产|代码|宝藏|投资|语言|帮助|关于|首页|工具|指南|数据库|状态|地区|分类|总数|复制|分享|导出|导入|重置|没有|剩余|小时|分钟|伤害|获取|解锁/;
const HANJA = /[一-鿿]/;
const contamination = [];
const englishLeaks = new Map();

const dicts = Object.fromEntries(locales.map((l) => [l, JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'i18n', `${l}.json`), 'utf8'))]));
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  const loc = rel.split('/')[0];
  const locale = locales.includes(loc) ? loc : 'en';
  perLocale[locale]++;
  const html = fs.readFileSync(file, 'utf8');
  const urlPath = rel.replace(/index\.html$/, '');
  const canon = `https://leonidacalc.com/${urlPath}`;
  if (!html.includes(`<link rel="canonical" href="${canon}"`)) canonicalErrors++;
  if ((html.match(/rel="alternate" hreflang="/g) || []).length !== 9) hreflangErrors++;

  for (const re of banned) {
    const m = html.match(re);
    if (m) bannedHits.set(re.toString(), (bannedHits.get(re.toString()) || 0) + m.length);
  }

  // Affiliate link compliance
  const links = html.match(/<a[^>]+href="https:\/\/amazon\.com\/s\?[^"]+"[^>]*>/g) || [];
  amazonLinks += links.length;
  for (const a of links) {
    if (!a.includes('tag=safebowlpet-20') || !a.includes('rel="nofollow sponsored noopener"') || !a.includes('target="_blank"')) badAmazonLinks++;
  }
  const cardBlocks = html.match(/<article[^>]*>[\s\S]*?<\/article>/g) || [];
  for (const block of cardBlocks) {
    if (!block.includes('amazon.com/s?k=')) continue;
    const text = decode(block.replace(/<[^>]+>/g, ' '));
    if (/[$€£¥₩]\s*\d|\d+\s*(?:USD|EUR|JPY|KRW|円|원)\b|\d+\s*R\$/i.test(text)) priceInAffiliate++;
  }

  // Disclosure in footer (8 locales)
  const disclosure = decode(dicts[locale].affiliate.disclosure);
  const visible = decode(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
  if (!visible.includes(disclosure)) disclosureMissing++;

  // Localization contamination
  const isJa = locale === 'ja', isKo = locale === 'ko';
  const body = (html.split('<body')[1] || '')
    .replace(/<svg[\s\S]*?<\/svg>/g, '')
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<option[\s\S]*?<\/option>/g, '')
    .replace(/v2\.0 · Official Rockstar Source Index 2026\.12|v2\.0 · ロックスター公式出典インデックス 2026\.12|v2\.0 · 락스타 공식 출처 색인 2026\.12/g, '')
    .replace(/日本語/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
  if (isJa || isKo) {
    const m = body.match(isKo ? HANJA : SIMPLE_PHRASES);
    if (m) contamination.push(`${rel}: ${m[0]}`);
  }
  if (locale !== 'en') {
    const text = decode(body);
    for (const h of text.match(EN_UI) || []) englishLeaks.set(h, (englishLeaks.get(h) || 0) + 1);
  }
}

const req = ['_redirects', 'robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt', 'favicon.svg'];
const missingFiles = req.filter((f) => !fs.existsSync(path.join(DIST, f)));
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const llms = fs.readFileSync(path.join(DIST, 'llms.txt'), 'utf8');
const llmsFull = fs.readFileSync(path.join(DIST, 'llms-full.txt'), 'utf8');
const redirects = fs.readFileSync(path.join(DIST, '_redirects'), 'utf8');

for (const [label, content] of [['sitemap.xml', sitemap], ['llms.txt', llms], ['llms-full.txt', llmsFull]]) {
  for (const re of banned) {
    const m = content.match(re);
    if (m) bannedHits.set(`${label}:${re}`, (bannedHits.get(`${label}:${re}`) || 0) + m.length);
  }
}

const result = {
  htmlPages: htmlFiles.length,
  perLocale,
  missingPages: missing.length,
  extraPages: extra.length,
  canonicalErrors,
  hreflangErrors,
  bannedHits: Object.fromEntries(bannedHits),
  amazonLinks,
  badAmazonLinks,
  priceInAffiliateCards: priceInAffiliate,
  disclosureMissingPages: disclosureMissing,
  jaKoContaminationCount: contamination.length,
  jaKoContamination: contamination.slice(0, 12),
  englishUiLeakCounts: Object.fromEntries([...englishLeaks].sort((a, b) => b[1] - a[1])),
  missingFiles,
  sitemapStage1Urls: (sitemap.match(/<loc>/g) || []).length,
  sitemapContainsDetailPage: /\/database\/vehicles\/95-grotti-cheetah\//.test(sitemap),
  llmsLines: llms.trim().split('\n').length,
  llmsFullLines: llmsFull.trim().split('\n').length,
  redirectRules: redirects.trim().split('\n').filter((l) => l.endsWith('301')).length,
  assetBundleMb: Number((fs.readdirSync(path.join(DIST, '_astro')).reduce((a, f) => a + fs.statSync(path.join(DIST, '_astro', f)).size, 0) / 1048576).toFixed(3)),
};
console.log(JSON.stringify(result, null, 2));
const ok = result.htmlPages === 768 && !missing.length && !extra.length && !canonicalErrors && !hreflangErrors
  && !Object.keys(result.bannedHits).length && !badAmazonLinks && !priceInAffiliate && !disclosureMissing
  && !contamination.length && !missingFiles.length
  && result.sitemapStage1Urls === 288 && !result.sitemapContainsDetailPage;
console.log(ok ? 'FINAL VERIFICATION: PASS' : 'FINAL VERIFICATION: FAIL');
process.exit(ok ? 0 : 1);

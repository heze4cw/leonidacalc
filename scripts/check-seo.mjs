/**
 * Build-time SEO / GEO / Anti-Thin Content hard gate.
 * Run after `npm run build`: `node scripts/check-seo.mjs`
 *
 * Blocks release (exit 1) if ANY generated HTML page fails:
 *  - Core body word gate: >=450 words for en/de/fr/es/it/pt-BR, >=600 chars for ja/ko
 *  - Strictly self-referencing canonical ending in '/'
 *  - Complete 8-locale hreflang + x-default, all 8 locales index,follow
 *  - ja/ko zero Simplified Chinese / Hanja contamination; non-English zero English UI placeholders
 *  - All Amazon links carry tag=safebowlpet-20 and affiliate cards contain no price digits
 *  - Exactly 6 affiliate cards per page
 *  - llms.txt / llms-full.txt / single sitemap.xml present; sitemap covers every HTML page 1:1
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SITE_URL = 'https://leonidacalc.com';
const TAG = 'safebowlpet-20';
const LOCALES = ['en', 'de', 'fr', 'es', 'it', 'pt-br', 'ja', 'ko'];
const WORD_MIN = 450;
const CJK_CHAR_MIN = 600;

const i18nIndex = fs.readFileSync(path.join(ROOT, 'src', 'i18n', 'index.ts'), 'utf8');
const STAGE = i18nIndex.match(/SITEMAP_STAGE\s*=\s*'([^']+)'/)?.[1] || 'full';

const EN_UI = /(?<![A-Za-zÀ-ÿ])(Calculate|Search|Filter|Price|Warning|Language|Menu|Reset|Copy|Share Code|Export JSON|Import JSON|Yes|Progress|Select|Live Results|Controls|Home|Tools|PC Edition|View details|Sessions needed|Hours needed|Target amount|Current cash|Hourly rate|Remaining|Estimated|Official Confirmed|Pending Official|Model Estimate|Entries|Tracks|Related|Updated|Advertisement|Frequently Asked Questions|No conflicts detected|Replaced files|Selected mods|No results|Recommended Gaming Setup & Gear|Check on Amazon|Sponsored)(?![A-Za-zÀ-ÿ])/g;
// Legitimate cognates in French / Spanish / Italian / Portuguese (not English UI leakage).
const ROMANCE_COGNATES = /(?<![A-Za-zÀ-ÿ])(Total|Formula|Sections|Editorial|Details)(?![A-Za-zÀ-ÿ])/g;
const SIMPLIFIED = /这个|我们|他们|计算|数据|地图|游戏|金币|车辆|价格|搜索|设置|优化|进度|财产|代码|宝藏|投资|语言|帮助|关于|首页|工具|指南|数据库|状态|地区|分类|总数|复制|分享|导出|导入|重置|没有|剩余|小时|分钟|伤害|获取|解锁|识别/;
const HANJA = /[一-鿿]/;
const PRICE = /[$€£¥₩]|\b(?:USD|EUR|JPY|KRW)\b|R\$|\d[\d,.]*\s*(?:円|원|유로|달러)/;

const errors = [];
const stats = { htmlPages: 0, perLocale: {}, minWords: Infinity, minWordsFile: '', minChars: Infinity, minCharsFile: '', amazonLinks: 0, affiliateCards: 0 };

function fail(msg) { errors.push(msg); }

function walkHtml(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(p, out);
    // Branded 404.html is an error page, not one of the 768 localized indexed pages.
    else if (e.name.endsWith('.html') && e.name !== '404.html') out.push(p);
  }
  return out;
}

function coreBody(html) {
  return (html.split('<body')[1] || '')
    .replace(/<header[\s\S]*?<\/header>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<option[\s\S]*?<\/option>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-zA-Z#0-9]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function expectedCanonical(rel) {
  const withoutIndex = rel.replace(/\/index\.html$/, '').replace(/^index\.html$/, '');
  return `${SITE_URL}/${withoutIndex ? withoutIndex + '/' : ''}`;
}

function checkPage(abs) {
  const rel = path.relative(DIST, abs).replace(/\\/g, '/');
  const html = fs.readFileSync(abs, 'utf8');
  const seg = rel.split('/');
  const locale = LOCALES.includes(seg[0]) ? seg[0] : 'en';
  const isCJK = locale === 'ja' || locale === 'ko';
  stats.htmlPages++;
  stats.perLocale[locale] = (stats.perLocale[locale] || 0) + 1;

  // 1. Anti-thin content word gate
  const body = coreBody(html);
  const words = (body.match(/[A-Za-zÀ-ÿ0-9]+/g) || []).length;
  const chars = body.replace(/\s/g, '').length;
  if (isCJK) {
    if (chars < stats.minChars) { stats.minChars = chars; stats.minCharsFile = rel; }
    if (chars < CJK_CHAR_MIN) fail(`THIN PAGE ${rel}: ${chars} chars < ${CJK_CHAR_MIN}`);
  } else {
    if (words < stats.minWords) { stats.minWords = words; stats.minWordsFile = rel; }
    if (words < WORD_MIN) fail(`THIN PAGE ${rel}: ${words} words < ${WORD_MIN}`);
  }

  // 2. Canonical self-reference + trailing slash
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
  const want = expectedCanonical(rel);
  if (!canonical || canonical !== want || !canonical.endsWith('/')) {
    fail(`CANONICAL ${rel}: got "${canonical || ''}", expected "${want}"`);
  }

  // 3. hreflang completeness (8 locales + x-default)
  const hreflangs = [...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"/gi)].map((m) => m[1]);
  const need = ['en', 'de', 'fr', 'es', 'it', 'pt-BR', 'ja', 'ko', 'x-default'];
  if (need.some((h) => !hreflangs.includes(h))) {
    fail(`HREFLANG ${rel}: missing ${need.filter((h) => !hreflangs.includes(h)).join(',')}`);
  }
  const robotsMeta = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1];
  if (robotsMeta !== 'index, follow') fail(`ROBOTS ${rel}: got "${robotsMeta}", expected "index, follow"`);

  // 4. Localization contamination
  if (locale === 'ja' && SIMPLIFIED.test(body)) {
    fail(`JA SIMPLIFIED CHINESE ${rel}: ${body.match(SIMPLIFIED)?.join(',')}`);
  }
  if (locale === 'ko' && HANJA.test(body)) {
    fail(`KO HANJA ${rel}: ${[...new Set(body.match(HANJA) || [])].join('')}`);
  }
  // Native CJK localization quality gate (terms, decimal format, affiliate product titles)
  if (locale === 'ja') {
    const bad = body.match(/据置機|強奪|電卓|\d,\d{1,2}(?!\d)|\bOfficial Rockstar Source Index\b|载/g);
    if (bad) fail(`JA LOCALIZATION ${rel}: ${[...new Set(bad)].join(', ')}`);
    const gearTitles = (html.match(/<article[^>]*>[\s\S]*?<\/article>/g) || [])
      .filter((c) => c.includes('amazon.com/s?k='))
      .map((c) => c.match(/<h3[^>]*>([^<]+)<\/h3>/)?.[1] || '')
      .filter((x) => !/SSD|DDR|NVMe|RTX|USB|Gold/.test(x));
    if (gearTitles.some((x) => !/[\u3040-\u30ff\u4e00-\u9fff]/.test(x))) {
      fail(`JA UNLOCALIZED AFFILIATE TITLE ${rel}: ${gearTitles.find((x) => !/[\u3040-\u30ff\u4e00-\u9fff]/.test(x))}`);
    }
  }
  if (locale === 'ko') {
    const bad = body.match(/록스타|PC 판|공식이 페이지|\d,\d{1,2}(?!\d)|\bOfficial Rockstar Source Index\b/g);
    if (bad) fail(`KO LOCALIZATION ${rel}: ${[...new Set(bad)].join(', ')}`);
    const gearTitles = (html.match(/<article[^>]*>[\s\S]*?<\/article>/g) || [])
      .filter((c) => c.includes('amazon.com/s?k='))
      .map((c) => c.match(/<h3[^>]*>([^<]+)<\/h3>/)?.[1] || '');
    if (gearTitles.some((x) => !/[가-힣]/.test(x))) {
      fail(`KO UNLOCALIZED AFFILIATE TITLE ${rel}: ${gearTitles.find((x) => !/[가-힣]/.test(x))}`);
    }
  }
  if (locale !== 'en') {
    const cleaned = ['fr', 'es', 'it', 'pt-br'].includes(locale)
      ? body.replace(ROMANCE_COGNATES, ' ')
      : body;
    // Canonical verification enum names are quoted verbatim in the changelog on /methodology/.
    const canonicalEnums = /Official Confirmed|Community Verified|In-Game Tested|Model Estimate|Pending Official/g;
    const noProperNouns = cleaned
      .replace(/Vice Got a Price!/g, ' ')
      .replace(rel.includes('/methodology/') ? canonicalEnums : /$^/g, ' ');
    const hits = [...new Set(noProperNouns.match(EN_UI) || [])];
    if (hits.length) fail(`ENGLISH UI LEAK ${rel}: ${hits.join(', ')}`);
  }

  // 5. Amazon affiliate compliance
  const links = [...html.matchAll(/https:\/\/amazon\.com\/s\?k=[^"'<>]+/g)].map((m) => m[0]);
  for (const l of links) {
    stats.amazonLinks++;
    if (!l.includes(`tag=${TAG}`)) fail(`AFFILIATE TAG ${rel}: ${l.slice(0, 120)}`);
  }
  for (const m of html.matchAll(/<a[^>]+href="https:\/\/amazon\.com\/s\?k=[^"]+"[^>]*>/gi)) {
    const relAttr = m[0].match(/rel="([^"]+)"/i)?.[1] || '';
    if (!relAttr.includes('nofollow') || !relAttr.includes('sponsored') || !relAttr.includes('noopener')) {
      fail(`AFFILIATE REL ${rel}: ${relAttr}`);
    }
  }
  const cards = html.match(/<article[^>]*>[\s\S]*?<\/article>/g) || [];
  let affiliateCards = 0;
  for (const card of cards) {
    if (!card.includes('amazon.com/s?k=')) continue;
    affiliateCards++;
    const text = card.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    if (PRICE.test(text)) fail(`AFFILIATE PRICE ${rel}: ${text.slice(0, 160)}`);
  }
  if (affiliateCards !== 6) fail(`AFFILIATE CARDS ${rel}: ${affiliateCards} != 6`);
  stats.affiliateCards += affiliateCards;
}

function checkArtifacts() {
  for (const f of ['llms.txt', 'llms-full.txt', 'sitemap.xml', 'robots.txt', '_redirects']) {
    const p = path.join(DIST, f);
    if (!fs.existsSync(p) || fs.statSync(p).size < 20) fail(`MISSING ARTIFACT dist/${f}`);
  }
  const sitemap = fs.existsSync(path.join(DIST, 'sitemap.xml')) ? fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8') : '';
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const detailInSitemap = locs.some((u) => /\/database\/(vehicles|properties-businesses)\/[^/]+\//.test(u));
  if (!detailInSitemap) fail('SITEMAP full missing detail pages');
  const expectedUrls = new Set(walkHtml(DIST).map((f) => {
    const rel = '/' + path.relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, '');
    return SITE_URL + (rel === '/' ? '/' : rel);
  }));
  if (locs.length !== expectedUrls.size) fail(`SITEMAP URL count ${locs.length} != HTML page count ${expectedUrls.size}`);
  const smMissing = [...expectedUrls].filter((u) => !locs.includes(u));
  if (smMissing.length) fail(`SITEMAP missing ${smMissing.length} HTML pages: ${smMissing.slice(0, 5).join(', ')}`);
  const smExtra = locs.filter((u) => !expectedUrls.has(u));
  if (smExtra.length) fail(`SITEMAP extra ${smExtra.length} URLs: ${smExtra.slice(0, 5).join(', ')}`);
  for (const loc of ['ja', 'ko']) {
    const prefix = `${SITE_URL}/${loc}/`;
    if (!locs.some((u) => u.startsWith(prefix))) fail(`SITEMAP missing indexed ${loc} URLs`);
  }
  if (locs.some((u) => /\/en\//.test(u))) fail('SITEMAP contains redundant /en/ URL');
  const full = fs.readFileSync(path.join(DIST, 'llms-full.txt'), 'utf8');
  if (/289|145|742|202 Styles|109 Story|63 Strangers|61 Codes/.test(full)) fail('LLMS-FULL contains banned fabricated stats');
}

function main() {
  if (!fs.existsSync(DIST)) fail('dist/ not found — run npm run build first');
  else {
    const pages = walkHtml(DIST);
    for (const p of pages) checkPage(p);
    checkArtifacts();
  }
  console.log(JSON.stringify({ ...stats, stage: STAGE, errors: errors.length }, null, 2));
  if (errors.length) {
    console.error(`\nCHECK-SEO FAILED (${errors.length} errors):`);
    for (const e of errors.slice(0, 40)) console.error(`  - ${e}`);
    if (errors.length > 40) console.error(`  ... and ${errors.length - 40} more`);
    process.exit(1);
  }
  console.log('\nCHECK-SEO: PASS');
}

main();

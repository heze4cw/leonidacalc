import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('dist');
const manifest = JSON.parse(fs.readFileSync('src/data/route-manifest.json', 'utf8'));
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
walk(ROOT);

const expected = new Set();
for (const loc of locales) {
  for (const r of routes) {
    const rel = loc === 'en' ? `/${r}/index.html` : `/${loc}/${r}/index.html`;
    expected.add(path.join(ROOT, rel.replace(/\/+/g, '/')));
  }
}
const missing = [...expected].filter((p) => !fs.existsSync(p));
const extra = htmlFiles.filter((p) => !expected.has(p));

let canonicalErrors = 0, hreflangErrors = 0;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const urlPath = path.relative(ROOT, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  const canon = `https://leonidacalc.com/${urlPath}`;
  if (!html.includes(`<link rel="canonical" href="${canon}"`)) canonicalErrors++;
  if ((html.match(/rel="alternate" hreflang="/g) || []).length !== 9) hreflangErrors++;
}

// Simplified Chinese phrases that never occur in native Japanese UI
const SIMPLE_PHRASES = /这个|我们|他们|计算|数据|地图|游戏|金币|车辆|价格|搜索|设置|优化|进度|财产|代码|宝藏|投资|语言|帮助|关于|首页|工具|指南|数据库|状态|地区|分类|总数|复制|分享|导出|导入|重置|所有|没有|剩余|小时|分钟|伤害|获取|解锁/;
// Korean pages must not contain Hanja in UI text
const HANJA = /[一-鿿]/;
const contamination = [];
for (const file of htmlFiles) {
  const isJa = file.includes(`${path.sep}ja${path.sep}`);
  const isKo = file.includes(`${path.sep}ko${path.sep}`);
  if (!isJa && !isKo) continue;
  const body = (fs.readFileSync(file, 'utf8').split('<body')[1] || '')
    .replace(/<option[\s\S]*?<\/option>/g, '').replace(/日本語/g, '');
  const m = isKo ? body.match(HANJA) : body.match(SIMPLE_PHRASES);
  if (m) contamination.push(`${path.relative(ROOT, file)}: ${m[0]}`);
}

// English UI chrome leakage in non-English visible body text (excluding autonym language options & legal notice)
const EN_UI = /\b(Calculate|Search|Filter|Price|Warning|Language|Menu|Reset|Copy|Share Code|Export JSON|Import JSON|Yes|No|Total|Progress|Select|Details|Live Results|Controls|Home|Tools|PC Edition)\b/g;
const leaks = new Map();
for (const file of htmlFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (!/^(de|fr|es|it|pt-br|ja|ko)\//.test(rel)) continue;
  const body = fs.readFileSync(file, 'utf8').split('<body')[1] || '';
  const text = body.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<option[\s\S]*?<\/option>/g, '').replace(/<[^>]+>/g, ' ')
    .replace(/Unofficial fan-made utility[\s\S]*?Take-Two Interactive\./, '')
    .replace(/\s+/g, ' ');
  for (const h of text.match(EN_UI) || []) leaks.set(h, (leaks.get(h) || 0) + 1);
}

const req = ['_redirects', 'robots.txt', 'sitemap-index.xml', 'sitemap-0.xml', 'llms.txt', 'llms-full.txt', 'favicon.svg'];
const missingFiles = req.filter((f) => !fs.existsSync(path.join(ROOT, f)));
const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap-0.xml'), 'utf8');
const llms = fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8');
const redirects = fs.readFileSync(path.join(ROOT, '_redirects'), 'utf8');
const adSlots = htmlFiles.reduce((a, f) => a + (fs.readFileSync(f, 'utf8').match(/AdSense Slot/g) || []).length, 0);

console.log(JSON.stringify({
  htmlPages: htmlFiles.length,
  corePages: (manifest.coreRoutes.length + manifest.detailRoutes.length) * locales.length,
  hubPages: manifest.hubRoutes.length * locales.length,
  missing, extra,
  canonicalErrors, hreflangErrors,
  contaminationCount: contamination.length, contamination: contamination.slice(0, 10),
  englishLeakCounts: Object.fromEntries([...leaks].sort((a, b) => b[1] - a[1])),
  missingFiles,
  sitemapUrls: (sitemap.match(/<loc>/g) || []).length,
  llmsLines: llms.trim().split('\n').length,
  redirectRules: redirects.trim().split('\n').filter((l) => l.endsWith('301')).length,
  adSlots,
  assetBundleMb: Number((fs.readdirSync('dist/_astro').reduce((a, f) => a + fs.statSync('dist/_astro/' + f).size, 0) / 1048576).toFixed(3)),
}, null, 2));

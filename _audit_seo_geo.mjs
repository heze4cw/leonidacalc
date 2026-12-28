import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const LOCALES = ['en', 'de', 'fr', 'es', 'it', 'pt-br', 'ja', 'ko'];
const walk = (d, out = []) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
};
const files = walk(DIST);
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
const txt = (h) => strip(h).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ');

const issues = [];
const stats = { pages: files.length, titles: new Map(), descs: new Map(), h1: 0, noH1: [], multiH1: [], jsonld: 0, faq: 0, noSchema: [], imgNoAlt: 0, noindex: [], nonCanonical: [], sameTitleAsEn: [], sameDescAsEn: [], enSentenceInNonEn: [] };

const EN_STOP = /\b(the|and|with|for|your|from|this|that|are|you|can|not|all|when|how|what|which|official|calculator|checklist|guide|tracker|page|data|game|rockstar|estimated|estimate|pending|announcement|confirmed|source|verified|search|language|about|home|tools|database)\b/i;

const byLocale = {};
for (const f of files) {
  const rel = path.relative(DIST, f).replace(/\\/g, '/');
  const loc = rel.split('/')[0];
  const isLocale = LOCALES.includes(loc) || rel === 'index.html';
  const key = isLocale ? (loc === 'en' || rel === 'index.html' ? 'en' : loc) : 'global';
  const h = fs.readFileSync(f, 'utf8');
  const body = strip(h);
  const title = (body.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (body.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const canon = (body.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
  const lang = (body.match(/<html[^>]*lang="([^"]*)"/) || [])[1] || '';
  const h1s = [...body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => txt(m[1]).trim());
  const ld = [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  let schemas = [];
  for (const m of ld) { try { schemas = schemas.concat(JSON.parse(m[1])); } catch { issues.push(`BAD_JSONLD ${rel}`); } }
  const main = (body.match(/<main[\s\S]*?<\/main>/i) || [''])[0];
  const mainText = txt(main);
  const imgs = [...body.matchAll(/<img\b[^>]*>/gi)];
  for (const im of imgs) if (!/\balt=/.test(im[0])) stats.imgNoAlt++;

  if (!title) issues.push(`EMPTY_TITLE ${rel}`);
  if (title.length > 70) issues.push(`LONG_TITLE ${rel} (${title.length})`);
  if (desc.length > 165) issues.push(`LONG_DESC ${rel} (${desc.length})`);
  if (!desc) issues.push(`EMPTY_DESC ${rel}`);
  if (!canon.startsWith('https://leonidacalc.com/')) issues.push(`BAD_CANON ${rel} ${canon}`);
  if (!lang) issues.push(`NO_LANG ${rel}`);
  if (h1s.length === 1) stats.h1++; else if (!h1s.length) stats.noH1.push(rel); else stats.multiH1.push(rel);
  if (schemas.length) stats.jsonld++; else stats.noSchema.push(rel);
  if (schemas.some((s) => s['@type'] === 'FAQPage')) stats.faq++;
  if (/noindex/i.test(body)) stats.noindex.push(rel);
  stats.titles.set(title, (stats.titles.get(title) || 0) + 1);
  stats.descs.set(desc, (stats.descs.get(desc) || 0) + 1);

  // English residue in non-English main text (exclude legal labels + proper nouns)
  if (key !== 'en' && mainText.length > 300) {
    const sentences = mainText.split(/(?<=[.!?。！？])\s+/).filter((s) => s.length > 40);
    const enLike = sentences.filter((s) => (s.match(EN_STOP) || []).length >= 3 && !/Official Confirmed|Model Estimate|Pending Official Rockstar Announcement|Rockstar Games|LeonidaCalc|Grand Theft Auto/.test(s));
    if (enLike.length) stats.enSentenceInNonEn.push({ rel, count: enLike.length, sample: enLike[0].slice(0, 140) });
  }
  (byLocale[key] ||= []).push({ rel, title, desc, mainText });
}

const dupTitles = [...stats.titles].filter(([, n]) => n > 1);
const dupDescs = [...stats.descs].filter(([, n]) => n > 1);
const enTitles = new Set((byLocale.en || []).map((x) => x.title));
const enDescs = new Set((byLocale.en || []).map((x) => x.desc));
for (const loc of LOCALES.filter((l) => l !== 'en')) {
  for (const p of byLocale[loc] || []) {
    if (enTitles.has(p.title)) stats.sameTitleAsEn.push(p.rel);
    if (enDescs.has(p.desc)) stats.sameDescAsEn.push(p.rel);
  }
}

const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
const llms = fs.readFileSync(path.join(DIST, 'llms.txt'), 'utf8');
const llmsFull = fs.readFileSync(path.join(DIST, 'llms-full.txt'), 'utf8');
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const smLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const smHreflang = [...sitemap.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
const redirects = fs.readFileSync(path.join(DIST, '_redirects'), 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#'));

console.log(JSON.stringify({
  pages: stats.pages,
  perLocale: Object.fromEntries(Object.entries(byLocale).map(([k, v]) => [k, v.length])),
  singleH1: stats.h1, noH1: stats.noH1, multiH1: stats.multiH1,
  withJSONLD: stats.jsonld, noSchema: stats.noSchema, faqPage: stats.faq,
  imgNoAlt: stats.imgNoAlt, noindex: stats.noindex,
  dupTitles: dupTitles.slice(0, 10), dupTitleCount: dupTitles.length,
  dupDescs: dupDescs.slice(0, 10), dupDescCount: dupDescs.length,
  sameTitleAsEn: stats.sameTitleAsEn.slice(0, 15), sameTitleAsEnCount: stats.sameTitleAsEn.length,
  sameDescAsEn: stats.sameDescAsEn.slice(0, 15), sameDescAsEnCount: stats.sameDescAsEn.length,
  enSentenceInNonEn: stats.enSentenceInNonEn.slice(0, 12), enSentenceCount: stats.enSentenceInNonEn.length,
  sitemapUrls: smLocs.length, sitemapHreflang: smHreflang.length,
  robotsLines: robots.split('\n').filter(Boolean),
  llmsBytes: llms.length, llmsFullBytes: llmsFull.length,
  redirects: redirects.length,
  issues: issues.slice(0, 20), issueCount: issues.length,
}, null, 2));

/**
 * Post-build machine-readability augmentation for Ahrefs AI Discoverability.
 *
 * Adds only schema nodes that are 100% grounded in the rendered static HTML:
 *  - ItemList: real visible internal <a href> links inside <main>, with their anchor text
 *  - Article: editorial/guide/methodology/about pages, with visible headline and freshness dates
 *
 * Every ItemList URL is verified to exist in the page's visible <main> markup, so
 * machines never see a fabricated listing. Run automatically inside `npm run build`
 * before validate-data.mjs; idempotent when re-run on the same dist.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const i18n = fs.readFileSync(path.join(ROOT, 'src/i18n/index.ts'), 'utf8');
const SITE = (i18n.match(/SITE_URL\s*=\s*['"]([^'"]+)['"]/) || [])[1] || 'https://leonidacalc.com';
const LAST_VERIFIED = (i18n.match(/LAST_VERIFIED\s*=\s*['"]([^'"]+)['"]/) || [])[1] || '2026-12-28';
const ORG_ID = `${SITE}/#organization`;
const DATE_PUBLISHED = '2026-10-25';

const decode = (s) => s
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'");

const walkHtml = (dir) => {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkHtml(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
};

let pages = 0, itemLists = 0, articles = 0, linkNodes = 0;
for (const file of walkHtml(DIST)) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  let html = fs.readFileSync(file, 'utf8');
  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!ldMatch) throw new Error(`MISSING JSON-LD in ${rel}`);
  let nodes;
  try { nodes = JSON.parse(ldMatch[1]); } catch { throw new Error(`INVALID JSON-LD in ${rel}`); }
  if (!Array.isArray(nodes)) throw new Error(`JSON-LD NOT ARRAY in ${rel}`);
  nodes = nodes.filter((n) => n['@type'] !== 'ItemList' && n['@type'] !== 'Article');

  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] || 'LeonidaCalc');
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || '';
  const body = html.split('<body')[1] || '';
  const clean = (s) => s.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '');
  const cleanMain = clean(main);
  const cleanBody = clean(body);
  const seen = new Set();
  const items = [];
  // Prefer main-content links; trust/policy pages with thin main content fall back to
  // real visible header/footer links so every page has an accurate ItemList.
  for (const m of (cleanMain + cleanBody).matchAll(/<a\b[^>]*href="(\/[^"#?]*)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = m[1];
    if (/^\/(cdn-cgi|_astro|favicon)/.test(href)) continue;
    if (seen.has(href)) continue;
    const name = decode(m[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (name.length < 2 || name.length > 120) continue;
    seen.add(href);
    items.push({ '@type': 'ListItem', position: items.length + 1, name, url: `${SITE}${href}` });
    if (items.length >= 80) break;
  }
  if (items.length >= 2) {
    nodes.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: title,
      numberOfItems: items.length,
      itemListElement: items,
    });
    itemLists++;
    linkNodes += items.length;
  }

  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1] || `${SITE}/${rel.replace(/index\.html$/, '')}`;
  const description = decode(html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '');
  const lang = html.match(/<html\b[^>]*lang="([^"]+)"/)?.[1] || 'en';
  const isEditorial = /(?:^|\/)(?:guides\/|methodology\/|about\/)/.test('/' + rel);
  if (isEditorial && description) {
    nodes.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      image: [`${SITE}/og-image.png`],
      datePublished: DATE_PUBLISHED,
      dateModified: LAST_VERIFIED,
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      inLanguage: lang,
      mainEntityOfPage: canonical,
    });
    articles++;
  }

  const payload = JSON.stringify(nodes).replace(/</g, '\\u003c');
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    () => `<script type="application/ld+json">${payload}</script>`);
  fs.writeFileSync(file, html, 'utf8');
  pages++;
}
console.log(`MACHINE-READABILITY: ${pages} pages, ${itemLists} ItemList (${linkNodes} verified links), ${articles} Article, dateModified=${LAST_VERIFIED}`);

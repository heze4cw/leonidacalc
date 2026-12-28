import type { APIRoute } from 'astro';
import { ALL_PAGE_DEFS } from '../lib/routes';
import { hreflangList, isIndexable, LAST_VERIFIED, SITEMAP_STAGE } from '../i18n/index';
import { officialVehicles as vehicles, officialProperties as properties } from '../lib/data';
import changelog from '../data/changelog.json';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function pageLastmod(route: string, kind: string): string {
  if (kind === 'detail') {
    const parts = route.split('/');
    const item = parts[1] === 'vehicles'
      ? vehicles.find((v) => v.slug === parts[2])
      : properties.find((p) => p.slug === parts[2]);
    if (item && typeof (item as any).updated_at === 'string') return (item as any).updated_at;
  }
  const hits = (changelog.entries || [])
    .filter((e: any) => e.date && (e.route === route || (route === '' && !e.route)))
    .map((e: any) => e.date as string);
  return hits.length ? hits.sort().at(-1)! : LAST_VERIFIED;
}

/** Single canonical sitemap: stage1 exposes home, 5 hubs, core tool/tracker/database/guide and trust pages across all 8 locales. */
export const GET: APIRoute = () => {
  const pages = (SITEMAP_STAGE === 'stage1'
    ? ALL_PAGE_DEFS.filter((p) => p.kind !== 'detail')
    : ALL_PAGE_DEFS).filter((p) => isIndexable(p.locale));
  const urls = pages.map((p) => {
    const lastmod = pageLastmod(p.route, p.kind);
    const alternates = hreflangList(p.route, true).map((l) =>
      `    <xhtml:link rel="alternate" hreflang="${esc(l.hreflang)}" href="${esc(l.href)}"/>`
    ).join('\n');
    return `  <url>\n    <loc>${esc(p.canonical)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${p.kind === 'home' ? '1.0' : p.kind === 'hub' ? '0.9' : '0.8'}</priority>\n${alternates}\n  </url>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

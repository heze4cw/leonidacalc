import type { APIRoute } from 'astro';
import { LAST_VERIFIED, SITE_URL } from '../i18n/index';
import changelog from '../data/changelog.json';

export const GET: APIRoute = () => {
  const dates = ((changelog.entries || []) as any[]).map((e) => e.date).filter(Boolean).sort();
  const lastmod = dates.at(-1) || LAST_VERIFIED;
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>${SITE_URL}/sitemap-0.xml</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>\n</sitemapindex>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};

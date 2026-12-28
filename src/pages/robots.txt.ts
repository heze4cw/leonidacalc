import type { APIRoute } from 'astro';
import { SITE_URL } from '../i18n/index';

export const GET: APIRoute = () => new Response(
  `User-agent: Googlebot\nAllow: /\n\nUser-agent: Bingbot\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nUser-agent: *\nAllow: /\nDisallow: /_astro/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
);

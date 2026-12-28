import type { APIRoute } from 'astro';
import { ALL_PAGE_DEFS } from '../lib/routes';
import { LOCALES, LOCALE_META, SITE_URL, LAST_VERIFIED, VERIFIED_PATCH, SITEMAP_STAGE } from '../i18n/index';
import { HOME_TITLE } from '../i18n/pages';
import { UI } from '../i18n/ui';

export const GET: APIRoute = () => {
  const staged = SITEMAP_STAGE === 'stage1'
    ? ALL_PAGE_DEFS.filter((p) => p.kind !== 'detail')
    : ALL_PAGE_DEFS;
  const lines = [
    '# LeonidaCalc — GTA 6 Calculators, PC Simulator, Trackers & Leonida Database',
    `> ${SITE_URL} · ${VERIFIED_PATCH} · Last Verified: ${LAST_VERIFIED}`,
    '> Unofficial fan-made utility & database tool for GTA 6. Not affiliated with Rockstar Games or Take-Two Interactive.',
    '> Verification policy: Rockstar-officially confirmed facts are labeled Official Confirmed; calculator defaults are Model Estimate demonstrations; unpublished PC specs, cheat codes and mission rosters are Pending Official Rockstar Announcement.',
    '',
    '## Default English entry points',
  ];
  const en = staged.filter((p) => p.locale === 'en');
  const groups = ['', 'tools', 'pc', 'trackers', 'database', 'guides'];
  for (const g of groups) {
    lines.push(`\n### ${g === '' ? 'Home & Trust' : `/${g}/`}`);
    en.filter((p) => (g === '' ? !p.route.includes('/') || ['about', 'privacy-policy', 'terms', 'disclaimer'].includes(p.route) : p.route.startsWith(g + '/')))
      .forEach((p) => lines.push(`- [${p.h1}](${p.canonical})`));
  }
  lines.push('\n## Native language editions (8 locales)');
  LOCALES.forEach((loc) => {
    lines.push(`- ${LOCALE_META[loc].label} (${LOCALE_META[loc].hreflang}): ${SITE_URL}${loc === 'en' ? '/' : `/${loc}/`} — ${HOME_TITLE[loc]} · ${UI[loc].brandTagline}`);
  });
  lines.push(`\n## Indexed URL index (${SITEMAP_STAGE}: ${staged.length} static pages)`);
  staged.forEach((p) => lines.push(`- ${p.canonical} | ${p.h1}`));
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

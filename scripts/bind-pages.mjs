/**
 * Cloudflare Pages binding helper (zero dependencies, native fetch).
 *
 * Credentials are read ONLY from environment variables, never written to disk:
 *   Global API Key: CLOUDFLARE_EMAIL + CLOUDFLARE_API_KEY (+ CLOUDFLARE_ACCOUNT_ID)
 *   API Token:      CLOUDFLARE_API_TOKEN      (+ CLOUDFLARE_ACCOUNT_ID)
 *
 * Optional env:
 *   CF_PAGES_PROJECT    - default: leonidacalc
 *   CF_PAGES_DOMAIN     - default: leonidacalc.com
 *   CF_CREATE_ZONE      - "1" to add the zone to the Cloudflare account if missing
 *   CF_GITHUB_OWNER     - default: heze4cw (only used when CF_LINK_GITHUB=1)
 *   CF_GITHUB_REPO      - default: leonidacalc
 *   CF_PRODUCTION_BRANCH- default: main
 *   CF_LINK_GITHUB      - "1" to attempt GitHub source linking (requires Dashboard OAuth)
 */
const TOKEN = process.env.CLOUDFLARE_API_TOKEN || '';
const EMAIL = process.env.CLOUDFLARE_EMAIL || '';
const KEY = process.env.CLOUDFLARE_API_KEY || '';
const ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID || '';
const PROJECT = process.env.CF_PAGES_PROJECT || 'leonidacalc';
const DOMAIN = process.env.CF_PAGES_DOMAIN || 'leonidacalc.com';
const OWNER = process.env.CF_GITHUB_OWNER || 'heze4cw';
const REPO = process.env.CF_GITHUB_REPO || 'leonidacalc';
const BRANCH = process.env.CF_PRODUCTION_BRANCH || 'main';
const API = 'https://api.cloudflare.com/client/v4';

if (!ACCOUNT || !(TOKEN || (EMAIL && KEY))) {
  console.error('Missing credentials. Provide either:');
  console.error('  CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID, or');
  console.error('  CLOUDFLARE_EMAIL + CLOUDFLARE_API_KEY + CLOUDFLARE_ACCOUNT_ID');
  process.exit(1);
}

const headers = TOKEN
  ? { Authorization: `Bearer ${TOKEN}`, Accept: 'application/json' }
  : { 'X-Auth-Email': EMAIL, 'X-Auth-Key': KEY, Accept: 'application/json' };

async function cf(path, method = 'GET', body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { ...headers, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    const msgs = (json.errors || []).map((e) => `${e.code}: ${e.message}`).join(' | ');
    throw new Error(`${method} ${path} -> HTTP ${res.status} ${msgs || res.statusText}`);
  }
  return json.result;
}

const BUILD_CONFIG = {
  build_command: 'npm run build',
  destination_dir: 'dist',
  root_dir: '',
};

async function main() {
  const account = await cf(`/accounts/${ACCOUNT}`);
  console.log('Account:', account.name, `(${account.id})`);

  const zoneList = await cf('/zones');
  let zone = (zoneList || []).find((z) => z.name === DOMAIN);
  if (!zone) {
    if (process.env.CF_CREATE_ZONE === '1') {
      zone = await cf('/zones', 'POST', { name: DOMAIN, account: { id: ACCOUNT } });
      console.log('Zone CREATED:', zone.name, '| status:', zone.status);
      console.log('Set these nameservers at your registrar:', (zone.name_servers || []).join(', '));
    } else {
      console.log(`Zone ${DOMAIN} is NOT on this Cloudflare account.`);
      console.log('Register the domain first, then either add it to Cloudflare DNS or rerun with CF_CREATE_ZONE=1.');
    }
  } else {
    console.log('Zone:', zone.name, '| status:', zone.status, '|Nameservers:', (zone.name_servers || []).join(', '));
  }

  const list = await cf(`/accounts/${ACCOUNT}/pages/projects`);
  const existing = (list || []).find((p) => p.name === PROJECT);

  let project;
  if (existing) {
    project = await cf(`/accounts/${ACCOUNT}/pages/projects/${PROJECT}`, 'PATCH', {
      production_branch: BRANCH,
      build_config: BUILD_CONFIG,
    });
    console.log('Pages project UPDATED:', project.name);
  } else {
    project = await cf(`/accounts/${ACCOUNT}/pages/projects`, 'POST', {
      name: PROJECT,
      production_branch: BRANCH,
      build_config: BUILD_CONFIG,
    });
    console.log('Pages project CREATED:', project.name);
  }

  if (process.env.CF_LINK_GITHUB === '1') {
    const source = {
      type: 'github',
      config: {
        owner: OWNER,
        repo: REPO,
        production_branch: BRANCH,
        deployments_enabled: true,
        pr_comments_enabled: false,
      },
    };
    project = await cf(`/accounts/${ACCOUNT}/pages/projects/${PROJECT}`, 'PATCH', { source });
    console.log('GitHub source:', `${project.source?.config?.owner}/${project.source?.config?.repo}@${project.source?.config?.production_branch}`);
  }

  if (zone) {
    for (const domain of [DOMAIN, `www.${DOMAIN}`]) {
      try {
        const res = await cf(
          `/accounts/${ACCOUNT}/pages/projects/${PROJECT}/domains/${encodeURIComponent(domain)}`,
          'PUT',
          {}
        );
        console.log('Custom domain attached:', res.name || domain);
      } catch (err) {
        console.log(`Custom domain ${domain} failed: ${err.message}`);
      }
    }
  }

  const final = await cf(`/accounts/${ACCOUNT}/pages/projects/${PROJECT}`);
  console.log('Domains:', (final.domains || []).join(', '));
  console.log('Latest deployment:', final.latest_deployment?.url || '(none)');
  console.log('Dashboard:', `https://dash.cloudflare.com/${ACCOUNT}/pages/viewer/${PROJECT}`);
}

main().catch((err) => {
  console.error('BIND FAILED:', err.message);
  process.exit(1);
});

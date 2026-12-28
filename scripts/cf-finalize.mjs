/**
 * Cloudflare finalization for leonidacalc.com (zero dependencies, native fetch).
 *
 * Credentials (env only, never written to disk):
 *   CLOUDFLARE_EMAIL + CLOUDFLARE_API_KEY   (Global API Key)
 *   or CLOUDFLARE_API_TOKEN                 (API Token)
 *   CLOUDFLARE_ACCOUNT_ID
 *
 * Steps (all idempotent):
 *   1. Find zone (active or pending) and print assigned nameservers
 *   2. Attach apex + www to Pages project
 *   3. When zone active: create proxied CNAME DNS records (@ and www -> <project>.pages.dev)
 *   4. Account-level Bulk Redirects:
 *        www.leonidacalc.com/*   -> https://leonidacalc.com/*   301
 *        *.leonidacalc.pages.dev -> https://leonidacalc.com/*   301
 *   5. Email Routing: support@leonidacalc.com -> hefei4@qq.com
 */
const TOKEN = process.env.CLOUDFLARE_API_TOKEN || '';
const EMAIL = process.env.CLOUDFLARE_EMAIL || '';
const KEY = process.env.CLOUDFLARE_API_KEY || '';
const ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID || '';
const PROJECT = process.env.CF_PAGES_PROJECT || 'leonidacalc';
const DOMAIN = process.env.CF_PAGES_DOMAIN || 'leonidacalc.com';
const FORWARD_TO = process.env.CF_FORWARD_TO || 'hefei4@qq.com';
const API = 'https://api.cloudflare.com/client/v4';

if (!ACCOUNT || !(TOKEN || (EMAIL && KEY))) {
  console.error('Missing credentials. Set CLOUDFLARE_EMAIL + CLOUDFLARE_API_KEY + CLOUDFLARE_ACCOUNT_ID (or CLOUDFLARE_API_TOKEN).');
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

function log(...a) { console.log(...a); }

async function main() {
  // 1. Zone (active or pending)
  let zone = null;
  for (const status of ['active', 'pending', 'initializing', 'moved']) {
    const list = await cf(`/zones?name=${encodeURIComponent(DOMAIN)}&status=${status}`);
    if (list && list.length) { zone = list[0]; break; }
  }
  if (!zone) {
    zone = await cf('/zones', 'POST', { name: DOMAIN, account: { id: ACCOUNT } });
    log('Zone CREATED:', zone.name, '| status:', zone.status);
  }
  const ZONE_ID = zone.id;
  log('Zone:', zone.name, '| status:', zone.status, '| id:', ZONE_ID);
  log('Nameservers:', (zone.name_servers || []).join(', '));

  // 2. Attach apex + www to Pages project
  const project = await cf(`/accounts/${ACCOUNT}/pages/projects/${PROJECT}`);
  const attached = new Set(project.domains || []);
  for (const d of [DOMAIN, `www.${DOMAIN}`]) {
    if (attached.has(d)) { log('Pages domain already attached:', d); continue; }
    try {
      await cf(`/accounts/${ACCOUNT}/pages/projects/${PROJECT}/domains`, 'POST', { name: d });
      log('Pages domain attached:', d);
    } catch (err) {
      if (/8000018|already added/i.test(err.message)) log('Pages domain already attached:', d);
      else log('Pages domain attach skipped:', d, '->', err.message);
    }
  }

  // 3. DNS records (only when zone active)
  if (zone.status === 'active') {
    const records = await cf(`/zones/${ZONE_ID}/dns_records`);
    const byName = new Map((records || []).map((r) => [r.name, r]));
    for (const name of [DOMAIN, `www.${DOMAIN}`]) {
      if (byName.has(name)) {
        log('DNS record exists:', name, byName.get(name).type, '->', byName.get(name).content);
        continue;
      }
      try {
        const rec = await cf(`/zones/${ZONE_ID}/dns_records`, 'POST', {
          type: 'CNAME',
          name,
          content: `${PROJECT}.pages.dev`,
          proxied: true,
          ttl: 1,
        });
        log('DNS record created:', rec.name, '->', rec.content, '(proxied)');
      } catch (err) {
        log('DNS record create failed:', name, '->', err.message);
      }
    }
  } else {
    log('Zone not active yet — DNS records will be created on the next run after NS delegation.');
  }

  // 4. Account-level Bulk Redirects (www -> root, *.pages.dev -> root)
  // Free plan caps the number of lists; reuse an existing list and avoid duplicates.
  const LIST_NAME = 'leonidacalc_host_redirects';
  const sources = [`www.${DOMAIN}/`, `${PROJECT}.pages.dev/`];
  let lists = await cf(`/accounts/${ACCOUNT}/rules/lists?kind=redirect`);
  lists = lists || [];
  const itemsByList = new Map();
  for (const l of lists) {
    const res = await cf(`/accounts/${ACCOUNT}/rules/lists/${l.id}/items?per_page=100`);
    itemsByList.set(l.id, res || []);
  }
  const rulesets0 = await cf(`/accounts/${ACCOUNT}/rulesets?phase=http_request_redirect`);
  const activeRoot0 = (rulesets0 || []).find((r) => r.kind === 'root');
  const activeListName = (activeRoot0?.rules || []).find((r) => r.ref === 'leonidacalc_canonical_host_301')
    ?.action_parameters?.from_list?.name;
  let list = lists.find((l) => l.name === activeListName)
    || lists.find((l) => l.name === LIST_NAME)
    || lists.find((l) => sources.some((s) => (itemsByList.get(l.id) || []).some((i) => i.redirect?.source_url === s)))
    || lists.find((l) => l.num_items === 0);
  if (!list) {
    list = await cf(`/accounts/${ACCOUNT}/rules/lists`, 'POST', {
      name: LIST_NAME,
      description: 'Force canonical leonidacalc.com hostname; eliminate www and *.pages.dev duplicate content',
      kind: 'redirect',
    });
    log('Bulk Redirect list created:', list.name, list.id);
    itemsByList.set(list.id, []);
  } else {
    log('Bulk Redirect list reused:', list.name, list.id);
  }

  // Clean duplicate items from any other list
  for (const l of lists) {
    if (l.id === list.id) continue;
    const dupes = (itemsByList.get(l.id) || []).filter((i) => sources.includes(i.redirect?.source_url));
    if (dupes.length) {
      try {
        await cf(`/accounts/${ACCOUNT}/rules/lists/${l.id}/items`, 'DELETE', {
          items: dupes.map((i) => ({ id: i.id })),
        });
        log('Removed duplicate items from:', l.name, dupes.length);
      } catch (err) {
        log('Duplicate cleanup skipped:', l.name, err.message);
      }
    }
  }

  const items = [
    {
      redirect: {
        source_url: `www.${DOMAIN}/`,
        target_url: `https://${DOMAIN}/`,
        status_code: 301,
        subpath_matching: true,
        preserve_path_suffix: true,
        preserve_query_string: true,
      },
    },
    {
      redirect: {
        source_url: `${PROJECT}.pages.dev/`,
        target_url: `https://${DOMAIN}/`,
        status_code: 301,
        include_subdomains: true,
        subpath_matching: true,
        preserve_path_suffix: true,
        preserve_query_string: true,
      },
    },
  ];
  const present = new Set((itemsByList.get(list.id) || []).map((i) => i.redirect?.source_url));
  const missing = items.filter((i) => !present.has(i.redirect.source_url));
  if (missing.length) {
    const bulk = await cf(`/accounts/${ACCOUNT}/rules/lists/${list.id}/items`, 'POST', missing);
    log('Bulk Redirect items submitted, operation:', bulk.operation_id);
    if (bulk.operation_id) {
      for (let i = 0; i < 6; i++) {
        const op = await cf(`/accounts/${ACCOUNT}/rules/lists/bulk_operations/${bulk.operation_id}`);
        if (op.status === 'completed') { log('Bulk Redirect items applied.'); break; }
        if (op.status === 'failed') { throw new Error('Bulk Redirect items operation failed'); }
        await new Promise((r) => setTimeout(r, 1000));
      }
    }
  } else {
    log('Bulk Redirect items already present.');
  }

  const rulesets = await cf(`/accounts/${ACCOUNT}/rulesets?phase=http_request_redirect`);
  const rootSet = (rulesets || []).find((r) => r.kind === 'root');
  const rule = {
    ref: 'leonidacalc_canonical_host_301',
    expression: `http.request.full_uri in $${list.name}`,
    description: '301 www and *.pages.dev to leonidacalc.com (anti-duplicate-content)',
    action: 'redirect',
    action_parameters: { from_list: { name: list.name, key: 'http.request.full_uri' } },
  };
  if (rootSet) {
    const others = (rootSet.rules || []).filter((r) => r.ref !== rule.ref);
    await cf(`/accounts/${ACCOUNT}/rulesets/${rootSet.id}`, 'PUT', {
      name: rootSet.name || 'default',
      kind: 'root',
      phase: 'http_request_redirect',
      rules: [...others, rule],
    });
    log('Account redirect ruleset UPDATED:', rootSet.id);
  } else {
    const created = await cf(`/accounts/${ACCOUNT}/rulesets`, 'POST', {
      name: 'leonidacalc canonical host redirects',
      kind: 'root',
      phase: 'http_request_redirect',
      rules: [rule],
    });
    log('Account redirect ruleset CREATED:', created.id);
  }

  // 5. Email Routing
  if (zone.status === 'active') {
    try {
      const routing = await cf(`/zones/${ZONE_ID}/email/routing`);
      log('Email Routing enabled:', routing.enabled);
      if (!routing.enabled) {
        await cf(`/zones/${ZONE_ID}/email/routing/dns`, 'POST', {});
        log('Email Routing DNS enabled.');
      }
    } catch (err) {
      log('Email Routing enable:', err.message);
    }
    try {
      const dests = await cf(`/accounts/${ACCOUNT}/email/routing/addresses`);
      const dest = (dests || []).find((d) => d.email === FORWARD_TO);
      if (dest) {
        log('Destination address exists:', dest.email, '| status:', dest.verified ? 'verified' : 'awaiting verification');
      } else {
        const created = await cf(`/accounts/${ACCOUNT}/email/routing/addresses`, 'POST', { email: FORWARD_TO });
        log('Destination address created:', created.email, '| check your inbox to verify');
      }
    } catch (err) {
      log('Destination address:', err.message);
    }
    try {
      const existing = await cf(`/zones/${ZONE_ID}/email/routing/rules`);
      const want = `support@${DOMAIN}`;
      const found = (existing || []).find((r) => (r.matchers || []).some((m) => m.value === want));
      if (found) {
        log('Email routing rule exists:', want, '->', JSON.stringify(found.actions));
      } else {
        const created = await cf(`/zones/${ZONE_ID}/email/routing/rules`, 'POST', {
          name: 'support forwarding',
          enabled: true,
          matchers: [{ field: 'to', type: 'literal', value: want }],
          actions: [{ type: 'forward', value: [FORWARD_TO] }],
        });
        log('Email routing rule created:', want, '->', FORWARD_TO, '| id:', created.id);
      }
    } catch (err) {
      log('Email routing rule:', err.message);
    }
  } else {
    log('Zone not active yet — Email Routing will be configured on the next run after NS delegation.');
  }

  const finalProject = await cf(`/accounts/${ACCOUNT}/pages/projects/${PROJECT}`);
  log('Pages domains:', (finalProject.domains || []).join(', '));
  log('Latest deployment:', finalProject.latest_deployment?.url || '(none)');
}

main().catch((err) => {
  console.error('FINALIZE FAILED:', err.message);
  process.exit(1);
});

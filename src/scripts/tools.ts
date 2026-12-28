import { readSet, writeSet, encodeShare, decodeShare } from './share';
import { initKeySwitchers } from './key-switcher';
import { initTableFilters } from './table-filter';

const num = (v: string | number | undefined, fallback = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
};
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const setText = (root: HTMLElement, sel: string, v: string) => {
  const el = root.querySelector<HTMLElement>(sel);
  if (el) el.textContent = v;
};

export function initTools() {
  initKeySwitchers();
  initTableFilters();

  document.querySelectorAll<HTMLElement>('[data-tool]').forEach((root) => {
    const tool = root.dataset.tool || '';

    if (tool === 'tools/money-per-hour') {
      const q = <T extends HTMLInputElement | HTMLSelectElement>(sel: string) => root.querySelector<T>(sel)!;
      const target = q<HTMLInputElement>('[data-target]');
      const cash = q<HTMLInputElement>('[data-cash]');
      const rate = q<HTMLInputElement>('[data-rate]');
      const hoursDay = q<HTMLInputElement>('[data-hours-day]');
      const preset = q<HTMLSelectElement>('[data-preset]');
      const calc = () => {
        if (preset?.value && preset.value !== 'custom') target.value = preset.value;
        const need = Math.max(0, num(target.value) - num(cash.value));
        const h = num(rate.value) > 0 ? need / num(rate.value) : 0;
        const d = num(hoursDay.value) > 0 ? h / num(hoursDay.value) : 0;
        setText(root, '[data-out-hours]', `${h.toFixed(1)}`);
        setText(root, '[data-out-days]', `${d.toFixed(1)}`);
        setText(root, '[data-out-sessions]', `${Math.ceil(h / 1.5)}`);
        setText(root, '[data-out-need]', `$${fmt(need)}`);
        const pct = num(target.value) > 0 ? Math.min(100, Math.round((num(cash.value) / num(target.value)) * 100)) : 0;
        setText(root, '[data-out-pct]', `${pct}%`);
        const bar = root.querySelector<HTMLElement>('[data-out-bar]');
        if (bar) bar.style.width = `${pct}%`;
      };
      [target, cash, rate, hoursDay, preset].forEach((el) => el?.addEventListener('input', calc));
      calc();
    }

    if (tool === 'tools/heist-splitter') {
      const crew = root.querySelector<HTMLInputElement>('[data-crew]')!;
      const payout = root.querySelector<HTMLInputElement>('[data-payout]')!;
      const host = root.querySelector<HTMLInputElement>('[data-host]')!;
      const setup = root.querySelector<HTMLInputElement>('[data-setup]')!;
      const calc = () => {
        const n = Math.max(1, Math.min(4, num(crew.value, 1)));
        const gross = Math.max(0, num(payout.value));
        const hostPct = Math.max(0, Math.min(100, num(host.value))) / 100;
        const afterSetup = Math.max(0, gross - num(setup.value));
        const hostAmount = afterSetup * hostPct;
        const perPlayer = (afterSetup - hostAmount) / n;
        setText(root, '[data-crew-val]', `${n}`);
        setText(root, '[data-host-val]', `${host.value}%`);
        setText(root, '[data-out-host]', `$${fmt(hostAmount)}`);
        setText(root, '[data-out-player]', `$${fmt(perPlayer)}`);
        setText(root, '[data-out-net]', `$${fmt(afterSetup)}`);
        setText(root, '[data-report-card]', `${fmt(gross)} | ${n} | ${fmt(hostAmount)} | ${fmt(perPlayer)}`);
      };
      [crew, payout, host, setup].forEach((el) => el?.addEventListener('input', calc));
      root.querySelector('[data-copy-report]')?.addEventListener('click', async () => {
        const text = root.querySelector<HTMLElement>('[data-report-card]')?.textContent || '';
        try {
          await navigator.clipboard.writeText(text);
          setText(root, '[data-report-status]', root.dataset.copied || '');
        } catch { /* clipboard blocked */ }
      });
      calc();
    }

    if (tool === 'tools/cheat-pad') {
      const key = 'leonida-cheat-favorites';
      const favs = readSet(key);
      const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-cheat-card]'));
      const apply = () => {
        const cat = root.querySelector<HTMLSelectElement>('[data-cheat-cat]')?.value || '';
        const q = (root.querySelector<HTMLInputElement>('[data-cheat-search]')?.value || '').trim().toLowerCase();
        let shown = 0;
        cards.forEach((c) => {
          const okCat = !cat || c.dataset.category === cat;
          const okQ = !q || (c.dataset.search || '').toLowerCase().includes(q);
          c.classList.toggle('hidden', !(okCat && okQ));
          if (okCat && okQ) shown++;
          const pin = c.querySelector<HTMLButtonElement>('[data-pin-cheat]');
          if (pin) pin.classList.toggle('is-active', favs.has(c.dataset.cheatId || ''));
        });
        cards.sort((a, b) => Number(favs.has(b.dataset.cheatId || '')) - Number(favs.has(a.dataset.cheatId || '')));
        const list = root.querySelector<HTMLElement>('[data-cheat-list]');
        cards.forEach((c) => list?.appendChild(c));
        setText(root, '[data-table-count]', `${shown} / ${cards.length}`);
      };
      root.querySelector('[data-cheat-cat]')?.addEventListener('change', apply);
      root.querySelector('[data-cheat-search]')?.addEventListener('input', apply);
      root.querySelectorAll<HTMLButtonElement>('[data-pin-cheat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.closest<HTMLElement>('[data-cheat-card]')?.dataset.cheatId || '';
          if (favs.has(id)) favs.delete(id); else favs.add(id);
          writeSet(key, favs);
          apply();
        });
      });
      apply();
    }

    if (tool === 'tools/tuning-cost-calculator') {
      const rateEl = root.querySelector<HTMLInputElement>('[data-tuning-rate]');
      const getRate = () => Math.max(1, num(rateEl?.value, num(root.dataset.rate, 25000)) || 1);
      const calc = () => {
        let total = 0, gain = 0;
        root.querySelectorAll<HTMLSelectElement>('[data-tune-sel]').forEach((s) => {
          const opt = s.selectedOptions[0];
          total += num(opt?.dataset.price);
          gain += num(opt?.dataset.gain);
        });
        setText(root, '[data-out-total]', `$${fmt(total)}`);
        setText(root, '[data-out-gain]', `+${gain.toFixed(1)}%`);
        setText(root, '[data-out-hours]', `${(total / getRate()).toFixed(1)}`);
        const bar = root.querySelector<HTMLElement>('[data-out-bar]');
        if (bar) bar.style.width = `${Math.min(100, gain)}%`;
      };
      root.querySelectorAll('input, select').forEach((el) => {
        el.addEventListener('input', calc);
        el.addEventListener('change', calc);
      });
      calc();
    }

    if (tool === 'tools/session-route-planner') {
      const calc = () => {
        const mins = num(root.querySelector<HTMLInputElement>('[data-minutes]')?.value, 60);
        const type = num(root.querySelector<HTMLSelectElement>('[data-route-type]')?.value, 25000);
        const buffer = num(root.querySelector<HTMLInputElement>('[data-buffer]')?.value, 15) / 100;
        const active = mins * (1 - buffer);
        const stops = Math.max(1, Math.floor(active / 12));
        const cash = stops * type;
        setText(root, '[data-out-stops]', `${stops}`);
        setText(root, '[data-out-cash]', `$${fmt(cash)}`);
        setText(root, '[data-out-rate]', `$${fmt((cash / Math.max(1, mins)) * 60)}`);
      };
      root.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', calc));
      calc();
    }

    if (tool === 'tools/leonida-atlas') {
      const key = 'leonida-atlas-pins';
      const found = readSet(key);
      const pins = Array.from(root.querySelectorAll<SVGCircleElement>('[data-pin-id]'));
      const typeColor = (ty: string) => ({
        shipwreck_treasure: '#FF2A85', collectible_card: '#00F0FF', flamingo: '#F5C518',
        garage: '#2ED573', safehouse: '#A78BFA', business: '#FB923C', wildlife: '#4ADE80',
        stranger: '#38BDF8', mission: '#E5EEF7', region: '#00F0FF', landmark: '#FF2A85',
      }[ty] || '#00F0FF');
      const draw = () => {
        const layers = (root.querySelector<HTMLSelectElement>('[data-atlas-layer]')?.value || '').split(',').filter(Boolean);
        pins.forEach((p) => {
          const ty = p.dataset.pinType || '';
          const id = p.dataset.pinId || '';
          p.style.display = !layers.length || layers.includes(ty) ? '' : 'none';
          p.setAttribute('fill', found.has(id) ? '#475569' : typeColor(ty));
          p.setAttribute('r', found.has(id) ? '5' : '7');
        });
        setText(root, '[data-atlas-found]', `${found.size} / ${pins.length}`);
      };
      pins.forEach((p) => p.addEventListener('click', () => {
        const id = p.dataset.pinId || '';
        if (found.has(id)) found.delete(id); else found.add(id);
        writeSet(key, found);
        draw();
      }));
      root.querySelector('[data-atlas-layer]')?.addEventListener('change', draw);
      root.querySelector('[data-atlas-share]')?.addEventListener('click', async () => {
        const code = encodeShare(found);
        try { await navigator.clipboard.writeText(code); } catch { /* clipboard */ }
        setText(root, '[data-atlas-status]', code.slice(0, 40));
      });
      root.querySelector('[data-atlas-import]')?.addEventListener('click', () => {
        const code = prompt(root.dataset.importLabel || '');
        if (!code) return;
        try { decodeShare(code).forEach((id) => found.add(id)); writeSet(key, found); draw(); } catch { /* invalid */ }
      });
      root.querySelector('[data-atlas-clear]')?.addEventListener('click', () => {
        found.clear(); writeSet(key, found); draw();
      });
      root.querySelector('[data-atlas-export]')?.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify({ key, ids: [...found] }, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'leonida-atlas.json'; a.click(); URL.revokeObjectURL(url);
      });
      const file = root.querySelector<HTMLInputElement>('[data-atlas-file]');
      root.querySelector('[data-atlas-import-json]')?.addEventListener('click', () => file?.click());
      file?.addEventListener('change', async () => {
        const f = file.files?.[0];
        if (!f) return;
        try {
          const parsed = JSON.parse(await f.text());
          (Array.isArray(parsed) ? parsed : parsed.ids || []).forEach((id: string) => found.add(String(id)));
          writeSet(key, found); draw();
        } catch { /* invalid */ }
      });
      draw();
    }
  });

  // Generic Load Example / Reset: restore the documented initial preset for every tool.
  document.querySelectorAll<HTMLElement>('[data-tool]').forEach((root) => {
    const tool = root.dataset.tool || '';
    const fields = Array.from(root.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select'))
      .filter((el) => !el.matches('[data-atlas-file]'));
    const snapshot = fields.map((el) => ({
      el,
      value: el.value,
      checked: (el as HTMLInputElement).checked,
    }));
    const restore = (kind: 'tool-example' | 'tool-reset') => {
      if (tool === 'tools/leonida-atlas') {
        const pins = Array.from(root.querySelectorAll<SVGCircleElement>('[data-pin-id]'));
        if (kind === 'tool-reset') {
          root.querySelector('[data-atlas-clear]')?.dispatchEvent(new Event('click'));
        } else {
          pins.slice(0, Math.min(3, pins.length)).forEach((p) => {
            if (p.getAttribute('fill') !== '#475569') p.dispatchEvent(new Event('click'));
          });
        }
        return;
      }
      snapshot.forEach(({ el, value, checked }) => {
        if (el.value !== value) el.value = value;
        if ((el as HTMLInputElement).checked !== checked) (el as HTMLInputElement).checked = checked;
      });
      fields.forEach((el) => {
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      });
      root.dispatchEvent(new CustomEvent(kind));
    };
    root.querySelector('[data-tool-example]')?.addEventListener('click', () => restore('tool-example'));
    root.querySelector('[data-tool-reset]')?.addEventListener('click', () => restore('tool-reset'));
  });
}

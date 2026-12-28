export function readSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr.map(String) : []);
  } catch { return new Set(); }
}

export function writeSet(key: string, set: Set<string>) {
  try { localStorage.setItem(key, JSON.stringify([...set])); } catch { /* quota */ }
}

export function encodeShare(set: Set<string>): string {
  const json = JSON.stringify([...set]);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeShare(code: string): Set<string> {
  let b64 = code.trim().replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4) b64 += '=';
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  const arr = JSON.parse(new TextDecoder().decode(bytes));
  return new Set(Array.isArray(arr) ? arr.map(String) : []);
}

export interface ShareOptions {
  savedLabel: string;
  copiedLabel: string;
  importedLabel: string;
}

export function initShareAndExport(opts: ShareOptions) {
  const roots = document.querySelectorAll<HTMLElement>('[data-share-root]');
  roots.forEach((root) => {
    const key = root.dataset.storageKey || 'leonida-progress';
    const status = root.querySelector<HTMLElement>('[data-share-status]');
    const set = readSet(key);
    const syncCheckboxes = () => {
      document.querySelectorAll<HTMLInputElement>('[data-track-id]').forEach((cb) => {
        cb.checked = set.has(cb.dataset.trackId || '');
      });
      updateProgress();
    };
    const updateProgress = () => {
      const all = document.querySelectorAll<HTMLInputElement>('[data-track-id]').length;
      const done = [...set].filter((id) => !!document.querySelector(`[data-track-id="${CSS.escape(id)}"]`)).length;
      const pct = all ? Math.round((done / all) * 100) : 0;
      document.querySelectorAll<HTMLElement>('[data-progress-percent]').forEach((el) => { el.textContent = `${pct}%`; });
      document.querySelectorAll<HTMLElement>('[data-progress-fill]').forEach((el) => { el.style.width = `${pct}%`; });
      const totalEl = document.querySelector<HTMLElement>('[data-progress-total]');
      if (totalEl) totalEl.textContent = `${done} / ${all}`;
      if (status) status.textContent = `${done} / ${all}`;
      return { done, all };
    };
    syncCheckboxes();

    document.addEventListener('change', (e) => {
      const cb = e.target as HTMLInputElement;
      if (!cb.matches('[data-track-id]')) return;
      if (cb.checked) set.add(cb.dataset.trackId || '');
      else set.delete(cb.dataset.trackId || '');
      writeSet(key, set);
      updateProgress();
    });

    root.querySelector('[data-share-copy]')?.addEventListener('click', async () => {
      const code = encodeShare(set);
      try {
        await navigator.clipboard.writeText(code);
        if (status) status.textContent = opts.copiedLabel;
      } catch {
        const field = root.querySelector<HTMLInputElement>('[data-share-field]');
        if (field) { field.classList.remove('hidden'); field.value = code; field.select(); }
      }
    });

    root.querySelector('[data-export-json]')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ key, ids: [...set], exported: new Date().toISOString() }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${key}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    const fileInput = root.querySelector<HTMLInputElement>('[data-import-file]');
    root.querySelector('[data-share-import]')?.addEventListener('click', () => {
      const code = prompt(opts.importedLabel);
      if (code) {
        try {
          const incoming = code.trim().startsWith('{') ? new Set<string>(JSON.parse(code).ids || []) : decodeShare(code);
          incoming.forEach((id) => set.add(id));
          writeSet(key, set);
          syncCheckboxes();
        } catch { /* ignore invalid */ }
      }
    });
    fileInput?.addEventListener('change', async () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        const incoming = new Set<string>(Array.isArray(parsed) ? parsed : parsed.ids || []);
        incoming.forEach((id) => set.add(id));
        writeSet(key, set);
        syncCheckboxes();
      } catch { /* ignore invalid */ }
    });

    root.querySelector('[data-clear-all]')?.addEventListener('click', () => {
      set.clear();
      writeSet(key, set);
      syncCheckboxes();
    });
  });
}

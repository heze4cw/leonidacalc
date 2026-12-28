export function initTableFilters() {
  document.querySelectorAll<HTMLElement>('[data-table-root]').forEach((root) => {
    const rows = Array.from(root.querySelectorAll<HTMLTableRowElement>('tbody tr'));
    const count = root.querySelector<HTMLElement>('[data-table-count]');
    const search = root.querySelector<HTMLInputElement>('[data-table-search]');
    const selects = Array.from(root.querySelectorAll<HTMLSelectElement>('[data-table-select]'));

    const apply = () => {
      const q = (search?.value || '').trim().toLowerCase();
      let shown = 0;
      rows.forEach((row) => {
        let ok = (!q || (row.dataset.search || row.textContent || '').toLowerCase().includes(q));
        if (ok) {
          for (const sel of selects) {
            const val = sel.value;
            const key = sel.dataset.tableSelect;
            if (val && key && row.dataset[key] !== val) { ok = false; break; }
          }
        }
        row.classList.toggle('hidden', !ok);
        if (ok) shown++;
      });
      if (count) count.textContent = `${shown} / ${rows.length}`;
    };

    search?.addEventListener('input', apply);
    selects.forEach((sel) => sel.addEventListener('change', apply));
    apply();

    root.querySelectorAll<HTMLButtonElement>('[data-sort-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.sortBtn || '';
        const dir = btn.dataset.dir === 'asc' ? 'desc' : 'asc';
        btn.dataset.dir = dir;
        const tbody = root.querySelector('tbody');
        if (!tbody) return;
        const sorted = [...rows].sort((a, b) => {
          const av = a.dataset[key] ?? a.textContent ?? '';
          const bv = b.dataset[key] ?? b.textContent ?? '';
          const an = Number(av), bn = Number(bv);
          const cmp = (!Number.isNaN(an) && !Number.isNaN(bn)) ? an - bn : av.localeCompare(bv);
          return dir === 'asc' ? cmp : -cmp;
        });
        sorted.forEach((r) => tbody.appendChild(r));
      });
    });
  });
}

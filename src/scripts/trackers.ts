export function initTrackers() {
  document.querySelectorAll<HTMLElement>('[data-checklist-root]').forEach((root) => {
    root.querySelector('[data-track-all]')?.addEventListener('click', () => {
      const boxes = Array.from(root.querySelectorAll<HTMLInputElement>('[data-track-id]'));
      const allChecked = boxes.every((b) => b.checked);
      boxes.forEach((b) => {
        b.checked = !allChecked;
        b.dispatchEvent(new Event('change', { bubbles: true }));
      });
    });
    root.querySelector('[data-track-cat]')?.addEventListener('change', (e) => {
      const val = (e.target as HTMLSelectElement).value;
      root.querySelectorAll<HTMLElement>('[data-item-cat]').forEach((el) => {
        el.classList.toggle('hidden', !!val && el.dataset.itemCat !== val);
      });
    });
  });
}

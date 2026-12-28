export function initKeySwitchers() {
  document.querySelectorAll<HTMLElement>('[data-key-switcher]').forEach((root) => {
    root.querySelectorAll<HTMLButtonElement>('[data-platform-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.platformBtn;
        root.querySelectorAll('[data-platform-btn]').forEach((b) => b.classList.toggle('is-active', b === btn));
        root.querySelectorAll('[data-platform-panel]').forEach((panel) => {
          panel.classList.toggle('hidden', (panel as HTMLElement).dataset.platformPanel !== p);
        });
      });
    });
  });
}

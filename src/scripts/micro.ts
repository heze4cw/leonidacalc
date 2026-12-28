export function initMicroCalculators() {
  const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
  document.querySelectorAll<HTMLElement>('[data-micro]').forEach((root) => {
    const price = Number(root.dataset.price || 0);
    if (root.dataset.micro === 'money-run') {
      const rate = root.querySelector<HTMLInputElement>('[data-micro-rate]')!;
      const hoursDay = root.querySelector<HTMLInputElement>('[data-micro-hours]')!;
      const calc = () => {
        const r = Math.max(1, Number(rate.value) || 1);
        const h = price / r;
        const d = h / Math.max(0.5, Number(hoursDay.value) || 1);
        const eh = root.querySelector<HTMLElement>('[data-micro-out-hours]');
        const ed = root.querySelector<HTMLElement>('[data-micro-out-days]');
        if (eh) eh.textContent = h.toFixed(1);
        if (ed) ed.textContent = d.toFixed(1);
      };
      [rate, hoursDay].forEach((el) => el?.addEventListener('input', calc));
      calc();
    }
    if (root.dataset.micro === 'buyout') {
      const income = root.querySelector<HTMLInputElement>('[data-micro-income]')!;
      const cash = root.querySelector<HTMLInputElement>('[data-micro-cash]')!;
      const calc = () => {
        const inc = Math.max(1, Number(income.value) || 1);
        const rem = Math.max(0, price - Number(cash.value || 0));
        const eh = root.querySelector<HTMLElement>('[data-micro-out-roi]');
        const er = root.querySelector<HTMLElement>('[data-micro-out-rem]');
        if (eh) eh.textContent = `${Math.round(price / inc)} h`;
        if (er) er.textContent = `$${fmt(rem)}`;
      };
      [income, cash].forEach((el) => el?.addEventListener('input', calc));
      calc();
    }
  });
}

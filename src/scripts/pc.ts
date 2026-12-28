import hardware from '../data/pc_hardware.json';
import mods from '../data/pc_mods.json';

const setText = (root: HTMLElement, sel: string, v: string) => {
  const el = root.querySelector<HTMLElement>(sel);
  if (el) el.textContent = v;
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function initPc() {
  document.querySelectorAll<HTMLElement>('[data-pc="optimizer"]').forEach((root) => {
    const cpu = root.querySelector<HTMLSelectElement>('[data-cpu]')!;
    const gpu = root.querySelector<HTMLSelectElement>('[data-gpu]')!;
    const ram = root.querySelector<HTMLSelectElement>('[data-ram]')!;
    const res = root.querySelector<HTMLSelectElement>('[data-res]')!;
    const target = root.querySelector<HTMLInputElement>('[data-target-fps]')!;

    const calc = () => {
      const c = hardware.cpus.find((x) => x.id === cpu.value) || hardware.cpus[0];
      const g = hardware.gpus.find((x) => x.id === gpu.value) || hardware.gpus[0];
      const r = hardware.resolutions.find((x) => x.id === res.value) || hardware.resolutions[0];
      const ramGb = Number(ram.value);
      const bottleneck = Math.min(c.score, g.score);
      const gpuBound = g.score < c.score;
      const resFactor = Math.sqrt((r.width * r.height) / (1920 * 1080));
      const baseFps = (bottleneck * 0.95) / (resFactor * (gpuBound ? 1 : 1.05));
      const wanted = Number(target.value) || 60;
      const margin = 1.05;

      // Preset ceiling by GPU tier and resolution: avoids recommending Ultra on a
      // mid-tier card or Low on a high-tier card at 1080p/60.
      const CEILING: Record<string, Record<string, number>> = {
        '1080p': { Entry: 0, Mid: 1, High: 2, Enthusiast: 3 },
        '1440p': { Entry: 0, Mid: 1, High: 2, Enthusiast: 3 },
        '4K': { Entry: 0, Mid: 0, High: 1, Enthusiast: 2 },
      };
      const ceiling = CEILING[r.id]?.[g.tier] ?? 1;
      const presets = hardware.presets;
      const upscales = hardware.upscaleLevels;

      // Prefer the highest visual tier that can meet the target with minimal upscaling.
      const pick = (maxUpscale: number): [number, number] | null => {
        for (let pi = ceiling; pi >= 0; pi--) {
          for (let ui = 0; ui <= maxUpscale; ui++) {
            const fps = (baseFps / presets[pi].factor) * upscales[ui].factor;
            if (fps >= wanted * margin) return [pi, ui];
          }
        }
        return null;
      };
      const found = pick(2) || pick(3);
      const [pIdx, uIdx] = found || [0, 3];
      const preset = presets[pIdx];
      const upscale = upscales[uIdx];
      const estimated = Math.round((baseFps / preset.factor) * upscale.factor);
      const vramBase = 4 * resFactor;
      const vram = vramBase * preset.vramFactor * (upscale.labelKey === 'upscale_off' ? 1 : 0.88);
      const safeVram = vram <= g.vramGb;

      const label = (key: string) => root.dataset[key.replace(/_([a-z])/g, (_, ch: string) => cap(ch))] || key;
      setText(root, '[data-out-preset]', label(preset.labelKey));
      setText(root, '[data-out-upscale]', label(upscale.labelKey));
      setText(root, '[data-out-shadows]', label(preset.labelKey));
      setText(root, '[data-out-vram]', `${vram.toFixed(1)} / ${g.vramGb} GB`);
      setText(root, '[data-out-fps]', `${estimated}`);
      setText(root, '[data-out-bottleneck]', gpuBound ? 'GPU' : 'CPU');
      setText(root, '[data-out-ram]', `${ramGb} GB`);
      const warn = root.querySelector<HTMLElement>('[data-vram-warn]');
      if (warn) warn.classList.toggle('hidden', safeVram);
      const targetWarn = root.querySelector<HTMLElement>('[data-target-warn]');
      if (targetWarn) targetWarn.classList.toggle('hidden', Boolean(found));
      const bar = root.querySelector<HTMLElement>('[data-out-bar]');
      if (bar) bar.style.width = `${Math.min(100, Math.round((estimated / Math.max(1, wanted)) * 100))}%`;
    };
    [cpu, gpu, ram, res, target].forEach((el) => {
      el?.addEventListener('change', calc);
      el?.addEventListener('input', calc);
    });
    calc();
  });

  document.querySelectorAll<HTMLElement>('[data-pc="mod-planner"]').forEach((root) => {
    const boxes = Array.from(root.querySelectorAll<HTMLInputElement>('[data-mod-id]'));
    const byId = Object.fromEntries(mods.items.map((m) => [m.slug, m]));
    const calc = () => {
      const chosen = boxes.filter((b) => b.checked).map((b) => b.dataset.modId || '');
      const chosenMods = chosen.map((id) => byId[id]).filter(Boolean);
      const conflicts: string[] = [];
      const seenFiles = new Map<string, string[]>();
      chosenMods.forEach((m) => {
        m.replaces.forEach((f) => {
          const list = seenFiles.get(f) || [];
          list.push(m.name);
          seenFiles.set(f, list);
        });
        if (m.conflictsWith.some((c) => chosen.includes(c))) conflicts.push(m.name);
      });
      const fileConflicts = [...seenFiles.values()].filter((l) => l.length > 1);
      const offlineOnly = chosenMods.filter((m) => !m.onlineSafe);
      setText(root, '[data-mod-selected]', `${chosen.length}`);
      setText(root, '[data-mod-conflicts]', `${fileConflicts.length + conflicts.length}`);
      setText(root, '[data-mod-online]', offlineOnly.length ? `${offlineOnly.length}` : '0');
      const box = root.querySelector<HTMLElement>('[data-mod-report]');
      if (box) {
        box.innerHTML = [
          ...fileConflicts.map((l) => `<div class="text-[#FF2A85]">⚠ ${l.join(' · ')}</div>`),
          ...conflicts.map((n) => `<div class="text-[#FF2A85]">⚠ ${n}</div>`),
          ...(fileConflicts.length + conflicts.length === 0 ? [`<div class="text-[#00F0FF]">${root.dataset.noConflict || ''}</div>`] : []),
        ].join('');
      }
      boxes.forEach((b) => b.closest('[data-mod-card]')?.classList.toggle('is-conflict',
        conflicts.includes(byId[b.dataset.modId || '']?.name || '') ||
        fileConflicts.some((l) => l.includes(byId[b.dataset.modId || '']?.name || ''))));
    };
    boxes.forEach((b) => b.addEventListener('change', calc));
    calc();
  });
}

export type Platform = 'ps5' | 'xbox' | 'pc';

const PS5_COLORS: Record<string, string> = {
  '△': '#00E28B', '○': '#FF4D6D', '×': '#4DA3FF', '□': '#FF7AC6',
  '↑': '#E5EEF7', '↓': '#E5EEF7', '←': '#E5EEF7', '→': '#E5EEF7',
};
const XBOX_COLORS: Record<string, string> = {
  Y: '#F5C518', B: '#FF4757', A: '#2ED573', X: '#1E90FF',
};

export function keySvg(token: string, platform: Platform): string {
  const t = token.trim();
  if (platform === 'ps5') {
    const color = PS5_COLORS[t] || '#00F0FF';
    if (t === '△' || t === '○' || t === '×' || t === '□') {
      let shape = '';
      if (t === '△') shape = '<polygon points="20,5 35,33 5,33" fill="none" stroke="COLOR" stroke-width="3.4" stroke-linejoin="round"/>';
      if (t === '○') shape = '<circle cx="20" cy="20" r="14" fill="none" stroke="COLOR" stroke-width="3.4"/>';
      if (t === '×') shape = '<path d="M8 8 L32 32 M32 8 L8 32" stroke="COLOR" stroke-width="3.6" stroke-linecap="round"/>';
      if (t === '□') shape = '<rect x="6" y="6" width="28" height="28" rx="2" fill="none" stroke="COLOR" stroke-width="3.4"/>';
      return `<svg width="34" height="34" viewBox="0 0 40 40" role="img" aria-label="${t}">${shape.replace(/COLOR/g, color)}</svg>`;
    }
    if (['↑','↓','←','→'].includes(t)) {
      const rot = { '↑': 0, '→': 90, '↓': 180, '←': 270 }[t] || 0;
      return `<svg width="34" height="34" viewBox="0 0 40 40" role="img" aria-label="${t}"><g transform="rotate(${rot} 20 20)"><path d="M20 7 L29 17 L23 17 L23 32 L17 32 L17 17 L11 17 Z" fill="${color}"/></g></svg>`;
    }
    return `<svg width="40" height="34" viewBox="0 0 48 40" role="img" aria-label="${t}"><rect x="2" y="9" width="44" height="22" rx="9" fill="#1E293B" stroke="#475569" stroke-width="1.5"/><text x="24" y="24" text-anchor="middle" fill="#E5EEF7" font-size="12" font-weight="700" font-family="sans-serif">${t}</text></svg>`;
  }
  if (platform === 'xbox') {
    const color = XBOX_COLORS[t] || '#00F0FF';
    if (XBOX_COLORS[t]) {
      return `<svg width="34" height="34" viewBox="0 0 40 40" role="img" aria-label="${t}"><circle cx="20" cy="20" r="16" fill="#0F172A" stroke="#334155" stroke-width="1.5"/><circle cx="20" cy="20" r="12.5" fill="${color}"/><text x="20" y="25" text-anchor="middle" fill="#061019" font-size="15" font-weight="900" font-family="sans-serif">${t}</text></svg>`;
    }
    if (['↑','↓','←','→'].includes(t)) {
      const rot = { '↑': 0, '→': 90, '↓': 180, '←': 270 }[t] || 0;
      return `<svg width="34" height="34" viewBox="0 0 40 40" role="img" aria-label="${t}"><g transform="rotate(${rot} 20 20)"><path d="M20 7 L29 17 L23 17 L23 32 L17 32 L17 17 L11 17 Z" fill="#E5EEF7"/></g></svg>`;
    }
    return `<svg width="40" height="34" viewBox="0 0 48 40" role="img" aria-label="${t}"><rect x="2" y="9" width="44" height="22" rx="9" fill="#1E293B" stroke="#475569" stroke-width="1.5"/><text x="24" y="24" text-anchor="middle" fill="#E5EEF7" font-size="11" font-weight="700" font-family="sans-serif">${t}</text></svg>`;
  }
  return `<svg width="34" height="34" viewBox="0 0 40 40" role="img" aria-label="${t}"><rect x="2" y="4" width="36" height="30" rx="5" fill="#0F172A" stroke="#00F0FF" stroke-width="1.6"/><text x="20" y="25" text-anchor="middle" fill="#00F0FF" font-size="15" font-weight="700" font-family="sans-serif">${t}</text></svg>`;
}

export function keySequenceSvg(sequence: string, platform: Platform): string {
  return sequence.split(' ').filter(Boolean).map((token) => keySvg(token, platform)).join('');
}

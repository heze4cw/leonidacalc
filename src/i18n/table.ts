import { LOCALES, type Locale } from './index';

export type LocaleTable = Record<string, Record<Locale, string>>;

/**
 * Pipe-delimited i18n rows:
 * - 9 columns: `key | en | de | fr | es | it | pt-br | ja | ko`
 * - 8 columns: `key | de | fr | es | it | pt-br | ja | ko` (English value = key)
 */
export function parseTable(raw: string): LocaleTable {
  const out: LocaleTable = {};
  for (const line of raw.trim().split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const cells = trimmed.split('|').map((s) => s.trim());
    if (cells.length === LOCALES.length + 1) {
      const [key, ...values] = cells;
      out[key] = Object.fromEntries(LOCALES.map((loc, i) => [loc, values[i]])) as Record<Locale, string>;
    } else if (cells.length === LOCALES.length) {
      const [key, de, fr, es, it, ptbr, ja, ko] = cells;
      out[key] = { en: key, de, fr, es, it, 'pt-br': ptbr, ja, ko };
    } else {
      throw new Error(`i18n row must have 8 or 9 columns: ${trimmed.slice(0, 80)}`);
    }
  }
  return out;
}

export function tr(table: LocaleTable, key: string, locale: Locale): string {
  return table[key]?.[locale] ?? table[key]?.en ?? key;
}

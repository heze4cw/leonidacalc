import en from '../i18n/en.json';
import de from '../i18n/de.json';
import fr from '../i18n/fr.json';
import es from '../i18n/es.json';
import it from '../i18n/it.json';
import ptBr from '../i18n/pt-br.json';
import ja from '../i18n/ja.json';
import ko from '../i18n/ko.json';
import type { Locale } from '../i18n/index';

export interface ProductItem {
  title: string;
  spec: string;
  query: string;
}

export interface LocaleDict {
  locale: string;
  searchPlaceholder: string;
  footerDisclaimer: string;
  officialConfirmed: string;
  modelEstimate: string;
  pendingOfficial: string;
  pendingOfficialSpecs: string;
  sourceRockstarOfficial: string;
  simulatorNotice: string;
  pendingNotice: string;
  noEntries: string;
  hubFilterPlaceholder: string;
  hubQuickLabel: string;
  hubAnalysisTitle: string;
  hubFaqTitle: string;
  hubTableHeaders: string[];
  hub: Record<string, {
    lead: string;
    sections: { h: string; p: string }[];
    faq: { q: string; a: string }[];
  }>;
  affiliate: {
    title: string;
    subtitle: string;
    cta: string;
    disclosure: string;
    sponsored: string;
    pc: ProductItem[];
    general: ProductItem[];
  };
}

export const LOCALE_JSON: Record<Locale, LocaleDict> = {
  en, de, fr, es, it, 'pt-br': ptBr, ja, ko,
};

/** Dynamic Amazon search link with the site-wide associates tracking tag. */
export const AFFILIATE_TAG = 'safebowlpet-20';
export function amazonSearchUrl(query: string): string {
  return `https://amazon.com/s?k=${encodeURIComponent(query)}&tag=${AFFILIATE_TAG}`;
}

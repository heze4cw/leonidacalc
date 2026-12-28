/**
 * Tool-level editorial content (8 locales × 7 tools) and localized tool UI labels.
 * Source of truth: src/data/tool-editorial.json. Every numeric example in that file
 * is recomputed against the live formulas by scripts/verify-tool-examples.mjs.
 */
import raw from '../data/tool-editorial.json';
import type { Locale } from '../i18n/index';
import { LAST_VERIFIED, localizedPatch, localizedPath } from '../i18n/index';
import { UI } from '../i18n/ui';
import { STRINGS } from './strings';
import { levelLabel } from './verification';
import type { VerificationLevel } from './verification';

export interface ToolExample { title: string; result: string; }
export interface ToolFaq { q: string; a: string; }
export interface ToolEditorial {
  route: string;
  lead: string;
  formula: string;
  assumptions: string;
  examples: ToolExample[];
  faq: ToolFaq[];
  // Localized UI labels used by tool views
  exampleButton: string;
  resetButton: string;
  primaryLabel: string;
  secondaryLabel: string;
  rpmAssumption: string;
  hourUnit: string;
  formulaNote: string;
  examplesTitle: string;
  capsuleTitle: string;
  relatedTitle: string;
  faqTitle: string;
  sourceLinks: ToolLink[];
  lastVerified: string;
  verifiedPatch: string;
  statusLabel: string;
  toolLabel: string;
  inputsLabel: string;
  formulaLabel: string;
  sourceLinksLabel: string;
}

export interface ToolLink { label: string; href: string; }

interface ToolUiLabels {
  exampleButton: string;
  resetButton: string;
  primaryLabel: string;
  secondaryLabel: string;
  rpmAssumption: string;
  hourUnit: string;
  formulaNote: string;
  examplesTitle: string;
  capsuleTitle: string;
  relatedTitle: string;
  faqTitle: string;
  sourceLabel: string;
  databaseLabel: string;
  methodologyLabel: string;
  toolLabel: string;
  inputsLabel: string;
  formulaLabel: string;
  sourceLinksLabel: string;
}

const UI_LABELS: Record<Locale, ToolUiLabels> = {
  en: {
    exampleButton: 'Load Example', resetButton: 'Reset',
    primaryLabel: 'Primary weapon', secondaryLabel: 'Secondary weapon',
    rpmAssumption: 'Fire rate assumption (RPM)', hourUnit: 'hour',
    formulaNote: 'Damage rating × 10 × RPM/60 × Π(attachment modifiers)',
    examplesTitle: 'Worked examples', capsuleTitle: 'Citable tool summary',
    relatedTitle: 'Related tools & database', faqTitle: 'Tool-specific FAQ',
    sourceLabel: 'Community source', databaseLabel: 'Weapon database',
    methodologyLabel: 'Verification & changelog',
    toolLabel: 'Tool', inputsLabel: 'Inputs', formulaLabel: 'Formula', sourceLinksLabel: 'Source links',
  },
  de: {
    exampleButton: 'Beispiel laden', resetButton: 'Zurücksetzen',
    primaryLabel: 'Primärwaffe', secondaryLabel: 'Sekundärwaffe',
    rpmAssumption: 'Feuerraten-Annahme (RPM)', hourUnit: 'Stunde',
    formulaNote: 'Schadenswert × 10 × RPM/60 × Π(Modifikatoren)',
    examplesTitle: 'Rechenbeispiele', capsuleTitle: 'Zitierbare Werkzeug-Zusammenfassung',
    relatedTitle: 'Verwandte Rechner & Datenbank', faqTitle: 'FAQ zu diesem Tool',
    sourceLabel: 'Community-Quelle', databaseLabel: 'Waffendatenbank',
    methodologyLabel: 'Prüfung & Änderungsverlauf',
    toolLabel: 'Werkzeug', inputsLabel: 'Eingaben', formulaLabel: 'Formel', sourceLinksLabel: 'Quelllinks',
  },
  fr: {
    exampleButton: 'Charger un exemple', resetButton: 'Réinitialiser',
    primaryLabel: 'Arme principale', secondaryLabel: 'Arme secondaire',
    rpmAssumption: 'Hypothèse de cadence (RPM)', hourUnit: 'heure',
    formulaNote: 'Note de dégâts × 10 × RPM/60 × Π(modificateurs)',
    examplesTitle: 'Exemples calculés', capsuleTitle: 'Résumé citables de l’outil',
    relatedTitle: 'Outils et base de données associés', faqTitle: 'FAQ spécifique à cet outil',
    sourceLabel: 'Source communautaire', databaseLabel: 'Base des armes',
    methodologyLabel: 'Vérification et journal des modifications',
    toolLabel: 'Outil', inputsLabel: 'Entrées', formulaLabel: 'Formule', sourceLinksLabel: 'Liens sources',
  },
  es: {
    exampleButton: 'Cargar ejemplo', resetButton: 'Restablecer',
    primaryLabel: 'Arma principal', secondaryLabel: 'Arma secundaria',
    rpmAssumption: 'Supuesto de cadencia (RPM)', hourUnit: 'hora',
    formulaNote: 'Valor de daño × 10 × RPM/60 × Π(modificadores)',
    examplesTitle: 'Ejemplos calculados', capsuleTitle: 'Resumen citables de la herramienta',
    relatedTitle: 'Herramientas y base de datos relacionadas', faqTitle: 'Preguntas específicas de esta herramienta',
    sourceLabel: 'Fuente comunitaria', databaseLabel: 'Base de armas',
    methodologyLabel: 'Verificación y registro de cambios',
    toolLabel: 'Herramienta', inputsLabel: 'Entradas', formulaLabel: 'Fórmula', sourceLinksLabel: 'Enlaces de origen',
  },
  it: {
    exampleButton: 'Carica esempio', resetButton: 'Reimposta',
    primaryLabel: 'Arma primaria', secondaryLabel: 'Arma secondaria',
    rpmAssumption: 'Ipotesi cadenza (RPM)', hourUnit: 'ora',
    formulaNote: 'Valore danno × 10 × RPM/60 × Π(modificatori)',
    examplesTitle: 'Esempi calcolati', capsuleTitle: 'Sintesi citabile dello strumento',
    relatedTitle: 'Strumenti e database correlati', faqTitle: 'FAQ specifiche di questo strumento',
    sourceLabel: 'Fonte comunitaria', databaseLabel: 'Database armi',
    methodologyLabel: 'Verifica e registro modifiche',
    toolLabel: 'Strumento', inputsLabel: 'Input', formulaLabel: 'Formula', sourceLinksLabel: 'Link alle fonti',
  },
  'pt-br': {
    exampleButton: 'Carregar exemplo', resetButton: 'Redefinir',
    primaryLabel: 'Arma principal', secondaryLabel: 'Arma secundária',
    rpmAssumption: 'Suposição de cadência (RPM)', hourUnit: 'hora',
    formulaNote: 'Nota de dano × 10 × RPM/60 × Π(modificadores)',
    examplesTitle: 'Exemplos calculados', capsuleTitle: 'Resumo citável da ferramenta',
    relatedTitle: 'Ferramentas e banco de dados relacionados', faqTitle: 'FAQ específica desta ferramenta',
    sourceLabel: 'Fonte da comunidade', databaseLabel: 'Banco de armas',
    methodologyLabel: 'Verificação e histórico de alterações',
    toolLabel: 'Ferramenta', inputsLabel: 'Entradas', formulaLabel: 'Fórmula', sourceLinksLabel: 'Links de origem',
  },
  ja: {
    exampleButton: '例を読み込む', resetButton: 'リセット',
    primaryLabel: 'メイン武器', secondaryLabel: 'サブ武器',
    rpmAssumption: '発射速度の仮定 (RPM)', hourUnit: '時間',
    formulaNote: 'ダメージ評価 × 10 × RPM/60 × Π(倍率)',
    examplesTitle: '計算例', capsuleTitle: '引用可能なツール要約',
    relatedTitle: '関連ツールとデータベース', faqTitle: 'このツール専用 FAQ',
    sourceLabel: 'コミュニティ出典', databaseLabel: '武器データベース',
    methodologyLabel: '検証方法と変更履歴',
    toolLabel: 'ツール', inputsLabel: '入力', formulaLabel: '計算式', sourceLinksLabel: '出典リンク',
  },
  ko: {
    exampleButton: '예시 불러오기', resetButton: '초기화',
    primaryLabel: '주무기', secondaryLabel: '보조 무기',
    rpmAssumption: '발사 속도 가정 (RPM)', hourUnit: '시간',
    formulaNote: '데미지 평가 × 10 × RPM/60 × Π(계수)',
    examplesTitle: '계산 예시', capsuleTitle: '인용 가능한 도구 요약',
    relatedTitle: '관련 도구 및 데이터베이스', faqTitle: '이 도구 전용 FAQ',
    sourceLabel: '커뮤니티 출처', databaseLabel: '무기 데이터베이스',
    methodologyLabel: '검증 방법 및 변경 이력',
    toolLabel: '도구', inputsLabel: '입력', formulaLabel: '계산식', sourceLinksLabel: '출처 링크',
  },
};

const RELATED: Record<string, string[]> = {
  'tools/loadout-calculator': ['tools/tuning-cost-calculator', 'tools/money-per-hour', 'tools/heist-splitter', 'database/weapons'],
  'tools/money-per-hour': ['tools/heist-splitter', 'tools/session-route-planner', 'tools/loadout-calculator', 'guides/fastest-ways-to-make-money'],
  'tools/heist-splitter': ['tools/money-per-hour', 'tools/session-route-planner', 'guides/fastest-ways-to-make-money', 'database/properties-businesses'],
  'tools/tuning-cost-calculator': ['tools/loadout-calculator', 'tools/money-per-hour', 'database/vehicles', 'guides/map-regions-overview'],
  'tools/session-route-planner': ['tools/money-per-hour', 'tools/leonida-atlas', 'tools/cheat-pad', 'trackers/collectibles'],
  'tools/leonida-atlas': ['tools/session-route-planner', 'trackers/collectibles', 'guides/map-regions-overview', 'database/vehicles'],
  'tools/cheat-pad': ['tools/leonida-atlas', 'trackers/trophies-achievements', 'trackers/collectibles', 'guides/cheats-trophies-rules'],
};

const STATUS: Record<string, VerificationLevel> = {
  'tools/loadout-calculator': 'Model Estimate',
  'tools/money-per-hour': 'Model Estimate',
  'tools/heist-splitter': 'Model Estimate',
  'tools/tuning-cost-calculator': 'Model Estimate',
  'tools/session-route-planner': 'Model Estimate',
  'tools/leonida-atlas': 'Community Verified',
  'tools/cheat-pad': 'Community Verified',
};

const DATASET: Record<string, { label: string; hrefKey: string }> = {
  'tools/loadout-calculator': { label: 'weapons', hrefKey: 'database/weapons' },
  'tools/tuning-cost-calculator': { label: 'vehicles', hrefKey: 'database/vehicles' },
  'tools/heist-splitter': { label: 'money guide', hrefKey: 'guides/fastest-ways-to-make-money' },
  'tools/session-route-planner': { label: 'collectibles', hrefKey: 'trackers/collectibles' },
  'tools/leonida-atlas': { label: 'map regions', hrefKey: 'guides/map-regions-overview' },
  'tools/cheat-pad': { label: 'cheats & trophies', hrefKey: 'guides/cheats-trophies-rules' },
  'tools/money-per-hour': { label: 'money guide', hrefKey: 'guides/fastest-ways-to-make-money' },
};

export const TOOL_ROUTES = Object.keys(RELATED);

export function toolEditorial(locale: Locale, route: string): ToolEditorial {
  const l = UI_LABELS[locale];
  const table = (raw as Record<string, Record<string, { lead: string; formula: string; assumptions: string; examples: ToolExample[]; faq: ToolFaq[] }>>)[locale]
    || (raw as Record<string, Record<string, { lead: string; formula: string; assumptions: string; examples: ToolExample[]; faq: ToolFaq[] }>>).en;
  const entry = table[route] || table['tools/money-per-hour'];
  const status = STATUS[route] || 'Model Estimate';
  const dataset = DATASET[route] || DATASET['tools/money-per-hour'];
  const relations = RELATED[route] || RELATED['tools/money-per-hour'];
  const sourceLinks: ToolLink[] = [
    { label: `${l.databaseLabel}: ${dataset.label}`, href: localizedPath(dataset.hrefKey, locale) },
    { label: l.methodologyLabel, href: localizedPath('methodology', locale) },
  ];
  return {
    route,
    lead: entry.lead,
    formula: entry.formula,
    assumptions: entry.assumptions,
    examples: entry.examples,
    faq: entry.faq,
    ...l,
    statusLabel: levelLabel(status, locale),
    lastVerified: LAST_VERIFIED,
    verifiedPatch: localizedPatch(locale),
    sourceLinks,
  };
}

/** Internal related links for tool pages, localized. */
export function toolRelatedLinks(locale: Locale, route: string, names: Record<string, string>): ToolLink[] {
  return (RELATED[route] || RELATED['tools/money-per-hour'])
    .filter((r) => names[r])
    .map((r) => ({ label: names[r], href: localizedPath(r, locale) }));
}

export function toolSummaryFacts(locale: Locale, route: string): { label: string; value: string }[] {
  const s = STRINGS[locale];
  const status = STATUS[route] || 'Model Estimate';
  return [
    { label: s.verificationLegend, value: levelLabel(status, locale) },
    { label: UI[locale].lastVerified, value: LAST_VERIFIED },
    { label: UI[locale].verifiedPatch, value: localizedPatch(locale) },
  ];
}

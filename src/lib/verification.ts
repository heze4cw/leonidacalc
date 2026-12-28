/**
 * Single source of truth for verification labels across the whole site.
 * Five mutually exclusive levels — every table, capsule and card uses this enum,
 * so a page can never claim "Official Confirmed" in one place and "Model Estimate" in another.
 */
import type { LocaleDict } from './locale-json';
import type { Locale } from '../i18n/index';

export type VerificationLevel =
  | 'Official Confirmed'
  | 'Community Verified'
  | 'In-Game Tested'
  | 'Model Estimate'
  | 'Pending';

export const VERIFICATION_LEVELS: VerificationLevel[] = [
  'Official Confirmed',
  'Community Verified',
  'In-Game Tested',
  'Model Estimate',
  'Pending',
];

export const LEVEL_KEY: Record<VerificationLevel, 'official' | 'community' | 'ingame' | 'estimate' | 'pending'> = {
  'Official Confirmed': 'official',
  'Community Verified': 'community',
  'In-Game Tested': 'ingame',
  'Model Estimate': 'estimate',
  'Pending': 'pending',
};

export const LEVEL_BADGE: Record<VerificationLevel, string> = {
  'Official Confirmed': 'border-[#2ED573]/40 bg-[#2ED573]/10 text-[#2ED573]',
  'Community Verified': 'border-[#00F0FF]/40 bg-[#00F0FF]/10 text-[#00F0FF]',
  'In-Game Tested': 'border-[#A855F7]/40 bg-[#A855F7]/10 text-[#C084FC]',
  'Model Estimate': 'border-[#FF2A85]/40 bg-[#FF2A85]/10 text-[#FF2A85]',
  'Pending': 'border-[#F5C518]/40 bg-[#F5C518]/10 text-[#F5C518]',
};

const LABELS: Record<Locale, Record<'official' | 'community' | 'ingame' | 'estimate' | 'pending', string>> = {
  en: { official: 'Official Confirmed', community: 'Community Verified', ingame: 'In-Game Tested', estimate: 'Model Estimate', pending: 'Pending Announcement' },
  de: { official: 'Offiziell bestätigt', community: 'Community-verifiziert', ingame: 'Im Spiel getestet', estimate: 'Modellschätzung', pending: 'Ausstehende Ankündigung' },
  fr: { official: 'Confirmé officiellement', community: 'Vérifié par la communauté', ingame: 'Testé en jeu', estimate: 'Estimation modèle', pending: 'Annonce en attente' },
  es: { official: 'Confirmado oficialmente', community: 'Verificado por la comunidad', ingame: 'Probado en juego', estimate: 'Estimación del modelo', pending: 'Anuncio pendiente' },
  it: { official: 'Confermato ufficialmente', community: 'Verificato dalla community', ingame: 'Testato in gioco', estimate: 'Stima del modello', pending: 'Annuncio in attesa' },
  'pt-br': { official: 'Confirmado oficialmente', community: 'Verificado pela comunidade', ingame: 'Testado no jogo', estimate: 'Estimativa do modelo', pending: 'Anúncio pendente' },
  ja: { official: '公式確認済み', community: 'コミュニティ検証済み', ingame: 'ゲーム内実測', estimate: 'モデル推定値', pending: '公式発表待ち' },
  ko: { official: '공식 확인됨', community: '커뮤니티 검증됨', ingame: '게임 내 실측', estimate: '모델 추정치', pending: '공식 발표 대기' },
};

export function levelLabel(level: VerificationLevel, locale: Locale, _L?: LocaleDict): string {
  return LABELS[locale][LEVEL_KEY[level]];
}

export function normalizeLevel(value: string | null | undefined): VerificationLevel {
  if (!value) return 'Pending';
  const v = value.toLowerCase();
  if (v.includes('official')) return 'Official Confirmed';
  if (v.includes('in-game') || v.includes('ingame')) return 'In-Game Tested';
  if (v.includes('community')) return 'Community Verified';
  if (v.includes('model') || v.includes('estimate')) return 'Model Estimate';
  return 'Pending';
}

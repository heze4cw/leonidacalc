/** Remove all fabricated counts and update i18n strings to official-first wording. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const I18N = path.join(ROOT, 'src', 'i18n');
const read = (f) => fs.readFileSync(path.join(I18N, f), 'utf8');
const write = (f, s) => fs.writeFileSync(path.join(I18N, f), s, 'utf8');

// ─── pages.ts ───────────────────────────────────────────────────────────────
let pages = read('pages.ts');
const PAGE_RULES = {
  en: [
    ["'Cheat Code Pad (61 Codes)'", "'Cheat Code Pad (Pending Official Rockstar Announcement)'"],
    ["'Vehicle Database (289 Named Vehicles)'", "'Vehicle Database (Official Confirmed Models)'"],
    ["'Weapon Database (145 Weapons)'", "'Weapon Database (Pending Official Announcement)'"],
    ["'Outfits & Apparel Database (202 Styles)'", "'Outfits & Apparel (Pending Official Announcement)'"],
    ["'Radio Stations & 742 Tracks'", "'Radio Stations & Official Soundtrack'"],
    ["'Official PC Settings Optimizer'", "'PC Settings Simulator (Pending Official Specs)'"],
    ["'PC Console Commands & Keybinds'", "'PC Console Commands & Keybinds (Pending Official Announcement)'"],
    ["'PC Release Specs & Status Tracker'", "'PC Release Status Tracker (Pending Official Specs)'"],
    ["'Mod Compatibility & Conflict Planner'", "'Mod Compatibility Planner (Pending Official PC Edition)'"],
    ["'Leonida Interactive Atlas & Coordinate Map'", "'Leonida Regions & Official Map Tracker'"],
    ["'Story Missions & Strangers Tracker'", "'Story & Characters (Official Confirmed Facts)'"],
    ["'100% Completion Checklist'", "'100% Completion Checklist (Official Facts Framework)'"],
    ["'Collectibles by Region Tracker'", "'Collectibles by Region (Pending Official Announcement)'"],
    ["'Secrets & Random Events Tracker'", "'Secrets & Random Events (Pending Official Announcement)'"],
    ["'Trophies & Achievements Tracker'", "'Trophies & Achievements (Pending Official Announcement)'"],
    ["'Wildlife & Animal Encyclopedia'", "'Wildlife & Animals (Official Imagery)'"],
    ["'Properties, Garages & Business ROI'", "'Properties & Businesses (Official Confirmed Locations)'"],
    ['{name} — free GTA 6 {tagline}. Community-verified figures, instant calculators and 8-language support. Estimated values pending official specs.',
     '{name} — free GTA 6 {tagline}. Rockstar-official facts, transparent calculators and 8-language support.'],
  ],
  de: [
    ["'Cheat-Code-Pad (61 Codes)'", "'Cheat-Code-Pad (Offizielle Rockstar-Ankündigung ausstehend)'"],
    ["'Fahrzeugdatenbank (289 Fahrzeuge)'", "'Fahrzeugdatenbank (Offiziell bestätigte Modelle)'"],
    ["'Waffendatenbank (145 Waffen)'", "'Waffendatenbank (Offizielle Ankündigung ausstehend)'"],
    ["'Outfits & Kleidung (202 Looks)'", "'Outfits & Kleidung (Offizielle Ankündigung ausstehend)'"],
    ["'Radiosender & 742 Titel'", "'Radiosender & Offizieller Soundtrack'"],
    ["'PC-Grafikeinstellungen-Optimierer'", "'PC-Einstellungen-Simulator (Offizielle Spezifikationen ausstehend)'"],
    ["'PC-Konsolenbefehle & Tastenkürzel'", "'PC-Konsolenbefehle & Tastenkürzel (Offizielle Ankündigung ausstehend)'"],
    ["'PC-Systemanforderungen & Release-Status'", "'PC-Release-Status (Offizielle Spezifikationen ausstehend)'"],
    ["'Mod-Kompatibilitäts- & Konfliktplaner'", "'Mod-Kompatibilitätsplaner (PC-Edition ausstehend)'"],
    ["'Leonida-Atlas & Interaktive Koordinatenkarte'", "'Leonida-Regionen & Offizieller Kartentracker'"],
    ["'Story-Missionen & Fremde-Tracker'", "'Story & Figuren (Offiziell bestätigte Fakten)'"],
    ["'100%-Komplettierungs-Checkliste'", "'100%-Checkliste (Rahmen offizieller Fakten)'"],
    ["'Sammelobjekte nach Region'", "'Sammelobjekte nach Region (Offizielle Ankündigung ausstehend)'"],
    ["'Geheimnisse & Zufallsereignisse'", "'Geheimnisse & Zufallsereignisse (Offizielle Ankündigung ausstehend)'"],
    ["'Trophäen & Erfolge-Tracker'", "'Trophäen & Erfolge (Offizielle Ankündigung ausstehend)'"],
    ["'Wildtier- & Tierlexikon'", "'Wildtiere & Tiere (Offizielle Bildaufnahmen)'"],
    ["'Immobilien, Garagen & Geschäfts-Amortisation'", "'Immobilien & Geschäfte (Offiziell bestätigte Orte)'"],
    ['{name} — kostenlose GTA 6 {tagline}. Community-geprüfte Werte, Sofortrechner und 8 Sprachen. Geschätzte Werte bis zu offiziellen Specs.',
     '{name} — kostenlose GTA 6 {tagline}. Offizielle Rockstar-Fakten, transparente Rechner und 8 Sprachen.'],
  ],
  fr: [
    ["'Pavé de codes de triche (61 codes)'", "'Pavé de codes (Annonce officielle Rockstar en attente)'"],
    ["'Base des véhicules (289 modèles)'", "'Base des véhicules (Modèles confirmés officiellement)'"],
    ["'Base des armes (145 armes)'", "'Base des armes (Annonce officielle en attente)'"],
    ["'Tenues & vêtements (202 styles)'", "'Tenues & vêtements (Annonce officielle en attente)'"],
    ["'Stations de radio & 742 titres'", "'Stations de radio & Bande originale officielle'"],
    ["'Optimiseur de réglages graphiques PC'", "'Simulateur de réglages PC (Spécifications officielles en attente)'"],
    ["'Commandes console PC & raccourcis clavier'", "'Commandes console PC & raccourcis (Annonce officielle en attente)'"],
    ["'Configuration PC & suivi de sortie'", "'Suivi de sortie PC (Spécifications officielles en attente)'"],
    ["'Planificateur de compatibilité & conflits de mods'", "'Planificateur de compatibilité des mods (Édition PC en attente)'"],
    ["'Atlas de Leonida & carte interactive'", "'Régions de Leonida & Suivi de carte officielle'"],
    ["'Suivi des missions & inconnus'", "'Histoire & personnages (Faits confirmés officiellement)'"],
    ["'Checklist de complétion à 100 %'", "'Checklist 100 % (Cadre de faits officiels)'"],
    ["'Objets collectables par région'", "'Objets collectables par région (Annonce officielle en attente)'"],
    ["'Secrets & événements aléatoires'", "'Secrets & événements (Annonce officielle en attente)'"],
    ["'Trophées & succès'", "'Trophées & succès (Annonce officielle en attente)'"],
    ["'Encyclopédie de la faune'", "'Faune & animaux (Images officielles)'"],
    ["'Biens, garages & rentabilité des commerces'", "'Biens & commerces (Lieux confirmés officiellement)'"],
    ['{name} — outil GTA 6 gratuit : {tagline}. Valeurs communautaires, calculs instantanés et 8 langues. Estimations en attente des specs officielles.',
     '{name} — outil GTA 6 gratuit : {tagline}. Faits officiels Rockstar, calculateurs transparents et 8 langues.'],
  ],
  es: [
    ["'Panel de Trucos (61 códigos)'", "'Panel de Trucos (Anuncio oficial de Rockstar pendiente)'"],
    ["'Base de Vehículos (289 modelos)'", "'Base de Vehículos (Modelos confirmados oficialmente)'"],
    ["'Base de Armas (145 armas)'", "'Base de Armas (Anuncio oficial pendiente)'"],
    ["'Atuendos y Ropa (202 estilos)'", "'Atuendos y Ropa (Anuncio oficial pendiente)'"],
    ["'Emisoras de Radio y 742 Canciones'", "'Emisoras de Radio y Banda Sonora Oficial'"],
    ["'Optimizador de Gráficos de la Edición PC'", "'Simulador de Ajustes PC (Especificaciones oficiales pendientes)'"],
    ["'Comandos de Consola y Atajos de PC'", "'Comandos de Consola y Atajos (Anuncio oficial pendiente)'"],
    ["'Requisitos PC y Estado de Lanzamiento'", "'Estado de Lanzamiento PC (Especificaciones oficiales pendientes)'"],
    ["'Planificador de Compatibilidad y Conflictos de Mods'", "'Planificador de Compatibilidad de Mods (Edición PC pendiente)'"],
    ["'Atlas de Leonida y Mapa Interactivo'", "'Regiones de Leonida y Mapa Oficial'"],
    ["'Misiones de Historia y Desconocidos'", "'Historia y Personajes (Hechos confirmados oficialmente)'"],
    ["'Lista de Completado al 100 %'", "'Lista al 100 % (Marco de hechos oficiales)'"],
    ["'Coleccionables por Región'", "'Coleccionables por Región (Anuncio oficial pendiente)'"],
    ["'Secretos y Eventos Aleatorios'", "'Secretos y Eventos (Anuncio oficial pendiente)'"],
    ["'Trofeos y Logros'", "'Trofeos y Logros (Anuncio oficial pendiente)'"],
    ["'Enciclopedia de Fauna Silvestre'", "'Fauna Silvestre (Imágenes oficiales)'"],
    ["'Propiedades, Garajes y Retorno de Negocios'", "'Propiedades y Negocios (Lugares confirmados oficialmente)'"],
    ['{name} — herramienta gratuita de GTA 6: {tagline}. Datos comunitarios, cálculos al instante y 8 idiomas. Cifras estimadas hasta datos oficiales.',
     '{name} — herramienta gratuita de GTA 6: {tagline}. Hechos oficiales de Rockstar, cálculos transparentes y 8 idiomas.'],
  ],
  it: [
    ["'Pannello Cheat (61 codici)'", "'Pannello Cheat (Annuncio ufficiale Rockstar in attesa)'"],
    ["'Database Veicoli (289 modelli)'", "'Database Veicoli (Modelli confermati ufficialmente)'"],
    ["'Database Armi (145 armi)'", "'Database Armi (Annuncio ufficiale in attesa)'"],
    ["'Outfit e Abbigliamento (202 look)'", "'Outfit e Abbigliamento (Annuncio ufficiale in attesa)'"],
    ["'Stazioni Radio e 742 Brani'", "'Stazioni Radio e Colonna Sonora Ufficiale'"],
    ["'Ottimizzatore Impostazioni Grafiche PC'", "'Simulatore Impostazioni PC (Specifiche ufficiali in attesa)'"],
    ["'Comandi Console e Scorciatoie PC'", "'Comandi Console e Scorciatoie (Annuncio ufficiale in attesa)'"],
    ["'Requisiti PC e Stato di Uscita'", "'Stato di Uscita PC (Specifiche ufficiali in attesa)'"],
    ["'Pianificatore Compatibilità e Conflitti Mod'", "'Pianificatore Compatibilità Mod (Edizione PC in attesa)'"],
    ["'Atlante di Leonida e Mappa Interattiva'", "'Regioni di Leonida e Mappa Ufficiale'"],
    ["'Missioni Storia e Sconosciuti'", "'Storia e Personaggi (Fatti confermati ufficialmente)'"],
    ["'Checklist Completamento al 100%'", "'Checklist 100% (Quadro di fatti ufficiali)'"],
    ["'Collezionabili per Regione'", "'Collezionabili per Regione (Annuncio ufficiale in attesa)'"],
    ["'Segreti ed Eventi Casuali'", "'Segreti ed Eventi (Annuncio ufficiale in attesa)'"],
    ["'Trofei e Obiettivi'", "'Trofei e Obiettivi (Annuncio ufficiale in attesa)'"],
    ["'Enciclopedia della Fauna'", "'Fauna e Animali (Immagini ufficiali)'"],
    ["'Immobili, Garages e Ritorno Attività'", "'Immobili e Attività (Luoghi confermati ufficialmente)'"],
    ['{name} — strumento GTA 6 gratuito: {tagline}. Dati community, calcoli istantanei e 8 lingue. Valori stimati in attesa delle specifiche ufficiali.',
     '{name} — strumento GTA 6 gratuito: {tagline}. Fatti ufficiali Rockstar, calcoli trasparenti e 8 lingue.'],
  ],
  'pt-br': [
    ["'Painel de Códigos (61 códigos)'", "'Painel de Códigos (Anúncio oficial da Rockstar pendente)'"],
    ["'Banco de Veículos (289 modelos)'", "'Banco de Veículos (Modelos confirmados oficialmente)'"],
    ["'Banco de Armas (145 armas)'", "'Banco de Armas (Anúncio oficial pendente)'"],
    ["'Roupas e Visuais (202 estilos)'", "'Roupas e Visuais (Anúncio oficial pendente)'"],
    ["'Rádios e 742 Faixas'", "'Rádios e Trilha Sonora Oficial'"],
    ["'Otimizador de Gráficos da Edição PC'", "'Simulador de Gráficos PC (Especificações oficiais pendentes)'"],
    ["'Comandos de Console e Atalhos de PC'", "'Comandos de Console e Atalhos (Anúncio oficial pendente)'"],
    ["'Requisitos PC e Status de Lançamento'", "'Status de Lançamento PC (Especificações oficiais pendentes)'"],
    ["'Planejador de Compatibilidade e Conflitos de Mods'", "'Planejador de Compatibilidade de Mods (Edição PC pendente)'"],
    ["'Atlas de Leonida e Mapa Interativo'", "'Regiões de Leonida e Mapa Oficial'"],
    ["'Missões da História e Desconhecidos'", "'História e Personagens (Fatos confirmados oficialmente)'"],
    ["'Checklist de 100% de Conclusão'", "'Checklist 100% (Estrutura de fatos oficiais)'"],
    ["'Itens Colecionáveis por Região'", "'Itens Colecionáveis por Região (Anúncio oficial pendente)'"],
    ["'Segredos e Eventos Aleatórios'", "'Segredos e Eventos (Anúncio oficial pendente)'"],
    ["'Troféus e Conquistas'", "'Troféus e Conquistas (Anúncio oficial pendente)'"],
    ["'Enciclopédia da Fauna Silvestre'", "'Fauna Silvestre (Imagens oficiais)'"],
    ["'Imóveis, Garagens e Payback de Negócios'", "'Imóveis e Negócios (Locais confirmados oficialmente)'"],
    ['{name} — ferramenta gratuita de GTA 6: {tagline}. Dados da comunidade, cálculo instantâneo e 8 idiomas. Valores estimados até specs oficiais.',
     '{name} — ferramenta gratuita de GTA 6: {tagline}. Fatos oficiais da Rockstar, cálculos transparentes e 8 idiomas.'],
  ],
  ja: [
    ["'チートコードパッド（61種）'", "'チートコードパッド（ロックスター公式発表待ち）'"],
    ["'車両データベース（289台）'", "'車両データベース（公式確認済みモデル）'"],
    ["'武器データベース（145種）'", "'武器データベース（公式発表待ち）'"],
    ["'服装データベース（202種）'", "'服装データベース（公式発表待ち）'"],
    ["'ラジオ局＆742曲一覧'", "'ラジオ局＆公式サウンドトラック'"],
    ["'PC版グラフィック設定最適化ツール'", "'PC版設定シミュレーター（公式仕様発表待ち）'"],
    ["'PC版コンソールコマンド＆ショートカット'", "'PC版コンソールコマンド＆ショートカット（公式発表待ち）'"],
    ["'PC版必要スペック・発売状況トラッカー'", "'PC版発売状況トラッカー（公式仕様発表待ち）'"],
    ["'Mod互換性・競合チェックツール'", "'Mod互換性チェックツール（PC版発表待ち）'"],
    ["'レオニダ州インタラクティブマップ'", "'レオニダ地域＆公式マップトラッカー'"],
    ["'ストーリー＆ストレンジャー進捗'", "'ストーリー＆登場人物（公式確認事実）'"],
    ["'100%達成チェックリスト'", "'100%達成チェックリスト（公式事実の枠組み）'"],
    ["'地域別コレクション進捗'", "'地域別コレクション（公式発表待ち）'"],
    ["'隠し要素＆ランダムイベント'", "'隠し要素＆ランダムイベント（公式発表待ち）'"],
    ["'トロフィー・実績トラッカー'", "'トロフィー・実績（公式発表待ち）'"],
    ["'野生動物図鑑'", "'野生動物＆動物（公式画像）'"],
    ["'不動産・ガレージ＆事業回収表'", "'不動産＆事業所（公式確認済み拠点）'"],
    ['{name} — 無料のGTA 6ユーティリティ：{tagline}。コミュニティ検証データ、即時計算、8言語対応。公式仕様待ちの推定値を含みます。',
     '{name} — 無料のGTA 6ユーティリティ：{tagline}。ロックスター公式事実、透明な計算式、8言語対応。'],
  ],
  ko: [
    ["'치트키 패드 (61종)'", "'치트키 패드 (락스타 공식 발표 대기)'"],
    ["'차량 데이터베이스 (289대)'", "'차량 데이터베이스 (공식 확인 모델)'"],
    ["'무기 데이터베이스 (145종)'", "'무기 데이터베이스 (공식 발표 대기)'"],
    ["'의상 데이터베이스 (202종)'", "'의상 데이터베이스 (공식 발표 대기)'"],
    ["'라디오 방송국 및 742곡'", "'라디오 방송국 및 공식 사운드트랙'"],
    ["'PC 공식 그래픽 설정 최적화기'", "'PC 설정 시뮬레이터 (공식 사양 발표 대기)'"],
    ["'PC 콘솔 명령어 및 단축키'", "'PC 콘솔 명령어 및 단축키 (공식 발표 대기)'"],
    ["'PC 권장 사양 및 출시 상태 추적'", "'PC 출시 상태 추적 (공식 사양 발표 대기)'"],
    ["'모드 호환 및 충돌 점검기'", "'모드 호환 점검기 (PC 에디션 발표 대기)'"],
    ["'레오니다 주 인터랙티브 지도'", "'레오니다 지역 및 공식 지도 추적기'"],
    ["'스토리 미션 및 낯선 사람 추적기'", "'스토리 및 등장인물 (공식 확인 사실)'"],
    ["'100% 달성 체크리스트'", "'100% 달성 체크리스트 (공식 사실 틀)'"],
    ["'지역별 수집품 추적기'", "'지역별 수집품 (공식 발표 대기)'"],
    ["'숨겨진 요소 및 랜덤 이벤트'", "'숨겨진 요소 및 랜덤 이벤트 (공식 발표 대기)'"],
    ["'트로피 및 업적 추적기'", "'트로피 및 업적 (공식 발표 대기)'"],
    ["'야생 동물 도감'", "'야생 동물 및 동물 (공식 이미지)'"],
    ["'부동산 · 차고 및 사업 회수표'", "'부동산 및 사업장 (공식 확인 장소)'"],
    ['{name} — 무료 GTA 6 유틸리티: {tagline}. 커뮤니티 검증 데이터, 실시간 계산, 8개 언어 지원. 공식 사양 대기 중인 추정치 포함.',
     '{name} — 무료 GTA 6 유틸리티: {tagline}. 락스타 공식 사실, 투명한 계산, 8개 언어 지원.'],
  ],
};
for (const rules of Object.values(PAGE_RULES)) {
  for (const [from, to] of rules) {
    if (!pages.includes(from)) console.warn('pages.ts missing:', from.slice(0, 90));
    pages = pages.split(from).join(to);
  }
}
pages = pages.replace("import type { Locale } from './index';", "import type { Locale } from './index';\nimport officialFacts from '../data/official_facts.json';");
pages = pages.replace("'pt-br': 'Códigos, Calculadoras e Otimizador PC'", "'pt-br': 'Códigos, Calculadoras e Otimizador PC'");
write('pages.ts', pages);

// ─── ui.ts ──────────────────────────────────────────────────────────────────
let ui = read('ui.ts');
const UI_DESC = {
  en: 'Unofficial GTA 6 utility hub: money calculators, Leonida official map, PC settings simulator and Rockstar-sourced databases in 8 languages.',
  de: 'Inoffizielles GTA 6 Werkzeug-Portal: Geldrechner, offizielle Leonida-Karte, PC-Einstellungssimulator und Rockstar-Datenbanken in 8 Sprachen.',
  fr: 'Hub utilitaire GTA 6 non officiel : calculateurs d’argent, carte officielle de Leonida, simulateur PC et bases de données Rockstar en 8 langues.',
  es: 'Centro de utilidades no oficial de GTA 6: calculadoras, mapa oficial de Leonida, simulador de PC y bases de datos de Rockstar en 8 idiomas.',
  it: 'Hub non ufficiale di utilità per GTA 6: calcolatrici, mappa ufficiale di Leonida, simulatore PC e database Rockstar in 8 lingue.',
  'pt-br': 'Central não oficial de GTA 6: calculadoras, mapa oficial de Leonida, simulador de PC e bancos de dados da Rockstar em 8 idiomas.',
  ja: '非公式GTA 6ユーティリティハブ：金策計算、レオニダ公式マップ、PC設定シミュレーター、ロックスター公式出典データベースを8言語で提供。',
  ko: '비공식 GTA 6 유틸리티 허브: 자금 계산, 레오니다 공식 지도, PC 설정 시뮬레이터, 락스타 공식 출처 데이터베이스를 8개 언어로 제공.',
};
const UI_CONF = {
  en: 'Confidence: Official Confirmed / Model Estimate',
  de: 'Konfidenz: Offiziell bestätigt / Modellschätzung',
  fr: 'Confiance : Confirmé officiellement / Estimation modèle',
  es: 'Confianza: Confirmado oficialmente / Estimación del modelo',
  it: 'Affidabilità: Confermato ufficialmente / Stima del modello',
  'pt-br': 'Confiança: Confirmado oficialmente / Estimativa do modelo',
  ja: '信頼度：公式確認済み／モデル推定値',
  ko: '신뢰도: 공식 확인됨 / 모델 추정치',
};
const UI_STATUS = {
  en: 'Only Rockstar-officially confirmed facts are labeled Official Confirmed; calculator defaults are Model Estimate simulations.',
  de: 'Nur offiziell von Rockstar bestätigte Fakten tragen die Kennzeichnung „Offiziell bestätigt“; Rechner-Standardwerte sind Modellschätzungen.',
  fr: 'Seuls les faits confirmés officiellement par Rockstar portent la mention « Confirmé officiellement » ; les valeurs par défaut sont des estimations modèle.',
  es: 'Solo los hechos confirmados oficialmente por Rockstar llevan la etiqueta «Confirmado oficialmente»; los valores iniciales son simulaciones.',
  it: 'Solo i fatti confermati ufficialmente da Rockstar recano «Confermato ufficialmente»; i valori predefiniti sono simulazioni.',
  'pt-br': 'Apenas fatos confirmados oficialmente pela Rockstar recebem o selo «Confirmado oficialmente»; os padrões são simulações.',
  ja: 'ロックスター公式に確認された事実のみ「公式確認済み」と表示し、計算ツールの初期値は「モデル推定値」のシミュレーションです。',
  ko: '락스타 공식으로 확인된 사실만 «공식 확인됨»으로 표시하며, 계산기 기본값은 «모델 추정치» 시뮬레이션입니다.',
};
const UI_DISCLAIMER = {
  en: 'GTA 6 data shown here is limited to Rockstar-officially confirmed facts. Calculator defaults are Model Estimate demonstrations; PC specs and cheat codes await official announcement.',
  de: 'Die hier gezeigten GTA-6-Daten beschränken sich auf offiziell von Rockstar bestätigte Fakten. Rechnerwerte sind Modellschätzungen; PC-Spezifikationen und Cheat-Codes stehen noch aus.',
  fr: 'Les données GTA 6 présentées se limitent aux faits confirmés officiellement par Rockstar. Les valeurs de calcul sont des estimations modèle ; specs PC et codes restent en attente.',
  es: 'Los datos de GTA 6 aquí mostrados se limitan a hechos confirmados oficialmente por Rockstar. Los valores de cálculo son estimaciones; especificaciones PC y trucos están pendientes.',
  it: 'I dati GTA 6 mostrati si limitano ai fatti confermati ufficialmente da Rockstar. I valori di calcolo sono stime; specifiche PC e cheat sono in attesa.',
  'pt-br': 'Os dados de GTA 6 exibidos limitam-se a fatos confirmados oficialmente pela Rockstar. Os valores de cálculo são estimativas; specs de PC e códigos estão pendentes.',
  ja: '掲載のGTA 6データはロックスター公式に確認された事実のみです。計算値はモデル推定値であり、PC仕様とチートコードは公式発表待ちです。',
  ko: '표시된 GTA 6 데이터는 락스타 공식 확인 사실로 제한됩니다. 계산값은 모델 추정치이며 PC 사양과 치트키는 공식 발표 대기입니다.',
};
const uiLocaleBlocks = ui.split(/(?=\n  (?:en|de|fr|es|it|'pt-br'|ja|ko): \{)/);
for (let i = 0; i < uiLocaleBlocks.length; i++) {
  const key = uiLocaleBlocks[i].match(/^\n  (en|de|fr|es|it|'pt-br'|ja|ko): \{/)?.[1]?.replace(/'/g, '');
  if (!key) continue;
  const replaceField = (field, value) => {
    const re = new RegExp(`(${field}: ')[^']*(')`);
    uiLocaleBlocks[i] = uiLocaleBlocks[i].replace(re, `$1${value.replace(/'/g, "\\'")}$2`);
  };
  replaceField('siteDesc', UI_DESC[key]);
  replaceField('confidenceEstimated', UI_CONF[key]);
  replaceField('dataStatusText', UI_STATUS[key]);
  replaceField('disclaimerIntro', UI_DISCLAIMER[key]);
}
ui = uiLocaleBlocks.join('');
write('ui.ts', ui);

// ─── content.ts: remove fake dollar example numbers + update disclaimerb2 ────
let content = read('content.ts');
content = content.replace(/Ein 200\.000 \$-Lauf in 10 Minuten schlägt 500\.000 \$ in einer Stunde\./g,
  'Ein kurzer Lauf mit geringerer Vorbereitungszeit kann effizienter sein als eine einzelne große Auszahlung.');
content = content.replace(/Un run de 200 000 \$ en 10 min bat 500 000 \$ en une heure\./g,
  'Une boucle courte à faible temps de préparation peut être plus rentable qu’une grosse récompense isolée.');
content = content.replace(/Un recorrido de 200\.000 \$ en 10 minutos supera uno de 500\.000 \$ en una hora\./g,
  'Un recorrido corto con poco tiempo de preparación puede superar a un pago grande aislado.');
content = content.replace(/200\.000 \$ in 10 minuti battono 500\.000 \$ in un’ora\./g,
  'Un giro breve con meno preparazione può essere più efficiente di una singola ricompensa elevata.');
content = content.replace(/Uma corrida de 200\.000 \$ em 10 min supera 500\.000 \$ em 1 hora\./g,
  'Uma rotina curta com menos preparação pode render mais do que um pagamento único elevado.');
content = content.replace(/10分で20万\$は1時間で50万\$より効率的です。/g,
  '準備時間の短い周回ルートは、単発の高額報酬より効率的になる場合があります。');
content = content.replace(/10분에 20만 \$가 1시간에 50만 \$보다 효율적입니다\./g,
  '준비 시간이 짧은 짧은 루프가 단발 고액 보상보다 효율적일 수 있습니다.');
content = content.replace(/Divide each mission or business payout by its full setup and travel time\. A .*? Use the Money Per Hour calculator to compare your actual route before buying vehicles\./g,
  'Divide each mission or business payout by its full setup and travel time. A short loop with low preparation can beat a single headline payout. Use the Money Per Hour calculator with your own observed numbers before buying vehicles.');
write('content.ts', content);

// ─── lexicon.ts: remove 289 from FAQ + add official region ───────────────────
let lexicon = read('lexicon.ts');
lexicon = lexicon.replace(/Is \{name\} included in the 289-vehicle database\?/g, 'Is {name} listed in the official confirmed vehicle database?');
lexicon = lexicon.replace(/Ist \{name\} in der 289-Fahrzeug-Datenbank enthalten\?/g, 'Ist {name} in der Datenbank offiziell bestätigter Fahrzeuge gelistet?');
lexicon = lexicon.replace(/\{name\} figure-t-il dans la base des 289 véhicules \?/g, '{name} figure-t-il dans la base des véhicules confirmés officiellement ?');
lexicon = lexicon.replace(/¿Está \{name\} en la base de 289 vehículos\?/g, '¿Está {name} en la base de vehículos confirmados oficialmente?');
lexicon = lexicon.replace(/\{name\} è incluso nel database di 289 veicoli\?/g, '{name} è incluso nel database dei veicoli confermati ufficialmente?');
lexicon = lexicon.replace(/\{name\} está no banco de 289 veículos\?/g, '{name} está no banco de veículos confirmados oficialmente?');
lexicon = lexicon.replace(/\{name\}は289台の車両データベースに含まれますか？/g, '{name}は公式確認済み車両データベースに掲載されていますか？');
lexicon = lexicon.replace(/\{name\}은 289대 차량 데이터베이스에 포함되나요\?/g, '{name}은(는) 공식 확인 차량 데이터베이스에 포함되나요?');
lexicon = lexicon.replace(/Tallahassee \|/g, 'Mount Kalaga National Park |');
write('lexicon.ts', lexicon);

console.log('i18n cleanup done');

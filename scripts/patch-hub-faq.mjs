/** Adds the 4th dedicated Q&A to every hub page across all 8 locales. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const I18N = path.join(ROOT, 'src', 'i18n');

const FOURTH = {
  en: {
    tools: ['Do the calculator results represent official GTA VI numbers?', 'No. Calculator defaults are Model Estimate demonstrations for budgeting and planning; Rockstar has not published these game economy figures.'],
    pc: ['Does LeonidaCalc confirm PC system requirements?', 'No. Rockstar has not announced a PC edition or official specifications, so all hardware tiers here are Model Estimate simulation parameters.'],
    trackers: ['Are the progress checklists based on an official mission count?', 'No. Rockstar has not published official mission or collectible totals; these trackers only organize officially named places and user-defined entries.'],
    database: ['Why are speed, price and damage columns empty?', 'Because Rockstar has not published those statistics. Unconfirmed numeric fields stay blank and are marked Pending Official Rockstar Announcement.'],
    guides: ['How do these guides avoid speculation?', 'Every statement is tied to Rockstar first-party material; unverified mechanics and numbers are explicitly labelled rather than guessed.'],
  },
  de: {
    tools: ['Stellen die Rechnerergebnisse offizielle GTA-VI-Werte dar?', 'Nein. Die Standardwerte sind Model-Estimate-Demonstrationen für Budget und Planung; Rockstar hat diese Wirtschaftsdaten nicht veröffentlicht.'],
    pc: ['Bestätigt LeonidaCalc die PC-Systemanforderungen?', 'Nein. Rockstar hat weder eine PC-Fassung noch offizielle Spezifikationen angekündigt; alle Hardwarestufen sind Simulationsparameter.'],
    trackers: ['Beruhen die Fortschrittslisten auf einer offiziellen Missionsanzahl?', 'Nein. Rockstar hat keine offiziellen Missions- oder Sammelobjektzahlen genannt; die Listen ordnen nur offiziell benannte Orte und eigene Einträge.'],
    database: ['Warum sind Geschwindigkeit, Preis und Schadenswerte leer?', 'Weil Rockstar diese Werte nicht veröffentlicht hat. Unbestätigte Zahlenfelder bleiben leer und werden als offizielle Veröffentlichung ausstehend markiert.'],
    guides: ['Wie vermeiden die Anleitungen Spekulationen?', 'Jede Aussage ist an Rockstar-Erstdaten gebunden; nicht verifizierte Mechaniken und Zahlen werden ausdrücklich gekennzeichnet statt geraten.'],
  },
  fr: {
    tools: ['Les résultats des calculateurs sont-ils des chiffres officiels de GTA VI ?', 'Non. Les valeurs par défaut sont des démonstrations à paramètres estimés pour la budgétisation ; Rockstar n’a pas publié ces données économiques.'],
    pc: ['LeonidaCalc confirme-t-il la configuration PC requise ?', 'Non. Rockstar n’a annoncé ni version PC ni spécifications officielles ; tous les profils matériels sont des paramètres de simulation.'],
    trackers: ['Les listes reposent-elles sur un nombre officiel de missions ?', 'Non. Rockstar n’a publié aucun total officiel de missions ou de collectibles ; ces listes classent uniquement les lieux nommés et vos entrées.'],
    database: ['Pourquoi les colonnes vitesse, prix et dégâts sont-elles vides ?', 'Parce que Rockstar n’a pas publié ces statistiques. Les champs non confirmés restent vides et marqués comme en attente d’annonce officielle.'],
    guides: ['Comment ces guides évitent-ils la spéculation ?', 'Chaque affirmation s’appuie sur une source Rockstar ; les mécaniques et chiffres non vérifiés sont explicitement signalés au lieu d’être devinés.'],
  },
  es: {
    tools: ['¿Los resultados de las calculadoras son cifras oficiales de GTA VI?', 'No. Los valores iniciales son demostraciones de parámetros estimados para presupuestar; Rockstar no ha publicado esos datos económicos.'],
    pc: ['¿LeonidaCalc confirma los requisitos de PC?', 'No. Rockstar no ha anunciado edición de PC ni especificaciones oficiales; los perfiles de hardware son parámetros de simulación.'],
    trackers: ['¿Las listas se basan en un número oficial de misiones?', 'No. Rockstar no ha publicado totales de misiones ni coleccionables; las listas organizan lugares nombrados y entradas propias.'],
    database: ['¿Por qué están vacías las columnas de velocidad, precio y daño?', 'Porque Rockstar no ha publicado esas estadísticas. Los campos sin confirmar quedan vacíos y marcados como pendientes de anuncio oficial.'],
    guides: ['¿Cómo evitan las guías la especulación?', 'Cada afirmación se vincula a fuentes de Rockstar; las mecánicas y cifras no verificadas se etiquetan explícitamente en lugar de adivinarse.'],
  },
  it: {
    tools: ['I risultati dei calcolatori sono dati ufficiali di GTA VI?', 'No. I valori predefiniti sono dimostrazioni con parametri stimati per budget e pianificazione; Rockstar non ha pubblicato questi dati economici.'],
    pc: ['LeonidaCalc conferma i requisiti di sistema per PC?', 'No. Rockstar non ha annunciato un’edizione PC né specifiche ufficiali; i profili hardware sono parametri di simulazione.'],
    trackers: ['Le liste si basano su un numero ufficiale di missioni?', 'No. Rockstar non ha pubblicato totali di missioni o collezionabili; le liste organizzano solo luoghi nominati e voci personali.'],
    database: ['Perché le colonne velocità, prezzo e danno sono vuote?', 'Perché Rockstar non ha pubblicato tali statistiche. I campi non confermati restano vuoti e segnalati come in attesa di annuncio ufficiale.'],
    guides: ['Come le guide evitano le speculazioni?', 'Ogni affermazione è collegata a fonti Rockstar; meccaniche e numeri non verificati sono etichettati esplicitamente invece di essere indovinati.'],
  },
  'pt-br': {
    tools: ['Os resultados das calculadoras são números oficiais de GTA VI?', 'Não. Os valores padrão são demonstrações com parâmetros estimados para orçamento e planejamento; a Rockstar não publicou esses dados econômicos.'],
    pc: ['O LeonidaCalc confirma os requisitos de PC?', 'Não. A Rockstar não anunciou edição de PC nem especificações oficiais; os perfis de hardware são parâmetros de simulação.'],
    trackers: ['As listas se baseiam em uma contagem oficial de missões?', 'Não. A Rockstar não publicou totais de missões ou colecionáveis; as listas organizam locais nomeados e entradas próprias.'],
    database: ['Por que as colunas de velocidade, preço e dano estão vazias?', 'Porque a Rockstar não publicou essas estatísticas. Os campos não confirmados ficam em branco e marcados como aguardando anúncio oficial.'],
    guides: ['Como os guias evitam especulações?', 'Cada afirmação vem de fontes oficiais da Rockstar; mecânicas e números não verificados são sinalizados explicitamente, nunca inventados.'],
  },
  ja: {
    tools: ['電卓の結果はGTA VIの公式数値ですか？', 'いいえ。初期値は予算・計画用のモデル推定デモであり、ロックスターが公表したゲーム内経済データではありません。'],
    pc: ['LeonidaCalcはPC版の必要スペックを確定していますか？', 'いいえ。ロックスターはPC版および公式要件を発表していないため、各ハードウェア区分はシミュレーション用パラメータです。'],
    trackers: ['進捗リストは公式のミッション数に基づいていますか？', 'いいえ。公式のミッション数や収集品総数は公表されておらず、公式名称の地点と利用者自身の項目を整理するだけです。'],
    database: ['速度・価格・ダメージの欄が空なのはなぜですか？', 'ロックスターが該当統計を公表していないためです。未確認の数値欄は空欄のまま公式発表待ちとして明示しています。'],
    guides: ['ガイドは推測をどう避けていますか？', 'すべての記述をロックスター公式資料に結び付け、未検証の仕組みや数値は推測せず明確に公式発表待ちと表示します。'],
  },
  ko: {
    tools: ['계산기 결과가 GTA VI 공식 수치인가요?', '아니요. 기본값은 예산·계획용 모델 추정 시연이며, 록스타가 공개한 게임 내 경제 데이터가 아닙니다.'],
    pc: ['LeonidaCalc가 PC 사양을 확정했나요?', '아니요. 록스타는 PC 판과 공식 요구 사양을 발표하지 않았으므로 모든 하드웨어 등급은 시뮬레이션 매개변수입니다.'],
    trackers: ['진행 목록이 공식 미션 수를 기준으로 하나요?', '아니요. 공식 미션·수집품 총수는 공표되지 않았으며, 공식 명칭 장소와 이용자 항목만 정리합니다.'],
    database: ['속도·가격·데미지 칸이 비어 있는 이유는 무엇인가요?', '록스타가 해당 통계를 공개하지 않았기 때문입니다. 미확인 수치 칸은 빈칸으로 두고 공식 발표 대기로 표시합니다.'],
    guides: ['가이드는 추측을 어떻게 피하나요?', '모든 서술을 록스타 공식 자료에 연결하고, 검증되지 않은 규칙이나 수치는 추정하지 않고 공식 발표 대기로 명시합니다.'],
  },
};

for (const [locale, hubs] of Object.entries(FOURTH)) {
  const file = path.join(I18N, `${locale}.json`);
  const dict = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const [hub, [q, a]] of Object.entries(hubs)) {
    const list = dict.hub[hub].faq;
    if (!list.some((x) => x.q === q)) list.push({ q, a });
  }
  fs.writeFileSync(file, JSON.stringify(dict, null, 2) + '\n', 'utf8');
  console.log(`${locale}: hub FAQ 3 -> ${dict.hub.tools.faq.length}`);
}

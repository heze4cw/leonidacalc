/** Merge official-source / simulator notice strings into all 8 locale JSON dictionaries. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'src', 'i18n');

const PATCH = {
  en: {
    notPublished: 'Not published by Rockstar',
    officialFactsTitle: 'Rockstar Official Facts',
    demoInputsTitle: 'Calculator Demo Parameters (Model Estimate)',
    checklistTitle: 'Official Confirmed Checklist',
    officialReleasesTitle: 'Official Soundtrack Releases',
    detail: {
      sourceLabel: 'Source',
      notPublished: 'Not published by Rockstar',
      vehicleFaq: [
        { q: 'Is {name} officially confirmed for GTA 6?', a: 'Yes. {name} appears in Rockstar Games official materials and carries the verification level Official Confirmed.' },
        { q: 'Are top speed, lap time and purchase price published for {name}?', a: 'No. Rockstar has not released performance figures or purchase prices for GTA 6 vehicles. Any numbers entered in the calculator below are Model Estimate demonstration inputs.' },
      ],
      propertyFaq: [
        { q: 'Is {name} officially confirmed?', a: 'Yes. {name} is named in Rockstar Games official Leonida materials and is marked Official Confirmed.' },
        { q: 'What are the purchase price and hourly income of {name}?', a: 'Rockstar has not published purchase prices or hourly income for GTA 6 properties. The calculator below uses Model Estimate demonstration inputs you can replace with your own values.' },
      ],
    },
  },
  de: {
    notPublished: 'Nicht von Rockstar veröffentlicht',
    officialFactsTitle: 'Offiziell bestätigte Rockstar-Fakten',
    demoInputsTitle: 'Rechner-Demoparameter (Modellschätzung)',
    checklistTitle: 'Checkliste offiziell bestätigter Fakten',
    officialReleasesTitle: 'Offizielle Soundtrack-Veröffentlichungen',
    detail: {
      sourceLabel: 'Quelle',
      notPublished: 'Nicht von Rockstar veröffentlicht',
      vehicleFaq: [
        { q: 'Ist {name} offiziell für GTA 6 bestätigt?', a: 'Ja. {name} erscheint in offiziellen Materialien von Rockstar Games und trägt die Kennzeichnung „Offiziell bestätigt“.' },
        { q: 'Sind Höchstgeschwindigkeit, Rundenzeit und Kaufpreis für {name} veröffentlicht?', a: 'Nein. Rockstar hat keine Leistungsdaten oder Kaufpreise für GTA-6-Fahrzeuge veröffentlicht. Alle Zahlen im Rechner unten sind Demoeingaben vom Typ „Modellschätzung“.' },
      ],
      propertyFaq: [
        { q: 'Ist {name} offiziell bestätigt?', a: 'Ja. {name} wird in offiziellen Rockstar-Games-Materialien zu Leonida genannt und ist als „Offiziell bestätigt“ gekennzeichnet.' },
        { q: 'Wie hoch sind Kaufpreis und Stundeneinkommen von {name}?', a: 'Rockstar hat keine Kaufpreise oder Stundeneinkommen für GTA-6-Immobilien veröffentlicht. Der Rechner unten nutzt Demoeingaben vom Typ „Modellschätzung“, die du durch eigene Werte ersetzen kannst.' },
      ],
    },
  },
  fr: {
    notPublished: 'Non publié par Rockstar',
    officialFactsTitle: 'Faits officiels Rockstar',
    demoInputsTitle: 'Paramètres de démonstration (Estimation modèle)',
    checklistTitle: 'Liste des faits confirmés officiellement',
    officialReleasesTitle: 'Sorties officielles de la bande originale',
    detail: {
      sourceLabel: 'Source',
      notPublished: 'Non publié par Rockstar',
      vehicleFaq: [
        { q: '« {name} » est-il confirmé officiellement pour GTA 6 ?', a: 'Oui. « {name} » figure dans les documents officiels de Rockstar Games et porte la mention « Confirmé officiellement ».' },
        { q: 'La vitesse maximale, le temps au tour et le prix d’achat de « {name} » sont-ils publiés ?', a: 'Non. Rockstar n’a publié ni performances ni prix d’achat pour les véhicules de GTA 6. Les chiffres du calculateur ci-dessous sont des valeurs de démonstration « Estimation modèle ».' },
      ],
      propertyFaq: [
        { q: '« {name} » est-il confirmé officiellement ?', a: 'Oui. « {name} » est cité dans les documents officiels de Rockstar Games sur Leonida et porte la mention « Confirmé officiellement ».' },
        { q: 'Quels sont le prix d’achat et le revenu horaire de « {name} » ?', a: 'Rockstar n’a publié ni prix d’achat ni revenu horaire pour les biens de GTA 6. Le calculateur ci-dessous utilise des valeurs de démonstration « Estimation modèle » que vous pouvez remplacer.' },
      ],
    },
  },
  es: {
    notPublished: 'No publicado por Rockstar',
    officialFactsTitle: 'Hechos oficiales de Rockstar',
    demoInputsTitle: 'Parámetros de demostración (Estimación del modelo)',
    checklistTitle: 'Lista de hechos confirmados oficialmente',
    officialReleasesTitle: 'Lanzamientos oficiales de la banda sonora',
    detail: {
      sourceLabel: 'Fuente',
      notPublished: 'No publicado por Rockstar',
      vehicleFaq: [
        { q: '¿Está {name} confirmado oficialmente para GTA 6?', a: 'Sí. {name} aparece en los materiales oficiales de Rockstar Games y lleva la etiqueta «Confirmado oficialmente».' },
        { q: '¿Se han publicado la velocidad máxima, el tiempo de vuelta y el precio de {name}?', a: 'No. Rockstar no ha publicado cifras de rendimiento ni precios de compra de vehículos de GTA 6. Los valores del calculador son entradas de demostración «Estimación del modelo».' },
      ],
      propertyFaq: [
        { q: '¿Está {name} confirmado oficialmente?', a: 'Sí. {name} se menciona en los materiales oficiales de Rockstar Games sobre Leonida y está marcado como «Confirmado oficialmente».' },
        { q: '¿Cuáles son el precio de compra y los ingresos por hora de {name}?', a: 'Rockstar no ha publicado precios ni ingresos por hora de las propiedades de GTA 6. El calculador usa entradas de demostración «Estimación del modelo» que puedes sustituir.' },
      ],
    },
  },
  it: {
    notPublished: 'Non pubblicato da Rockstar',
    officialFactsTitle: 'Fatti ufficiali Rockstar',
    demoInputsTitle: 'Parametri dimostrativi (Stima del modello)',
    checklistTitle: 'Checklist dei fatti confermati ufficialmente',
    officialReleasesTitle: 'Uscite ufficiali della colonna sonora',
    detail: {
      sourceLabel: 'Fonte',
      notPublished: 'Non pubblicato da Rockstar',
      vehicleFaq: [
        { q: '{name} è confermato ufficialmente per GTA 6?', a: 'Sì. {name} compare nei materiali ufficiali di Rockstar Games ed è contrassegnato come «Confermato ufficialmente».' },
        { q: 'Velocità massima, tempo sul giro e prezzo di acquisto di {name} sono pubblicati?', a: 'No. Rockstar non ha pubblicato dati prestazionali o prezzi dei veicoli di GTA 6. I numeri nel calcolatore sono valori dimostrativi «Stima del modello».' },
      ],
      propertyFaq: [
        { q: '{name} è confermato ufficialmente?', a: 'Sì. {name} è citato nei materiali ufficiali di Rockstar Games su Leonida ed è contrassegnato come «Confermato ufficialmente».' },
        { q: 'Quali sono il prezzo di acquisto e il reddito orario di {name}?', a: 'Rockstar non ha pubblicato prezzi né redditi orari degli immobili di GTA 6. Il calcolatore usa valori dimostrativi «Stima del modello» sostituibili.' },
      ],
    },
  },
  'pt-br': {
    notPublished: 'Não publicado pela Rockstar',
    officialFactsTitle: 'Fatos oficiais da Rockstar',
    demoInputsTitle: 'Parâmetros de demonstração (Estimativa do modelo)',
    checklistTitle: 'Checklist de fatos confirmados oficialmente',
    officialReleasesTitle: 'Lançamentos oficiais da trilha sonora',
    detail: {
      sourceLabel: 'Fonte',
      notPublished: 'Não publicado pela Rockstar',
      vehicleFaq: [
        { q: '{name} está confirmado oficialmente para GTA 6?', a: 'Sim. {name} aparece nos materiais oficiais da Rockstar Games e está marcado como «Confirmado oficialmente».' },
        { q: 'Velocidade máxima, tempo de volta e preço de {name} foram publicados?', a: 'Não. A Rockstar não divulgou dados de desempenho nem preços de veículos de GTA 6. Os valores na calculadora são entradas de demonstração «Estimativa do modelo».' },
      ],
      propertyFaq: [
        { q: '{name} está confirmado oficialmente?', a: 'Sim. {name} é citado nos materiais oficiais da Rockstar Games sobre Leonida e está marcado como «Confirmado oficialmente».' },
        { q: 'Quais são o preço de compra e a renda por hora de {name}?', a: 'A Rockstar não divulgou preços nem renda por hora de imóveis de GTA 6. A calculadora usa entradas de demonstração «Estimativa do modelo» que você pode substituir.' },
      ],
    },
  },
  ja: {
    notPublished: 'ロックスター未発表',
    officialFactsTitle: 'ロックスター公式確認事実',
    demoInputsTitle: '計算ツールのデモパラメータ（モデル推定値）',
    checklistTitle: '公式確認済み事実チェックリスト',
    officialReleasesTitle: '公式サウンドトラック発表一覧',
    detail: {
      sourceLabel: '出典',
      notPublished: 'ロックスター未発表',
      vehicleFaq: [
        { q: '「{name}」はGTA 6で公式に確認されていますか？', a: 'はい。「{name}」はロックスター公式資料に掲載され、「公式確認済み」に分類されています。' },
        { q: '「{name}」の最高速度・ラップタイム・購入価格は発表されていますか？', a: 'いいえ。ロックスターはGTA 6車両の性能数値や購入価格を公表していません。下の計算ツールの数値は「モデル推定値」のデモ入力です。' },
      ],
      propertyFaq: [
        { q: '「{name}」は公式に確認されていますか？', a: 'はい。「{name}」はレオニダに関するロックスター公式資料に記載され、「公式確認済み」に分類されています。' },
        { q: '「{name}」の購入価格と時間あたりの収入は発表されていますか？', a: 'ロックスターはGTA 6の不動産価格や時間あたり収入を公表していません。下の計算ツールは「モデル推定値」のデモ入力を使い、任意の値に置き換えられます。' },
      ],
    },
  },
  ko: {
    notPublished: '락스타 미공개',
    officialFactsTitle: '락스타 공식 확인 사실',
    demoInputsTitle: '계산기 데모 매개변수 (모델 추정치)',
    checklistTitle: '공식 확인 사실 체크리스트',
    officialReleasesTitle: '공식 사운드트랙 발표 목록',
    detail: {
      sourceLabel: '출처',
      notPublished: '락스타 미공개',
      vehicleFaq: [
        { q: '{name}은(는) GTA 6에서 공식 확인되었나요?', a: '네. {name}은(는) 락스타 공식 자료에 등장하며 «공식 확인됨»으로 분류됩니다.' },
        { q: '{name}의 최고 속도, 랩 타임, 구매 가격이 공개되었나요?', a: '아니요. 락스타는 GTA 6 차량의 성능 수치와 구매 가격을 공개하지 않았습니다. 아래 계산기의 숫자는 «모델 추정치» 데모 입력값입니다.' },
      ],
      propertyFaq: [
        { q: '{name}은(는) 공식 확인되었나요?', a: '네. {name}은(는) 레오니다 관련 락스타 공식 자료에 언급되며 «공식 확인됨»으로 분류됩니다.' },
        { q: '{name}의 구매 가격과 시간당 수입이 공개되었나요?', a: '락스타는 GTA 6 부동산의 가격이나 시간당 수입을 공개하지 않았습니다. 아래 계산기는 «모델 추정치» 데모 입력값을 사용하며 원하는 값으로 바꿀 수 있습니다.' },
      ],
    },
  },
};

for (const [locale, patch] of Object.entries(PATCH)) {
  const file = path.join(DIR, `${locale}.json`);
  const dict = JSON.parse(fs.readFileSync(file, 'utf8'));
  Object.assign(dict, patch);
  fs.writeFileSync(file, JSON.stringify(dict, null, 2) + '\n', 'utf8');
  console.log(`${locale}.json patched`);
}

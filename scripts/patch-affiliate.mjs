/**
 * Inject the 8-locale Amazon Associates (tag=safebowlpet-20) localized dictionary
 * into src/i18n/<locale>.json. No prices anywhere; query strings stay English
 * for amazon.com dynamic search links.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const I18N = path.join(ROOT, 'src', 'i18n');

const QUERIES = {
  pc: [
    'RTX 4070 Super Graphics Card',
    '2TB PCIe 4.0 NVMe SSD',
    '32GB DDR5 6000MHz Gaming RAM',
    '27 Inch 1440p 165Hz Gaming Monitor',
    '850W 80+ Gold Modular PSU',
    '360mm AIO Liquid CPU Cooler',
  ],
  general: [
    'PS5 DualSense Wireless Controller',
    'Pro Back Paddle Gaming Controller',
    'Dual Controller Charging Station',
    'Low Latency Wireless Gaming Headset',
    '2TB External Gaming SSD Drive',
    'PlayStation Xbox Digital Gift Card',
  ],
};

const AFFILIATE = {
  en: {
    title: 'Recommended Gaming Setup & Gear',
    subtitle: 'Hardware matched to the tools you are using. Specifications only — no prices shown.',
    cta: 'Check on Amazon',
    disclosure: 'As an Amazon Associate, LeonidaCalc earns from qualifying purchases.',
    pc: [
      ['RTX 4070 Super Graphics Card', 'High-frame-rate ray-tracing GPU for demanding open worlds'],
      ['2TB PCIe 4.0 NVMe SSD', 'Fast load times for large open-world installs'],
      ['32GB DDR5 6000MHz Gaming RAM', 'High-bandwidth memory kit for smooth high settings'],
      ['27 Inch 1440p 165Hz Gaming Monitor', 'QHD high-refresh display with wide color coverage'],
      ['850W 80+ Gold Modular PSU', 'Fully modular gold-efficiency power delivery'],
      ['360mm AIO Liquid CPU Cooler', 'All-in-one liquid cooling for sustained boost clocks'],
    ],
    general: [
      ['PS5 DualSense Wireless Controller', 'Haptic feedback and adaptive triggers'],
      ['Pro Back Paddle Gaming Controller', 'Customizable rear paddles to reduce stick wear'],
      ['Dual Controller Charging Station', 'Magnetic dual dock for quick top-ups'],
      ['Low Latency Wireless Gaming Headset', 'Multi-platform noise-cancelling wireless audio'],
      ['2TB External Gaming SSD Drive', 'Plug-and-play library expansion for consoles'],
      ['PlayStation Xbox Digital Gift Card', 'Digital store credit for console games and add-ons'],
    ],
  },
  de: {
    title: 'Empfohlene Gaming-Hardware & Zubehör',
    subtitle: 'Passend zu den genutzten Werkzeugen. Nur technische Daten — ohne Preisangaben.',
    cta: 'Auf Amazon prüfen',
    disclosure: 'Als Amazon-Partner verdient LeonidaCalc an qualifizierten Käufen.',
    pc: [
      ['RTX 4070 Super Grafikkarte', 'Raytracing-GPU für flüssige Bildraten in großen Welten'],
      ['2TB PCIe 4.0 NVMe SSD', 'Kurze Ladezeiten für umfangreiche Spielinstallationen'],
      ['32GB DDR5 6000MHz Gaming-RAM', 'Hochbandbreiten-Speicher für stabile hohe Einstellungen'],
      ['27-Zoll-1440p-165Hz-Gaming-Monitor', 'QHD-Display mit hoher Bildwiederholrate und breitem Farbraum'],
      ['850W 80+ Gold Modular-Netzteil', 'Vollmodulare Stromversorgung mit Gold-Effizienz'],
      ['360mm AIO-Flüssigkühler für die CPU', 'Komplett-Wasserkühlung für anhaltende Boost-Takte'],
    ],
    general: [
      ['PS5 DualSense Wireless Controller', 'Haptisches Feedback und adaptive Trigger'],
      ['Pro-Gaming-Controller mit Rücktasten', 'Belegbare Rücktasten zur Entlastung der Analogsticks'],
      ['Ladestation für zwei Controller', 'Magnetische Doppel-Ladehalterung für schnelles Nachladen'],
      ['Low-Latency-Wireless-Gaming-Headset', 'Plattformübergreifendes drahtloses Audio mit Geräuschunterdrückung'],
      ['2TB externe Gaming-SSD', 'Einfache Erweiterung der Konsolen-Bibliothek per Steckverbindung'],
      ['Digitaler Geschenkgutschein für PlayStation und Xbox', 'Digitales Guthaben für Konsolenspiele und Zusatzinhalte'],
    ],
  },
  fr: {
    title: 'Configuration gaming & accessoires recommandés',
    subtitle: 'Matériel adapté aux outils utilisés. Caractéristiques uniquement — aucun prix affiché.',
    cta: 'Voir sur Amazon',
    disclosure: 'En tant que Partenaire Amazon, LeonidaCalc réalise un bénéfice sur les achats remplissant les conditions requises.',
    pc: [
      ['Carte graphique RTX 4070 Super', 'GPU avec ray tracing pour une cadence élevée en monde ouvert'],
      ['SSD NVMe PCIe 4.0 2 To', 'Chargements rapides pour les installations volumineuses'],
      ['Barrettes RAM gaming DDR5 6000 MHz 32 Go', 'Mémoire à large bande passante pour les réglages élevés'],
      ['Écran gaming 27 pouces 1440p 165 Hz', 'Dalle QHD haute fréquence avec large couverture colorimétrique'],
      ['Alimentation modulaire 850 W 80+ Gold', 'Alimentation entièrement modulaire au rendement Gold'],
      ['Refroidisseur liquide AIO 360 mm pour CPU', 'Refroidissement tout-en-un pour maintenir les fréquences boost'],
    ],
    general: [
      ['Manette sans fil PS5 DualSense', 'Retour haptique et gâchettes adaptatives'],
      ['Manette gaming pro avec palettes arrière', 'Palettes arrière configurables pour préserver les sticks'],
      ['Station de charge double pour manettes', 'Double socle magnétique pour recharger rapidement'],
      ['Casque gaming sans fil à faible latence', 'Audio sans fil multiplateforme avec réduction de bruit'],
      ['SSD gaming externe 2 To', 'Extension de bibliothèque plug-and-play pour consoles'],
      ['Carte cadeau numérique PlayStation et Xbox', 'Crédit numérique pour jeux et contenus additionnels'],
    ],
  },
  es: {
    title: 'Equipo y accesorios gaming recomendados',
    subtitle: 'Hardware acorde a las herramientas que usas. Solo especificaciones — sin precios.',
    cta: 'Ver en Amazon',
    disclosure: 'Como Afiliado de Amazon, LeonidaCalc gana comisiones por las compras que cumplen los requisitos.',
    pc: [
      ['Tarjeta gráfica RTX 4070 Super', 'GPU con trazado de rayos para alta fluidez en mundos abiertos'],
      ['SSD NVMe PCIe 4.0 de 2 TB', 'Cargas rápidas para instalaciones de gran tamaño'],
      ['Memoria RAM gaming DDR5 6000 MHz 32 GB', 'Kit de alto ancho de banda para ajustes elevados'],
      ['Monitor gaming de 27 pulgadas 1440p 165 Hz', 'Pantalla QHD de alta tasa de refresco y amplia cobertura de color'],
      ['Fuente modular 850W 80+ Gold', 'Suministro totalmente modular con eficiencia Gold'],
      ['Refrigeración líquida AIO de 360 mm para CPU', 'Sistema todo en uno para sostener las frecuencias turbo'],
    ],
    general: [
      ['Mando inalámbrico PS5 DualSense', 'Respuesta háptica y gatillos adaptativos'],
      ['Mando gaming pro con palancas traseras', 'Palancas traseras configurables para cuidar los sticks'],
      ['Base de carga doble para mandos', 'Dock magnético doble para recargas rápidas'],
      ['Auriculares gaming inalámbricos de baja latencia', 'Audio inalámbrico mult plataforma con cancelación de ruido'],
      ['SSD gaming externo de 2 TB', 'Ampliación de biblioteca plug-and-play para consolas'],
      ['Tarjeta regalo digital de PlayStation y Xbox', 'Saldo digital para juegos y contenidos de consola'],
    ],
  },
  it: {
    title: 'Configurazione gaming e accessori consigliati',
    subtitle: 'Hardware in linea con gli strumenti che usi. Solo specifiche — nessun prezzo indicato.',
    cta: 'Controlla su Amazon',
    disclosure: 'In qualità di Affiliato Amazon, LeonidaCalc riceve un compenso per gli acquisti idonei.',
    pc: [
      ['Scheda grafica RTX 4070 Super', 'GPU con ray tracing per alti framerate nei mondi aperti'],
      ['SSD NVMe PCIe 4.0 da 2 TB', 'Caricamenti rapidi per installazioni di grandi dimensioni'],
      ['Memoria RAM gaming DDR5 6000 MHz 32 GB', 'Kit ad alta banda per impostazioni grafiche elevate'],
      ['Monitor gaming 27 pollici 1440p 165 Hz', 'Display QHD ad alto refresh con ampia copertura cromatica'],
      ['Alimentatore modulare 850W 80+ Gold', 'Alimentazione completamente modulare con efficienza Gold'],
      ['Raffreddatore a liquido AIO 360 mm per CPU', 'Raffreddamento all-in-one per mantenere le frequenze boost'],
    ],
    general: [
      ['Controller wireless PS5 DualSense', 'Feedback aptico e grilletti adattivi'],
      ['Controller gaming pro con paddle posteriori', 'Paddle posteriori configurabili per preservare gli stick'],
      ['Base di ricarica doppia per controller', 'Dock magnetico doppio per ricariche rapide'],
      ['Cuffie gaming wireless a bassa latenza', 'Audio wireless multipiattaforma con cancellazione del rumore'],
      ['SSD gaming esterno da 2 TB', 'Espansione della libreria plug-and-play per console'],
      ['Buono regalo digitale PlayStation e Xbox', 'Credito digitale per giochi e contenuti aggiuntivi'],
    ],
  },
  'pt-br': {
    title: 'Configuração gamer e acessórios recomendados',
    subtitle: 'Hardware alinhado às ferramentas que você usa. Apenas especificações — sem preços.',
    cta: 'Ver na Amazon',
    disclosure: 'Como Associado da Amazon, a LeonidaCalc recebe comissão por compras qualificadas.',
    pc: [
      ['Placa de vídeo RTX 4070 Super', 'GPU com ray tracing para alta taxa de quadros em mundos abertos'],
      ['SSD NVMe PCIe 4.0 de 2TB', 'Carregamentos rápidos para instalações volumosas'],
      ['Memória RAM gamer DDR5 6000MHz 32GB', 'Kit de alta largura de banda para configurações elevadas'],
      ['Monitor gamer 27 polegadas 1440p 165Hz', 'Tela QHD de alta taxa de atualização e ampla cobertura de cores'],
      ['Fonte modular 850W 80+ Gold', 'Entrega de energia totalmente modular com eficiência Gold'],
      ['Water cooler AIO 360mm para CPU', 'Resfriamento líquido all-in-one para manter clocks de boost'],
    ],
    general: [
      ['Controle sem fio PS5 DualSense', 'Feedback háptico e gatilhos adaptáveis'],
      ['Controle gamer pro com botões traseiros', 'Botões traseiros configuráveis para preservar os analógicos'],
      ['Base de carregamento dupla para controles', 'Dock magnético duplo para recargas rápidas'],
      ['Headset gamer sem fio de baixa latência', 'Áudio sem fio multiplataforma com cancelamento de ruído'],
      ['SSD gamer externo de 2TB', 'Expansão plug-and-play da biblioteca para consoles'],
      ['Vale-presente digital PlayStation e Xbox', 'Crédito digital para jogos e conteúdos de console'],
    ],
  },
  ja: {
    title: 'おすすめゲーミング環境・周辺機器',
    subtitle: '利用中のツールに合わせたハードウェアです。価格は記載せず、仕様のみを案内します。',
    cta: 'Amazonで見る',
    disclosure: 'アマゾン・アソシエイトとして、LeonidaCalcは適格販売により収入を得ています。',
    pc: [
      ['RTX 4070 Super グラフィックカード', '広大なオープンワールドで高フレームレートを狙うレイトレース対応GPU'],
      ['2TB PCIe 4.0 NVMe SSD', '大容量ゲームの読み込みを短縮する高速ストレージ'],
      ['32GB DDR5 6000MHz ゲーミングメモリ', '高画質設定でも安定した大容量・高帯域メモリキット'],
      ['27インチ 1440p 165Hz ゲーミングモニター', '広色域・高リフレッシュレートのQHDディスプレイ'],
      ['850W 80+ Gold フルモジュール電源', 'Gold効率のフルモジュール式安定電源'],
      ['360mm AIO 液体CPUクーラー', 'ブーストクロックを維持する一体型液冷ソリューション'],
    ],
    general: [
      ['PS5 DualSense ワイヤレスコントローラー', '触覚フィードバックとアダプティブトリガー搭載'],
      ['背面パドル搭載プロゲーミングコントローラー', 'カスタマイズ可能な背面ボタンでスティック負担を軽減'],
      ['デュアルコントローラー充電スタンド', '2台をまとめて急速充電できるマグネット式ドック'],
      ['低遅延ワイヤレスゲーミングヘッドセット', 'マルチプラットフォーム対応のノイズキャンセリング音声'],
      ['2TB 外付けゲーミングSSD', 'コンソールのゲームライブラリを拡張する接続簡単な驱动器'],
      ['PlayStation・Xbox デジタルギフトカード', 'コンソール向けデジタルストアのチャージに利用可能'],
    ],
  },
  ko: {
    title: '추천 게이밍 환경 및 주변기기',
    subtitle: '사용 중인 도구에 맞춘 하드웨어입니다. 가격은 표시하지 않고 사양만 안내합니다.',
    cta: 'Amazon에서 보기',
    disclosure: '아마존 어소시에이트로서 LeonidaCalc는 적격 구매를 통해 수익을 얻습니다.',
    pc: [
      ['RTX 4070 Super 그래픽 카드', '대규모 오픈 월드에서 높은 프레임을 노리는 레이 트레이싱 GPU'],
      ['2TB PCIe 4.0 NVMe SSD', '대용량 게임 설치와 빠른 로딩을 위한 고속 저장장치'],
      ['32GB DDR5 6000MHz 게이밍 RAM', '높은 그래픽 설정에서도 안정적인 고대역폭 메모리 킷'],
      ['27인치 1440p 165Hz 게이밍 모니터', '넓은 색역과 높은 주사율을 갖춘 QHD 디스플레이'],
      ['850W 80+ Gold 모듈러 파워서플라이', 'Gold 효율의 풀 모듈러 안정 전원 공급 장치'],
      ['360mm AIO 수랭 CPU 쿨러', '부스트 클럭 유지를 위한 올인원 액체 냉각 솔루션'],
    ],
    general: [
      ['PS5 DualSense 무선 컨트롤러', '햅틱 피드백과 적응형 트리거 탑재'],
      ['후면 패들 프로 게이밍 컨트롤러', '사용자 설정 후면 버튼으로 스틱 마모를 줄여 줌'],
      ['듀얼 컨트롤러 충전 스테이션', '두 대를 동시에 빠르게 충전하는 자기식 독'],
      ['저지연 무선 게이밍 헤드셋', '다중 플랫폼 노이즈 캔셀링 무선 오디오'],
      ['2TB 외장 게이밍 SSD', '콘솔 게임 라이브러리를 간편히 확장하는 플러그 앤 플레이 저장장치'],
      ['PlayStation·Xbox 디지털 기프트 카드', '콘솔 디지털 스토어 게임 및 추가 콘텐츠 충전용'],
    ],
  },
};

// Fix a couple of native wording details before writing.
AFFILIATE.es.general[3][1] = 'Audio inalámbrico mult plataforma con cancelación de ruido'.replace('mult plataforma', 'multiplataforma');
AFFILIATE.ja.general[4][1] = 'コンソールのゲームライブラリを拡張する接続簡単なドライブ';
AFFILIATE.ko.general[3][1] = '다중 플랫폼 노이즈 캔슬링 무선 오디오';

for (const [locale, block] of Object.entries(AFFILIATE)) {
  const file = path.join(I18N, `${locale}.json`);
  const dict = JSON.parse(fs.readFileSync(file, 'utf8'));
  dict.affiliate = {
    title: block.title,
    subtitle: block.subtitle,
    cta: block.cta,
    disclosure: block.disclosure,
    pc: block.pc.map(([title, spec], i) => ({ title, spec, query: QUERIES.pc[i] })),
    general: block.general.map(([title, spec], i) => ({ title, spec, query: QUERIES.general[i] })),
  };
  fs.writeFileSync(file, JSON.stringify(dict, null, 2) + '\n', 'utf8');
  console.log(`${locale}.json: affiliate section added (${block.pc.length} PC + ${block.general.length} general)`);
}

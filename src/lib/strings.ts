/** Compact 8-locale labels for player-facing views added in the community-data release. */
import type { Locale } from '../i18n/index';

export interface PlayerStrings {
  quickAnswer: string;
  openTool: string;
  sourceAndAudit: string;
  verificationLegend: string;
  communityDataNote: string;
  ingameRatings: string;
  editableModel: string;
  pendingNote: string;
  officialOnly: string;
  acceleration: string;
  handling: string;
  offroad: string;
  strength: string;
  registration: string;
  sellPrice: string;
  accuracy: string;
  magazine: string;
  songs: string;
  genre: string;
  payout: string;
  required100: string;
  totalInGame: string;
  code: string;
  howToEnter: string;
  trophyWarning: string;
  chapter: string;
  mainMissions: string;
  trophyList: string;
  collectibleTotals: string;
  bankPayouts: string;
  garagePrices: string;
  topSpeedLeaderboard: string;
  storyChapters: string;
  moneyMethods: string;
  pcStatusTitle: string;
  pcConsoleBaseline: string;
  pcEstimateTitle: string;
  pcModTitle: string;
  pcCommandsTitle: string;
  pcTrackerTitle: string;
  example: string;
  dataAttribution: string;
  allCodes: string;
  codesSummary: string;
  nextInWorkflow: string;
  noMatch: string;
  oldToNew: string;
  relatedContent: string;
  featuredData: string;
  viewSource: string;
  reportError: string;
  methodologyLink: string;
  pcBoundary: string;
  pcCommandsFramework: string;
  pcSimulatorNote: string;
  howToStep1: string;
  howToStep2: string;
  howToStep3: string;
}

const EN: PlayerStrings = {
  quickAnswer: 'What you can use right now',
  openTool: 'Open',
  sourceAndAudit: 'Source policy & verification details',
  verificationLegend: 'Data verification levels',
  communityDataNote: 'Community-compiled and in-game tested values; not Rockstar Games published tables.',
  ingameRatings: 'In-game menu ratings and economy figures verified by players and community databases.',
  editableModel: 'Calculator defaults are editable Model Estimates, not official game values.',
  pendingNote: 'Awaiting an official Rockstar announcement; no values are invented.',
  officialOnly: 'Directly backed by Rockstar Games or Take-Two Interactive publications.',
  acceleration: 'Acceleration',
  handling: 'Handling',
  offroad: 'Off-road',
  strength: 'Strength',
  registration: 'Registration',
  sellPrice: 'Sells for',
  accuracy: 'Accuracy',
  magazine: 'Magazine',
  songs: 'Songs',
  genre: 'Genre',
  payout: 'Payout',
  required100: 'For 100%',
  totalInGame: 'In game',
  code: 'D-pad code',
  howToEnter: 'How to enter',
  trophyWarning: 'Enabling a cheat disables saving, trophies and achievements for the rest of that session. Save first.',
  chapter: 'Chapter',
  mainMissions: 'Main missions',
  trophyList: 'Trophy checklist',
  collectibleTotals: 'Collectible totals & 100% requirements',
  bankPayouts: 'Bank vault & shop payouts',
  garagePrices: 'Garage & safehouse prices',
  topSpeedLeaderboard: 'Measured top-speed leaderboard',
  storyChapters: 'Story chapters & mission counts',
  moneyMethods: 'Ways to make money',
  pcStatusTitle: 'PC release status',
  pcConsoleBaseline: 'Console baseline (official)',
  pcEstimateTitle: 'PC hardware & settings estimator',
  pcModTitle: 'PC mod readiness planner',
  pcCommandsTitle: 'Console performance & settings reference',
  pcTrackerTitle: 'PC release tracker',
  example: 'Example',
  dataAttribution: 'Community data sourced and cross-checked from',
  allCodes: 'All codes',
  codesSummary: 'verified codes · view PS5/Xbox sequences',
  nextInWorkflow: 'Next in workflow',
    relatedContent: 'Related tools & data',
  featuredData: 'Featured in-game data',
  viewSource: 'Source',
  reportError: 'Report data error',
  methodologyLink: 'Methodology & changelog',
  pcBoundary: 'Official console baseline: PlayStation 5 / Xbox Series X|S, 30 FPS target, 212 GB max install. The PC edition is unannounced (Pending) — this page is a planning framework and hardware estimate, not official PC requirements.',
  pcCommandsFramework: 'No PC console commands are published or implemented. This section is a console settings reference and a placeholder framework for future PC command documentation.',

  pcSimulatorNote: "Conservative preset for your target FPS: the highest visual tier expected to stay near that frame rate, with minimal upscaling. Editable Model Estimate, not an official PC requirement.",
  howToStep1: 'Open the tool and review the clearly labeled inputs.',
  howToStep2: 'Enter your own values or start from editable Model Estimate defaults.',
  howToStep3: 'Read the live result and cross-check source-attributed data below.',
  oldToNew: 'Old value → New value',
  noMatch: 'No matching entries',
};

const DE: PlayerStrings = {
  quickAnswer: 'Was du sofort nutzen kannst', openTool: 'Öffnen', sourceAndAudit: 'Quellenrichtlinie & Prüfdetails',
  verificationLegend: 'Verifikationsstufen', communityDataNote: 'Von der Community gesammelte und im Spiel getestete Werte; keine von Rockstar veröffentlichten Tabellen.',
  ingameRatings: 'Menü-Werte und Wirtschaftsdaten, von Spielern und Community-Datenbanken geprüft.',
  editableModel: 'Rechner-Standardwerte sind editierbare Modellschätzungen, keine offiziellen Spielwerte.',
  pendingNote: 'Wartet auf eine offizielle Rockstar-Ankündigung; keine Werte werden erfunden.',
  officialOnly: 'Direkt durch Rockstar Games oder Take-Two Interactive belegt.',
  acceleration: 'Beschleunigung', handling: 'Handling', offroad: 'Gelände', strength: 'Stabilität',
  registration: 'Anmeldung', sellPrice: 'Verkaufspreis', accuracy: 'Präzision', magazine: 'Magazin',
  songs: 'Titel', genre: 'Genre', payout: 'Ausbeute', required100: 'Für 100 %', totalInGame: 'Im Spiel',
  code: 'Steuerkreuz-Code', howToEnter: 'Eingabe', trophyWarning: 'Ein Cheat deaktiviert Speichern, Trophäen und Erfolge für den Rest der Sitzung. Vorher speichern.',
  chapter: 'Kapitel', mainMissions: 'Hauptmissionen', trophyList: 'Trophäen-Checkliste', collectibleTotals: 'Sammelobjekte & 100-%-Anforderungen',
  bankPayouts: 'Bank- und Ladenausbeuten', garagePrices: 'Garagen- und Hauspreise', topSpeedLeaderboard: 'Gemessene Höchstgeschwindigkeiten',
  storyChapters: 'Storykapitel & Missionen', moneyMethods: 'Geldverdienstmethoden', pcStatusTitle: 'PC-Veröffentlichungsstatus',
  pcConsoleBaseline: 'Konsolen-Basis (offiziell)', pcEstimateTitle: 'PC-Hardware- & Einstellungs-Schätzer', pcModTitle: 'PC-Mod-Planer',
  pcCommandsTitle: 'Konsolen-Leistung & Einstellungen', pcTrackerTitle: 'PC-Release-Tracker', example: 'Beispiel',
  dataAttribution: 'Community-Datenquellen und Kreuzprüfung:', allCodes: 'Alle Codes', codesSummary: 'verifizierte Codes · PS5/Xbox-Sequenzen ansehen', nextInWorkflow: 'Nächster Schritt',   relatedContent: 'Passende Rechner & Daten',
  featuredData: 'Ausgewählte Spielwerte',
  viewSource: 'Quelle',
  reportError: 'Datenfehler melden',
  methodologyLink: 'Methodik & Änderungsverlauf',
  pcBoundary: 'Offizielle Konsolen-Basis: PlayStation 5 / Xbox Series X|S, 30 FPS Ziel, maximal 212 GB Installationsgröße. Die PC-Edition ist nicht angekündigt (Ausstehend) — diese Seite ist ein Planungsrahmen und eine Hardware-Schätzung, keine offiziellen PC-Anforderungen.',
  pcCommandsFramework: 'Für PC wurden keine Konsolenbefehle veröffentlicht oder umgesetzt. Dieser Abschnitt ist eine Konsolen-Einstellungsreferenz und ein Platzhalter-Rahmen für künftige PC-Befehlsdokumentation.',

  pcSimulatorNote: "Konservatives Preset für Ihre Ziel-FPS: die höchste Qualitätsstufe, die voraussichtlich nahe an dieser Bildrate bleibt, mit minimalem Upscaling. Editierbare Modellschätzung, keine offizielle PC-Anforderung.",
  howToStep1: 'Öffne das Werkzeug und prüfe die klar gekennzeichneten Eingaben.',
  howToStep2: 'Gib eigene Werte ein oder nutze editierbare Modellschätzungen als Startpunkt.',
  howToStep3: 'Lies das Live-Ergebnis und gleiche die unten quellenbasierte Daten ab.',
  oldToNew: 'Alter Wert → Neuer Wert',
  noMatch: 'Keine Treffer',
};

const FR: PlayerStrings = {
  quickAnswer: 'Ce que vous pouvez utiliser maintenant', openTool: 'Ouvrir', sourceAndAudit: 'Politique de sources & vérification',
  verificationLegend: 'Niveaux de vérification', communityDataNote: 'Valeurs compilées par la communauté et testées en jeu ; pas de tableaux publiés par Rockstar.',
  ingameRatings: 'Notes du menu en jeu et valeurs économiques vérifiées par les joueurs et bases communautaires.',
  editableModel: 'Les valeurs par défaut des calculateurs sont des estimations de modèle modifiables.',
  pendingNote: 'En attente d’une annonce officielle Rockstar ; aucune valeur n’est inventée.',
  officialOnly: 'Directement étayé par Rockstar Games ou Take-Two Interactive.',
  acceleration: 'Accélération', handling: 'Tenue de route', offroad: 'Hors-route', strength: 'Solidité',
  registration: 'Immatriculation', sellPrice: 'Prix de vente', accuracy: 'Précision', magazine: 'Chargeur',
  songs: 'Titres', genre: 'Genre', payout: 'Butin', required100: 'Pour 100 %', totalInGame: 'En jeu',
  code: 'Code directionnel', howToEnter: 'Saisie', trophyWarning: 'Activer une triche désactive la sauvegarde, les trophées et succès pour le reste de la session. Sauvegardez d’abord.',
  chapter: 'Chapitre', mainMissions: 'Missions principales', trophyList: 'Liste des trophées', collectibleTotals: 'Collectibles & exigences 100 %',
  bankPayouts: 'Butins de banques et boutiques', garagePrices: 'Prix des garages et refuges', topSpeedLeaderboard: 'Classement des vitesses mesurées',
  storyChapters: 'Chapitres et missions', moneyMethods: 'Moyens de gagner de l’argent', pcStatusTitle: 'Statut de la version PC',
  pcConsoleBaseline: 'Base console (officielle)', pcEstimateTitle: 'Estimateur PC matériel & réglages', pcModTitle: 'Planificateur de mods PC',
  pcCommandsTitle: 'Performances et réglages console', pcTrackerTitle: 'Suivi de sortie PC', example: 'Exemple',
  dataAttribution: 'Données communautaires compilées et vérifiées depuis', allCodes: 'Tous les codes', codesSummary: 'codes vérifiés · voir les séquences PS5/Xbox', nextInWorkflow: 'Étape suivante',   relatedContent: 'Outils et données associés',
  featuredData: 'Valeurs en jeu à la une',
  viewSource: 'Source',
  reportError: 'Signaler une erreur de données',
  methodologyLink: 'Méthodologie et journal des modifications',
  pcBoundary: 'Base console officielle : PlayStation 5 / Xbox Series X|S, objectif 30 FPS, 212 Go maximum. L’édition PC n’est pas annoncée (En attente) — cette page est un cadre de planification et une estimation matérielle, pas des configurations PC officielles.',
  pcCommandsFramework: 'Aucune commande console PC n’est publiée ni implémentée. Cette section est une référence des réglages console et un cadre provisoire pour une future documentation des commandes PC.',

  pcSimulatorNote: "Préréglage conservateur pour votre FPS cible : le niveau visuel le plus élevé censé rester proche de cette cadence, avec un upscaling minimal. Estimation de modèle modifiable, pas une configuration PC officielle.",
  howToStep1: 'Ouvrez l’outil et vérifiez les champs clairement étiquetés.',
  howToStep2: 'Saisissez vos propres valeurs ou partez d’estimations de modèle modifiables.',
  howToStep3: 'Lisez le résultat en direct et recoupez les données sourcées ci-dessous.',
  oldToNew: 'Ancienne valeur → Nouvelle valeur',
  noMatch: 'Aucun résultat',
};

const ES: PlayerStrings = {
  quickAnswer: 'Lo que puedes usar ahora mismo', openTool: 'Abrir', sourceAndAudit: 'Política de fuentes y verificación',
  verificationLegend: 'Niveles de verificación', communityDataNote: 'Valores recopilados por la comunidad y probados en juego; no son tablas publicadas por Rockstar.',
  ingameRatings: 'Valoraciones del menú del juego y cifras económicas verificadas por jugadores y bases comunitarias.',
  editableModel: 'Los valores por defecto de las calculadoras son estimaciones de modelo editables.',
  pendingNote: 'A la espera de un anuncio oficial de Rockstar; no se inventan valores.',
  officialOnly: 'Respaldado directamente por publicaciones de Rockstar Games o Take-Two Interactive.',
  acceleration: 'Aceleración', handling: 'Manejo', offroad: 'Fuera de carretera', strength: 'Resistencia',
  registration: 'Registro', sellPrice: 'Venta', accuracy: 'Precisión', magazine: 'Cargador',
  songs: 'Canciones', genre: 'Género', payout: 'Botín', required100: 'Para 100 %', totalInGame: 'En el juego',
  code: 'Código de cruceta', howToEnter: 'Cómo introducirlo', trophyWarning: 'Usar un truco desactiva guardado, trofeos y logros durante el resto de la sesión. Guarda antes.',
  chapter: 'Capítulo', mainMissions: 'Misiones principales', trophyList: 'Lista de trofeos', collectibleTotals: 'Coleccionables y requisitos del 100 %',
  bankPayouts: 'Botines de bancos y tiendas', garagePrices: 'Precios de garajes y refugios', topSpeedLeaderboard: 'Récords de velocidad medidos',
  storyChapters: 'Capítulos y misiones', moneyMethods: 'Formas de ganar dinero', pcStatusTitle: 'Estado de la versión PC',
  pcConsoleBaseline: 'Base en consola (oficial)', pcEstimateTitle: 'Estimador de hardware y ajustes PC', pcModTitle: 'Planificador de mods PC',
  pcCommandsTitle: 'Rendimiento y ajustes en consola', pcTrackerTitle: 'Seguimiento de lanzamiento PC', example: 'Ejemplo',
  dataAttribution: 'Datos comunitarios compilados y contrastados desde', allCodes: 'Todos los códigos', codesSummary: 'códigos verificados · ver secuencias PS5/Xbox', nextInWorkflow: 'Siguiente paso',   relatedContent: 'Herramientas y datos relacionados',
  featuredData: 'Datos destacados en juego',
  viewSource: 'Fuente',
  reportError: 'Informar de un error de datos',
  methodologyLink: 'Metodología y registro de cambios',
  pcBoundary: 'Base oficial de consola: PlayStation 5 / Xbox Series X|S, objetivo de 30 FPS y 212 GB máximos. La edición PC no está anunciada (Pendiente): esta página es un marco de planificación y una estimación de hardware, no requisitos oficiales de PC.',
  pcCommandsFramework: 'No se han publicado ni implementado comandos de consola para PC. Esta sección es una referencia de ajustes de consola y un marco provisional para futura documentación de comandos PC.',

  pcSimulatorNote: "Ajuste conservador para tus FPS objetivo: el nivel visual más alto que debería mantenerse cerca de esa tasa, con el mínimo upscaling. Estimación de modelo editable, no un requisito oficial de PC.",
  howToStep1: 'Abre la herramienta y revisa los campos claramente etiquetados.',
  howToStep2: 'Introduce tus propios valores o parte de estimaciones de modelo editables.',
  howToStep3: 'Lee el resultado en directo y contrasta los datos con fuente más abajo.',
  oldToNew: 'Valor anterior → Valor nuevo',
  noMatch: 'Sin coincidencias',
};

const IT: PlayerStrings = {
  quickAnswer: 'Cosa puoi usare subito', openTool: 'Apri', sourceAndAudit: 'Politica delle fonti e verifica',
  verificationLegend: 'Livelli di verifica', communityDataNote: 'Valori raccolti dalla community e testati in gioco; non tabelle pubblicate da Rockstar.',
  ingameRatings: 'Valutazioni del menu di gioco e cifre economiche verificate da giocatori e database community.',
  editableModel: 'I valori predefiniti delle calcolatrici sono stime di modello modificabili.',
  pendingNote: 'In attesa di un annuncio ufficiale Rockstar; nessun valore inventato.',
  officialOnly: 'Direttamente documentato da Rockstar Games o Take-Two Interactive.',
  acceleration: 'Accelerazione', handling: 'Manovrabilità', offroad: 'Fuoristrada', strength: 'Resistenza',
  registration: 'Registrazione', sellPrice: 'Vendita', accuracy: 'Precisione', magazine: 'Caricatore',
  songs: 'Brani', genre: 'Genere', payout: 'Bottino', required100: 'Per il 100 %', totalInGame: 'Nel gioco',
  code: 'Codice direzionale', howToEnter: 'Inserimento', trophyWarning: 'Attivare un codice disabilita salvataggio, trofei e obiettivi per il resto della sessione. Salva prima.',
  chapter: 'Capitolo', mainMissions: 'Missioni principali', trophyList: 'Elenco trofei', collectibleTotals: 'Collezionabili e requisiti 100 %',
  bankPayouts: 'Bottini di banche e negozi', garagePrices: 'Prezzi di garage e rifugi', topSpeedLeaderboard: 'Classifica velocità misurate',
  storyChapters: 'Capitoli e missioni', moneyMethods: 'Modi per guadagnare', pcStatusTitle: 'Stato della versione PC',
  pcConsoleBaseline: 'Base console (ufficiale)', pcEstimateTitle: 'Stimatore hardware e impostazioni PC', pcModTitle: 'Pianificatore mod PC',
  pcCommandsTitle: 'Prestazioni e impostazioni console', pcTrackerTitle: 'Tracker uscita PC', example: 'Esempio',
  dataAttribution: 'Dati community compilati e verificati da', allCodes: 'Tutti i codici', codesSummary: 'codici verificati · vedi sequenze PS5/Xbox', nextInWorkflow: 'Passo successivo',   relatedContent: 'Strumenti e dati correlati',
  featuredData: 'Dati in gioco in evidenza',
  viewSource: 'Fonte',
  reportError: 'Segnala un errore nei dati',
  methodologyLink: 'Metodologia e registro modifiche',
  pcBoundary: 'Base ufficiale console: PlayStation 5 / Xbox Series X|S, obiettivo 30 FPS, massimo 212 GB. L’edizione PC non è annunciata (In attesa): questa pagina è un quadro di pianificazione e una stima hardware, non requisiti PC ufficiali.',
  pcCommandsFramework: 'Nessun comando console PC è stato pubblicato o implementato. Questa sezione è un riferimento alle impostazioni console e un quadro provvisorio per la futura documentazione dei comandi PC.',

  pcSimulatorNote: "Preset conservativo per gli FPS target: il livello visivo più alto che dovrebbe restare vicino a quella frequenza, con il minimo upscaling. Stima di modello modificabile, non un requisito PC ufficiale.",
  howToStep1: 'Apri lo strumento e controlla i campi chiaramente etichettati.',
  howToStep2: 'Inserisci i tuoi valori o parti da stime di modello modificabili.',
  howToStep3: 'Leggi il risultato in tempo reale e confronta i dati con fonte qui sotto.',
  oldToNew: 'Valore precedente → Nuovo valore',
  noMatch: 'Nessun risultato',
};

const PTBR: PlayerStrings = {
  quickAnswer: 'O que você pode usar agora', openTool: 'Abrir', sourceAndAudit: 'Política de fontes e verificação',
  verificationLegend: 'Níveis de verificação', communityDataNote: 'Valores compilados pela comunidade e testados no jogo; não são tabelas publicadas pela Rockstar.',
  ingameRatings: 'Avaliações do menu do jogo e valores econômicos verificados por jogadores e bancos comunitários.',
  editableModel: 'Os padrões das calculadoras são estimativas de modelo editáveis, não valores oficiais.',
  pendingNote: 'Aguardando anúncio oficial da Rockstar; nenhum valor é inventado.',
  officialOnly: 'Diretamente respaldado por publicações da Rockstar Games ou Take-Two Interactive.',
  acceleration: 'Aceleração', handling: 'Direção', offroad: 'Off-road', strength: 'Resistência',
  registration: 'Registro', sellPrice: 'Venda', accuracy: 'Precisão', magazine: 'Carregador',
  songs: 'Músicas', genre: 'Gênero', payout: 'Pagamento', required100: 'Para 100 %', totalInGame: 'No jogo',
  code: 'Código do direcional', howToEnter: 'Como inserir', trophyWarning: 'Ativar um truque desativa salvamento, troféus e conquistas pelo restante da sessão. Salve antes.',
  chapter: 'Capítulo', mainMissions: 'Missões principais', trophyList: 'Lista de troféus', collectibleTotals: 'Colecionáveis e requisitos de 100 %',
  bankPayouts: 'Pagamentos de bancos e lojas', garagePrices: 'Preços de garagens e refúgios', topSpeedLeaderboard: 'Ranking de velocidades medidas',
  storyChapters: 'Capítulos e missões', moneyMethods: 'Formas de ganhar dinheiro', pcStatusTitle: 'Status da versão PC',
  pcConsoleBaseline: 'Base de console (oficial)', pcEstimateTitle: 'Estimador de hardware e ajustes PC', pcModTitle: 'Planejador de mods PC',
  pcCommandsTitle: 'Desempenho e ajustes de console', pcTrackerTitle: 'Rastreador de lançamento PC', example: 'Exemplo',
  dataAttribution: 'Dados comunitários compilados e conferidos em', allCodes: 'Todos os códigos', codesSummary: 'códigos verificados · ver sequências PS5/Xbox', nextInWorkflow: 'Próxima etapa',   relatedContent: 'Ferramentas e dados relacionados',
  featuredData: 'Dados do jogo em destaque',
  viewSource: 'Fonte',
  reportError: 'Reportar erro de dados',
  methodologyLink: 'Metodologia e registro de alterações',
  pcBoundary: 'Base oficial de console: PlayStation 5 / Xbox Series X|S, meta de 30 FPS e 212 GB máximos. A edição PC não foi anunciada (Pendente) — esta página é um quadro de planejamento e uma estimativa de hardware, não requisitos oficiais de PC.',
  pcCommandsFramework: 'Nenhum comando de console para PC foi publicado ou implementado. Esta seção é uma referência de ajustes de console e um quadro provisório para futura documentação de comandos de PC.',

  pcSimulatorNote: "Predefinição conservadora para seus FPS alvo: o nível visual mais alto que deve ficar próximo dessa taxa, com o mínimo de upscaling. Estimativa de modelo editável, não um requisito oficial de PC.",
  howToStep1: 'Abra a ferramenta e confira os campos claramente identificados.',
  howToStep2: 'Insira seus próprios valores ou comece com estimativas de modelo editáveis.',
  howToStep3: 'Leia o resultado ao vivo e confira os dados com fonte abaixo.',
  oldToNew: 'Valor anterior → Novo valor',
  noMatch: 'Nenhum resultado',
};

const JA: PlayerStrings = {
  quickAnswer: '今すぐ使える機能', openTool: '開く', sourceAndAudit: '出典方針と検証詳細',
  verificationLegend: 'データ検証レベル', communityDataNote: 'コミュニティ収集・ゲーム内実測値であり、ロックスター公式発表の数値表ではありません。',
  ingameRatings: 'ゲーム内メニュー評価と経済数値をプレイヤーおよびコミュニティDBで検証。',
  editableModel: '計算ツールの初期値は編集可能なモデル推定値で、公式のゲーム数値ではありません。',
  pendingNote: 'Rockstar の公式発表待ち。数値は捏造しません。',
  officialOnly: 'Rockstar Games または Take-Two Interactive の公式資料に直接裏付けあり。',
  acceleration: '加速', handling: '操縦性', offroad: 'オフロード', strength: '耐久性',
  registration: '登録費用', sellPrice: '売却価格', accuracy: '精度', magazine: '弾数',
  songs: '曲数', genre: 'ジャンル', payout: '報酬', required100: '100% 必要数', totalInGame: '実在数',
  code: '十字キー入力', howToEnter: '入力方法', trophyWarning: 'チートを有効にすると、そのセッション中はセーブ・トロフィー・実績が無効になります。先にセーブしてください。',
  chapter: 'チャプター', mainMissions: 'メインミッション', trophyList: 'トロフィー一覧', collectibleTotals: 'コレクション総数と 100% 条件',
  bankPayouts: '銀行・店舗の報酬', garagePrices: 'ガレージ・隠れ家の価格', topSpeedLeaderboard: '実測最高速ランキング',
  storyChapters: 'ストーリー構成とミッション数', moneyMethods: '稼ぎ方一覧', pcStatusTitle: 'PC版の状況',
  pcConsoleBaseline: 'コンソールの基準値（公式）', pcEstimateTitle: 'PC ハードウェア・設定推定ツール', pcModTitle: 'PC Mod 準備プランナー',
  pcCommandsTitle: 'コンソールの性能・設定リファレンス', pcTrackerTitle: 'PC 発売トラッカー', example: '例',
  dataAttribution: 'コミュニティデータの照合元:', allCodes: '全コード', codesSummary: '検証済みコード · PS5/Xbox の入力手順を見る', nextInWorkflow: '次のステップ',   relatedContent: '関連ツールとデータ',
  featuredData: '注目のゲーム内データ',
  viewSource: '出典',
  reportError: 'データ誤記を報告',
  methodologyLink: '検証方法と更新履歴',
  pcBoundary: '公式コンソール基準：PlayStation 5 / Xbox Series X|S、30FPS目標、最大212GB。PC版は未発表（発表待ち）で、このページは計画用の枠組みとハードウェア推定であり、公式PC要件ではありません。',
  pcCommandsFramework: 'PC向けコンソールコマンドは発表も実装もされていません。この節はコンソールの設定リファレンスであり、将来のPCコマンド文書のための仮枠組みです。',

  pcSimulatorNote: "目標FPS向けの保守的なプリセット：最小限のアップスケーリングでそのフレームレート付近を維持できる見込みの最高画質です。編集可能なモデル推定値であり、公式PC要件ではありません。",
  howToStep1: 'ツールを開き、明示された入力項目を確認します。',
  howToStep2: '自分の数値を入力するか、編集可能なモデル推定値から始めます。',
  howToStep3: 'リアルタイム結果を読み、下の出典付きデータと照合します。',
  oldToNew: '変更前 → 変更後',
  noMatch: '該当なし',
};

const KO: PlayerStrings = {
  quickAnswer: '지금 바로 쓸 수 있는 기능', openTool: '열기', sourceAndAudit: '출처 정책 및 검증 상세',
  verificationLegend: '데이터 검증 단계', communityDataNote: '커뮤니티 수집 및 게임 내 실측값이며, Rockstar 공식 표가 아닙니다.',
  ingameRatings: '게임 내 메뉴 평가와 경제 수치를 플레이어·커뮤니티 DB가 교차 검증했습니다.',
  editableModel: '계산기 기본값은 편집 가능한 모델 추정치이며 공식 게임 수치가 아닙니다.',
  pendingNote: 'Rockstar 공식 발표 대기 중이며, 수치를 임의로 채우지 않습니다.',
  officialOnly: 'Rockstar Games 또는 Take-Two Interactive 공식 자료로 직접 입증됨.',
  acceleration: '가속', handling: '조종성', offroad: '오프로드', strength: '내구성',
  registration: '등록 비용', sellPrice: '판매가', accuracy: '정확도', magazine: '탄창 용량',
  songs: '수록곡', genre: '장르', payout: '보상', required100: '100% 필요', totalInGame: '게임 내 총수',
  code: '방향키 코드', howToEnter: '입력 방법', trophyWarning: '치트를 사용하면 해당 세션 남은 시간 동안 저장·트로피·업적이 비활성화됩니다. 먼저 저장하세요.',
  chapter: '챕터', mainMissions: '메인 미션', trophyList: '트로피 목록', collectibleTotals: '수집품 총수 및 100% 조건',
  bankPayouts: '은행·상점 보상', garagePrices: '차고·은신처 가격', topSpeedLeaderboard: '실측 최고속도 순위',
  storyChapters: '스토리 챕터 및 미션 수', moneyMethods: '돈 버는 방법', pcStatusTitle: 'PC 버전 상태',
  pcConsoleBaseline: '콘솔 기준값 (공식)', pcEstimateTitle: 'PC 하드웨어·설정 추정기', pcModTitle: 'PC 모드 준비 플래너',
  pcCommandsTitle: '게임 콘솔 성능·설정 레퍼런스', pcTrackerTitle: 'PC 출시 트래커', example: '예시',
  dataAttribution: '커뮤니티 데이터 출처 및 교차 검증:', allCodes: '전체 코드', codesSummary: '검증된 치트키 · PS5/Xbox 입력 순서 보기', nextInWorkflow: '다음 단계',   relatedContent: '관련 도구 및 데이터',
  featuredData: '주요 게임 내 데이터',
  viewSource: '출처',
  reportError: '데이터 오류 제보',
  methodologyLink: '검증 방법 및 변경 이력',
  pcBoundary: '공식 콘솔 기준: PlayStation 5 / Xbox Series X|S, 30FPS 목표, 최대 212GB. PC 버전은 공식 발표 대기이며, 이 페이지는 계획 프레임워크와 하드웨어 추정치로 공식 PC 사양이 아닙니다.',
  pcCommandsFramework: 'PC용 명령 콘솔 커맨드는 공개되거나 구현된 것이 없습니다. 이 섹션은 게임 콘솔 설정 레퍼런스이며 향후 PC 명령 문서를 위한 임시 틀입니다.',

  pcSimulatorNote: "목표 FPS에 대한 보수적 프리셋: 최소 업스케일로 해당 프레임레이트 부근을 유지할 것으로 예상되는 최고 화질입니다. 편집 가능한 모델 추정치이며 공식 PC 요구 사항이 아닙니다.",
  howToStep1: '도구를 열고 명확히 표시된 입력 항목을 확인합니다.',
  howToStep2: '직접 입력하거나 편집 가능한 모델 추정치에서 시작합니다.',
  howToStep3: '실시간 결과를 읽고 아래 출처 표시 데이터와 교차 확인합니다.',
  oldToNew: '변경 전 → 변경 후',
  noMatch: '일치 항목 없음',
};

export const STRINGS: Record<Locale, PlayerStrings> = {
  en: EN, de: DE, fr: FR, es: ES, it: IT, 'pt-br': PTBR, ja: JA, ko: KO,
};

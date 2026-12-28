/**
 * Channel-specific FAQ copy. Each channel has its own questions and answers so
 * the shared verification policy lives only on /methodology/ instead of being
 * repeated identically on every hub and core page.
 */
import type { Locale } from '../i18n/index';
import type { EditorialFaq } from './fresh-copy';

export type ChannelKey = 'tools' | 'pc' | 'trackers' | 'database' | 'guides';

type FaqMap = Record<Locale, Record<ChannelKey, EditorialFaq[]>>;

const FAQ: FaqMap = {
  en: {
    tools: [
      { q: 'Are the calculator dollar amounts official in-game prices?', a: 'No. Every calculator starts from editable Model Estimate inputs and shows the formula on the page. Verified in-game prices, registration costs and bank payouts are listed separately with In-Game Tested labels and clickable sources.' },
      { q: 'Will using the Cheat Pad codes affect trophies or saves?', a: 'Yes. Enabling a cheat disables saving, trophies and achievements for the rest of that session. Keep a separate manual save before entering any D-pad sequence.' },
    ],
    pc: [
      { q: 'Are the PC hardware tiers official system requirements?', a: 'No. Rockstar has not announced a PC edition or official PC requirements. The console baseline is Official Confirmed (30 FPS target, 212 GB max), while the hardware tiers and settings simulator are clearly labeled Model Estimate planning tools.' },
      { q: 'Are there working PC console commands or keybinds yet?', a: 'No. No PC console commands have been published or implemented. The console-commands page is a console settings reference and a pending framework for future PC command documentation.' },
    ],
    trackers: [
      { q: 'Where do the 100% requirements, mission counts and trophy targets come from?', a: 'They are Community Verified totals compiled from public GTA VI community databases and in-game lists, reviewed on 2026-12-28. Each category links to its source; the methodology page logs any patch-driven changes.' },
      { q: 'Does checking off items upload my progress?', a: 'No. Checklists, share codes and JSON exports stay in your browser localStorage unless you explicitly copy or export them.' },
    ],
    database: [
      { q: 'Who publishes the vehicle speed, weapon damage and payout tables?', a: 'Rockstar does not publish those numeric tables. They are compiled from community databases and in-game testing, labeled In-Game Tested or Community Verified, and every row carries a clickable source URL.' },
      { q: 'What happens when a game patch changes a value?', a: 'The affected row is re-checked against the linked source, its Last Verified date is refreshed, and the old-to-new change is recorded in the methodology changelog.' },
    ],
    guides: [
      { q: 'What is the boundary between official facts and community figures in these guides?', a: 'Release date, launch platforms, protagonists and Leonida regions are Official Confirmed from Rockstar/Take-Two. Vehicle ratings, weapon stats, prices, payouts and collectible totals are Community Verified or In-Game Tested with attribution.' },
      { q: 'Are the money amounts in the guides guaranteed payouts?', a: 'No. Shop and vault payouts vary by target and run. Treat any calculator figure as an editable Model Estimate and cross-check the linked database rows before planning a grind.' },
    ],
  },
  de: {
    tools: [
      { q: 'Sind die Dollar-Beträge der Rechner offizielle Spielpreise?', a: 'Nein. Jeder Rechner startet mit editierbaren Modellschätzungen und zeigt die Formel auf der Seite. Geprüfte Spielpreise, Anmeldungskosten und Bankausbeuten stehen getrennt mit der Kennzeichnung Im Spiel getestet und anklickbaren Quellen.' },
      { q: 'Wirken sich die Cheat-Codes auf Trophäen oder Speicherstände aus?', a: 'Ja. Ein aktivierter Cheat deaktiviert Speichern, Trophäen und Erfolge für den Rest der Sitzung. Legen Sie vor der Eingabe einer Steuerkreuz-Folge einen separaten manuellen Speicherstand an.' },
    ],
    pc: [
      { q: 'Sind die PC-Hardware-Stufen offizielle Systemanforderungen?', a: 'Nein. Rockstar hat weder eine PC-Edition noch offizielle PC-Anforderungen angekündigt. Die Konsolen-Basis ist offiziell bestätigt (30 FPS Ziel, maximal 212 GB); Hardware-Stufen und Simulator sind klar als Modellschätzung gekennzeichnet.' },
      { q: 'Gibt es bereits funktionierende PC-Konsolenbefehle oder Tastenbelegungen?', a: 'Nein. Es wurden keine PC-Konsolenbefehle veröffentlicht oder umgesetzt. Die Seite ist eine Konsolen-Einstellungsreferenz und ein ausstehender Rahmen für künftige PC-Befehlsdokumentation.' },
    ],
    trackers: [
      { q: 'Woher stammen die 100-%-Anforderungen, Missionenzahlen und Trophäen?', a: 'Aus community-verifizierten Gesamtzahlen öffentlicher GTA-6-Datenbanken und Spielerlisten, geprüft am 2026-12-28. Jede Kategorie verlinkt die Quelle; Änderungen nach Patches stehen im Änderungsverlauf der Methodikseite.' },
      { q: 'Wird mein Fortschritt beim Abhaken hochgeladen?', a: 'Nein. Checklisten, Freigabecodes und JSON-Exporte bleiben im lokalen localStorage, sofern Sie nichts aktiv kopieren oder exportieren.' },
    ],
    database: [
      { q: 'Wer veröffentlicht die Tabellen zu Fahrzeugtempo, Waffenschaden und Ausbeuten?', a: 'Rockstar veröffentlicht diese Zahlen nicht. Sie stammen aus Community-Datenbanken und Spielertests, sind als Im Spiel getestet oder Community-verifiziert gekennzeichnet und jede Zeile verlinkt eine anklickbare Quell-URL.' },
      { q: 'Was passiert bei einer Patch-Änderung?', a: 'Der betroffene Eintrag wird anhand der verlinkten Quelle erneut geprüft, das Prüfdatum aktualisiert und die Änderung von alt auf neu im Änderungsverlauf dokumentiert.' },
    ],
    guides: [
      { q: 'Wo liegt die Grenze zwischen offiziellen Fakten und Community-Werten?', a: 'Veröffentlichungsdatum, Startplattformen, Protagonisten und Leonida-Regionen sind offiziell bestätigt. Fahrzeugwerte, Waffendaten, Preise, Ausbeuten und Sammelobjekte sind Community-verifiziert oder im Spiel getestet und mit Quellen versehen.' },
      { q: 'Sind die Geldbeträge in den Ratgebern garantierte Auszahlungen?', a: 'Nein. Laden- und Tresorausbeuten variieren je nach Ziel und Durchlauf. Betrachten Sie Rechnerwerte als editierbare Modellschätzungen und prüfen Sie die verlinkten Datenzeilen vorab.' },
    ],
  },
  fr: {
    tools: [
      { q: 'Les montants en dollars des calculateurs sont-ils des prix officiels ?', a: 'Non. Chaque calculateur part de paramètres modifiables (estimation modèle) et affiche sa formule. Les prix, frais d’immatriculation et butins vérifiés en jeu figurent séparément avec la mention Testé en jeu et des sources cliquables.' },
      { q: 'Les codes du répertoire affectent-ils les trophées ou la sauvegarde ?', a: 'Oui. Activer une triche désactive la sauvegarde, les trophées et les succès pour le reste de la session. Créez une sauvegarde manuelle distincte avant toute saisie.' },
    ],
    pc: [
      { q: 'Les paliers matériels PC sont-ils des configurations officielles ?', a: 'Non. Rockstar n’a annoncé ni édition PC ni configuration officielle. La base console est Confirmé officiellement (30 FPS cibles, 212 Go max) ; les paliers matériels et le simulateur sont des estimations de modèle.' },
      { q: 'Existe-t-il déjà des commandes console ou touches PC ?', a: 'Non. Aucune commande console PC n’a été publiée ni implémentée. Cette page est une référence des réglages console et un cadre en attente pour une future documentation PC.' },
    ],
    trackers: [
      { q: 'D’où viennent les exigences 100 %, les comptes de missions et les trophées ?', a: 'De totaux vérifiés par la communauté à partir de bases publiques et de listes de joueurs, contrôlés le 2026-12-28. Chaque catégorie renvoie à sa source ; les évolutions sont consignées sur la page de méthodologie.' },
      { q: 'Mes cases cochées sont-elles envoyées en ligne ?', a: 'Non. Listes, codes de partage et exports JSON restent dans le localStorage du navigateur sauf copie ou export volontaire.' },
    ],
    database: [
      { q: 'Qui publie les tableaux de vitesses, dégâts et butins ?', a: 'Rockstar ne publie pas ces tableaux chiffrés. Ils proviennent de bases communautaires et de tests en jeu, sont étiquetés Testé en jeu ou Vérifié par la communauté, et chaque ligne comporte une URL source cliquable.' },
      { q: 'Que se passe-t-il après un correctif du jeu ?', a: 'La ligne concernée est revérifiée via sa source liée, la date de contrôle est actualisée et l’ancienne valeur comme la nouvelle sont consignées dans le journal de modifications.' },
    ],
    guides: [
      { q: 'Quelle est la frontière entre faits officiels et valeurs communautaires ?', a: 'Date de sortie, plateformes, personnages et régions de Leonida sont Confirmé officiellement. Notes véhicules, dégâts, prix, butins et collectibles sont Vérifié par la communauté ou Testé en jeu avec attribution.' },
      { q: 'Les sommes indiquées sont-elles des paiements garantis ?', a: 'Non. Les butins varient selon la cible et la partie. Considérez les chiffres des calculateurs comme des estimations modifiables et vérifiez les lignes de base liées.' },
    ],
  },
  es: {
    tools: [
      { q: '¿Son oficiales los importes en dólares de las calculadoras?', a: 'No. Cada calculadora parte de valores editables (estimación del modelo) y muestra la fórmula. Los precios, registros y botines verificados en juego aparecen por separado con la etiqueta Probado en juego y fuentes clicables.' },
      { q: '¿Afectan los códigos del panel a los trofeos o al guardado?', a: 'Sí. Activar un truco desactiva guardado, trofeos y logros durante el resto de la sesión. Haz una partida guardada manual antes de introducir cualquier secuencia.' },
    ],
    pc: [
      { q: '¿Son requisitos oficiales los niveles de hardware PC?', a: 'No. Rockstar no ha anunciado edición PC ni requisitos oficiales. La base de consola está Confirmado oficialmente (30 FPS objetivo, 212 GB máx.); los niveles y el simulador son estimaciones del modelo.' },
      { q: '¿Ya existen comandos de consola o teclas para PC?', a: 'No. No se han publicado ni implementado comandos de consola PC. Esta página es una referencia de ajustes de consola y un marco pendiente para futura documentación de comandos PC.' },
    ],
    trackers: [
      { q: '¿De dónde salen los requisitos del 100 %, las misiones y los trofeos?', a: 'De totales verificados por la comunidad a partir de bases públicas y listas de jugadores, revisados el 2026-12-28. Cada categoría enlaza su fuente y los cambios aparecen en la metodología.' },
      { q: '¿Se sube mi progreso al marcar elementos?', a: 'No. Listas, códigos de compartición y exportaciones JSON permanecen en localStorage salvo que los copies o exportes manualmente.' },
    ],
    database: [
      { q: '¿Quién publica las tablas de velocidad, daño y botines?', a: 'Rockstar no publica esas tablas numéricas. Se recopilan de bases comunitarias y pruebas en juego, se etiquetan como Probado en juego o Verificado por la comunidad y cada fila incluye una URL de origen clicable.' },
      { q: '¿Qué ocurre cuando un parche cambia un valor?', a: 'La fila se vuelve a comprobar con la fuente enlazada, se actualiza la fecha de revisión y el cambio de valor antiguo a nuevo queda registrado en el registro de cambios.' },
    ],
    guides: [
      { q: '¿Dónde está el límite entre hechos oficiales y datos comunitarios?', a: 'Fecha de lanzamiento, plataformas, protagonistas y regiones de Leonida son Confirmado oficialmente. Estadísticas, precios, botines y coleccionables son Verificado por la comunidad o Probado en juego con atribución.' },
      { q: '¿Son garantizados los importes de las guías?', a: 'No. Los botines varían según el objetivo y la partida. Trata las cifras de las calculadoras como estimaciones editables y contrasta las filas de base enlazadas.' },
    ],
  },
  it: {
    tools: [
      { q: 'Gli importi in dollari delle calcolatrici sono prezzi ufficiali?', a: 'No. Ogni calcolatrice parte da valori modificabili (stima del modello) e mostra la formula. Prezzi, immatricolazioni e bottini verificati in gioco sono mostrati separatamente con l’etichetta Testato in gioco e fonti cliccabili.' },
      { q: 'I codici del pannello influiscono su trofei o salvataggi?', a: 'Sì. Attivare un codice disabilita salvataggio, trofei e obiettivi per il resto della sessione. Crea un salvataggio manuale separato prima di inserire una sequenza.' },
    ],
    pc: [
      { q: 'I livelli hardware PC sono requisiti ufficiali?', a: 'No. Rockstar non ha annunciato un’edizione PC né requisiti ufficiali. La base console è Confermato ufficialmente (30 FPS obiettivo, 212 GB max); livelli e simulatore sono stime di modello.' },
      { q: 'Esistono già comandi console o tasti per PC?', a: 'No. Nessun comando console PC è stato pubblicato o implementato. Questa pagina è un riferimento alle impostazioni console e un quadro in attesa per futura documentazione PC.' },
    ],
    trackers: [
      { q: 'Da dove arrivano i requisiti 100 %, le missioni e i trofei?', a: 'Da totali verificati dalla community su database pubblici ed elenchi di giocatori, controllati il 2026-12-28. Ogni categoria rimanda alla fonte; le variazioni sono registrate nella metodologia.' },
      { q: 'I progressi spuntati vengono caricati online?', a: 'No. Liste, codici di condivisione ed export JSON restano nel localStorage del browser salvo copia o export volontario.' },
    ],
    database: [
      { q: 'Chi pubblica le tabelle di velocità, danno e bottini?', a: 'Rockstar non pubblica queste tabelle numeriche. Provengono da database community e test in gioco, sono etichettate Testato in gioco o Verificato dalla community e ogni riga ha un URL sorgente cliccabile.' },
      { q: 'Cosa succede quando una patch modifica un valore?', a: 'La riga viene ricontrollata sulla fonte collegata, la data di verifica è aggiornata e il passaggio dal valore vecchio al nuovo è registrato nel log modifiche.' },
    ],
    guides: [
      { q: 'Qual è il confine tra fatti ufficiali e dati community?', a: 'Data di uscita, piattaforme, personaggi e regioni di Leonida sono Confermato ufficialmente. Statistiche, prezzi, bottini e collezionabili sono Verificato dalla community o Testato in gioco con attribuzione.' },
      { q: 'Gli importi delle guide sono pagamenti garantiti?', a: 'No. I bottini variano in base all’obiettivo e alla partita. Considera i valori delle calcolatrici come stime modificabili e verifica le righe di database collegate.' },
    ],
  },
  'pt-br': {
    tools: [
      { q: 'Os valores em dólar das calculadoras são preços oficiais do jogo?', a: 'Não. Cada calculadora começa com padrões editáveis (estimativa do modelo) e mostra a fórmula. Preços, registro e pagamentos verificados no jogo aparecem separadamente com a etiqueta Testado no jogo e fontes clicáveis.' },
      { q: 'Os códigos do painel afetam troféus ou salvamentos?', a: 'Sim. Ativar um truque desativa salvamento, troféus e conquistas pelo restante da sessão. Faça um salvamento manual separado antes de inserir qualquer sequência.' },
    ],
    pc: [
      { q: 'Os níveis de hardware PC são requisitos oficiais?', a: 'Não. A Rockstar não anunciou edição PC nem requisitos oficiais. A base de console é Confirmado oficialmente (meta de 30 FPS, 212 GB máx.); os níveis e o simulador são estimativas do modelo.' },
      { q: 'Já existem comandos de console ou teclas para PC?', a: 'Não. Nenhum comando de console para PC foi publicado ou implementado. Esta página é uma referência de ajustes de console e um quadro pendente para futura documentação de PC.' },
    ],
    trackers: [
      { q: 'De onde vêm os requisitos de 100 %, missões e troféus?', a: 'De totais verificados pela comunidade em bancos públicos e listas de jogadores, revisados em 2026-12-28. Cada categoria aponta para a fonte; mudanças ficam registradas na metodologia.' },
      { q: 'Meu progresso marcado é enviado para a internet?', a: 'Não. Listas, códigos de compartilhamento e exports JSON permanecem no localStorage do navegador, salvo cópia ou export explícito.' },
    ],
    database: [
      { q: 'Quem publica as tabelas de velocidade, dano e pagamentos?', a: 'A Rockstar não publica essas tabelas numéricas. Elas vêm de bancos comunitários e testes no jogo, são rotuladas como Testado no jogo ou Verificado pela comunidade e cada linha traz uma URL de fonte clicável.' },
      { q: 'O que acontece quando um patch altera um valor?', a: 'A linha é reconferida na fonte vinculada, a data de verificação é atualizada e a mudança do valor antigo para o novo é registrada no histórico de alterações.' },
    ],
    guides: [
      { q: 'Qual é o limite entre fatos oficiais e dados da comunidade?', a: 'Data de lançamento, plataformas, personagens e regiões de Leonida são Confirmado oficialmente. Estatísticas, preços, pagamentos e colecionáveis são Verificado pela comunidade ou Testado no jogo com atribuição.' },
      { q: 'Os valores dos guias são pagamentos garantidos?', a: 'Não. Os pagamentos variam conforme o alvo e a partida. Trate os números das calculadoras como estimativas editáveis e confira as linhas de banco de dados vinculadas.' },
    ],
  },
  ja: {
    tools: [
      { q: '計算機のドル金額はゲーム公式の価格ですか？', a: 'いいえ。各計算機は編集可能なモデル推定値から始まり、計算式をページ内に表示します。ゲーム内で確認された価格・登録費・銀行報酬は「ゲーム内実測」として別に掲載し、出典リンクを付けています。' },
      { q: 'コード一覧の入力はトロフィーやセーブに影響しますか？', a: 'はい。チートを有効にすると、そのセッション中はセーブ・トロフィー・実績が無効になります。入力前に別の手動セーブを作成してください。' },
    ],
    pc: [
      { q: 'PCハードウェア区分は公式要件ですか？', a: 'いいえ。RockstarはPC版も公式要件も発表していません。コンソール基準のみ「公式確認済み」（30FPS目標・最大212GB）で、ハードウェア区分とシミュレーターはモデル推定値として明示しています。' },
      { q: 'PC向けコンソールコマンドやキー設定は既にありますか？', a: 'いいえ。PC用コンソールコマンドは発表も実装もされていません。このページはコンソール設定のリファレンスであり、将来のPCコマンド文書に向けた発表待ちの枠組みです。' },
    ],
    trackers: [
      { q: '100%条件・ミッション数・トロフィー目標の出典は？', a: '公開コミュニティDBとプレイヤー一覧から収集したコミュニティ検証済みの総数で、2026-12-28に確認しました。各カテゴリに出典リンクがあり、パッチ変更は検証方法ページの更新履歴に記録します。' },
      { q: 'チェックした進捗はアップロードされますか？', a: 'いいえ。チェックリスト・共有コード・JSON書き出しはブラウザのlocalStorageに留まり、明示的にコピーや書き出しをしない限り送信されません。' },
    ],
    database: [
      { q: '車両速度・武器ダメージ・報酬表は誰が発表していますか？', a: 'Rockstarはこれらの数値表を発表していません。コミュニティDBとゲーム内実測から収集し「ゲーム内実測」または「コミュニティ検証済み」と表示、各行にクリック可能な出典URLを付けています。' },
      { q: 'パッチで数値が変わった場合はどうなりますか？', a: '該当行をリンク先の出典で再確認し、確認日を更新したうえで、変更前→変更後を検証方法ページの更新履歴に記録します。' },
    ],
    guides: [
      { q: '公式事実とコミュニティ数値の境界はどこですか？', a: '発売日・プラットフォーム・主人公・レオニダ地域は「公式確認済み」、車両評価・武器性能・価格・報酬・収集品は「コミュニティ検証済み」または「ゲーム内実測」として出典を明記しています。' },
      { q: 'ガイドの金額は必ず受け取れる報酬ですか？', a: 'いいえ。店舗や金庫の報酬は対象や周回ごとに変動します。計算機の数値は編集可能な推定値として扱い、リンク先のデータ行で照合してください。' },
    ],
  },
  ko: {
    tools: [
      { q: '계산기 달러 금액은 게임 공식 가격인가요?', a: '아니요. 각 계산기는 편집 가능한 모델 추정치로 시작하며 계산식이 페이지에 표시됩니다. 게임 내 확인된 가격·등록비·은행 보상은 「게임 내 실측」으로 별도 표시되고 출처 링크가 붙어 있습니다.' },
      { q: '코드 입력이 트로피나 세이브에 영향을 주나요?', a: '네. 치트를 켜면 해당 세션 남은 동안 저장·트로피·업적이 비활성화됩니다. 입력 전에 별도 수동 세이브를 만들어 두세요.' },
    ],
    pc: [
      { q: 'PC 하드웨어 등급은 공식 사양인가요?', a: '아니요. Rockstar는 PC 버전과 공식 사양을 발표하지 않았습니다. 콘솔 기준값만 「공식 확인됨」(30FPS 목표, 최대 212GB)이며, 하드웨어 등급과 시뮬레이터는 모델 추정치로 명시되어 있습니다.' },
      { q: 'PC용 명령 콘솔 커맨드이나 키 설정이 이미 있나요?', a: '아니요. PC용 명령 콘솔 커맨드은 공개되거나 구현된 것이 없습니다. 이 페이지는 게임 콘솔 설정 레퍼런스이며 향후 PC 커맨드 문서를 위한 공식 발표 대기 틀입니다.' },
    ],
    trackers: [
      { q: '100% 조건·미션 수·트로피 목록의 출처는 어디인가요?', a: '공개 커뮤니티 DB와 플레이어 목록에서 수집한 커뮤니티 검증 총수이며 2026-12-28에 확인했습니다. 각 항목에 출처 링크가 있고 패치 변경은 검증 방법 페이지의 변경 이력에 기록됩니다.' },
      { q: '체크한 진행 상황이 업로드되나요?', a: '아니요. 체크리스트·공유 코드·JSON 내보내기는 브라우저 localStorage에만 저장되며 직접 복사하거나 내보내지 않으면 전송되지 않습니다.' },
    ],
    database: [
      { q: '차량 속도·무기 데미지·보상표는 누가 공개하나요?', a: 'Rockstar는 해당 수치표를 공개하지 않습니다. 커뮤니티 DB와 게임 내 실측으로 수집해 「게임 내 실측」 또는 「커뮤니티 검증됨」으로 표시하며, 각 행에 클릭 가능한 출처 URL을 붙였습니다.' },
      { q: '패치로 수치가 바뀌면 어떻게 되나요?', a: '해당 행을 연결된 출처에서 재확인하고 확인일을 갱신한 뒤, 변경 전→변경 후 내역을 검증 방법 페이지의 변경 이력에 기록합니다.' },
    ],
    guides: [
      { q: '공식 사실과 커뮤니티 수치의 경계는 어디인가요?', a: '출시일·플랫폼·주인공·레오니다 지역은 「공식 확인됨」, 차량·무기·가격·보상·수집품은 「커뮤니티 검증됨」 또는 「게임 내 실측」으로 출처를 명시합니다.' },
      { q: '가이드의 금액이 보장된 보상인가요?', a: '아니요. 상점·금고 보상은 대상과 회차에 따라 달라집니다. 계산기 수치는 편집 가능한 추정치로 보고 연결된 데이터 행과 교차 확인하세요.' },
    ],
  },
};

export function channelFaq(locale: Locale, route: string): EditorialFaq[] {
  const ch = (route.split('/')[0] || 'tools') as ChannelKey;
  return FAQ[locale][ch] || FAQ[locale].tools;
}

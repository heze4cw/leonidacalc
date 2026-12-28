/**
 * Fresh, non-contradictory editorial copy for the 5 channel hubs.
 * Replaces the legacy "empty placeholder / Rockstar has not published" notes,
 * while keeping exact official facts and the 5-level verification policy.
 */
import type { Locale } from '../i18n/index';
import { channelFaq } from './channel-faq';

export interface EditorialSection { h: string; p: string; }
export interface EditorialFaq { q: string; a: string; }
export interface Editorial {
  lead: string;
  sections: EditorialSection[];
  faq: EditorialFaq[];
}

interface LangCopy {
  hubLead: Record<string, string>;
  hubFocus: Record<string, { h: string; p: string }>;
  hubPractice: Record<string, { h: string; p: string }>;
  factsPara: string;
  communityPara: string;
  modelPara: string;
  pendingPara: string;
  sourcesPara: string;
  faq: [EditorialFaq, EditorialFaq, EditorialFaq];
}

const C: Record<Locale, LangCopy> = {
  en: {
    hubLead: {
      tools: 'Ready-to-use calculators and a 61-code reference. Enter your own numbers or start from clearly labeled editable defaults; every result is computed live in your browser.',
      pc: 'Track the official console baseline, test hardware combinations in the settings simulator, and plan console performance or future PC mods with transparent assumptions.',
      trackers: 'Check off real in-game collectibles, 91 main missions across five chapters, 55 trophies and 100% completion targets. Progress saves locally in your browser.',
      database: 'Browse in-game tested vehicle ratings, weapon damage charts, bank payouts, garage prices, collectible totals and radio stations with source attribution on every view.',
      guides: 'Practical answers built from official Rockstar facts, in-game tested figures and clearly labeled budgeting formulas — no invented statistics.',
    },
    hubFocus: {
      tools: { h: 'Calculators and code reference built for immediate use', p: 'Money Per Hour, Heist Splitter, Loadout Calculator, Tuning Budget, Session Route Planner and the PC Settings Simulator all accept editable inputs and show a numeric result immediately. The Cheat Pad lists 61 community-verified D-pad sequences for PS5 and Xbox Series X|S with unlock conditions and a clear trophy warning. Official Rockstar facts are never mixed with modeling defaults: each view shows its own verification level.' },
      pc: { h: 'From official console facts to editable PC estimates', p: 'Rockstar has confirmed a November 19, 2026 launch on PlayStation 5 and Xbox Series X|S at 30 FPS target with a 212 GB maximum install size. A PC edition and system requirements are still Pending. The settings optimizer converts your CPU, GPU, RAM, resolution and target FPS into a preset, upscaling mode, VRAM estimate and bottleneck label. The mod planner and console settings reference give actionable guidance today.' },
      trackers: { h: 'Real targets, not an empty framework', p: 'Collectible categories include 18 card sets (15 needed for 100%), 125 cocaine flamingos (100 needed), 18 meditation spots (15 needed), 33 underwater discoveries and 14 other tracked categories. The story tracker lists five chapters totaling 91 main missions, and the trophy checklist covers 55 offline trophies (1 Platinum, 2 Gold, 6 Silver, 46 Bronze). Tick items as you play and export a JSON backup or share code.' },
      database: { h: 'In-game tested ratings and economy figures', p: 'The vehicle table carries 548 entries with in-game speed, acceleration, handling, registration cost and sell price, plus a measured top-speed leaderboard led by the Fathom FR36 Hot Rod Build – Elite at 187.48 mph. The weapon table lists 197 weapons with damage, accuracy, handling, range, magazine and price. Bank vault payouts, garage prices, 23 radio stations and 43 documented trophy conditions are all browsable and filterable.' },
      guides: { h: 'How to use official facts, tested values and models together', p: 'Use Official Confirmed facts for release, platforms, protagonists and regions. Use Community Verified and In-Game Tested values for vehicle ratings, weapon stats, prices, payouts and collectible totals. Use Model Estimate calculator defaults only as editable starting points, replacing them with your own observed numbers. Enabling cheats disables saving, trophies and achievements for the rest of that session.' },
    },
    hubPractice: {
      'tools': { h: 'Practical workflow', p: 'Start with the Money Per Hour calculator to turn a target purchase into a number of sessions, then use the Heist Splitter to divide a vault payout across your crew. The Loadout Calculator adds weapon and attachment costs before you spend in-game cash, and the Tuning Budget estimates upgrade spending from the 548 in-game tested vehicle ratings. All inputs are editable, so replace the default figures with what you actually observe.' },
      'pc': { h: 'How to use this channel', p: 'Begin on the PC Release Status Tracker for the verified console baseline (30 FPS target, 1440p upscaled to 4K, 212 GB maximum). Then open the Settings Simulator to test CPU, GPU, RAM, resolution and target FPS combinations and see a preset, upscaling mode and VRAM estimate. The Mod Compatibility Planner maps potential file conflicts and script-mod risk for future PC use; console players can follow the Performance Mode and HDR calibration reference today.' },
      'trackers': { h: 'How to track 100%', p: 'Use the 100% Completion Checklist as your main hub: it groups 14 collectible categories, five story chapters and 91 main missions, plus the trophy checklist. Tick items as you finish them, export a JSON backup when you switch devices, and use the share code to compare progress with friends. The Secrets and Random Events page lists 11 money methods so you can turn exploration into cash.' },
      'database': { h: 'How to query the tables', p: 'Filter the 548 vehicle rows by class, speed, acceleration, handling, registration cost or sell price, and open the measured top-speed leaderboard to see the Fathom FR36 Hot Rod Build – Elite at 187.48 mph. The weapon table covers 197 guns with damage, accuracy, handling, range, magazine and price. Property rows show garage and safehouse acquisition costs, while bank vault rows list payout ranges; every row links back to its community source.' },
      'guides': { h: 'How to apply the guides', p: 'Read the money guide for a practical ranking of store holdups, bank vaults and early-game routes, then cross-check any payout figure in the database before committing to a grind. The regions overview separates official Leonida place names from community-mapped activities, and the cheats and trophies rules page explains exactly when a cheat disables saving, trophies and achievements.' },
    },
    factsPara: 'Official Confirmed means the statement is directly backed by Rockstar Games or Take-Two Interactive publications: release date, launch platforms, single-player launch mode, protagonists, Leonida regions, console performance baseline and named edition content.',
    communityPara: 'Community Verified and In-Game Tested values come from public community databases and player testing (gta6pocket.com, gta6data.org, OP.GG GTA6, games.gg and asknpc.com), reviewed on 2026-12-28. Rockstar does not publish vehicle speed tables, weapon damage charts, mission payout schedules or cheat code lists, so these figures are attributed to community sources instead of being left blank.',
    modelPara: 'Model Estimate applies only to calculator defaults and PC hardware tiers. Every input is editable and the formula is stated on the page; these numbers are budgeting aids, not claims about official game economics or certified system requirements.',
    pendingPara: 'Pending applies narrowly to what is genuinely unannounced: the PC edition, official PC system requirements, and the online mode. No invented values are used to fill those fields.',
    sourcesPara: 'Each dataset row carries a verification level, source URL and review date. Community figures may change with game patches; always cross-check the in-game menu or the linked source if a value looks out of date.',
    faq: [
      { q: 'Are the calculator dollar amounts official GTA VI prices?', a: 'No. Calculator defaults are editable Model Estimate inputs. Real in-game prices, registration costs and bank payouts are shown separately with In-Game Tested labels and source attribution.' },
      { q: 'Where do the vehicle speeds, weapon damage and cheat codes come from?', a: 'They are compiled from public GTA VI community databases and in-game testing, cross-checked across gta6pocket.com, gta6data.org, OP.GG and games.gg, and labeled Community Verified or In-Game Tested — not Rockstar-published tables.' },
      { q: 'Does the site upload my progress or share codes?', a: 'No. All calculations, checklists, pinned shortcuts and share codes run locally in your browser and are stored in localStorage unless you choose to export or share them.' },
    ],
  },
  de: {
    hubLead: {
      tools: 'Sofort nutzbare Rechner und eine Referenz mit 61 Codes. Geben Sie eigene Werte ein oder starten Sie mit klar gekennzeichneten, editierbaren Standardwerten; Ergebnisse werden live im Browser berechnet.',
      pc: 'Verfolgen Sie die offiziellen Konsolen-Basiswerte, testen Sie Hardware-Kombinationen im Einstellungs-Simulator und planen Sie Konsolenleistung oder künftige PC-Mods mit transparenten Annahmen.',
      trackers: 'Haken Sie echte Sammelobjekte, 91 Hauptmissionen in fünf Kapiteln, 55 Trophäen und 100%-Ziele ab. Der Fortschritt wird lokal im Browser gespeichert.',
      database: 'Durchsuchen Sie im Spiel getestete Fahrzeugwerte, Waffenschaden, Bankausbeuten, Garagenpreise, Sammelobjektzahlen und Radiosender mit Quellenangabe.',
      guides: 'Praktische Antworten aus offiziellen Rockstar-Fakten, im Spiel getesteten Werten und klar gekennzeichneten Formeln — ohne erfundene Statistiken.',
    },
    hubFocus: {
      tools: { h: 'Rechner und Code-Referenz für den sofortigen Einsatz', p: 'Geld-pro-Stunde, Heist-Auszahlung, Waffen-Loadout, Tuning-Budget, Routenplaner und PC-Simulator akzeptieren editierbare Eingaben und zeigen sofort ein Ergebnis. Das Cheat-Code-Pad listet 61 community-verifizierte Steuerkreuz-Codes für PS5 und Xbox Series X|S mit Freischaltbedingungen und Trophäenwarnung. Offizielle Fakten werden nie mit Modellstandardwerten vermischt.' },
      pc: { h: 'Von offiziellen Konsolenfakten zu editierbaren PC-Schätzungen', p: 'Rockstar hat den Start am 19. November 2026 für PS5 und Xbox Series X|S mit 30 FPS Ziel und maximal 212 GB Installationsgröße bestätigt. Eine PC-Edition und offizielle Systemanforderungen stehen noch aus. Der Einstellungs-Simulator berechnet aus CPU, GPU, RAM, Auflösung und Ziel-FPS ein Preset, Upscaling, VRAM-Schätzung und Engpass. Mod-Planer und Konsolen-Einstellungen bieten sofort nutzbare Hinweise.' },
      trackers: { h: 'Echte Ziele statt leerer Rahmen', p: 'Zu den Sammelkategorien zählen 18 Kartensets (15 für 100 %), 125 Kokain-Flamingos (100 nötig), 18 Meditationspunkte (15 nötig), 33 Unterwasserfunde und weitere Kategorien. Der Story-Tracker listet fünf Kapitel mit insgesamt 91 Hauptmissionen, die Trophäenliste 55 Offline-Trophäen (1 Platin, 2 Gold, 6 Silber, 46 Bronze).' },
      database: { h: 'Im Spiel getestete Werte und Wirtschaftsdaten', p: 'Die Fahrzeugtabelle umfasst 548 Einträge mit Spielmenü-Werten für Tempo, Beschleunigung, Handling, Anmeldung und Verkaufspreis, dazu eine Höchstgeschwindigkeits-Rangliste. Die Waffentabelle listet 197 Waffen mit Schaden, Präzision, Reichweite, Magazin und Preis. Bankausbeuten, Garagenpreise, 23 Radiosender und 43 dokumentierte Trophäenbedingungen sind filterbar.' },
      guides: { h: 'Offizielle Fakten, getestete Werte und Modelle richtig kombinieren', p: 'Nutzen Sie Offiziell bestätigt für Veröffentlichung, Plattformen, Figuren und Regionen. Nutzen Sie Community-verifiziert und Im Spiel getestet für Fahrzeugwerte, Waffendaten, Preise, Ausbeuten und Sammelobjekte. Modellschätzungen sind editierbare Startwerte. Ein Cheat deaktiviert Speichern, Trophäen und Erfolge für den Rest der Sitzung.' },
    },
    hubPractice: {
      'tools': { h: 'Praktischer Ablauf', p: 'Starten Sie mit dem Geld-pro-Stunde-Rechner, um ein Kaufziel in Sitzungen umzurechnen, und nutzen Sie anschließend den Heist-Aufteiler für die Verteilung einer Tresorausbeute. Der Waffen-Loadout-Rechner addiert Waffen- und Aufsatzkosten vor dem Kauf, das Tuning-Budget schätzt Upgrades anhand der 548 im Spiel getesteten Fahrzeugwerte. Alle Eingaben sind editierbar und sollten durch eigene Beobachtungen ersetzt werden.' },
      'pc': { h: 'So nutzen Sie diesen Bereich', p: 'Prüfen Sie zuerst den PC-Release-Tracker für die bestätigte Konsolen-Basis (30 FPS Ziel, 1440p auf 4K hochskaliert, maximal 212 GB). Danach testen Sie im Einstellungs-Simulator CPU-, GPU-, RAM-, Auflösungs- und FPS-Kombinationen inklusive Preset, Upscaling und VRAM-Schätzung. Der Mod-Planer zeigt mögliche Dateikonflikte und Skript-Risiken für künftige PC-Nutzung; Konsolen-Spieler nutzen heute die Referenz zu Leistungsmodus und HDR-Kalibrierung.' },
      'trackers': { h: 'Fortschritt erfassen', p: 'Die 100-%-Checkliste ist Ihr Hauptwerkzeug: Sie bündelt 14 Sammelkategorien, fünf Storykapitel mit 91 Hauptmissionen sowie die Trophäenliste. Haken Sie erledigte Punkte ab, sichern Sie mit einem JSON-Export auf anderen Geräten und vergleichen Sie per Freigabecode. Die Seite für Geheimnisse und Zufallsereignisse listet 11 Geldverdienstmethoden.' },
      'database': { h: 'Tabellen filtern', p: 'Filtern Sie die 548 Fahrzeugzeilen nach Klasse, Tempo, Beschleunigung, Handling, Anmeldung oder Verkaufspreis und nutzen Sie die Rangliste der gemessenen Höchstgeschwindigkeiten mit dem Fathom FR36 Hot Rod Build – Elite bei 187,48 mph. Die Waffentabelle umfasst 197 Waffen mit Schaden, Präzision, Reichweite, Magazin und Preis. Immobilien- und Bankzeilen zeigen Anschaffungskosten und Ausbeuten; jede Zeile verlinkt die Community-Quelle.' },
      'guides': { h: 'Ratgeber anwenden', p: 'Lesen Sie zuerst den Geld-Ratgeber für Ladenüberfälle, Banktresore und Einstiegsrouten und gleichen Sie jede Ausbeute vorab mit der Datenbank ab. Die Regionenübersicht trennt offiziell bestätigte Leonida-Orte von community-kartierten Aktivitäten, und die Seite zu Cheats und Trophäen erklärt genau, wann ein Cheat Speichern, Trophäen und Erfolge deaktiviert.' },
    },
    factsPara: 'Offiziell bestätigt bedeutet eine direkte Belegstelle durch Rockstar Games oder Take-Two Interactive: Veröffentlichungsdatum, Startplattformen, Einzelspieler-Start, Protagonisten, Leonida-Regionen, Konsolen-Basiswerte und benannte Edition-Inhalte.',
    communityPara: 'Community-verifizierte und im Spiel getestete Werte stammen aus öffentlichen Community-Datenbanken und Spielertests (gta6pocket.com, gta6data.org, OP.GG GTA6, games.gg, asknpc.com), geprüft am 2026-12-28. Rockstar veröffentlicht keine Fahrzeug-Tabellen, Waffenschadenslisten, Auszahlungspläne oder Cheat-Codes.',
    modelPara: 'Modellschätzung gilt ausschließlich für Rechner-Standardwerte und PC-Hardware-Stufen. Jeder Eingabewert ist editierbar und die Formel wird auf der Seite angegeben; diese Zahlen sind Planungshilfen, keine offiziellen Wirtschaftsdaten.',
    pendingPara: 'Ausstehend gilt eng begrenzt für tatsächlich Unangekündigtes: die PC-Edition, offizielle PC-Systemanforderungen und den Online-Modus. Keine erfundenen Werte füllen diese Felder.',
    sourcesPara: 'Jede Datenzeile trägt eine Verifikationsstufe, Quell-URL und Prüfdatum. Community-Werte können sich mit Patches ändern; prüfen Sie bei Bedarf das Spielmenü oder die verlinkte Quelle.',
    faq: [
      { q: 'Sind die Dollar-Werte in den Rechnern offizielle GTA-6-Preise?', a: 'Nein. Rechner-Standardwerte sind editierbare Modellschätzungen. Echte Spielpreise, Anmeldungskosten und Bankausbeuten werden getrennt mit der Kennzeichnung Im Spiel getestet angezeigt.' },
      { q: 'Woher stammen Fahrzeugwerte, Waffenschaden und Cheat-Codes?', a: 'Aus öffentlichen GTA-6-Community-Datenbanken und Spielertests, kreuzgeprüft über gta6pocket.com, gta6data.org, OP.GG und games.gg, gekennzeichnet als Community-verifiziert oder Im Spiel getestet.' },
      { q: 'Lädt die Seite meinen Fortschritt hoch?', a: 'Nein. Alle Berechnungen, Checklisten und Freigabecodes laufen lokal im Browser und werden in localStorage gespeichert.' },
    ],
  },
  fr: {
    hubLead: {
      tools: 'Calculateurs prêts à l’emploi et référence de 61 codes. Saisissez vos propres valeurs ou partez de paramètres modifiables clairement étiquetés ; chaque résultat est calculé en direct dans le navigateur.',
      pc: 'Suivez la base console officielle, testez des configurations matérielles dans le simulateur et préparez les performances console ou de futurs mods PC avec des hypothèses transparentes.',
      trackers: 'Cochez les collectibles réels, 91 missions principales en cinq chapitres, 55 trophées et les objectifs de 100 %. La progression reste stockée localement.',
      database: 'Consultez les notes véhicules testées en jeu, les dégâts d’armes, les butins de banques, les prix de garages, les collectibles et les stations de radio avec leurs sources.',
      guides: 'Des réponses pratiques fondées sur les faits officiels Rockstar, les valeurs testées en jeu et des formules clairement identifiées — sans statistiques inventées.',
    },
    hubFocus: {
      tools: { h: 'Calculateurs et codes utilisables immédiatement', p: 'Argent par heure, partage de braquage, charge d’armement, budget de tuning, planificateur de trajet et simulateur PC acceptent des entrées modifiables et affichent un résultat immédiat. Le répertoire des codes liste 61 séquences vérifiées par la communauté pour PS5 et Xbox Series X|S avec conditions de déblocage et avertissement sur les trophées.' },
      pc: { h: 'Des faits console officiels aux estimations PC modifiables', p: 'Rockstar a confirmé une sortie le 19 novembre 2026 sur PlayStation 5 et Xbox Series X|S à 30 FPS cibles avec 212 Go maximum. Une édition PC et des configurations officielles restent en attente. Le simulateur convertit CPU, GPU, RAM, résolution et FPS cibles en préréglage, suréchantillonnage, estimation VRAM et goulot d’étranglement.' },
      trackers: { h: 'De vrais objectifs, pas un cadre vide', p: 'Les catégories de collectibles comprennent 18 ensembles de cartes (15 pour 100 %), 125 flamants (100 requis), 18 points de méditation (15 requis), 33 découvertes sous-marines et d’autres catégories. Le suivi d’histoire couvre cinq chapitres et 91 missions principales ; la liste des trophées couvre 55 trophées hors ligne.' },
      database: { h: 'Notes et économie testées en jeu', p: 'La table des véhicules contient 548 entrées avec vitesse, accélération, tenue de route, immatriculation et prix de vente, ainsi qu’un classement des vitesses mesurées. La table des armes liste 197 armes avec dégâts, précision, portée, chargeur et prix. Butins, prix de garages, 23 stations de radio et 43 trophées documentés sont filtrables.' },
      guides: { h: 'Combiner faits officiels, valeurs testées et modèles', p: 'Utilisez Confirmé officiellement pour la sortie, les plateformes, les personnages et les régions. Utilisez Vérifié par la communauté et Testé en jeu pour les statistiques, prix et butins. Les estimations de modèle ne sont que des points de départ modifiables. Activer une triche désactive sauvegarde, trophées et succès pour la session.' },
    },
    hubPractice: {
      'tools': { h: 'Parcours pratique', p: 'Commencez par le calculateur d’argent par heure pour convertir un objectif d’achat en nombre de sessions, puis répartissez un butin de coffre avec le partage de braquage. Le calculateur d’équipement additionne le coût des armes et accessoires avant dépense, et le budget de tuning estime les upgrades à partir des 548 véhicules testés en jeu. Tous les champs sont modifiables et doivent être remplacés par vos observations.' },
      'pc': { h: 'Utiliser ce canal', p: 'Consultez d’abord le suivi de sortie PC pour la base console confirmée (30 FPS cibles, 1440p suréchantillonné en 4K, 212 Go maximum). Utilisez ensuite le simulateur pour tester CPU, GPU, RAM, résolution et FPS cibles avec préréglage, suréchantillonnage et estimation VRAM. Le planificateur de mods anticipe les conflits de fichiers et les risques de scripts pour le futur PC ; sur console, la référence au mode Performance et à l’étalonnage HDR reste utilisable dès aujourd’hui.' },
      'trackers': { h: 'Suivre la progression', p: 'La checklist 100 % sert de pivot : elle regroupe 14 catégories de collectibles, cinq chapitres et 91 missions principales, ainsi que les trophées. Cochez vos avancées, exportez une sauvegarde JSON pour changer d’appareil et comparez via un code de partage. La page des secrets et événements aléatoires recense 11 façons de gagner de l’argent.' },
      'database': { h: 'Explorer les tableaux', p: 'Filtrez les 548 véhicules par classe, vitesse, accélération, tenue de route, immatriculation ou prix de vente, puis consultez le classement des vitesses mesurées où le Fathom FR36 Hot Rod Build – Elite atteint 187,48 mph. Le tableau des armes couvre 197 modèles avec dégâts, précision, portée, chargeur et prix. Garages et coffres affichent coûts et butins ; chaque ligne renvoie à sa source communautaire.' },
      'guides': { h: 'Mettre en pratique', p: 'Lisez le guide d’argent pour classer braquages de boutiques, coffres et parcours de début, puis recoupez chaque montant dans la base avant de lancer une session. L’aperçu des régions sépare les noms officiels de Leonida des activités cartographiées par la communauté, et la page triches et trophées précise quand une triche désactive sauvegarde, trophées et succès.' },
    },
    factsPara: 'Confirmé officiellement signifie une source directe de Rockstar Games ou Take-Two Interactive : date de sortie, plateformes, mode solo au lancement, protagonistes, régions de Leonida, base console et contenus d’édition nommés.',
    communityPara: 'Les valeurs Vérifié par la communauté et Testé en jeu proviennent de bases communautaires publiques et de tests de joueurs (gta6pocket.com, gta6data.org, OP.GG GTA6, games.gg, asknpc.com), vérifiées le 2026-12-28. Rockstar ne publie ni tableau de vitesses, ni dégâts d’armes, ni barème de butins, ni liste de codes.',
    modelPara: 'Estimation modèle s’applique uniquement aux valeurs par défaut des calculateurs et aux paliers matériels PC. Chaque entrée est modifiable et la formule est affichée ; ces chiffres sont des aides à la planification.',
    pendingPara: 'En attente ne couvre que ce qui n’est réellement pas annoncé : l’édition PC, les configurations PC officielles et le mode en ligne. Aucune valeur inventée ne comble ces champs.',
    sourcesPara: 'Chaque ligne indique son niveau de vérification, son URL source et sa date de contrôle. Les valeurs communautaires peuvent évoluer avec les correctifs ; vérifiez le menu du jeu ou la source liée en cas de doute.',
    faq: [
      { q: 'Les montants des calculateurs sont-ils des prix officiels GTA VI ?', a: 'Non. Les valeurs par défaut sont des estimations de modèle modifiables. Les prix, frais d’immatriculation et butins réels sont affichés séparément avec la mention Testé en jeu.' },
      { q: 'D’où viennent les vitesses, dégâts et codes ?', a: 'De bases communautaires GTA VI publiques et de tests en jeu, recoupées sur gta6pocket.com, gta6data.org, OP.GG et games.gg, et étiquetées Vérifié par la communauté ou Testé en jeu.' },
      { q: 'La page téléverse-t-elle ma progression ?', a: 'Non. Tous les calculs, listes et codes de partage fonctionnent localement dans le navigateur et sont enregistrés dans localStorage.' },
    ],
  },
  es: {
    hubLead: {
      tools: 'Calculadoras listas para usar y una referencia de 61 códigos. Introduce tus propios valores o parte de parámetros editables claramente etiquetados; cada resultado se calcula al instante en el navegador.',
      pc: 'Sigue la base oficial de consola, prueba combinaciones de hardware en el simulador y planifica el rendimiento de consola o futuros mods de PC con supuestos transparentes.',
      trackers: 'Marca coleccionables reales, 91 misiones principales en cinco capítulos, 55 trofeos y objetivos del 100 %. El progreso se guarda localmente.',
      database: 'Consulta valoraciones de vehículos probadas en juego, daño de armas, botines de bancos, precios de garajes, coleccionables y emisoras con atribución de fuente.',
      guides: 'Respuestas prácticas basadas en hechos oficiales de Rockstar, cifras probadas en juego y fórmulas claramente identificadas — sin estadísticas inventadas.',
    },
    hubFocus: {
      tools: { h: 'Calculadoras y códigos para uso inmediato', p: 'Dinero por hora, reparto de botín, carga de armas, presupuesto de tuning, planificador de rutas y simulador PC aceptan entradas editables y muestran un resultado al instante. El panel de códigos reúne 61 secuencias verificadas por la comunidad para PS5 y Xbox Series X|S con requisitos de desbloqueo y advertencia sobre trofeos.' },
      pc: { h: 'De hechos oficiales de consola a estimaciones PC editables', p: 'Rockstar ha confirmado el lanzamiento el 19 de noviembre de 2026 en PlayStation 5 y Xbox Series X|S con objetivo de 30 FPS y 212 GB máximos. La edición PC y los requisitos oficiales siguen pendientes. El simulador convierte CPU, GPU, RAM, resolución y FPS objetivo en ajuste, escalado, estimación de VRAM y cuello de botella.' },
      trackers: { h: 'Objetivos reales, no un marco vacío', p: 'Las categorías incluyen 18 sets de cartas (15 para el 100 %), 125 flamencos (100 necesarios), 18 puntos de meditación (15 necesarios), 33 hallazgos submarinos y más. El seguimiento de historia cubre cinco capítulos y 91 misiones principales; la lista de trofeos cubre 55 trofeos sin conexión.' },
      database: { h: 'Valores y economía probados en juego', p: 'La tabla de vehículos reúne 548 entradas con velocidad, aceleración, manejo, registro y precio de venta, además de una clasificación de velocidades medidas. La tabla de armas lista 197 armas con daño, precisión, alcance, cargador y precio. Botines, garajes, 23 emisoras y 43 trofeos documentados son filtrables.' },
      guides: { h: 'Cómo combinar hechos oficiales, valores probados y modelos', p: 'Usa Confirmado oficialmente para lanzamiento, plataformas, personajes y regiones. Usa Verificado por la comunidad y Probado en juego para estadísticas, precios y botines. Las estimaciones del modelo son puntos de partida editables. Activar un truco desactiva guardado, trofeos y logros durante el resto de la sesión.' },
    },
    hubPractice: {
      'tools': { h: 'Flujo de trabajo', p: 'Empieza con la calculadora de dinero por hora para convertir una compra objetivo en sesiones y usa el repartidor de botines para dividir un cobro de bóveda. La calculadora de equipo suma armas y accesorios antes de gastar, y el presupuesto de tuning estima mejoras a partir de los 548 vehículos probados en juego. Todos los campos son editables y conviene sustituirlos por tus observaciones.' },
      'pc': { h: 'Cómo usar este canal', p: 'Consulta primero el seguidor de lanzamiento PC para la base oficial de consola (30 FPS objetivo, 1440p escalado a 4K, 212 GB máximos). Después prueba CPU, GPU, RAM, resolución y FPS objetivo en el simulador para obtener ajuste, escalado y estimación de VRAM. El planificador de mods anticipa conflictos de archivos y riesgos de scripts para un futuro PC; en consola, la referencia de modo Rendimiento y calibración HDR ya es útil.' },
      'trackers': { h: 'Seguir el progreso', p: 'La lista del 100 % es el centro: agrupa 14 categorías de coleccionables, cinco capítulos con 91 misiones principales y los trofeos. Marca lo completado, exporta una copia JSON al cambiar de dispositivo y compara con un código de compartición. La página de secretos y eventos aleatorios reúne 11 formas de ganar dinero.' },
      'database': { h: 'Filtrar las tablas', p: 'Filtra las 548 filas de vehículos por clase, velocidad, aceleración, manejo, registro o precio de venta y consulta la clasificación de velocidades medidas, encabezada por el Fathom FR36 Hot Rod Build – Elite a 187,48 mph. La tabla de armas cubre 197 modelos con daño, precisión, alcance, cargador y precio. Garajes y bancos muestran costes y botines; cada fila enlaza su fuente comunitaria.' },
      'guides': { h: 'Aplicar las guías', p: 'Lee la guía de dinero para ordenar atracos a tiendas, bóvedas y rutas iniciales, y contrasta cada cifra en la base antes de lanzar una sesión. El resumen de regiones separa los nombres oficiales de Leonida de las actividades mapeadas por la comunidad, y la página de trucos y trofeos explica cuándo un truco desactiva guardado, trofeos y logros.' },
    },
    factsPara: 'Confirmado oficialmente significa respaldo directo de Rockstar Games o Take-Two Interactive: fecha de lanzamiento, plataformas, modo individual, protagonistas, regiones de Leonida, base de consola y contenidos de edición nombrados.',
    communityPara: 'Los valores Verificado por la comunidad y Probado en juego provienen de bases públicas y pruebas de jugadores (gta6pocket.com, gta6data.org, OP.GG GTA6, games.gg, asknpc.com), revisados el 2026-12-28. Rockstar no publica tablas de velocidades, daño de armas, botines ni listas de códigos.',
    modelPara: 'Estimación del modelo se aplica solo a valores por defecto de calculadoras y niveles de hardware PC. Cada entrada es editable y la fórmula se muestra en la página; son ayudas de planificación, no datos oficiales.',
    pendingPara: 'Pendiente cubre únicamente lo que realmente no se ha anunciado: la edición PC, los requisitos oficiales de PC y el modo en línea. Ningún valor inventado rellena esos campos.',
    sourcesPara: 'Cada fila indica su nivel de verificación, URL de origen y fecha de revisión. Los valores comunitarios pueden cambiar con parches; contrasta el menú del juego o la fuente enlazada si algo parece obsoleto.',
    faq: [
      { q: '¿Son oficiales los importes de las calculadoras?', a: 'No. Los valores por defecto son estimaciones editables. Los precios, registros y botines reales se muestran por separado con la etiqueta Probado en juego.' },
      { q: '¿De dónde salen velocidades, daño y códigos?', a: 'De bases comunitarias públicas y pruebas en juego, contrastadas en gta6pocket.com, gta6data.org, OP.GG y games.gg, y etiquetadas como Verificado por la comunidad o Probado en juego.' },
      { q: '¿La web sube mi progreso?', a: 'No. Todos los cálculos, listas y códigos de compartición se ejecutan localmente en el navegador y se guardan en localStorage.' },
    ],
  },
  it: {
    hubLead: {
      tools: 'Calcolatrici pronte all’uso e una guida con 61 codici. Inserisci i tuoi valori o parti da parametri modificabili chiaramente etichettati; ogni risultato è calcolato in tempo reale nel browser.',
      pc: 'Segui la base ufficiale console, prova configurazioni hardware nel simulatore e pianifica prestazioni console o futuri mod PC con ipotesi trasparenti.',
      trackers: 'Spunta collezionabili reali, 91 missioni principali in cinque capitoli, 55 trofei e obiettivi del 100 %. I progressi restano salvati localmente.',
      database: 'Esplora valutazioni veicoli testate in gioco, danno armi, bottini bancari, prezzi garage, collezionabili e stazioni radio con attribuzione delle fonti.',
      guides: 'Risposte pratiche da fatti ufficiali Rockstar, valori testati in gioco e formule chiaramente indicate — senza statistiche inventate.',
    },
    hubFocus: {
      tools: { h: 'Calcolatrici e codici utilizzabili subito', p: 'Denaro all’ora, divisione bottino, equipaggiamento, budget tuning, pianificatore percorsi e simulatore PC accettano input modificabili e mostrano subito un risultato. Il pannello codici elenca 61 sequenze verificate dalla community per PS5 e Xbox Series X|S con requisiti di sblocco e avviso sui trofei.' },
      pc: { h: 'Da fatti ufficiali console a stime PC modificabili', p: 'Rockstar ha confermato l’uscita il 19 novembre 2026 su PlayStation 5 e Xbox Series X|S con obiettivo 30 FPS e 212 GB massimi. Edizione PC e requisiti ufficiali sono ancora in attesa. Il simulatore converte CPU, GPU, RAM, risoluzione e FPS obiettivo in preset, upscaling, stima VRAM e collo di bottiglia.' },
      trackers: { h: 'Obiettivi reali, non un contenitore vuoto', p: 'Le categorie includono 18 set di carte (15 per il 100 %), 125 fenicotteri (100 necessari), 18 punti di meditazione (15 necessari), 33 scoperte subacquee e altre. Il tracker storia copre cinque capitoli e 91 missioni principali; l’elenco trofei copre 55 trofei offline.' },
      database: { h: 'Valutazioni ed economia testate in gioco', p: 'La tabella veicoli contiene 548 voci con velocità, accelerazione, manovrabilità, immatricolazione e prezzo di vendita, più una classifica delle velocità misurate. La tabella armi elenca 197 armi con danno, precisione, portata, caricatore e prezzo. Bottini, garage, 23 stazioni radio e 43 trofei documentati sono filtrabili.' },
      guides: { h: 'Combinare fatti ufficiali, valori testati e modelli', p: 'Usa Confermato ufficialmente per uscita, piattaforme, personaggi e regioni. Usa Verificato dalla community e Testato in gioco per statistiche, prezzi e bottini. Le stime del modello sono punti di partenza modificabili. Attivare un codice disabilita salvataggio, trofei e obiettivi per il resto della sessione.' },
    },
    hubPractice: {
      'tools': { h: 'Flusso pratico', p: 'Parti dal calcolatore denaro all’ora per trasformare un obiettivo d’acquisto in sessioni, poi usa il divisore di bottino per ripartire un colpo in banca. Il calcolatore dell’equipaggiamento somma armi e accessori prima della spesa e il budget tuning stima gli upgrade dai 548 veicoli testati in gioco. Ogni campo è modificabile e va sostituito con i tuoi valori osservati.' },
      'pc': { h: 'Come usare questo canale', p: 'Consulta prima il tracker di uscita PC per la base console confermata (30 FPS obiettivo, 1440p upscalato a 4K, 212 GB massimi). Poi prova CPU, GPU, RAM, risoluzione e FPS obiettivo nel simulatore per ottenere preset, upscaling e stima VRAM. Il pianificatore mod segnala possibili conflitti di file e rischi script per un futuro PC; su console resta utile la guida a modalità Prestazioni e calibrazione HDR.' },
      'trackers': { h: 'Tenere il conto', p: 'La checklist 100 % è il punto centrale: riunisce 14 categorie di collezionabili, cinque capitoli con 91 missioni principali e l’elenco trofei. Spunta i traguardi, esporta un backup JSON per cambiare dispositivo e confronta i progressi con un codice di condivisione. La pagina segreti ed eventi casuali elenca 11 modi per guadagnare.' },
      'database': { h: 'Esplorare le tabelle', p: 'Filtra le 548 righe dei veicoli per classe, velocità, accelerazione, manovrabilità, immatricolazione o prezzo di vendita e consulta la classifica delle velocità misurate, guidata dal Fathom FR36 Hot Rod Build – Elite a 187,48 mph. La tabella armi copre 197 modelli con danno, precisione, portata, caricatore e prezzo. Garage e banche mostrano costi e bottini; ogni riga rimanda alla fonte community.' },
      'guides': { h: 'Applicare le guide', p: 'Leggi la guida al denaro per ordinare rapine a negozi, casseforti e percorsi iniziali, poi verifica ogni cifra nel database prima di iniziare una sessione. La panoramica delle regioni distingue i nomi ufficiali di Leonida dalle attività mappate dalla community, e la pagina codici e trofei chiarisce quando un codice disabilita salvataggio, trofei e obiettivi.' },
    },
    factsPara: 'Confermato ufficialmente indica un riscontro diretto di Rockstar Games o Take-Two Interactive: data di uscita, piattaforme, modalità single-player al lancio, protagonisti, regioni di Leonida, base console e contenuti d’edizione nominati.',
    communityPara: 'I valori Verificato dalla community e Testato in gioco provengono da database pubblici e test dei giocatori (gta6pocket.com, gta6data.org, OP.GG GTA6, games.gg, asknpc.com), verificati il 2026-12-28. Rockstar non pubblica tabelle di velocità, danno armi, pagamenti o elenchi di codici.',
    modelPara: 'Stima del modello si applica solo ai valori predefiniti delle calcolatrici e alle fasce hardware PC. Ogni input è modificabile e la formula è indicata nella pagina; sono aiuti alla pianificazione.',
    pendingPara: 'In attesa riguarda solo ciò che non è davvero annunciato: edizione PC, requisiti ufficiali PC e modalità online. Nessun valore inventato riempie quei campi.',
    sourcesPara: 'Ogni riga riporta livello di verifica, URL della fonte e data di controllo. I valori community possono cambiare con le patch; verifica il menu di gioco o la fonte collegata in caso di dubbio.',
    faq: [
      { q: 'Gli importi delle calcolatrici sono prezzi ufficiali GTA VI?', a: 'No. I valori predefiniti sono stime modificabili. Prezzi, immatricolazioni e bottini reali sono mostrati separatamente con l’etichetta Testato in gioco.' },
      { q: 'Da dove arrivano velocità, danno e codici?', a: 'Da database community pubblici e test in gioco, incrociati su gta6pocket.com, gta6data.org, OP.GG e games.gg, ed etichettati Verificato dalla community o Testato in gioco.' },
      { q: 'Il sito carica i miei progressi?', a: 'No. Calcoli, checklist e codici di condivisione funzionano localmente nel browser e sono salvati in localStorage.' },
    ],
  },
  'pt-br': {
    hubLead: {
      tools: 'Calculadoras prontas para usar e uma referência com 61 códigos. Insira seus próprios valores ou comece com padrões editáveis claramente identificados; cada resultado é calculado ao vivo no navegador.',
      pc: 'Acompanhe a base oficial de console, teste combinações de hardware no simulador e planeje desempenho de console ou futuros mods de PC com premissas transparentes.',
      trackers: 'Marque colecionáveis reais, 91 missões principais em cinco capítulos, 55 troféus e metas de 100 %. O progresso fica salvo localmente.',
      database: 'Consulte avaliações de veículos testadas no jogo, dano de armas, pagamentos de bancos, preços de garagens, colecionáveis e rádios com atribuição de fonte.',
      guides: 'Respostas práticas baseadas em fatos oficiais da Rockstar, valores testados no jogo e fórmulas claramente identificadas — sem estatísticas inventadas.',
    },
    hubFocus: {
      tools: { h: 'Calculadoras e códigos para uso imediato', p: 'Dinheiro por hora, divisão de assalto, equipamento, orçamento de tuning, planejador de rotas e simulador de PC aceitam entradas editáveis e mostram o resultado na hora. O painel de códigos reúne 61 sequências verificadas pela comunidade para PS5 e Xbox Series X|S com requisitos de desbloqueio e aviso sobre troféus.' },
      pc: { h: 'Dos fatos oficiais de console às estimativas PC editáveis', p: 'A Rockstar confirmou o lançamento em 19 de novembro de 2026 para PlayStation 5 e Xbox Series X|S com meta de 30 FPS e 212 GB máximos. A edição PC e os requisitos oficiais seguem pendentes. O simulador converte CPU, GPU, RAM, resolução e FPS alvo em predefinição, upscaling, estimativa de VRAM e gargalo.' },
      trackers: { h: 'Metas reais, não uma estrutura vazia', p: 'As categorias incluem 18 conjuntos de cartas (15 para 100%), 125 flamingos (100 necessários), 18 pontos de meditação (15 necessários), 33 descobertas subaquáticas e outras. O tracker de história cobre cinco capítulos e 91 missões principais; a lista de troféus cobre 55 troféus offline.' },
      database: { h: 'Valores e economia testados no jogo', p: 'A tabela de veículos reúne 548 entradas com velocidade, aceleração, direção, registro e preço de venda, além de um ranking de velocidades medidas. A tabela de armas lista 197 armas com dano, precisão, alcance, carregador e preço. Pagamentos, garagens, 23 rádios e 43 troféus documentados são filtráveis.' },
      guides: { h: 'Como combinar fatos oficiais, valores testados e modelos', p: 'Use Confirmado oficialmente para lançamento, plataformas, personagens e regiões. Use Verificado pela comunidade e Testado no jogo para estatísticas, preços e pagamentos. Estimativas do modelo são pontos de partida editáveis. Ativar um truque desativa salvamento, troféus e conquistas pelo restante da sessão.' },
    },
    hubPractice: {
      'tools': { h: 'Fluxo prático', p: 'Comece pela calculadora de dinheiro por hora para transformar uma meta de compra em sessões e depois divida um pagamento de cofre no divisor de assalto. A calculadora de equipamento soma armas e acessórios antes do gasto, e o orçamento de tuning estima melhorias a partir dos 548 veículos testados no jogo. Todos os campos são editáveis e devem ser substituídos pelos seus valores observados.' },
      'pc': { h: 'Como usar este canal', p: 'Consulte primeiro o rastreador de lançamento PC para a base oficial de console (meta de 30 FPS, 1440p com upscaling para 4K, 212 GB máximos). Em seguida teste CPU, GPU, RAM, resolução e FPS alvo no simulador para ver predefinição, upscaling e estimativa de VRAM. O planejador de mods aponta conflitos de arquivos e riscos de scripts para um futuro PC; no console, a referência de modo Desempenho e calibração HDR já é útil.' },
      'trackers': { h: 'Acompanhar o progresso', p: 'A checklist de 100% é o centro: reúne 14 categorias de colecionáveis, cinco capítulos com 91 missões principais e a lista de troféus. Marque o que concluir, exporte um backup JSON ao trocar de dispositivo e compare por código de compartilhamento. A página de segredos e eventos aleatórios lista 11 formas de ganhar dinheiro.' },
      'database': { h: 'Consultar as tabelas', p: 'Filtre as 548 linhas de veículos por classe, velocidade, aceleração, direção, registro ou preço de venda e consulte o ranking de velocidades medidas, liderado pelo Fathom FR36 Hot Rod Build – Elite a 187,48 mph. A tabela de armas cobre 197 modelos com dano, precisão, alcance, carregador e preço. Garagens e bancos mostram custos e pagamentos; cada linha aponta para a fonte comunitária.' },
      'guides': { h: 'Aplicar os guias', p: 'Leia o guia de dinheiro para ordenar assaltos a lojas, cofres e rotas iniciais e confira cada valor no banco de dados antes de começar uma sessão. A visão geral de regiões separa nomes oficiais de Leonida das atividades mapeadas pela comunidade, e a página de truques e troféus explica quando um truque desativa salvamento, troféus e conquistas.' },
    },
    factsPara: 'Confirmado oficialmente significa respaldo direto da Rockstar Games ou Take-Two Interactive: data de lançamento, plataformas, modo single-player, protagonistas, regiões de Leonida, base de console e conteúdos de edição nomeados.',
    communityPara: 'Os valores Verificado pela comunidade e Testado no jogo vêm de bancos públicos e testes de jogadores (gta6pocket.com, gta6data.org, OP.GG GTA6, games.gg, asknpc.com), revisados em 2026-12-28. A Rockstar não publica tabelas de velocidade, dano de armas, pagamentos nem listas de códigos.',
    modelPara: 'Estimativa do modelo aplica-se apenas aos padrões das calculadoras e às faixas de hardware PC. Cada entrada é editável e a fórmula aparece na página; são auxílios de planejamento.',
    pendingPara: 'Pendente cobre apenas o que realmente não foi anunciado: edição PC, requisitos oficiais de PC e modo online. Nenhum valor inventado preenche esses campos.',
    sourcesPara: 'Cada linha indica nível de verificação, URL da fonte e data de revisão. Valores da comunidade podem mudar com patches; confira o menu do jogo ou a fonte vinculada em caso de dúvida.',
    faq: [
      { q: 'Os valores em dólar das calculadoras são preços oficiais de GTA VI?', a: 'Não. Os padrões são estimativas editáveis. Preços, registro e pagamentos reais aparecem separadamente com a etiqueta Testado no jogo.' },
      { q: 'De onde vêm velocidades, dano e códigos?', a: 'De bancos comunitários públicos e testes no jogo, cruzados em gta6pocket.com, gta6data.org, OP.GG e games.gg, identificados como Verificado pela comunidade ou Testado no jogo.' },
      { q: 'O site envia meu progresso?', a: 'Não. Cálculos, listas e códigos de compartilhamento rodam localmente no navegador e ficam em localStorage.' },
    ],
  },
  ja: {
    hubLead: {
      tools: 'すぐ使える計算機と61件のコード早見表。自分の数値を入力するか、明確にラベルされた編集可能な初期値から始められます。結果はブラウザ内で即時計算されます。',
      pc: '公式のコンソール基準を確認し、設定シミュレーターでハードウェア組み合わせを試し、透明な前提でコンソール性能や将来のPC Modを計画できます。',
      trackers: '実在するコレクション、5章91件のメインミッション、55個のトロフィー、100%達成目標をチェック。進捗はブラウザ内に保存されます。',
      database: 'ゲーム内実測の車両評価、武器ダメージ、銀行報酬、ガレージ価格、コレクション総数、ラジオ局を出典付きで閲覧できます。',
      guides: 'Rockstar公式事実、ゲーム内実測値、明確に区別された計算式に基づく実用的な回答。捏造統計は掲載しません。',
    },
    hubFocus: {
      tools: { h: 'すぐ使うための計算機とコード参照', p: '時間当たり収益、強盗分配、装備予算、チューニング予算、周回ルート、PC設定シミュレーターはいずれも編集可能な入力で即時に結果を出します。コード一覧はPS5・Xbox Series X|S向けにコミュニティ検証済みの61通りを解放条件とトロフィー注意付きで掲載します。' },
      pc: { h: '公式コンソール事実から編集可能なPC推定へ', p: 'Rockstarは2026年11月19日のPS5・Xbox Series X|S発売、30FPS目標、最大212GBを公式確認しています。PC版と公式要件は発表待ちです。設定シミュレーターはCPU・GPU・RAM・解像度・目標FPSからプリセット、アップスケール、VRAM推定、ボトルネックを算出します。' },
      trackers: { h: '空の枠ではなく実在の目標', p: 'コレクションには18セットのカード(100%に15セット)、125羽のコカインフラミンゴ(100体必要)、18か所の瞑想点(15か所必要)、33件の水中発見などが含まれます。ストーリーは5章・91メインミッション、トロフィーは55個(プラチナ1・金2・銀6・銅46)です。' },
      database: { h: 'ゲーム内実測の評価と経済数値', p: '車両表は548件で、速度・加速・ハンドリング・登録費・売却価格と実測最高速ランキングを掲載。武器表は197件でダメージ・精度・射程・弾数・価格を掲載。銀行報酬、ガレージ価格、23局のラジオ、43件のトロフィー条件も絞り込み可能です。' },
      guides: { h: '公式事実・実測値・モデルを正しく使い分ける', p: '発売日、プラットフォーム、人物、地域には「公式確認済み」、車両・武器・価格・報酬・収集品には「コミュニティ検証済み」または「ゲーム内実測」を使用してください。モデル推定値は編集可能な出発点です。チートを有効にするとそのセッション中は保存とトロフィーが無効になります。' },
    },
    hubPractice: {
      'tools': { h: '実践的な使い方', p: 'まず時間当たり収益計算機で目標金額を何周分に換算し、強盗分配ツールで金庫の報酬をパーティーで割り算します。装備計算機は購入前に武器とアタッチメントの合計費用を出し、チューニング予算は548件の実測車両評価からアップグレード費用を試算します。入力はすべて編集可能なので、実測値に差し替えて使ってください。' },
      'pc': { h: 'このチャンネルの使い方', p: '最初にPC発売トラッカーで確定済みのコンソール基準（30FPS目標、1440p→4Kアップスケール、最大212GB）を確認します。次に設定シミュレーターでCPU・GPU・RAM・解像度・目標FPSを組み合わせ、プリセット、アップスケール、VRAM推定を確認できます。Mod競合プランナーは将来のPC向けにファイル競合とスクリプトのリスクを整理します。コンソールでは性能モードとHDR調整の参考が今すぐ使えます。' },
      'trackers': { h: '進捗の記録方法', p: '100%チェックリストが中心です。14分類のコレクション、5章91件のメインミッション、トロフィー一覧をまとめて管理できます。完了した項目にチェックを入れ、機種変更時はJSONで書き出し、共有コードで進捗を比較できます。シークレットとランダムイベントのページには11種類の稼ぎ方を掲載しています。' },
      'database': { h: 'テーブルの検索方法', p: '548件の車両をクラス・速度・加速・ハンドリング・登録費・売却価格で絞り込み、実測最高速ランキング（Fathom FR36 Hot Rod Build – Elite、187.48 mph）も確認できます。武器表は197件でダメージ・精度・射程・弾数・価格を掲載。ガレージと銀行の各行に価格・報酬とコミュニティ出典リンクがあります。' },
      'guides': { h: 'ガイドの活用法', p: 'まず金策ガイドで店舗強盗・銀行金庫・序盤ルートを比較し、周回前にデータベースの該当行で報酬を照合してください。地域概要は公式のレオニダ地名とコミュニティ調査のアクティビティを分けて示し、チートとトロフィー規則のページではセーブ・トロフィーが無効になる条件を明示しています。' },
    },
    factsPara: '「公式確認済み」はRockstar GamesまたはTake-Two Interactiveの公式資料に直接裏付けられた事実を指します：発売日、発売プラットフォーム、ローンチ時のシングルプレイ、主人公、レオニダ地域、コンソール基準、エディション収録物。',
    communityPara: '「コミュニティ検証済み」「ゲーム内実測」は公開コミュニティDBとプレイヤー実測(gta6pocket.com、gta6data.org、OP.GG GTA6、games.gg、asknpc.com、2026-12-28確認)に基づきます。Rockstarは車両速度表・武器ダメージ表・報酬表・チートコード表を公式発表していません。',
    modelPara: '「モデル推定値」は計算機の初期値とPCハードウェア区分にのみ適用します。すべて編集可能で計算式をページ内に明示しており、公式の経済数値や認定要件ではありません。',
    pendingPara: '「発表待ち」は未発表のPC版、公式PC要件、オンラインモードに限定されます。空欄を埋めるための推測値は使いません。',
    sourcesPara: '各データ行には検証レベル、出典URL、確認日を記載しています。コミュニティ値はパッチで変わる場合があるため、疑わしい場合はゲーム内メニューまたはリンク先で確認してください。',
    faq: [
      { q: '計算機のドル額はGTA VIの公式価格ですか？', a: 'いいえ。初期値は編集可能なモデル推定値です。実際の価格・登録費・銀行報酬は「ゲーム内実測」として別に表示しています。' },
      { q: '車両速度・武器ダメージ・コードの出典は？', a: '公開コミュニティDBとゲーム内実測をgta6pocket.com、gta6data.org、OP.GG、games.ggで照合し、「コミュニティ検証済み」または「ゲーム内実測」と表示しています。' },
      { q: '進捗はアップロードされますか？', a: 'いいえ。計算・チェックリスト・共有コードはすべてブラウザ内で動作し、localStorageに保存されます。' },
    ],
  },
  ko: {
    hubLead: {
      tools: '즉시 사용 가능한 계산기와 61개 코드 참고표. 직접 입력하거나 명확히 표시된 편집 가능한 기본값으로 시작할 수 있으며, 모든 결과는 브라우저에서 실시간 계산됩니다.',
      pc: '공식 콘솔 기준값을 확인하고 설정 시뮬레이터로 하드웨어 조합을 시험해 보며, 투명한 가정으로 콘솔 성능이나 향후 PC 모드를 계획하세요.',
      trackers: '실제 수집품, 5장 91개 메인 미션, 55개 트로피, 100% 목표를 체크하세요. 진행 상황은 브라우저에 로컬 저장됩니다.',
      database: '게임 내 실측 차량 평가, 무기 데미지, 은행 보상, 차고 가격, 수집품 총수, 라디오 방송국을 출처와 함께 살펴보세요.',
      guides: 'Rockstar 공식 사실, 게임 내 실측값, 명확히 구분된 계산식에 기반한 실용적 안내. 추측 통계는 게재하지 않습니다.',
    },
    hubFocus: {
      tools: { h: '바로 쓰는 계산기와 코드 참고', p: '시간당 수익, 강탈 분배, 장비 예산, 튜닝 예산, 경로 플래너, PC 설정 시뮬레이터는 모두 편집 가능한 입력으로 즉시 결과를 표시합니다. 코드 목록은 PS5·Xbox Series X|S용 커뮤니티 검증 코드 61개를 해금 조건과 트로피 경고와 함께 제공합니다.' },
      pc: { h: '공식 콘솔 사실에서 편집 가능한 PC 추정으로', p: 'Rockstar는 2026년 11월 19일 PS5·Xbox Series X|S 출시, 30FPS 목표, 최대 212GB를 공식 확인했습니다. PC 버전과 공식 사양은 공식 발표 대기입니다. 설정 시뮬레이터는 CPU·GPU·RAM·해상도·목표 FPS로 프리셋, 업스케일, VRAM 추정, 병목을 계산합니다.' },
      trackers: { h: '빈 틀이 아닌 실제 목표', p: '수집품에는 18세트 카드(100%에 15세트), 125마리 코카인 플라밍고(100마리 필요), 18곳 명상 지점(15곳 필요), 33건 수중 발견 등이 포함됩니다. 스토리는 5장 91개 메인 미션, 트로피는 55개(플래티넘 1·골드 2·실버 6·브론즈 46)입니다.' },
      database: { h: '게임 내 실측 평가와 경제 수치', p: '차량 표는 548건으로 속도·가속·핸들링·등록비·판매가와 실측 최고속도 순위를 제공합니다. 무기 표는 197건으로 데미지·정확도·사거리·탄창·가격을 제공합니다. 은행 보상, 차고 가격, 23개 라디오, 43개 트로피 조건도 필터링할 수 있습니다.' },
      guides: { h: '공식 사실·실측값·모델을 올바르게 조합하기', p: '출시일, 플랫폼, 인물, 지역에는 「공식 확인됨」, 차량·무기·가격·보상·수집품에는 「커뮤니티 검증됨」 또는 「게임 내 실측」을 사용하세요. 모델 추정치는 편집 가능한 출발점입니다. 치트를 켜면 해당 세션 중 저장과 트로피가 비활성화됩니다.' },
    },
    hubPractice: {
      'tools': { h: '실사용 흐름', p: '먼저 시간당 수익 계산기로 목표 구매를 필요한 세션 수로 환산하고, 강탈 분배기로 금고 보상을 파티원에게 나누세요. 장비 계산기는 구매 전 무기·부착물 합계를 계산하고, 튜닝 예산은 게임 내 실측 차량 548건을 바탕으로 업그레이드 비용을 추정합니다. 모든 입력은 편집 가능하므로 직접 관찰한 값으로 바꿔 쓰세요.' },
      'pc': { h: '이 채널 활용법', p: '먼저 PC 출시 트래커에서 공식 콘솔 기준(30FPS 목표, 1440p→4K 업스케일, 최대 212GB)을 확인하세요. 이어 설정 시뮬레이터에서 CPU·GPU·RAM·해상도·목표 FPS 조합을 시험해 프리셋, 업스케일, VRAM 추정을 볼 수 있습니다. 모드 충돌 플래너는 향후 PC용으로 파일 충돌과 스크립트 위험을 정리합니다. 콘솔에서는 성능 모드와 HDR 보정 참고를 바로 활용할 수 있습니다.' },
      'trackers': { h: '진행 상황 관리', p: '100% 체크리스트가 중심입니다. 14개 수집품 분류, 5장 91개 메인 미션, 트로피 목록을 한곳에서 관리하세요. 완료 항목을 체크하고 기기 변경 시 JSON으로 백업하며 공유 코드로 진행 상황을 비교할 수 있습니다. 비밀·랜덤 이벤트 페이지에는 11가지 돈 버는 방법이 정리되어 있습니다.' },
      'database': { h: '테이블 활용법', p: '차량 548건을 클래스·속도·가속·핸들링·등록비·판매가로 걸러내고 실측 최고속도 순위(Fathom FR36 Hot Rod Build – Elite, 187.48 mph)도 확인하세요. 무기 표는 197건으로 데미지·정확도·사거리·탄창·가격을 제공합니다. 차고와 은행 행에는 가격·보상과 커뮤니티 출처 링크가 붙어 있습니다.' },
      'guides': { h: '가이드 활용법', p: '먼저 돈 버는 법 가이드로 상점 강탈·은행 금고·초반 루트를 비교하고, 세션 전에 데이터베이스 해당 행에서 보상을 교차 확인하세요. 지역 개요는 공식 레오니다 지명과 커뮤니티 조사 활동을 구분하며, 치트·트로피 규칙 페이지에서는 저장과 트로피가 비활성화되는 조건을 명시합니다.' },
    },
    factsPara: '「공식 확인됨」은 Rockstar Games 또는 Take-Two Interactive 공식 자료로 직접 입증된 사실입니다: 출시일, 출시 플랫폼, 론치 싱글플레이, 주인공, 레오니다 지역, 콘솔 기준값, 에디션 수록물.',
    communityPara: '「커뮤니티 검증됨」「게임 내 실측」은 공개 커뮤니티 DB와 플레이어 실측(gta6pocket.com, gta6data.org, OP.GG GTA6, games.gg, asknpc.com, 2026-12-28 확인)에서 가져옵니다. Rockstar는 차량 속도표·무기 데미지표·보상표·치트코드 목록을 공개하지 않습니다.',
    modelPara: '「모델 추정치」는 계산기 기본값과 PC 하드웨어 등급에만 적용됩니다. 모든 입력은 편집 가능하고 계산식이 페이지에 명시되어 있으며, 공식 경제 수치나 인증 사양이 아닙니다.',
    pendingPara: '「공식 발표 대기」는 아직 발표되지 않은 PC 버전, 공식 PC 사양, 온라인 모드에만 한정됩니다. 빈칸을 채우기 위한 추측값은 사용하지 않습니다.',
    sourcesPara: '각 데이터 행에는 검증 단계, 출처 URL, 확인일이 표시됩니다. 커뮤니티 수치는 패치로 바뀔 수 있으니 의심스러우면 게임 내 메뉴나 연결된 출처를 확인하세요.',
    faq: [
      { q: '계산기 달러 금액은 GTA VI 공식 가격인가요?', a: '아니요. 기본값은 편집 가능한 모델 추정치입니다. 실제 가격·등록비·은행 보상은 「게임 내 실측」으로 별도 표시됩니다.' },
      { q: '차량 속도·무기 데미지·코드 출처는 어디인가요?', a: '공개 커뮤니티 DB와 게임 내 실측을 gta6pocket.com, gta6data.org, OP.GG, games.gg에서 교차 검증해 「커뮤니티 검증됨」 또는 「게임 내 실측」으로 표시합니다.' },
      { q: '진행 상황이 업로드되나요?', a: '아니요. 모든 계산·체크리스트·공유 코드는 브라우저에서 로컬로 실행되며 localStorage에 저장됩니다.' },
    ],
  },
};

export function hubEditorial(locale: Locale, route: string): Editorial {
  const c = C[locale];
  const focus = c.hubFocus[route] || c.hubFocus.tools;
  // Only the channel-specific note is shown here; the shared five-level policy,
  // source directory and changelog live on /methodology/.
  return {
    lead: c.hubLead[route] || c.hubLead.tools,
    sections: [focus, c.hubPractice[route] || c.hubPractice.tools],
    faq: channelFaq(locale, route),
  };
}

export function verificationSummary(locale: Locale): string {
  const c = C[locale];
  return `${c.factsPara} ${c.communityPara} ${c.modelPara} ${c.pendingPara}`;
}

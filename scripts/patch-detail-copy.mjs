/**
 * Injects native 8-locale editorial depth, dedicated detail-page mechanism analysis
 * and the 3rd/4th detail FAQ into src/i18n/*.json.
 * Placeholders {name} {manufacturer} {class} {region} {edition} {owner} {source}
 * are substituted at render time by DetailView.astro.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const I18N = path.join(ROOT, 'src', 'i18n');

const COPY = {
  en: {
    editorialDepth: {
      title: 'Source Policy & Verification Standard',
      paragraphs: [
        'LeonidaCalc separates Rockstar Games first-party facts from calculator simulation parameters. Every entry marked Official Confirmed is tied to a Rockstar-owned source page and an exact evidence quote, while numeric values Rockstar has not published remain blank and are labelled Pending Official Rockstar Announcement. This distinction lets players cite confirmed names, locations and characters without mistaking modelled numbers for official game statistics.',
        'Calculator inputs are internal Model Estimate demonstrations that you can adjust freely; they are budgeting and planning aids, not predictions of in-game payouts or hardware requirements. Whenever Rockstar publishes new official information, the automated watcher validates the source URL, evidence quote and update timestamp before refreshing affected pages and the sitemap lastmod values. No leaked, datamined or unreleased material is ever accepted into the dataset.',
      ],
    },
    vehicleAnalysis: [
      'The {name} is one of the small set of models explicitly named in Rockstar Games official Grand Theft Auto VI materials. Its manufacturer ({manufacturer}) and vehicle class ({class}) are recorded directly from {source}, and the model is associated with {region} within the official Leonida setting. Because this entry is classified as Official Confirmed rather than estimated, the name, maker and category are safe to cite when discussing the confirmed vehicle roster.',
      'Performance numbers are deliberately absent. Rockstar has not published a top speed, lap time, acceleration rating, handling score, braking distance, seating capacity or purchase price for the {name}. Instead of inventing a value to fill an empty table, LeonidaCalc leaves every unconfirmed numeric field blank and marks it Pending Official Rockstar Announcement. The interactive money-run calculator on this page uses clearly labelled Model Estimate inputs under your control; it is a budgeting demonstration, not a claim about in-game economics.',
      'For context, this page places the {name} alongside other officially named {class} entries and displays the primary source behind each fact. The {edition} designation is the most specific official packaging detail currently available. When Rockstar updates its support documentation or publishes new material confirming statistics for this model, the monitoring pipeline checks the source URL, evidence quote and update date before refreshing the page lastmod value.',
    ],
    propertyAnalysis: [
      'The {name} is an officially named location in the Leonida setting, documented by {source}. Its category ({type}), region ({region}) and associated figure ({owner}) come directly from Rockstar first-party material, which makes this entry safe to reference as Official Confirmed when describing the confirmed GTA VI world. Schematic map placement shows only the named region, never a fabricated GPS coordinate.',
      'Economic figures are intentionally withheld. Rockstar has not published a purchase price, hourly income, capacity or payback period for the {name}. LeonidaCalc therefore keeps all economy fields blank and marks them Pending Official Rockstar Announcement rather than estimating revenue from speculation. The buyout simulator on this page runs on adjustable Model Estimate inputs so you can explore a personal savings plan; those numbers are calculator parameters, not verified game data.',
      'This page also links the {name} to the wider official location index and distinguishes confirmed world-building facts from unverified business mechanics. Whenever Rockstar releases an updated support article or official guide that states a real price or payout, the validation pipeline verifies the source URL, evidence quote and update timestamp before updating the record and its sitemap lastmod value.',
    ],
    vehicleFaqExtra: [
      { q: 'Was a top speed or purchase price for {name} published by Rockstar?', a: 'No. Rockstar has not released numeric performance or price data for {name}. Those fields stay blank and are marked Pending Official Rockstar Announcement.' },
      { q: 'What does the {edition} label mean on this page?', a: 'It is the official edition or pack wording used in Rockstar source material for the {name}. It does not imply a confirmed in-game price or unlock requirement.' },
    ],
    propertyFaqExtra: [
      { q: 'Can {name} be purchased in GTA VI, and at what price?', a: 'Rockstar has confirmed the location and its association with {owner}, but no official purchase price or ownership mechanic has been announced. Those fields remain pending.' },
      { q: 'Why does the payback simulator show illustrative numbers?', a: 'The simulator uses adjustable Model Estimate inputs for personal planning only. It is not a Rockstar-confirmed income figure for {name}.' },
    ],
  },
  de: {
    editorialDepth: {
      title: 'Quellenrichtlinie & Prüfstandard',
      paragraphs: [
        'LeonidaCalc trennt strikte Rockstar-Games-Erstdaten von Simulationsparametern der Rechner. Jeder Eintrag mit der Kennzeichnung Official Confirmed ist mit einer Rockstar-eigenen Quellseite und einem exakten Belegzitat verknüpft; numerische Werte, die Rockstar nicht veröffentlicht hat, bleiben leer und werden als Pending Official Rockstar Announcement markiert. So können Spieler bestätigte Namen, Orte und Figuren zitieren, ohne modellierte Zahlen mit offiziellen Spielwerten zu verwechseln.',
        'Die Eingaben der Rechner sind frei anpassbare Model-Estimate-Demonstrationen und dienen ausschließlich der Budget- und Planungshilfe, nicht als Prognose für Spielauszahlungen oder Hardwareanforderungen. Sobald Rockstar neue offizielle Informationen veröffentlicht, prüft der automatische Wächter Quell-URL, Belegzitat und Aktualisierungsdatum, bevor betroffene Seiten und die Lastmod-Werte der Sitemap aktualisiert werden. Undichtigkeiten, Datamining oder unveröffentlichtes Material werden niemals in den Datensatz aufgenommen.',
      ],
    },
    vehicleAnalysis: [
      'Der {name} gehört zu der kleinen Gruppe ausdrücklich in offiziellen Rockstar-Games-Unterlagen zu Grand Theft Auto VI genannter Modelle. Hersteller ({manufacturer}) und Fahrzeugklasse ({class}) stammen direkt aus {source}, und das Modell wird im offiziellen Leonida-Setting mit {region} in Verbindung gebracht. Da dieser Eintrag als Official Confirmed statt als Schätzung klassifiziert ist, lassen sich Name, Marke und Kategorie gefahrlos als Bestandteil der bestätigten Fahrzeugliste zitieren.',
      'Leistungskennzahlen fehlen bewusst. Rockstar hat für den {name} weder Höchstgeschwindigkeit, Rundenzeit, Beschleunigung, Handling-Wert, Bremsleistung, Sitzplatzzahl noch Anschaffungspreis veröffentlicht. Statt eine Zahl zu erfinden, um eine leere Tabelle zu füllen, lässt LeonidaCalc jedes unbestätigte numerische Feld leer und markiert es als Pending Official Rockstar Announcement. Der interaktive Geldverdien-Rechner auf dieser Seite verwendet klar gekennzeichnete, frei wählbare Model-Estimate-Eingaben: Er ist eine Budgetdemonstration und keine Aussage über die Spielwirtschaft.',
      'Zur Einordnung ordnet diese Seite den {name} neben weiteren offiziell genannten {class}-Modellen ein und nennt die Primärquelle hinter jeder Angabe. Die Bezeichnung {edition} ist der derzeit konkreteste offizielle Hinweis zur Edition beziehungsweise zum Paket. Veröffentlicht Rockstar aktualisierte Support-Dokumente oder neues Material mit bestätigten Fahrzeugwerten, prüft die Monitoring-Pipeline Quell-URL, Belegzitat und Aktualisierungsdatum, bevor der Lastmod-Wert der Seite aktualisiert wird.',
    ],
    propertyAnalysis: [
      'Der {name} ist ein offiziell benannter Ort im Leonida-Setting, belegt durch {source}. Kategorie ({type}), Region ({region}) und die zugehörige Figur ({owner}) stammen unmittelbar aus Rockstar-Erstdaten und machen diesen Eintrag zu einer belastbaren Official-Confirmed-Referenz für die bestätigte Spielwelt. Die schematische Kartenposition zeigt ausschließlich die genannte Region, niemals eine erfundene GPS-Koordinate.',
      'Wirtschaftliche Kennzahlen werden absichtlich vorenthalten. Rockstar hat für den {name} weder Kaufpreis, Stundenumsatz, Kapazität noch Amortisationsdauer veröffentlicht. LeonidaCalc lässt daher sämtliche Wirtschaftsfelder leer und markiert sie als Pending Official Rockstar Announcement, statt Einnahmen aus Spekulationen zu schätzen. Der Rückzahlungsrechner auf dieser Seite nutzt anpassbare Model-Estimate-Eingaben für die persönliche Planung; diese Werte sind Rechnerparameter und keine verifizierten Spieldaten.',
      'Darüber hinaus verknüpft diese Seite den {name} mit dem vollständigen Verzeichnis offiziell genannter Orte und trennt bestätigte Weltbeschreibung von nicht verifizierten Spielmechaniken. Sobald Rockstar einen aktualisierten Support-Artikel oder ein offizielles Handbuch mit einem echten Preis oder Ertrag veröffentlicht, prüft die Validierungspipeline Quell-URL, Belegzitat und Zeitstempel vor der Aktualisierung des Eintrags und des Sitemap-Lastmod-Werts.',
    ],
    vehicleFaqExtra: [
      { q: 'Hat Rockstar eine Höchstgeschwindigkeit oder einen Preis für {name} veröffentlicht?', a: 'Nein. Rockstar hat für {name} keine numerischen Leistungs- oder Preisdaten herausgegeben. Diese Felder bleiben leer und sind als Pending Official Rockstar Announcement markiert.' },
      { q: 'Was bedeutet die Angabe {edition} auf dieser Seite?', a: 'Sie entspricht der offiziellen Editions- beziehungsweise Paketbezeichnung aus den Rockstar-Quellen zum {name} und impliziert keinen bestätigten Spielpreis oder eine Freischaltbedingung.' },
    ],
    propertyFaqExtra: [
      { q: 'Kann man {name} in GTA VI kaufen und zu welchem Preis?', a: 'Rockstar hat den Ort und die Verbindung zu {owner} bestätigt, aber keinen offiziellen Kaufpreis oder eine Besitzmechanik genannt. Diese Angaben bleiben offen.' },
      { q: 'Warum zeigt der Amortisationsrechner Beispielwerte?', a: 'Der Rechner nutzt anpassbare Model-Estimate-Eingaben ausschließlich zur persönlichen Planung und stellt keine von Rockstar bestätigte Einnahme für {name} dar.' },
    ],
  },
  fr: {
    editorialDepth: {
      title: 'Politique de sources & norme de vérification',
      paragraphs: [
        'LeonidaCalc sépare strictement les faits officialisés par Rockstar Games des paramètres de simulation des calculateurs. Chaque entrée marquée Official Confirmed est rattachée à une page source appartenant à Rockstar et à une citation probante exacte ; les valeurs numériques non publiées restent vides et portent la mention Pending Official Rockstar Announcement. Cette distinction permet de citer sans risque les noms, lieux et personnages confirmés sans confondre des modèles avec des statistiques officielles.',
        'Les saisies des calculateurs sont des démonstrations Model Estimate librement ajustables, conçues comme aides à la budgétisation et non comme prévisions de gains en jeu ou de configurations matérielles. Dès que Rockstar publie de nouvelles informations officielles, le surveillant automatique valide l’URL source, la citation et l’horodatage avant de mettre à jour les pages concernées et les dates lastmod du sitemap. Aucun contenu issu de fuites, de datamining ou de matériel non publié n’est accepté.',
      ],
    },
    vehicleAnalysis: [
      'Le {name} figure parmi le petit nombre de modèles explicitement cités dans les documents officiels de Rockstar Games consacrés à Grand Theft Auto VI. Son fabricant ({manufacturer}) et sa catégorie ({class}) proviennent directement de {source}, et le modèle est associé à {region} dans le cadre officiel de Leonida. Classée Official Confirmed plutôt qu’estimée, cette fiche permet de citer sans ambiguïté le nom, la marque et la catégorie du véhicule.',
      'Les chiffres de performance sont volontairement absents. Rockstar n’a publié ni vitesse maximale, ni temps au tour, ni accélération, ni note de maniabilité, ni freinage, ni nombre de places, ni prix d’achat pour le {name}. Plutôt que d’inventer une valeur pour remplir un tableau vide, LeonidaCalc laisse chaque champ numérique non confirmé vide et l’étiquette Pending Official Rockstar Announcement. Le calculateur de revenu interactif utilise des entrées Model Estimate clairement signalées et personnalisables : c’est une démonstration budgétaire, pas une affirmation sur l’économie du jeu.',
      'Pour situer le {name}, cette page le regroupe avec les autres modèles {class} officiellement nommés et indique la source première de chaque donnée. La mention {edition} constitue le détail officiel le plus précis actuellement disponible sur son édition ou son pack. Lorsque Rockstar actualise sa documentation d’assistance ou publie de nouveaux éléments chiffrés, le pipeline de surveillance vérifie l’URL, la citation et la date avant d’actualiser la date lastmod de la page.',
    ],
    propertyAnalysis: [
      'Le {name} est un lieu officiellement nommé de Leonida, attesté par {source}. Sa catégorie ({type}), sa région ({region}) et la personnalité associée ({owner}) proviennent directement des documents Rockstar, ce qui fait de cette fiche une référence Official Confirmed fiable pour décrire le monde confirmé de GTA VI. Le positionnement schématique sur la carte indique uniquement la région citée, jamais une coordonnée GPS inventée.',
      'Les données économiques sont volontairement retenues. Rockstar n’a annoncé aucun prix d’achat, revenu horaire, capacité ni délai de rentabilité pour le {name}. LeonidaCalc laisse donc tous les champs économiques vides et les marque Pending Official Rockstar Announcement au lieu d’estimer des recettes par spéculation. Le simulateur de rentabilité fonctionne avec des entrées Model Estimate ajustables pour votre planification personnelle ; il ne s’agit pas de données de jeu vérifiées.',
      'Cette page relie également le {name} à l’index complet des lieux officiels et distingue les faits de worldbuilding confirmés des mécaniques non vérifiées. Dès que Rockstar publie un article d’assistance ou un guide officiel indiquant un prix ou un revenu réel, le pipeline de validation contrôle l’URL source, la citation et l’horodatage avant de mettre à jour l’entrée et la date lastmod du sitemap.',
    ],
    vehicleFaqExtra: [
      { q: 'Rockstar a-t-il publié une vitesse maximale ou un prix pour {name} ?', a: 'Non. Rockstar n’a communiqué aucune donnée chiffrée de performance ou de prix pour {name}. Ces champs restent vides et marqués Pending Official Rockstar Announcement.' },
      { q: 'Que signifie la mention {edition} sur cette page ?', a: 'Elle reprend la formulation officielle d’édition ou de pack utilisée par Rockstar pour le {name} et n’implique ni prix en jeu ni condition de déblocage confirmée.' },
    ],
    propertyFaqExtra: [
      { q: 'Peut-on acheter {name} dans GTA VI et à quel prix ?', a: 'Rockstar a confirmé le lieu et son lien avec {owner}, mais n’a annoncé aucun prix d’achat ni mécanique de propriété. Ces informations restent en attente.' },
      { q: 'Pourquoi le simulateur affiche-t-il des valeurs indicatives ?', a: 'Il utilise des entrées Model Estimate ajustables à des fins de planification personnelle uniquement et ne représente pas un revenu confirmé par Rockstar pour {name}.' },
    ],
  },
  es: {
    editorialDepth: {
      title: 'Política de fuentes y estándar de verificación',
      paragraphs: [
        'LeonidaCalc separa estrictamente los datos de primera mano de Rockstar Games de los parámetros de simulación de las calculadoras. Cada entrada marcada como Official Confirmed está vinculada a una página oficial de Rockstar y a una cita de evidencia exacta; los valores numéricos que Rockstar no ha publicado permanecen vacíos y se etiquetan como Pending Official Rockstar Announcement. Esta distinción permite citar nombres, lugares y personajes confirmados sin confundir modelos con estadísticas oficiales.',
        'Las entradas de las calculadoras son demostraciones Model Estimate ajustables, pensadas como ayuda para presupuestar y planificar, no como predicciones de ingresos dentro del juego ni de requisitos de hardware. Cuando Rockstar publica información oficial nueva, el monitor automático valida la URL de origen, la cita y la marca de tiempo antes de actualizar las páginas afectadas y los valores lastmod del sitemap. Nunca se aceptan filtraciones, datamining ni material no publicado.',
      ],
    },
    vehicleAnalysis: [
      'El {name} integra el reducido grupo de modelos mencionados explícitamente en los materiales oficiales de Rockstar Games sobre Grand Theft Auto VI. Su fabricante ({manufacturer}) y su categoría ({class}) proceden directamente de {source}, y el modelo se asocia con {region} dentro del escenario oficial de Leonida. Al estar clasificado como Official Confirmed y no como estimación, el nombre, la marca y la clase pueden citarse con seguridad al hablar de la lista confirmada de vehículos.',
      'Las cifras de rendimiento están ausentes a propósito. Rockstar no ha publicado velocidad máxima, tiempo de vuelta, aceleración, manejo, frenado, capacidad de pasajeros ni precio de compra para el {name}. En lugar de inventar un dato para rellenar una tabla vacía, LeonidaCalc deja en blanco cada campo numérico sin confirmar y lo marca como Pending Official Rockstar Announcement. El calculador interactivo de ingresos usa entradas Model Estimate claramente identificadas y editables: es una demostración de presupuesto, no una afirmación sobre la economía del juego.',
      'Para dar contexto, esta página agrupa el {name} con otros modelos {class} nombrados oficialmente y muestra la fuente primaria de cada dato. La designación {edition} es el detalle oficial más específico disponible sobre su edición o paquete. Si Rockstar actualiza su documentación de soporte o publica nuevos datos confirmados de este modelo, el proceso de monitoreo verifica la URL, la cita y la fecha antes de actualizar el lastmod de la página.',
    ],
    propertyAnalysis: [
      'El {name} es un lugar nombrado oficialmente en el escenario de Leonida, documentado por {source}. Su categoría ({type}), su región ({region}) y la figura vinculada ({owner}) provienen directamente de materiales de Rockstar, lo que permite citarlo como referencia Official Confirmed al describir el mundo confirmado de GTA VI. La ubicación esquemática en el mapa indica únicamente la región nombrada, nunca una coordenada GPS inventada.',
      'Las cifras económicas se omiten deliberadamente. Rockstar no ha anunciado precio de compra, ingresos por hora, capacidad ni tiempo de recuperación para el {name}. LeonidaCalc mantiene vacíos todos los campos económicos y los marca como Pending Official Rockstar Announcement, en lugar de estimar ganancias a partir de especulaciones. El simulador de compra utiliza entradas Model Estimate ajustables para tu planificación personal; esos números son parámetros del calculador, no datos verificados del juego.',
      'Además, esta página conecta el {name} con el índice completo de lugares oficiales y distingue los hechos confirmados del mundo de mecánicas no verificadas. Cuando Rockstar publique un artículo de soporte o una guía oficial con un precio o rendimiento real, la validación comprobará la URL, la cita y la marca de tiempo antes de actualizar el registro y el lastmod del sitemap.',
    ],
    vehicleFaqExtra: [
      { q: '¿Publicó Rockstar una velocidad máxima o un precio para {name}?', a: 'No. Rockstar no ha divulgado cifras de rendimiento ni precios para {name}. Esos campos permanecen vacíos y marcados como Pending Official Rockstar Announcement.' },
      { q: '¿Qué significa la etiqueta {edition} en esta página?', a: 'Reproduce la denominación oficial de edición o paquete usada por Rockstar para el {name} y no implica un precio ni un requisito de desbloqueo confirmados en el juego.' },
    ],
    propertyFaqExtra: [
      { q: '¿Se puede comprar {name} en GTA VI y a qué precio?', a: 'Rockstar confirmó el lugar y su vínculo con {owner}, pero no ha anunciado un precio de compra ni una mecánica de propiedad. Esos datos siguen pendientes.' },
      { q: '¿Por qué el simulador muestra cifras ilustrativas?', a: 'Emplea entradas Model Estimate ajustables solo para planificación personal y no representa un ingreso confirmado por Rockstar para {name}.' },
    ],
  },
  it: {
    editorialDepth: {
      title: 'Politica delle fonti e standard di verifica',
      paragraphs: [
        'LeonidaCalc separa rigorosamente i fatti di prima mano di Rockstar Games dai parametri di simulazione dei calcolatori. Ogni voce contrassegnata come Official Confirmed è collegata a una pagina di origine di Rockstar e a una citazione probatoria esatta; i valori numerici non pubblicati restano vuoti e recano l’etichetta Pending Official Rockstar Announcement. Questa distinzione consente di citare nomi, luoghi e personaggi confermati senza scambiare modelli per statistiche ufficiali.',
        'Gli input dei calcolatori sono dimostrazioni Model Estimate liberamente modificabili, pensate come supporto per budget e pianificazione e non come previsioni di guadagni in gioco o di requisiti hardware. Quando Rockstar pubblica nuove informazioni ufficiali, il monitor automatico convalida URL della fonte, citazione e data di aggiornamento prima di aggiornare le pagine interessate e i valori lastmod della sitemap. Non vengono mai accettati materiali trapelati, derivati da datamining o non pubblicati.',
      ],
    },
    vehicleAnalysis: [
      'Il {name} appartiene al ristretto gruppo di modelli citati esplicitamente nei materiali ufficiali di Rockstar Games dedicati a Grand Theft Auto VI. Il produttore ({manufacturer}) e la classe ({class}) provengono direttamente da {source}, e il modello è associato a {region} nell’ambientazione ufficiale di Leonida. Essendo classificato come Official Confirmed e non come stima, nome, marca e categoria possono essere citati con sicurezza nell’elenco confermato dei veicoli.',
      'I dati di prestazione sono volutamente assenti. Rockstar non ha pubblicato velocità massima, tempo sul giro, accelerazione, manovrabilità, frenata, posti a sedere né prezzo di acquisto per il {name}. Invece di inventare un numero per riempire una tabella vuota, LeonidaCalc lascia vuoto ogni campo numerico non confermato e lo marca come Pending Official Rockstar Announcement. Il calcolatore interattivo dei guadagni utilizza input Model Estimate chiaramente indicati e modificabili: è una dimostrazione di budget, non un’affermazione sull’economia del gioco.',
      'Per contesto, questa pagina affianca il {name} ad altri modelli {class} nominati ufficialmente e indica la fonte primaria di ogni informazione. La designazione {edition} rappresenta il dettaglio ufficiale più specifico attualmente disponibile su edizione o pacchetto. Se Rockstar aggiorna la documentazione di supporto o pubblica nuovi dati confermati per questo modello, la pipeline di monitoraggio verifica URL, citazione e data prima di aggiornare il lastmod della pagina.',
    ],
    propertyAnalysis: [
      'Il {name} è una località nominata ufficialmente nell’ambientazione di Leonida, documentata da {source}. Categoria ({type}), regione ({region}) e figura collegata ({owner}) derivano direttamente da fonti Rockstar, rendendo questa scheda un riferimento Official Confirmed affidabile per descrivere il mondo confermato di GTA VI. La posizione schematica sulla mappa indica solo la regione citata, mai coordinate GPS inventate.',
      'I dati economici sono intenzionalmente omessi. Rockstar non ha annunciato prezzo di acquisto, reddito orario, capienza né tempo di rientro per il {name}. LeonidaCalc lascia quindi vuoti tutti i campi economici e li contrassegna come Pending Official Rockstar Announcement anziché stimare ricavi speculativi. Il simulatore di riacquisto usa input Model Estimate regolabili per la pianificazione personale: sono parametri del calcolatore, non dati di gioco verificati.',
      'Questa pagina collega inoltre il {name} all’indice completo delle località ufficiali e distingue i fatti di worldbuilding confermati da meccaniche non verificate. Quando Rockstar pubblicherà un articolo di supporto o una guida ufficiale con prezzo o rendimento reali, la validazione controllerà URL, citazione e timestamp prima di aggiornare la voce e il lastmod della sitemap.',
    ],
    vehicleFaqExtra: [
      { q: 'Rockstar ha pubblicato una velocità massima o un prezzo per {name}?', a: 'No. Rockstar non ha diffuso dati numerici sulle prestazioni né prezzi per {name}. I campi restano vuoti e marcati come Pending Official Rockstar Announcement.' },
      { q: 'Cosa significa l’etichetta {edition} in questa pagina?', a: 'Riprende la denominazione ufficiale di edizione o pacchetto usata da Rockstar per il {name} e non implica un prezzo o un requisito di sblocco confermati nel gioco.' },
    ],
    propertyFaqExtra: [
      { q: 'Si può acquistare {name} in GTA VI e a che prezzo?', a: 'Rockstar ha confermato la località e il legame con {owner}, ma non ha annunciato prezzo d’acquisto né meccanica di proprietà. Tali dati restano in attesa.' },
      { q: 'Perché il simulatore mostra valori indicativi?', a: 'Usa input Model Estimate regolabili solo per la pianificazione personale e non rappresenta un reddito confermato da Rockstar per {name}.' },
    ],
  },
  'pt-br': {
    editorialDepth: {
      title: 'Política de fontes e padrão de verificação',
      paragraphs: [
        'O LeonidaCalc separa rigorosamente os fatos de primeira mão da Rockstar Games dos parâmetros de simulação das calculadoras. Cada entrada marcada como Official Confirmed está ligada a uma página oficial da Rockstar e a uma citação de evidência exata; valores numéricos não publicados permanecem em branco e recebem o rótulo Pending Official Rockstar Announcement. Essa distinção permite citar nomes, locais e personagens confirmados sem confundir modelos com estatísticas oficiais.',
        'As entradas das calculadoras são demonstrações Model Estimate livremente ajustáveis, criadas como apoio para orçamento e planejamento, e não como previsões de ganhos no jogo ou de requisitos de hardware. Assim que a Rockstar publica novas informações oficiais, o monitor automático valida a URL da fonte, a citação e o carimbo de data antes de atualizar as páginas afetadas e os valores lastmod do sitemap. Nunca são aceitos vazamentos, datamining ou material não publicado.',
      ],
    },
    vehicleAnalysis: [
      'O {name} faz parte do pequeno conjunto de modelos citados explicitamente nos materiais oficiais da Rockstar Games sobre Grand Theft Auto VI. Seu fabricante ({manufacturer}) e sua categoria ({class}) vêm diretamente de {source}, e o modelo é associado a {region} no cenário oficial de Leonida. Por estar classificado como Official Confirmed, e não como estimativa, nome, marca e classe podem ser citados com segurança ao tratar da lista confirmada de veículos.',
      'Os números de desempenho estão ausentes de propósito. A Rockstar não publicou velocidade máxima, tempo de volta, aceleração, manobra, frenagem, capacidade de passageiros nem preço de compra do {name}. Em vez de inventar um valor para preencher uma tabela vazia, o LeonidaCalc mantém em branco todos os campos numéricos não confirmados e os marca como Pending Official Rockstar Announcement. A calculadora interativa de ganhos usa entradas Model Estimate claramente identificadas e editáveis: é uma demonstração de orçamento, não uma afirmação sobre a economia do jogo.',
      'Para contextualizar, esta página reúne o {name} com outros modelos {class} oficialmente nomeados e mostra a fonte primária de cada informação. A designação {edition} é o detalhe oficial mais específico disponível hoje sobre sua edição ou pacote. Quando a Rockstar atualizar sua documentação de suporte ou publicar novos dados confirmados do modelo, o pipeline de monitoramento verificará URL, citação e data antes de atualizar o lastmod da página.',
    ],
    propertyAnalysis: [
      'O {name} é um local nomeado oficialmente no cenário de Leonida, documentado por {source}. Sua categoria ({type}), sua região ({region}) e a figura associada ({owner}) vêm diretamente de materiais da Rockstar, o que torna esta entrada uma referência Official Confirmed confiável para descrever o mundo confirmado de GTA VI. A posição esquemática no mapa indica apenas a região citada, nunca uma coordenada GPS inventada.',
      'Os valores econômicos são omitidos deliberadamente. A Rockstar não anunciou preço de compra, renda por hora, capacidade nem tempo de retorno para o {name}. Por isso, o LeonidaCalc deixa todos os campos econômicos em branco e os marca como Pending Official Rockstar Announcement, em vez de estimar receitas por especulação. O simulador de compra utiliza entradas Model Estimate ajustáveis para seu planejamento pessoal; esses números são parâmetros da calculadora, não dados verificados do jogo.',
      'Esta página também conecta o {name} ao índice completo de locais oficiais e separa fatos confirmados de worldbuilding de mecânicas não verificadas. Assim que a Rockstar publicar um artigo de suporte ou guia oficial com preço ou rendimento reais, a validação conferirá URL da fonte, citação e carimbo de data antes de atualizar o registro e o lastmod do sitemap.',
    ],
    vehicleFaqExtra: [
      { q: 'A Rockstar publicou velocidade máxima ou preço do {name}?', a: 'Não. A Rockstar não divulgou dados numéricos de desempenho nem preço do {name}. Esses campos permanecem em branco e marcados como Pending Official Rockstar Announcement.' },
      { q: 'O que significa o rótulo {edition} nesta página?', a: 'Reproduz a denominação oficial de edição ou pacote usada pela Rockstar para o {name} e não implica preço nem requisito de desbloqueio confirmados no jogo.' },
    ],
    propertyFaqExtra: [
      { q: 'É possível comprar {name} em GTA VI e por quanto?', a: 'A Rockstar confirmou o local e sua ligação com {owner}, mas não anunciou preço de compra nem mecânica de propriedade. Esses dados seguem pendentes.' },
      { q: 'Por que o simulador exibe valores ilustrativos?', a: 'Ele usa entradas Model Estimate ajustáveis apenas para planejamento pessoal e não representa uma renda confirmada pela Rockstar para {name}.' },
    ],
  },
  ja: {
    editorialDepth: {
      title: '出典方針と検証基準',
      paragraphs: [
        'LeonidaCalcは、ロックスター・ゲームズの公式一次情報と電卓のシミュレーション用パラメータを厳格に分離しています。公式確認済みの表記がある項目は、必ずロックスター公式の出典ページと根拠となる引用文に対応し、公式発表のない数値欄は空欄のまま公式発表待ちとして明示しています。これにより、確認済みの名称・地名・人物を安心して引用でき、推定値を公式数値と取り違えることを防ぎます。',
        '電卓の入力値は利用者が自由に調整できるモデル推定のデモンストレーションであり、ゲーム内収益や必要ハードウェアを予測するものではありません。ロックスターが新しい公式情報を公開すると、自動監視処理が出典URL・根拠引用・更新日を検証してから対象ページとサイトマップの最終更新日を書き換えます。リーク、データマイニング、未公開情報は一切取り込みません。',
      ],
    },
    vehicleAnalysis: [
      '「{name}」は、ロックスター・ゲームズが『グランド・セフト・オート VI』の公式資料で明示的に名称を公表した少数の車両のひとつです。メーカー（{manufacturer}）と車両区分（{class}）は {source} の記載に基づき、公式舞台であるレオニダ州では {region} に関連付けられています。推計ではなく公式確認済みとして分類しているため、確定済み車両一覧を語る際に名称・ブランド・区分をそのまま引用できます。',
      '性能数値は意図的に空白としています。ロックスターは「{name}」の最高速度、ラップタイム、加速、ハンドリング、制動、定員、価格をいずれも公表していません。空欄を埋めるために数値を創作するのではなく、未確認の数値欄はすべて空のまま公式発表待ちと表示しています。本ページの収益シミュレーターは、明確にモデル推定と明示された利用者が調整できる入力値で動作する予算デモであり、ゲーム内経済に関する主張ではありません。',
      '比較の文脈として、本ページでは「{name}」を公式名称が確認された他の {class} 車両と並べ、各事実の一次出典を提示しています。「{edition}」は現時点で確認できる最も具体的な公式エディション・パック表記です。今後ロックスターがサポート文書を更新し、この車両の数値を公式に発表した場合、監視処理が出典URL・根拠引用・更新日を確認してからページの最終更新日を反映します。',
    ],
    propertyAnalysis: [
      '「{name}」は、{source} に記載されたレオニダ州の公式名称地点です。種別（{type}）、地域（{region}）、関連人物（{owner}）はロックスターの一次資料に直接基づいており、GTA VIの確定済み世界を説明する際の公式確認済み情報として引用できます。地図上の略示位置は名称された地域のみを示し、創作したGPS座標は一切掲載しません。',
      '経済数値はあえて掲載していません。ロックスターは「{name}」の購入価格、時間あたり収益、収容人数、回収期間を公表していないため、推測で収入を計算せず全欄を空欄・公式発表待ちとしています。本ページの購入回収シミュレーターは、個人の資金計画用に調整できるモデル推定の入力値であり、ゲーム内の検証済みデータではありません。',
      'さらに本ページは「{name}」を公式地点一覧へ接続し、確認済みの世界設定と未検証のゲーム仕組みを明確に区別しています。今後ロックスターが実際の価格や収益を記した公式サポート記事やガイドを公開した際、検証処理が出典URL・根拠引用・更新日時を確認してから記録とサイトマップの最終更新日を更新します。',
    ],
    vehicleFaqExtra: [
      { q: 'ロックスターは「{name}」の最高速度や価格を発表しましたか？', a: 'いいえ。ロックスターは「{name}」の性能数値や価格を公表していません。該当欄は空欄のまま公式発表待ちです。' },
      { q: '「{edition}」という表記は何を意味しますか？', a: 'ロックスター公式資料における「{name}」のエディションまたはパックの正式名称であり、ゲーム内の価格や解放条件が確定したことを意味しません。' },
    ],
    propertyFaqExtra: [
      { q: 'GTA VIで「{name}」を購入できますか？価格はいくらですか？', a: 'ロックスターは地点と「{owner}」との関連を確認していますが、購入価格や所有権の仕組みは発表していません。該当情報は公式発表待ちです。' },
      { q: '回収シミュレーターが例示値を表示する理由は何ですか？', a: '個人の資金計画のみを目的とした調整可能なモデル推定の入力値であり、ロックスターが確認した「{name}」の収益ではありません。' },
    ],
  },
  ko: {
    editorialDepth: {
      title: '출처 정책 및 검증 기준',
      paragraphs: [
        'LeonidaCalc는 록스타 게임즈의 공식 1차 정보와 계산기의 시뮬레이션 매개변수를 엄격히 분리합니다. 공식 확인 표기가 붙은 모든 항목은 록스타 공식 출처 페이지와 정확한 근거 인용에 연결되며, 록스타가 공개하지 않은 수치 항목은 빈칸으로 두고 공식 발표 대기로 표시합니다. 이 구분 덕분에 확인된 이름, 장소, 인물을 안심하고 인용하면서 추정치를 공식 수치로 오해하지 않을 수 있습니다.',
        '계산기 입력값은 이용자가 자유롭게 조정할 수 있는 모델 추정 시연용 값으로, 게임 수익이나 필요 하드웨어를 예측하지 않습니다. 록스타가 새로운 공식 정보를 공개하면 자동 감시 절차가 출처 URL, 근거 인용, 갱신 날짜를 검증한 뒤 해당 페이지와 사이트맵 최종 수정일을 갱신합니다. 유출, 데이터마이닝, 미공개 자료는 데이터에 절대 포함하지 않습니다.',
      ],
    },
    vehicleAnalysis: [
      '「{name}」은 록스타 게임즈가 『그랜드 테프트 오토 VI』 공식 자료에서 명시적으로 이름을 공개한 소수 차량 중 하나입니다. 제조사({manufacturer})와 차량 분류({class})는 {source}의 기재를 직접 근거로 하며, 공식 무대인 레오니다 주에서는 {region}과 연결됩니다. 추정이 아닌 공식 확인으로 분류되므로 확정 차량 목록을 설명할 때 이름, 브랜드, 분류를 그대로 인용할 수 있습니다.',
      '성능 수치는 의도적으로 비워 두었습니다. 록스타는 「{name}」의 최고 속도, 랩 타임, 가속, 핸들링, 제동, 정원, 구매 가격을 하나도 공개하지 않았습니다. 빈칸을 채우기 위해 숫자를 지어내지 않고 미확인 수치 항목은 모두 공식 발표 대기로 표시합니다. 이 페이지의 수익 계산기는 모델 추정으로 명확히 표시된 조정 가능한 입력값으로 작동하는 예산 시연이며, 게임 내 경제에 대한 주장이 아닙니다.',
      '비교 맥락을 위해 본 페이지는 「{name}」을 공식 이름이 확인된 다른 {class} 차량과 함께 정리하고 각 사실의 1차 출처를 제시합니다. 「{edition}」은 현재 확인 가능한 가장 구체적인 공식 에디션·팩 표기입니다. 향후 록스타가 지원 문서를 갱신하거나 이 차량의 수치를 공식 발표하면, 감시 절차가 출처 URL, 근거 인용, 갱신일을 검증한 뒤 페이지 최종 수정일을 반영합니다.',
    ],
    propertyAnalysis: [
      '「{name}」은 {source}에 기재된 레오니다 주의 공식 명칭 장소입니다. 유형({type}), 지역({region}), 관련 인물({owner})은 록스타 1차 자료를 직접 근거로 하므로 GTA VI 확정 세계를 설명할 때 공식 확인 정보로 인용할 수 있습니다. 지도상의 개략 위치는 명시된 지역만 표시하며 지어낸 GPS 좌표는 게재하지 않습니다.',
      '경제 수치는 의도적으로 생략했습니다. 록스타는 「{name}」의 구매 가격, 시간당 수익, 수용 인원, 회수 기간을 공표하지 않았으므로 추측으로 수익을 계산하지 않고 모든 항목을 공식 발표 대기로 둡니다. 이 페이지의 구매 회수 시뮬레이터는 개인 자금 계획을 위해 조정할 수 있는 모델 추정 입력값이며 게임 내 검증 데이터가 아닙니다.',
      '또한 본 페이지는 「{name}」을 공식 장소 색인과 연결하고 확인된 세계 설정과 미검증 게임 메커니즘을 명확히 구분합니다. 향후 록스타가 실제 가격이나 수익을 적은 공식 지원 문서나 가이드를 공개하면, 검증 절차가 출처 URL, 근거 인용, 갱신 시각을 확인한 뒤 기록과 사이트맵 최종 수정일을 갱신합니다.',
    ],
    vehicleFaqExtra: [
      { q: '록스타가 「{name}」의 최고 속도나 가격을 발표했나요?', a: '아니요. 록스타는 「{name}」의 성능 수치나 가격을 공개하지 않았습니다. 해당 항목은 빈칸으로 공식 발표 대기 상태입니다.' },
      { q: '「{edition}」 표기는 어떤 의미인가요?', a: '록스타 공식 자료에 쓰인 「{name}」의 에디션 또는 팩 공식 명칭이며, 게임 내 가격이나 해제 조건이 확정되었음을 뜻하지 않습니다.' },
    ],
    propertyFaqExtra: [
      { q: 'GTA VI에서 「{name}」을 구매할 수 있나요? 가격은 얼마인가요?', a: '록스타는 장소와 「{owner}」과의 연결을 확인했지만 구매 가격이나 소유권 메커니즘은 발표하지 않았습니다. 해당 정보는 공식 발표 대기입니다.' },
      { q: '회수 시뮬레이터가 예시 값을 보여주는 이유는 무엇인가요?', a: '개인 자금 계획만을 위한 조정 가능한 모델 추정 입력값이며, 록스타가 확인한 「{name}」의 수익이 아닙니다.' },
    ],
  },
};

for (const [locale, block] of Object.entries(COPY)) {
  const file = path.join(I18N, `${locale}.json`);
  const dict = JSON.parse(fs.readFileSync(file, 'utf8'));
  // Replace English status tokens inside native copy with render-time localized placeholders.
  const localize = (s) => locale === 'en' ? s : s
    .replace(/Pending Official Rockstar Announcement/g, '{pending}')
    .replace(/Official Confirmed/g, '{official}')
    .replace(/Model Estimate/g, '{estimate}');
  const mapArr = (arr) => (arr || []).map(localize);
  block.editorialDepth.paragraphs = mapArr(block.editorialDepth.paragraphs);
  block.vehicleAnalysis = mapArr(block.vehicleAnalysis);
  block.propertyAnalysis = mapArr(block.propertyAnalysis);
  for (const key of ['vehicleFaqExtra', 'propertyFaqExtra']) {
    block[key] = block[key].map((f) => ({ q: localize(f.q), a: localize(f.a) }));
  }
  dict.editorialDepth = block.editorialDepth;
  dict.detail.vehicleAnalysis = block.vehicleAnalysis;
  dict.detail.propertyAnalysis = block.propertyAnalysis;
  // Rebuild FAQ from the original 2 base entries + 4 localized entries
  dict.detail.vehicleFaq = dict.detail.vehicleFaq.slice(0, 2).concat(block.vehicleFaqExtra);
  dict.detail.propertyFaq = dict.detail.propertyFaq.slice(0, 2).concat(block.propertyFaqExtra);
  fs.writeFileSync(file, JSON.stringify(dict, null, 2) + '\n', 'utf8');
  console.log(`${locale}: editorialDepth + detail analysis + 4 FAQs`);
}

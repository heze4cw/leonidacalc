import { parseTable } from './table';

export const CHEAT_CATEGORIES = parseTable(`
player | Player | Spieler | Joueur | Jugador | Giocatore | Jogador | プレイヤー | 플레이어
weapons | Weapons | Waffen | Armes | Armas | Armi | Armas | 武器 | 무기
vehicles | Vehicles | Fahrzeuge | Véhicules | Vehículos | Veicoli | Veículos | 車両 | 차량
wanted | Wanted Level | Fahndungslevel | Niveau de recherche | Nivel de búsqueda | Livello di ricercato | Nível de procura | 手配度 | 수배 수준
world | World & Time | Welt & Zeit | Monde & Temps | Mundo y Tiempo | Mondo e Tempo | Mundo e Tempo | 世界・時間 | 세계·시간
npc | Pedestrians | Passanten | Piétons | Peatones | Pedoni | Pedestres | 市民 | 보행자
money | Money & Business | Geld & Geschäfte | Argent & Commerces | Dinero y Negocios | Denaro e Attività | Dinheiro e Negócios | 金銭・事業 | 돈·사업
`);

export const UNLOCK_TYPES = parseTable(`
story | Clear Chapter {n} of the main story | Kapitel {n} der Hauptgeschichte abschließen | Terminer le chapitre {n} de l’histoire principale | Completa el capítulo {n} de la historia principal | Completa il capitolo {n} della storia principale | Conclua o Capítulo {n} da história principal | メインストーリー第{n}章をクリア | 메인 스토리 제{n}장 클리어
mission | Complete {n} main missions | {n} Hauptmissionen abschließen | Terminer {n} missions principales | Completa {n} misiones principales | Completa {n} missioni principali | Complete {n} missões principais | メインミッションを{n}件クリア | 메인 미션 {n}개 완료
collectible | Collect {n} items of the same set | {n} Objekte eines Sets sammeln | Collecter {n} objets d’un même ensemble | Reúne {n} objetos del mismo conjunto | Raccogli {n} oggetti dello stesso set | Colete {n} itens do mesmo conjunto | 同じコレクションを{n}個集める | 동일 수집품 {n}개 수집
property | Own {n} properties or garages | {n} Immobilien oder Garagen besitzen | Posséder {n} biens ou garages | Posee {n} propiedades o garajes | Possiedi {n} immobili o garage | Tenha {n} imóveis ou garagens | 不動産またはガレージを{n}件所有 | 부동산·차고 {n}개 소유
`);

export const EFFECTS = parseTable(`
invincible | Unlimited health and damage immunity | Unbegrenzte Gesundheit und Schadensimmunität | Santé illimitée et immunité aux dégâts | Salud ilimitada e inmunidad al daño | Salute illimitata e immunità ai danni | Vida infinita e imunidade a danos | 無限の体力とダメージ無効 | 무한 체력 및 피해 면역
full_health | Restore full health and armor | Volle Gesundheit und Rüstung wiederherstellen | Restaurer vie et armure maximales | Restaura salud y armadura al máximo | Ripristina salute e armatura al massimo | Restaura vida e blindagem ao máximo | 体力とアーマーを全回復 | 체력과 방어력 완전 회복
super_jump | Higher jump height | Erhöhte Sprunghöhe | Sauts plus hauts | Salto más alto | Salto più alto | Salto mais alto | ジャンプ力が大幅に上昇 | 점프력 대폭 상승
fast_run | Increased sprint speed | Erhöhte Sprintgeschwindigkeit | Vitesse de course accrue | Velocidad de carrera aumentada | Velocità di corsa aumentata | Velocidade de corrida aumentada | ダッシュ速度が上昇 | 달리기 속도 상승
swim_speed | Faster swimming | Schnelleres Schwimmen | Nage plus rapide | Natación más rápida | Nuoto più veloce | Natação mais rápida | 水泳速度が上昇 | 수영 속도 상승
infinite_breath | Unlimited underwater breath | Unbegrenzter Atem unter Wasser | Souffle illimité sous l’eau | Aliento ilimitado bajo el agua | Respiro illimitato sott’acqua | Fôlego infinito debaixo d’água | 水中で無限に息が続く | 수중 무한 호흡
parachute | Instant parachute deployment | Sofortiger Fallschirm-Einsatz | Déploiement instantané du parachute | Despliegue instantáneo del paracaídas | Apertura immediata del paracadute | Paraquedas instantâneo | パラシュートを即時展開 | 낙하산 즉시 전개
fireproof | Fire and explosion resistance | Widerstand gegen Feuer und Explosionen | Résistance au feu et aux explosions | Resistencia al fuego y explosiones | Resistenza al fuoco e alle esplosioni | Resistência a fogo e explosões | 火炎・爆発への耐性 | 화염·폭발 저항
explosive_rounds | Explosive ammunition | Explosive Munition | Munitions explosives | Munición explosiva | Munizioni esplosive | Munição explosiva | 爆裂弾 | 폭발 탄약
fire_rounds | Incendiary ammunition | Brand-Munition | Munitions incendiaires | Munición incendiaria | Munizioni incendiarie | Munição incendiária | 焼夷弾 | 소이 탄약
weapon_set | Full weapon kit with ammo | Vollständiges Waffen-Set mit Munition | Arsenal complet avec munitions | Arsenal completo con munición | Set completo di armi e munizioni | Arsenal completo com munição | 全武器と弾薬を受け取る | 전체 무기·탄약 지급
heavy_weapons | Heavy weapons pack | Schweres Waffenpaket | Pack d’armes lourdes | Paquete de armas pesadas | Pacchetto armi pesanti | Pacote de armas pesadas | 重装備パック | 중화기 팩
increased_accuracy | Improved weapon accuracy | Verbesserte Treffergenauigkeit | Précision de tir améliorée | Precisión de arma mejorada | Precisione di tiro migliorata | Precisão de tiro aprimorada | 命中精度が向上 | 명중률 향상
reduce_accuracy | Deliberately reduced accuracy | Absichtlich verringerte Genauigkeit | Précision volontairement réduite | Precisión reducida a propósito | Precisione ridotta di proposito | Precisão reduzida de propósito | 命中精度が低下 | 명중률 의도적 저하
melee_kit | Melee weapon selection | Auswahl an Nahkampfwaffen | Sélection d’armes de corps à corps | Selección de armas cuerpo a cuerpo | Selezione di armi corpo a corpo | Seleção de armas corpo a corpo | 近接武器セット | 근접 무기 세트
spawn_super | Spawn a super-class car | Superklasse-Fahrzeug spawnen | Faire apparaître une voiture super | Invocar un coche de superclase | Generare un’auto di superclasse | Invocar um carro de superclasse | スーパークラス車を出現 | 슈퍼클래스 차량 소환
spawn_sport | Spawn a sports car | Sportwagen spawnen | Faire apparaître une voiture de sport | Invocar un coche deportivo | Generare un’auto sportiva | Invocar um carro esportivo | スポーツカーを出現 | 스포츠카 소환
spawn_muscle | Spawn a muscle car | Muscle-Car spawnen | Faire apparaître une muscle car | Invocar un coche muscle | Generare una muscle car | Invocar um carro muscle | マッスルカーを出現 | 머슬카 소환
spawn_police | Spawn a police cruiser | Polizeifahrzeug spawnen | Faire apparaître une voiture de police | Invocar un coche de policía | Generare un’auto della polizia | Invocar uma viatura policial | パトカーを出現 | 경찰차 소환
spawn_air | Spawn a helicopter | Hubschrauber spawnen | Faire apparaître un hélicoptère | Invocar un helicóptero | Generare un elicottero | Invocar um helicóptero | ヘリコプターを出現 | 헬리콥터 소환
spawn_jet | Spawn a jet aircraft | Düsenjet spawnen | Faire apparaître un avion de chasse | Invocar un avión de reacción | Generare un jet | Invocar um jato | ジェット機を出現 | 제트기 소환
spawn_boat | Spawn a speedboat | Schnellboot spawnen | Faire apparaître un hors-bord | Invocar una lancha rápida | Generare un motoscafo | Invocar uma lancha rápida | スピードボートを出現 | 고속정 소환
spawn_offroad | Spawn an off-road vehicle | Geländewagen spawnen | Faire apparaître un tout-terrain | Invocar un todoterreno | Generare un fuoristrada | Invocar um veículo off-road | オフロード車を出現 | 오프로드 차량 소환
spawn_bike | Spawn a motorcycle | Motorrad spawnen | Faire apparaître une moto | Invocar una motocicleta | Generare una motocicleta | Invocar uma motocicleta | バイクを出現 | 오토바이 소환
repair_vehicle | Instantly repair current vehicle | Aktuelles Fahrzeug sofort reparieren | Réparer instantanément le véhicule | Repara al instante el vehículo actual | Ripara subito il veicolo attuale | Repara na hora o veículo atual | 現在の車両を即時修理 | 현재 차량 즉시 수리
rainbow_vehicle | Rainbow paint finishing | Regenbogen-Lackierung | Peinture arc-en-ciel | Pintura arcoíris | Vernice arcobaleno | Pintura arco-íris | レインボー塗装 | 무지개 도장
vehicle_bounce | Bouncy vehicle suspension | Federnde Fahrzeugaufhängung | Suspension rebondissante | Suspensión con rebote | Sospensioni rimbalzanti | Suspensão saltitante | 車両がバウンドする | 차량 바운스 서스펜션
fast_drive | Boosted vehicle top speed | Erhöhte Fahrzeughöchstgeschwindigkeit | Vitesse maximale du véhicule accrue | Velocidad máxima del vehículo aumentada | Velocità massima del veicolo aumentata | Velocidade máxima do veículo aumentada | 車両の最高速度が上昇 | 차량 최고 속도 상승
water_drive | Vehicles can drive on water | Fahrzeuge fahren auf Wasser | Les véhicules roulent sur l’eau | Los vehículos circulan sobre el agua | I veicoli guidano sull’acqua | Veículos dirigem sobre a água | 車両が水面を走行可能 | 차량 수상 주행 가능
clear_wanted | Lower / clear wanted level | Fahndungslevel senken / entfernen | Baisser / effacer le niveau de recherche | Bajar / quitar el nivel de búsqueda | Abbassare / azzerare il livello di ricercato | Reduzir / limpar nível de procura | 手配度を下げる／解除 | 수배 수준 감소·해제
raise_wanted | Increase wanted level | Fahndungslevel erhöhen | Augmenter le niveau de recherche | Subir el nivel de búsqueda | Aumentare il livello di ricercato | Aumentar nível de procura | 手配度を上げる | 수배 수준 상승
police_ignore | Police ignore minor crimes | Polizei ignoriert leichte Vergehen | La police ignore les délits mineurs | La policía ignora delitos menores | La polizia ignora i reati minori | A polícia ignora crimes leves | 軽犯罪を警察が無視 | 경찰이 경미한 범죄 무시
no_heli | Disable police helicopters | Polizeihubschrauber deaktivieren | Désactiver les hélicoptères de police | Desactivar helicópteros policiales | Disattivare gli elicotteri della polizia | Desativar helicópteros policiais | 警察ヘリを無効化 | 경찰 헬기 비활성화
slow_mo | Slow motion world time | Zeitlupe für die Welt | Ralenti du temps | Cámara lenta del mundo | Ralenti del tempo | Câmera lenta do mundo | 時間がスローモーションになる | 시간 슬로우 모션
moon_gravity | Low moon-like gravity | Mondähnliche Schwerkraft | Gravité lunaire | Gravedad lunar | Gravità lunare | Gravidade lunar | 月面のような低重力 | 달과 같은 저중력
skyfall | Drop from high altitude | Aus großer Höhe fallen | Chute depuis une grande hauteur | Caída desde gran altura | Caduta da grande altezza | Queda de grande altura | 高空から落下 | 높은 고도에서 낙하
freeze_time | Freeze the day-night clock | Tageszeit einfrieren | Figer l’horloge jour/nuit | Congelar el reloj día/noche | Congelare l’orologio giorno/notte | Congelar o relógio dia/noite | 昼夜の時計を停止 | 낮·밤 시계 정지
weather_sunny | Force clear sunny weather | Sonniges Wetter erzwingen | Forcer le temps ensoleillé | Forzar clima soleado | Forzare tempo soleggiato | Forçar clima ensolarado | 晴天に固定 | 맑은 날씨 고정
weather_storm | Force thunderstorm weather | Gewitterwetter erzwingen | Forcer l’orage | Forzar tormenta eléctrica | Forzare temporale | Forçar tempestade | 雷雨に固定 | 뇌우 고정
weather_fog | Force dense fog | Dichten Nebel erzwingen | Forcer le brouillard dense | Forzar niebla densa | Forzare nebbia fitta | Forçar neblina densa | 濃霧に固定 | 짙은 안개 고정
night_time | Switch to nighttime | Auf Nachtzeit umschalten | Passer en pleine nuit | Cambiar a hora nocturna | Passare alla notte | Mudar para a noite | 夜間に切り替え | 야간으로 전환
npc_riot | Pedestrians riot | Passanten randalieren | Émeute des piétons | Los peatones se amotinan | Rivolta dei pedoni | Pedestres em motim | 市民が暴動を起こす | 보행자 폭동
npc_flee | Pedestrians flee | Passanten fliehen | Piétons s’enfuient | Los peatones huyen | I pedoni fuggono | Pedestres fogem | 市民が逃げ出す | 보행자 도주
npc_fight | Pedestrians fight each other | Passanten bekämpfen sich | Piétons se battent entre eux | Los peatones pelean entre sí | I pedoni si picchiano | Pedestres brigam entre si | 市民同士が喧嘩する | 보행자끼리 싸움
disarm | Disarm nearby pedestrians | Passanten entwaffnen | Désarmer les piétons | Desarmar a los peatones | Disarmare i pedoni | Desarmar pedestres | 周囲の市民の武器を解除 | 주변 보행자 무장 해제
npc_drunk | Drunk pedestrian movement | Betrunkene Bewegungen der Passanten | Démarche ivre des piétons | Movimientos ebrios de peatones | Andatura ubriaca dei pedoni | Movimentos bêbados dos pedestres | 市民が酔っ払った動きになる | 보행자 취한 동작
crowd | Maximum pedestrian density | Maximale Passantendichte | Densité maximale de piétons | Densidad máxima de peatones | Densità massima dei pedoni | Densidade máxima de pedestres | 市民の密度を最大に | 보행자 밀도 최대
cash_boost | Instant cash injection | Sofortige Bargeld-Zufuhr | Injection d’argent immédiate | Inyección instantánea de efectivo | Immissione immediata di contanti | Injeção instantânea de dinheiro | 現金が即時増加 | 현금 즉시 증가
business_bonus | Temporary business income boost | Temporärer Geschäfts-Bonus | Bonus temporaire des commerces | Bono temporal de negocios | Bonus temporaneo delle attività | Bônus temporário de negócios | 事業収入が一時的に上昇 | 사업 수입 일시 증가
shop_discount | Discount in stores | Rabatt in Geschäften | Réduction en boutique | Descuento en tiendas | Sconto nei negozi | Desconto nas lojas | 店舗で割引適用 | 상점 할인 적용
race_boost | Street race rewards multiplied | Straßenrennen-Belohnungen vervielfacht | Récompenses de courses multipliées | Recompensas de carreras multiplicadas | Ricompense gare moltiplicate | Recompensas de corridas multiplicadas | ストリートレース報酬が倍増 | 거리 경주 보상 배가
hide_map | Hide HUD map markers | HUD-Kartenmarker ausblenden | Masquer les marqueurs de la carte | Ocultar marcadores del mapa | Nascondere i marcatori della mappa | Ocultar marcadores do mapa | HUDの地図マーカーを非表示 | HUD 지도 마커 숨김
reveal_map | Reveal all map markers | Alle Kartenmarker anzeigen | Afficher tous les marqueurs | Mostrar todos los marcadores | Mostrare tutti i marcatori | Mostrar todos os marcadores | 地図マーカーをすべて表示 | 지도 마커 전체 표시
bounty | Raise your character’s bounty | Kopfgeld erhöhen | Augmenter la prime | Aumentar la recompensa | Aumentare la taglia | Aumentar recompensa | 手配報酬金を増加 | 현상금 상승
low_bounty | Reduce your character’s bounty | Kopfgeld senken | Réduire la prime | Reducir la recompensa | Ridurre la taglia | Reduzir recompensa | 手配報酬金を減少 | 현상금 감소
flamingo_rush | Highlight nearby golden flamingos | Goldene Flamingos in der Nähe markieren | Signaler les flamants dorés proches | Resaltar flamencos dorados cercanos | Evidenziare i fenicotteri dorati vicini | Destacar flamingos dourados próximos | 近くの黄金フラミンゴを表示 | 주변 황금 플라밍고 표시
shipwreck_radar | Highlight nearby shipwreck treasure | Schiffswrack-Schätze in der Nähe markieren | Signaler les trésors d’épaves proches | Resaltar tesoros de naufragios cercanos | Evidenziare tesori dei relitti vicini | Destacar tesouros de naufrágios próximos | 近くの沈船の宝物を表示 | 주변 난파선 보물 표시
radio_skip | Skip to next radio track | Nächstes Radiostück überspringen | Passer au morceau suivant | Saltar a la siguiente canción | Passare alla traccia successiva | Pular para a próxima faixa | ラジオを次の曲へ | 라디오 다음 곡으로
cinematic_cam | Enable cinematic camera angle | Kinokamera-Perspektive aktivieren | Activer la caméra cinématique | Activar cámara cinematográfica | Attivare camera cinematografica | Ativar câmera cinematográfica | シネマティックカメラを有効化 | 시네마틱 카메라 활성화
spawn_ignore | Bypass vehicle spawn limits | Fahrzeug-Spawn-Limit umgehen | Contourner la limite d’apparition | Evitar el límite de aparición | Ignorare il limite di generazione | Ignorar limite de invocação | 車両出現制限を無視 | 차량 소환 제한 무시
photo_mode | Unlock free photo mode | Freien Fotomodus freischalten | Débloquer le mode photo libre | Desbloquear modo foto libre | Sbloccare modalità foto libera | Desbloquear modo foto livre | フリーフォトモードを解放 | 자유 사진 모드 해금
`);

export const REGIONS = parseTable(`
Vice City | Vice City | Vice City | Vice City | Vice City | Vice City | バイスシティ | 바이스 시티
Leonida Keys | Leonida Keys | Keys de Leonida | Leonida Keys | Leonida Keys | Ilhas Leonida | レオニダ・キーズ | 레오니다 키즈
Grassrivers | Grassrivers | Grassrivers | Grassrivers | Grassrivers | Grassrivers | グラスリバーズ | 그래스리버스
Port Gellhorn | Port Gellhorn | Port Gellhorn | Puerto Gellhorn | Porto Gellhorn | Porto Gellhorn | ポート・ゲルホーン | 포트 겔혼
Ambrosia | Ambrosia | Ambrosia | Ambrosia | Ambrosia | Ambrosia | アンブロシア | 암브로시아
Mount Kalaga National Park | Mount Kalaga National Park | Mount Kalaga National Park | Mount Kalaga National Park | Mount Kalaga National Park | Mount Kalaga National Park | マウント・カラガ国立公園 | 마운트 칼라가 국립공원
`);

export const OUTFIT_CATS = parseTable(`
Casual | Freizeit | Décontracté | Casual | Casual | Casual | カジュアル | 캐주얼
Formal | Formell | Formel | Formal | Formale | Formal | フォーマル | 포멀
Sports | Sport | Sport | Deportivo | Sportivo | Esportivo | スポーツ | 스포츠
Biker | Biker | Motard | Motero | Motociclista | Motociclista | バイカー | 바이커
Tactical | Taktisch | Tactique | Táctico | Tattico | Tático | タクティカル | 전술
Resort | Resort | Station | Resort | Resort | Resort | リゾート | 리조트
Character | Charakter | Personnage | Personaje | Personaggio | Personagem | キャラクター | 캐릭터
Hidden | Versteckt | Secret | Oculto | Nascosto | Oculto | 隠し | 숨겨진
`);

export const RADIO_TYPES = parseTable(`
music | Musik | Musique | Música | Musica | Música | 音楽 | 음악
talk | Talk | Talk | Tertulia | Talk show | Talk show | トーク | 토크
`);

export const WILDLIFE_TYPES = parseTable(`
Reptile | Reptil | Reptile | Reptil | Rettile | Réptil | 爬虫類 | 파충류
Mammal | Säugetier | Mammifère | Mamífero | Mammifero | Mamífero | 哺乳類 | 포유류
Bird | Vogel | Oiseau | Ave | Uccello | Ave | 鳥類 | 조류
Marine | Meerestier | Animal marin | Animal marino | Animale marino | Animal marinho | 海洋生物 | 해양 생물
Insect | Insekt | Insecte | Insecto | Insetto | Inseto | 昆虫 | 곤충
Fish | Fisch | Poisson | Pez | Pesce | Peixe | 魚 | 물고기
`);

export const VEHICLE_CLASSES = parseTable(`
Super | Super | Super | Super | Super | Super | スーパー | 슈퍼
Sports | Sport | Sport | Deportivo | Sportiva | Esportivo | スポーツ | 스포츠
Muscle | Muscle | Muscle | Muscle | Muscle | Muscle | マッスル | 머슬
Sedan | Limousine | Berline | Sedán | Berlina | Sedã | セダン | 세단
SUV | SUV | SUV | SUV | SUV | SUV | SUV | SUV
Off-Road | Gelände | Tout-terrain | Todoterreno | Fuoristrada | Off-road | オフロード | 오프로드
Supercar | Supersportwagen | Supercar | Superdeportivo | Supercar | Supercarro | スーパーカー | 슈퍼카
Off-road Buggy | Offroad-Buggy | Buggy tout-terrain | Buggy todoterreno | Buggy fuoristrada | Buggy off-road | オフロードバギー | 오프로드 버기
Muscle Coupe Utility | Muscle-Coupé-Utility | Coupé utilitaire muscle | Cupé utilitario muscle | Coupé utility muscle | Cupê utilitário muscle | マッスルクーペ・ユーティリティ | 머슬 쿠페 유틸리티
Speed Boat | Schnellboot | Bateau rapide | Lancha rápida | Motoscafo | Lancha veloz | スピードボート | 스피드보트
Kayak | Kajak | Kayak | Kayak | Kayak | Caiaque | カヤック | 카약
Motorcycle | Motorrad | Moto | Motocicleta | Motocicleta | Motocicleta | バイク | 오토바이
Aircraft | Flugzeug | Avion | Aeronave | Aereo | Aeronave | 航空機 | 항공기
Boat | Boot | Bateau | Barco | Barca | Barco | ボート | 보트
Industrial | Nutzfahrzeug | Utilitaire | Industrial | Industrial | Industrial | 産業車両 | 산업 차량
`);

export const WEAPON_CLASSES = parseTable(`
Assault rifles | Sturmgewehre | Fusils d’assaut | Rifles de asalto | Fucili d’assalto | Fuzis de assalto | アサルトライフル | 돌격소총
Submachine guns | Maschinenpistolen | Pistolets-mitrailleurs | Subfusiles | Pistole mitragliatrici | Submetralhadoras | サブマシンガン | 기관단총
Pistols and revolvers | Pistolen und Revolver | Pistolets et revolvers | Pistolas y revólveres | Pistole e revolver | Pistolas e revólveres | ピストル・リボルバー | 권총 및 리볼버
Shotguns | Schrotflinten | Fusils à pompe | Escopetas | Fucili a pompa | Escopetas | ショットガン | 산탄총
Tactical and sniper rifles | Taktische und Scharfschützengewehre | Fusils tactiques et de précision | Rifles tácticos y de francotirador | Fucili tattici e di precisione | Fuzis táticos e de precisão | タクティカル・スナイパーライフル | 전술·저격소총
Light machine guns | Leichte Maschinengewehre | Mitrailleuses légères | Ametralladoras ligeras | Mitragliatrici leggere | Metralhadoras leves | ライトマシンガン | 경기관총
Melee | Nahkampf | Corps à corps | Cuerpo a cuerpo | Corpo a corpo | Corpo a corpo | 近接 | 근접
Grenades and thrown weapons | Granaten und Wurfwaffen | Grenades et armes de lancer | Granadas y armas arrojadizas | Granate e armi da lancio | Granadas e armas arremessáveis | 手榴弾・投擲武器 | 수류탄·투척 무기
Grenade launchers | Granatwerfer | Lance-grenades | Lanzagranadas | Lanciagranate | Lançadores de granadas | グレネードランチャー | 유탄발사기
Rocket launcher | Raketenwerfer | Lance-roquettes | Lanzacohetes | Lanciarazzi | Lançador de foguetes | ロケットランチャー | 로켓발사기
`);
export const WEAPON_CATEGORIES = parseTable(`
Melee | Nahkampf | Corps à corps | Cuerpo a cuerpo | Corpo a corpo | Corpo a corpo | 近接 | 근접
Handgun | Pistole | Pistolet | Pistola | Pistola | Pistola | 拳銃 | 권총
SMG | Maschinenpistole | PM | Subfusil | SMG | Submetralhadora | サブマシンガン | 기관단총
Shotgun | Schrotflinte | Fusil à pompe | Escopeta | Fucile a pompa | Escopeta | ショットガン | 산탄총
Rifle | Sturmgewehr | Fusil d’assaut | Rifle de asalto | Fucile d’assalto | Fuzil | ライフル | 소총
Sniper | Scharfschützengewehr | Fusil de précision | Francotirador | Fucile di precisione | Rifle de precisão | スナイパー | 저격총
Heavy | Schwerwaffe | Arme lourde | Arma pesada | Arma pesante | Arma pesada | 重火器 | 중화기
Explosive | Sprengstoff | Explosif | Explosivo | Esplosivo | Explosivo | 爆発物 | 폭발물
Throwable | Wurfwaffe | Arme de lancer | Arrojadizable | Arma da lancio | Arremessável | 投擲武器 | 투척 무기
Special | Spezial | Spécial | Especial | Speciale | Especial | 特殊武器 | 특수 무기
`);

export const PROPERTY_TYPES = parseTable(`
garage | Garage | Garage | Garaje | Garage | Garagem | ガレージ | 차고
safehouse | Versteck | Planque | Casa segura | Rifugio | Casa segura | セーフハウス | 은신처
business | Geschäft | Commerce | Negocio | Attività | Negócio | 事業所 | 사업장
Strip Club | Stripclub | Club de striptease | Club de striptease | Club di spogliarello | Clube de striptease | ストリップクラブ | 스트립 클럽
Recording Studio | Tonstudio | Studio d’enregistrement | Estudio de grabación | Studio di registrazione | Estúdio de gravação | レコーディングスタジオ | 녹음 스튜디오
Boat Yard | Bootswerft | Chantier naval | Astillero | Cantiere nautico | Estaleiro | ボートヤード | 보트 야드
Safehouse | Versteck | Planque | Casa segura | Rifugio | Casa segura | セーフハウス | 은신처
Garage | Garage | Garage | Garaje | Garage | Garagem | ガレージ | 차고
`);

export const MOD_CATEGORIES = parseTable(`
graphics | Grafik | Graphismes | Gráficos | Grafica | Gráficos | グラフィック | 그래픽
script | Skript | Scripts | Scripts | Script | Scripts | スクリプト | 스크립트
vehicle | Fahrzeuge | Véhicules | Vehículos | Veicoli | Veículos | 車両 | 차량
audio | Audio | Audio | Audio | Audio | Áudio | 音声 | 오디오
map | Karte | Carte | Mapa | Mappa | Mapa | 地図 | 지도
ui | Oberfläche | Interface | Interfaz | Interfaccia | Interface | UI | UI
`);

export const MOD_NOTES = parseTable(`
mod_note_1 | Replaces shared graphics config; keep only one per installation. | Ersetzt gemeinsame Grafik-Konfiguration; nur eine pro Installation. | Remplace la configuration graphique partagée ; une seule par installation. | Reemplaza la configuración gráfica compartida; solo una por instalación. | Sostituisce la config grafica condivisa; una sola per installazione. | Substitui config gráfica compartilhada; apenas uma por instalação. | 共通グラフィック設定を置換します。1つだけ導入してください。 | 공용 그래픽 설정을 교체합니다. 하나만 설치하세요.
mod_note_2 | Script injection may disable online mode; back up your save first. | Skript-Injektion kann den Online-Modus sperren; vorher Spielstand sichern. | L’injection de script peut bloquer le mode en ligne ; sauvegardez d’abord. | La inyección de scripts puede bloquear el modo en línea; respalda tu partida. | L’iniezione di script può bloccare la modalità online; salva prima. | Injeção de script pode bloquear o modo online; faça backup do save. | スクリプト注入でオンライン制限が出る場合があります。事前にセーブをバックアップ。 | 스크립트 주입으로 온라인 모드가 제한될 수 있습니다. 세이브를 백업하세요.
mod_note_3 | Vehicle handling edits affect physics files used by several packs. | Fahrverhaltens-Änderungen betreffen Physikdateien mehrerer Packs. | Les réglages de conduite touchent des fichiers partagés par plusieurs packs. | Los ajustes de manejo afectan archivos físicos de varios paquetes. | Le modifiche di guida riguardano file fisici condivisi da più pack. | Ajustes de direção afetam arquivos físicos usados por vários pacotes. | ハンドリング変更は複数パックが参照する物理ファイルに影響します。 | 핸들링 수정은 여러 팩이 공유하는 물리 파일에 영향을 줍니다.
mod_note_4 | Audio replacement is usually story-only and safe for offline sessions. | Audio-Ersatz ist meist nur für die Story und offline sicher. | Le remplacement audio est généralement réservé au mode histoire. | El reemplazo de audio suele ser solo para historia y seguro sin conexión. | La sostituzione audio riguarda di solito la sola storia ed è sicura offline. | Substituição de áudio costuma ser só para história e segura offline. | 音声置換はストーリー専用が多く、オフラインでは安全です。 | 오디오 교체는 보통 스토리 전용이며 오프라인에서 안전합니다.
mod_note_5 | Map marker packs can overwrite custom coordinate overlays. | Kartenmarker-Packs können eigene Koordinaten-Overlays überschreiben. | Les packs de marqueurs peuvent écraser les calques de coordonnées. | Los packs de marcadores pueden sobrescribir capas de coordenadas. | I pack di marcatori possono sovrascrivere livelli di coordinate. | Packs de marcadores podem sobrescrever camadas de coordenadas. | 地図マーカーパックは座標オーバーレイを上書きする場合があります。 | 지도 마커 팩은 좌표 오버레이를 덮어쓸 수 있습니다.
mod_note_6 | UI scale tweaks are low risk but may reset after official patches. | UI-Skalierungs-Tweaks sind risikoarm, werden aber nach Patches zurückgesetzt. | Les réglages d’échelle d’interface sont à faible risque mais réinitialisables. | Los ajustes de interfaz tienen bajo riesgo pero se reinician tras parches. | I tweak di scala UI sono a basso rischio ma si azzerano dopo le patch. | Ajustes de escala da UI têm risco baixo, mas resetam após patches. | UI拡縮調整は低リスクですが、公式パッチで初期化されます。 | UI 배율 조정은 위험이 낮지만 공식 패치 후 초기화됩니다.
`);

export const ACTIVITY = parseTable(`
Dawn | Morgendämmerung | Aube | Amanecer | Alba | Amanhecer | 早朝 | 새벽
Day | Tag | Jour | Día | Giorno | Dia | 昼間 | 낮
Dusk | Abenddämmerung | Crépuscule | Atardecer | Tramonto | Entardecer | 夕暮れ | 황혼
Night | Nacht | Nuit | Noche | Notte | Noite | 夜間 | 밤
`);

export const RARITY = parseTable(`
Common | Häufig | Commun | Común | Comune | Comum | コモン | 흔함
Uncommon | Ungewöhnlich | Peu commun | Poco común | Non comune | Incomum | アンコモン | 드물지 않음
Rare | Selten | Rare | Raro | Rara | Raro | レア | 희귀
`);

export const SECRET_ITEMS = parseTable(`
secret_1 | Beachside Stunt Jump | Strand-Sprung | Saut acrobatique de la plage | Salto acrobático de la playa | Salto acrobatico in spiaggia | Salto acrobático na praia | ビーチのスタントジャンプ | 해변 스턴트 점프
secret_2 | Benefit Event | Wohltätigkeits-Event | Événement caritatif | Evento benéfico | Evento di beneficenza | Evento beneficente | チャリティーイベント | 자선 이벤트
secret_3 | Random Encounter | Zufallsbegegnung | Rencontre aléatoire | Encuentro aleatorio | Incontro casuale | Encontro aleatório | ランダム遭遇 | 랜덤 조우
secret_4 | UFO Sighting | UFO-Sichtung | Observation d’OVNI | Avistamiento OVNI | Avvistamento UFO | Avistamento de OVNI | UFO目撃 | UFO 목격
secret_5 | Ghost Car | Geisterauto | Voiture fantôme | Coche fantasma | Auto fantasma | Carro fantasma | 幽霊車 | 유령 차량
secret_6 | Hidden Rooftop Party | Versteckte Dachparty | Fête secrète sur le toit | Fiesta oculta en la azotea | Festa segreta sul tetto | Festa secreta no terraço | 屋上の隠しパーティー | 옥상 비밀 파티
secret_7 | Keys Smuggler Dock | Schmuggler-Dock der Keys | Quai des contrebandiers | Muelle de contrabandistas | Dock dei contrabbandieri | Cais de contrabandistas | キーズの密輸桟橋 | 키즈 밀수 부두
secret_8 | Alligator Attack | Alligator-Angriff | Attaque d’alligator | Ataque de caimán | Attacco di alligatore | Ataque de jacaré | ワニの襲撃 | 악어 습격
secret_9 | Midnight Street Race | Mitternachts-Straßenrennen | Course de rue de minuit | Carrera callejera de medianoche | Gara di strada di mezzanotte | Corrida noturna de rua | 真夜中のストリートレース | 자정 거리 경주
secret_10 | Secret Cinema Screening | Geheime Filmvorführung | Projection secrète | Proyección secreta | Proiezione segreta | Exibição secreta | 秘密の映画上映 | 비밀 영화 상영
secret_11 | Sunken Vault | Versunkener Tresor | Coffre englouti | Cámara sumergida | Cassaforte sommersa | Cofre submerso | 沈没した金庫 | 침몰한 금고
secret_12 | Flamingo Flock Ritual | Flamingo-Schwarm-Ritual | Rituel des flamants | Ritual de los flamencos | Rito dei fenicotteri | Ritual dos flamingos | フラミンゴの群れの儀式 | 플라밍고 무리 의식
`);

export const TROPHY_ITEMS = parseTable(`
trophy_1 | Story Complete | Geschichte abgeschlossen | Histoire terminée | Historia completada | Storia completata | História concluída | ストーリー完了 | 스토리 완료
trophy_2 | 100% Leonida | 100 % Leonida | Leonida à 100 % | Leonida al 100 % | Leonida al 100% | Leonida 100% | レオニダ100% | 레오니다 100%
trophy_3 | Master Heist Planner | Meister-Heistplaner | Maître du braquage | Maestro del golpe | Maestro del colpo | Mestre do assalto | 強盗マスター | 강탈 마스터
trophy_4 | Collector's Fortune | Sammlerglück | Fortune du collectionneur | Fortuna del coleccionista | Fortuna del collezionista | Fortuna do colecionador | コレクターの財産 | 수집가의 재산
trophy_5 | Vehicle Connoisseur | Fahrzeugkenner | Connaisseur de véhicules | Conocedor de vehículos | Conoscitore di veicoli | Conhecedor de veículos | 車両通 | 차량 감식가
trophy_6 | Armory Master | Waffenmeister | Maître de l’arsenal | Maestro del arsenal | Maestro dell’arsenale | Mestre do arsenal | 武器庫マスター | 무기고 마스터
trophy_7 | Property Mogul | Immobilienmogul | Magnat immobilier | Magnate inmobiliario | Magnate immobiliare | Magnata imobiliário | 不動産王 | 부동산 거물
trophy_8 | Fashion Icon | Stil-Ikone | Icône de la mode | Icono de la moda | Icona della moda | Ícone da moda | ファッションアイコン | 패션 아이콘
trophy_9 | Radio Enthusiast | Radio-Enthusiast | Passionné de radio | Entusiasta de la radio | Appassionato di radio | Entusiasta de rádio | ラジオ愛好家 | 라디오 매니아
trophy_10 | Wildlife Photographer | Wildtier-Fotograf | Photographe animalier | Fotógrafo de fauna | Fotografo naturalista | Fotógrafo de fauna | 野生動物カメラマン | 야생동물 사진가
trophy_11 | Clean Save Run | Sauberer Spielstand | Partie sans triche | Partida sin trucos | Partita senza cheat | Save sem códigos | ノーチートクリア | 노치트 클리어
trophy_12 | Flamingo Hunter | Flamingo-Jäger | Chasseur de flamants | Cazador de flamencos | Cacciatore di fenicotteri | Caçador de flamingos | フラミンゴハンター | 플라밍고 헌터
trophy_13 | Shipwreck Diver | Wracktaucher | Plongeur d’épaves | Buzo de naufragios | Subacqueo dei relitti | Mergulhador de naufrágios | 沈船ダイバー | 난파선 잠수부
trophy_14 | Street Legend | Straßenlegende | Légende des rues | Leyenda callejera | Leggenda della strada | Lenda das ruas | ストリートの伝説 | 거리의 전설
trophy_15 | Stranger Friend | Freund der Fremden | Ami des inconnus | Amigo de desconocidos | Amico degli sconosciuti | Amigo dos desconhecidos | ストレンジャーの友 | 낯선 사람의 친구
trophy_16 | Perfect Lap | Perfekte Runde | Tour parfait | Vuelta perfecta | Giro perfetto | Volta perfeita | パーフェクトラップ | 퍼펙트 랩
`);

export const TROPHY_TIERS = parseTable(`
platinum | Platinum | Platin | Platine | Platino | Platino | Platina | プラチナ | 플래티넘
gold | Gold | Gold | Or | Oro | Oro | Ouro | ゴールド | 골드
silver | Silver | Silber | Argent | Plata | Argento | Prata | シルバー | 실버
bronze | Bronze | Bronze | Bronze | Bronce | Bronce | Bronze | ブロンズ | 브론즈
`);

export const PC_LABELS = parseTable(`
bottleneck | Bottleneck | Engpass | Goulot | Cuello de botella | Collo di bottiglia | Gargalo | ボトルネック | 병목
move | Move | Bewegen | Se déplacer | Moverse | Muoversi | Mover | 移動 | 이동
sprint | Sprint | Sprinten | Sprinter | Correr | Correre | Correr | ダッシュ | 달리기
jump | Jump | Springen | Sauter | Saltar | Saltare | Pular | ジャンプ | 점프
enter | Enter / Interact | Eintreten / Interagieren | Entrer / Interagir | Entrar / Interactuar | Entrare / Interagire | Entrar / Interagir | 乗降・操作 | 탑승·상호작용
weapon_wheel | Weapon wheel | Waffenrad | Roue d’armes | Rueda de armas | Ruota armi | Roda de armas | 武器ホイール | 무기 휠
map | Map | Karte | Carte | Mapa | Mappa | Mapa | 地図 | 지도
pause | Pause | Pause | Pause | Pausa | Pausa | Pausa | 一時停止 | 일시정지
camera | Camera | Kamera | Caméra | Cámara | Camera | Câmera | カメラ | 카메라
reload | Reload | Nachladen | Recharger | Recargar | Ricaricare | Recarregar | リロード | 재장전
photo_mode | Photo mode | Fotomodus | Mode photo | Modo foto | Modalità foto | Modo foto | フォトモード | 사진 모드
`);

export const ROUTE_TYPES = parseTable(`
cash | Cash Runs | Geldfahrten | Courses d’argent | Corridas de dinero | Corse di denaro | Corridas de dinheiro | 金策周回 | 자금 루프
cards | Trading Card Sweep | Sammelkarten-Runde | Tour des cartes | Ruta de cartas | Giro delle carte | Rota de cartas | カード回収 | 카드 수집
flamingos | Golden Flamingo Loop | Flamingo-Schleife | Boucle des flamants | Ruta de flamencos | Loop dei fenicotteri | Loop de flamingos | フラミンゴ周回 | 플라밍고 루프
shipwrecks | Shipwreck Hunt | Schiffswrack-Suche | Chasse aux épaves | Caza de naufragios | Caccia ai relitti | Caça a naufrágios | 沈船探索 | 난파선 탐색
mixed | Mixed Loop | Gemischte Schleife | Boucle mixte | Ruta mixta | Loop misto | Loop misto | 複合ルート | 혼합 루프
`);

export const ATTACHMENTS = parseTable(`
suppressor | Suppressor | Schalldämpfer | Silencieux | Supresor | Soppressore | Supressor | サプレッサー | 소음기
extended_mag | Extended Mag | Erweitertes Magazin | Chargeur étendu | Cargador extendido | Caricatore esteso | Carregador estendido | 拡張マガジン | 확장 탄창
holo_sight | Holo Sight | Holo-Visier | Viseur holographique | Mira holográfica | Mirino olografico | Mira holográfica | ホロサイト | 홀로 사이트
heavy_barrel | Heavy Barrel | Schwerer Lauf | Canon lourd | Cañón pesado | Canna pesante | Cano pesado | ヘビーバレル | 무거운 총열
ap_ammo | Armor-Piercing Ammo | Panzerbrechende Munition | Munitions perforantes | Munición perforante | Munizioni perforanti | Munição perfurante | 徹甲弾 | 관통 탄약
`);

export const UNLOCK_LABELS = parseTable(`
free | Free from start | Von Anfang an frei | Gratuit dès le début | Gratis desde el inicio | Gratuito dall’inizio | Grátis desde o início | 最初から利用可 | 처음부터 무료
purchase | Store purchase | Ladenkauf | Achat en boutique | Compra en tienda | Acquisto in negozio | Compra em loja | ショップで購入 | 상점 구매
mission | Mission reward | Missionsbelohnung | Récompense de mission | Recompensa de misión | Ricompensa missione | Recompensa de missão | ミッション報酬 | 미션 보상
collectible | Collectible reward | Sammelobjekt-Belohnung | Récompense de collection | Recompensa de coleccionable | Ricompensa collezionabile | Recompensa de colecionável | コレクション報酬 | 수집품 보상
premium | Premium edition | Premium-Edition | Édition Premium | Edición Premium | Edizione Premium | Edição Premium | プレミアム版 | 프리미엄판
secret | Hidden unlock | Versteckte Freischaltung | Déblocage secret | Desbloqueo oculto | Sblocco nascosto | Desbloqueio oculto | 隠し解放 | 숨겨진 해금
`);

export const FAQ = parseTable(`
vq1 | How fast is {name} in GTA 6? | Wie schnell ist {name} in GTA 6? | Quelle est la vitesse maximale de {name} dans GTA 6 ? | ¿Qué velocidad máxima tiene {name} en GTA 6? | Qual è la velocità massima di {name} in GTA 6? | Qual é a velocidade máxima de {name} no GTA 6? | GTA 6で{name}の最高速度は？ | GTA 6에서 {name}의 최고 속도는?
va1 | Our estimated top speed is {speed} km/h with a {lap}s benchmark lap; values are pending official Rockstar confirmation. | Unsere geschätzte Höchstgeschwindigkeit beträgt {speed} km/h bei {lap} s Rundenzeit; offizielle Bestätigung steht aus. | Notre vitesse estimée est de {speed} km/h avec un tour de {lap} s, en attente de confirmation officielle. | Nuestra velocidad estimada es de {speed} km/h con vuelta de {lap} s, pendiente de confirmación oficial. | La velocità stimata è {speed} km/h con giro da {lap} s, in attesa di conferma ufficiale. | A velocidade estimada é {speed} km/h com volta de {lap} s, aguardando confirmação oficial. | 推定最高速度は{speed} km/h、ラップタイム{lap}秒です。公式確認待ちです。 | 추정 최고 속도는 {speed} km/h, 랩 타임 {lap}초이며 공식 확인 대기 중입니다.
vq2 | How long does it take to earn {name}? | Wie lange dauert es, {name} zu verdienen? | Combien de temps faut-il pour gagner {name} ? | ¿Cuánto tiempo se tarda en ganar {name}? | Quanto tempo serve per guadagnare {name}? | Quanto tempo leva para ganhar {name}? | {name}の購入資金を稼ぐのにかかる時間は？ | {name} 구매 자금을 모으는 데 얼마나 걸리나요?
va2 | At {rate} $/hour, roughly {hours} hours of gameplay are needed before taxes and running costs. | Bei {rate} $/Stunde benötigst du etwa {hours} Spielstunden vor Abgaben und Betriebskosten. | À {rate} $/h, comptez environ {hours} heures de jeu avant frais et impôts. | A {rate} $/hora, se necesitan unas {hours} horas de juego antes de gastos e impuestos. | A {rate} $/ora servono circa {hours} ore di gioco prima di spese e tasse. | A {rate} $/hora, são necessárias cerca de {hours} horas antes de custos e impostos. | {rate} $/時の場合、諸費用を除き約{hours}時間かかります。 | 시간당 {rate} $ 기준으로 세금·비용 전 약 {hours}시간이 필요합니다.
vq3 | Is {name} listed in the official confirmed vehicle database? | Ist {name} in der Datenbank offiziell bestätigter Fahrzeuge gelistet? | {name} figure-t-il dans la base des véhicules confirmés officiellement ? | ¿Está {name} en la base de vehículos confirmados oficialmente? | {name} è incluso nel database dei veicoli confermati ufficialmente? | {name} está no banco de veículos confirmados oficialmente? | {name}は公式確認済み車両データベースに掲載されていますか？ | {name}은(는) 공식 확인 차량 데이터베이스에 포함되나요?
va3 | Yes. You can compare its top speed, lap time and price against all same-class entries in the filterable table. | Ja. Du kannst Höchstgeschwindigkeit, Rundenzeit und Preis in der filterbaren Tabelle mit derselben Klasse vergleichen. | Oui. Comparez sa vitesse, son tour et son prix avec la même classe dans le tableau filtrable. | Sí. Compara velocidad, vuelta y precio con su misma clase en la tabla filtrable. | Sì. Confronta velocità, giro e prezzo con la stessa classe nella tabella filtrabile. | Sim. Compare velocidade, volta e preço com a mesma classe na tabela filtrável. | はい。絞り込み表で同クラスの速度・ラップ・価格を比較できます。 | 네. 필터 표에서 동급 차량의 속도·랩타임·가격을 비교할 수 있습니다.
cq1 | Does using {name} affect trophies or achievements? | Beeinflusst {name} Trophäen oder Erfolge? | {name} affecte-t-il les trophées ou succès ? | ¿Afecta {name} a los trofeos o logros? | {name} influisce su trofei o obiettivi? | {name} afeta troféus ou conquistas? | {name}はトロフィー・実績に影響しますか？ | {name} 사용이 트로피·업적에 영향을 주나요?
ca1 | Check the trophy-risk badge above. Codes marked with a risk can disable trophy tracking for the current save. | Prüfe das Trophäen-Risiko-Abzeichen oben. Markierte Codes können die Trophäenwertung für den aktuellen Spielstand sperren. | Vérifiez le badge de risque ci-dessus : certains codes désactivent les trophées sur la sauvegarde en cours. | Revisa la insignia de riesgo: algunos códigos bloquean los trofeos de la partida actual. | Controlla il badge di rischio: alcuni codici bloccano i trofei del salvataggio corrente. | Confira o selo de risco acima: alguns códigos bloqueiam troféus do save atual. | 上部のリスク表示を確認してください。該当コードは現在のセーブのトロフィーを無効化する場合があります。 | 상단 위험 배지를 확인하세요. 해당 코드는 현재 세이브의 트로피를 비활성화할 수 있습니다.
cq2 | How do I enter {name} on PS5, Xbox and PC? | Wie gebe ich {name} auf PS5, Xbox und PC ein? | Comment saisir {name} sur PS5, Xbox et PC ? | ¿Cómo introduzco {name} en PS5, Xbox y PC? | Come inserisco {name} su PS5, Xbox e PC? | Como digito {name} no PS5, Xbox e PC? | PS5・Xbox・PCで{name}の入力方法は？ | PS5, Xbox, PC에서 {name}을 입력하려면?
ca2 | Use the platform switcher on this page to display the exact button sequence for your controller or keyboard. | Nutze den Plattform-Umschalter auf dieser Seite für die genaue Tastenfolge deines Controllers oder deiner Tastatur. | Utilisez le sélecteur de plateforme pour afficher la séquence exacte de votre manette ou clavier. | Usa el selector de plataforma para ver la secuencia exacta de tu mando o teclado. | Usa il selettore piattaforma per vedere la sequenza esatta di controller o tastiera. | Use o seletor de plataforma para ver a sequência exata do controle ou teclado. | ページ内の機種切替で、コントローラーまたはキーボードの正確な入力順を確認できます。 | 이 페이지의 플랫폼 전환기로 컨트롤러·키보드 정확한 입력 순서를 확인하세요.
cq3 | What is required to unlock {name}? | Was benötige ich, um {name} freizuschalten? | Que faut-il pour débloquer {name} ? | ¿Qué se necesita para desbloquear {name}? | Cosa serve per sbloccare {name}? | O que é preciso para desbloquear {name}? | {name}の解放条件は何ですか？ | {name} 해금 조건은 무엇인가요?
ca3 | {unlock}. Track the prerequisite in the cheat pad checklist before entering the code. | {unlock}. Hake die Voraussetzung im Cheat-Pad ab, bevor du den Code eingibst. | {unlock}. Cochez le prérequis dans le pavé avant de saisir le code. | {unlock}. Marca el requisito en el panel antes de introducir el código. | {unlock}. Spunta il prerequisito nel pannello prima di inserire il codice. | {unlock}. Marque o pré-requisito no painel antes de digitar o código. | {unlock}。入力前にチートパッドの前提条件をチェックしてください。 | {unlock}. 코드 입력 전에 치트 패드 체크리스트에서 선행 조건을 확인하세요.
pq1 | How many hours until {name} pays for itself? | Nach wie vielen Stunden amortisiert sich {name}? | En combien de heures {name} est-il rentabilisé ? | ¿En cuántas horas se amortiza {name}? | Dopo quante ore {name} si ammortizza? | Em quantas horas {name} se paga? | {name}の回収期間は何時間ですか？ | {name}의 회수 기간은 몇 시간인가요?
pa1 | At {income} $/hour against a {price} $ purchase price, the modeled break-even is {hours} hours. | Bei {income} $/Stunde und {price} $ Kaufpreis liegt die modellierte Amortisation bei {hours} Stunden. | À {income} $/h pour un prix de {price} $, le seuil estimé est de {hours} heures. | A {income} $/hora y {price} $ de precio, el equilibrio estimado es {hours} horas. | A {income} $/ora e {price} $ di prezzo, il pareggio stimato è {hours} ore. | A {income} $/hora e preço de {price} $, o payback estimado é {hours} horas. | {income} $/時・購入額{price} $の場合、回収目安は約{hours}時間です。 | 시간당 {income} $, 구매가 {price} $ 기준 추정 회수 기간은 {hours}시간입니다.
pq2 | Does {name} generate passive income while offline? | Erzeugt {name} auch offline passives Einkommen? | {name} génère-t-il des revenus passifs hors ligne ? | ¿Genera {name} ingresos pasivos sin conexión? | {name} genera reddito passivo anche offline? | {name} gera renda passiva mesmo offline? | {name}はオフラインでも不労所得が入りますか？ | {name}은 오프라인에도 수동 소득이 발생하나요?
pa2 | Business income is modeled for active play sessions; offline accrual depends on final Rockstar mechanics. | Geschäftseinkommen wird für aktive Sitzungen modelliert; Offline-Ertrag hängt von den finalen Rockstar-Mechaniken ab. | Le revenu est modélisé pour les sessions actives ; l’accrual hors ligne dépend des mécaniques finales. | El ingreso se modela para sesiones activas; la acumulación sin conexión depende de las mecánicas finales. | Il reddito è modellato per sessioni attive; la maturazione offline dipende dalle meccaniche finali. | A renda é modelada para sessões ativas; o acúmulo offline depende das mecânicas finais. | 収入はアクティブプレイ時の推定値です。オフライン加算は公式仕様次第です。 | 수입은 활성 플레이 기준 추정치이며 오프라인 적립은 공식 메커니즘에 따라 달라집니다.
pq3 | Can I compare {name} with other properties? | Kann ich {name} mit anderen Immobilien vergleichen? | Puis-je comparer {name} à d’autres biens ? | ¿Puedo comparar {name} con otras propiedades? | Posso confrontare {name} con altri immobili? | Posso comparar {name} com outros imóveis? | {name}を他の不動産と比較できますか？ | {name}을 다른 부동산과 비교할 수 있나요?
pa3 | Yes, use the full properties and business ROI table for price, capacity, hourly income and break-even sorting. | Ja, nutze die vollständige Immobilien-Tabelle zum Sortieren nach Preis, Kapazität, Stundenertrag und Amortisation. | Oui, utilisez le tableau complet pour trier par prix, capacité, revenu horaire et rentabilité. | Sí, usa la tabla completa para ordenar por precio, capacidad, ingreso por hora y retorno. | Sì, usa la tabella completa per ordinare prezzo, capienza, reddito orario e ammortamento. | Sim, use a tabela completa para ordenar preço, capacidade, renda/hora e payback. | はい。不動産一覧表で価格・収容数・時給・回収期間を並べ替え比較できます。 | 네. 전체 부동산 표에서 가격·수용·시간당 수입·회수 기간을 정렬 비교할 수 있습니다.
`);

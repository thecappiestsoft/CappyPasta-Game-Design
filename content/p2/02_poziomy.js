// P2 · 2: Level design – teoria i wykonanie planszy; whiteboxing w silniku; przeciwnicy i AI z perspektywy game designu
CH({
  id: 'poziomy2', icon: { neutral: '🧱', archeolog: '🏺', astronauta: '🛰️', cukiernik: '🧁' },
  name: { neutral: T('Plansze, bloki i przeciwnicy', 'Maps, blocks and enemies'), archeolog: T('Labirynt grobowca', 'The tomb labyrinth'), astronauta: T('Moduły i obcy', 'Modules and aliens'), cukiernik: T('Forma, ciasto i łasuchy', 'The mould, the dough and the sweet-tooths') },
  topic: T('Level design w praktyce: dokument poziomu, wykres rytmu, typy układów (liniowy, hub, otwarty, arena), linie wzroku, osłony, wertykalność, bramki; whiteboxing: blockout, siatka modułowa, poligon metryk, narzędzia w Unity, Unreal i Godocie, kodowanie kolorami; przeciwnicy i AI: role wrogów, maszyna stanów, drzewo zachowań, percepcja, telegrafowanie, uczciwość, bossowie z fazami', 'Level design in practice: the level document, beat chart, layout types (linear, hub, open, arena), sightlines, cover, verticality, gates; whiteboxing: blockout, modular grid, metrics gym, tools in Unity, Unreal and Godot, colour coding; enemies and AI: enemy roles, state machines, behaviour trees, perception, telegraphing, fairness, multi-phase bosses'),
  ek: ['2.4', '2.3', '4.2'],
  lessons: [
    LES('level2', T('Projektowanie poziomów – teoria i wykonanie planszy', 'Level design – theory and building a map'), {
      theory: T(`
${KAPI('Na poziomie 1 poznaliśmy dobre praktyki. Teraz czas zaprojektować <b>prawdziwą planszę</b>: od pomysłu i wykresu rytmu, przez mapę na kratkowanym papierze, po test w szarych pudełkach.')}
<h2>Dokument poziomu (one-page level design)</h2>
${TABLE(['Element', 'Co opisać'], [
  ['cel poziomu', 'czego gracz ma się nauczyć lub co przeżyć (np. „poznaje hak i pierwszy raz korzysta z niego w walce”)'],
  ['mechaniki', 'które są nowe, które powtarzane, które łączone'],
  ['przebieg (beat chart)', 'kolejne „takty”: odkrywanie → zagadka → walka → odpoczynek → finał'],
  ['mapa', 'rzut z góry na kratce, z legendą i skalą (metryki postaci)'],
  ['nagrody i sekrety', 'gdzie i za co'],
  ['ryzyka', 'gdzie gracz może się zgubić lub utknąć'],
])}
<h2>Wykres napięcia</h2>
<p>Dobre poziomy mają <b>rytm</b>: napięcie rośnie, potem spada (bezpieczny moment, nagroda), znów rośnie – a największe jest na końcu. Narysuj krzywą napięcia nad mapą: każdy fragment poziomu to punkt na wykresie.</p>
<h2>Typy układów</h2>
${CARDS([
  ['➡️', 'Liniowy', 'Jedna ścieżka – pełna kontrola nad tempem i opowieścią (wiele platformówek).'],
  ['🕸️', 'Hub i odnogi', 'Centralny punkt i kilka ścieżek do wyboru – swoboda w ramach struktury.'],
  ['🌄', 'Otwarty', 'Swobodne zwiedzanie, prowadzenie punktami orientacyjnymi.'],
  ['🏟️', 'Arena', 'Zamknięta przestrzeń walki – osłony, wysokości, przejścia.'],
  ['🧩', 'Labirynt / metroidvania', 'Obszary otwierane nowymi umiejętnościami, skróty, powroty.'],
  ['🔄', 'Pętla przestrzenna', 'Ścieżka wraca do początku inną drogą (skrót) – zapobiega nudnemu cofaniu się.'],
])}
<h2>Narzędzia przestrzeni</h2>
<ul>
<li><b>Linie wzroku</b> – zapowiadaj cel z daleka, ukrywaj zagrożenie za rogiem (napięcie).</li>
<li><b>Osłony i flanki</b> – w walce gracz musi mieć gdzie się schować i którędy obejść wroga.</li>
<li><b>Wertykalność</b> – różne wysokości dają przewagę i ciekawe decyzje.</li>
<li><b>Wąskie gardła</b> – miejsca, gdzie wszyscy muszą przejść; dobre na zasadzkę lub zagadkę.</li>
<li><b>Bramki</b> – klucz → drzwi; umiejętność → nowy obszar; przełącznik → most.</li>
</ul>
${DEMO('grid')}
${TIP('Rysuj na papierze w kratkę: 1 kratka = 1 kafelek (lub 1 m). Zanim zaczniesz budować w silniku, przejdź poziom palcem po kartce – tak jak gracz.')}
${KEY('Plansza zaczyna się od <b>celu i rytmu</b>, nie od rysunku. Dokument poziomu, wykres napięcia i mapa na kratce w skali metryk postaci to fundament, który potem sprawdzisz w whiteboksie.')}
${SRC(`${T3G}, rozdz. 7.1 (level designer) i 8.1 (etapy prototypu); ${GB1}, rozdz. 18 (progresja) i 19 (flow).`)}`,
      `${KAPI('In level 1 we learnt good practices. Now it is time to design <b>a real map</b>: from the idea and the beat chart, through a map on grid paper, to a grey-box test.')}
<h2>The level document (one-page level design)</h2>
${TABLE(['Element', 'What to describe'], [
  ['level goal', 'what the player learns or experiences (e.g. “learns the hook and first uses it in combat”)'],
  ['mechanics', 'which are new, which repeated, which combined'],
  ['flow (beat chart)', 'successive “beats”: explore → puzzle → fight → rest → finale'],
  ['map', 'a top-down plan on a grid, with a legend and scale (character metrics)'],
  ['rewards and secrets', 'where and for what'],
  ['risks', 'where the player may get lost or stuck'],
])}
<h2>The tension graph</h2>
<p>Good levels have <b>rhythm</b>: tension rises, then falls (a safe moment, a reward), rises again – and peaks at the end. Draw a tension curve above the map: every part of the level is a point on the graph.</p>
<h2>Layout types</h2>
${CARDS([
  ['➡️', 'Linear', 'One path – full control over pace and story (many platformers).'],
  ['🕸️', 'Hub and spokes', 'A central point and several paths to choose – freedom within structure.'],
  ['🌄', 'Open', 'Free exploration, guided by landmarks.'],
  ['🏟️', 'Arena', 'A closed combat space – cover, heights, passages.'],
  ['🧩', 'Maze / metroidvania', 'Areas opened by new abilities, shortcuts, returns.'],
  ['🔄', 'Spatial loop', 'The path returns to the start another way (a shortcut) – prevents dull backtracking.'],
])}
<h2>Spatial tools</h2>
<ul>
<li><b>Sightlines</b> – reveal the goal from afar, hide danger around a corner (tension).</li>
<li><b>Cover and flanks</b> – in combat the player needs a place to hide and a way around the enemy.</li>
<li><b>Verticality</b> – different heights give advantages and interesting decisions.</li>
<li><b>Choke points</b> – where everyone must pass; good for an ambush or a puzzle.</li>
<li><b>Gates</b> – key → door; ability → new area; switch → bridge.</li>
</ul>
${DEMO('grid')}
${TIP('Draw on grid paper: 1 square = 1 tile (or 1 m). Before building in the engine, walk the level with your finger – like the player.')}
${KEY('A map starts from <b>a goal and a rhythm</b>, not a drawing. The level document, tension graph and a grid map at character-metric scale are the foundation you then test in a whitebox.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 7.1 and 8.1; Gamebook. Theoria – Textbook 1, ch. 18 and 19.')}`),
      tasks: [
        QZ(1, T('Od czego najlepiej zacząć projekt poziomu?', 'Where is it best to start a level design?'), [T('od celu poziomu i jego rytmu', 'from the level’s goal and rhythm'), T('od wyboru tekstur', 'from choosing textures'), T('od muzyki w menu', 'from menu music'), T('od nazwy poziomu', 'from the level’s name')], T('Cel → rytm → mapa → whitebox.', 'Goal → rhythm → map → whitebox.')),
        MATCH(1, T('Połącz typ układu poziomu z opisem.', 'Match the layout type with its description.'), [[T('liniowy', 'linear'), T('jedna ścieżka, pełna kontrola tempa', 'one path, full pace control')], [T('hub i odnogi', 'hub and spokes'), T('centrum i kilka ścieżek do wyboru', 'a centre and several paths')], [T('arena', 'arena'), T('zamknięta przestrzeń walki', 'a closed combat space')], [T('pętla przestrzenna', 'spatial loop'), T('powrót do początku skrótem', 'returning to the start via a shortcut')]], T('Układ wpływa na swobodę i tempo.', 'Layout shapes freedom and pace.')),
        ORD(1, T('Ułóż „takty” poziomu, który ma dobry rytm napięcia.', 'Order the beats of a level with a good tension rhythm.'), [T('spokojne odkrywanie', 'calm exploration'), T('pierwsza łatwa walka', 'a first easy fight'), T('bezpieczna polana z nagrodą', 'a safe glade with a reward'), T('trudniejsza zagadka pod presją', 'a harder puzzle under pressure'), T('finałowa walka', 'the final fight')], T('Napięcie rośnie, opada i osiąga szczyt na końcu.', 'Tension rises, dips and peaks at the end.')),
        CAT(2, T('Jakie narzędzie przestrzeni opisano?', 'Which spatial tool is described?'), [T('linia wzroku', 'sightline'), T('wertykalność', 'verticality'), T('bramka', 'gate')], [[T('zamek widoczny z daleka na wzgórzu', 'a castle visible far away on a hill'), 0], [T('skarb widoczny zza krat', 'treasure visible behind bars'), 0], [T('snajper na wieży ma przewagę', 'a sniper on a tower has the edge'), 1], [T('platformy na trzech poziomach areny', 'platforms on three arena levels'), 1], [T('drzwi otwiera dopiero czerwony klucz', 'only the red key opens the door'), 2], [T('przepaść pokonasz dopiero po zdobyciu haka', 'you cross the chasm only after getting the hook'), 2]], T('Każde narzędzie wpływa na decyzje gracza.', 'Each tool affects player decisions.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Mapa poziomu powinna być rysowana w skali metryk postaci.', 'A level map should be drawn at character-metric scale.'), true], [T('Najlepszy rytm to stałe, maksymalne napięcie.', 'The best rhythm is constant maximum tension.'), false], [T('Arena powinna dawać osłony i drogi obejścia.', 'An arena should offer cover and flanking routes.'), true], [T('Dokument poziomu jest potrzebny dopiero po premierze.', 'A level document is needed only after launch.'), false]], T('Rytm napięcia i plan przed budową.', 'A tension rhythm and a plan before building.')),
        MS(2, T('Co powinno znaleźć się w dokumencie poziomu?', 'What belongs in a level document?'), [T('cel poziomu', 'the level goal'), T('mechaniki: nowe, powtarzane, łączone', 'mechanics: new, repeated, combined'), T('mapa z legendą i skalą', 'a map with a legend and scale'), T('miejsca nagród i sekretów', 'reward and secret locations')], [T('lista płac zespołu', 'the team credits')], T('Dokument ma pomóc zbudować i przetestować poziom.', 'The document helps build and test the level.')),
        NUM(2, T('Na mapie 1 kratka = 2 metry. Korytarz ma 14 kratek. Ile metrów ma w grze?', 'On the map 1 square = 2 metres. A corridor is 14 squares. How many metres is it in game?'), 28, T('14 × 2 = 28 m.', '14 × 2 = 28 m.'), { unit: 'm' }),
        NUM(3, T('Postać biegnie 6 m/s. Projektant chce, żeby przejście przez arenę bez zatrzymywania trwało ok. 5 sekund. Ile metrów powinna mieć arena?', 'The character runs 6 m/s. The designer wants crossing the arena non-stop to take about 5 seconds. How many metres long should it be?'), 30, T('6 m/s × 5 s = 30 m.', '6 m/s × 5 s = 30 m.'), { unit: 'm' }),
        ERR(3, T('Beat chart poziomu ma jeden błąd w rytmie. Kliknij go.', 'A level beat chart has one rhythm mistake. Click it.'), [T('1. Wejście do lasu – spokojne odkrywanie, nauka haka', '1. Entering the forest – calm exploration, learning the hook'), T('2. Pierwszy przeciwnik – łatwa walka z użyciem haka', '2. First enemy – an easy fight using the hook'), T('3. Bezpieczna polana, skrzynia z nagrodą', '3. A safe glade, a reward chest'), T('4. Boss, a zaraz po nim pierwsza nauka skakania', '4. The boss, and right after it the first jump lesson'), T('5. Wyjście z lasu – widok na kolejną krainę', '5. Leaving the forest – a view of the next land')], 3, T('Nauka podstawowej mechaniki po bossie łamie rytm i zasadę „ucz – sprawdź”.', 'Teaching a basic mechanic after the boss breaks the rhythm and “teach – test”.'), { fix: T('Skok uczony na początku; boss jako finał wykorzystujący hak i skok.', 'Teach jumping early; the boss as a finale using the hook and jump.') }),
        PROJ(3, T('Zaprojektuj <b>planszę</b>: dokument poziomu + opis mapy (narysuj ją na papierze w kratkę lub w demo Whitebox).', 'Design a <b>map</b>: a level document + a map description (draw it on grid paper or in the Whitebox demo).'), [[T('Cel poziomu i mechaniki', 'Level goal and mechanics'), 15, ''], [T('Beat chart: 5–7 taktów z poziomem napięcia', 'Beat chart: 5–7 beats with tension levels'), 25, ''], [T('Opis mapy: układ, skala, bramki, sekret, punkty orientacyjne', 'Map description: layout, scale, gates, a secret, landmarks'), 30, '']], [T('Napięcie rośnie i opada, a szczyt jest na końcu.', 'Tension rises and falls with a peak at the end.'), T('Mapa ma skalę zgodną z metrykami.', 'The map’s scale matches the metrics.'), T('Sprawdziłem/am, czy poziom da się przejść.', 'I checked the level is beatable.')]),
      ],
    }),
    LES('whitebox', T('Whiteboxing poziomu w silniku gier', 'Whiteboxing a level in a game engine'), {
      theory: T(`
${KAPI('Whitebox (greybox, blockout) to poziom z szarych brył. Zasada żelazna: <b>zakaz kolorowania</b>, dopóki gra nie bawi! Przesunięcie szarego pudełka trwa sekundę – przebudowa pięknego zamku tygodnie.')}
<h2>Po co whiteboxing?</h2>
<ul>
<li>Sprawdzasz <b>skalę i metryki</b>: czy skoki są wykonalne, korytarze nie za ciasne, odległości nie za długie.</li>
<li>Testujesz <b>przepływ</b>: czy gracz wie, gdzie iść, czy się nie nudzi.</li>
<li>Oceniasz <b>walkę i osłony</b>, linie wzroku, kamerę.</li>
<li>Zespół grafików dostaje <b>sprawdzony układ</b> do „ubrania”.</li>
</ul>
<h2>Proces krok po kroku</h2>
${STEPS([
  ['📏', 'Poligon metryk (metrics gym)', 'Testowa scena: przepaście o rosnącej szerokości, schody, półki, drzwi – ustalasz liczby postaci.'],
  ['🧊', 'Siatka modułowa', 'Budujesz z klocków o stałych wymiarach (np. 1 m, 2 m, 4 m) – łatwo potem podmienić je na grafikę.'],
  ['🗺️', 'Blockout poziomu', 'Przenosisz mapę z papieru do silnika prostymi bryłami.'],
  ['🎨', 'Kodowanie kolorami', 'Tylko funkcjonalnie: np. żółty – można się wspinać, czerwony – zagrożenie, niebieski – woda, zielony – start/meta.'],
  ['🎮', 'Test i iteracja', 'Grasz Ty, potem inni. Notujesz, poprawiasz, testujesz znowu.'],
  ['🌳', 'Przekazanie do grafików', 'Dopiero zaakceptowany whitebox dostaje oprawę (set dressing, światło, efekty).'],
])}
<h2>Narzędzia w silnikach</h2>
${TABLE(['Silnik', 'Narzędzia do blockoutu'], [
  ['Unity', 'proste bryły (Cube, Plane), <b>ProBuilder</b> do modelowania w edytorze, Tilemap w 2D'],
  ['Unreal Engine', 'pędzle geometrii (BSP), <b>Modeling Tools</b>, gotowe szablony poziomów'],
  ['Godot', 'węzły <b>CSG</b> (łączenie i odejmowanie brył), TileMap w 2D, GridMap w 3D'],
  ['dowolny', 'gotowe paczki prototypowe (np. kafelki z siatką i wymiarami)'],
])}
${DEMO('jump')}
${WARN('Pokusa „tylko jednego drzewka” – dodanie grafiki zbyt wcześnie sprawia, że żal zmieniać układ, a testerzy oceniają wygląd zamiast rozgrywki.')}
${KEY('Whitebox to <b>grywalny szkic poziomu</b> z prostych brył w skali metryk. Testuj i poprawiaj układ, zanim pojawi się grafika – to najtańszy moment na zmiany.')}
${SRC(`${T3G}, rozdz. 4.3 „Białe prototypowanie, czyli potęga szarych pudełek” i 8.1 (etap 2: whiteboxing); dokumentacja Unity (ProBuilder), Unreal Engine (Modeling Tools) i Godot (CSG).`)}`,
      `${KAPI('A whitebox (greybox, blockout) is a level made of grey blocks. The iron rule: <b>no colouring</b> until the game is fun! Moving a grey box takes a second – rebuilding a beautiful castle takes weeks.')}
<h2>Why whitebox?</h2>
<ul>
<li>You check <b>scale and metrics</b>: are jumps possible, corridors not too tight, distances not too long?</li>
<li>You test <b>flow</b>: does the player know where to go, are they bored?</li>
<li>You judge <b>combat and cover</b>, sightlines, the camera.</li>
<li>Artists get <b>a proven layout</b> to dress.</li>
</ul>
<h2>The process step by step</h2>
${STEPS([
  ['📏', 'Metrics gym', 'A test scene: gaps of growing width, stairs, ledges, doors – you set the character numbers.'],
  ['🧊', 'Modular grid', 'Build from blocks of fixed sizes (e.g. 1 m, 2 m, 4 m) – easy to swap for art later.'],
  ['🗺️', 'Level blockout', 'Move the paper map into the engine with simple shapes.'],
  ['🎨', 'Colour coding', 'Functional only: e.g. yellow – climbable, red – danger, blue – water, green – start/goal.'],
  ['🎮', 'Test and iterate', 'You play, then others. Note, fix, test again.'],
  ['🌳', 'Hand over to artists', 'Only an approved whitebox gets art (set dressing, lighting, effects).'],
])}
<h2>Engine tools</h2>
${TABLE(['Engine', 'Blockout tools'], [
  ['Unity', 'primitives (Cube, Plane), <b>ProBuilder</b> for in-editor modelling, Tilemap in 2D'],
  ['Unreal Engine', 'geometry brushes (BSP), <b>Modeling Tools</b>, level templates'],
  ['Godot', '<b>CSG</b> nodes (combining and subtracting shapes), TileMap in 2D, GridMap in 3D'],
  ['any', 'prototype packs (e.g. tiles with grids and dimensions)'],
])}
${DEMO('jump')}
${WARN('The “just one little tree” temptation – adding art too early makes you reluctant to change the layout, and testers judge looks instead of gameplay.')}
${KEY('A whitebox is <b>a playable level sketch</b> of simple shapes at metric scale. Test and fix the layout before art arrives – the cheapest moment for changes.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 4.3 and 8.1; Unity (ProBuilder), Unreal Engine (Modeling Tools) and Godot (CSG) documentation.')}`),
      tasks: [
        QZ(1, T('Co oznacza zasada „zakaz kolorowania” na etapie whiteboksu?', 'What does the “no colouring” rule mean at the whitebox stage?'), [T('poziom buduje się z szarych brył, bez docelowej grafiki', 'the level is built from grey blocks, without final art'), T('gra musi być czarno-biała do premiery', 'the game must be black and white until launch'), T('nie wolno używać żadnych kolorów, nawet funkcjonalnych', 'no colours at all, not even functional ones'), T('grafików zwalnia się z zespołu', 'artists are dismissed')], T('Kolory funkcjonalne są dozwolone, grafika docelowa – nie.', 'Functional colours are fine, final art is not.')),
        QZ(1, T('Czym jest <b>poligon metryk</b>?', 'What is a <b>metrics gym</b>?'), [T('testową sceną do ustalania wymiarów ruchu postaci', 'a test scene to set character movement sizes'), T('siłownią dla programistów', 'a gym for programmers'), T('trybem multiplayer', 'a multiplayer mode'), T('menu ustawień', 'a settings menu')], T('Przepaście, schody, półki o różnych wymiarach.', 'Gaps, stairs and ledges of various sizes.')),
        MATCH(1, T('Połącz silnik z narzędziem do blockoutu.', 'Match the engine with a blockout tool.'), [['Unity', 'ProBuilder'], ['Godot', T('węzły CSG', 'CSG nodes')], ['Unreal Engine', 'Modeling Tools / BSP']], T('Każdy silnik ma swoje narzędzia.', 'Each engine has its tools.')),
        ORD(2, T('Ułóż etapy whiteboxingu.', 'Order the whiteboxing stages.'), [T('poligon metryk', 'metrics gym'), T('blockout poziomu z mapy', 'level blockout from the map'), T('kodowanie kolorami funkcji', 'functional colour coding'), T('testy i poprawki', 'tests and fixes'), T('przekazanie do grafików', 'handover to artists')], T('Najpierw liczby, potem układ, testy, na końcu grafika.', 'Numbers, layout, tests, then art.')),
        CAT(2, T('Co sprawdzisz w whiteboksie, a co dopiero po dodaniu grafiki?', 'What can a whitebox test, and what only after art?'), [T('whitebox', 'whitebox'), T('po grafice', 'after art')], [[T('czy skok przez przepaść jest wykonalny', 'whether a gap jump is possible'), 0], [T('czy gracz wie, gdzie iść', 'whether the player knows where to go'), 0], [T('czy osłony na arenie działają', 'whether arena cover works'), 0], [T('czy oświetlenie buduje grozę', 'whether lighting builds dread'), 1], [T('czy tekstury lasu są spójne ze stylem', 'whether forest textures match the style'), 1]], T('Whitebox – rozgrywka; grafika – nastrój i styl.', 'Whitebox – gameplay; art – mood and style.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Siatka modułowa ułatwia późniejszą podmianę brył na grafikę.', 'A modular grid makes swapping blocks for art easier.'), true], [T('Testerzy lepiej oceniają rozgrywkę, gdy widzą piękną, ale niedokończoną grafikę.', 'Testers judge gameplay better with pretty but unfinished art.'), false], [T('Kolor żółty może oznaczać w whiteboksie miejsce do wspinaczki.', 'Yellow can mark a climbable spot in a whitebox.'), true], [T('Whitebox robi się po premierze.', 'A whitebox is made after launch.'), false]], T('Grafika rozprasza testy rozgrywki.', 'Art distracts gameplay tests.')),
        NUM(2, T('Moduł ściany ma 4 m. Sala ma mieć 28 m długości. Ile modułów potrzeba na jedną ścianę?', 'A wall module is 4 m. A hall should be 28 m long. How many modules per wall?'), 7, T('28 ÷ 4 = 7.', '28 ÷ 4 = 7.')),
        MS(3, T('Tester w whiteboksie trzy razy spada w tę samą przepaść. Co sprawdzić?', 'A tester falls into the same gap three times in a whitebox. What to check?'), [T('czy szerokość przepaści pasuje do metryk skoku', 'whether the gap width fits jump metrics'), T('czy krawędź jest dobrze widoczna (kolor, kontrast)', 'whether the edge is clearly visible (colour, contrast)'), T('czy kamera pokazuje miejsce lądowania', 'whether the camera shows the landing spot')], [T('czy tekstura trawy jest ładna', 'whether the grass texture is pretty'), T('czy muzyka jest głośna', 'whether the music is loud')], T('Metryki, czytelność i kamera.', 'Metrics, readability and camera.')),
        ERR(3, T('Plan pracy nad poziomem ma jeden błąd. Kliknij go.', 'A level work plan has one mistake. Click it.'), [T('Dzień 1: poligon metryk – ustalamy skok i bieg', 'Day 1: metrics gym – set jump and run'), T('Dzień 2: blockout z mapy papierowej', 'Day 2: blockout from the paper map'), T('Dzień 3: pełne tekstury, oświetlenie i roślinność', 'Day 3: full textures, lighting and foliage'), T('Dzień 4: pierwszy test z graczami', 'Day 4: first player test'), T('Dzień 5: poprawki układu po testach', 'Day 5: layout fixes after tests')], 2, T('Grafika przed testem układu – zmiany po testach będą bolesne i drogie.', 'Art before the layout test – changes after tests will be painful and costly.'), { fix: T('Dzień 3: kodowanie kolorami funkcji; grafika dopiero po akceptacji układu.', 'Day 3: functional colour coding; art only after layout approval.') }),
        PROJ(3, T('Zaplanuj <b>poligon metryk</b> dla swojej postaci i opisz whitebox jednego poziomu.', 'Plan a <b>metrics gym</b> for your character and describe one level’s whitebox.'), [[T('Elementy poligonu (np. przepaście 2, 3, 4, 5 kafelków; schody; półki)', 'Gym elements (e.g. gaps of 2, 3, 4, 5 tiles; stairs; ledges)'), 20, ''], [T('Kodowanie kolorami – legenda', 'Colour coding – the legend'), 12, ''], [T('Co sprawdzisz w pierwszym teście whiteboksu?', 'What will you check in the first whitebox test?'), 15, '']], [T('Poligon ma elementy na granicy możliwości postaci.', 'The gym has elements at the edge of the character’s ability.'), T('Kolory mają tylko znaczenie funkcjonalne.', 'Colours are only functional.')]),
      ],
    }),
    LES('ai', T('Projektowanie przeciwników i zachowań AI z perspektywy game designu', 'Designing enemies and AI behaviour from a game design perspective'), {
      theory: T(`
${KAPI('Dobra sztuczna inteligencja w grze nie musi być „mądra” – ma być <b>ciekawa, czytelna i uczciwa</b>. Przeciwnik, który zawsze trafia, nie jest dobry – jest frustrujący. Pobaw się z wrogiem w demo!')}
<h2>Role przeciwników</h2>
${TABLE(['Rola', 'Zadanie w rozgrywce', 'Przykład'], [
  ['mięso armatnie', 'łatwe cele, poczucie mocy', 'mały szkielet'],
  ['tank', 'wytrzymały, wymusza zmianę taktyki', 'opancerzony golem'],
  ['dystansowy', 'karze stanie w miejscu', 'łucznik na murze'],
  ['wsparcie', 'leczy lub wzmacnia innych – cel priorytetowy', 'szaman'],
  ['elitarny', 'mini-test umiejętności', 'rycerz z tarczą'],
  ['boss', 'egzamin z wszystkiego, czego gracz się nauczył', 'smok z trzema fazami'],
])}
<p>Mieszanka ról tworzy <b>ciekawe sytuacje</b>: tank z przodu, łucznik z tyłu, szaman w środku – gracz musi zdecydować, kogo pokonać najpierw.</p>
<h2>Jak AI „myśli”?</h2>
${CARDS([
  ['🔀', 'Maszyna stanów (FSM)', 'Stany i przejścia: patrol → (widzi gracza) → pościg → (blisko) → atak → (zgubił) → szukanie → powrót.'],
  ['🌳', 'Drzewo zachowań', 'Hierarchia decyzji: „czy mam mało życia? → uciekaj; czy widzę gracza? → atakuj; inaczej → patroluj”.'],
  ['👁️', 'Percepcja', 'Stożek widzenia, słuch, pamięć ostatniej pozycji gracza.'],
  ['🗺️', 'Nawigacja', 'Siatka nawigacyjna (navmesh) i wyszukiwanie ścieżki (np. algorytm A*).'],
])}
${DEMO('fsm')}
<h2>Zasady projektanta</h2>
<ul>
<li><b>Telegrafuj</b> – każdy groźny atak zapowiedz (zamach, błysk, dźwięk).</li>
<li><b>Czytelne stany</b> – gracz widzi, czy wróg go zauważył (wykrzyknik, zmiana muzyki).</li>
<li><b>Uczciwość</b> – w wielu grach walki tylko kilku wrogów atakuje naraz, reszta „czeka w kolejce”.</li>
<li><b>Udawana inteligencja</b> – okrzyki („Flankuj go!”) sprawiają, że AI wydaje się sprytniejsza, niż jest.</li>
<li><b>Możliwość wygranej</b> – AI może „trochę przegrywać”: pudłować pierwszym strzałem, czekać chwilę przed atakiem.</li>
<li><b>Bossowie w fazach</b> – nowa faza = nowy wzorzec ataków, z przerwą na nauczenie się go.</li>
</ul>
${KEY('Projektując AI, myśl o <b>doświadczeniu gracza</b>: role wrogów tworzą sytuacje, maszyny stanów dają czytelne zachowania, a telegrafowanie i uczciwe zasady sprawiają, że porażka uczy, a nie frustruje.')}
${SRC(`${T3G}, rozdz. 7.3 (AI programmer); ${GB1}, rozdz. 8 (gry jako systemy: obiekty, stany, relacje) i 19 (flow).`)}`,
      `${KAPI('Good game AI does not have to be “smart” – it has to be <b>interesting, readable and fair</b>. An enemy that never misses is not good – it is frustrating. Play with the enemy in the demo!')}
<h2>Enemy roles</h2>
${TABLE(['Role', 'Job in gameplay', 'Example'], [
  ['fodder', 'easy targets, a sense of power', 'a small skeleton'],
  ['tank', 'tough, forces a change of tactics', 'an armoured golem'],
  ['ranged', 'punishes standing still', 'an archer on a wall'],
  ['support', 'heals or buffs others – a priority target', 'a shaman'],
  ['elite', 'a mini skill test', 'a shield knight'],
  ['boss', 'an exam on everything learnt', 'a three-phase dragon'],
])}
<p>Mixing roles creates <b>interesting situations</b>: a tank in front, an archer behind, a shaman in the middle – the player must decide whom to beat first.</p>
<h2>How does AI “think”?</h2>
${CARDS([
  ['🔀', 'State machine (FSM)', 'States and transitions: patrol → (sees player) → chase → (close) → attack → (lost) → search → return.'],
  ['🌳', 'Behaviour tree', 'A decision hierarchy: “low health? → flee; see the player? → attack; otherwise → patrol”.'],
  ['👁️', 'Perception', 'A vision cone, hearing, memory of the player’s last position.'],
  ['🗺️', 'Navigation', 'A navigation mesh (navmesh) and pathfinding (e.g. the A* algorithm).'],
])}
${DEMO('fsm')}
<h2>Designer rules</h2>
<ul>
<li><b>Telegraph</b> – announce every dangerous attack (wind-up, flash, sound).</li>
<li><b>Readable states</b> – the player sees whether an enemy noticed them (an exclamation mark, a music change).</li>
<li><b>Fairness</b> – in many combat games only a few enemies attack at once, the rest “wait their turn”.</li>
<li><b>Fake intelligence</b> – barks (“Flank him!”) make AI seem smarter than it is.</li>
<li><b>Room to win</b> – AI may “lose a little”: miss the first shot, pause before attacking.</li>
<li><b>Multi-phase bosses</b> – a new phase = a new attack pattern, with a pause to learn it.</li>
</ul>
${KEY('When designing AI, think of the <b>player’s experience</b>: enemy roles create situations, state machines give readable behaviour, and telegraphing and fair rules make defeat teach rather than frustrate.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 7.3; Gamebook. Theoria – Textbook 1, ch. 8 and 19.')}`),
      tasks: [
        QZ(1, T('Jaką rolę pełni przeciwnik, który leczy innych wrogów?', 'Which role does an enemy that heals others play?'), [T('wsparcie – cel priorytetowy', 'support – a priority target'), T('mięso armatnie', 'fodder'), T('tank', 'tank'), T('boss', 'boss')], T('Trzeba go pokonać jako pierwszego.', 'It must be beaten first.')),
        ORD(1, T('Ułóż stany prostej maszyny stanów przeciwnika.', 'Order the states of a simple enemy state machine.'), [T('patrol', 'patrol'), T('pościg (widzi gracza)', 'chase (sees the player)'), T('atak (gracz blisko)', 'attack (player close)'), T('szukanie (zgubił gracza)', 'search (lost the player)'), T('powrót na trasę', 'return to route')], T('Typowa pętla zachowania strażnika.', 'A typical guard behaviour loop.')),
        MATCH(1, T('Połącz pojęcie z opisem.', 'Match the term with its description.'), [['FSM', T('stany i przejścia między nimi', 'states and transitions')], [T('drzewo zachowań', 'behaviour tree'), T('hierarchia decyzji „jeśli… to…”', 'a hierarchy of “if… then…” decisions')], ['navmesh', T('obszar, po którym AI może chodzić', 'the area the AI can walk on')], [T('stożek widzenia', 'vision cone'), T('pole, w którym wróg zauważa gracza', 'the area where an enemy spots the player')]], T('Podstawowy słownik AI w grach.', 'Basic game AI vocabulary.')),
        CAT(2, T('Jaka rola przeciwnika?', 'Which enemy role?'), [T('mięso armatnie', 'fodder'), 'tank', T('dystansowy', 'ranged')], [[T('słaby goblin, ginie od jednego ciosu', 'a weak goblin dying in one hit'), 0], [T('rój małych nietoperzy', 'a swarm of little bats'), 0], [T('golem z ogromną ilością życia', 'a golem with huge health'), 1], [T('rycerz z wielką tarczą', 'a knight with a huge shield'), 1], [T('łucznik na wieży', 'an archer on a tower'), 2], [T('mag rzucający kule ognia z daleka', 'a mage throwing fireballs from afar'), 2]], T('Role tworzą różne wyzwania.', 'Roles create different challenges.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Przeciwnik, który zawsze trafia, jest najlepszym projektem.', 'An enemy that always hits is the best design.'), false], [T('Okrzyki wrogów mogą sprawić, że AI wydaje się sprytniejsza.', 'Enemy barks can make AI seem smarter.'), true], [T('Telegrafowanie ataków czyni walkę uczciwszą.', 'Telegraphing attacks makes combat fairer.'), true], [T('Bossowie powinni zmieniać wzorce ataków bez żadnej zapowiedzi i przerwy.', 'Bosses should change patterns without warning or pause.'), false]], T('AI ma dawać szansę i być czytelna.', 'AI should give a chance and be readable.')),
        MS(2, T('Jak pokazać graczowi, że strażnik go zauważył?', 'How to show the player a guard has spotted them?'), [T('wykrzyknik nad głową strażnika', 'an exclamation mark above the guard'), T('zmiana muzyki na bardziej napiętą', 'music becoming tenser'), T('okrzyk „Kto tam?!”', 'a shout “Who’s there?!”')], [T('nic – gracz ma się domyślić', 'nothing – the player must guess'), T('cichy log w konsoli deweloperskiej', 'a silent developer console log')], T('Czytelny stan = uczciwa gra.', 'A readable state = a fair game.')),
        NUM(2, T('Na arenie jest 12 wrogów, ale zasada mówi, że atakować może naraz tylko 25% z nich. Ilu wrogów atakuje jednocześnie?', 'An arena has 12 enemies, but the rule says only 25% may attack at once. How many attack simultaneously?'), 3, T('12 × 0,25 = 3.', '12 × 0.25 = 3.')),
        ERR(3, T('Opis bossa ma jeden pomysł nieuczciwy wobec gracza. Kliknij go.', 'A boss description has one unfair idea. Click it.'), [T('Faza 1: powolne ciosy młotem z wyraźnym zamachem', 'Phase 1: slow hammer blows with a clear wind-up'), T('Przejście: boss ryczy, chwila przerwy, zmienia się muzyka', 'Transition: the boss roars, a short pause, music changes'), T('Faza 2: dochodzi fala uderzeniowa – czerwony okrąg na ziemi sekundę wcześniej', 'Phase 2: a shockwave – a red circle on the ground a second before'), T('Faza 3: atak zabijający jednym ciosem, bez animacji i bez ostrzeżenia', 'Phase 3: a one-hit kill with no animation and no warning'), T('Po pokonaniu: punkt zapisu i nagroda', 'After defeat: a checkpoint and a reward')], 3, T('Natychmiastowa śmierć bez zapowiedzi nie daje szansy na reakcję ani naukę.', 'Instant death without warning gives no chance to react or learn.'), { fix: T('Faza 3: potężny atak z długim telegrafem (świecący młot, 1,5 s) i miejscem do uniku.', 'Phase 3: a mighty attack with a long telegraph (glowing hammer, 1.5 s) and room to dodge.') }),
        QZ(3, T('Gracze mówią, że wrogowie „wiedzą wszystko” i atakują zza ścian. Co poprawić?', 'Players say enemies “know everything” and attack through walls. What to fix?'), [T('percepcję: stożek widzenia, przeszkody blokujące wzrok, pamięć ostatniej pozycji', 'perception: vision cones, line-of-sight blocking, last-known position'), T('zwiększyć obrażenia wrogów', 'increase enemy damage'), T('usunąć osłony z poziomu', 'remove cover from the level'), T('dodać więcej wrogów', 'add more enemies')], T('Wróg musi „widzieć” jak w świecie gry.', 'The enemy must “see” as in the game world.')),
        PROJ(3, T('Zaprojektuj <b>przeciwnika</b> (z maszyną stanów) i <b>grupę</b>, w której występuje.', 'Design an <b>enemy</b> (with a state machine) and the <b>group</b> it appears in.'), [[T('Rola, statystyki i wygląd (czytelność!)', 'Role, stats and looks (readability!)'), 15, ''], [T('Maszyna stanów: stany i warunki przejść', 'State machine: states and transition conditions'), 25, ''], [T('Jak telegrafuje ataki i jak gracz może go pokonać?', 'How does it telegraph attacks and how can it be beaten?'), 15, ''], [T('Grupa wrogów: jakie role i jaka decyzja dla gracza?', 'Enemy group: which roles and what decision for the player?'), 12, '']], [T('Każdy groźny atak jest zapowiedziany.', 'Every dangerous attack is telegraphed.'), T('Gracz widzi, w jakim stanie jest wróg.', 'The player sees the enemy’s state.'), T('Grupa wymusza decyzję taktyczną.', 'The group forces a tactical decision.')]),
      ],
    }),
  ],
});

// P1 · 1: Wprowadzenie do gamedevu – definicje i historia, ścieżki kariery, game jamy
CH({
  id: 'start', icon: { neutral: '🎮', archeolog: '🏺', astronauta: '🛰️', cukiernik: '🧁' },
  name: { neutral: T('Witaj w gamedevie', 'Welcome to game dev'), archeolog: T('Pierwsze znaleziska', 'First finds'), astronauta: T('Start rakiety', 'Lift-off'), cukiernik: T('Pierwsza babeczka', 'The first cupcake') },
  topic: T('Czym jest gra i zabawa (Huizinga, Caillois, Juul), krótka historia gier od senetu do smartfonów, polska branża gier; zawody w gamedevie i ścieżki kariery; game jamy – rodzaje, przebieg, zasady', 'What games and play are (Huizinga, Caillois, Juul), a short history from senet to smartphones, the Polish game industry; game dev jobs and careers; game jams – types, flow, rules'),
  ek: ['1.1', '1.2', '4.3'],
  lessons: [
    LES('def', T('Wprowadzenie do gamedevu: definicje i historia', 'Intro to game dev: definitions and history'), {
      theory: T(`
${KAPI('Cześć! Zanim zaprojektujemy pierwszą grę, musimy odpowiedzieć na pytanie, które brzmi banalnie: <b>czym właściwie jest gra?</b> Okazuje się, że badacze kłócą się o to od prawie stu lat!')}
<h2>Gra czy zabawa?</h2>
<p>W języku polskim (tak jak w angielskim: <i>game</i> i <i>play</i>) mamy dwa słowa. <b>Zabawa</b> jest swobodna – zasady można zmieniać w trakcie, nie ma wyniku (np. berek, budowanie zamku z piasku). <b>Gra</b> ma strukturę: <b>cel, zasady i wynik</b> (szachy, piłka nożna, Mario). Wiele języków ma jedno słowo na oba zjawiska (niem. <i>Spiel</i>, fr. <i>jeu</i>), co bardzo utrudnia tłumaczenie tekstów o grach.</p>
<h2>Najważniejsze definicje</h2>
${CARDS([
  ['📜', 'Johan Huizinga (1938)', '„Homo ludens” – człowiek bawiący się. Zabawa jest dobrowolna, toczy się w wydzielonym czasie i miejscu, według przyjętych reguł, jest celem sama w sobie i daje poczucie „odmienności” od zwykłego życia.'],
  ['🎭', 'Roger Caillois (1958)', 'Dodał cechy: nieproduktywność, fikcyjność i niepewny wynik. Opisał spektrum od <b>paidii</b> (swobodna zabawa) do <b>ludus</b> (gra o ścisłych zasadach).'],
  ['🧩', 'Salen i Zimmerman (2003)', 'Gra to <b>system</b>, w którym gracze angażują się w <b>sztuczny konflikt</b> określony przez zasady, prowadzący do <b>mierzalnego wyniku</b>.'],
  ['🧮', 'Jesper Juul (2005)', 'Sześć cech gry: zasady, zmienny i policzalny wynik, wartość wyniku, wysiłek gracza, przywiązanie gracza do wyniku, negocjowalne konsekwencje.'],
  ['🎲', 'Greg Costikyan (1994)', 'Gra to forma sztuki, w której gracze podejmują decyzje, by zarządzać zasobami i dążyć do celu.'],
  ['💡', 'Autorzy Gamebooka', 'Gry to złożone systemy interakcji, w których gracz tworzy własne znaczenia przez wybory, decyzje i działania w ramach celów i zasad.'],
])}
${TIP('Model Juula jest wygodny dla projektanta: jeśli usuniesz z gry jedną cechę, dostajesz przypadek graniczny. Bez zasad – zabawa. Bez wartości wyniku – symulacja (spróbuj „wygrać” w The Sims!).')}
<h2>Krótka historia gier</h2>
${STEPS([
  ['🏺', 'Starożytność', 'Senet w Egipcie (ok. 3000 lat p.n.e.), Królewska Gra z Ur, go w Chinach, czaturanga w Indiach – przodek szachów. Ludzie grają od zawsze.'],
  ['🧪', '1958–1962', '„Tennis for Two” na oscyloskopie i „Spacewar!” na komputerze PDP-1 – pierwsze gry na ekranie, tworzone w laboratoriach.'],
  ['🕹️', '1972–1983', '„Pong” i salony automatów, konsola Atari 2600. W 1983 r. krach rynku gier w USA – zalew słabych gier.'],
  ['🍄', '1985–1995', 'Nintendo (NES, „Super Mario Bros.”) odbudowuje rynek, rozwijają się komputery domowe; w Polsce królują ZX Spectrum, Atari i Commodore.'],
  ['🧊', '1995–2007', 'Grafika 3D, płyty CD, PlayStation, gry sieciowe. W Polsce powstaje CD Projekt (1994), a w 2007 r. „Wiedźmin”.'],
  ['📱', '2008–dziś', 'Smartfony i sklepy z aplikacjami, cyfrowa dystrybucja (Steam), boom gier niezależnych, e-sport, VR, gry jako usługa.'],
])}
<h2>Polska potęga gier</h2>
<p>Według raportu przywołanego w kompendium Turnieju Trójgamicznego, w 2025 r. w Polsce działało ok. <b>820 studiów</b>, zatrudniających blisko <b>15 tys. osób</b>, a <b>97%</b> polskich gier trafia za granicę. Na giełdzie jest ponad 90 firm z branży. Znane tytuły: „Wiedźmin”, „Cyberpunk 2077”, „This War of Mine” (pierwsza gra na liście lektur szkolnych), „Frostpunk”, „Dying Light”, „Manor Lords”.</p>
${KEY('Od tego, jak zdefiniujesz grę, zależą Twoje założenia projektowe. Gra potrzebuje celu, zasad i wyniku, ale przede wszystkim – <b>gracza, który podejmuje decyzje</b>.')}
${SRC(`${GB1}, rozdz. 1 „Czym są gry?”; ${T3G}, wstęp i rozdz. 1.`)}`,
      `${KAPI('Hi! Before we design our first game we must answer a question that sounds trivial: <b>what exactly is a game?</b> Researchers have argued about it for almost a hundred years!')}
<h2>Game or play?</h2>
<p>English has two words. <b>Play</b> is free – rules can change on the fly and there is no result (tag, building a sandcastle). A <b>game</b> has structure: <b>a goal, rules and an outcome</b> (chess, football, Mario). Many languages have one word for both (German <i>Spiel</i>, French <i>jeu</i>).</p>
<h2>Key definitions</h2>
${CARDS([
  ['📜', 'Johan Huizinga (1938)', '“Homo Ludens” – the playing human. Play is voluntary, set apart in time and space, follows accepted rules, is an end in itself and feels different from ordinary life.'],
  ['🎭', 'Roger Caillois (1958)', 'Added: unproductive, make-believe, uncertain outcome. Described a spectrum from <b>paidia</b> (free play) to <b>ludus</b> (strict rules).'],
  ['🧩', 'Salen & Zimmerman (2003)', 'A game is a <b>system</b> in which players engage in an <b>artificial conflict</b>, defined by rules, that results in a <b>quantifiable outcome</b>.'],
  ['🧮', 'Jesper Juul (2005)', 'Six features: rules, variable and quantifiable outcome, valued outcome, player effort, player attached to the outcome, negotiable consequences.'],
  ['🎲', 'Greg Costikyan (1994)', 'A game is an art form in which players make decisions to manage resources in pursuit of a goal.'],
  ['💡', 'Gamebook authors', 'Games are complex systems of interaction in which players create their own meanings through choices, decisions and actions within goals and rules.'],
])}
${TIP('Juul’s model is handy: remove one feature and you get a borderline case. No rules – play. No valued outcome – a simulation (try to “win” The Sims!).')}
<h2>A short history of games</h2>
${STEPS([
  ['🏺', 'Antiquity', 'Senet in Egypt (c. 3000 BC), the Royal Game of Ur, Go in China, chaturanga in India – the ancestor of chess.'],
  ['🧪', '1958–1962', '“Tennis for Two” on an oscilloscope and “Spacewar!” on a PDP-1 – the first screen games, made in labs.'],
  ['🕹️', '1972–1983', '“Pong”, arcades, the Atari 2600. In 1983 the US video game crash – a flood of poor games.'],
  ['🍄', '1985–1995', 'Nintendo (NES, “Super Mario Bros.”) rebuilds the market; home computers grow – in Poland ZX Spectrum, Atari and Commodore.'],
  ['🧊', '1995–2007', '3D graphics, CDs, PlayStation, online games. CD Projekt is founded in Poland (1994); “The Witcher” comes out in 2007.'],
  ['📱', '2008–today', 'Smartphones and app stores, digital distribution (Steam), the indie boom, esports, VR, games as a service.'],
])}
<h2>The Polish game industry</h2>
<p>According to the report cited in the Turniej Trojgamiczny compendium, in 2025 Poland had about <b>820 studios</b> employing nearly <b>15,000 people</b>, and <b>97%</b> of Polish games are sold abroad. Over 90 game companies are listed on the stock exchange. Famous titles: “The Witcher”, “Cyberpunk 2077”, “This War of Mine” (the first game on the Polish school reading list), “Frostpunk”, “Dying Light”, “Manor Lords”.</p>
${KEY('How you define a game shapes your design assumptions. A game needs a goal, rules and an outcome – but above all <b>a player who makes decisions</b>.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 1; Turniej Trojgamiczny 2025/26 compendium, intro and ch. 1.')}`),
      tasks: [
        QZ(1, T('Co odróżnia <b>grę</b> od <b>zabawy</b>?', 'What makes a <b>game</b> different from <b>play</b>?'), [T('gra ma cel, zasady i wynik', 'a game has a goal, rules and an outcome'), T('gra zawsze jest na komputerze', 'a game is always on a computer'), T('zabawa zawsze ma zwycięzcę', 'play always has a winner'), T('w grze nie ma wysiłku', 'a game requires no effort')], T('Zabawa jest swobodna, a gra ma strukturę: cel, zasady, wynik.', 'Play is free; a game has structure: goal, rules, outcome.')),
        QZ(1, T('Kto napisał książkę „Homo ludens” (człowiek bawiący się)?', 'Who wrote “Homo Ludens” (the playing human)?'), ['Johan Huizinga', 'Roger Caillois', 'Jesper Juul', 'Shigeru Miyamoto'], T('Huizinga, holenderski historyk, 1938 r.', 'Huizinga, a Dutch historian, 1938.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('„Pong” to jedna z pierwszych komercyjnych gier wideo.', '“Pong” is one of the first commercial video games.'), true], [T('Ludzie zaczęli grać dopiero w XX wieku.', 'People started playing games only in the 20th century.'), false], [T('„This War of Mine” trafiła na listę lektur szkolnych w Polsce.', '“This War of Mine” is on the Polish school reading list.'), true], [T('Większość polskich gier jest sprzedawana tylko w Polsce.', 'Most Polish games are sold only in Poland.'), false]], T('Gry planszowe mają tysiące lat (senet), a 97% polskich gier trafia na eksport.', 'Board games are thousands of years old (senet), and 97% of Polish games are exported.')),
        ORD(2, T('Ułóż wydarzenia z historii gier od najstarszego.', 'Order these events from the oldest.'), [T('senet w starożytnym Egipcie', 'senet in ancient Egypt'), T('„Spacewar!” na komputerze PDP-1', '“Spacewar!” on a PDP-1'), T('„Pong” w salonach gier', '“Pong” in arcades'), T('premiera „Wiedźmina” (CD Projekt)', '“The Witcher” release (CD Projekt)'), T('boom gier na smartfony', 'the smartphone games boom')], T('Ok. 3000 p.n.e. → 1962 → 1972 → 2007 → po 2008.', 'c. 3000 BC → 1962 → 1972 → 2007 → after 2008.')),
        MATCH(2, T('Połącz badacza z jego pomysłem.', 'Match the researcher with the idea.'), [['Roger Caillois', T('spektrum od paidii do ludus', 'the paidia–ludus spectrum')], ['Jesper Juul', T('sześć cech gry', 'six features of a game')], [T('Salen i Zimmerman', 'Salen & Zimmerman'), T('sztuczny konflikt i mierzalny wynik', 'artificial conflict and a quantifiable outcome')], ['Johan Huizinga', T('człowiek bawiący się (homo ludens)', 'the playing human (homo ludens)')]], T('To cztery najczęściej cytowane podejścia do definicji gry.', 'These are the four most cited approaches.')),
        CAT(2, T('Gdzie na spektrum Cailloisa leżą te aktywności?', 'Where on Caillois’ spectrum do these activities lie?'), [T('bliżej paidii (swoboda)', 'closer to paidia (freedom)'), T('bliżej ludus (ścisłe zasady)', 'closer to ludus (strict rules)')], [[T('berek', 'tag'), 0], [T('budowanie zamku z piasku', 'building a sandcastle'), 0], [T('zabawa w dom', 'playing house'), 0], [T('szachy', 'chess'), 1], [T('mecz piłki nożnej', 'a football match'), 1], [T('warcaby', 'draughts'), 1]], T('Im więcej stałych zasad i jasny wynik, tym bliżej ludus.', 'The more fixed rules and a clear outcome, the closer to ludus.')),
        MS(2, T('Które cechy gry wymienia Jesper Juul? Zaznacz wszystkie.', 'Which features does Jesper Juul list? Select all.'), [T('zasady (system formalny)', 'rules (a formal system)'), T('zmienny i policzalny wynik', 'a variable, quantifiable outcome'), T('wysiłek gracza', 'player effort')], [T('grafika 3D', '3D graphics'), T('obowiązkowa fabuła', 'a mandatory story')], T('Grafika i fabuła nie są warunkiem bycia grą – szachy nie mają ani jednego, ani drugiego.', 'Graphics and story are not required – chess has neither.')),
        FILL(3, T('Uzupełnij definicję Salen i Zimmermana.', 'Complete the Salen & Zimmerman definition.'), T('Gra to __{system}__, w którym gracze angażują się w sztuczny __{konflikt}__ określony przez __{zasady|||reguły}__, prowadzący do mierzalnego __{wyniku|||rezultatu}__.', 'A game is a __{system}__ in which players engage in an artificial __{conflict}__, defined by __{rules}__, that results in a quantifiable __{outcome|||result}__.'), T('System, konflikt, zasady, wynik – cztery słowa kluczowe.', 'System, conflict, rules, outcome – four key words.')),
        QZ(3, T('W „The Sims” nie da się „wygrać”. Według modelu Juula to przypadek graniczny, bo brakuje…', 'You cannot “win” The Sims. In Juul’s model it is borderline because it lacks…'), [T('wartości przypisanej wynikowi', 'a value assigned to the outcome'), T('zasad', 'rules'), T('wysiłku gracza', 'player effort'), T('grafiki', 'graphics')], T('Bez waloryzacji wyniku mamy symulację.', 'Without a valued outcome it is a simulation.')),
        PROJ(3, T('Napisz <b>własną definicję gry</b> i sprawdź ją na przykładach.', 'Write <b>your own definition of a game</b> and test it on examples.'), [[T('Twoja definicja gry (jedno–dwa zdania)', 'Your definition (one or two sentences)'), 12, T('Gra to…', 'A game is…')], [T('Przykład, który pasuje do definicji, i dlaczego', 'An example that fits, and why'), 15, T('np. Tetris, bo…', 'e.g. Tetris, because…')], [T('Przypadek graniczny, który sprawia kłopot, i dlaczego', 'A borderline case that causes trouble, and why'), 15, T('np. Minecraft w trybie kreatywnym…', 'e.g. Minecraft creative mode…')]], [T('Moja definicja mówi coś o zasadach albo celu.', 'My definition mentions rules or a goal.'), T('Sprawdziłem/am ją na co najmniej dwóch grach.', 'I tested it on at least two games.'), T('Porównałem/am ją z jedną definicją z lekcji.', 'I compared it with one definition from the lesson.')]),
      ],
    }),
    LES('kariera', T('Ścieżki kariery w branży gier', 'Careers in the game industry'), {
      theory: T(`
${KAPI('Myślisz, że gry robią tylko programiści? Nic bardziej mylnego! Gamedev to <b>sport zespołowy</b> – spotykają się w nim matematyka, plastyka, literatura, muzyka i zarządzanie.')}
<h2>Działy w studiu gier</h2>
${CARDS([
  ['📐', 'Design (projektowanie)', '<b>Game designer</b> – wymyśla zasady i systemy. <b>Level designer</b> – „cyfrowy urbanista”, układa plansze. <b>Balance / system designer</b> – liczy statystyki, żeby gra była uczciwa.'],
  ['🎨', 'Grafika (art)', '<b>Concept artist</b> – pierwsze szkice świata. <b>Environment artist</b> – otoczenie. <b>Character artist</b> – postacie. <b>Technical artist</b> – most między sztuką a kodem (shadery, optymalizacja).'],
  ['💻', 'Programowanie', '<b>Gameplay programmer</b> – sterowanie, walka, interakcje. <b>AI programmer</b> – „mózgi” przeciwników. <b>UI programmer</b> – menu, HUD. Do tego programiści silnika, sieci, narzędzi.'],
  ['📖', 'Narracja', '<b>Narrative designer</b> – decyduje, jak gracz pozna historię (list w szufladzie? podsłuchana rozmowa?). <b>Scenarzysta</b> – pisze dialogi i opisy.'],
  ['🎵', 'Dźwięk i ruch', '<b>Kompozytor</b> – muzyka reagująca na grę. <b>Sound designer</b> – efekty dźwiękowe. <b>Animator</b> – ruch postaci, często z motion capture.'],
  ['🧭', 'Zarządzanie i jakość', '<b>Producent</b> – dyrygent zespołu: plan, budżet, komunikacja. <b>QA / tester</b> – detektyw, który celowo próbuje „zepsuć” grę i rzetelnie raportuje błędy.'],
])}
<h2>Wokół gier</h2>
<p>Branża to też <b>lokalizacja</b> (tłumacze dostosowujący żarty i kulturę), <b>marketing i community management</b>, <b>prawo i biznes</b>, aktorzy <b>motion capture</b> i dubbingu, orkiestry nagrywające muzykę, studia filmowe tworzące zwiastuny.</p>
<h2>Jak zacząć?</h2>
${STEPS([
  ['🔎', 'Poznaj siebie', 'Lubisz matematykę i logikę? Programowanie lub balans. Ciągle rysujesz? Grafika. Piszesz opowiadania lub prowadzisz sesje RPG? Narracja. Spostrzegawczy i dokładny? QA.'],
  ['🛠️', 'Rób małe projekty', 'Najlepszą „legitymacją” w gamedevie jest skończona, nawet mała gra. Game jamy są do tego idealne.'],
  ['🗂️', 'Zbuduj portfolio', 'Pokaż 3–5 najlepszych prac z opisem Twojej roli (o tym w osobnej lekcji).'],
  ['🎓', 'Ucz się ciągle', 'Kursy online, technika i studia z grafiki, informatyki czy projektowania gier, społeczności twórców.'],
])}
${TIP('Wiele osób zaczyna jako tester QA albo junior – to świetny sposób, żeby poznać cały proces produkcji od środka.')}
<h2>A sztuczna inteligencja?</h2>
<p>AI pomaga szkicować grafiki, pisać powtarzalny kod czy warianty dialogów, ale nie zastąpi <b>empatii projektowej</b> – umiejętności przewidzenia, co poczuje człowiek po drugiej stronie ekranu. Twórca staje się „reżyserem” narzędzi.</p>
${KEY('Designer projektuje <b>zasady i doświadczenie</b>, a nie pisze opowiadań. Każda rola jest ważna: zły dźwięk zepsuje piękną grafikę, a nieznaleziony błąd – lata pracy programistów.')}
${SRC(`${T3G}, rozdz. 1 i 7 „Kto jest kim? Atlas zawodów w branży gier”.`)}`,
      `${KAPI('Do you think only programmers make games? Not at all! Game dev is a <b>team sport</b> – maths, art, writing, music and management meet here.')}
<h2>Departments in a game studio</h2>
${CARDS([
  ['📐', 'Design', '<b>Game designer</b> – invents rules and systems. <b>Level designer</b> – a “digital urban planner”. <b>Balance / system designer</b> – tunes stats so the game is fair.'],
  ['🎨', 'Art', '<b>Concept artist</b> – first sketches. <b>Environment artist</b> – surroundings. <b>Character artist</b> – characters. <b>Technical artist</b> – a bridge between art and code (shaders, optimisation).'],
  ['💻', 'Programming', '<b>Gameplay programmer</b> – controls, combat, interactions. <b>AI programmer</b> – enemy “brains”. <b>UI programmer</b> – menus, HUD. Plus engine, network and tools programmers.'],
  ['📖', 'Narrative', '<b>Narrative designer</b> – decides how the player learns the story (a letter in a drawer? an overheard talk?). <b>Writer</b> – dialogue and descriptions.'],
  ['🎵', 'Sound and motion', '<b>Composer</b> – music that reacts to play. <b>Sound designer</b> – sound effects. <b>Animator</b> – character motion, often with motion capture.'],
  ['🧭', 'Management and quality', '<b>Producer</b> – the conductor: plan, budget, communication. <b>QA / tester</b> – a detective who tries to “break” the game and reports bugs precisely.'],
])}
<h2>Around games</h2>
<p>The industry also needs <b>localisation</b> (translators adapting jokes and culture), <b>marketing and community management</b>, <b>law and business</b>, <b>motion capture</b> and voice actors, orchestras and trailer studios.</p>
<h2>How to start?</h2>
${STEPS([
  ['🔎', 'Know yourself', 'Love maths and logic? Programming or balance. Always drawing? Art. Writing stories or running RPG sessions? Narrative. Observant and precise? QA.'],
  ['🛠️', 'Make small projects', 'The best “ID card” in game dev is a finished game, even a tiny one. Game jams are perfect for that.'],
  ['🗂️', 'Build a portfolio', 'Show 3–5 best works with a description of your role (a separate lesson).'],
  ['🎓', 'Keep learning', 'Online courses, vocational schools and universities, creator communities.'],
])}
${TIP('Many people start as QA testers or juniors – a great way to see the whole production process from the inside.')}
<h2>What about AI?</h2>
<p>AI helps sketch art, write repetitive code or dialogue variants, but it cannot replace <b>design empathy</b> – predicting what a person on the other side of the screen will feel. Creators become “directors” of their tools.</p>
${KEY('A designer designs <b>rules and experiences</b>, not short stories. Every role matters: bad sound ruins great art, and a missed bug ruins years of programming.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 1 and 7 “Who is who? Jobs in the game industry”.')}`),
      tasks: [
        QZ(1, T('Kto w zespole odpowiada za <b>zasady i systemy</b> gry?', 'Who is responsible for a game’s <b>rules and systems</b>?'), [T('game designer', 'game designer'), T('sound designer', 'sound designer'), T('tester QA', 'QA tester'), T('environment artist', 'environment artist')], T('Projektant buduje zasady, nie tekst opowiadania.', 'The designer builds rules, not stories.')),
        QZ(1, T('Kto celowo próbuje „zepsuć” grę i opisuje znalezione błędy?', 'Who deliberately tries to “break” the game and reports bugs?'), [T('tester QA', 'QA tester'), T('producent', 'producer'), T('kompozytor', 'composer'), T('concept artist', 'concept artist')], T('QA – Quality Assurance, zapewnienie jakości.', 'QA – Quality Assurance.')),
        MATCH(1, T('Połącz rolę z zadaniem.', 'Match the role with the task.'), [['Level designer', T('układa plansze i prowadzi gracza przez przestrzeń', 'lays out levels and guides the player through space')], ['Concept artist', T('rysuje pierwsze szkice świata i postaci', 'draws the first sketches of the world and characters')], [T('Producent', 'Producer'), T('pilnuje planu, budżetu i komunikacji', 'keeps the plan, budget and communication')], ['Sound designer', T('tworzy efekty dźwiękowe', 'creates sound effects')]], T('Każda rola ma swój obszar odpowiedzialności.', 'Each role has its own area.')),
        CAT(2, T('Do którego działu należą te stanowiska?', 'Which department do these jobs belong to?'), [T('design', 'design'), T('grafika', 'art'), T('programowanie', 'programming')], [['Level designer', 0], ['Balance designer', 0], ['Character artist', 1], ['Environment artist', 1], ['Gameplay programmer', 2], ['AI programmer', 2]], T('Technical artist byłby na granicy grafiki i programowania.', 'A technical artist would sit between art and programming.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Producent musi być najlepszym programistą w zespole.', 'The producer must be the best programmer on the team.'), false], [T('Technical artist łączy wrażliwość artysty z umiejętnościami programisty.', 'A technical artist combines artistic sense with programming skills.'), true], [T('Narrative designer decyduje, w jaki sposób gracz pozna historię.', 'A narrative designer decides how the player learns the story.'), true], [T('Lokalizacja gry to tylko dosłowne tłumaczenie słów.', 'Localisation is just word-for-word translation.'), false]], T('Producent zarządza, a lokalizacja dostosowuje też żarty i odniesienia kulturowe.', 'The producer manages; localisation also adapts jokes and culture.')),
        MS(2, T('Uczeń prowadzi sesje RPG i pisze opowiadania. Które role mogą mu pasować?', 'A student runs RPG sessions and writes stories. Which roles may suit them?'), [T('narrative designer', 'narrative designer'), T('scenarzysta', 'writer')], [T('programista silnika', 'engine programmer'), T('technical artist', 'technical artist'), T('balance designer', 'balance designer')], T('Prowadzenie sesji i pisanie to doświadczenie narracyjne.', 'Running sessions and writing is narrative experience.')),
        QZ(2, T('Co jest najlepszą „legitymacją” dla początkującego twórcy gier?', 'What is the best “ID card” for a beginner game maker?'), [T('skończona, nawet mała gra', 'a finished game, even a small one'), T('lista gier, w które grał', 'a list of games they played'), T('drogi komputer', 'an expensive computer'), T('pomysł na wielką grę RPG', 'an idea for a huge RPG')], T('Dokończony projekt pokazuje umiejętności i wytrwałość.', 'A finished project shows skills and persistence.')),
        ERR(3, T('Ogłoszenie o pracę ma jeden błąd w opisie stanowiska. Kliknij go.', 'This job ad has one wrong line. Click it.'), [T('Stanowisko: Junior QA Tester', 'Position: Junior QA Tester'), T('Wymagania: spostrzegawczość i cierpliwość', 'Requirements: attention to detail and patience'), T('Zadania: wyszukiwanie i opisywanie błędów w grze', 'Tasks: finding and describing bugs'), T('Zadania: ustalanie budżetu i terminów całego projektu', 'Tasks: setting the budget and deadlines of the whole project'), T('Mile widziane: znajomość narzędzi do zgłaszania błędów (np. Jira)', 'Nice to have: bug trackers (e.g. Jira)')], 3, T('Budżet i terminy to zadania producenta, nie testera.', 'Budget and deadlines belong to the producer, not the tester.'), { fix: T('„Zadania: pisanie czytelnych raportów błędów (kroki, wynik oczekiwany i rzeczywisty)”.', '“Tasks: writing clear bug reports (steps, expected and actual result)”.') }),
        QZ(3, T('Czego według kompendium <b>nie potrafi</b> dobrze sztuczna inteligencja w gamedevie?', 'What, according to the compendium, can AI <b>not</b> do well in game dev?'), [T('przewidzieć, co poczuje gracz (empatia projektowa)', 'predict what the player will feel (design empathy)'), T('wygenerować szkic grafiki', 'generate a concept sketch'), T('napisać powtarzalny fragment kodu', 'write repetitive code'), T('stworzyć warianty dialogów', 'create dialogue variants')], T('AI odtwarza wzorce, ale to człowiek ocenia, czy coś jest śmieszne, smutne lub uczciwe.', 'AI reproduces patterns; humans judge if something is funny, sad or fair.')),
        PROJ(3, T('Zaplanuj <b>swoją ścieżkę</b> w gamedevie.', 'Plan <b>your path</b> in game dev.'), [[T('Która rola najbardziej Cię ciekawi i dlaczego?', 'Which role interests you most and why?'), 15, ''], [T('Jakie umiejętności już masz, a jakich musisz się nauczyć?', 'What skills do you have and what must you learn?'), 15, ''], [T('Pierwszy mały projekt, który możesz zrobić w ciągu miesiąca', 'A first small project you can do within a month'), 12, T('np. gra na jeden ekran, 5 grafik postaci…', 'e.g. a one-screen game, 5 character sprites…')]], [T('Nazwałem/am konkretną rolę z lekcji.', 'I named a specific role from the lesson.'), T('Mój projekt da się skończyć w miesiąc.', 'My project can be finished within a month.')]),
      ],
    }),
    LES('jam', T('GameJamy i ich rodzaje', 'Game jams and their types'), {
      theory: T(`
${KAPI('Game jam to <b>maraton tworzenia gier</b>: masz kilkadziesiąt godzin, temat ogłoszony na starcie i zespół. Rano nie ma nic, wieczorem jest działająca gra – to niesamowite uczucie!')}
<h2>Rodzaje game jamów</h2>
${CARDS([
  ['🌍', 'Duże jamy online', '<b>Ludum Dare</b> (od 2002 r.: Compo – 48 h w pojedynkę, Jam – 72 h solo lub w zespole), <b>Global Game Jam</b> (styczeń, tysiące uczestników w lokalnych „węzłach” na całym świecie), setki jamów na <b>itch.io</b>.'],
  ['🏫', 'Jamy lokalne i szkolne', 'Organizowane przez szkoły, uczelnie, miasta i firmy – np. jednodniowy jam w szkole, z prezentacją gier na koniec.'],
  ['🎯', 'Jamy tematyczne', 'Z ograniczeniem: gry edukacyjne, gry o klimacie, gry na jeden przycisk, gry w 1 kB kodu, jamy dla konkretnego silnika lub stylu (np. pixel art w 4 kolorach).'],
  ['⏱️', 'Różna długość', 'Od kilku godzin, przez klasyczne 48 h, po jamy tygodniowe i miesięczne (np. tworzenie gry w miesiąc).'],
])}
<h2>Przebieg jamu</h2>
${STEPS([
  ['📣', 'Godzina 0: temat', 'Temat jest tajny do ostatniej chwili, np. „Wszystko jest połączone”. Pierwsza godzina to burza mózgów: co jest sercem pomysłu i czy damy radę to zrobić?'],
  ['📦', 'Szare pudełka', 'Najpierw mechanika na prostych kształtach – postać musi się ruszać, zanim pojawi się grafika.'],
  ['🎨', 'Grafika i dźwięk', 'Dopiero gdy rdzeń działa, dodajemy assety, muzykę i efekty.'],
  ['🧯', 'Zamrożenie funkcji', 'Na ok. 2 godziny przed końcem: koniec nowych pomysłów, tylko naprawianie błędów i wersja do pokazania.'],
  ['🏆', 'Prezentacja', 'Każdy zespół pokazuje grę. Ocenia się pomysł, interpretację tematu i to, czy gra działa – nie tylko wygląd.'],
])}
<h2>Zasady przetrwania</h2>
<ul>
<li><b>MVP</b> (minimum viable product) – najprostsza grywalna wersja z jedną mechaniką, którą da się przejść od początku do końca.</li>
<li><b>Tnij zakres</b> – „scope creep” (rozrost pomysłów) to wróg numer 1. Zapytaj: czy ta funkcja zrobi grę dwa razy lepszą?</li>
<li><b>Metoda gumowej kaczuszki</b> – gdy utkniesz, opowiedz problem krok po kroku (komuś albo… kaczce). Często rozwiązanie pojawia się w trakcie mówienia.</li>
<li><b>Sen i jedzenie</b> – zmęczony zespół robi więcej błędów niż postępów.</li>
<li><b>Licencje</b> – używaj tylko assetów, do których masz prawo (CC0, własne, z licencją).</li>
</ul>
${DEMO('kanban')}
${TIP('W Warsztacie projektanta (🛠️) możesz wylosować temat, gatunek i ograniczenie – zrób sobie mini-jam!')}
${KEY('Na game jamie sukcesem jest <b>skończona mała gra</b>, a nie porzucona wielka. Jamy uczą współpracy, cięcia pomysłów i pracy pod presją czasu – i świetnie wyglądają w portfolio.')}
${SRC(`${T3G}, rozdz. 8.2–8.3 „Walka z potworem zakresu” i „Game jamy”.`)}`,
      `${KAPI('A game jam is a <b>game-making marathon</b>: a few dozen hours, a theme announced at the start and a team. In the morning there is nothing, in the evening a working game – an amazing feeling!')}
<h2>Types of game jams</h2>
${CARDS([
  ['🌍', 'Big online jams', '<b>Ludum Dare</b> (since 2002: Compo – 48 h solo, Jam – 72 h solo or in a team), the <b>Global Game Jam</b> (January, thousands in local sites worldwide), hundreds of jams on <b>itch.io</b>.'],
  ['🏫', 'Local and school jams', 'Run by schools, universities, cities and companies – e.g. a one-day school jam with a showcase at the end.'],
  ['🎯', 'Themed jams', 'With a constraint: educational games, climate games, one-button games, games in 1 KB of code, jams for one engine or style (e.g. 4-colour pixel art).'],
  ['⏱️', 'Different lengths', 'From a few hours, through the classic 48 h, to week- and month-long jams.'],
])}
<h2>How a jam goes</h2>
${STEPS([
  ['📣', 'Hour 0: the theme', 'Secret until the last second, e.g. “Everything is connected”. The first hour is brainstorming: what is the heart of the idea and can we make it?'],
  ['📦', 'Grey boxes', 'Mechanics first, on simple shapes – the character must move before any art appears.'],
  ['🎨', 'Art and sound', 'Only when the core works do we add assets, music and effects.'],
  ['🧯', 'Feature freeze', 'About 2 hours before the end: no new ideas, only bug fixing and a build to show.'],
  ['🏆', 'Showcase', 'Every team presents. Judged on the idea, theme interpretation and whether it works – not only looks.'],
])}
<h2>Survival rules</h2>
<ul>
<li><b>MVP</b> (minimum viable product) – the simplest playable version with one mechanic, finishable from start to end.</li>
<li><b>Cut scope</b> – scope creep is enemy no. 1. Ask: will this feature make the game twice as good?</li>
<li><b>Rubber duck method</b> – when stuck, explain the problem step by step (to someone… or a duck).</li>
<li><b>Sleep and food</b> – a tired team makes more bugs than progress.</li>
<li><b>Licences</b> – use only assets you have the right to (CC0, your own, licensed).</li>
</ul>
${DEMO('kanban')}
${TIP('In the Designer’s workshop (🛠️) you can roll a theme, a genre and a constraint – run a mini-jam!')}
${KEY('At a game jam success is a <b>finished small game</b>, not an abandoned big one. Jams teach teamwork, cutting ideas and working under time pressure – and look great in a portfolio.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 8.2–8.3 “Fighting the scope monster” and “Game jams”.')}`),
      tasks: [
        QZ(1, T('Czym jest game jam?', 'What is a game jam?'), [T('maratonem tworzenia gry w krótkim czasie, często na podany temat', 'a marathon of making a game in a short time, often on a theme'), T('turniejem e-sportowym', 'an esports tournament'), T('targami gier dla kupujących', 'a trade fair for buyers'), T('kursem programowania', 'a programming course')], T('Jam = szybkie tworzenie gry, zwykle od zera.', 'A jam = making a game fast, usually from scratch.')),
        QZ(1, T('Co oznacza skrót <b>MVP</b>?', 'What does <b>MVP</b> stand for?'), [T('minimalna grywalna wersja produktu', 'minimum viable product'), T('najcenniejszy gracz', 'most valuable player'), T('wersja dla prasy', 'press version'), T('maksymalna wydajność procesora', 'maximum processor value')], T('Najprostsza wersja z jedną mechaniką, którą da się ukończyć.', 'The simplest finishable version with one mechanic.')),
        ORD(1, T('Ułóż etapy game jamu w kolejności.', 'Put the game jam stages in order.'), [T('ogłoszenie tematu i burza mózgów', 'theme announcement and brainstorming'), T('mechanika na szarych pudełkach', 'mechanics on grey boxes'), T('grafika i dźwięk', 'art and sound'), T('zamrożenie funkcji i naprawa błędów', 'feature freeze and bug fixing'), T('prezentacja gier', 'showcase')], T('Najpierw rdzeń, potem ozdoby, na końcu poprawki i pokaz.', 'Core first, then polish, then fixes and the show.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Global Game Jam odbywa się w wielu miejscach na świecie jednocześnie.', 'The Global Game Jam happens in many places worldwide at once.'), true], [T('Na jamie warto dodawać nowe funkcje do ostatniej minuty.', 'At a jam you should add features until the last minute.'), false], [T('Na jamie możesz użyć dowolnej grafiki z internetu.', 'At a jam you may use any image from the internet.'), false], [T('Ludum Dare ma kategorię solo i zespołową.', 'Ludum Dare has solo and team categories.'), true]], T('Przed końcem zamrażamy funkcje, a assety muszą mieć odpowiednią licencję.', 'Freeze features before the end; assets need a proper licence.')),
        MS(2, T('Które pomysły pomagają skończyć grę na jamie? Zaznacz wszystkie.', 'Which ideas help you finish a jam game? Select all.'), [T('zaczynamy od jednej głównej mechaniki', 'start with one core mechanic'), T('tniemy funkcje, gdy brakuje czasu', 'cut features when time runs out'), T('robimy przerwy na jedzenie i sen', 'take breaks for food and sleep')], [T('zaczynamy od intra filmowego i menu opcji', 'start with a cinematic intro and an options menu'), T('dodajemy tryb wieloosobowy w ostatniej godzinie', 'add multiplayer in the last hour')], T('Rdzeń przed ozdobami, mniej funkcji, zdrowy zespół.', 'Core before polish, fewer features, a healthy team.')),
        MATCH(2, T('Połącz problem na jamie z rozwiązaniem.', 'Match the jam problem with the solution.'), [[T('utknęliśmy na błędzie', 'we are stuck on a bug'), T('metoda gumowej kaczuszki', 'the rubber duck method')], [T('za dużo pomysłów', 'too many ideas'), T('cięcie zakresu do MVP', 'cutting scope to the MVP')], [T('nie wiemy, czy gra bawi', 'we do not know if it is fun'), T('test na szarych pudełkach', 'a grey-box test')], [T('brak grafika w zespole', 'no artist on the team'), T('darmowe assety z licencją CC0', 'free CC0 assets')]], T('Każdy problem ma sprawdzoną odpowiedź.', 'Each problem has a proven answer.')),
        CAT(2, T('Czy ta funkcja należy do MVP gry „Kapibara unika spadających pomarańczy”?', 'Is this feature part of the MVP of “Capybara dodges falling oranges”?'), [T('MVP', 'MVP'), T('później, jeśli starczy czasu', 'later, if time allows')], [[T('ruch kapibary w lewo i prawo', 'moving the capybara left and right'), 0], [T('spadające pomarańcze', 'falling oranges'), 0], [T('przegrana po trafieniu', 'losing when hit'), 0], [T('ranking online', 'an online leaderboard'), 1], [T('10 skórek do wyboru', '10 skins to choose from'), 1], [T('animowane intro', 'an animated intro'), 1]], T('MVP zawiera tylko to, bez czego gra nie działa.', 'The MVP holds only what the game cannot work without.')),
        NUM(3, T('Jam trwa 48 godzin. Zespół planuje: 25% na mechanikę, 35% na grafikę i dźwięk, a resztę na testy i poprawki. Ile godzin zostaje na testy i poprawki?', 'A jam lasts 48 hours. The team plans 25% for mechanics, 35% for art and sound, the rest for testing and fixing. How many hours are left for testing and fixing?'), 19.2, T('100% − 25% − 35% = 40%; 40% z 48 h = 19,2 h.', '100% − 25% − 35% = 40%; 40% of 48 h = 19.2 h.'), { dp: 1, unit: 'h' }),
        ERR(3, T('Plan jamu zespołu ma jeden poważny błąd. Kliknij go.', 'The team’s jam plan has one serious mistake. Click it.'), [T('0:00 – temat, burza mózgów, wybór jednej mechaniki', '0:00 – theme, brainstorming, choose one mechanic'), T('1:00 – prototyp na szarych pudełkach', '1:00 – grey-box prototype'), T('20:00 – grafika i dźwięk', '20:00 – art and sound'), T('46:00 – dodajemy tryb wieloosobowy i nowy poziom', '46:00 – add multiplayer and a new level'), T('47:30 – wysyłamy grę i przygotowujemy prezentację', '47:30 – submit the game and prepare the showcase')], 3, T('W ostatnich godzinach obowiązuje zamrożenie funkcji.', 'The last hours are a feature freeze.'), { fix: T('„46:00 – zamrożenie funkcji: tylko naprawa błędów i test pełnej rozgrywki”.', '“46:00 – feature freeze: only bug fixes and a full playthrough test”.') }),
        PROJ(3, T('Wylosuj temat w Warsztacie (🎲) albo wybierz: „Tylko jedno życie”. Zaplanuj grę na <b>jednodniowy jam</b>.', 'Roll a theme in the Workshop (🎲) or take “Only one life”. Plan a game for a <b>one-day jam</b>.'), [[T('Temat i Twój pomysł w jednym zdaniu', 'The theme and your idea in one sentence'), 12, ''], [T('Jedna główna mechanika (MVP)', 'One core mechanic (MVP)'), 10, ''], [T('Plan godzinowy (co, kiedy)', 'Hourly plan (what, when)'), 20, T('np. 0–1 h pomysł, 1–3 h ruch…', 'e.g. 0–1 h idea, 1–3 h movement…')], [T('Co wytniesz, jeśli zabraknie czasu?', 'What will you cut if time runs out?'), 8, '']], [T('Pomysł nawiązuje do tematu.', 'The idea relates to the theme.'), T('MVP ma tylko jedną mechanikę.', 'The MVP has just one mechanic.'), T('W planie jest zamrożenie funkcji przed końcem.', 'The plan has a feature freeze before the end.')]),
      ],
    }),
  ],
});

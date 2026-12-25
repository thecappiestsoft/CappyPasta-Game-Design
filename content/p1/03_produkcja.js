// P1 · 3: Etapy tworzenia gry: produkcja i wydanie; gamifikacja; rodzaje gier i ich charakterystyka
CH({
  id: 'produkcja', icon: { neutral: '🏗️', archeolog: '⛏️', astronauta: '🚀', cukiernik: '🎂' },
  name: { neutral: T('Produkcja, gamifikacja i gatunki', 'Production, gamification and genres'), archeolog: T('Wielkie wykopaliska', 'The great dig'), astronauta: T('Budowa rakiety', 'Building the rocket'), cukiernik: T('Pieczenie tortu', 'Baking the cake') },
  topic: T('Produkcja: kamienie milowe (MVP, alfa, beta, gold), polerowanie, certyfikacja, premiera, łatki, DLC, live ops; gamifikacja: elementy gier poza grami, PBL, motywacja wewnętrzna i zewnętrzna; gatunki: funkcjonalne, ludyczne i tematyczne, etykiety gatunkowe', 'Production: milestones (MVP, alpha, beta, gold), polishing, certification, launch, patches, DLC, live ops; gamification: game elements outside games, PBL, intrinsic and extrinsic motivation; genres: functional, ludic and thematic, genre labels'),
  ek: ['1.1', '4.2', '4.4'],
  lessons: [
    LES('wydanie', T('Etapy tworzenia gry: produkcja i wydanie', 'Game development stages: production and release'), {
      theory: T(`
${KAPI('Koncept gotowy, prototyp bawi – czas zakasać rękawy! W produkcji zespół zamienia papierowy pomysł w gotową grę. To najdłuższy etap, dlatego dzielimy go na <b>kamienie milowe</b>.')}
<h2>Kamienie milowe produkcji</h2>
${STEPS([
  ['🧪', 'MVP', 'Najprostsza grywalna wersja: jedna plansza, szara postać, główna czynność. Pokazuje, czy pomysł „żyje”.'],
  ['🔪', 'Vertical slice', 'Krótki fragment (np. jeden poziom) w finalnej jakości – sprawdza styl i tempo pracy zespołu.'],
  ['🅰️', 'Alfa', 'Wszystkie mechaniki działają, gra ma początek i koniec, grafika i muzyka mogą być tymczasowe.'],
  ['🅱️', 'Beta', 'Cała zawartość: poziomy, grafika, dialogi, muzyka. Koniec nowych funkcji – teraz naprawiamy błędy.'],
  ['🥇', 'Gold (release candidate)', 'Stabilna wersja gotowa do wydania – „złota płyta”.'],
])}
<h2>Polerowanie i jakość</h2>
<p>Po becie przychodzi czas na <b>polishing</b>: dopracowanie odczuć z gry (game feel), efektów, dźwięku, interfejsu i wydajności (<b>optymalizacja</b>). Zespół QA zgłasza błędy, a programiści je naprawiają. Gry na konsole muszą też przejść <b>certyfikację</b> producenta konsoli (sprawdzenie zgodności z wymaganiami technicznymi), a w Europie otrzymać oznaczenie <b>PEGI</b>.</p>
${WARN('Wiele zespołów myśli, że po becie zostało „tylko” poprawianie błędów. W praktyce polerowanie i testy zajmują często tyle czasu, co produkcja zawartości!')}
<h2>Wydanie i życie po premierze</h2>
${CARDS([
  ['📣', 'Przed premierą', 'Marketing, strona sklepu, zwiastun, lista życzeń (wishlist), wersja demo, festiwale, materiały dla prasy i twórców.'],
  ['🚀', 'Premiera (launch)', 'Gra trafia do sklepów; często tego samego dnia pojawia się „łatka dnia zerowego” (day-one patch).'],
  ['🩹', 'Łatki (patche)', 'Poprawki błędów i balansu na podstawie zgłoszeń graczy.'],
  ['🎁', 'DLC i dodatki', 'Nowa zawartość: przygody, postacie, tryby – płatna lub darmowa.'],
  ['🔄', 'Live ops', 'W grach-usługach: wydarzenia sezonowe, nowe sezony, stała praca z danymi i społecznością.'],
  ['🧪', 'Wczesny dostęp', 'Alternatywa: wydanie nieskończonej gry i rozwijanie jej razem z graczami (Early Access).'],
])}
${DEMO('kanban')}
${KEY('Produkcja to droga od <b>MVP</b> przez <b>alfę</b> i <b>betę</b> do wersji <b>gold</b>. Premiera to nie koniec – gracze oczekują łatek, wsparcia i dalszego rozwoju.')}
${SRC(`${T3G}, rozdz. 4.3–4.5 (implementacja, kamienie milowe, QA) i 8.1 (vertical slice, polerowanie); słowniczek kompendium.`)}`,
      `${KAPI('The concept is ready and the prototype is fun – time to roll up our sleeves! In production the team turns a paper idea into a finished game. It is the longest stage, so we split it into <b>milestones</b>.')}
<h2>Production milestones</h2>
${STEPS([
  ['🧪', 'MVP', 'The simplest playable version: one level, a grey character, the core action. Shows whether the idea is “alive”.'],
  ['🔪', 'Vertical slice', 'A short piece (e.g. one level) at final quality – tests the style and the team’s pace.'],
  ['🅰️', 'Alpha', 'All mechanics work, the game has a start and an end, art and music may be placeholders.'],
  ['🅱️', 'Beta', 'All content: levels, art, dialogue, music. No new features – now we fix bugs.'],
  ['🥇', 'Gold (release candidate)', 'A stable build ready to ship – the “gold master”.'],
])}
<h2>Polish and quality</h2>
<p>After beta comes <b>polishing</b>: refining game feel, effects, sound, UI and performance (<b>optimisation</b>). QA reports bugs and programmers fix them. Console games must also pass the console maker’s <b>certification</b> (a technical compliance check), and in Europe get a <b>PEGI</b> rating.</p>
${WARN('Many teams think that after beta only “bug fixing” is left. In practice polishing and testing often take as long as creating content!')}
<h2>Release and life after launch</h2>
${CARDS([
  ['📣', 'Before launch', 'Marketing, a store page, a trailer, wishlists, a demo, festivals, press and creator kits.'],
  ['🚀', 'Launch', 'The game hits the stores; often with a day-one patch.'],
  ['🩹', 'Patches', 'Bug and balance fixes based on player reports.'],
  ['🎁', 'DLC and expansions', 'New content: adventures, characters, modes – paid or free.'],
  ['🔄', 'Live ops', 'In games as a service: seasonal events, new seasons, constant work with data and the community.'],
  ['🧪', 'Early Access', 'An alternative: releasing an unfinished game and developing it with players.'],
])}
${DEMO('kanban')}
${KEY('Production goes from the <b>MVP</b> through <b>alpha</b> and <b>beta</b> to <b>gold</b>. Launch is not the end – players expect patches, support and further development.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 4.3–4.5 and 8.1; glossary.')}`),
      tasks: [
        QZ(1, T('Co charakteryzuje wersję <b>beta</b>?', 'What characterises a <b>beta</b>?'), [T('jest cała zawartość, zespół naprawia błędy', 'all content is in, the team fixes bugs'), T('istnieje tylko pomysł na papierze', 'only a paper idea exists'), T('gra jest już w sklepach od roku', 'the game has been in stores for a year'), T('nie ma jeszcze żadnej mechaniki', 'there are no mechanics yet')], T('Beta = komplet treści, czas na debugowanie.', 'Beta = complete content, time to debug.')),
        QZ(1, T('Jak nazywa się łatka wydana w dniu premiery?', 'What is a patch released on launch day called?'), [T('day-one patch', 'day-one patch'), 'DLC', T('vertical slice', 'vertical slice'), T('prototyp', 'prototype')], T('Day-one patch naprawia błędy znalezione po wysłaniu wersji gold.', 'It fixes bugs found after the gold build was sent.')),
        ORD(1, T('Ułóż kamienie milowe w kolejności.', 'Put the milestones in order.'), ['MVP', 'vertical slice', T('alfa', 'alpha'), 'beta', 'gold'], T('Od pierwszej grywalnej wersji do wersji gotowej do wydania.', 'From the first playable version to the release build.')),
        MATCH(2, T('Połącz etap z tym, co się w nim dzieje.', 'Match the stage with what happens in it.'), [[T('alfa', 'alpha'), T('wszystkie mechaniki działają, grafika tymczasowa', 'all mechanics work, placeholder art')], ['beta', T('cała zawartość, naprawianie błędów', 'all content, bug fixing')], ['gold', T('stabilna wersja do wydania', 'a stable release build')], ['live ops', T('wydarzenia i sezony po premierze', 'events and seasons after launch')]], T('Każdy etap ma inne cele.', 'Each stage has different goals.')),
        CAT(2, T('Przed czy po premierze?', 'Before or after launch?'), [T('przed premierą', 'before launch'), T('po premierze', 'after launch')], [[T('certyfikacja konsolowa', 'console certification'), 0], [T('ocena PEGI', 'PEGI rating'), 0], [T('zbieranie listy życzeń', 'collecting wishlists'), 0], [T('łatki balansu na podstawie danych graczy', 'balance patches based on player data'), 1], [T('dodatek fabularny DLC', 'a story DLC'), 1], [T('wydarzenie sezonowe', 'a seasonal event'), 1]], T('Certyfikacja i oznaczenie wieku są warunkiem wydania.', 'Certification and age rating are needed to release.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('W becie wciąż dodaje się dużo nowych funkcji.', 'Lots of new features are still added in beta.'), false], [T('Polerowanie może zająć tyle czasu, co tworzenie zawartości.', 'Polishing can take as long as creating content.'), true], [T('Gry na konsole przechodzą certyfikację producenta konsoli.', 'Console games go through the console maker’s certification.'), true], [T('Po premierze praca nad grą zawsze się kończy.', 'Work on a game always ends at launch.'), false]], T('Beta zamyka listę funkcji, a po premierze są łatki i dodatki.', 'Beta locks features; after launch come patches and expansions.')),
        NUM(2, T('Produkcja ma trwać 40 tygodni: MVP 10% czasu, do alfy 40%, do bety 30%, reszta to polerowanie. Ile tygodni zostaje na polerowanie?', 'Production lasts 40 weeks: MVP 10%, to alpha 40%, to beta 30%, the rest is polishing. How many weeks for polishing?'), 8, T('100 − 10 − 40 − 30 = 20%; 20% z 40 = 8 tygodni.', '100 − 10 − 40 − 30 = 20%; 20% of 40 = 8 weeks.'), { unit: T('tyg.', 'wk') }),
        ERR(3, T('Harmonogram zespołu ma jeden błąd w kolejności prac. Kliknij go.', 'The team’s schedule has one ordering mistake. Click it.'), [T('Tydzień 1–4: MVP – szara postać skacze po szarych blokach', 'Weeks 1–4: MVP – a grey character jumps on grey blocks'), T('Tydzień 5–8: vertical slice – jeden poziom w finalnej jakości', 'Weeks 5–8: vertical slice – one level at final quality'), T('Tydzień 9–20: alfa – wszystkie mechaniki', 'Weeks 9–20: alpha – all mechanics'), T('Tydzień 21–24: premiera w sklepie', 'Weeks 21–24: store launch'), T('Tydzień 25–30: beta – cała zawartość i naprawa błędów', 'Weeks 25–30: beta – all content and bug fixing')], 3, T('Premiera musi być po becie i wersji gold, nie przed nimi.', 'Launch must come after beta and gold, not before.'), { fix: T('Przenieść premierę na koniec: po becie i wersji gold (np. tydzień 31–32).', 'Move the launch to the end: after beta and gold (e.g. weeks 31–32).') }),
        MS(3, T('Które działania należą do <b>polerowania</b> gry?', 'Which activities belong to <b>polishing</b>?'), [T('dopracowanie efektów i game feelu', 'refining effects and game feel'), T('optymalizacja wydajności', 'performance optimisation'), T('poprawki czytelności interfejsu', 'UI readability fixes')], [T('wymyślanie nowej głównej mechaniki', 'inventing a new core mechanic'), T('zmiana gatunku gry', 'changing the game’s genre')], T('Polerowanie ulepsza to, co już jest, a nie dodaje nowego rdzenia.', 'Polishing improves what exists, it does not add a new core.')),
        PROJ(3, T('Zaplanuj <b>produkcję małej gry</b> (np. platformówki na 3 poziomy) dla 3-osobowego zespołu w 12 tygodni.', 'Plan the <b>production of a small game</b> (e.g. a 3-level platformer) for a team of 3 in 12 weeks.'), [[T('Kamienie milowe z tygodniami i bramkami', 'Milestones with weeks and gates'), 30, T('np. Tydz. 1–2: MVP – bramka: …', 'e.g. Wk 1–2: MVP – gate: …')], [T('Co zrobicie po premierze?', 'What will you do after launch?'), 12, ''], [T('Największe ryzyko i jak mu zapobiec', 'The biggest risk and how to prevent it'), 12, '']], [T('Premiera jest po becie.', 'Launch comes after beta.'), T('Zaplanowałem/am czas na polerowanie i testy.', 'I planned time for polish and testing.'), T('Każdy kamień milowy ma sprawdzalną bramkę.', 'Every milestone has a testable gate.')]),
      ],
    }),
    LES('gamifikacja', T('Gamifikacja – zastosowanie w gamedevie', 'Gamification – uses in game dev'), {
      theory: T(`
${KAPI('Zbierasz punkty w aplikacji do biegania? Masz serię dni w aplikacji do nauki języka? To właśnie <b>gamifikacja</b> – a ta aplikacja, w której jesteś, też z niej korzysta (XP, odznaki, serie)!')}
<h2>Czym jest gamifikacja?</h2>
<p>Gamifikacja (grywalizacja) to <b>używanie elementów i technik projektowania gier poza grami</b> – w nauce, pracy, zdrowiu, zakupach. Celem nie jest zrobienie gry, tylko <b>zmotywowanie</b> do jakiegoś działania. To coś innego niż <b>gra poważna</b> (pełnoprawna gra z celem pozarozrywkowym, np. edukacyjnym) i niż <b>gra edukacyjna</b>.</p>
${VS([T('Gamifikacja', 'Gamification'), ['elementy gier dodane do „nie-gry”', 'np. punkty za odrobione lekcje', 'cel: motywacja i nawyk']], [T('Gra poważna / edukacyjna', 'Serious / educational game'), ['pełna gra z zasadami i światem', 'np. gra o przetrwaniu cywilów w czasie wojny', 'cel: nauka, refleksja, zmiana postaw']])}
<h2>Najczęstsze elementy</h2>
${CARDS([
  ['⭐', 'Punkty i XP', 'Natychmiastowa informacja o postępie.'],
  ['🏅', 'Odznaki', 'Nagroda za osiągnięcie i coś, czym można się pochwalić.'],
  ['📊', 'Rankingi', 'Porównanie z innymi – motywuje najlepszych, ale może zniechęcać słabszych.'],
  ['📈', 'Poziomy i paski postępu', 'Pokazują drogę: „jeszcze 20 XP do kolejnego poziomu”.'],
  ['🔥', 'Serie i cele dzienne', 'Budują nawyk regularności.'],
  ['🗺️', 'Misje, fabuła, awatary', 'Nadają sens i kontekst zwykłym czynnościom.'],
])}
<p>Trzy pierwsze to tzw. <b>PBL</b> (points, badges, leaderboards) – najprostsza, ale też najpłytsza warstwa gamifikacji.</p>
<h2>Motywacja: wewnętrzna i zewnętrzna</h2>
<p><b>Motywacja zewnętrzna</b> to działanie dla nagrody (punkty, odznaka, ocena). <b>Wewnętrzna</b> – działanie, bo samo w sobie daje satysfakcję. Teoria autodeterminacji wskazuje trzy potrzeby, które wzmacniają motywację wewnętrzną: <b>autonomię</b> (mam wybór), <b>kompetencję</b> (czuję, że mi wychodzi) i <b>więź z innymi</b>. Dobra gamifikacja wspiera te potrzeby, a nie tylko rozdaje punkty.</p>
${WARN('Efekt nadmiernego uzasadnienia: gdy nagradzamy coś, co ktoś robił z przyjemności, może przestać to lubić i robić „tylko dla punktów”. Gdy nagrody znikną – znika motywacja.')}
<h2>Gamifikacja w gamedevie</h2>
<ul>
<li><b>Systemy osiągnięć</b> na platformach (trofea PlayStation, osiągnięcia Xbox i Steam) – gamifikacja samego grania.</li>
<li><b>Karnety sezonowe</b> i wyzwania dzienne – zatrzymują graczy w grach-usługach.</li>
<li><b>Gamifikacja pracy zespołu</b> – np. „ściana chwały” za naprawione błędy, wyzwania na game jamie.</li>
</ul>
${DEMO('bartle')}
${KEY('Gamifikacja to narzędzie motywacji, nie magiczna różdżka. Projektuj ją tak, by wspierała <b>autonomię, kompetencję i więź</b>, a nie manipulowała.')}
${SRC(`${GB1}, rozdz. 4–6 (frajda, typy graczy, motywacje); ${GB2}, rozdz. 6 (gry pozarozrywkowe); ${URG} – karta „Ściana Chwały”.`)}`,
      `${KAPI('Collecting points in a running app? Keeping a streak in a language app? That is <b>gamification</b> – and the app you are using now uses it too (XP, badges, streaks)!')}
<h2>What is gamification?</h2>
<p>Gamification means <b>using game elements and game design techniques outside games</b> – in learning, work, health, shopping. The goal is not to make a game but to <b>motivate</b> an action. It differs from a <b>serious game</b> (a real game with a non-entertainment purpose) and an <b>educational game</b>.</p>
${VS(['Gamification', ['game elements added to a “non-game”', 'e.g. points for homework', 'goal: motivation and habit']], ['Serious / educational game', ['a full game with rules and a world', 'e.g. a game about civilians surviving a war', 'goal: learning, reflection, changing attitudes']])}
<h2>Common elements</h2>
${CARDS([
  ['⭐', 'Points and XP', 'Instant feedback on progress.'],
  ['🏅', 'Badges', 'A reward for an achievement and something to show off.'],
  ['📊', 'Leaderboards', 'Comparison with others – motivates the best but may discourage others.'],
  ['📈', 'Levels and progress bars', 'Show the path: “20 XP to the next level”.'],
  ['🔥', 'Streaks and daily goals', 'Build a habit of regularity.'],
  ['🗺️', 'Quests, story, avatars', 'Give meaning and context to ordinary tasks.'],
])}
<p>The first three are called <b>PBL</b> (points, badges, leaderboards) – the simplest but shallowest layer.</p>
<h2>Motivation: intrinsic and extrinsic</h2>
<p><b>Extrinsic motivation</b> means acting for a reward (points, a badge, a grade). <b>Intrinsic</b> – acting because the activity itself is satisfying. Self-determination theory names three needs that boost intrinsic motivation: <b>autonomy</b> (I have a choice), <b>competence</b> (I am good at it) and <b>relatedness</b>. Good gamification supports these needs instead of just handing out points.</p>
${WARN('The overjustification effect: when we reward something people enjoyed anyway, they may start doing it “only for points”. When rewards vanish, so does motivation.')}
<h2>Gamification in game dev</h2>
<ul>
<li><b>Achievement systems</b> on platforms (PlayStation trophies, Xbox and Steam achievements) – gamifying play itself.</li>
<li><b>Season passes</b> and daily challenges – keep players in live games.</li>
<li><b>Gamifying team work</b> – e.g. a “wall of fame” for fixed bugs, challenges at a game jam.</li>
</ul>
${DEMO('bartle')}
${KEY('Gamification is a motivation tool, not a magic wand. Design it to support <b>autonomy, competence and relatedness</b>, not to manipulate.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 4–6; Gamebook. Praxis – Textbook 2, ch. 6; Uczymy Robic Gry! – “Wall of Fame” card.')}`),
      tasks: [
        QZ(1, T('Czym jest gamifikacja?', 'What is gamification?'), [T('używaniem elementów gier poza grami, by motywować', 'using game elements outside games to motivate'), T('robieniem gier z filmów', 'turning films into games'), T('graniem zawodowo', 'playing professionally'), T('tłumaczeniem gier', 'translating games')], T('Np. punkty za bieganie albo serie w nauce języka.', 'E.g. points for running or streaks in language learning.')),
        QZ(1, T('Co oznacza skrót <b>PBL</b>?', 'What does <b>PBL</b> stand for?'), [T('punkty, odznaki, rankingi', 'points, badges, leaderboards'), T('poziomy, bossy, łupy', 'levels, bosses, loot'), T('gracze, budżet, licencje', 'players, budget, licences'), T('prototyp, beta, launch', 'prototype, beta, launch')], T('Points, badges, leaderboards.', 'Points, badges, leaderboards.')),
        CAT(1, T('Gamifikacja czy gra poważna?', 'Gamification or a serious game?'), [T('gamifikacja', 'gamification'), T('gra poważna', 'serious game')], [[T('odznaki za codzienną naukę słówek w aplikacji', 'badges for daily vocabulary in an app'), 0], [T('ranking kroków w aplikacji fitness', 'a step leaderboard in a fitness app'), 0], [T('punkty za oddane na czas zadania domowe', 'points for homework on time'), 0], [T('gra o cywilach w oblężonym mieście, skłaniająca do refleksji', 'a game about civilians in a besieged city that prompts reflection'), 1], [T('symulator, w którym gracz prowadzi szpital w czasie epidemii', 'a simulator where you run a hospital in an epidemic'), 1]], T('Gamifikacja dodaje elementy gier, gra poważna jest pełną grą.', 'Gamification adds elements; a serious game is a full game.')),
        MATCH(2, T('Połącz potrzebę z teorii autodeterminacji z przykładem.', 'Match the self-determination need with an example.'), [[T('autonomia', 'autonomy'), T('sam wybieram, którą misję zrobić dziś', 'I choose which quest to do today')], [T('kompetencja', 'competence'), T('widzę, że coraz lepiej mi idzie', 'I see I am getting better')], [T('więź', 'relatedness'), T('robię wyzwanie razem z przyjaciółmi', 'I do a challenge with friends')]], T('Te trzy potrzeby wzmacniają motywację wewnętrzną.', 'These three needs boost intrinsic motivation.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Ranking zawsze motywuje wszystkich uczestników.', 'A leaderboard always motivates everyone.'), false], [T('Osiągnięcia na Steamie to przykład gamifikacji samego grania.', 'Steam achievements are an example of gamifying play itself.'), true], [T('Nagradzanie czegoś, co i tak sprawiało radość, może osłabić chęć do tego.', 'Rewarding something already enjoyable can weaken the desire for it.'), true], [T('Gamifikacja wymaga stworzenia pełnej gry z fabułą.', 'Gamification requires making a full game with a story.'), false]], T('Rankingi mogą zniechęcać; efekt nadmiernego uzasadnienia istnieje.', 'Leaderboards can discourage; the overjustification effect is real.')),
        MS(2, T('Które elementy tej aplikacji (CappyPasta) są gamifikacją?', 'Which elements of this app (CappyPasta) are gamification?'), [T('punkty XP i poziomy', 'XP and levels'), T('odznaki', 'badges'), T('seria dni nauki', 'the learning streak'), T('cel dzienny', 'the daily goal')], [T('treść lekcji o prawie autorskim', 'the copyright lesson text')], T('Lekcja to treść, a reszta to mechanizmy motywacji.', 'The lesson is content; the rest are motivation mechanics.')),
        QZ(2, T('Co jest motywacją <b>wewnętrzną</b>?', 'What is <b>intrinsic</b> motivation?'), [T('robię to, bo samo działanie sprawia mi radość', 'I do it because the activity itself is enjoyable'), T('robię to dla odznaki', 'I do it for a badge'), T('robię to, bo dostanę ocenę', 'I do it for a grade'), T('robię to, bo boję się kary', 'I do it out of fear of punishment')], T('Wewnętrzna płynie z samej czynności.', 'Intrinsic comes from the activity itself.')),
        NUM(3, T('Aplikacja daje 10 XP za lekcję i bonus +50% przy serii ≥ 7 dni. Ile XP zdobędzie uczeń za 4 lekcje w 8. dniu serii?', 'An app gives 10 XP per lesson and +50% when the streak is ≥ 7 days. How much XP for 4 lessons on day 8 of a streak?'), 60, T('4 × 10 = 40 XP; +50% → 60 XP.', '4 × 10 = 40 XP; +50% → 60 XP.'), { unit: 'XP' }),
        ERR(3, T('Projekt gamifikacji szkolnej biblioteki ma jeden szkodliwy pomysł. Kliknij go.', 'A school library gamification plan has one harmful idea. Click it.'), [T('Za każdą przeczytaną książkę – pieczątka w „paszporcie czytelnika”', 'A stamp in a “reader passport” for every book read'), T('Odznaki za odkrywanie nowych gatunków literackich', 'Badges for discovering new genres'), T('Klasowe wyzwanie: wspólnie 100 książek do końca roku', 'A class challenge: 100 books together by year-end'), T('Publiczny ranking z nazwiskami osób, które przeczytały najmniej', 'A public leaderboard naming those who read the least'), T('Uczniowie sami wybierają książki z listy', 'Students choose books from a list themselves')], 3, T('Publiczne zawstydzanie najsłabszych demotywuje i krzywdzi.', 'Publicly shaming the weakest demotivates and hurts.'), { fix: T('Ranking postępu własnego (np. „przeczytałeś o 2 książki więcej niż w zeszłym miesiącu”) albo cele klasowe.', 'Personal progress (e.g. “2 more books than last month”) or class goals.') }),
        PROJ(3, T('Zaprojektuj <b>gamifikację</b> dowolnej codziennej czynności (np. sprzątania pokoju, nauki do sprawdzianu).', 'Design <b>gamification</b> for an everyday activity (e.g. tidying your room, studying for a test).'), [[T('Czynność i cel', 'The activity and the goal'), 10, ''], [T('Elementy gry, które dodasz (min. 3) i dlaczego', 'Game elements you will add (at least 3) and why'), 30, ''], [T('Jak wspierasz autonomię, kompetencję i więź?', 'How do you support autonomy, competence and relatedness?'), 20, '']], [T('Mój system nie zawstydza nikogo.', 'My system shames no one.'), T('Pomyślałem/am, co się stanie, gdy nagrody znikną.', 'I thought about what happens when rewards stop.')]),
      ],
    }),
    LES('gatunki', T('Rodzaje gier i ich charakterystyka', 'Game genres and their features'), {
      theory: T(`
${KAPI('RPG, FPS, roguelike, soulslike, metroidvania… Gatunki gier to jak półki w bibliotece – pomagają graczom znaleźć to, co lubią, a twórcom opisać i sprzedać swoją grę.')}
<h2>Skąd się biorą gatunki?</h2>
<p>Gatunek to <b>zbiór konwencji</b> – treści, mechanik i oczekiwań, które rozumieją zarówno twórcy, jak i gracze. Etykiety gatunkowe powstają w „negocjacji” między nimi (Dominic Arsenault). Czasem gatunek rodzi się z jednej gry: po „Dark Souls” mówimy o <b>soulslike’ach</b>, po „Rogue” – o <b>roguelike’ach</b> („rogalikach”), a po „Metroidzie” i „Castlevanii” – o <b>metroidvaniach</b>. Takie oddolne nazwy to <b>folksonomia</b>.</p>
<h2>Trzy sposoby dzielenia gier</h2>
${CARDS([
  ['🎯', 'Gatunki funkcjonalne', '<b>Po co</b> gramy: rozrywka i relacje, gry edukacyjne, biznesowe, poważne.'],
  ['🕹️', 'Gatunki ludyczne', '<b>Co robi</b> gracz: zręczność, logika, rozwój postaci, planowanie, realizm.'],
  ['🎨', 'Gatunki tematyczne', '<b>W co</b> ubieramy grę: fantasy, cyberpunk, postapo, space opera, horror kosmiczny, solarpunk…'],
], 3)}
<h2>Główne gatunki ludyczne</h2>
${TABLE(['Rodzina', 'Co się liczy', 'Przykłady podgatunków'], [
  ['⚔️ Akcji', 'refleks, koordynacja', 'strzelanki (FPS, TPS), bijatyki, platformówki, gry rytmiczne'],
  ['🧭 Przygodowe', 'eksploracja, logika, fabuła', 'point-and-click, przygodowe narracyjne, escape room'],
  ['🧙 RPG', 'rozwój postaci, wybory', 'action RPG, CRPG, JRPG, MMORPG'],
  ['♟️ Strategiczne', 'planowanie, zasoby', 'RTS (czas rzeczywisty), turowe (TBS), 4X, city builder, tower defense'],
  ['✈️ Symulatory', 'realizm odwzorowania', 'symulatory lotu, jazdy, farmy, życia, zarządzania'],
  ['🧩 Logiczne', 'myślenie, wzorce', 'puzzle, match-3, sokoban'],
  ['⚽ Sportowe i wyścigi', 'rywalizacja, umiejętności', 'piłka nożna, kolarstwo, rajdy, arcade racing'],
  ['💀 Survival i horror', 'przetrwanie, napięcie', 'survival crafting, survival horror'],
])}
<p>Gatunki często się <b>łączą</b> (action-adventure, RPG z elementami strategii) – o tym w kolejnym dziale. Ważne są też podziały wg <b>perspektywy</b> (pierwsza osoba, trzecia osoba, z góry, z boku, izometria), <b>liczby graczy</b> (single, co-op, PvP, MMO) i <b>stylu</b> (casual, hardcore).</p>
${DEMO('loops')}
${TIP('Określając gatunek swojej gry, myślisz o graczach: czego oczekują fani platformówek? Spełnij część konwencji, a w jednej rzeczy zaskocz.')}
${KEY('Gatunek to umowa między twórcą a graczem. Znając konwencje, łatwiej <b>zaprojektować</b>, <b>opisać</b> i <b>wypromować</b> grę.')}
${SRC(`${GB1}, rozdz. 2 „Gatunki, typy, rodziny”; ${T3G}, rozdz. 3 „Atlas gier – gatunki i konwencje”.`)}`,
      `${KAPI('RPG, FPS, roguelike, soulslike, metroidvania… Game genres are like library shelves – they help players find what they like and creators describe and sell their game.')}
<h2>Where do genres come from?</h2>
<p>A genre is <b>a set of conventions</b> – content, mechanics and expectations understood by both creators and players. Genre labels emerge from a “negotiation” between them (Dominic Arsenault). Sometimes a genre is born from one game: after “Dark Souls” we say <b>soulslike</b>, after “Rogue” – <b>roguelike</b>, after “Metroid” and “Castlevania” – <b>metroidvania</b>. Such bottom-up names are called <b>folksonomy</b>.</p>
<h2>Three ways to split games</h2>
${CARDS([
  ['🎯', 'Functional genres', '<b>Why</b> we play: entertainment and relationships, educational, business, serious games.'],
  ['🕹️', 'Ludic genres', '<b>What</b> the player does: dexterity, logic, character growth, planning, realism.'],
  ['🎨', 'Thematic genres', '<b>What we dress the game in</b>: fantasy, cyberpunk, post-apo, space opera, cosmic horror, solarpunk…'],
], 3)}
<h2>Main ludic genres</h2>
${TABLE(['Family', 'What matters', 'Subgenre examples'], [
  ['⚔️ Action', 'reflexes, coordination', 'shooters (FPS, TPS), fighting games, platformers, rhythm games'],
  ['🧭 Adventure', 'exploration, logic, story', 'point-and-click, narrative adventures, escape rooms'],
  ['🧙 RPG', 'character growth, choices', 'action RPG, CRPG, JRPG, MMORPG'],
  ['♟️ Strategy', 'planning, resources', 'RTS (real time), turn-based (TBS), 4X, city builder, tower defense'],
  ['✈️ Simulation', 'realism', 'flight, driving, farming, life, management sims'],
  ['🧩 Puzzle', 'thinking, patterns', 'puzzle, match-3, sokoban'],
  ['⚽ Sports and racing', 'competition, skill', 'football, cycling, rally, arcade racing'],
  ['💀 Survival and horror', 'survival, tension', 'survival crafting, survival horror'],
])}
<p>Genres often <b>mix</b> (action-adventure, RPG with strategy) – next chapter. Games are also split by <b>perspective</b> (first person, third person, top-down, side view, isometric), <b>player count</b> (single, co-op, PvP, MMO) and <b>style</b> (casual, hardcore).</p>
${DEMO('loops')}
${TIP('When choosing your game’s genre, think of players: what do platformer fans expect? Meet some conventions and surprise them in one thing.')}
${KEY('A genre is a contract between creator and player. Knowing conventions makes it easier to <b>design</b>, <b>describe</b> and <b>promote</b> a game.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 2; Turniej Trojgamiczny 2025/26 compendium, ch. 3.')}`),
      tasks: [
        QZ(1, T('Co oznacza skrót <b>FPS</b> w nazwie gatunku?', 'What does <b>FPS</b> mean as a genre?'), [T('strzelanka z perspektywy pierwszej osoby', 'first-person shooter'), T('liczba klatek na sekundę', 'frames per second'), T('szybka gra strategiczna', 'a fast strategy game'), T('gra fabularna dla wielu graczy', 'a multiplayer role-playing game')], T('First Person Shooter. (FPS to też frames per second, ale nie jako gatunek.)', 'First Person Shooter. (FPS also means frames per second, but not as a genre.)')),
        QZ(1, T('Od której gry pochodzi nazwa „soulslike”?', 'Which game gave its name to “soulslike”?'), ['Dark Souls', 'Minecraft', 'Tetris', 'The Sims'], T('Gatunki czasem rodzą się z jednego tytułu.', 'Genres are sometimes born from one title.')),
        MATCH(1, T('Połącz rodzinę gier z tym, co w niej najważniejsze.', 'Match the genre family with what matters most.'), [[T('akcji', 'action'), T('refleks i koordynacja', 'reflexes and coordination')], [T('strategiczne', 'strategy'), T('planowanie i zarządzanie zasobami', 'planning and resources')], ['RPG', T('rozwój postaci i wybory', 'character growth and choices')], [T('symulatory', 'simulation'), T('realistyczne odwzorowanie', 'realistic representation')]], T('Gatunki ludyczne opisują, co robi gracz.', 'Ludic genres describe what the player does.')),
        CAT(2, T('Który to podział gatunków?', 'Which genre division is it?'), [T('funkcjonalny', 'functional'), T('ludyczny', 'ludic'), T('tematyczny', 'thematic')], [[T('gra edukacyjna', 'educational game'), 0], [T('gra biznesowa', 'business game'), 0], ['RTS', 1], [T('platformówka', 'platformer'), 1], ['cyberpunk', 2], ['space opera', 2]], T('Po co, co robimy, w co ubieramy.', 'Why, what we do, what it is dressed in.')),
        MATCH(2, T('Połącz grę z gatunkiem.', 'Match the game with the genre.'), [['Tetris', T('logiczna', 'puzzle')], ['Stardew Valley', T('symulator farmy', 'farming sim')], ['Hollow Knight', 'metroidvania'], ['Hades', 'roguelike']], T('Klasyczne przykłady gatunków.', 'Classic genre examples.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Gatunek to zbiór konwencji rozumianych przez twórców i graczy.', 'A genre is a set of conventions understood by creators and players.'), true], [T('Gra może należeć tylko do jednego gatunku.', 'A game can belong to only one genre.'), false], [T('RTS to strategia w czasie rzeczywistym.', 'RTS is real-time strategy.'), true], [T('„Folksonomia” to oficjalny podział gier ustalony przez rząd.', '“Folksonomy” is an official government game classification.'), false]], T('Gatunki się mieszają, a folksonomia to nazwy tworzone oddolnie przez ludzi.', 'Genres mix; folksonomy means names made by people.')),
        MS(2, T('Które gatunki zaliczysz do rodziny strategicznej?', 'Which genres belong to the strategy family?'), ['RTS', '4X', 'tower defense', 'city builder'], [T('bijatyka', 'fighting game'), 'match-3'], T('Planowanie i zasoby to wspólny mianownik.', 'Planning and resources are the common ground.')),
        ORD(3, T('Ułóż gatunki od najbardziej „zręcznościowego” do najbardziej „namysłowego”.', 'Order genres from the most “reflex” to the most “thoughtful”.'), [T('bijatyka', 'fighting game'), T('platformówka', 'platformer'), T('RPG akcji', 'action RPG'), T('strategia turowa', 'turn-based strategy')], T('Bijatyka wymaga ułamków sekund, strategia turowa daje dowolny czas.', 'Fighting needs split seconds, turn-based strategy gives unlimited time.')),
        QZ(3, T('Projektujesz roguelike. Której konwencji gracze będą się najbardziej spodziewać?', 'You design a roguelike. Which convention will players expect most?'), [T('losowo generowanych poziomów i trwałej śmierci (zaczynasz od nowa)', 'procedural levels and permadeath (you start over)'), T('jednego, liniowego poziomu bez porażki', 'one linear level without failure'), T('braku jakiejkolwiek losowości', 'no randomness at all'), T('stałego zapisu przed każdym pokojem', 'saving before every room')], T('Losowość i permadeath to rdzeń gatunku.', 'Randomness and permadeath are the core.')),
        PROJ(3, T('Wybierz ulubioną grę i opisz jej <b>gatunki</b> trzema sposobami.', 'Pick a favourite game and describe its <b>genres</b> in three ways.'), [[T('Tytuł i gatunek ludyczny (co robi gracz?)', 'Title and ludic genre (what does the player do?)'), 12, ''], [T('Gatunek tematyczny (w co ubrana jest gra?)', 'Thematic genre (what is it dressed in?)'), 8, ''], [T('Gatunek funkcjonalny (po co gramy?)', 'Functional genre (why do we play?)'), 8, ''], [T('Jedna konwencja, którą gra spełnia, i jedna, którą łamie', 'One convention the game keeps and one it breaks'), 15, '']], [T('Użyłem/am nazw z lekcji.', 'I used names from the lesson.'), T('Podałem/am konkretny przykład z gry.', 'I gave a concrete example from the game.')]),
      ],
    }),
  ],
});

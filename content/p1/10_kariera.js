// P1 · 10: Portfolio w gamedevie; analiza sukcesów i porażek studiów; najczęstsze trudności
CH({
  id: 'kariera', icon: { neutral: '🏆', archeolog: '🏆', astronauta: '🏅', cukiernik: '🏆' },
  name: { neutral: T('Portfolio, lekcje i pułapki', 'Portfolio, lessons and pitfalls'), archeolog: T('Gablota ze skarbami', 'The treasure cabinet'), astronauta: T('Raport z misji', 'Mission report'), cukiernik: T('Witryna cukierni', 'The bakery window') },
  topic: T('Portfolio: co pokazać, jak opisać swoją rolę, gdzie publikować (itch.io, ArtStation, GitHub), błędy; studia gier: sukcesy i porażki (Minecraft, Stardew Valley, Wiedźmin 3, Cyberpunk 2077, No Man’s Sky, Among Us, Anthem, Concord, E.T.) i wnioski; najczęstsze trudności: zakres, motywacja, perfekcjonizm, zespół, testy, technologia', 'Portfolio: what to show, describing your role, where to publish (itch.io, ArtStation, GitHub), mistakes; studios: successes and failures (Minecraft, Stardew Valley, The Witcher 3, Cyberpunk 2077, No Man’s Sky, Among Us, Anthem, Concord, E.T.) and lessons; common difficulties: scope, motivation, perfectionism, team, testing, tech'),
  ek: ['1.2', '4.3', '4.4'],
  lessons: [
    LES('portfolio', T('Konstruowanie portfolio w gamedevie', 'Building a game dev portfolio'), {
      theory: T(`
${KAPI('W gamedevie częściej niż „gdzie studiowałeś?” usłyszysz: <b>„pokaż, co zrobiłeś”</b>. Portfolio to Twoja wizytówka – a najlepsze zaczyna się od małych, skończonych projektów.')}
<h2>Co powinno być w portfolio?</h2>
${CARDS([
  ['⭐', '3–5 najlepszych prac', 'Jakość, nie ilość. Jedna słaba praca obniża ocenę całości – lepiej ją usunąć.'],
  ['🙋', 'Twoja rola', 'W projektach zespołowych napisz dokładnie, co zrobiłeś Ty: „zaprojektowałem 3 poziomy i system kluczy”.'],
  ['🔁', 'Proces', 'Szkice, wersje, testy i wnioski – rekrutera interesuje sposób myślenia, nie tylko efekt.'],
  ['🎬', 'Krótkie filmy i GIF-y', 'Kilkanaście sekund rozgrywki mówi więcej niż długi opis.'],
  ['🕹️', 'Grywalne wersje', 'Link do gry w przeglądarce (itch.io) – ktoś może zagrać w minutę.'],
  ['📄', 'CV i kontakt', 'Krótkie CV, umiejętności, narzędzia, łatwy kontakt.'],
])}
<h2>Portfolio według roli</h2>
${TABLE(['Rola', 'Co pokazać', 'Gdzie publikować'], [
  ['game / level designer', 'grywalne prototypy, dokumenty GDD, plany poziomów, analizy gier, balans w arkuszach', 'itch.io, własna strona, PDF'],
  ['programista', 'kod z opisem, systemy (AI, sterowanie), małe gry, rozwiązane problemy', 'GitHub, itch.io'],
  ['grafik 2D/3D', 'koncepty, postacie, otoczenia, siatki modeli, tekstury, proces', 'ArtStation, Behance'],
  ['dźwiękowiec / kompozytor', 'nagrania przed i po, muzyka adaptacyjna, efekty do scen', 'SoundCloud, własna strona'],
  ['tester QA', 'przykładowe raporty błędów, plany testów, analiza gry', 'PDF, własna strona'],
])}
<h2>Jak zdobyć materiał?</h2>
<ul>
<li><b>Game jamy</b> – w 48 godzin powstaje skończona gra do portfolio.</li>
<li><b>Mini-projekty</b> – „jedna mechanika, jeden poziom, dopracowane”.</li>
<li><b>Rozbiór i ulepszenie</b> – analiza istniejącej gry i propozycja zmian (świetne dla designerów).</li>
<li><b>Konkursy</b> – np. dla uczniów i studentów; wyróżnienie to mocny punkt CV.</li>
</ul>
${WARN('Najczęstsze błędy: niedziałające linki, brak opisu roli, same niedokończone projekty, cudze assety bez podania autorów, portfolio „na zaś” z 30 przeciętnymi pracami.')}
${KEY('Portfolio to <b>kilka najlepszych, skończonych prac</b> z opisem Twojej roli i procesu, dopasowanych do stanowiska, o które się starasz – łatwo dostępnych w internecie.')}
${SRC(`${T3G}, rozdz. 5.5 (ścieżki kariery), 7 (zawody) i 8.3 (game jamy); ${GB1Z} i ${GB2Z} – ćwiczenia projektowe jako materiał do portfolio.`)}`,
      `${KAPI('In game dev you will hear “show me what you made” more often than “where did you study?”. A portfolio is your business card – and the best starts with small, finished projects.')}
<h2>What should a portfolio contain?</h2>
${CARDS([
  ['⭐', '3–5 best works', 'Quality, not quantity. One weak piece lowers the whole – better remove it.'],
  ['🙋', 'Your role', 'In team projects say exactly what you did: “I designed 3 levels and the key system”.'],
  ['🔁', 'Process', 'Sketches, versions, tests and lessons – recruiters care about thinking, not only results.'],
  ['🎬', 'Short videos and GIFs', 'A dozen seconds of gameplay say more than a long description.'],
  ['🕹️', 'Playable builds', 'A browser link (itch.io) – someone can play in a minute.'],
  ['📄', 'CV and contact', 'A short CV, skills, tools, easy contact.'],
])}
<h2>Portfolio by role</h2>
${TABLE(['Role', 'What to show', 'Where to publish'], [
  ['game / level designer', 'playable prototypes, GDDs, level plans, game analyses, balance spreadsheets', 'itch.io, own site, PDF'],
  ['programmer', 'code with notes, systems (AI, controls), small games, solved problems', 'GitHub, itch.io'],
  ['2D/3D artist', 'concepts, characters, environments, wireframes, textures, process', 'ArtStation, Behance'],
  ['sound designer / composer', 'before/after recordings, adaptive music, effects for scenes', 'SoundCloud, own site'],
  ['QA tester', 'sample bug reports, test plans, game analysis', 'PDF, own site'],
])}
<h2>How to get material?</h2>
<ul>
<li><b>Game jams</b> – a finished portfolio game in 48 hours.</li>
<li><b>Mini projects</b> – “one mechanic, one level, polished”.</li>
<li><b>Teardown and redesign</b> – analyse an existing game and propose changes (great for designers).</li>
<li><b>Competitions</b> – e.g. for students; an award is a strong CV point.</li>
</ul>
${WARN('Common mistakes: broken links, no role description, only unfinished projects, others’ assets without credit, a “just in case” portfolio of 30 average pieces.')}
${KEY('A portfolio is <b>a few best, finished works</b> with your role and process described, tailored to the job you want – easy to access online.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 5.5, 7 and 8.3; Gamebook workbooks – design exercises as portfolio material.')}`),
      tasks: [
        QZ(1, T('Ile prac najlepiej pokazać w portfolio początkującego twórcy?', 'How many works should a beginner’s portfolio show?'), [T('3–5 najlepszych', 'the best 3–5'), T('wszystkie, jakie się zrobiło', 'everything ever made'), T('jedną niedokończoną', 'one unfinished one'), T('żadnej – wystarczy CV', 'none – a CV is enough')], T('Jakość wygrywa z ilością.', 'Quality beats quantity.')),
        MATCH(1, T('Połącz rolę z typowym miejscem publikacji portfolio.', 'Match the role with a typical portfolio site.'), [[T('programista', 'programmer'), 'GitHub'], [T('grafik 3D', '3D artist'), 'ArtStation'], [T('game designer', 'game designer'), T('itch.io (grywalne prototypy)', 'itch.io (playable prototypes)')], [T('kompozytor', 'composer'), 'SoundCloud']], T('Każda branżowa rola ma swoje serwisy.', 'Each role has its own sites.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('W projekcie zespołowym warto opisać swoją dokładną rolę.', 'In a team project, describe your exact role.'), true], [T('Niedziałający link nie ma znaczenia.', 'A broken link does not matter.'), false], [T('Gra z game jamu może trafić do portfolio.', 'A game jam game can go into a portfolio.'), true], [T('Pokazanie procesu (szkiców, wersji) to strata miejsca.', 'Showing the process (sketches, versions) wastes space.'), false]], T('Rola i proces pokazują, jak myślisz.', 'Role and process show how you think.')),
        CAT(2, T('Co pasuje do portfolio designera, a co programisty?', 'What fits a designer’s portfolio and what a programmer’s?'), [T('designer', 'designer'), T('programista', 'programmer')], [[T('plan poziomu z opisem tempa', 'a level plan with pacing notes'), 0], [T('arkusz balansu broni', 'a weapon balance spreadsheet'), 0], [T('analiza pętli rozgrywki znanej gry', 'a core loop analysis of a known game'), 0], [T('repozytorium z systemem AI przeciwników', 'a repo with an enemy AI system'), 1], [T('opis rozwiązanego problemu z wydajnością', 'a write-up of a solved performance problem'), 1]], T('Designer pokazuje decyzje projektowe, programista – kod i systemy.', 'Designers show design decisions, programmers code and systems.')),
        MS(2, T('Co powinien zawierać opis projektu w portfolio?', 'What should a portfolio project description contain?'), [T('Twoja rola i zadania', 'your role and tasks'), T('narzędzia i czas realizacji', 'tools and duration'), T('czego się nauczyłeś/aś', 'what you learnt')], [T('lista gier, w które grasz', 'a list of games you play'), T('ocena kolegów z zespołu', 'judging teammates')], T('Konkrety o Twojej pracy.', 'Specifics about your work.')),
        ORD(2, T('Ułóż kroki budowania pierwszego portfolio.', 'Order the steps of building a first portfolio.'), [T('wybierz rolę, o którą się starasz', 'choose the role you are aiming for'), T('zrób 2–3 małe, skończone projekty', 'make 2–3 small finished projects'), T('wybierz najlepsze i opisz swoją rolę', 'pick the best and describe your role'), T('opublikuj z działającymi linkami i filmami', 'publish with working links and videos'), T('poproś kogoś o opinię i popraw', 'ask for feedback and improve')], T('Najpierw cel, potem prace, potem prezentacja.', 'Goal first, then works, then presentation.')),
        QZ(2, T('Co najlepiej pokazuje umiejętności <b>level designera</b>?', 'What best shows a <b>level designer’s</b> skills?'), [T('grywalny poziom z planem i opisem decyzji', 'a playable level with a plan and design notes'), T('lista ulubionych gier', 'a list of favourite games'), T('certyfikat z kursu Excela', 'an Excel course certificate'), T('zrzut ekranu menu', 'a menu screenshot')], T('Rekruter chce zagrać i zrozumieć Twoje decyzje.', 'Recruiters want to play and understand your choices.')),
        ERR(3, T('Wpis w portfolio ma jeden problem. Kliknij go.', 'A portfolio entry has one problem. Click it.'), [T('„Kapi Run” – platformówka 2D, game jam 48 h, zespół 3 osób', '“Kapi Run” – 2D platformer, 48 h game jam, team of 3'), T('Moja rola: projekt 3 poziomów, system checkpointów, balans trudności', 'My role: designed 3 levels, the checkpoint system, difficulty balance'), T('Narzędzia: Godot 4, Aseprite, Trello', 'Tools: Godot 4, Aseprite, Trello'), T('Grafika: postacie pobrane z internetu, autor nieznany', 'Art: characters downloaded from the internet, author unknown'), T('Link do gry w przeglądarce i 20-sekundowy film', 'Link to the browser build and a 20-second video')], 3, T('Assety bez autora i licencji to problem prawny i etyczny.', 'Assets without author and licence are a legal and ethical problem.'), { fix: T('Podać autora i licencję (np. „Kenney, CC0”) albo użyć własnych grafik.', 'Credit author and licence (e.g. “Kenney, CC0”) or use your own art.') }),
        QZ(3, T('Masz 12 prac: 4 świetne, 8 przeciętnych. Co zrobić?', 'You have 12 works: 4 great, 8 average. What do you do?'), [T('pokazać 4 najlepsze', 'show the best 4'), T('pokazać wszystkie 12', 'show all 12'), T('pokazać 8 przeciętnych dla różnorodności', 'show the 8 average for variety'), T('nic nie pokazywać', 'show nothing')], T('Portfolio ocenia się po najsłabszej pracy.', 'Portfolios are judged by the weakest piece.')),
        PROJ(3, T('Zaplanuj swoje <b>pierwsze portfolio</b>.', 'Plan your <b>first portfolio</b>.'), [[T('Rola, o którą chcesz się starać', 'The role you aim for'), 5, ''], [T('Trzy projekty, które zrobisz lub masz – z opisem Twojej roli', 'Three projects you have or will make – with your role'), 35, ''], [T('Gdzie opublikujesz i jak pokażesz proces?', 'Where will you publish and how will you show process?'), 15, '']], [T('Projekty pasują do wybranej roli.', 'The projects fit the chosen role.'), T('Przynajmniej jeden projekt będzie grywalny.', 'At least one project is playable.'), T('Wszystkie assety mają legalne źródło.', 'All assets have a legal source.')]),
      ],
    }),
    LES('studia', T('Analiza sukcesów i porażek wybranych studiów gier', 'Successes and failures of selected game studios'), {
      theory: T(`
${KAPI('Historia gier to kopalnia lekcji! Jedne studia z garażu podbiły świat, inne wydały miliony i… poniosły porażkę. Przyjrzyjmy się, <b>dlaczego</b>.')}
<h2>Sukcesy</h2>
${TABLE(['Gra / studio', 'Co się stało', 'Lekcja'], [
  ['Minecraft (Mojang)', 'Gra jednej osoby, rozwijana publicznie razem z graczami od pierwszych wersji (2009); w 2014 r. Microsoft kupił Mojang za 2,5 mld dolarów.', 'prosty, otwarty rdzeń + społeczność tworząca treści'],
  ['Stardew Valley (ConcernedApe)', 'Eric Barone przez ok. 4 lata sam tworzył kod, grafikę i muzykę; premiera 2016 i wieloletnie darmowe aktualizacje.', 'pasja, skupienie na jednym doświadczeniu, szacunek do graczy'],
  ['Wiedźmin 3 (CD Projekt RED)', '2015: bogaty świat, questy z wyborami, darmowe DLC na start i dwa duże dodatki.', 'jakość treści i uczciwe dodatki budują markę'],
  ['Among Us (Innersloth)', 'Premiera 2018 bez echa; w 2020 r. eksplozja popularności dzięki streamerom.', 'gra społeczna + streamowanie; czasem trzeba czasu i szczęścia'],
  ['Frostpunk, This War of Mine (11 bit studios)', 'Gry „z sensem” – moralne wybory w trudnych warunkach, nagrody na całym świecie.', 'wyrazista wizja i specjalizacja'],
  ['Manor Lords (Slavic Magic)', 'Projekt głównie jednej osoby; w 2024 r. we wczesnym dostępie trafia na szczyty list sprzedaży.', 'nisza + autentyczność + długa praca'],
])}
<h2>Porażki i kryzysy</h2>
${TABLE(['Gra / studio', 'Co poszło nie tak', 'Lekcja'], [
  ['E.T. (Atari, 1982)', 'Gra zrobiona w kilka tygodni pod święta; symbol kryzysu, który doprowadził do krachu rynku w 1983 r.', 'pośpiech zabija jakość'],
  ['No Man’s Sky (Hello Games)', '2016: obietnice niespełnione na premierze; studio latami wydawało darmowe aktualizacje i odzyskało zaufanie.', 'nie obiecuj za dużo; ciężka praca może naprawić reputację'],
  ['Cyberpunk 2077 (CD Projekt RED)', 'Premiera 2020 z błędami, zwłaszcza na starszych konsolach; gra czasowo zniknęła z PlayStation Store. Lata łatek i dodatek Phantom Liberty (2023) odbudowały opinię.', 'testy na wszystkich platformach, uczciwa komunikacja, crunch nie rozwiązuje problemów'],
  ['Anthem (BioWare, 2019)', 'Rozbudowana gra-usługa bez jasnej wizji rozgrywki; planowana przebudowa została w 2021 r. anulowana.', 'najpierw rdzeń zabawy, potem usługa'],
  ['Concord (Sony, 2024)', 'Droga strzelanka drużynowa na zatłoczonym rynku; wyłączona ok. dwa tygodnie po premierze.', 'znaj rynek i grupę docelową, wyróżnij się'],
])}
<h2>Wspólne wnioski</h2>
${CARDS([
  ['🎯', 'Wizja i rdzeń', 'Gry, które się udały, mają jasny, zabawny rdzeń.'],
  ['🧪', 'Testy', 'Wiele porażek to brak testów na prawdziwych graczach i platformach.'],
  ['🗣️', 'Uczciwa komunikacja', 'Obietnice bez pokrycia niszczą zaufanie.'],
  ['🧑‍🤝‍🧑', 'Ludzie', 'Crunch i wypalenie obniżają jakość i niszczą zespoły.'],
  ['📈', 'Rynek', 'Trzeba wiedzieć, dla kogo i przeciw komu wydajemy grę.'],
  ['🔄', 'Wsparcie po premierze', 'Aktualizacje potrafią uratować grę i zbudować lojalność.'],
])}
${KEY('Sukces rzadko jest przypadkiem: to <b>jasna wizja, testy, uczciwość wobec graczy i dbanie o zespół</b>. Porażki uczą, że pośpiech, przesadne obietnice i brak rdzenia zabawy kosztują najwięcej.')}
${SRC(`${T3G}, rozdz. 1 (polskie sukcesy), 2.6 (gry jako usługa) i 5 (Manor Lords, 11 bit studios, Bloober Team); publicznie dostępne informacje o premierach wymienionych gier.`)}`,
      `${KAPI('Game history is a goldmine of lessons! Some studios went from a garage to world fame, others spent millions and… failed. Let’s see <b>why</b>.')}
<h2>Successes</h2>
${TABLE(['Game / studio', 'What happened', 'Lesson'], [
  ['Minecraft (Mojang)', 'A one-person game developed publicly with players from its first versions (2009); in 2014 Microsoft bought Mojang for 2.5 billion dollars.', 'a simple open core + a content-creating community'],
  ['Stardew Valley (ConcernedApe)', 'Eric Barone spent about 4 years making code, art and music alone; launched 2016 with years of free updates.', 'passion, focus on one experience, respect for players'],
  ['The Witcher 3 (CD Projekt RED)', '2015: a rich world, quests with choices, free launch DLC and two big expansions.', 'quality content and fair add-ons build a brand'],
  ['Among Us (Innersloth)', 'Launched quietly in 2018; exploded in 2020 thanks to streamers.', 'a social game + streaming; sometimes it takes time and luck'],
  ['Frostpunk, This War of Mine (11 bit studios)', 'Meaningful games – moral choices in hard conditions, awards worldwide.', 'a strong vision and specialisation'],
  ['Manor Lords (Slavic Magic)', 'Mostly one person’s project; in 2024 it topped sales charts in Early Access.', 'a niche + authenticity + long work'],
])}
<h2>Failures and crises</h2>
${TABLE(['Game / studio', 'What went wrong', 'Lesson'], [
  ['E.T. (Atari, 1982)', 'Made in a few weeks for Christmas; a symbol of the crisis leading to the 1983 crash.', 'rushing kills quality'],
  ['No Man’s Sky (Hello Games)', '2016: promises unmet at launch; the studio released free updates for years and regained trust.', 'do not overpromise; hard work can repair a reputation'],
  ['Cyberpunk 2077 (CD Projekt RED)', 'Launched in 2020 with bugs, especially on older consoles; temporarily removed from the PlayStation Store. Years of patches and Phantom Liberty (2023) rebuilt its image.', 'test on all platforms, communicate honestly, crunch does not fix problems'],
  ['Anthem (BioWare, 2019)', 'A big live-service game without a clear gameplay vision; a planned overhaul was cancelled in 2021.', 'core fun first, the service later'],
  ['Concord (Sony, 2024)', 'An expensive team shooter in a crowded market; shut down about two weeks after launch.', 'know the market and audience, stand out'],
])}
<h2>Common lessons</h2>
${CARDS([
  ['🎯', 'Vision and core', 'Successful games have a clear, fun core.'],
  ['🧪', 'Testing', 'Many failures come from too little testing with real players and platforms.'],
  ['🗣️', 'Honest communication', 'Empty promises destroy trust.'],
  ['🧑‍🤝‍🧑', 'People', 'Crunch and burnout lower quality and break teams.'],
  ['📈', 'The market', 'Know who you release for and who you compete with.'],
  ['🔄', 'Post-launch support', 'Updates can save a game and build loyalty.'],
])}
${KEY('Success is rarely luck: it is <b>a clear vision, testing, honesty with players and care for the team</b>. Failures teach that rushing, overpromising and a missing fun core cost the most.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 1, 2.6 and 5; publicly available information about the releases mentioned.')}`),
      tasks: [
        QZ(1, T('Kto stworzył „Stardew Valley”?', 'Who made “Stardew Valley”?'), [T('Eric Barone (ConcernedApe), praktycznie w pojedynkę', 'Eric Barone (ConcernedApe), practically alone'), T('zespół 500 osób z Japonii', 'a 500-person team from Japan'), 'CD Projekt RED', 'Ubisoft'], T('Przykład sukcesu jednego twórcy.', 'An example of a solo success.')),
        QZ(1, T('Która gra stała się symbolem kryzysu przed krachem rynku gier w 1983 r.?', 'Which game became a symbol of the crisis before the 1983 crash?'), [T('E.T. (Atari)', 'E.T. (Atari)'), 'Minecraft', 'Tetris', 'Among Us'], T('Zrobiona w kilka tygodni pod święta.', 'Made in a few weeks for Christmas.')),
        MATCH(1, T('Połącz grę z lekcją, jaką daje.', 'Match the game with its lesson.'), [['No Man’s Sky', T('nie obiecuj za dużo, ale wytrwała praca może naprawić reputację', 'do not overpromise, but persistent work can repair a reputation')], ['Among Us', T('gra społeczna może eksplodować dzięki streamerom', 'a social game can explode thanks to streamers')], ['Minecraft', T('prosty rdzeń i społeczność tworząca treści', 'a simple core and a content-creating community')], ['Anthem', T('najpierw rdzeń zabawy, potem usługa', 'core fun first, the service later')]], T('Każda historia uczy czegoś innego.', 'Each story teaches something different.')),
        ORD(2, T('Ułóż wydarzenia w historii „Cyberpunka 2077”.', 'Order events in the “Cyberpunk 2077” story.'), [T('zapowiedź i wielkie oczekiwania', 'announcement and huge expectations'), T('premiera z błędami (2020)', 'buggy launch (2020)'), T('gra czasowo usunięta z PlayStation Store', 'temporarily removed from the PlayStation Store'), T('seria łatek i poprawek', 'a series of patches'), T('dodatek Phantom Liberty (2023)', 'the Phantom Liberty expansion (2023)')], T('Od kryzysu do odbudowy.', 'From crisis to recovery.')),
        CAT(2, T('Czynnik sukcesu czy porażki?', 'A success or failure factor?'), [T('sprzyja sukcesowi', 'helps success'), T('prowadzi do porażki', 'leads to failure')], [[T('testy na wszystkich platformach', 'testing on all platforms'), 0], [T('darmowe aktualizacje po premierze', 'free post-launch updates'), 0], [T('jasna, wyrazista wizja', 'a clear, strong vision'), 0], [T('obietnice bez pokrycia', 'empty promises'), 1], [T('produkcja w pośpiechu pod termin', 'rushed production for a deadline'), 1], [T('kopiowanie modnego gatunku bez wyróżnika', 'copying a trendy genre without a hook'), 1]], T('Wnioski z wielu historii.', 'Lessons from many stories.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Microsoft kupił Mojang, twórców Minecrafta.', 'Microsoft bought Mojang, the makers of Minecraft.'), true], [T('Among Us od razu po premierze w 2018 r. był światowym hitem.', 'Among Us was a global hit right at its 2018 launch.'), false], [T('Wiedźmin 3 dostał darmowe DLC i dwa duże dodatki.', 'The Witcher 3 got free DLC and two big expansions.'), true], [T('Crunch zawsze rozwiązuje problemy z jakością.', 'Crunch always fixes quality problems.'), false]], T('Among Us wybił się w 2020 r.; crunch szkodzi.', 'Among Us broke out in 2020; crunch harms.')),
        MS(2, T('Jakie wnioski płyną z premiery „No Man’s Sky”?', 'What lessons come from the “No Man’s Sky” launch?'), [T('nie obiecuj funkcji, których nie masz', 'do not promise features you lack'), T('wsparcie po premierze może odbudować zaufanie', 'post-launch support can rebuild trust'), T('komunikacja z graczami ma ogromne znaczenie', 'communication with players matters hugely')], [T('marketing powinien zawsze przesadzać', 'marketing should always exaggerate'), T('po złej premierze należy porzucić grę', 'after a bad launch, abandon the game')], T('Uczciwość i wytrwałość.', 'Honesty and persistence.')),
        QZ(3, T('Dlaczego strzelanka „Concord” mogła nie znaleźć graczy?', 'Why might the shooter “Concord” have failed to find players?'), [T('weszła na zatłoczony rynek bez wyraźnego wyróżnika', 'it entered a crowded market without a clear hook'), T('była grą tekstową', 'it was a text game'), T('była darmowa', 'it was free'), T('nie miała grafiki', 'it had no graphics')], T('Na zatłoczonym rynku trzeba czymś się wyróżnić.', 'A crowded market needs a hook.')),
        ERR(3, T('Analiza porażki ma jeden wniosek niezgodny z faktami z lekcji. Kliknij go.', 'A failure analysis has one conclusion contradicting the lesson. Click it.'), [T('E.T.: zbyt krótki czas produkcji obniżył jakość', 'E.T.: too short a production time lowered quality'), T('Cyberpunk 2077: zabrakło testów na starszych konsolach', 'Cyberpunk 2077: too little testing on older consoles'), T('No Man’s Sky: obietnice przed premierą przerosły grę', 'No Man’s Sky: pre-launch promises exceeded the game'), T('Wniosek: im więcej obiecasz w zwiastunie, tym lepiej', 'Conclusion: the more you promise in a trailer, the better'), T('Anthem: brakowało jasnej wizji rozgrywki', 'Anthem: a clear gameplay vision was missing')], 3, T('Historie z lekcji pokazują odwrotnie: przesadne obietnice niszczą zaufanie.', 'The lesson shows the opposite: overpromising destroys trust.'), { fix: T('„Wniosek: obiecuj tylko to, co już działa w grze”.', '“Conclusion: promise only what already works in the game”.') }),
        PROJ(3, T('Wybierz <b>jedną grę lub studio</b> (z lekcji albo własne) i przygotuj krótkie studium przypadku.', 'Pick <b>one game or studio</b> (from the lesson or your own) and write a short case study.'), [[T('Co się wydarzyło? (fakty, daty)', 'What happened? (facts, dates)'), 25, ''], [T('Dlaczego? – trzy przyczyny', 'Why? – three causes'), 25, ''], [T('Czego Ty się z tego uczysz jako twórca?', 'What do you learn as a creator?'), 15, '']], [T('Oddzieliłem/am fakty od opinii.', 'I separated facts from opinions.'), T('Sprawdziłem/am informacje w co najmniej dwóch źródłach.', 'I checked facts in at least two sources.')]),
      ],
    }),
    LES('trudnosci', T('Najczęstsze trudności podczas tworzenia gier', 'The most common difficulties in game making'), {
      theory: T(`
${KAPI('Każdy, kto zrobił choć jedną grę, zna te potwory: „Potwór Zakresu”, „Smok Perfekcjonizmu” i „Upiór Motywacji”. Dobra wiadomość: <b>na każdego jest sposób</b>!')}
<h2>Bestiariusz problemów</h2>
${TABLE(['Problem', 'Objawy', 'Lekarstwo'], [
  ['🐙 Rozrost zakresu (scope creep)', '„Dodajmy jeszcze konie, tryb online i 50 broni!”', 'MVP, lista MoSCoW, pytanie: czy to zrobi grę 2× lepszą?'],
  ['🐉 Perfekcjonizm', 'tygodnie nad jednym przyciskiem, nic nie jest „gotowe”', 'termin dla każdego zadania, „wystarczająco dobre” na etapie prototypu'],
  ['👻 Spadek motywacji', 'entuzjazm znika po kilku tygodniach', 'małe cele, widoczny postęp, świętowanie sukcesów, praca w zespole'],
  ['🧱 Za trudna technologia', 'wybrany silnik lub funkcja przerasta zespół', 'prototyp techniczny na początku, prostsze rozwiązania, gotowe narzędzia'],
  ['🎨 Niespójna grafika', 'każdy element w innym stylu', 'przewodnik stylu (art description), ograniczona paleta'],
  ['🐞 Lawina błędów', 'każda zmiana psuje coś innego', 'kontrola wersji, częste testy, sprzątanie kodu'],
  ['🙈 Brak testów', '„nam się podoba” – gracze nie rozumieją', 'playtesty od pierwszego prototypu'],
  ['⚔️ Konflikty w zespole', 'kłótnie, plotki, ciche dni', 'kontrakt zespołowy, rozmowa według schematu fakty – potrzeby – pytanie'],
  ['💾 Utrata pracy', '„dysk się zepsuł”', 'repozytorium i kopie w chmurze'],
  ['🔥 Wypalenie i crunch', 'zmęczenie, błędy, rezygnacja', 'realny plan, przerwy, cięcie zakresu zamiast nadgodzin'],
])}
<h2>Zasady przetrwania</h2>
${STEPS([
  ['🎯', 'Zacznij mało', 'Pierwsza gra powinna być malutka. Skończona mała gra uczy więcej niż porzucona wielka.'],
  ['📦', 'Szare pudełka najpierw', 'Mechanika musi bawić bez grafiki.'],
  ['🗓️', 'Planuj z zapasem', 'Wszystko trwa dłużej – dodawaj zapas czasu.'],
  ['🧪', 'Testuj co tydzień', 'Częste małe testy zamiast jednego wielkiego na końcu.'],
  ['🤝', 'Dbaj o ludzi', 'Doceniaj konkretnie, rozmawiaj o problemach od razu, zakładaj dobre intencje.'],
  ['🏁', 'Kończ', 'Lepiej wydać dopracowane MVP niż obiecywać grę marzeń.'],
])}
${DEMO('flow')}
${TIP('Metoda „trzech kroków do porozumienia” z kursu dla liderów: <b>fakty</b> (co się stało, bez ocen) → <b>potrzeby</b> (dlaczego to dla mnie ważne) → <b>pytanie</b> (jak to razem rozwiążemy?).')}
${KEY('Najczęstsze trudności to <b>zakres, perfekcjonizm, motywacja, technologia i zespół</b>. Wszystkie mają lekarstwa: MVP, plan z zapasem, testy, kontrola wersji i dobra komunikacja.')}
${SRC(`${T3G}, rozdz. 8.1–8.3 (szkielet i powłoka, scope creep, MVP, kryzys na jamie); ${URG} – karty „Trzy Kroki do Porozumienia”, „Detektyw Dobrych Intencji”, „Ściana Chwały”.`)}`,
      `${KAPI('Anyone who has made even one game knows these monsters: the “Scope Monster”, the “Perfection Dragon” and the “Motivation Ghost”. Good news: <b>each has a cure</b>!')}
<h2>A bestiary of problems</h2>
${TABLE(['Problem', 'Symptoms', 'Cure'], [
  ['🐙 Scope creep', '“Let’s add horses, online mode and 50 weapons!”', 'MVP, a MoSCoW list, ask: will it make the game twice as good?'],
  ['🐉 Perfectionism', 'weeks on one button, nothing is ever “done”', 'a deadline for each task, “good enough” at prototype stage'],
  ['👻 Falling motivation', 'enthusiasm fades after a few weeks', 'small goals, visible progress, celebrating wins, teamwork'],
  ['🧱 Tech too hard', 'the chosen engine or feature is beyond the team', 'a tech prototype early, simpler solutions, ready tools'],
  ['🎨 Inconsistent art', 'every element in a different style', 'a style guide (art description), a limited palette'],
  ['🐞 Bug avalanche', 'every change breaks something else', 'version control, frequent tests, code clean-up'],
  ['🙈 No testing', '“we like it” – players do not get it', 'playtests from the first prototype'],
  ['⚔️ Team conflicts', 'arguments, gossip, silent days', 'a team contract, talking via facts – needs – question'],
  ['💾 Lost work', '“the disk died”', 'a repository and cloud backups'],
  ['🔥 Burnout and crunch', 'fatigue, bugs, people quitting', 'a realistic plan, breaks, cutting scope instead of overtime'],
])}
<h2>Survival rules</h2>
${STEPS([
  ['🎯', 'Start small', 'Your first game should be tiny. A finished small game teaches more than an abandoned big one.'],
  ['📦', 'Grey boxes first', 'The mechanics must be fun without art.'],
  ['🗓️', 'Plan with buffer', 'Everything takes longer – add buffer time.'],
  ['🧪', 'Test weekly', 'Frequent small tests instead of one big one at the end.'],
  ['🤝', 'Care for people', 'Give specific praise, address problems right away, assume good intentions.'],
  ['🏁', 'Finish', 'Better release a polished MVP than promise a dream game.'],
])}
${DEMO('flow')}
${TIP('The “three steps to agreement” from the leaders’ course: <b>facts</b> (what happened, no judgement) → <b>needs</b> (why it matters to me) → <b>question</b> (how do we solve it together?).')}
${KEY('The most common difficulties are <b>scope, perfectionism, motivation, technology and the team</b>. All have cures: an MVP, a buffered plan, testing, version control and good communication.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 8.1–8.3; Uczymy Robic Gry! – cards “Three Steps to Agreement”, “Good Intentions Detective”, “Wall of Fame”.')}`),
      tasks: [
        QZ(1, T('Co to jest <b>scope creep</b>?', 'What is <b>scope creep</b>?'), [T('niekontrolowane dodawanie nowych funkcji do projektu', 'uncontrolled adding of new features'), T('rodzaj potwora w grach', 'a kind of game monster'), T('błąd w kolizjach', 'a collision bug'), T('technika animacji', 'an animation technique')], T('Najczęstszy powód nieukończenia gry.', 'The most common reason games are not finished.')),
        QZ(1, T('Jak najlepiej zabezpieczyć się przed utratą plików projektu?', 'How best to protect project files from loss?'), [T('repozytorium z kopią w chmurze', 'a repository backed up in the cloud'), T('trzymać wszystko na jednym laptopie', 'keep everything on one laptop'), T('wysyłać pliki mailem raz w roku', 'email files once a year'), T('nie zapisywać zmian', 'not save changes')], T('Kontrola wersji to „maszyna czasu”.', 'Version control is a “time machine”.')),
        MATCH(1, T('Połącz problem z lekarstwem.', 'Match the problem with the cure.'), [[T('perfekcjonizm', 'perfectionism'), T('termin dla każdego zadania', 'a deadline for every task')], [T('niespójna grafika', 'inconsistent art'), T('przewodnik stylu i ograniczona paleta', 'a style guide and a limited palette')], [T('za trudna technologia', 'tech too hard'), T('prototyp techniczny na początku', 'an early tech prototype')], [T('brak testów', 'no testing'), T('playtesty od pierwszego prototypu', 'playtests from the first prototype')]], T('Na każdy problem jest sposób.', 'Every problem has a fix.')),
        ORD(2, T('Ułóż kroki rozmowy według schematu „trzech kroków do porozumienia”.', 'Order the steps of the “three steps to agreement” talk.'), [T('fakty – co się wydarzyło, bez ocen', 'facts – what happened, no judgement'), T('potrzeby – dlaczego to dla mnie ważne', 'needs – why it matters to me'), T('pytanie – jak razem to rozwiążemy?', 'question – how do we solve it together?')], T('Fakty → potrzeby → pytanie.', 'Facts → needs → question.')),
        CAT(2, T('Fakt czy ocena (interpretacja)?', 'Fact or judgement (interpretation)?'), [T('fakt', 'fact'), T('ocena', 'judgement')], [[T('„Modele drzew miały być w repozytorium wczoraj, a ich nie ma.”', '“The tree models were due in the repo yesterday and are not there.”'), 0], [T('„Nie odpisałeś na trzy wiadomości od poniedziałku.”', '“You have not replied to three messages since Monday.”'), 0], [T('„Jesteś leniwy.”', '“You are lazy.”'), 1], [T('„Zawsze wszystko psujesz.”', '“You always ruin everything.”'), 1]], T('Fakt opisuje to, co zarejestrowałaby kamera.', 'A fact is what a camera would record.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Pierwsza gra powinna być jak najmniejsza.', 'Your first game should be as small as possible.'), true], [T('Nadgodziny przez miesiąc to dobre lekarstwo na opóźnienie.', 'A month of overtime is a good cure for delays.'), false], [T('Częste małe testy są lepsze niż jeden wielki na końcu.', 'Frequent small tests beat one big test at the end.'), true], [T('Perfekcjonizm zawsze przyspiesza projekt.', 'Perfectionism always speeds a project up.'), false]], T('Mały zakres, rozsądny plan, częste testy.', 'Small scope, a sensible plan, frequent tests.')),
        MS(2, T('Co pomaga utrzymać motywację zespołu przez wiele tygodni?', 'What helps keep team motivation for many weeks?'), [T('małe, osiągalne cele', 'small achievable goals'), T('widoczny postęp (np. tablica Kanban)', 'visible progress (e.g. a Kanban board)'), T('konkretne docenianie pracy innych', 'specific appreciation of others’ work')], [T('ukrywanie problemów do końca projektu', 'hiding problems until the end'), T('dodawanie nowych funkcji co tydzień', 'adding new features every week')], T('Postęp i uznanie napędzają motywację.', 'Progress and recognition drive motivation.')),
        NUM(3, T('Zespół zaplanował 20 zadań na 4 tygodnie, ale po 2 tygodniach zrobił tylko 6. Ile zadań na tydzień trzeba by robić przez pozostałe 2 tygodnie, żeby zdążyć?', 'The team planned 20 tasks in 4 weeks but finished only 6 after 2 weeks. How many tasks per week are needed in the remaining 2 weeks?'), 7, T('Zostało 14 zadań ÷ 2 tygodnie = 7 na tydzień (ponad 2× więcej niż dotąd – sygnał, że trzeba ciąć zakres!).', '14 tasks left ÷ 2 weeks = 7 per week (over twice the pace so far – a sign to cut scope!).')),
        ERR(3, T('Plan ratunkowy dla opóźnionego projektu ma jeden zły pomysł. Kliknij go.', 'A rescue plan for a late project has one bad idea. Click it.'), [T('Wypisujemy wszystkie funkcje według MoSCoW', 'We list all features by MoSCoW'), T('Tniemy „Could have” i „Won’t have”', 'We cut “Could have” and “Won’t have”'), T('Robimy playtest MVP w tym tygodniu', 'We playtest the MVP this week'), T('Dodajemy tryb online, żeby gra była ciekawsza', 'We add an online mode to make it more interesting'), T('Planujemy przerwy i realny termin', 'We plan breaks and a realistic deadline')], 3, T('Dodawanie dużej funkcji w czasie opóźnienia to klasyczny scope creep.', 'Adding a big feature while late is classic scope creep.'), { fix: T('„Zamrażamy nowe funkcje do premiery MVP”.', '“We freeze new features until the MVP release”.') }),
        PROJ(3, T('Napisz <b>plan zapobiegania trudnościom</b> dla swojego projektu gry.', 'Write a <b>difficulty prevention plan</b> for your game project.'), [[T('Trzy najbardziej prawdopodobne problemy w Twoim zespole', 'The three most likely problems in your team'), 15, ''], [T('Dla każdego: jak go zauważysz i co zrobisz', 'For each: how you will notice it and what you will do'), 35, ''], [T('Zasady współpracy (mini-kontrakt zespołowy, 3–5 punktów)', 'Rules of cooperation (a mini team contract, 3–5 points)'), 20, '']], [T('Plan nie zakłada nadgodzin jako rozwiązania.', 'The plan does not rely on overtime.'), T('Zasady dotyczą też rozwiązywania konfliktów.', 'The rules also cover resolving conflicts.')]),
      ],
    }),
  ],
});

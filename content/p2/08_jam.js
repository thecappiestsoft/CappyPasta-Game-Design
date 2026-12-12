// P2 · 8: Game jam – planowanie, realizacja, testowanie i poprawki
CH({
  id: 'jam2', icon: { neutral: '🔥', archeolog: '⛏️', astronauta: '🚀', cukiernik: '🍕' },
  name: { neutral: T('Game jam – od tematu do premiery', 'Game jam – from theme to release'), archeolog: T('Wykopaliska na czas', 'Excavation against the clock'), astronauta: T('Odliczanie do startu', 'Countdown to launch'), cukiernik: T('Wypiek na ekspresowym zamówieniu', 'An express-order bake') },
  topic: T('Game jam w praktyce: temat i burza mózgów, „serce pomysłu”, MVP i walka z rozrostem zakresu, role i harmonogram blokowy, tablica zadań; realizacja: szare pudełka w pierwszych godzinach, kontrola wersji, licencje zasobów, metoda gumowej kaczuszki, cięcia kryzysowe, zamrożenie funkcji; testy i poprawki: priorytety błędów, szybkie playtesty, polerowanie, build i strona gry, feedback metodą P.U.R.E.', 'A game jam in practice: theme and brainstorming, the “heart of the idea”, MVP and fighting scope creep, roles and a block schedule, a task board; production: grey boxes in the first hours, version control, asset licences, rubber-duck debugging, crisis cuts, feature freeze; testing and fixes: bug priorities, quick playtests, polish, the build and game page, P.U.R.E. feedback'),
  ek: ['3.2', '4.1', '4.2'],
  lessons: [
    LES('jam_plan', T('Game jam – planowanie gry w zespole', 'Game jam – planning a game as a team'), {
      theory: T(`
${KAPI('Rano nie ma nic, wieczorem jest działająca gra! Game jam to dla twórców gier to, czym zawody dla sportowca. Ale bez planu zamienia się w chaos. Zaczynamy od <b>godziny zero</b>.')}
<h2>Godzina 0: temat</h2>
<p>Temat jest tajemnicą do ostatniej chwili. Jest na tyle abstrakcyjny, by nie narzucać gatunku, i na tyle konkretny, by inspirować, np. „Wszystko jest połączone”, „Dwie strony medalu”, „Nieoczekiwana awaria”, „To nie powinno tu być”.</p>
<h2>Burza mózgów (pierwsze 60 minut)</h2>
${STEPS([
  ['🌪️', 'Ilość', 'Każdy rzuca pomysły – bez oceniania. Interpretuj temat dosłownie, w przenośni i na opak.'],
  ['❤️', 'Serce pomysłu', 'Jedna czynność, która ma bawić: „Co jest sercem waszego pomysłu?”'],
  ['⏱️', 'Test wykonalności', '„Czy damy radę to zaprogramować w jeden dzień?” Odrzuć pomysły wymagające skomplikowanej fabuły.'],
  ['🗳️', 'Decyzja', 'Głosowanie lub decyzja lidera – i koniec dyskusji.'],
])}
<h2>MVP i Potwór Zakresu</h2>
<p><b>MVP</b> (minimalnie działający produkt) to najprostsza wersja gry z jedną główną mechaniką, którą można ukończyć od startu do napisów. <b>Rozrost zakresu</b> (scope creep) to pokusa: „Dodajmy jazdę konną! Tryb wieloosobowy! 50 broni!”. Zadaj pytanie: <i>czy to sprawi, że gra będzie dwa razy lepsza, czy tylko opóźni koniec?</i></p>
${TABLE(['Lista', 'Przykład (temat „To nie powinno tu być”)'], [
  ['MUSI być (MVP)', 'ruch kota, chowanie przedmiotów, licznik czasu, ekran wygranej/przegranej'],
  ['FAJNIE by było', 'dźwięki, efekty cząsteczkowe, 3 poziomy zamiast 1'],
  ['JEŚLI zostanie czas', 'tablica wyników, tryb dla dwóch graczy'],
  ['NIE w tym jamie', 'otwarty świat, dialogi z wyborami'],
])}
<h2>Role i plan</h2>
${CARDS([
  ['🎯', 'Lider / producent', 'Pilnuje czasu i zakresu, podejmuje decyzje.'],
  ['💻', 'Programista', 'Mechaniki, sterowanie, logika.'],
  ['🎨', 'Grafik', 'Postacie, otoczenie, interfejs.'],
  ['🔊', 'Dźwiękowiec', 'Efekty i muzyka (często łączone z inną rolą).'],
  ['📝', 'Projektant', 'Zasady, poziomy, balans, testy.'],
])}
${DEMO('kanban')}
${TIP('Rozbij grę na małe zadania na tablicy (Trello, papier, karteczki): „narysować ikonę serca”, „dodać dźwięk skoku”. „Zrobić grę” to zbyt duży cel, by go wykonać.')}
${KEY('Plan jamu: <b>temat → burza mózgów → serce pomysłu → MVP</b>, role w zespole i tablica małych zadań. Najważniejsze: walczyć z rozrostem zakresu – sukcesem jest ukończona mała gra.')}
${SRC(`${T3G}, rozdz. 8.2 „Walka z Potworem Zakresu” i 8.3 „Game Jamy: kompletna instrukcja organizacji maratonu w szkole”; ${URG} – kurs prowadzenia zespołu.`)}`,
      `${KAPI('In the morning there is nothing, in the evening a working game! A game jam is to game makers what a competition is to an athlete. But without a plan it turns into chaos. We start at <b>hour zero</b>.')}
<h2>Hour 0: the theme</h2>
<p>The theme stays secret until the last moment. It is abstract enough not to dictate a genre and concrete enough to inspire, e.g. “Everything is connected”, “Two sides of the coin”, “Unexpected failure”, “This should not be here”.</p>
<h2>Brainstorm (first 60 minutes)</h2>
${STEPS([
  ['🌪️', 'Quantity', 'Everyone throws ideas – no judging. Interpret the theme literally, figuratively and upside down.'],
  ['❤️', 'The heart of the idea', 'One action that should be fun: “What is the heart of your idea?”'],
  ['⏱️', 'Feasibility test', '“Can we program this in one day?” Reject ideas needing a complex story.'],
  ['🗳️', 'Decision', 'A vote or the leader’s call – and the discussion ends.'],
])}
<h2>MVP and the Scope Monster</h2>
<p><b>MVP</b> (minimum viable product) is the simplest version of the game with one core mechanic that can be finished from start to credits. <b>Scope creep</b> is the temptation: “Let’s add horse riding! Multiplayer! 50 weapons!”. Ask: <i>will it make the game twice as good, or just delay the end?</i></p>
${TABLE(['List', 'Example (theme “This should not be here”)'], [
  ['MUST have (MVP)', 'cat movement, hiding objects, a timer, win/lose screen'],
  ['NICE to have', 'sounds, particle effects, 3 levels instead of 1'],
  ['IF time remains', 'a leaderboard, two-player mode'],
  ['NOT this jam', 'an open world, dialogue with choices'],
])}
<h2>Roles and plan</h2>
${CARDS([
  ['🎯', 'Lead / producer', 'Guards time and scope, makes decisions.'],
  ['💻', 'Programmer', 'Mechanics, controls, logic.'],
  ['🎨', 'Artist', 'Characters, environment, UI.'],
  ['🔊', 'Sound designer', 'Effects and music (often combined with another role).'],
  ['📝', 'Designer', 'Rules, levels, balance, tests.'],
])}
${DEMO('kanban')}
${TIP('Break the game into small tasks on a board (Trello, paper, sticky notes): “draw a heart icon”, “add a jump sound”. “Make the game” is too big a goal to complete.')}
${KEY('Jam plan: <b>theme → brainstorm → heart of the idea → MVP</b>, team roles and a board of small tasks. Most important: fight scope creep – success is a finished small game.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 8.2 and 8.3; “Uczymy Robic Gry!” – team leadership course.')}`),
      tasks: [
        ORD(1, T('Ułóż kroki planowania na początku jamu.', 'Order the planning steps at the start of a jam.'), [T('ogłoszenie tematu', 'theme announcement'), T('burza mózgów', 'brainstorm'), T('wybór serca pomysłu', 'choosing the heart of the idea'), T('lista MVP', 'MVP list'), T('podział zadań na tablicy', 'splitting tasks on a board')], T('Od tematu do konkretnych zadań.', 'From theme to concrete tasks.')),
        QZ(1, T('Czym jest MVP w game jamie?', 'What is an MVP in a game jam?'), [T('najprostsza ukończona wersja gry z jedną główną mechaniką', 'the simplest finished version of the game with one core mechanic'), T('najlepszy gracz jamu', 'the jam’s best player'), T('lista wszystkich wymarzonych funkcji', 'a list of all dream features'), T('nagroda dla zwycięzcy', 'the winner’s prize')], T('Minimum Viable Product.', 'Minimum Viable Product.')),
        CAT(1, T('Do której listy trafi pomysł w 8-godzinnym jamie (gra: kot chowa przedmioty)?', 'Which list does the idea go to in an 8-hour jam (game: a cat hides objects)?'), [T('MUSI być', 'MUST'), T('jeśli zostanie czas', 'if time remains'), T('nie w tym jamie', 'not this jam')], [[T('ruch kota', 'cat movement'), 0], [T('ekran wygranej', 'a win screen'), 0], [T('tablica wyników', 'a leaderboard'), 1], [T('otwarty świat z miastem', 'an open world with a city'), 2], [T('dialogi z wyborami', 'dialogue with choices'), 2]], T('Najpierw grywalność, potem dodatki.', 'Playability first, extras later.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Temat jamu zwykle ogłasza się dopiero na starcie.', 'A jam theme is usually revealed at the start.'), true], [T('Rozrost zakresu (scope creep) pomaga skończyć grę na czas.', 'Scope creep helps finish on time.'), false], [T('„Zrobić grę” to dobre, małe zadanie na tablicy.', '“Make the game” is a good small board task.'), false], [T('W jamie lepiej odrzucać pomysły wymagające skomplikowanej fabuły.', 'In a jam it is better to reject ideas needing a complex story.'), true]], T('Małe zadania, mały zakres.', 'Small tasks, small scope.')),
        MATCH(2, T('Połącz rolę z zadaniem.', 'Match the role with a task.'), [[T('lider', 'lead'), T('pilnuje czasu i zakresu', 'guards time and scope')], [T('programista', 'programmer'), T('sterowanie i logika gry', 'controls and game logic')], [T('grafik', 'artist'), T('postacie i interfejs', 'characters and UI')], [T('projektant', 'designer'), T('zasady, poziomy, testy', 'rules, levels, tests')]], T('Jasne role = mniej chaosu.', 'Clear roles = less chaos.')),
        MS(2, T('Temat: „Wszystko jest połączone”. Które pomysły mają wyraźne serce i są wykonalne w 1 dzień?', 'Theme: “Everything is connected”. Which ideas have a clear heart and are doable in 1 day?'), [T('łączysz rury, by woda dopłynęła do kwiatka', 'connect pipes so water reaches a flower'), T('dwie postacie związane liną – ruszają się razem', 'two characters tied by rope – they move together'), T('klikasz gwiazdy, tworząc konstelacje przed upływem czasu', 'click stars to form constellations before time runs out')], [T('MMO z całym połączonym światem i ekonomią graczy', 'an MMO with a connected world and player economy'), T('RPG z 40 godzinami fabuły o rodzinnych więzach', 'an RPG with 40 hours of story about family ties')], T('Mały zakres, jedna mechanika.', 'Small scope, one mechanic.')),
        NUM(2, T('Jam trwa 8 godzin. Burza mózgów zajmuje 1 godzinę, a ostatnie 2 godziny to tylko poprawki. Ile godzin zostaje na budowanie gry?', 'A jam lasts 8 hours. Brainstorming takes 1 hour, and the last 2 hours are fixes only. How many hours remain for building?'), 5, T('8 − 1 − 2 = 5 godzin.', '8 − 1 − 2 = 5 hours.'), { unit: 'h' }),
        QZ(3, T('W połowie planowania ktoś proponuje: „Dodajmy jazdę konną!”. Jakie pytanie zadać zgodnie z Kompendium?', 'Mid-planning someone suggests: “Let’s add horse riding!”. Which question should you ask per the compendium?'), [T('Czy to sprawi, że gra będzie dwa razy lepsza, czy tylko opóźni koniec?', 'Will it make the game twice as good or only delay the end?'), T('Jakiego koloru będzie koń?', 'What colour will the horse be?'), T('Czy koń może latać?', 'Can the horse fly?'), T('Kto narysuje siodło?', 'Who will draw the saddle?')], T('Koń to animacje, dźwięki, fizyka, system wsiadania…', 'A horse means animations, sounds, physics, mounting…')),
        ERR(3, T('Plan zespołu na 8-godzinny jam ma jeden błąd. Kliknij go.', 'A team plan for an 8-hour jam has one mistake. Click it.'), [T('Serce pomysłu: przesuwasz cienie, by ukryć kota przed strażnikiem', 'Heart: move shadows to hide a cat from a guard'), T('MVP: 1 poziom, ruch kota, strażnik, wygrana/przegrana', 'MVP: 1 level, cat movement, a guard, win/lose'), T('Role: Ola – kod, Kuba – grafika, Zosia – poziom i testy', 'Roles: Ola – code, Kuba – art, Zosia – level and tests'), T('Zakres: 12 poziomów, fabuła z cutscenkami i tryb online', 'Scope: 12 levels, a story with cutscenes and online mode'), T('Tablica: 14 małych zadań z osobami odpowiedzialnymi', 'Board: 14 small tasks with owners')], 3, T('Taki zakres jest nierealny w 8 godzin i przeczy MVP.', 'Such scope is unrealistic in 8 hours and contradicts the MVP.'), { fix: T('Zakres: 1 poziom (MVP), 2 dodatkowe – jeśli zostanie czas.', 'Scope: 1 level (MVP), 2 extra – if time remains.') }),
        PROJ(3, T('Zaplanuj <b>game jam</b> dla swojego zespołu. Wylosuj lub wybierz temat (np. „Dwie strony medalu”).', 'Plan a <b>game jam</b> for your team. Draw or pick a theme (e.g. “Two sides of the coin”).'), [[T('Temat i 5 pomysłów z burzy mózgów', 'Theme and 5 brainstorm ideas'), 20, ''], [T('Wybrany pomysł: serce i lista MVP / fajnie by było / nie w tym jamie', 'Chosen idea: the heart and MVP / nice to have / not this jam lists'), 25, ''], [T('Role i 8–10 małych zadań na tablicy', 'Roles and 8–10 small board tasks'), 20, '']], [T('MVP da się zrobić w wyznaczonym czasie.', 'The MVP is doable in the time.'), T('Każde zadanie ma właściciela.', 'Every task has an owner.')]),
      ],
    }),
    LES('jam_real', T('Game jam – realizacja projektu', 'Game jam – building the project'), {
      theory: T(`
${KAPI('Zegar tyka! Teraz liczy się dyscyplina: sztywne bloki czasu, szare pudełka na start i <b>żadnych nowych funkcji</b> na końcu. Kompendium opisuje to jak plan bitwy.')}
<h2>Harmonogram blokowy (8-godzinny jam)</h2>
${TABLE(['Blok', 'Czas', 'Cel', 'Kamień milowy'], [
  ['1', '0–3 h', 'mechanika w szarych pudełkach', 'przed przerwą na pizzę postać musi się ruszać'],
  ['2', '3–6 h', 'grafika i dźwięk', 'gra wygląda i brzmi jak gra; uwaga – rośnie zmęczenie i konflikty'],
  ['3', '6–8 h', 'naprawianie błędów i prezentacja', '<b>zakaz nowych funkcji</b> na 2 godziny przed końcem'],
])}
<h2>Technikalia, które ratują jam</h2>
${CARDS([
  ['🌿', 'Kontrola wersji', 'Git (np. GitHub) – zapisuj działające wersje; gdy coś się zepsuje, wracasz. Ustalcie, kto edytuje którą scenę.'],
  ['📦', 'Darmowe zasoby', 'Grafiki i dźwięki na licencjach CC0 lub CC BY – sprawdź licencję i zapisz autorów do napisów.'],
  ['🔊', 'Szybkie dźwięki', 'Generatory efektów (np. jsfxr) tworzą dźwięki skoku czy monety w kilka sekund.'],
  ['💾', 'Częste buildy', 'Zbuduj grę już po pierwszym bloku – nie odkrywaj problemów z eksportem 10 minut przed końcem.'],
])}
${DEMO('sfx')}
<h2>Gdy coś nie działa</h2>
<ul>
<li><b>Metoda gumowej kaczuszki</b> – wytłumacz problem krok po kroku (komuś albo… kaczce). Często samo nazwanie problemu na głos podsuwa rozwiązanie.</li>
<li><b>Ogranicz czas na problem</b> – 20 minut bez postępu? Poproś o pomoc albo zmień podejście.</li>
<li><b>Cięcie kryzysowe</b> – gdy „nic nie działa”: wyrzućcie system walki, zróbcie grę o samym unikaniu przeszkód. Ważne, żeby było co pokazać.</li>
<li><b>Odpoczynek</b> – woda, jedzenie, krótki spacer. Zmęczony zespół robi więcej błędów niż postępów.</li>
</ul>
${WARN('Uważaj na prawa autorskie: nie używaj muzyki z ulubionych gier i filmów ani grafik „z internetu” bez licencji. Na jamie liczy się uczciwość tak samo jak kreatywność.')}
${KEY('Realizacja jamu to <b>bloki czasu z kamieniami milowymi</b>: mechanika → oprawa → poprawki, z zamrożeniem funkcji na końcu. Kontrola wersji, legalne zasoby, częste buildy i odważne cięcia ratują projekt.')}
${SRC(`${T3G}, rozdz. 8.3.3 „Faza produkcji i zarządzanie kryzysem” oraz 8.3.4 „Metoda gumowej kaczuszki”; ${GB1}, rozdz. 3 (prawo autorskie, licencje CC).`)}`,
      `${KAPI('The clock is ticking! Now discipline counts: strict time blocks, grey boxes first and <b>no new features</b> at the end. The compendium describes it like a battle plan.')}
<h2>A block schedule (8-hour jam)</h2>
${TABLE(['Block', 'Time', 'Goal', 'Milestone'], [
  ['1', '0–3 h', 'mechanics in grey boxes', 'before the pizza break the character must move'],
  ['2', '3–6 h', 'art and sound', 'the game looks and sounds like a game; careful – fatigue and conflicts grow'],
  ['3', '6–8 h', 'bug fixing and presentation', '<b>no new features</b> for the last 2 hours'],
])}
<h2>Tech that saves a jam</h2>
${CARDS([
  ['🌿', 'Version control', 'Git (e.g. GitHub) – save working versions; when something breaks, roll back. Agree who edits which scene.'],
  ['📦', 'Free assets', 'Art and sounds under CC0 or CC BY – check the licence and record authors for the credits.'],
  ['🔊', 'Quick sounds', 'Effect generators (e.g. jsfxr) make jump or coin sounds in seconds.'],
  ['💾', 'Frequent builds', 'Build the game after the first block – do not discover export problems 10 minutes before the end.'],
])}
${DEMO('sfx')}
<h2>When something does not work</h2>
<ul>
<li><b>Rubber-duck debugging</b> – explain the problem step by step (to someone or… a duck). Often just saying it aloud suggests the fix.</li>
<li><b>Timebox a problem</b> – 20 minutes without progress? Ask for help or change approach.</li>
<li><b>A crisis cut</b> – when “nothing works”: drop the combat system, make a game about dodging obstacles. What matters is having something to show.</li>
<li><b>Rest</b> – water, food, a short walk. A tired team makes more mistakes than progress.</li>
</ul>
${WARN('Mind copyright: do not use music from favourite games and films or art “from the internet” without a licence. At a jam honesty counts as much as creativity.')}
${KEY('Jam production is <b>time blocks with milestones</b>: mechanics → presentation → fixes, with a feature freeze at the end. Version control, legal assets, frequent builds and bold cuts save the project.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 8.3.3 and 8.3.4; Gamebook. Theoria – Textbook 1, ch. 3 (copyright, CC licences).')}`),
      tasks: [
        ORD(1, T('Ułóż bloki 8-godzinnego jamu.', 'Order the blocks of an 8-hour jam.'), [T('mechanika w szarych pudełkach', 'mechanics in grey boxes'), T('grafika i dźwięk', 'art and sound'), T('naprawianie błędów i prezentacja', 'bug fixing and presentation')], T('Najpierw grywalność, potem oprawa, na końcu poprawki.', 'Playability, presentation, then fixes.')),
        QZ(1, T('Na czym polega metoda gumowej kaczuszki?', 'What is rubber-duck debugging?'), [T('tłumaczysz problem krok po kroku na głos, co często pomaga znaleźć rozwiązanie', 'you explain the problem step by step aloud, which often reveals the fix'), T('kupujesz kaczkę jako maskotkę zespołu', 'you buy a duck as a team mascot'), T('robisz grę o kaczkach', 'you make a game about ducks'), T('usuwasz cały kod', 'you delete all the code')], T('Formułowanie problemu porządkuje myślenie.', 'Phrasing the problem organises thinking.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('Na 2 godziny przed końcem jamu obowiązuje zakaz nowych funkcji.', 'For the last 2 hours of the jam new features are banned.'), true], [T('Muzykę z ulubionego filmu można użyć bez pytania, bo to tylko jam.', 'Music from a favourite film can be used without asking – it is just a jam.'), false], [T('Pierwszy build warto zrobić wcześnie.', 'Make the first build early.'), true]], T('Dyscyplina i legalność.', 'Discipline and legality.')),
        CAT(2, T('Dobra czy zła decyzja w trakcie jamu?', 'Good or bad decision during a jam?'), [T('dobra', 'good'), T('zła', 'bad')], [[T('zapis działającej wersji w Gicie po każdym bloku', 'committing a working version to Git after each block'), 0], [T('dźwięki z generatora efektów', 'sounds from an effect generator'), 0], [T('grafiki na licencji CC0 z zapisanymi źródłami', 'CC0 art with sources recorded'), 0], [T('nowy system ekwipunku 30 minut przed końcem', 'a new inventory system 30 minutes before the end'), 1], [T('dwie osoby edytują tę samą scenę bez ustaleń', 'two people editing the same scene without agreement'), 1]], T('Bezpieczeństwo pracy i zakresu.', 'Safety of work and scope.')),
        MS(2, T('O 5. godzinie „nic nie działa”, a system walki ciągle się psuje. Co zrobić?', 'At hour 5 “nothing works” and combat keeps breaking. What to do?'), [T('wyciąć walkę i zrobić grę o unikaniu przeszkód', 'cut combat and make a dodging game'), T('wrócić do ostatniej działającej wersji z Gita', 'roll back to the last working Git version'), T('zrobić krótką przerwę i ustalić priorytety', 'take a short break and set priorities')], [T('dodać jeszcze tryb wieloosobowy', 'add multiplayer as well'), T('pracować bez przerwy do końca, nie rozmawiając', 'work non-stop to the end without talking')], T('Cięcie kryzysowe ratuje prezentację.', 'A crisis cut saves the showcase.')),
        MATCH(2, T('Połącz narzędzie z zastosowaniem na jamie.', 'Match the tool with its jam use.'), [['Git / GitHub', T('kontrola wersji i powrót do działającej wersji', 'version control and rolling back')], ['jsfxr', T('szybkie efekty dźwiękowe', 'quick sound effects')], [T('tablica zadań', 'task board'), T('podział pracy i postęp', 'work split and progress')], [T('licencja CC0', 'CC0 licence'), T('zasoby do swobodnego użycia', 'freely usable assets')]], T('Dobre narzędzia oszczędzają czas.', 'Good tools save time.')),
        NUM(2, T('Blok 1 trwa 3 godziny. Zespół utknął na jednym błędzie na 50 minut. Ile minut bloku zostało na resztę pracy?', 'Block 1 lasts 3 hours. The team got stuck on one bug for 50 minutes. How many minutes of the block remain?'), 130, T('180 − 50 = 130 minut. Dlatego warto ograniczać czas na jeden problem (np. 20 min).', '180 − 50 = 130 minutes. That is why timeboxing a problem (e.g. 20 min) helps.'), { unit: 'min' }),
        QZ(3, T('Jaki kamień milowy według Kompendium powinien być osiągnięty przed przerwą na pizzę (po ok. 3 h)?', 'Which milestone, per the compendium, should be reached before the pizza break (about 3 h)?'), [T('postać musi się ruszać', 'the character must move'), T('gra musi mieć finalną grafikę', 'the game must have final art'), T('muzyka musi być skomponowana', 'the music must be composed'), T('strona gry musi być opublikowana', 'the game page must be published')], T('Najpierw grywalny rdzeń.', 'A playable core first.')),
        ERR(3, T('Log pracy zespołu ma jeden ryzykowny wpis. Kliknij go.', 'A team work log has one risky entry. Click it.'), [T('0:30 – szary sześcian skacze po klockach', '0:30 – a grey cube jumps on blocks'), T('2:45 – działa zbieranie gwiazdek i przegrana', '2:45 – star collecting and losing work'), T('3:00 – commit „dzialajacy rdzen” + pierwszy build', '3:00 – commit “working core” + first build'), T('4:10 – tło: obraz z wyszukiwarki, licencja nieznana', '4:10 – background: an image from a search engine, licence unknown'), T('5:30 – dźwięki z jsfxr, muzyka CC BY (autor w napisach)', '5:30 – jsfxr sounds, CC BY music (author in credits)')], 3, T('Obraz bez znanej licencji może naruszać prawa autorskie.', 'An image with an unknown licence may infringe copyright.'), { fix: T('Tło własne lub z serwisu z licencją CC0/CC BY, z zapisanym autorem.', 'A background of your own or from a CC0/CC BY source, with the author recorded.') }),
        PROJ(3, T('Przygotuj <b>plan realizacji</b> jamu (lub zrób mini-jam 2–3 godziny i opisz go).', 'Prepare a jam <b>production plan</b> (or run a 2–3 hour mini-jam and describe it).'), [[T('Bloki czasu z kamieniami milowymi', 'Time blocks with milestones'), 20, ''], [T('Narzędzia: kontrola wersji, zasoby i ich licencje', 'Tools: version control, assets and their licences'), 15, ''], [T('Plan B: co wytniesz, jeśli zabraknie czasu?', 'Plan B: what will you cut if time runs out?'), 15, '']], [T('Mam zakaz nowych funkcji przed końcem.', 'I have a feature freeze before the end.'), T('Wszystkie zasoby mają znaną licencję.', 'All assets have a known licence.')]),
      ],
    }),
    LES('jam_test', T('Game jam – testowanie i poprawki', 'Game jam – testing and fixes'), {
      theory: T(`
${KAPI('Ostatnie dwie godziny decydują, czy gra <b>zachwyci, czy się zawiesi</b> na prezentacji. Testuj, naprawiaj najważniejsze, poleruj odczucia – i przygotuj 5 minut chwały.')}
<h2>Szybkie testy na jamie</h2>
<ul>
<li><b>Świeże oczy</b> – poproś kogoś z innego zespołu, by zagrał 3 minuty bez Twoich wyjaśnień.</li>
<li><b>Obserwuj, nie tłumacz</b> – zanotuj, gdzie się zgubił, co go zaskoczyło, kiedy się uśmiechnął.</li>
<li><b>Przejdź grę od startu do końca</b> w zbudowanej wersji, nie tylko w edytorze.</li>
</ul>
<h2>Priorytety błędów</h2>
${TABLE(['Priorytet', 'Opis', 'Przykład', 'Decyzja'], [
  ['🔴 krytyczny', 'gra się zawiesza lub nie da się jej ukończyć', 'po zebraniu klucza drzwi się nie otwierają', 'naprawić natychmiast'],
  ['🟠 poważny', 'mocno psuje doświadczenie', 'postać utyka w ścianie w jednym miejscu', 'naprawić, jeśli się da'],
  ['🟡 drobny', 'widoczny, ale nie przeszkadza', 'literówka w menu', 'jeśli zostanie czas'],
  ['⚪ kosmetyczny', 'ledwo zauważalny', 'cień o 1 piksel przesunięty', 'zostawić'],
])}
<h2>Polerowanie – mało pracy, dużo efektu</h2>
${CARDS([
  ['✨', 'Juice', 'Dźwięk przy skoku, błysk przy trafieniu, lekkie drżenie ekranu.'],
  ['🏁', 'Start i koniec', 'Ekran tytułowy z instrukcją sterowania i ekran końcowy z wynikiem.'],
  ['🔁', 'Restart', 'Szybkie „zagraj ponownie” jednym przyciskiem.'],
  ['📖', 'Czytelność', 'Jasny cel na ekranie i widoczne zagrożenia.'],
])}
${DEMO('juice')}
<h2>Wydanie i prezentacja</h2>
${STEPS([
  ['📦', 'Build', 'Wersja do pobrania lub w przeglądarce; sprawdź na innym komputerze.'],
  ['🌐', 'Strona gry', 'Np. itch.io: tytuł, zrzuty ekranu, sterowanie, autorzy, licencje zasobów.'],
  ['🎤', 'Prezentacja (5 min)', 'Temat i jego interpretacja → serce pomysłu → pokaz gry na żywo → czego się nauczyliście.'],
  ['💬', 'Feedback P.U.R.E.', 'Pozytyw, Unikalność, Relacja z problemem (nie z osobą), Edukacja – czego się uczymy.'],
])}
${TIP('Na prezentacji ocenia się nie piękno, ale to, jak twórczo zinterpretowaliście temat i czy gra działa. Dokończona prosta gra jest warta więcej niż genialny, niedokończony pomysł.')}
${KEY('Koniec jamu: <b>testy świeżymi oczami, priorytety błędów</b> (najpierw krytyczne), polerowanie startu, końca i odczuć, sprawdzony build, strona gry i prezentacja. Feedback dawaj metodą P.U.R.E.')}
${SRC(`${T3G}, rozdz. 8.3.5 „Prezentacja i Showcase” i 8.5.2 „Metoda P.U.R.E.”; ${GB2}, rozdz. 4 (testy); ${T3G}, rozdz. 4.5 (miodność).`)}`,
      `${KAPI('The last two hours decide whether the game <b>wows or crashes</b> at the showcase. Test, fix what matters, polish the feel – and prepare 5 minutes of glory.')}
<h2>Quick jam tests</h2>
<ul>
<li><b>Fresh eyes</b> – ask someone from another team to play 3 minutes without your explanations.</li>
<li><b>Observe, do not explain</b> – note where they got lost, what surprised them, when they smiled.</li>
<li><b>Play start to finish</b> in the built version, not just in the editor.</li>
</ul>
<h2>Bug priorities</h2>
${TABLE(['Priority', 'Description', 'Example', 'Decision'], [
  ['🔴 critical', 'the game crashes or cannot be finished', 'the door does not open after taking the key', 'fix now'],
  ['🟠 major', 'badly hurts the experience', 'the character gets stuck in a wall in one spot', 'fix if possible'],
  ['🟡 minor', 'visible but not disruptive', 'a typo in the menu', 'if time remains'],
  ['⚪ cosmetic', 'barely noticeable', 'a shadow off by 1 pixel', 'leave it'],
])}
<h2>Polish – little work, big effect</h2>
${CARDS([
  ['✨', 'Juice', 'A jump sound, a hit flash, a slight screen shake.'],
  ['🏁', 'Start and end', 'A title screen with controls and an end screen with the score.'],
  ['🔁', 'Restart', 'A quick one-button “play again”.'],
  ['📖', 'Readability', 'A clear on-screen goal and visible dangers.'],
])}
${DEMO('juice')}
<h2>Release and showcase</h2>
${STEPS([
  ['📦', 'Build', 'A download or browser version; test it on another computer.'],
  ['🌐', 'Game page', 'E.g. itch.io: title, screenshots, controls, authors, asset licences.'],
  ['🎤', 'Showcase (5 min)', 'Theme and interpretation → heart of the idea → live demo → what you learnt.'],
  ['💬', 'P.U.R.E. feedback', 'Positive, Unique, Related to the problem (not the person), Educational – what we learn.'],
])}
${TIP('At the showcase you are judged not on beauty but on how creatively you interpreted the theme and whether the game works. A finished simple game is worth more than a brilliant unfinished idea.')}
${KEY('Jam ending: <b>fresh-eyes tests, bug priorities</b> (critical first), polishing start, end and feel, a tested build, a game page and a showcase. Give feedback with P.U.R.E.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 8.3.5, 8.5.2 and 4.5; Gamebook. Praxis – Textbook 2, ch. 4.')}`),
      tasks: [
        CAT(1, T('Jaki priorytet ma błąd?', 'What priority is the bug?'), [T('krytyczny', 'critical'), T('drobny', 'minor'), T('kosmetyczny', 'cosmetic')], [[T('gra zawiesza się po pokonaniu bossa', 'the game freezes after beating the boss'), 0], [T('nie da się wyjść z pierwszego pokoju', 'you cannot leave the first room'), 0], [T('literówka w napisach końcowych', 'a typo in the credits'), 1], [T('cień drzewa przesunięty o 1 piksel', 'a tree shadow off by 1 pixel'), 2]], T('Najpierw to, co blokuje grę.', 'First what blocks the game.')),
        MATCH(1, T('Rozwiń skrót P.U.R.E.', 'Expand the P.U.R.E. acronym.'), [['P', T('pozytyw – co już jest dobre', 'positive – what is already good')], ['U', T('unikalność – co wyróżnia grę', 'unique – what sets the game apart')], ['R', T('relacja z problemem, nie z osobą', 'related to the problem, not the person')], ['E', T('edukacja – czego się uczymy', 'educational – what we learn')]], T('Metoda chroni przed zniechęceniem.', 'The method protects against discouragement.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('Grę warto sprawdzić w zbudowanej wersji, nie tylko w edytorze.', 'Test the built version, not just the editor.'), true], [T('Na prezentacji jamu najważniejsza jest piękna grafika.', 'At a jam showcase beautiful art matters most.'), false], [T('Ekran z instrukcją sterowania to szybkie i ważne polerowanie.', 'A controls screen is quick and important polish.'), true]], T('Działanie i interpretacja tematu.', 'Working and theme interpretation.')),
        ORD(2, T('Ułóż elementy 5-minutowej prezentacji.', 'Order the parts of a 5-minute showcase.'), [T('temat i jego interpretacja', 'theme and interpretation'), T('serce pomysłu', 'heart of the idea'), T('pokaz gry na żywo', 'live demo'), T('czego się nauczyliśmy', 'what we learnt')], T('Krótko i konkretnie.', 'Short and concrete.')),
        MS(2, T('Masz 30 minut do końca. Co zrobić?', 'You have 30 minutes left. What to do?'), [T('naprawić błąd krytyczny blokujący ukończenie gry', 'fix the critical bug blocking completion'), T('dodać przycisk „zagraj ponownie”', 'add a “play again” button'), T('sprawdzić build na innym komputerze', 'check the build on another computer')], [T('zacząć nowy poziom z nową mechaniką', 'start a new level with a new mechanic'), T('przerobić całą grafikę na inny styl', 'redo all art in another style')], T('Zamrożenie funkcji: tylko poprawki i polerowanie.', 'Feature freeze: only fixes and polish.')),
        QZ(2, T('Który komentarz jest zgodny z metodą P.U.R.E.?', 'Which comment follows P.U.R.E.?'), [T('„Skok jest o pół sekundy za długi, gracz traci kontrolę – sprawdźmy krzywą skoku”', '“The jump is half a second too long, the player loses control – let’s check the jump curve”'), T('„Źle to zaprogramowałeś”', '“You programmed it badly”'), T('„Beznadzieja”', '“Hopeless”'), T('„Nie znam się, ale mi się nie podoba”', '“I don’t know, but I don’t like it”')], T('Konkretny problem, nie osoba.', 'A concrete problem, not the person.')),
        NUM(2, T('Na 6 testerów 4 nie zauważyło celu poziomu. Ilu testerów (w procentach, zaokrąglij do całości) się zgubiło?', '4 of 6 testers missed the level goal. What percentage (rounded) got lost?'), 67, T('4 ÷ 6 ≈ 0,667 ≈ 67%. To problem do naprawy przed prezentacją!', '4 ÷ 6 ≈ 0.667 ≈ 67%. A problem to fix before the showcase!'), { unit: '%' }),
        CAT(3, T('Co jest polerowaniem, a co nową funkcją (zakazaną na końcu)?', 'What is polish, and what is a new feature (banned at the end)?'), [T('polerowanie', 'polish'), T('nowa funkcja', 'new feature')], [[T('dźwięk przy zebraniu gwiazdki', 'a sound when collecting a star'), 0], [T('lekkie drżenie ekranu przy upadku', 'a slight screen shake on falling'), 0], [T('ekran końcowy z wynikiem', 'an end screen with the score'), 0], [T('system rzemiosła', 'a crafting system'), 1], [T('drugi grywalny bohater z innymi umiejętnościami', 'a second playable hero with other skills'), 1]], T('Polerowanie wzmacnia to, co już jest.', 'Polish strengthens what exists.')),
        ERR(3, T('Strona gry na itch.io ma jeden poważny brak. Kliknij go.', 'An itch.io game page has one serious omission. Click it.'), [T('Tytuł i krótki opis: „Kot w cieniu – ukryj się przed strażnikiem!”', 'Title and blurb: “Shadow Cat – hide from the guard!”'), T('3 zrzuty ekranu i GIF z rozgrywki', '3 screenshots and a gameplay GIF'), T('Sterowanie: strzałki – ruch, spacja – skok', 'Controls: arrows – move, space – jump'), T('Autorzy: Ola, Kuba, Zosia. Muzyka i grafiki tła „z internetu”', 'Authors: Ola, Kuba, Zosia. Music and backgrounds “from the internet”'), T('Wersja przeglądarkowa + do pobrania na Windows', 'Browser version + Windows download')], 3, T('Brak autorów i licencji zasobów – a „z internetu” sugeruje naruszenie praw.', 'Missing asset authors and licences – “from the internet” suggests infringement.'), { fix: T('Muzyka: „Night Walk” – autor X, CC BY 4.0; grafiki tła: własne.', 'Music: “Night Walk” – author X, CC BY 4.0; backgrounds: our own.') }),
        PROJ(3, T('Zrób <b>raport z testów i poprawek</b> swojej gry jamowej (lub dowolnego prototypu).', 'Write a <b>test and fix report</b> for your jam game (or any prototype).'), [[T('Wyniki testu świeżymi oczami (co zaobserwowałeś/aś?)', 'Fresh-eyes test results (what did you observe?)'), 20, ''], [T('Lista błędów z priorytetami i decyzjami', 'Bug list with priorities and decisions'), 20, ''], [T('Polerowanie i plan 5-minutowej prezentacji', 'Polish and a 5-minute showcase plan'), 20, '']], [T('Naprawiłem/am najpierw błędy krytyczne.', 'I fixed critical bugs first.'), T('Feedback dla innych dałem/am metodą P.U.R.E.', 'I gave others feedback with P.U.R.E.')]),
      ],
    }),
  ],
});

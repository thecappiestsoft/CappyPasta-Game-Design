// P2 · 9: Prezentacja i ewaluacja projektu; analiza procesu projektowego i portfolio (po 15 zadań)
CH({
  id: 'final', icon: { neutral: '🏆', archeolog: '🏛️', astronauta: '🌟', cukiernik: '🎉' },
  name: { neutral: T('Wielki finał: pokaz i portfolio', 'Grand finale: showcase and portfolio'), archeolog: T('Wystawa w muzeum', 'The museum exhibition'), astronauta: T('Lądowanie i raport z misji', 'Landing and the mission report'), cukiernik: T('Pokaz cukierniczy', 'The pastry show') },
  topic: T('Prezentacja projektu: pitch w 30 sekund, struktura pokazu, demo na żywo, materiały (zrzuty, zwiastun, strona), kryteria oceny, przyjmowanie feedbacku; ewaluacja: kamienie milowe (MVP, alfa, beta, wersja finalna), style procesu (Powłoka–Szkielet, Szkielet–Powłoka, projektowanie graczocentryczne), postmortem, portfolio game designera: studia przypadków, dokumentacja procesu, jakość ponad ilość', 'Project presentation: a 30-second pitch, showcase structure, live demo, materials (screenshots, trailer, page), evaluation criteria, receiving feedback; evaluation: milestones (MVP, alpha, beta, final), process styles (Skin–Skeleton, Skeleton–Skin, player-centred design), postmortems, a game designer’s portfolio: case studies, process documentation, quality over quantity'),
  ek: ['4.2', '4.3', '4.4'],
  lessons: [
    LES('prezentacja', T('Prezentacja i ewaluacja projektu gry', 'Presenting and evaluating a game project'), {
      theory: T(`
${KAPI('Świetna gra, której nikt nie zrozumie w pierwszej minucie, przegrywa z dobrą grą świetnie pokazaną. Prezentacja to też projektowanie – <b>projektujesz doświadczenie widza</b>.')}
<h2>Pitch w 30 sekund</h2>
<p>Schemat: <b>[Tytuł] to [gatunek] na [platforma], w której [kim jest gracz] [co robi], żeby [cel]. Wyróżnia ją [unikalny haczyk].</b></p>
${QUOTE('„Kot w cieniu” to skradanka 2D na przeglądarki, w której kot przesuwa cienie, by ukryć się przed strażnikiem muzeum. Wyróżnia ją to, że światło jest bronią przeciwnika, a cień – Twoją.', 'przykładowy pitch')}
<h2>Struktura 5-minutowego pokazu</h2>
${STEPS([
  ['🎣', 'Haczyk (30 s)', 'Pitch, mocny obraz lub pytanie do publiczności.'],
  ['❤️', 'Serce gry (1 min)', 'Główna pętla i unikalna mechanika – co gracz robi i dlaczego to bawi.'],
  ['🎮', 'Demo (2 min)', 'Na żywo lub nagrane; przećwiczone, z planem B (nagranie, gdy coś padnie).'],
  ['🧪', 'Proces (1 min)', 'Testy, zmiany po nich, jedna ważna lekcja.'],
  ['🙋', 'Pytania (30 s)', 'Zaproszenie do zagrania i do feedbacku.'],
])}
<h2>Materiały prezentacyjne</h2>
${CARDS([
  ['🖼️', 'Zrzuty i GIF-y', 'Pokazują akcję, nie menu. Pierwszy obraz ma od razu mówić, o czym jest gra.'],
  ['🎬', 'Zwiastun', '30–60 sekund, najlepsze momenty na początku.'],
  ['🌐', 'Strona gry', 'Opis, sterowanie, autorzy, licencje, link do grania.'],
  ['🃏', 'Plansza informacyjna', 'Na pokazach i konkursach: tytuł, pitch, zespół, kod QR.'],
])}
<h2>Ewaluacja – jak oceniać grę?</h2>
${TABLE(['Kryterium', 'Pytania'], [
  ['zgodność z założeniami', 'czy gra daje zaplanowane doświadczenie? czy spełnia temat lub cel?'],
  ['rozgrywka', 'czy pętla bawi? czy wybory są ciekawe? czy trudność jest dobrze dobrana?'],
  ['czytelność', 'czy gracz rozumie cel i zasady bez pomocy?'],
  ['oprawa', 'czy estetyka jest spójna i wspiera czytelność?'],
  ['jakość techniczna', 'czy gra działa stabilnie?'],
  ['proces', 'czy zespół testował, iterował, dokumentował?'],
])}
<h2>Jak przyjmować feedback?</h2>
<ul>
<li>Słuchaj do końca, nie broń się od razu. Dziękuj – nawet za krytykę.</li>
<li>Dopytuj: „W którym momencie?”, „Co wtedy czułeś?”.</li>
<li>Oddziel problem od proponowanego rozwiązania (pamiętasz lekcję o wynikach testów?).</li>
<li>Zapisz uwagi i zdecyduj później, na chłodno.</li>
</ul>
${KEY('Dobra prezentacja ma <b>pitch, serce gry, przećwiczone demo, kawałek procesu i pytania</b>. Ewaluacja patrzy na doświadczenie, rozgrywkę, czytelność, oprawę, technikę i proces – a feedback przyjmujesz spokojnie i notujesz.')}
${SRC(`${T3G}, rozdz. 8.3.5 (prezentacja i showcase) oraz 5 (koncepcja i pitch); ${GB2}, rozdz. 5 (vision statement, high concept); ${GB1}, rozdz. 13 (doświadczenie gracza).`)}`,
      `${KAPI('A great game nobody understands in the first minute loses to a good game shown brilliantly. Presenting is design too – <b>you design the viewer’s experience</b>.')}
<h2>A 30-second pitch</h2>
<p>Template: <b>[Title] is a [genre] for [platform] where [who the player is] [does what] to [goal]. What sets it apart is [a unique hook].</b></p>
${QUOTE('“Shadow Cat” is a 2D browser stealth game where a cat moves shadows to hide from a museum guard. What sets it apart: light is the enemy’s weapon, and shadow is yours.', 'a sample pitch')}
<h2>Structure of a 5-minute showcase</h2>
${STEPS([
  ['🎣', 'Hook (30 s)', 'The pitch, a strong image or a question to the audience.'],
  ['❤️', 'The heart (1 min)', 'The core loop and unique mechanic – what the player does and why it is fun.'],
  ['🎮', 'Demo (2 min)', 'Live or recorded; rehearsed, with a plan B (a recording if something fails).'],
  ['🧪', 'Process (1 min)', 'Tests, changes after them, one important lesson.'],
  ['🙋', 'Questions (30 s)', 'An invitation to play and give feedback.'],
])}
<h2>Presentation materials</h2>
${CARDS([
  ['🖼️', 'Screenshots and GIFs', 'Show action, not menus. The first image should say what the game is about.'],
  ['🎬', 'Trailer', '30–60 seconds, the best moments first.'],
  ['🌐', 'Game page', 'Description, controls, authors, licences, a play link.'],
  ['🃏', 'Info board', 'At shows and contests: title, pitch, team, QR code.'],
])}
<h2>Evaluation – how to judge a game?</h2>
${TABLE(['Criterion', 'Questions'], [
  ['meets the goals', 'does the game give the planned experience? does it fit the theme or purpose?'],
  ['gameplay', 'is the loop fun? are choices interesting? is difficulty well tuned?'],
  ['readability', 'does the player understand goal and rules unaided?'],
  ['presentation', 'is the aesthetic consistent and supportive of readability?'],
  ['technical quality', 'does the game run stably?'],
  ['process', 'did the team test, iterate, document?'],
])}
<h2>How to take feedback?</h2>
<ul>
<li>Listen to the end, do not defend yourself at once. Say thanks – even for criticism.</li>
<li>Ask more: “At what moment?”, “How did you feel then?”.</li>
<li>Separate the problem from the suggested fix (remember the lesson on test results?).</li>
<li>Write notes down and decide later, with a cool head.</li>
</ul>
${KEY('A good showcase has <b>a pitch, the heart of the game, a rehearsed demo, a slice of process and questions</b>. Evaluation looks at experience, gameplay, readability, presentation, tech and process – and you take feedback calmly and take notes.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 8.3.5 and 5; Gamebook. Praxis – Textbook 2, ch. 5 (vision statement, high concept); Gamebook. Theoria – Textbook 1, ch. 13.')}`),
      tasks: [
        ORD(1, T('Ułóż części 5-minutowego pokazu.', 'Order the parts of a 5-minute showcase.'), [T('haczyk / pitch', 'hook / pitch'), T('serce gry', 'the heart of the game'), T('demo', 'demo'), T('proces i lekcja', 'process and a lesson'), T('pytania', 'questions')], T('Od zaciekawienia do rozmowy.', 'From curiosity to conversation.')),
        QZ(1, T('Który pitch jest najlepszy?', 'Which pitch is best?'), [T('„Skradanka 2D, w której kot przesuwa cienie, by ukryć się przed strażnikiem – światło to broń wroga, cień – Twoja”', '“A 2D stealth game where a cat moves shadows to hide from a guard – light is the enemy’s weapon, shadow is yours”'), T('„To bardzo fajna gra, zagrajcie”', '“It’s a really cool game, play it”'), T('„Gra ma 47 skryptów i 12 scen”', '“The game has 47 scripts and 12 scenes”'), T('„Opowiem od początku, jak wpadliśmy na pomysł…”', '“Let me tell you from the start how we got the idea…”')], T('Gatunek, akcja gracza, cel, unikalny haczyk.', 'Genre, player action, goal, unique hook.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('Demo warto przećwiczyć i mieć nagranie jako plan B.', 'Rehearse the demo and keep a recording as plan B.'), true], [T('Pierwszy zrzut ekranu najlepiej pokazuje menu opcji.', 'The first screenshot should show the options menu.'), false], [T('Na krytykę najlepiej od razu odpowiedzieć obroną.', 'Answer criticism with an immediate defence.'), false]], T('Pokazuj akcję, słuchaj spokojnie.', 'Show action, listen calmly.')),
        MATCH(1, T('Połącz kryterium oceny z pytaniem.', 'Match the criterion with a question.'), [[T('czytelność', 'readability'), T('czy gracz rozumie cel bez pomocy?', 'does the player get the goal unaided?')], [T('rozgrywka', 'gameplay'), T('czy pętla bawi i wybory są ciekawe?', 'is the loop fun, are choices interesting?')], [T('jakość techniczna', 'technical quality'), T('czy gra działa stabilnie?', 'does the game run stably?')], [T('proces', 'process'), T('czy zespół testował i iterował?', 'did the team test and iterate?')]], T('Ocena patrzy na wiele wymiarów.', 'Evaluation looks at many dimensions.')),
        CAT(2, T('Dobry czy słaby materiał prezentacyjny?', 'Good or weak presentation material?'), [T('dobry', 'good'), T('słaby', 'weak')], [[T('GIF z najciekawszą akcją', 'a GIF with the best action'), 0], [T('zwiastun 45 s z najlepszymi momentami na początku', 'a 45 s trailer with the best moments first'), 0], [T('plansza z tytułem, pitchem i kodem QR', 'a board with title, pitch and QR code'), 0], [T('zwiastun 6 minut z długim wstępem logotypów', 'a 6-minute trailer with a long logo intro'), 1], [T('zrzut ekranu ładowania', 'a loading-screen screenshot'), 1]], T('Szybko pokaż, o co chodzi.', 'Show quickly what it is about.')),
        MS(2, T('Jak dobrze przyjąć feedback po pokazie?', 'How to take feedback well after a showcase?'), [T('dopytać „w którym momencie?”', 'ask “at what moment?”'), T('podziękować i zapisać uwagi', 'say thanks and write notes'), T('oddzielić problem od proponowanego rozwiązania', 'separate the problem from the suggested fix')], [T('przerwać i wyjaśnić, że gracz grał źle', 'interrupt and explain the player played wrong'), T('od razu obiecać wszystkie zmiany', 'promise every change at once')], T('Słuchaj, notuj, decyduj później.', 'Listen, note, decide later.')),
        NUM(2, T('Pokaz trwa 5 minut, a demo zajmuje 40% czasu. Ile minut trwa demo?', 'A showcase lasts 5 minutes and the demo takes 40%. How many minutes is the demo?'), 2, T('5 × 0,4 = 2 minuty.', '5 × 0.4 = 2 minutes.'), { unit: 'min' }),
        FILL(2, T('Uzupełnij schemat pitchu.', 'Complete the pitch template.'), T('[Tytuł] to __{gatunek|||rodzaj gry}__ na [platforma], w której gracz [działanie], żeby osiągnąć __{cel}__. Wyróżnia ją [unikalny haczyk].', '[Title] is a __{genre|||game type}__ for [platform] where the player [action] to reach a __{goal}__. What sets it apart is [a unique hook].'), T('Gatunek i cel to kluczowe elementy pitchu.', 'Genre and goal are key pitch elements.')),
        QZ(2, T('W trakcie demo na żywo gra się zawiesza. Co zrobić?', 'During a live demo the game freezes. What to do?'), [T('spokojnie przejść do przygotowanego nagrania i kontynuować', 'calmly switch to the prepared recording and continue'), T('zakończyć prezentację', 'end the presentation'), T('przez 3 minuty restartować komputer w ciszy', 'restart the computer in silence for 3 minutes'), T('obwinić komputer organizatora', 'blame the organiser’s computer')], T('Plan B to część przygotowania.', 'Plan B is part of preparation.')),
        ERR(3, T('Plan prezentacji ma jeden słaby punkt. Kliknij go.', 'A presentation plan has one weak point. Click it.'), [T('0:00 – pitch i GIF z akcją', '0:00 – pitch and an action GIF'), T('0:30 – serce gry: przesuwanie cieni', '0:30 – the heart: moving shadows'), T('1:30 – demo na żywo (nagranie w zapasie)', '1:30 – live demo (recording as backup)'), T('3:30 – 15 minut omawiania całego kodu linijka po linijce', '3:30 – 15 minutes of going through all code line by line'), T('4:30 – pytania i zaproszenie do grania', '4:30 – questions and an invitation to play')], 3, T('Przekracza czas i nudzi widzów; o procesie mów krótko – jedna lekcja.', 'It overruns and bores viewers; keep process short – one lesson.'), { fix: T('3:30 – 1 minuta: co zmieniliśmy po testach i czego się nauczyliśmy.', '3:30 – 1 minute: what we changed after tests and what we learnt.') }),
        CAT(3, T('Do którego kryterium ewaluacji należy uwaga?', 'Which evaluation criterion does the note belong to?'), [T('czytelność', 'readability'), T('oprawa', 'presentation'), T('proces', 'process')], [[T('„Nie wiedziałem, co mam zrobić na pierwszym poziomie”', '“I didn’t know what to do on level one”'), 0], [T('„Kolory postaci zlewają się z tłem”', '“Character colours blend into the background”'), 1], [T('„Styl grafiki i muzyki świetnie do siebie pasują”', '“Art and music styles fit perfectly”'), 1], [T('„Zespół przeprowadził 4 rundy testów i opisał zmiany”', '“The team ran 4 test rounds and documented changes”'), 2]], T('Kryteria porządkują feedback.', 'Criteria organise feedback.')),
        NUM(3, T('Jury ocenia grę w 4 kryteriach (0–10): 8, 6, 9, 7. Ile wynosi średnia?', 'A jury scores a game on 4 criteria (0–10): 8, 6, 9, 7. What is the mean?'), 7.5, T('(8+6+9+7) ÷ 4 = 30 ÷ 4 = 7,5.', '(8+6+9+7) ÷ 4 = 30 ÷ 4 = 7.5.'), { dp: 1 }),
        MS(3, T('Co powinno znaleźć się na stronie gry?', 'What belongs on a game page?'), [T('opis i sterowanie', 'description and controls'), T('autorzy i licencje zasobów', 'authors and asset licences'), T('zrzuty ekranu z akcją', 'action screenshots'), T('link do zagrania', 'a play link')], [T('hasła do kont zespołu', 'the team’s account passwords')], T('Strona ma zachęcić i poinformować.', 'The page should attract and inform.')),
        TF(3, T('Prawda czy fałsz?', 'True or false?'), [[T('Prezentację też się projektuje – doświadczenie widza.', 'A presentation is designed too – the viewer’s experience.'), true], [T('Ewaluacja dotyczy tylko grafiki.', 'Evaluation concerns only art.'), false], [T('Uwagi warto zapisać i rozważyć na chłodno.', 'Notes are worth writing down and weighing calmly.'), true]], T('Wielowymiarowo i spokojnie.', 'Multi-dimensional and calm.')),
        PROJ(3, T('Przygotuj <b>prezentację</b> swojej gry.', 'Prepare a <b>presentation</b> of your game.'), [[T('Pitch (1–2 zdania według schematu)', 'Pitch (1–2 sentences using the template)'), 15, ''], [T('Plan 5 minut: haczyk, serce, demo, proces, pytania', '5-minute plan: hook, heart, demo, process, questions'), 30, ''], [T('Samoocena według 6 kryteriów (mocne strony i co poprawić)', 'Self-evaluation on 6 criteria (strengths and what to improve)'), 25, '']], [T('Mam plan B na demo.', 'I have a plan B for the demo.'), T('Przećwiczyłem/am pokaz z zegarkiem.', 'I rehearsed with a timer.')]),
      ],
    }),
    LES('proces', T('Analiza procesu projektowego i portfolio', 'Analysing the design process and the portfolio'), {
      theory: T(`
${KAPI('Dotarłeś do końca kursu! 🎉 Czas spojrzeć wstecz: <b>jak</b> powstawała Twoja gra, czego się nauczyłeś – i jak to pokazać światu w portfolio. Narysuj w demo ikonę swojego projektu!')}
${DEMO('pixel')}
<h2>Kamienie milowe produkcji</h2>
${TABLE(['Etap', 'Co jest gotowe'], [
  ['MVP', 'najprostsza wersja: jedna plansza, „szary sześcian”, główna czynność – czy pomysł „żyje”?'],
  ['vertical slice', 'krótki fragment (np. 3 minuty) w finalnej jakości – czy zespół dowiezie ten standard?'],
  ['alfa', 'wszystkie mechaniki; świat może być pusty, ale gra ma początek i koniec'],
  ['beta', 'wszystkie treści: grafika, poziomy, dialogi, muzyka; koniec nowych funkcji, czas na poprawki'],
  ['wersja finalna', 'stabilna, przetestowana, gotowa do wydania'],
])}
<h2>Style procesu projektowego (Gamebook)</h2>
${CARDS([
  ['🎨', 'Powłoka → Szkielet', 'Zaczynasz od tematu, świata, estetyki, a mechaniki dobierasz tak, by je wyrażały.'],
  ['🦴', 'Szkielet → Powłoka', 'Zaczynasz od mechaniki i systemu (obiekty, atrybuty, stany), a oprawę dodajesz później.'],
  ['🧑‍🤝‍🧑', 'Graczocentryczny', 'Zaczynasz od gracza: kim jest, czego potrzebuje, jakie doświadczenie ma przeżyć.'],
])}
<p>Żaden styl nie jest jedynie słuszny – ważne, by wiedzieć, którym idziesz, i świadomie go zmienić, gdy trzeba.</p>
<h2>Postmortem – sekcja zwłok projektu</h2>
${STEPS([
  ['✅', 'Co poszło dobrze?', 'Decyzje i praktyki, które warto powtórzyć.'],
  ['❌', 'Co poszło źle?', 'Problemy, ich przyczyny (nie winni!).'],
  ['📊', 'Fakty i liczby', 'Plan a rzeczywistość: czas, zakres, liczba testów, wycięte funkcje.'],
  ['📚', 'Lekcje', '3 konkretne rzeczy, które zrobisz inaczej w następnym projekcie.'],
])}
<h2>Portfolio game designera</h2>
<ul>
<li><b>Jakość ponad ilość</b> – 3 dopracowane projekty lepsze niż 15 porzuconych.</li>
<li><b>Studium przypadku</b> dla każdego projektu: cel, Twoja rola, problem, proces (szkice, prototypy, testy), wynik, lekcje.</li>
<li><b>Pokaż proces</b> – zdjęcia papierowych prototypów, whiteboxy, tabele balansu, fragmenty GDD, „przed i po” testach.</li>
<li><b>Grywalne linki</b> – itch.io lub wersja w przeglądarce; rekruter ma 2 minuty.</li>
<li><b>Uczciwość</b> – zaznaczaj, co zrobiłeś Ty, a co zespół; podawaj autorów zasobów.</li>
</ul>
${TIP('Prowadź dziennik projektu od pierwszego dnia: daty, decyzje, zrzuty ekranu. Pisanie postmortemu i portfolio z dziennikiem trwa godzinę, bez niego – dni.')}
${KEY('Analiza procesu to <b>kamienie milowe, świadomy styl projektowania i szczery postmortem</b>. Portfolio pokazuje nie tylko efekt, ale i myślenie projektanta: studia przypadków, proces, grywalne linki i uczciwe przypisanie autorstwa.')}
${SRC(`${GB1}, rozdz. 20–23 (style projektowania: Powłoka–Szkielet, Szkielet–Powłoka, projektowanie graczocentryczne); ${T3G}, rozdz. 4 (kamienie milowe: MVP, alfa, beta), 8.1 (vertical slice) i 10 (kariera i portfolio).`)}`,
      `${KAPI('You have reached the end of the course! 🎉 Time to look back: <b>how</b> your game came to be, what you learnt – and how to show it to the world in a portfolio. Draw your project’s icon in the demo!')}
${DEMO('pixel')}
<h2>Production milestones</h2>
${TABLE(['Stage', 'What is ready'], [
  ['MVP', 'the simplest version: one level, a “grey cube”, the core action – is the idea alive?'],
  ['vertical slice', 'a short slice (e.g. 3 minutes) at final quality – can the team deliver this standard?'],
  ['alpha', 'all mechanics; the world may be empty, but the game has a start and an end'],
  ['beta', 'all content: art, levels, dialogue, music; no new features, time for fixes'],
  ['final version', 'stable, tested, ready to release'],
])}
<h2>Design process styles (Gamebook)</h2>
${CARDS([
  ['🎨', 'Skin → Skeleton', 'Start from theme, world and aesthetics, then pick mechanics that express them.'],
  ['🦴', 'Skeleton → Skin', 'Start from mechanics and the system (objects, attributes, states), add presentation later.'],
  ['🧑‍🤝‍🧑', 'Player-centred', 'Start from the player: who they are, what they need, what experience they should have.'],
])}
<p>No style is the only right one – what matters is knowing which you follow and changing it consciously when needed.</p>
<h2>Postmortem – a project’s autopsy</h2>
${STEPS([
  ['✅', 'What went right?', 'Decisions and practices worth repeating.'],
  ['❌', 'What went wrong?', 'Problems and their causes (not culprits!).'],
  ['📊', 'Facts and numbers', 'Plan vs reality: time, scope, number of tests, cut features.'],
  ['📚', 'Lessons', '3 concrete things you will do differently next time.'],
])}
<h2>A game designer’s portfolio</h2>
<ul>
<li><b>Quality over quantity</b> – 3 polished projects beat 15 abandoned ones.</li>
<li><b>A case study</b> for each project: goal, your role, the problem, the process (sketches, prototypes, tests), result, lessons.</li>
<li><b>Show the process</b> – photos of paper prototypes, whiteboxes, balance tables, GDD excerpts, “before and after” tests.</li>
<li><b>Playable links</b> – itch.io or a browser build; a recruiter has 2 minutes.</li>
<li><b>Honesty</b> – mark what you did and what the team did; credit asset authors.</li>
</ul>
${TIP('Keep a project journal from day one: dates, decisions, screenshots. Writing a postmortem and portfolio with a journal takes an hour; without one – days.')}
${KEY('Analysing the process means <b>milestones, a conscious design style and an honest postmortem</b>. A portfolio shows not just the result but the designer’s thinking: case studies, process, playable links and honest credit.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 20–23 (design styles: Skin–Skeleton, Skeleton–Skin, player-centred design); Turniej Trojgamiczny 2025/26 compendium, ch. 4, 8.1 and 10.')}`),
      tasks: [
        ORD(1, T('Ułóż kamienie milowe produkcji.', 'Order the production milestones.'), ['MVP', 'vertical slice', T('alfa', 'alpha'), 'beta', T('wersja finalna', 'final version')], T('Od „czy to żyje?” do „gotowe do wydania”.', 'From “is it alive?” to “ready to ship”.')),
        MATCH(1, T('Połącz styl procesu z punktem startu.', 'Match the process style with its starting point.'), [[T('Powłoka → Szkielet', 'Skin → Skeleton'), T('temat, świat, estetyka', 'theme, world, aesthetics')], [T('Szkielet → Powłoka', 'Skeleton → Skin'), T('mechanika i system', 'mechanics and system')], [T('graczocentryczny', 'player-centred'), T('potrzeby i doświadczenie gracza', 'the player’s needs and experience')]], T('Trzy drogi do dobrej gry.', 'Three roads to a good game.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('W wersji beta wciąż dodaje się nowe funkcje.', 'In beta new features are still added.'), false], [T('Postmortem szuka przyczyn, a nie winnych.', 'A postmortem seeks causes, not culprits.'), true], [T('W portfolio 3 dopracowane projekty są lepsze niż 15 porzuconych.', 'In a portfolio 3 polished projects beat 15 abandoned ones.'), true]], T('Jakość i uczciwość.', 'Quality and honesty.')),
        CAT(1, T('Który etap opisuje zdanie?', 'Which stage does it describe?'), ['MVP', T('alfa', 'alpha'), 'beta'], [[T('jedna plansza i szary sześcian, który skacze', 'one level and a jumping grey cube'), 0], [T('wszystkie mechaniki działają, świat jest jeszcze pusty', 'all mechanics work, the world is still empty'), 1], [T('cała grafika i poziomy są w grze, teraz tylko poprawki', 'all art and levels are in, now only fixes'), 2], [T('zespół przestaje dodawać nowe funkcje', 'the team stops adding new features'), 2]], T('Każdy etap ma swój cel.', 'Each stage has its goal.')),
        QZ(2, T('Po co robi się vertical slice?', 'Why make a vertical slice?'), [T('by sprawdzić, czy zespół dowiezie finalną jakość, i ocenić, ile zajmie cała gra', 'to check the team can deliver final quality and estimate the whole game’s time'), T('by wydać grę szybciej', 'to release faster'), T('by pominąć testy', 'to skip testing'), T('by zrobić zwiastun bez gry', 'to make a trailer without a game')], T('3 minuty idealnej gry w 2 miesiące = lata na całość – czas na cięcia.', '3 perfect minutes in 2 months = years for the whole – time to cut.')),
        MS(2, T('Co pokazać w studium przypadku w portfolio?', 'What to show in a portfolio case study?'), [T('swoją rolę w zespole', 'your role in the team'), T('zdjęcia papierowego prototypu i whiteboksu', 'photos of the paper prototype and whitebox'), T('zmiany „przed i po” testach', '“before and after” test changes'), T('wnioski i lekcje', 'conclusions and lessons')], [T('przypisanie sobie pracy całego zespołu', 'claiming the whole team’s work')], T('Pokaż myślenie i bądź uczciwy.', 'Show thinking and be honest.')),
        NUM(2, T('Zaplanowano 12 funkcji, a do wersji finalnej trafiło 9. Jaki procent funkcji wycięto?', '12 features were planned and 9 made the final version. What percentage was cut?'), 25, T('(12 − 9) ÷ 12 = 3 ÷ 12 = 25%.', '(12 − 9) ÷ 12 = 3 ÷ 12 = 25%.'), { unit: '%' }),
        CAT(2, T('Postmortem: dobrze czy źle?', 'Postmortem: went right or wrong?'), [T('poszło dobrze', 'went right'), T('poszło źle', 'went wrong')], [[T('papierowy prototyp wcześnie wykrył nudną mechanikę', 'a paper prototype caught a boring mechanic early'), 0], [T('cotygodniowe testy z nowymi osobami', 'weekly tests with new people'), 0], [T('grafika zrobiona przed testem układu poziomów', 'art made before testing level layouts'), 1], [T('brak kontroli wersji – utrata dnia pracy', 'no version control – a day of work lost'), 1]], T('Postmortem uczy na faktach.', 'A postmortem teaches from facts.')),
        QZ(3, T('Projektant zaczął od świata steampunkowego miasta i dopiero potem wymyślał mechaniki pasujące do klimatu. Jaki to styl?', 'A designer started with a steampunk city world and only then invented mechanics to fit. Which style?'), [T('Powłoka → Szkielet', 'Skin → Skeleton'), T('Szkielet → Powłoka', 'Skeleton → Skin'), T('graczocentryczny', 'player-centred'), T('brak stylu', 'no style')], T('Najpierw powłoka (temat), potem szkielet (mechanika).', 'Skin (theme) first, then skeleton (mechanics).')),
        ERR(3, T('Postmortem projektu ma jeden wpis łamiący zasady postmortemu. Kliknij go.', 'A project postmortem has one entry breaking postmortem rules. Click it.'), [T('Dobrze: 5 rund testów, każda z poprawkami', 'Right: 5 test rounds, each with fixes'), T('Źle: zakres za duży – wycięliśmy 3 z 12 funkcji', 'Wrong: scope too big – we cut 3 of 12 features'), T('Źle: wszystko przez Kubę, bo jest leniwy', 'Wrong: it was all Kuba’s fault because he is lazy'), T('Fakty: plan 6 tygodni, realnie 8', 'Facts: planned 6 weeks, actually 8'), T('Lekcja: następnym razem vertical slice w 2. tygodniu', 'Lesson: next time a vertical slice in week 2')], 2, T('Postmortem szuka przyczyn w procesie, nie obwinia osób.', 'A postmortem looks for causes in the process, it does not blame people.'), { fix: T('Źle: zadania graficzne były niedoszacowane i nikt nie widział ich postępu na tablicy.', 'Wrong: art tasks were underestimated and nobody saw their progress on the board.') }),
        NUM(3, T('Zaplanowano 6 tygodni pracy, a projekt zajął 8. O ile procent przekroczono plan?', '6 weeks were planned, the project took 8. By what percentage was the plan exceeded (round to whole)?'), 33, T('(8 − 6) ÷ 6 ≈ 0,33 ≈ 33%.', '(8 − 6) ÷ 6 ≈ 0.33 ≈ 33%.'), { unit: '%' }),
        MS(3, T('Rekruter ma 2 minuty na Twoje portfolio. Co pomoże?', 'A recruiter has 2 minutes for your portfolio. What helps?'), [T('grywalny link w przeglądarce', 'a playable browser link'), T('krótki opis roli i najważniejszej decyzji projektowej', 'a short description of your role and key design decision'), T('GIF z rozgrywką na górze strony', 'a gameplay GIF at the top')], [T('archiwum ZIP 2 GB bez opisu', 'a 2 GB ZIP with no description'), T('50 niedokończonych projektów', '50 unfinished projects')], T('Szybko, konkretnie, grywalnie.', 'Fast, concrete, playable.')),
        ORD(3, T('Ułóż elementy studium przypadku w portfolio.', 'Order the elements of a portfolio case study.'), [T('cel projektu i moja rola', 'project goal and my role'), T('problem do rozwiązania', 'the problem to solve'), T('proces: szkice, prototypy, testy', 'process: sketches, prototypes, tests'), T('wynik', 'result'), T('lekcje', 'lessons')], T('Opowieść o myśleniu projektanta.', 'A story of a designer’s thinking.')),
        TF(3, T('Prawda czy fałsz?', 'True or false?'), [[T('Dziennik projektu ułatwia pisanie postmortemu.', 'A project journal makes writing a postmortem easier.'), true], [T('Istnieje tylko jeden poprawny styl projektowania gier.', 'There is only one correct game design style.'), false], [T('W portfolio warto podawać autorów użytych zasobów.', 'A portfolio should credit asset authors.'), true]], T('Świadomy proces, uczciwe portfolio.', 'A conscious process, an honest portfolio.')),
        PROJ(3, T('Napisz <b>postmortem</b> swojego projektu i <b>studium przypadku</b> do portfolio. To Twoja praca dyplomowa z CappyPasta – Game Design! 🎓', 'Write a <b>postmortem</b> of your project and a portfolio <b>case study</b>. This is your CappyPasta – Game Design final project! 🎓'), [[T('Postmortem: dobrze / źle / fakty / 3 lekcje', 'Postmortem: right / wrong / facts / 3 lessons'), 40, ''], [T('Styl procesu i kamienie milowe, które przeszedłeś/aś', 'Process style and milestones you passed'), 20, ''], [T('Studium przypadku: cel, rola, problem, proces, wynik', 'Case study: goal, role, problem, process, result'), 40, '']], [T('Szukam przyczyn, nie winnych.', 'I look for causes, not culprits.'), T('Zaznaczyłem/am, co zrobiłem/am sam/a, a co zespół.', 'I marked what I did and what the team did.'), T('Dodałem/am grywalny link lub zdjęcia procesu.', 'I added a playable link or process photos.')]),
      ],
    }),
  ],
});

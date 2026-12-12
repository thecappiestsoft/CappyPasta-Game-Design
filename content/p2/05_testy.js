// P2 · 5: Playtesty – planowanie i przeprowadzanie; interpretacja wyników testów; projektowanie gier wieloosobowych
CH({
  id: 'testy2', icon: { neutral: '🧪', archeolog: '🔍', astronauta: '👩‍🚀', cukiernik: '👅' },
  name: { neutral: T('Testy, dane i gra z innymi', 'Tests, data and playing with others'), archeolog: T('Ekspedycja badawcza', 'The research expedition'), astronauta: T('Symulator i załoga', 'The simulator and the crew'), cukiernik: T('Degustacja i przyjęcie', 'Tasting and the party') },
  topic: T('Playtesty wg J. Schella i Gamebooka: typy testów, pięć pytań (po co, z kim, gdzie, co, jak), zachowanie prowadzącego, obserwacja; interpretacja wyników: ankieta i wywiad, dane jakościowe i ilościowe, telemetria, mapy cieplne, priorytety poprawek; gry wieloosobowe: tryby, współpraca i rywalizacja, matchmaking, balans asymetryczny, komunikacja, toksyczność, opóźnienia sieci', 'Playtests after J. Schell and Gamebook: test types, five questions (why, who, where, what, how), facilitator behaviour, observation; interpreting results: surveys and interviews, qualitative and quantitative data, telemetry, heatmaps, fix priorities; multiplayer games: modes, co-op and competition, matchmaking, asymmetric balance, communication, toxicity, network latency'),
  ek: ['4.2', '2.3', '1.2'],
  lessons: [
    LES('playtest', T('Playtesty – planowanie i przeprowadzanie testów gry', 'Playtests – planning and running game tests'), {
      theory: T(`
${KAPI('Jesse Schell mówi, że playtest to <b>prototyp doświadczenia</b>. Testowanie bywa najmniej lubianą częścią pracy projektanta – ale bez niego zgadujesz. Nauczmy się robić to dobrze!')}
<h2>Pięć typów testów</h2>
${TABLE(['Typ', 'Kto i kiedy', 'Cel'], [
  ['grupy fokusowe', 'wydawca, przed produkcją', 'preferencje odbiorców, nie konkretna gra'],
  ['testy w procesie kreatywnym', 'zespół, od pierwszej mechaniki', 'szybkie, krótkie; zasady można zmieniać w trakcie'],
  ['playtesty', 'gracze, od prototypu alfa', 'doświadczenie, trudność, frajda, strategie'],
  ['testy UX/UI', 'gracze, osobno', 'płynność interakcji, czytelność interfejsu'],
  ['testy QA', 'testerzy jakości', 'błędy techniczne – nie design'],
])}
<h2>Pięć pytań planowania</h2>
${CARDS([
  ['❓', 'Po co?', 'Czego chcesz się dowiedzieć? Im więcej szczegółowych pytań, tym lepiej. „Czy gra jest dobra?” to za mało.'],
  ['👥', 'Z kim?', 'Kolejno: twórcy → rodzina i przyjaciele → zapaleni gracze → docelowi odbiorcy.'],
  ['📍', 'Gdzie?', 'Studio, laboratorium, miejsce publiczne, dom testera, internet – każde ma wady i zalety.'],
  ['🔎', 'Co?', 'Informacje, których szukasz, i te, o których nie wiedziałeś, że ich szukasz – niespodzianki!'],
  ['🛠️', 'Jak?', 'Ile powiedzieć na start, czy być na miejscu, co obserwować, jak notować.'],
])}
<h2>Zasady prowadzącego</h2>
<ul>
<li>Tłumacz grę tylko wtedy, gdy ona sama jeszcze nie potrafi (brak instrukcji, interfejsu).</li>
<li><b>Nie graj za testera</b>, nie oceniaj jego decyzji, nie podsuwaj optymalnych rozwiązań.</li>
<li>Dopóki gracz jest zaangażowany, a nie sfrustrowany – pozwól mu samemu szukać wyjścia.</li>
<li>Nie przerywaj bez potrzeby. Test nie jest po to, by projektant usłyszał komplementy!</li>
</ul>
<h2>Co obserwować?</h2>
${STEPS([
  ['👀', 'Na co patrzą?', 'Tam szukają informacji – czy ją znajdują?'],
  ['🕹️', 'Co robią?', 'Jak używają sterowania, czego używają najczęściej, a czego wcale?'],
  ['😮', 'Jakie emocje?', 'Mowa ciała, miny – czy zgadzają się z tym, co mówią?'],
  ['🎲', 'Co dzieje się z grą?', 'Kto wygrywa, jaką strategią, jak długo trwa rozgrywka?'],
])}
${TIP('Notuj, notuj, notuj. Przygotuj tabelkę do zaznaczania (np. ile razy gracz zginął w danym miejscu). Za zgodą testerów nagraj sesję – obejrzenie nagrania bez dźwięku świetnie pokazuje mowę ciała.')}
${KEY('Dobry playtest zaczyna się od <b>pytań</b>: po co, z kim, gdzie, co i jak. Prowadzący obserwuje i notuje, nie gra za testera i nie broni swojego projektu.')}
${SRC(`${GB2}, rozdz. 4 „Jak planować i prowadzić testy?” (na podstawie J. Schell, „The Art of Game Design”); ${T3G}, rozdz. 4.4 „Testowanie”.`)}`,
      `${KAPI('Jesse Schell says a playtest is <b>a prototype of experience</b>. Testing may be a designer’s least favourite job – but without it you are guessing. Let us learn to do it well!')}
<h2>Five test types</h2>
${TABLE(['Type', 'Who and when', 'Goal'], [
  ['focus groups', 'the publisher, before production', 'audience preferences, not a specific game'],
  ['creative-process tests', 'the team, from the first mechanic', 'quick, short; rules may change mid-game'],
  ['playtests', 'players, from the alpha prototype', 'experience, difficulty, fun, strategies'],
  ['UX/UI tests', 'players, separately', 'smooth interaction, readable interface'],
  ['QA tests', 'quality testers', 'technical bugs – not design'],
])}
<h2>Five planning questions</h2>
${CARDS([
  ['❓', 'Why?', 'What do you want to learn? The more detailed questions, the better. “Is the game good?” is not enough.'],
  ['👥', 'Who?', 'In order: makers → family and friends → hardcore players → the target audience.'],
  ['📍', 'Where?', 'Studio, lab, public place, the tester’s home, online – each has pros and cons.'],
  ['🔎', 'What?', 'Information you are looking for, and information you did not know you were looking for – surprises!'],
  ['🛠️', 'How?', 'How much to say first, whether to be present, what to observe, how to take notes.'],
])}
<h2>Facilitator rules</h2>
<ul>
<li>Explain the game only when it cannot yet do so itself (no manual, no interface).</li>
<li><b>Do not play for the tester</b>, do not judge their decisions, do not suggest optimal solutions.</li>
<li>While the player is engaged, not frustrated – let them find the way out themselves.</li>
<li>Do not interrupt needlessly. A test is not for the designer to collect compliments!</li>
</ul>
<h2>What to observe?</h2>
${STEPS([
  ['👀', 'Where do they look?', 'There they seek information – do they find it?'],
  ['🕹️', 'What do they do?', 'How do they use controls, what do they use most, and what never?'],
  ['😮', 'What emotions?', 'Body language, faces – do they match what is said?'],
  ['🎲', 'What happens in the game?', 'Who wins, with what strategy, how long does a session last?'],
])}
${TIP('Note, note, note. Prepare a tally sheet (e.g. how many times players died at a spot). With testers’ consent record the session – watching it muted shows body language brilliantly.')}
${KEY('A good playtest starts with <b>questions</b>: why, who, where, what and how. The facilitator observes and notes, does not play for the tester and does not defend the design.')}
${SRC('Gamebook. Praxis – Textbook 2, ch. 4 (based on J. Schell, “The Art of Game Design”); Turniej Trojgamiczny 2025/26 compendium, ch. 4.4.')}`),
      tasks: [
        ORD(1, T('Ułóż grupy testerów w kolejności zalecanej przez Gamebook.', 'Order tester groups as Gamebook recommends.'), [T('twórcy gry', 'the game’s makers'), T('rodzina i przyjaciele', 'family and friends'), T('zapaleni gracze', 'hardcore players'), T('docelowi odbiorcy', 'the target audience')], T('Od najbliższych do najbardziej „świeżych” oczu.', 'From the closest to the freshest eyes.')),
        MATCH(1, T('Połącz typ testu z celem.', 'Match the test type with its goal.'), [[T('testy QA', 'QA tests'), T('wyłapanie błędów technicznych', 'catching technical bugs')], [T('testy UX/UI', 'UX/UI tests'), T('płynność i czytelność interfejsu', 'interface smoothness and readability')], [T('playtesty', 'playtests'), T('doświadczenie i frajda z gry', 'game experience and fun')], [T('grupy fokusowe', 'focus groups'), T('preferencje potencjalnych odbiorców', 'potential audience preferences')]], T('Każdy test odpowiada na inne pytania.', 'Each test answers different questions.')),
        TF(1, T('Prawda czy fałsz – zasady prowadzącego test?', 'True or false – facilitator rules?'), [[T('Prowadzący powinien podpowiadać optymalne ruchy.', 'The facilitator should suggest optimal moves.'), false], [T('Nie należy oceniać decyzji testera.', 'Do not judge the tester’s decisions.'), true], [T('Test służy temu, by projektant usłyszał pochwały.', 'A test is for the designer to hear praise.'), false], [T('Można przerwać grę, by zadać kluczowe pytanie.', 'You may pause the game to ask a key question.'), true]], T('Obserwuj, nie sprzedawaj gry.', 'Observe, do not sell the game.')),
        CAT(2, T('Zaleta czy wada testów z rodziną i przyjaciółmi?', 'Pro or con of testing with family and friends?'), [T('zaleta', 'pro'), T('wada', 'con')], [[T('łatwo wytłumaczyć im zasady', 'easy to explain the rules to them'), 0], [T('wiemy, jak się z nimi komunikować', 'we know how to talk with them'), 0], [T('nie chcą ranić naszych uczuć', 'they do not want to hurt our feelings'), 1], [T('mogą „zmuszać się” do polubienia gry', 'they may “force themselves” to like the game'), 1]], T('Feedback bliskich trzeba filtrować.', 'Feedback from loved ones needs filtering.')),
        MS(2, T('Które pytania są dobre na playtest?', 'Which questions suit a playtest?'), [T('Czy w grze jest dominująca strategia?', 'Is there a dominant strategy?'), T('Czy poziom 3 nie frustruje graczy?', 'Does level 3 frustrate players?'), T('Czy postać skacze za wysoko?', 'Does the character jump too high?')], [T('Czy gra jest dobra?', 'Is the game good?'), T('Czy lubisz mnie jako projektanta?', 'Do you like me as a designer?')], T('Konkretne pytania = użyteczne odpowiedzi.', 'Specific questions = useful answers.')),
        QZ(2, T('Które miejsce testów daje najbardziej naturalne zachowania graczy, ale ogranicza obserwację?', 'Which test location gives the most natural behaviour but limits observation?'), [T('dom testera', 'the tester’s home'), T('laboratorium', 'a lab'), T('studio gier', 'a game studio'), T('konferencja', 'a conference')], T('Naturalne środowisko gry, ale twoja obecność wpływa na graczy.', 'The game’s natural habitat, but your presence affects players.')),
        NUM(2, T('Na teście 6 z 8 graczy zginęło w tej samej pułapce. Jaki to procent?', 'In a test 6 of 8 players died in the same trap. What percentage?'), 75, T('6 ÷ 8 = 0,75 = 75%.', '6 ÷ 8 = 0.75 = 75%.'), { unit: '%' }),
        ORD(3, T('Ułóż cztery obszary obserwacji wymienione w Gamebooku.', 'Order the four observation areas listed in Gamebook.'), [T('na co patrzą gracze', 'where players look'), T('co robią gracze', 'what players do'), T('jakie emocje widać', 'what emotions show'), T('co dzieje się z grą', 'what happens in the game')], T('Spojrzenie, działanie, emocje, przebieg gry.', 'Gaze, action, emotion, game flow.')),
        ERR(3, T('Scenariusz playtestu ma jeden błąd prowadzącego. Kliknij go.', 'A playtest script has one facilitator mistake. Click it.'), [T('Przed grą: krótko, z kartki, wyjaśniamy cel testu', 'Before play: briefly, from notes, explain the test’s purpose'), T('Prosimy o zgodę na nagranie sesji', 'Ask for consent to record the session'), T('Gdy gracz utknie, od razu pokazujemy mu rozwiązanie zagadki', 'When the player gets stuck, immediately show the puzzle solution'), T('Notujemy w tabelce każdą śmierć i jej miejsce', 'Tally every death and its location'), T('Po grze: krótka ankieta, potem rozmowa', 'After play: a short survey, then a chat')], 2, T('Podsuwanie rozwiązań psuje wynik – nie dowiesz się, czy zagadka jest czytelna.', 'Giving solutions spoils results – you never learn if the puzzle is readable.'), { fix: T('Czekamy; pomagamy dopiero, gdy gracz jest wyraźnie sfrustrowany, i notujemy to.', 'Wait; help only when the player is clearly frustrated, and note it.') }),
        PROJ(3, T('Zaplanuj <b>playtest</b> swojej gry według pięciu pytań i przeprowadź go z co najmniej jedną osobą.', 'Plan a <b>playtest</b> of your game with the five questions and run it with at least one person.'), [[T('Po co? – lista co najmniej 4 konkretnych pytań', 'Why? – at least 4 specific questions'), 20, ''], [T('Z kim, gdzie i jak? (co powiesz na start?)', 'Who, where and how? (what will you say first?)'), 20, ''], [T('Notatki z obserwacji: patrzenie, działanie, emocje, przebieg', 'Observation notes: gaze, actions, emotions, flow'), 25, '']], [T('Nie podpowiadałem/am i nie broniłem/am gry.', 'I did not give hints or defend the game.'), T('Zanotowałem/am co najmniej jedną niespodziankę.', 'I noted at least one surprise.')]),
      ],
    }),
    LES('wyniki', T('Interpretacja wyników testów i wprowadzanie zmian', 'Interpreting test results and making changes'), {
      theory: T(`
${KAPI('Masz stos notatek, ankiet i nagrań. Co teraz? Testerzy często <b>trafnie wskazują problem, ale źle podpowiadają rozwiązanie</b>. Twoja praca to zrozumieć przyczynę.')}
<h2>Zbieranie informacji po teście</h2>
${VS(['📋 Ankieta', ['proste, zamknięte pytania', '5 pytań to dobra liczba, nie więcej niż 10', 'zamiast skali 1–6 – słowa: doskonale, dobrze, zadowalająco, słabo, fatalnie', 'zdjęcia elementów, o które pytasz', 'zaraz po teście – na świeżo']], ['🎙️ Wywiad', ['otwarte pytania, elastyczna kolejność', 'jedna osoba naraz', 'ego „na parking” – rozmówca nie może bać się krytyki', 'bez żargonu; nie oczekuj gotowych rozwiązań', 'można po kilku dniach – na chłodno']])}
<h2>Dane jakościowe i ilościowe</h2>
${TABLE(['Rodzaj', 'Przykłady', 'Mówi nam'], [
  ['jakościowe', 'wypowiedzi, miny, notatki, wywiady', '<b>dlaczego</b> coś się dzieje'],
  ['ilościowe', 'czas przejścia, liczba śmierci, procent ukończenia, wybory', '<b>co i jak często</b> się dzieje'],
  ['telemetria', 'automatyczny zapis zdarzeń w grze', 'wzorce u setek graczy'],
  ['mapa cieplna', 'miejsca śmierci lub ruchu na mapie poziomu', 'gdzie są problemy w przestrzeni'],
])}
<h2>Od obserwacji do zmiany</h2>
${STEPS([
  ['🗂️', 'Zbierz i pogrupuj', 'Podobne uwagi razem: „zgubiłem się”, „nie wiedziałem, dokąd iść” → problem nawigacji.'],
  ['🔍', 'Znajdź przyczynę', 'Objaw: „boss jest za trudny”. Przyczyna? Może atak nie jest zapowiedziany, a nie – za dużo życia.'],
  ['⚖️', 'Ustal priorytety', 'Jak często? Jak poważnie? Jak drogo naprawić? Najpierw częste i poważne.'],
  ['🔧', 'Zmień jedną rzecz', 'Jedna zmiana naraz – inaczej nie wiesz, co pomogło.'],
  ['🔁', 'Przetestuj ponownie', 'Sprawdź, czy zmiana rozwiązała problem i nie stworzyła nowego.'],
])}
${TABLE(['Problem', 'Częstotliwość', 'Waga', 'Koszt', 'Priorytet'], [['gracze gubią się w lesie', '7/8', 'wysoka', 'niski', '🔴 1'], ['za cichy dźwięk monety', '2/8', 'niska', 'niski', '🟡 3'], ['boss frustruje', '5/8', 'wysoka', 'średni', '🔴 2'], ['nudny kolor menu', '1/8', 'niska', 'niski', '⚪ 4']])}
${WARN('Uważaj na pułapki: jeden głośny tester to nie większość; Twoje przywiązanie do pomysłu to nie argument; „dodajmy więcej” rzadko jest najlepszą odpowiedzią.')}
${KEY('Wyniki testów zbierasz <b>ankietą i wywiadem</b>, łączysz dane jakościowe (dlaczego) z ilościowymi (co i ile), szukasz <b>przyczyny</b>, ustalasz priorytety i zmieniasz jedną rzecz naraz.')}
${SRC(`${GB2}, rozdz. 4 (ankieta ewaluacyjna, wywiad); J. Schell, „The Art of Game Design”, rozdz. o playtestach; ${T3G}, rozdz. 4.4.`)}`,
      `${KAPI('You have a pile of notes, surveys and recordings. Now what? Testers often <b>point at the problem accurately but suggest the wrong fix</b>. Your job is to understand the cause.')}
<h2>Gathering information after a test</h2>
${VS(['📋 Survey', ['simple, closed questions', '5 questions is a good number, no more than 10', 'instead of a 1–6 scale – words: excellent, good, fair, poor, terrible', 'pictures of the elements you ask about', 'right after the test – while fresh']], ['🎙️ Interview', ['open questions, flexible order', 'one person at a time', 'park your ego – the interviewee must not fear criticism', 'no jargon; do not expect ready solutions', 'can be a few days later – with a cool head']])}
<h2>Qualitative and quantitative data</h2>
${TABLE(['Kind', 'Examples', 'Tells us'], [
  ['qualitative', 'comments, faces, notes, interviews', '<b>why</b> something happens'],
  ['quantitative', 'completion time, deaths, completion rate, choices', '<b>what and how often</b> it happens'],
  ['telemetry', 'automatic logging of in-game events', 'patterns across hundreds of players'],
  ['heatmap', 'death or movement spots on the level map', 'where spatial problems are'],
])}
<h2>From observation to change</h2>
${STEPS([
  ['🗂️', 'Collect and group', 'Similar notes together: “I got lost”, “I did not know where to go” → a navigation problem.'],
  ['🔍', 'Find the cause', 'Symptom: “the boss is too hard”. Cause? Maybe an attack is not telegraphed – not too much health.'],
  ['⚖️', 'Prioritise', 'How often? How serious? How costly to fix? Frequent and serious first.'],
  ['🔧', 'Change one thing', 'One change at a time – otherwise you do not know what helped.'],
  ['🔁', 'Retest', 'Check the change solved the problem and did not create a new one.'],
])}
${TABLE(['Problem', 'Frequency', 'Severity', 'Cost', 'Priority'], [['players get lost in the forest', '7/8', 'high', 'low', '🔴 1'], ['coin sound too quiet', '2/8', 'low', 'low', '🟡 3'], ['the boss frustrates', '5/8', 'high', 'medium', '🔴 2'], ['boring menu colour', '1/8', 'low', 'low', '⚪ 4']])}
${WARN('Beware of traps: one loud tester is not the majority; your attachment to an idea is not an argument; “let’s add more” is rarely the best answer.')}
${KEY('You gather results with <b>surveys and interviews</b>, combine qualitative (why) and quantitative (what, how much) data, look for <b>the cause</b>, prioritise, and change one thing at a time.')}
${SRC('Gamebook. Praxis – Textbook 2, ch. 4; J. Schell, “The Art of Game Design”; Turniej Trojgamiczny 2025/26 compendium, ch. 4.4.')}`),
      tasks: [
        CAT(1, T('Dane jakościowe czy ilościowe?', 'Qualitative or quantitative data?'), [T('jakościowe', 'qualitative'), T('ilościowe', 'quantitative')], [[T('„Czułem się zagubiony w lesie”', '“I felt lost in the forest”'), 0], [T('zmarszczone brwi przy zagadce', 'a frown at the puzzle'), 0], [T('średni czas przejścia: 12 minut', 'average completion time: 12 minutes'), 1], [T('62% graczy wybrało miecz', '62% of players chose the sword'), 1], [T('liczba śmierci na poziomie 2', 'number of deaths on level 2'), 1]], T('Jakościowe – dlaczego; ilościowe – ile.', 'Qualitative – why; quantitative – how much.')),
        MATCH(1, T('Połącz narzędzie z dobrą praktyką.', 'Match the tool with a good practice.'), [[T('ankieta', 'survey'), T('5–10 zamkniętych pytań', '5–10 closed questions')], [T('wywiad', 'interview'), T('jedna osoba naraz, pytania otwarte', 'one person at a time, open questions')], [T('mapa cieplna', 'heatmap'), T('miejsca śmierci na mapie', 'death spots on the map')], [T('telemetria', 'telemetry'), T('automatyczny zapis zdarzeń', 'automatic event logging')]], T('Każde narzędzie zbiera inne dane.', 'Each tool gathers different data.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('Lepiej zmieniać jedną rzecz naraz.', 'Better to change one thing at a time.'), true], [T('Jeden głośny tester reprezentuje wszystkich graczy.', 'One loud tester represents all players.'), false], [T('W ankiecie warto używać słów zamiast skali liczbowej.', 'Words instead of a numeric scale suit a survey.'), true]], T('Wnioski z wielu źródeł, zmiany pojedynczo.', 'Conclusions from many sources, changes one by one.')),
        ORD(2, T('Ułóż kroki od obserwacji do zmiany.', 'Order the steps from observation to change.'), [T('zbierz i pogrupuj uwagi', 'collect and group notes'), T('znajdź przyczynę', 'find the cause'), T('ustal priorytety', 'prioritise'), T('zmień jedną rzecz', 'change one thing'), T('przetestuj ponownie', 'retest')], T('Najpierw zrozum, potem zmieniaj.', 'Understand first, then change.')),
        QZ(2, T('Testerzy mówią: „Boss jest za trudny, daj mu mniej życia”. Nagrania pokazują, że giną od jednego ataku, którego nie widać. Jaka jest przyczyna?', 'Testers say: “The boss is too hard, give it less health”. Recordings show they die to one attack they cannot see. What is the cause?'), [T('atak nie jest telegrafowany – trzeba go zapowiedzieć', 'the attack is not telegraphed – it needs a warning'), T('boss ma za dużo życia', 'the boss has too much health'), T('gracze są za słabi', 'players are too weak'), T('muzyka jest za głośna', 'the music is too loud')], T('Tester trafnie wskazał problem, ale nie przyczynę.', 'The tester spotted the problem but not its cause.')),
        MS(2, T('Które pytania pasują do ankiety po teście?', 'Which questions fit a post-test survey?'), [T('Jak oceniasz sterowanie? (doskonale … fatalnie)', 'How do you rate the controls? (excellent … terrible)'), T('Czy wiedziałeś, jaki jest cel poziomu? (tak/nie)', 'Did you know the level goal? (yes/no)'), T('Który poziom był najtrudniejszy? (lista)', 'Which level was hardest? (list)')], [T('Opisz w 500 słowach całą swoją filozofię gier', 'Describe your whole game philosophy in 500 words'), T('Jak przeprojektowałbyś system walki od zera?', 'How would you redesign combat from scratch?')], T('Ankieta – krótkie, zamknięte pytania.', 'Survey – short, closed questions.')),
        NUM(2, T('Poziom ukończyło 18 z 24 testerów. Jaki to procent ukończenia?', '18 of 24 testers completed a level. What completion rate?'), 75, T('18 ÷ 24 = 0,75 = 75%.', '18 ÷ 24 = 0.75 = 75%.'), { unit: '%' }),
        NUM(3, T('Pięciu testerów przechodziło poziom w czasie: 8, 10, 12, 9 i 11 minut. Ile wynosi średnia (w minutach)?', 'Five testers completed a level in 8, 10, 12, 9 and 11 minutes. What is the mean (minutes)?'), 10, T('(8+10+12+9+11) ÷ 5 = 50 ÷ 5 = 10.', '(8+10+12+9+11) ÷ 5 = 50 ÷ 5 = 10.'), { unit: 'min' }),
        ERR(3, T('Plan zmian po teście ma jeden błąd metodyczny. Kliknij go.', 'A post-test change plan has one method mistake. Click it.'), [T('Pogrupowaliśmy 40 uwag w 6 problemów', 'We grouped 40 notes into 6 problems'), T('Najczęstszy problem: gubienie się w lesie (7/8 osób)', 'Most common problem: getting lost in the forest (7/8 people)'), T('Przyczyna: brak punktu orientacyjnego widocznego z wejścia', 'Cause: no landmark visible from the entrance'), T('W jednej wersji zmieniamy naraz las, walkę, muzykę, sterowanie i całe menu', 'In one build we change the forest, combat, music, controls and the whole menu at once'), T('Po zmianie: ponowny test z nowymi osobami', 'After the change: a retest with new people')], 3, T('Zbyt wiele zmian naraz – nie wiadomo, co pomogło lub zaszkodziło.', 'Too many changes at once – you cannot tell what helped or hurt.'), { fix: T('Najpierw zmieniamy tylko las (wieża jako punkt orientacyjny) i testujemy.', 'First change only the forest (a tower landmark) and test.') }),
        PROJ(3, T('Przeanalizuj <b>wyniki testu</b> (swojego z poprzedniej lekcji lub wymyślonego) i zaplanuj zmiany.', 'Analyse <b>test results</b> (your own from the last lesson or made up) and plan changes.'), [[T('Pogrupowane problemy (min. 3) z częstotliwością', 'Grouped problems (at least 3) with frequency'), 20, ''], [T('Przyczyna każdego problemu (nie tylko objaw)', 'The cause of each problem (not just the symptom)'), 20, ''], [T('Tabela priorytetów i plan pierwszej zmiany', 'Priority table and the first change plan'), 20, '']], [T('Odróżniłem/am objaw od przyczyny.', 'I separated symptom from cause.'), T('Zmieniam jedną rzecz naraz.', 'I change one thing at a time.')]),
      ],
    }),
    LES('multi', T('Projektowanie gier wieloosobowych', 'Designing multiplayer games'), {
      theory: T(`
${KAPI('Gra z innymi to zupełnie inna bajka: ludzie są nieprzewidywalni, sprytni i… czasem złośliwi. Gamebook przypomina wnioski Bartle’a: w grach online trzeba <b>utrzymywać balans między typami graczy</b>, inaczej nikt się nie bawi.')}
<h2>Tryby gry wieloosobowej</h2>
${TABLE(['Tryb', 'Opis', 'Przykład'], [
  ['kooperacja (co-op)', 'wspólny cel przeciw grze', 'gotowanie pod presją czasu, wspólne zwiedzanie lochów'],
  ['rywalizacja 1 na 1', 'pojedynek', 'bijatyki, szachy online'],
  ['drużyny (PvP)', 'zespół przeciw zespołowi', 'strzelanki drużynowe, MOBA'],
  ['wszyscy na wszystkich', 'każdy sam', 'battle royale, wyścigi'],
  ['asymetryczna', 'strony mają różne cele i moce', 'jeden potwór kontra czterech uciekinierów'],
  ['lokalna / online', 'jeden ekran lub sieć', 'kanapowy co-op, gry sieciowe'],
])}
<h2>Wyzwania projektanta</h2>
${CARDS([
  ['⚖️', 'Balans', 'Każda postać, broń i strona musi mieć szansę. W asymetrii balansujesz całe doświadczenie, nie tylko liczby.'],
  ['🎯', 'Matchmaking', 'Łączenie graczy o podobnych umiejętnościach (np. rankingi Elo) – mecze bez szans nudzą obie strony.'],
  ['🗣️', 'Komunikacja', 'Pingi, gesty, szybkie komunikaty – działają ponad barierą języka i bez toksycznego czatu.'],
  ['🛡️', 'Bezpieczeństwo i toksyczność', 'Zgłaszanie, wyciszanie, filtry, nagradzanie dobrej postawy, ochrona młodszych graczy.'],
  ['🌐', 'Opóźnienia sieci', 'Lag, przewidywanie ruchu, serwer jako „sędzia”, by utrudnić oszukiwanie.'],
  ['🤝', 'Rola każdego gracza', 'Nawet słabszy członek drużyny musi mieć co robić i czuć, że się liczy.'],
])}
${DEMO('duel')}
<h2>Projektowanie współpracy</h2>
<ul>
<li><b>Współzależność</b> – zadania, których nie da się zrobić w pojedynkę (jeden trzyma drzwi, drugi przechodzi).</li>
<li><b>Uzupełniające się role</b> – tank, leczenie, obrażenia; lub w grze kucharskiej: krojenie, gotowanie, podawanie.</li>
<li><b>Wspólny sukces</b> – nagradzaj zespół, a nie tylko najlepszego.</li>
<li><b>Problem lidera</b> – w grach kooperacyjnych jeden doświadczony gracz może „sterować” resztą; daj każdemu ukrytą informację lub własną decyzję.</li>
</ul>
${KEY('Gra wieloosobowa projektuje <b>relacje między ludźmi</b>: tryb (współpraca, rywalizacja, asymetria), balans, dobór przeciwników, komunikację i bezpieczeństwo. Każdy gracz musi mieć ważną rolę i uczciwe szanse.')}
${SRC(`${GB1}, rozdz. 5 „Typologie graczy” (R. Bartle, „Hearts, Clubs, Diamonds, Spades”, 1996) i 14 (zasady); ${T3G}, rozdz. 7 (role i programowanie sieciowe).`)}`,
      `${KAPI('Playing with others is a different story: people are unpredictable, clever and… sometimes mean. Gamebook recalls Bartle’s conclusion: online games must <b>keep a balance between player types</b>, or nobody has fun.')}
<h2>Multiplayer modes</h2>
${TABLE(['Mode', 'Description', 'Example'], [
  ['co-op', 'a shared goal against the game', 'cooking under time pressure, exploring dungeons together'],
  ['1 vs 1', 'a duel', 'fighting games, online chess'],
  ['teams (PvP)', 'team against team', 'team shooters, MOBAs'],
  ['free-for-all', 'everyone for themselves', 'battle royale, racing'],
  ['asymmetric', 'sides have different goals and powers', 'one monster vs four survivors'],
  ['local / online', 'one screen or a network', 'couch co-op, online games'],
])}
<h2>Designer challenges</h2>
${CARDS([
  ['⚖️', 'Balance', 'Every character, weapon and side must have a chance. In asymmetry you balance the whole experience, not just numbers.'],
  ['🎯', 'Matchmaking', 'Pairing players of similar skill (e.g. Elo ratings) – hopeless matches bore both sides.'],
  ['🗣️', 'Communication', 'Pings, emotes, quick messages – they cross language barriers and avoid toxic chat.'],
  ['🛡️', 'Safety and toxicity', 'Reporting, muting, filters, rewarding good behaviour, protecting younger players.'],
  ['🌐', 'Network latency', 'Lag, movement prediction, the server as “referee” to hinder cheating.'],
  ['🤝', 'Every player’s role', 'Even the weaker team member must have something to do and feel they matter.'],
])}
${DEMO('duel')}
<h2>Designing co-operation</h2>
<ul>
<li><b>Interdependence</b> – tasks impossible alone (one holds the door, the other passes).</li>
<li><b>Complementary roles</b> – tank, healer, damage; or in a cooking game: chopping, cooking, serving.</li>
<li><b>Shared success</b> – reward the team, not only the best player.</li>
<li><b>The quarterback problem</b> – in co-op games one experienced player may “steer” the rest; give everyone hidden info or their own decision.</li>
</ul>
${KEY('A multiplayer game designs <b>relationships between people</b>: the mode (co-op, competition, asymmetry), balance, matchmaking, communication and safety. Every player needs an important role and fair chances.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 5 (R. Bartle, “Hearts, Clubs, Diamonds, Spades”, 1996) and 14; Turniej Trojgamiczny 2025/26 compendium, ch. 7.')}`),
      tasks: [
        MATCH(1, T('Połącz tryb z przykładem.', 'Match the mode with an example.'), [[T('kooperacja', 'co-op'), T('wspólne gotowanie w kuchni pod presją czasu', 'cooking together under time pressure')], [T('asymetryczna', 'asymmetric'), T('jeden potwór kontra czterech uciekinierów', 'one monster vs four survivors')], [T('wszyscy na wszystkich', 'free-for-all'), T('battle royale', 'battle royale')], [T('1 na 1', '1 vs 1'), T('bijatyka', 'a fighting game')]], T('Tryb określa relacje między graczami.', 'The mode defines player relationships.')),
        QZ(1, T('Do czego służy matchmaking?', 'What is matchmaking for?'), [T('do łączenia graczy o podobnych umiejętnościach', 'pairing players of similar skill'), T('do tworzenia map', 'making maps'), T('do zapisu gry', 'saving the game'), T('do kompresji grafiki', 'compressing graphics')], T('Wyrównane mecze są ciekawsze dla obu stron.', 'Even matches are more fun for both sides.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('Pingi i gesty pomagają komunikować się bez czatu.', 'Pings and emotes help communicate without chat.'), true], [T('W grze asymetrycznej obie strony mają identyczne moce.', 'In an asymmetric game both sides have identical powers.'), false], [T('Nagradzanie całej drużyny wspiera współpracę.', 'Rewarding the whole team supports co-operation.'), true]], T('Projektujesz relacje między ludźmi.', 'You design relationships between people.')),
        CAT(2, T('Które rozwiązanie wspiera współpracę, a które rywalizację?', 'Which supports co-operation, which competition?'), [T('współpraca', 'co-operation'), T('rywalizacja', 'competition')], [[T('drzwi otwierają się tylko, gdy dwóch graczy stoi na płytach', 'a door opens only when two players stand on plates'), 0], [T('wspólny pasek życia drużyny', 'a shared team health bar'), 0], [T('ranking najlepszych graczy', 'a leaderboard of top players'), 1], [T('kradzież punktów przeciwnikowi', 'stealing points from an opponent'), 1]], T('Mechaniki kształtują postawy graczy.', 'Mechanics shape player attitudes.')),
        MS(2, T('Jak ograniczyć toksyczność w grze online dla młodzieży?', 'How to limit toxicity in an online game for teens?'), [T('zgłaszanie i wyciszanie graczy', 'reporting and muting players'), T('szybkie komunikaty zamiast otwartego czatu', 'quick messages instead of open chat'), T('nagrody za pozytywną postawę', 'rewards for positive behaviour')], [T('ukrycie przycisku zgłaszania', 'hiding the report button'), T('publiczne wyświetlanie porażek gracza', 'publicly displaying a player’s losses')], T('Bezpieczeństwo to część designu.', 'Safety is part of design.')),
        QZ(2, T('W grze kooperacyjnej jeden doświadczony gracz mówi wszystkim, co mają robić. Jak to zmienić designem?', 'In a co-op game one experienced player tells everyone what to do. How to change this through design?'), [T('dać każdemu ukrytą informację lub własną, ważną decyzję', 'give everyone hidden information or their own important decision'), T('usunąć możliwość rozmowy', 'remove talking entirely'), T('dać doświadczonemu graczowi więcej punktów', 'give the experienced player more points'), T('zwiększyć poziom trudności', 'raise the difficulty')], T('To tzw. problem lidera (quarterback problem).', 'The so-called quarterback problem.')),
        NUM(2, T('Mecz 4 na 4: drużyna A wygrała 55 ze 100 meczów. Jaki jest jej odsetek zwycięstw w procentach?', 'In 4v4, team A won 55 of 100 matches. What is its win rate in percent?'), 55, T('55 ÷ 100 = 55%.', '55 ÷ 100 = 55%.'), { unit: '%' }),
        NUM(3, T('W grze asymetrycznej potwór wygrywa 70% meczów. Projektant chce zbliżyć się do 50%. O ile punktów procentowych musi spaść wynik potwora?', 'In an asymmetric game the monster wins 70% of matches. The designer wants about 50%. By how many percentage points must the monster’s rate drop?'), 20, T('70 − 50 = 20 punktów procentowych.', '70 − 50 = 20 percentage points.'), { unit: 'p.p.' }),
        ERR(3, T('Projekt trybu drużynowego ma jeden pomysł psujący zabawę słabszym graczom. Kliknij go.', 'A team mode design has one idea that spoils fun for weaker players. Click it.'), [T('Drużyny 3 na 3, dobierane według rankingu', '3v3 teams, matched by rating'), T('Role: obrońca, łowca, wsparcie – każda potrzebna', 'Roles: defender, hunter, support – each needed'), T('Najsłabszy gracz drużyny po pierwszej śmierci ogląda mecz do końca', 'The team’s weakest player watches the rest of the match after their first death'), T('Pingi: „atakuj”, „broń”, „pomocy”', 'Pings: “attack”, “defend”, “help”'), T('Nagroda XP dla całej drużyny za wygraną', 'Team-wide XP reward for a win')], 2, T('Wykluczenie z gry odbiera słabszym możliwość grania i nauki.', 'Excluding players takes away their play and learning.'), { fix: T('Odrodzenie po 10 sekundach; wsparcie może pomagać także po śmierci.', 'Respawn after 10 seconds; support can help even after death.') }),
        PROJ(3, T('Zaprojektuj <b>tryb wieloosobowy</b> do swojej gry.', 'Design a <b>multiplayer mode</b> for your game.'), [[T('Tryb, liczba graczy, cel', 'Mode, number of players, goal'), 15, ''], [T('Role i współzależność lub zasady rywalizacji', 'Roles and interdependence or competition rules'), 25, ''], [T('Balans, komunikacja i bezpieczeństwo', 'Balance, communication and safety'), 20, '']], [T('Każdy gracz ma ważną rolę.', 'Every player has an important role.'), T('Przewidziałem/am ochronę przed toksycznością.', 'I planned protection against toxicity.')]),
      ],
    }),
  ],
});

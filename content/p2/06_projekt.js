// P2 · 6: Projektowanie na różne platformy; tutoriale i onboarding; GDD – część funkcjonalna
CH({
  id: 'projekt2', icon: { neutral: '📘', archeolog: '📜', astronauta: '🛸', cukiernik: '📖' },
  name: { neutral: T('Platformy, nauka gry i dokumentacja', 'Platforms, onboarding and documentation'), archeolog: T('Mapy, przewodnik i dziennik wykopalisk', 'Maps, the guide and the dig journal'), astronauta: T('Statki, szkolenie i dziennik pokładowy', 'Ships, training and the logbook'), cukiernik: T('Piekarniki, pierwsza lekcja i książka przepisów', 'Ovens, the first lesson and the recipe book') },
  topic: T('Projektowanie pod platformę: PC, konsole, urządzenia mobilne, przeglądarka, VR – sterowanie, sesja, ekran, wydajność, certyfikacja; tutoriale i onboarding: nauka przez działanie, „ucz – sprawdź – połącz”, kolejność mechanik, fazy cyklu życia gracza (wdrażanie, wznoszenie, mistrzostwo, zmierzch); GDD w praktyce: struktury (Fullerton, Vital Zigns, Gamebook), sekcje funkcjonalne, opis mechanik i systemów, dokument żywy', 'Designing for platforms: PC, consoles, mobile, browser, VR – controls, sessions, screens, performance, certification; tutorials and onboarding: learning by doing, “teach – test – combine”, mechanic order, player lifecycle phases (onboarding, scaffolding, mastery, endgame); GDD in practice: structures (Fullerton, Vital Zigns, Gamebook), functional sections, describing mechanics and systems, a living document'),
  ek: ['2.1', '2.4', '4.1'],
  lessons: [
    LES('platformy2', T('Projektowanie gier na różne platformy', 'Designing games for different platforms'), {
      theory: T(`
${KAPI('Ta sama gra na telefonie w autobusie i na konsoli w salonie to <b>dwa różne doświadczenia</b>. Projektant musi wiedzieć, gdzie, jak długo i czym będzie się grało – zanim zaprojektuje pierwszą mechanikę.')}
${DEMO('screens')}
<h2>Platformy i ich charakter</h2>
${TABLE(['Platforma', 'Sterowanie', 'Typowa sesja', 'Na co uważać'], [
  ['PC', 'mysz + klawiatura, pad', 'długa, przy biurku', 'różne konfiguracje sprzętu, ustawienia grafiki'],
  ['konsole', 'pad, haptyka', 'długa, kanapa, duży ekran z daleka', 'czytelność z 3 m, certyfikacja producenta konsoli'],
  ['mobile', 'dotyk, żyroskop', 'krótka (2–10 min), w ruchu', 'palce zasłaniają ekran, bateria, przerwy, gra jedną ręką'],
  ['przeglądarka', 'mysz, dotyk', 'krótka, bez instalacji', 'rozmiar plików, różne przeglądarki'],
  ['przenośne konsole', 'pad wbudowany', 'średnia, w podróży', 'mały ekran, wydajność, tryb uśpienia'],
  ['VR', 'kontrolery ruchu, ruch ciała', 'krótka (zmęczenie)', 'choroba symulatorowa, bezpieczeństwo przestrzeni'],
])}
<h2>Pięć pytań platformowych</h2>
${CARDS([
  ['🎮', 'Wejście', 'Jakie są możliwości sterowania? Ile przycisków? Precyzja czy gesty?'],
  ['⏱️', 'Sesja', 'Ile czasu gracz ma jednorazowo? Czy może przerwać w każdej chwili?'],
  ['🖥️', 'Ekran', 'Jak duży i z jakiej odległości? Pion czy poziom? Bezpieczna strefa?'],
  ['⚡', 'Wydajność', 'Jaki sprzęt jest najsłabszy, na którym gra ma działać płynnie?'],
  ['🏪', 'Dystrybucja', 'Sklep, wymagania i certyfikacja, model biznesowy typowy dla platformy.'],
])}
<h2>Projektowanie z myślą o przenoszeniu</h2>
<ul>
<li>Interfejs w <b>skalowalnych układach</b> (kotwice, procenty), a nie stałe piksele.</li>
<li>Akcje gry oddzielone od przycisków – łatwo przypisać je do dotyku, pada czy klawiatury.</li>
<li>Ikony przycisków zmieniają się z urządzeniem (A/X/spacja/dotknij).</li>
<li>Automatyczny zapis i pauza przy wyjściu z aplikacji na telefonie.</li>
<li>Ustawienia grafiki i <b>budżet wydajności</b> (np. 60 klatek/s na słabszym sprzęcie).</li>
</ul>
${KEY('Platforma kształtuje grę: <b>sterowanie, długość sesji, ekran, wydajność i dystrybucję</b>. Projektuj pod główną platformę, ale od początku myśl o elastycznym interfejsie i sterowaniu.')}
${SRC(`${T3G}, rozdz. 9 (platformy i rynek) i 3 (silniki i eksport); ${GB1}, rozdz. 7 (dostępny design).`)}`,
      `${KAPI('The same game on a phone on a bus and on a console in a living room are <b>two different experiences</b>. A designer must know where, for how long and with what people will play – before designing the first mechanic.')}
${DEMO('screens')}
<h2>Platforms and their character</h2>
${TABLE(['Platform', 'Controls', 'Typical session', 'Watch out for'], [
  ['PC', 'mouse + keyboard, gamepad', 'long, at a desk', 'varied hardware, graphics settings'],
  ['consoles', 'gamepad, haptics', 'long, sofa, big screen from afar', 'readability from 3 m, platform-holder certification'],
  ['mobile', 'touch, gyroscope', 'short (2–10 min), on the move', 'fingers covering the screen, battery, interruptions, one-handed play'],
  ['browser', 'mouse, touch', 'short, no install', 'file size, different browsers'],
  ['handheld consoles', 'built-in pad', 'medium, travelling', 'small screen, performance, sleep mode'],
  ['VR', 'motion controllers, body movement', 'short (fatigue)', 'simulator sickness, play-space safety'],
])}
<h2>Five platform questions</h2>
${CARDS([
  ['🎮', 'Input', 'What controls are available? How many buttons? Precision or gestures?'],
  ['⏱️', 'Session', 'How much time does the player have at once? Can they stop any moment?'],
  ['🖥️', 'Screen', 'How big and from how far? Portrait or landscape? Safe zone?'],
  ['⚡', 'Performance', 'What is the weakest hardware that must run the game smoothly?'],
  ['🏪', 'Distribution', 'Store, requirements and certification, the platform’s typical business model.'],
])}
<h2>Designing for porting</h2>
<ul>
<li>UI in <b>scalable layouts</b> (anchors, percentages), not fixed pixels.</li>
<li>Game actions separated from buttons – easy to map to touch, gamepad or keyboard.</li>
<li>Button icons change with the device (A/X/space/tap).</li>
<li>Autosave and pause when leaving the app on a phone.</li>
<li>Graphics settings and a <b>performance budget</b> (e.g. 60 fps on weaker hardware).</li>
</ul>
${KEY('The platform shapes the game: <b>controls, session length, screen, performance and distribution</b>. Design for the main platform, but think from the start about flexible UI and controls.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 9 and 3; Gamebook. Theoria – Textbook 1, ch. 7.')}`),
      tasks: [
        MATCH(1, T('Połącz platformę z typową sesją.', 'Match the platform with a typical session.'), [['mobile', T('krótka, w ruchu', 'short, on the move')], [T('konsola', 'console'), T('długa, na kanapie przed dużym ekranem', 'long, on a sofa before a big screen')], ['VR', T('krótka – ze względu na zmęczenie', 'short – due to fatigue')], [T('przeglądarka', 'browser'), T('szybka, bez instalacji', 'quick, no install')]], T('Sesja wpływa na długość poziomów i zapis.', 'Session affects level length and saving.')),
        CAT(1, T('Problem typowy dla jakiej platformy?', 'A problem typical of which platform?'), ['mobile', 'VR', T('konsola', 'console')], [[T('palce zasłaniają ważną część ekranu', 'fingers cover an important part of the screen'), 0], [T('gracz wychodzi z gry, bo dzwoni telefon', 'the player leaves because the phone rings'), 0], [T('choroba symulatorowa przy szybkim ruchu kamery', 'simulator sickness with fast camera moves'), 1], [T('gracz może uderzyć ręką w ścianę', 'the player may hit a wall with their hand'), 1], [T('napisy nieczytelne z kanapy 3 m od telewizora', 'text unreadable from a sofa 3 m from the TV'), 2]], T('Każda platforma ma swoje pułapki.', 'Each platform has its traps.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('Interfejs w stałych pikselach najlepiej znosi różne ekrany.', 'Fixed-pixel UI handles different screens best.'), false], [T('Na telefonie warto robić automatyczny zapis przy wyjściu z aplikacji.', 'On phones autosave when leaving the app is wise.'), true], [T('Ikony przycisków powinny pasować do używanego urządzenia.', 'Button icons should match the device used.'), true]], T('Elastyczność ułatwia przenoszenie gry.', 'Flexibility eases porting.')),
        MS(2, T('Przenosisz grę z PC na telefon. Co trzeba przemyśleć?', 'You port a game from PC to phone. What must you rethink?'), [T('sterowanie dotykowe zamiast myszy i klawiatury', 'touch controls instead of mouse and keyboard'), T('krótsze sesje i częstsze zapisy', 'shorter sessions and more frequent saves'), T('większe przyciski i czcionki', 'bigger buttons and fonts'), T('wydajność i zużycie baterii', 'performance and battery use')], [T('dodanie większej liczby skrótów klawiszowych', 'adding more keyboard shortcuts')], T('Telefon nie ma klawiatury.', 'Phones have no keyboard.')),
        QZ(2, T('Co oznacza oddzielenie akcji gry od przycisków?', 'What does separating game actions from buttons mean?'), [T('gra reaguje na akcję „skok”, a przypisanie do przycisku jest osobnym ustawieniem', 'the game reacts to the “jump” action, and the button binding is a separate setting'), T('gra nie ma przycisków', 'the game has no buttons'), T('każdy przycisk robi to samo', 'every button does the same'), T('akcje działają tylko na PC', 'actions work only on PC')], T('Systemy wejścia w Unity, Unreal i Godocie działają w ten sposób.', 'Input systems in Unity, Unreal and Godot work like this.')),
        NUM(2, T('Gra ma działać w 60 klatkach na sekundę. Ile milisekund (zaokrąglij do 1 miejsca) ma silnik na przygotowanie jednej klatki?', 'A game must run at 60 fps. How many milliseconds (1 decimal) does the engine have per frame?'), 16.7, T('1000 ms ÷ 60 ≈ 16,7 ms – to budżet klatki.', '1000 ms ÷ 60 ≈ 16.7 ms – the frame budget.'), { dp: 1, unit: 'ms' }),
        ORD(2, T('Ułóż platformy od zwykle najkrótszej do najdłuższej typowej sesji.', 'Order platforms from usually shortest to longest typical session.'), [T('gra mobilna w kolejce', 'a mobile game in a queue'), T('gra w przeglądarce na przerwie', 'a browser game on a break'), T('konsola przenośna w pociągu', 'a handheld in a train'), T('konsola stacjonarna wieczorem', 'a home console in the evening')], T('Uogólnienie – ale ważne dla projektu.', 'A generalisation – but important for design.')),
        NUM(3, T('Gra na PC działa w 30 klatkach/s; celem na konsoli jest 60. Ile razy krótszy musi być czas przygotowania jednej klatki?', 'A PC build runs at 30 fps; the console target is 60. How many times shorter must the frame time be?'), 2, T('33,3 ms → 16,7 ms, czyli 2 razy krócej.', '33.3 ms → 16.7 ms, i.e. 2 times shorter.')),
        ERR(3, T('Plan wersji mobilnej ma jeden błąd. Kliknij go.', 'A mobile version plan has one mistake. Click it.'), [T('Poziomy skrócone do 3–5 minut', 'Levels shortened to 3–5 minutes'), T('Automatyczny zapis po każdym poziomie i przy wyjściu z aplikacji', 'Autosave after each level and when leaving the app'), T('Przyciski dotykowe po bokach ekranu, poza ważną akcją', 'Touch buttons at the screen sides, away from key action'), T('Sterowanie: 14 przycisków na ekranie, jak na klawiaturze PC', 'Controls: 14 on-screen buttons, like a PC keyboard'), T('Tryb oszczędzania baterii: 30 klatek/s', 'Battery saver mode: 30 fps')], 3, T('14 przycisków dotykowych zasłoni ekran i będzie niewygodne.', '14 touch buttons cover the screen and are uncomfortable.'), { fix: T('3–4 przyciski + gesty (przesunięcie, dotknięcie), reszta kontekstowa.', '3–4 buttons + gestures (swipe, tap), the rest contextual.') }),
        PROJ(3, T('Przygotuj <b>plan platformowy</b> dla swojej gry: główna platforma i jedna dodatkowa.', 'Prepare a <b>platform plan</b> for your game: a main and one extra platform.'), [[T('Główna platforma: sterowanie, sesja, ekran', 'Main platform: controls, session, screen'), 20, ''], [T('Dodatkowa platforma: co trzeba zmienić?', 'Extra platform: what must change?'), 20, ''], [T('Budżet wydajności i dystrybucja', 'Performance budget and distribution'), 12, '']], [T('Odpowiedziałem/am na pięć pytań platformowych.', 'I answered the five platform questions.'), T('Interfejs i sterowanie są elastyczne.', 'UI and controls are flexible.')]),
      ],
    }),
    LES('tutorial', T('Projektowanie tutoriali i onboardingu gracza', 'Designing tutorials and player onboarding'), {
      theory: T(`
${KAPI('Nikt nie lubi ściany tekstu na starcie gry. Najlepsze tutoriale są <b>niewidzialne</b> – gracz uczy się, grając, i nawet nie zauważa, że to lekcja. Dokładnie tak, jak ten kurs próbuje uczyć Ciebie 😉')}
<h2>Cykl życia gracza (Gamebook GDD)</h2>
${STEPS([
  ['🚪', 'Wdrażanie (onboarding)', 'Gracz poznaje świat, cel, temat i podstawowe działanie gry.'],
  ['🧗', 'Wznoszenie (scaffolding)', 'Nabiera biegłości: odkrywa mechaniki, ich możliwości i strategie.'],
  ['🏆', 'Mistrzostwo (mastery)', 'Gra nie ma tajemnic; trudność dopasowuje się do umiejętności.'],
  ['🌙', 'Zmierzch (endgame)', 'Gra nie daje już nic nowego, ale wciąż ma powody, by do niej wracać.'],
])}
<h2>Zasady dobrego tutorialu</h2>
${CARDS([
  ['🕹️', 'Ucz przez działanie', 'Zamiast „naciśnij spację, by skoczyć” w tekście – przepaść, której nie da się ominąć, i podpowiedź przy krawędzi.'],
  ['1️⃣', 'Jedna rzecz naraz', 'Każda nowa mechanika osobno, w bezpiecznym miejscu.'],
  ['🔁', 'Ucz – sprawdź – połącz', 'Pokaż mechanikę, sprawdź ją w prostym wyzwaniu, potem połącz z poprzednimi.'],
  ['🛟', 'Bezpieczna porażka', 'Błąd w tutorialu nie powinien słono kosztować.'],
  ['⏭️', 'Szacunek dla doświadczonych', 'Możliwość pominięcia lub przyspieszenia nauki.'],
  ['📖', 'Przypominajka', 'Podpowiedź wraca, gdy gracz długo nie używa mechaniki; encyklopedia w menu.'],
])}
<h2>Narzędzia onboardingu</h2>
<ul>
<li><b>Projekt poziomu</b> – przestrzeń „wymusza” użycie nowej umiejętności (sławny pierwszy ekran klasycznych platformówek).</li>
<li><b>Kontekstowe podpowiedzi</b> – ikona przycisku pojawia się w momencie, gdy jest potrzebna.</li>
<li><b>Postać-mentor</b> – fabularne uzasadnienie nauki.</li>
<li><b>Bezpieczna strefa</b> – wioska, poligon, pierwsza wyspa.</li>
<li><b>Kolejność mechanik</b> – od najczęściej używanych i najprostszych do rzadkich i złożonych.</li>
</ul>
${DEMO('flow')}
${TIP('Testuj tutorial na osobach, które <b>nigdy nie widziały gry</b>. Ty znasz ją na pamięć – nie zauważysz, czego brakuje.')}
${KEY('Onboarding to pierwsza faza cyklu życia gracza. Najlepiej uczy <b>działanie</b>: jedna mechanika naraz, schemat „ucz – sprawdź – połącz”, kontekstowe podpowiedzi i szacunek dla doświadczonych graczy.')}
${SRC(`${GB2}, rozdz. 5 (sekcja Lifecycle w Gamebook GDD: onboarding, scaffolding, mastery, endgame); ${GB1}, rozdz. 19 (flow) i 11 (anatomia wyboru).`)}`,
      `${KAPI('Nobody likes a wall of text at the start. The best tutorials are <b>invisible</b> – the player learns by playing and does not even notice it is a lesson. Exactly how this course tries to teach you 😉')}
<h2>The player lifecycle (Gamebook GDD)</h2>
${STEPS([
  ['🚪', 'Onboarding', 'The player meets the world, goal, theme and basic workings.'],
  ['🧗', 'Scaffolding', 'They gain fluency: discover mechanics, their possibilities and strategies.'],
  ['🏆', 'Mastery', 'The game holds no secrets; difficulty adapts to skill.'],
  ['🌙', 'Endgame', 'The game offers nothing new, but still has reasons to return.'],
])}
<h2>Rules of a good tutorial</h2>
${CARDS([
  ['🕹️', 'Teach by doing', 'Instead of “press space to jump” in text – a gap you cannot avoid and a prompt at the edge.'],
  ['1️⃣', 'One thing at a time', 'Each new mechanic separately, in a safe place.'],
  ['🔁', 'Teach – test – combine', 'Show the mechanic, test it in a simple challenge, then combine it with earlier ones.'],
  ['🛟', 'Safe failure', 'A mistake in the tutorial should not cost much.'],
  ['⏭️', 'Respect the experienced', 'Allow skipping or speeding up the lessons.'],
  ['📖', 'Reminders', 'A hint returns when a mechanic has not been used for long; an encyclopedia in the menu.'],
])}
<h2>Onboarding tools</h2>
<ul>
<li><b>Level design</b> – space “forces” the new ability (the famous first screen of classic platformers).</li>
<li><b>Contextual prompts</b> – a button icon appears exactly when needed.</li>
<li><b>A mentor character</b> – a story reason for learning.</li>
<li><b>A safe zone</b> – a village, a training ground, the first island.</li>
<li><b>Mechanic order</b> – from the most used and simplest to the rare and complex.</li>
</ul>
${DEMO('flow')}
${TIP('Test the tutorial on people who <b>have never seen the game</b>. You know it by heart – you will not notice what is missing.')}
${KEY('Onboarding is the first phase of the player lifecycle. <b>Doing</b> teaches best: one mechanic at a time, “teach – test – combine”, contextual prompts and respect for experienced players.')}
${SRC('Gamebook. Praxis – Textbook 2, ch. 5 (Lifecycle section of the Gamebook GDD); Gamebook. Theoria – Textbook 1, ch. 19 and 11.')}`),
      tasks: [
        ORD(1, T('Ułóż fazy cyklu życia gracza według Gamebooka.', 'Order the player lifecycle phases per Gamebook.'), [T('wdrażanie (onboarding)', 'onboarding'), T('wznoszenie (scaffolding)', 'scaffolding'), T('mistrzostwo (mastery)', 'mastery'), T('zmierzch (endgame)', 'endgame')], T('Od pierwszego kontaktu do późnej gry.', 'From first contact to late game.')),
        QZ(1, T('Który tutorial jest najlepszy?', 'Which tutorial is best?'), [T('przepaść, której nie da się ominąć, i ikona skoku przy krawędzi', 'an unavoidable gap and a jump icon at the edge'), T('trzy ekrany tekstu przed rozpoczęciem gry', 'three screens of text before play'), T('instrukcja PDF do pobrania', 'a downloadable PDF manual'), T('film z wszystkimi mechanikami naraz', 'a video of all mechanics at once')], T('Nauka przez działanie, w kontekście.', 'Learning by doing, in context.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('Najlepiej uczyć wszystkich mechanik naraz na początku.', 'Best to teach all mechanics at once at the start.'), false], [T('Doświadczeni gracze docenią możliwość pominięcia tutorialu.', 'Experienced players appreciate skipping the tutorial.'), true], [T('Tutorial warto testować na osobach, które nie znają gry.', 'Test the tutorial on people who do not know the game.'), true]], T('Jedna rzecz naraz i świeże oczy.', 'One thing at a time and fresh eyes.')),
        MATCH(2, T('Połącz krok schematu z przykładem (mechanika: hak).', 'Match the pattern step with an example (mechanic: grappling hook).'), [[T('ucz', 'teach'), T('bezpieczna szczelina – hak to jedyna droga', 'a safe gap – the hook is the only way')], [T('sprawdź', 'test'), T('seria trzech szczelin nad lawą', 'three gaps in a row over lava')], [T('połącz', 'combine'), T('hak + skok podczas walki z ptakami', 'hook + jump while fighting birds')]], T('Ucz – sprawdź – połącz.', 'Teach – test – combine.')),
        CAT(2, T('Dobra czy zła praktyka onboardingu?', 'Good or bad onboarding practice?'), [T('dobra', 'good'), T('zła', 'bad')], [[T('podpowiedź pojawia się, gdy jest potrzebna', 'a hint appears when needed'), 0], [T('bezpieczna wioska na start', 'a safe village to start'), 0], [T('encyklopedia mechanik w menu', 'a mechanics encyclopedia in the menu'), 0], [T('porażka w tutorialu cofa o godzinę gry', 'failing the tutorial sets you back an hour'), 1], [T('nowa mechanika pierwszy raz w walce z bossem', 'a new mechanic first seen in a boss fight'), 1]], T('Bezpiecznie i w kontekście.', 'Safely and in context.')),
        MS(2, T('Gracze nie używają uniku, który poznali godzinę temu. Co pomoże?', 'Players do not use a dodge learnt an hour ago. What helps?'), [T('przypominająca podpowiedź po kilku trafieniach', 'a reminder hint after several hits'), T('sytuacja, w której unik jest wyraźnie potrzebny', 'a situation where dodging is clearly needed'), T('nagroda lub efekt za udany unik', 'a reward or effect for a successful dodge')], [T('usunięcie uniku z gry', 'removing the dodge'), T('dłuższy tekst w pierwszym tutorialu', 'a longer text in the first tutorial')], T('Przypomnij i daj powód do użycia.', 'Remind and give a reason to use it.')),
        NUM(2, T('Tutorial ukończyło 45 z 60 testerów. Jaki to procent?', '45 of 60 testers completed the tutorial. What percentage?'), 75, T('45 ÷ 60 = 0,75 = 75%.', '45 ÷ 60 = 0.75 = 75%.'), { unit: '%' }),
        ERR(3, T('Kolejność nauki w grze przygodowej ma jeden błąd. Kliknij go.', 'An adventure game’s teaching order has one mistake. Click it.'), [T('1. Chodzenie i rozglądanie się (wioska)', '1. Walking and looking around (village)'), T('2. Skok (strumyk do przeskoczenia)', '2. Jumping (a stream to cross)'), T('3. Rzadki system zaklinania przedmiotów u alchemika', '3. A rare item enchanting system at the alchemist'), T('4. Atak mieczem (kukły treningowe)', '4. Sword attacks (training dummies)'), T('5. Unik i walka z pierwszym wilkiem', '5. Dodge and the first wolf fight')], 2, T('Rzadko używaną, złożoną mechanikę uczysz przed podstawami walki – za wcześnie.', 'A rare, complex mechanic is taught before basic combat – too early.'), { fix: T('Zaklinanie przesunąć na później – gdy gracz ma już przedmioty i opanował walkę.', 'Move enchanting later – once the player has items and mastered combat.') }),
        QZ(3, T('Co powinno dziać się w fazie <b>zmierzchu</b> (endgame)?', 'What should happen in the <b>endgame</b> phase?'), [T('elementy, które wciąż przyciągają: wyzwania, tryby, kolekcje, rankingi', 'elements that still attract: challenges, modes, collections, leaderboards'), T('pierwsza nauka sterowania', 'first controls lesson'), T('wyłączenie gry', 'shutting the game down'), T('powtórzenie tutorialu', 'repeating the tutorial')], T('Gra nie daje nic nowego, ale ma powody do powrotu.', 'Nothing new, but reasons to return.')),
        PROJ(3, T('Zaprojektuj <b>onboarding</b> swojej gry – pierwsze 10 minut.', 'Design your game’s <b>onboarding</b> – the first 10 minutes.'), [[T('Lista mechanik w kolejności nauki', 'Mechanics in teaching order'), 15, ''], [T('Dla 2 mechanik: ucz – sprawdź – połącz (konkretne sytuacje)', 'For 2 mechanics: teach – test – combine (concrete situations)'), 30, ''], [T('Jak pomożesz doświadczonym i jak przypomnisz zapomniane?', 'How will you help experienced players and remind forgotten skills?'), 15, '']], [T('Nie ma ściany tekstu na starcie.', 'No wall of text at the start.'), T('Każda mechanika ma bezpieczne miejsce na naukę.', 'Every mechanic has a safe place to learn.')]),
      ],
    }),
    LES('gdd2', T('Tworzenie dokumentacji projektowej – część funkcjonalna GDD', 'Writing design documentation – the functional part of a GDD'), {
      theory: T(`
${KAPI('Na poziomie 1 poznałeś, czym jest GDD. Teraz napiszesz jego <b>serce</b> – część funkcjonalną, z której programista zbuduje mechanikę, a level designer poziom. Gamebook ma jedno przykazanie: <b>Miej ją.</b>')}
<h2>Trzy struktury GDD</h2>
${TABLE(['Struktura', 'Dla kogo', 'Szczegółowość', 'Sekcje (wybrane)'], [
  ['Tracy Fullerton', 'duże zespoły, komunikacja w studiu', 'wysoka', 'historia projektu, wizja, gameplay, postacie, świat, lista mediów, specyfikacja techniczna'],
  ['Vital Zigns', 'małe zespoły, rozmowy z wydawcą', 'średnia', 'misja, gatunek, platformy, odbiorcy, gameplay, sterowanie, estetyka i UI, harmonogram'],
  ['Gamebook GDD', 'małe zespoły, łatwe uaktualnianie', 'średnia', 'wizja, gameplay, cykl życia, system (obiekty, atrybuty, stany, relacje)…'],
])}
<h2>Część funkcjonalna – co opisać?</h2>
${CARDS([
  ['🔁', 'Pętla rozgrywki', 'Główna pętla i pętle poboczne – co gracz robi co minutę, co godzinę.'],
  ['⚙️', 'Mechaniki', 'Każda osobno: cel, wejście (przycisk), działanie, parametry, feedback, wyjątki.'],
  ['🧩', 'System', 'Obiekty, ich atrybuty i stany oraz relacje między nimi (model z Gamebooka).'],
  ['🎮', 'Sterowanie', 'Tabela akcji i przypisań dla każdej platformy.'],
  ['🏁', 'Cele i warunki', 'Wygrana, przegrana, nagrody, progresja.'],
  ['📊', 'Parametry', 'Liczby w tabelach (życie, obrażenia, czasy), najlepiej powiązane z arkuszem.'],
])}
<h2>Jak opisać mechanikę?</h2>
${TABLE(['Pole', 'Przykład: „Hak”'], [
  ['cel', 'pokonywanie przepaści i przyciąganie lekkich obiektów'],
  ['wejście', 'prawy spust / prawy przycisk myszy, celowanie lewą gałką / myszą'],
  ['działanie', 'lina wystrzeliwuje do punktu zaczepienia w zasięgu; postać przyciągana do punktu'],
  ['parametry', 'zasięg 8 m, prędkość 14 m/s, odnowienie 0,5 s'],
  ['stany', 'gotowy → leci → zaczepiony / chybił → odnowienie'],
  ['feedback', 'celownik zmienia kolor przy punkcie w zasięgu, dźwięk napięcia liny'],
  ['wyjątki', 'nie działa pod wodą; puszczenie przycisku przerywa przyciąganie'],
])}
${DEMO('fsm')}
<h2>Dokument żywy</h2>
<ul>
<li>GDD to <b>narzędzie komunikacji</b>, nie cel sam w sobie – nie pisz 200 stron do szuflady.</li>
<li>Aktualizuj po każdym teście; zapisuj też <b>odrzucone warianty</b> i dlaczego.</li>
<li>Używaj tabel, schematów i obrazków zamiast długich akapitów.</li>
<li>Wersjonuj dokument (data, autor zmiany) – szczególnie w zespole.</li>
</ul>
${KEY('Część funkcjonalna GDD opisuje <b>pętle, mechaniki, system, sterowanie, cele i parametry</b> tak precyzyjnie, by zespół mógł je zbudować. Opis mechaniki ma cel, wejście, działanie, parametry, stany, feedback i wyjątki – a dokument żyje razem z grą.')}
${SRC(`${GB2}, rozdz. 5 „Game Design Document” (struktury T. Fullerton, Vital Zigns, Gamebook GDD); ${GB1}, rozdz. 8 (obiekty, atrybuty, stany, relacje); ${T3G}, rozdz. 5.`)}`,
      `${KAPI('In level 1 you learnt what a GDD is. Now you will write its <b>heart</b> – the functional part a programmer builds mechanics from and a level designer builds levels from. Gamebook has one commandment: <b>Have one.</b>')}
<h2>Three GDD structures</h2>
${TABLE(['Structure', 'For whom', 'Detail', 'Sections (selected)'], [
  ['Tracy Fullerton', 'large teams, studio communication', 'high', 'design history, vision, gameplay, characters, world, media list, technical spec'],
  ['Vital Zigns', 'small teams, talks with publishers', 'medium', 'mission, genre, platforms, audience, gameplay, controls, aesthetics and UI, schedule'],
  ['Gamebook GDD', 'small teams, easy updating', 'medium', 'vision, gameplay, lifecycle, system (objects, attributes, states, relations)…'],
])}
<h2>The functional part – what to describe?</h2>
${CARDS([
  ['🔁', 'Gameplay loop', 'The core loop and side loops – what the player does each minute, each hour.'],
  ['⚙️', 'Mechanics', 'Each separately: goal, input (button), behaviour, parameters, feedback, exceptions.'],
  ['🧩', 'System', 'Objects, their attributes and states, and relations between them (Gamebook model).'],
  ['🎮', 'Controls', 'A table of actions and bindings per platform.'],
  ['🏁', 'Goals and conditions', 'Win, lose, rewards, progression.'],
  ['📊', 'Parameters', 'Numbers in tables (health, damage, timings), ideally linked to a spreadsheet.'],
])}
<h2>How to describe a mechanic?</h2>
${TABLE(['Field', 'Example: “Grappling hook”'], [
  ['goal', 'crossing gaps and pulling light objects'],
  ['input', 'right trigger / right mouse button, aim with left stick / mouse'],
  ['behaviour', 'the rope fires to an anchor in range; the character is pulled to it'],
  ['parameters', 'range 8 m, speed 14 m/s, cooldown 0.5 s'],
  ['states', 'ready → flying → attached / missed → cooldown'],
  ['feedback', 'the crosshair changes colour on an anchor in range, a rope-tension sound'],
  ['exceptions', 'does not work underwater; releasing the button stops the pull'],
])}
${DEMO('fsm')}
<h2>A living document</h2>
<ul>
<li>A GDD is <b>a communication tool</b>, not a goal – do not write 200 pages for a drawer.</li>
<li>Update after each test; record <b>rejected variants</b> and why.</li>
<li>Use tables, diagrams and pictures instead of long paragraphs.</li>
<li>Version the document (date, author of the change) – especially in a team.</li>
</ul>
${KEY('The functional part of a GDD describes <b>loops, mechanics, system, controls, goals and parameters</b> precisely enough for the team to build them. A mechanic spec has goal, input, behaviour, parameters, states, feedback and exceptions – and the document lives with the game.')}
${SRC('Gamebook. Praxis – Textbook 2, ch. 5 (T. Fullerton, Vital Zigns and Gamebook GDD structures); Gamebook. Theoria – Textbook 1, ch. 8; Turniej Trojgamiczny 2025/26 compendium, ch. 5.')}`),
      tasks: [
        QZ(1, T('Jakie jest „jedno przykazanie dokumentacji projektowej” wg Gamebooka?', 'What is Gamebook’s “one commandment of design documentation”?'), [T('Miej ją.', 'Have one.'), T('Pisz minimum 100 stron.', 'Write at least 100 pages.'), T('Nie zmieniaj jej nigdy.', 'Never change it.'), T('Pokazuj ją tylko szefowi.', 'Show it only to the boss.')], T('Szablon dowolny – ważne, by dokumentacja była.', 'Any template – what matters is having one.')),
        MATCH(1, T('Połącz strukturę GDD z jej przeznaczeniem.', 'Match the GDD structure with its purpose.'), [['Tracy Fullerton', T('duże zespoły, wysoka szczegółowość', 'large teams, high detail')], ['Vital Zigns', T('małe zespoły i rozmowy z wydawcą', 'small teams and publisher talks')], ['Gamebook GDD', T('łatwe uaktualnianie, opis systemu', 'easy updating, a system description')]], T('Nie ma jednego uniwersalnego szablonu.', 'There is no single universal template.')),
        CAT(1, T('Do jakiego pola opisu mechaniki „Hak” należy informacja?', 'Which field of the “Hook” mechanic spec does it belong to?'), [T('parametry', 'parameters'), T('feedback', 'feedback'), T('wyjątki', 'exceptions')], [[T('zasięg 8 m', 'range 8 m'), 0], [T('odnowienie 0,5 s', 'cooldown 0.5 s'), 0], [T('celownik zmienia kolor', 'the crosshair changes colour'), 1], [T('dźwięk napięcia liny', 'rope-tension sound'), 1], [T('nie działa pod wodą', 'does not work underwater'), 2]], T('Precyzyjny opis = mniej pytań zespołu.', 'A precise spec = fewer team questions.')),
        ORD(2, T('Ułóż stany mechaniki „Hak” w kolejności działania.', 'Order the “Hook” mechanic states as it works.'), [T('gotowy', 'ready'), T('leci', 'flying'), T('zaczepiony', 'attached'), T('odnowienie', 'cooldown')], T('Stany pomagają programiście zbudować mechanikę.', 'States help the programmer build it.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('W GDD warto zapisywać odrzucone warianty.', 'A GDD should record rejected variants.'), true], [T('GDD pisze się raz i nigdy nie zmienia.', 'A GDD is written once and never changed.'), false], [T('Tabele i schematy są lepsze niż długie akapity.', 'Tables and diagrams beat long paragraphs.'), true], [T('Gamebook GDD opisuje system jako obiekty, atrybuty, stany i relacje.', 'Gamebook GDD describes the system as objects, attributes, states and relations.'), true]], T('Dokument żywy i czytelny.', 'A living, readable document.')),
        MS(2, T('Co należy do części funkcjonalnej GDD?', 'What belongs to the functional part of a GDD?'), [T('opis mechanik z parametrami', 'mechanics specs with parameters'), T('tabela sterowania', 'a controls table'), T('warunki wygranej i przegranej', 'win and lose conditions'), T('pętla rozgrywki', 'the gameplay loop')], [T('plan kampanii reklamowej w mediach społecznościowych', 'a social media ad campaign plan')], T('Część funkcjonalna = jak gra działa.', 'Functional part = how the game works.')),
        NUM(2, T('Hak leci 14 m/s, a zasięg to 8 m. Ile sekund (2 miejsca po przecinku) trwa lot do najdalszego punktu?', 'The hook flies 14 m/s with an 8 m range. How many seconds (2 decimals) does the flight to the farthest point take?'), 0.57, T('8 ÷ 14 ≈ 0,57 s.', '8 ÷ 14 ≈ 0.57 s.'), { dp: 2, unit: 's' }),
        ERR(3, T('Opis mechaniki w GDD ma jedną nieprecyzyjną linię. Kliknij ją.', 'A GDD mechanic spec has one imprecise line. Click it.'), [T('Mechanika: Sprint', 'Mechanic: Sprint'), T('Wejście: przytrzymanie lewej gałki / Shift', 'Input: hold left stick / Shift'), T('Działanie: prędkość ×1,6, zużywa wytrzymałość 20 pkt/s', 'Behaviour: speed ×1.6, drains stamina 20 pts/s'), T('Parametry: „dość szybko, ale nie za długo”', 'Parameters: “fairly fast, but not too long”'), T('Feedback: rozmycie krawędzi ekranu, szybszy oddech', 'Feedback: screen edge blur, faster breathing')], 3, T('Parametry muszą być liczbami – „dość szybko” nic nie mówi programiście.', 'Parameters must be numbers – “fairly fast” tells a programmer nothing.'), { fix: T('Parametry: wytrzymałość max 100, regeneracja 15 pkt/s po 1 s przerwy.', 'Parameters: max stamina 100, regen 15 pts/s after a 1 s pause.') }),
        QZ(3, T('Programista pyta: „Co się dzieje, gdy gracz użyje haka, stojąc w wodzie?” Której części opisu zabrakło?', 'A programmer asks: “What happens if the player uses the hook standing in water?” Which spec part was missing?'), [T('wyjątków', 'exceptions'), T('celu', 'goal'), T('feedbacku', 'feedback'), T('nazwy', 'name')], T('Wyjątki opisują sytuacje brzegowe.', 'Exceptions cover edge cases.')),
        PROJ(3, T('Napisz <b>część funkcjonalną GDD</b> dla jednej mechaniki i pętli swojej gry.', 'Write the <b>functional GDD part</b> for one mechanic and the loop of your game.'), [[T('Pętla rozgrywki', 'Gameplay loop'), 15, ''], [T('Opis mechaniki: cel, wejście, działanie, parametry, stany, feedback, wyjątki', 'Mechanic spec: goal, input, behaviour, parameters, states, feedback, exceptions'), 40, ''], [T('Odrzucony wariant i dlaczego', 'A rejected variant and why'), 12, '']], [T('Parametry są liczbami.', 'Parameters are numbers.'), T('Opisałem/am co najmniej jeden wyjątek.', 'I described at least one exception.')]),
      ],
    }),
  ],
});

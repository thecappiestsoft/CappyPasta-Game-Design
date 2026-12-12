// P1 · 6: Animacja w grach; dobre praktyki projektowania poziomów; Game Design Document
CH({
  id: 'poziomy', icon: { neutral: '🗺️', archeolog: '🗺️', astronauta: '🌌', cukiernik: '📋' },
  name: { neutral: T('Ruch, poziomy i GDD', 'Motion, levels and the GDD'), archeolog: T('Mapa wykopalisk', 'The dig map'), astronauta: T('Plan lotu', 'The flight plan'), cukiernik: T('Przepis na tort', 'The cake recipe') },
  topic: T('Animacja: 12 zasad animacji, animacja klatkowa, szkieletowa, interpolacja, motion capture, animacja proceduralna, maszyny stanów, responsywność; level design: prowadzenie gracza, tempo, ucz–sprawdź–zaskocz, ścieżka krytyczna, sekrety, metryki postaci; GDD: po co, struktura, szablony', 'Animation: the 12 principles, frame-by-frame, skeletal, tweening, motion capture, procedural animation, state machines, responsiveness; level design: guiding the player, pacing, teach–test–twist, critical path, secrets, character metrics; GDD: why, structure, templates'),
  ek: ['2.4', '3.2', '4.1'],
  lessons: [
    LES('animacja', T('Animacja w grach: techniki i typy animacji', 'Animation in games: techniques and types'), {
      theory: T(`
${KAPI('Animacja „ożywia” postacie i świat. W grach ma jednak podwójne zadanie: ma wyglądać dobrze <b>i</b> natychmiast reagować na gracza. Sprawdź w demo, jak bardzo krzywa ruchu zmienia odczucia!')}
<h2>12 zasad animacji</h2>
<p>Animatorzy Disneya, Frank Thomas i Ollie Johnston, opisali w 1981 r. zasady, które do dziś stosuje się w filmach i grach:</p>
${TABLE(['Zasada', 'Co oznacza'], [
  ['rozciąganie i zgniatanie', 'obiekt odkształca się przy ruchu i uderzeniu – daje wrażenie masy i elastyczności'],
  ['wyprzedzenie (anticipation)', 'krótki ruch w przeciwną stronę przed akcją (przykucnięcie przed skokiem)'],
  ['inscenizacja', 'czytelne pokazanie najważniejszej akcji'],
  ['ruch na wprost i poza do pozy', 'dwa sposoby rysowania klatek'],
  ['kontynuacja i nakładanie się ruchu', 'włosy, ubranie i ogon poruszają się chwilę dłużej niż ciało'],
  ['zwolnienie na początku i końcu', 'ruch przyspiesza i zwalnia (easing)'],
  ['łuki', 'naturalne ruchy biegną po łukach'],
  ['akcja drugoplanowa', 'dodatkowy ruch wzbogaca główną akcję'],
  ['timing', 'liczba klatek decyduje o szybkości i wadze'],
  ['przesada', 'wzmocnienie ruchu dla czytelności'],
  ['bryła (solid drawing)', 'poczucie trójwymiarowości i ciężaru'],
  ['urok (appeal)', 'postać jest ciekawa i przyjemna w odbiorze'],
])}
${DEMO('easing')}
<h2>Techniki animacji w grach</h2>
${CARDS([
  ['🎞️', 'Klatkowa (sprite)', 'Każda klatka rysowana osobno; typowa dla pixel artu i gier rysowanych ręcznie.'],
  ['🦴', 'Szkieletowa', 'Postać ma „kości” (rig); animator ustawia pozy, a model się odkształca. W 2D np. Spine, w 3D – Blender, Maya.'],
  ['🔑', 'Klatki kluczowe', 'Animator ustawia pozy kluczowe, a program dopowiada klatki pośrednie (interpolacja, tweening).'],
  ['🎭', 'Motion capture', 'Ruchy aktora w kostiumie z markerami przenoszone na model.'],
  ['🧮', 'Proceduralna', 'Ruch liczony przez kod: IK (stopy dopasowują się do schodów), ragdoll (bezwładne ciało), fizyka tkanin.'],
  ['🔀', 'Maszyna stanów', 'Przejścia między animacjami: stoi → idzie → biegnie → skacze, z płynnym mieszaniem (blend).'],
])}
<h2>Wygląd kontra responsywność</h2>
<p>Realistyczny zamach mieczem z długim wyprzedzeniem wygląda świetnie, ale gracz czuje opóźnienie. Projektanci skracają klatki przygotowania (<b>startup</b>), pozwalają <b>przerywać animację</b> (animation cancel) i stawiają na czytelność. W grach akcji ważniejsze jest „czuję, że postać mnie słucha” niż pełny realizm.</p>
${TIP('Pętle animacji (oddychanie w miejscu, chód) muszą się płynnie łączyć: ostatnia klatka przechodzi w pierwszą bez skoku.')}
${KEY('Animacja w grach łączy <b>12 zasad animacji</b> z techniką (klatki, szkielety, mocap, procedury) i musi dbać o <b>responsywność</b> – gracz ma czuć kontrolę.')}
${SRC(`F. Thomas, O. Johnston, „The Illusion of Life: Disney Animation” (1981); ${T3G}, rozdz. 7.5 (animator, motion capture) i 4.5 (game feel).`)}`,
      `${KAPI('Animation brings characters and the world to life. In games it has a double job: look good <b>and</b> respond instantly to the player. See in the demo how much the motion curve changes the feel!')}
<h2>The 12 principles of animation</h2>
<p>Disney animators Frank Thomas and Ollie Johnston described in 1981 principles still used in films and games:</p>
${TABLE(['Principle', 'Meaning'], [
  ['squash and stretch', 'an object deforms when moving and hitting – mass and elasticity'],
  ['anticipation', 'a short opposite move before the action (crouch before a jump)'],
  ['staging', 'presenting the key action clearly'],
  ['straight ahead and pose to pose', 'two ways of drawing frames'],
  ['follow through and overlapping action', 'hair, clothes and tails move a bit longer than the body'],
  ['slow in and slow out', 'motion accelerates and decelerates (easing)'],
  ['arcs', 'natural movement follows arcs'],
  ['secondary action', 'an extra motion enriches the main one'],
  ['timing', 'the number of frames sets speed and weight'],
  ['exaggeration', 'amplifying motion for readability'],
  ['solid drawing', 'a sense of volume and weight'],
  ['appeal', 'the character is interesting and pleasant to watch'],
])}
${DEMO('easing')}
<h2>Animation techniques in games</h2>
${CARDS([
  ['🎞️', 'Frame-by-frame (sprites)', 'Every frame drawn separately; typical of pixel art and hand-drawn games.'],
  ['🦴', 'Skeletal', 'The character has “bones” (a rig); the animator sets poses and the model deforms. In 2D e.g. Spine, in 3D Blender, Maya.'],
  ['🔑', 'Keyframes', 'The animator sets key poses and software fills in the in-betweens (interpolation, tweening).'],
  ['🎭', 'Motion capture', 'An actor’s movement in a marker suit transferred to a model.'],
  ['🧮', 'Procedural', 'Motion computed by code: IK (feet fit the stairs), ragdoll, cloth physics.'],
  ['🔀', 'State machine', 'Transitions: idle → walk → run → jump, with smooth blending.'],
])}
<h2>Looks versus responsiveness</h2>
<p>A realistic sword swing with long anticipation looks great, but the player feels lag. Designers shorten <b>startup</b> frames, allow <b>animation cancelling</b> and favour readability. In action games “the character obeys me” matters more than full realism.</p>
${TIP('Animation loops (idle breathing, walking) must join seamlessly: the last frame flows into the first.')}
${KEY('Game animation combines the <b>12 principles</b> with technique (frames, skeletons, mocap, procedures) and must keep <b>responsiveness</b> – players must feel in control.')}
${SRC('F. Thomas, O. Johnston, “The Illusion of Life: Disney Animation” (1981); Turniej Trojgamiczny 2025/26 compendium, ch. 7.5 and 4.5.')}`),
      tasks: [
        QZ(1, T('Którą zasadę animacji widzisz, gdy postać przykuca tuż przed skokiem?', 'Which principle is a crouch just before a jump?'), [T('wyprzedzenie (anticipation)', 'anticipation'), T('łuki', 'arcs'), T('urok', 'appeal'), T('bryła', 'solid drawing')], T('Ruch przygotowujący zapowiada akcję.', 'A preparatory move announces the action.')),
        QZ(1, T('Czym jest <b>motion capture</b>?', 'What is <b>motion capture</b>?'), [T('nagrywaniem ruchów aktora i przenoszeniem ich na model', 'recording an actor’s moves and applying them to a model'), T('rysowaniem każdej klatki ręcznie', 'drawing every frame by hand'), T('kompresją filmów', 'video compression'), T('zapisywaniem gry', 'saving the game')], T('Mocap = przechwytywanie ruchu.', 'Mocap = capturing motion.')),
        MATCH(1, T('Połącz technikę z opisem.', 'Match the technique with its description.'), [[T('klatkowa', 'frame-by-frame'), T('każda klatka rysowana osobno', 'every frame drawn separately')], [T('szkieletowa', 'skeletal'), T('model porusza się dzięki kościom (rig)', 'the model moves via bones (rig)')], [T('proceduralna', 'procedural'), T('ruch liczony przez kod, np. ragdoll', 'motion computed by code, e.g. ragdoll')], [T('klatki kluczowe', 'keyframes'), T('program dopowiada klatki pośrednie', 'software fills in-betweens')]], T('Różne techniki do różnych zadań.', 'Different techniques for different jobs.')),
        CAT(2, T('Która zasada animacji?', 'Which principle?'), [T('rozciąganie i zgniatanie', 'squash and stretch'), T('kontynuacja ruchu', 'follow through'), T('zwolnienie (easing)', 'slow in/out')], [[T('piłka spłaszcza się przy uderzeniu w ziemię', 'a ball flattens when hitting the ground'), 0], [T('galaretka wydłuża się w locie', 'a jelly stretches in flight'), 0], [T('peleryna bohatera faluje po zatrzymaniu', 'the hero’s cape keeps waving after stopping'), 1], [T('uszy królika opadają chwilę po skoku', 'rabbit ears drop a moment after a jump'), 1], [T('winda łagodnie rusza i hamuje', 'a lift starts and stops gently'), 2], [T('drzwi zwalniają tuż przed zamknięciem', 'a door slows just before closing'), 2]], T('Każda zasada ma charakterystyczny efekt.', 'Each principle has a signature effect.')),
        ORD(2, T('Ułóż stany animacji postaci od najwolniejszego ruchu.', 'Order character animation states from the slowest.'), [T('bezczynność (idle)', 'idle'), T('chód', 'walk'), T('trucht', 'jog'), T('sprint', 'sprint')], T('Maszyna stanów płynnie przechodzi między nimi.', 'A state machine blends between them.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('W grach akcji responsywność bywa ważniejsza niż realizm animacji.', 'In action games responsiveness can matter more than realism.'), true], [T('IK pomaga dopasować stopy postaci do nierównego terenu.', 'IK helps fit feet to uneven ground.'), true], [T('Pętla chodu nie musi łączyć się płynnie.', 'A walk loop need not join seamlessly.'), false], [T('12 zasad animacji wymyślono dopiero dla gier VR.', 'The 12 principles were invented for VR games.'), false]], T('Zasady pochodzą z animacji Disneya (1981).', 'The principles come from Disney animation (1981).')),
        NUM(2, T('Animacja ataku ma 9 klatek przygotowania. Gra wyświetla 60 klatek na sekundę. Ile milisekund mija od naciśnięcia przycisku do trafienia?', 'An attack has 9 startup frames. The game runs at 60 FPS. How many milliseconds from button press to hit?'), 150, T('9 ÷ 60 s = 0,15 s = 150 ms.', '9 ÷ 60 s = 0.15 s = 150 ms.'), { unit: 'ms' }),
        MS(3, T('Gracze piszą, że atak „jest ociężały”. Co może pomóc?', 'Players say the attack “feels sluggish”. What can help?'), [T('skrócenie klatek przygotowania', 'shortening startup frames'), T('możliwość przerwania animacji unikiem', 'letting a dodge cancel the animation'), T('mocniejszy feedback trafienia (dźwięk, drgnięcie)', 'stronger hit feedback (sound, shake)')], [T('wydłużenie zamachu dla realizmu', 'a longer swing for realism'), T('usunięcie dźwięku trafienia', 'removing the hit sound')], T('Liczy się szybka reakcja i czytelne potwierdzenie.', 'Fast reaction and clear confirmation matter.')),
        ERR(3, T('Plan animacji kapibary ma jeden błąd techniczny. Kliknij go.', 'A capybara animation plan has one technical error. Click it.'), [T('Idle: 4 klatki, pętla, delikatne oddychanie', 'Idle: 4 frames, looped, gentle breathing'), T('Chód: 8 klatek, pętla, łuk ruchu głowy', 'Walk: 8 frames, looped, head moves on an arc'), T('Skok: przykucnięcie (wyprzedzenie), wybicie, lot, lądowanie ze zgnieceniem', 'Jump: crouch (anticipation), take-off, flight, landing squash'), T('Pętla biegu: ostatnia klatka pokazuje postać w zupełnie innej pozie niż pierwsza', 'Run loop: the last frame shows a pose totally unlike the first'), T('Atak: 3 klatki przygotowania, szybkie uderzenie', 'Attack: 3 startup frames, a quick strike')], 3, T('W pętli ostatnia klatka musi płynnie przechodzić w pierwszą.', 'In a loop the last frame must flow into the first.'), { fix: T('„Pętla biegu: ostatnia klatka prowadzi płynnie do pierwszej”.', '“Run loop: the last frame leads smoothly into the first”.') }),
        PROJ(3, T('Rozpisz <b>animację skoku</b> postaci z Twojej gry, stosując zasady animacji.', 'Break down a <b>jump animation</b> for your character using the principles.'), [[T('Fazy skoku i liczba klatek każdej z nich', 'Jump phases and frames for each'), 20, T('np. przygotowanie – 2 klatki…', 'e.g. anticipation – 2 frames…')], [T('Które zasady animacji wykorzystasz i gdzie?', 'Which principles and where?'), 20, ''], [T('Jak zadbasz o responsywność?', 'How will you keep it responsive?'), 10, '']], [T('Użyłem/am co najmniej trzech zasad animacji.', 'I used at least three principles.'), T('Przygotowanie do skoku nie jest za długie.', 'The anticipation is not too long.')]),
      ],
    }),
    LES('level', T('Dobre praktyki w projektowaniu poziomów', 'Good practices in level design'), {
      theory: T(`
${KAPI('Level designer to „cyfrowy urbanista”. Z klocków-mechanik układa przestrzeń, w której gracz <b>uczy się, mierzy się z wyzwaniami i odkrywa</b> – najlepiej bez ani jednej strzałki z napisem „idź tędy”.')}
<h2>Najpierw metryki</h2>
<p>Zanim narysujesz mapę, poznaj <b>metryki postaci</b>: jak wysoko i daleko skacze, jak szybko biega, jaki ma zasięg ataku. Przepaść szersza niż zasięg skoku to błąd, a przeszkoda na wysokość „prawie skoku” frustruje. Metryki ustala się na <b>whiteboksie</b> – poziomie z szarych brył.</p>
<h2>Prowadzenie gracza</h2>
${CARDS([
  ['💡', 'Światło i kolor', 'Gracz idzie w stronę światła i wyrazistych kolorów (np. żółte krawędzie, po których można się wspinać).'],
  ['🗼', 'Punkty orientacyjne', 'Wieża, góra, wielkie drzewo – widoczne z daleka pomagają nie zgubić się.'],
  ['🪙', 'Okruszki (breadcrumbs)', 'Monety, ślady, przedmioty układają się w ścieżkę.'],
  ['📐', 'Linie prowadzące', 'Drogi, rury, krawędzie i kompozycja „wskazują” kierunek.'],
  ['👀', 'Linie wzroku', 'Pokaż cel wcześniej, niż gracz może go osiągnąć – rodzi się ciekawość.'],
  ['🧲', 'Ruch i dźwięk', 'Przelatujący ptak czy odległy dźwięk przyciągają uwagę.'],
])}
<h2>Struktura i tempo</h2>
${STEPS([
  ['📘', 'Ucz', 'Nowa mechanika w bezpiecznym miejscu – porażka nic nie kosztuje.'],
  ['📝', 'Sprawdź', 'Ta sama mechanika z prawdziwym zagrożeniem.'],
  ['🔀', 'Zaskocz', 'Nowe połączenie lub zwrot (np. ruchoma platforma nad przepaścią).'],
  ['🏁', 'Podsumuj', 'Trudniejszy test wszystkiego, czego gracz się nauczył – często boss.'],
])}
<p>To podejście stosuje m.in. Nintendo (zasada czterech kroków, nawiązująca do japońskiej kompozycji <i>kishōtenketsu</i>). Dbaj o <b>rytm napięcia</b>: po trudnej walce – chwila spokoju i nagroda.</p>
<h2>Dobre praktyki</h2>
<ul>
<li><b>Ścieżka krytyczna</b> (golden path) – najkrótsza droga do celu musi być czytelna; poboczne ścieżki nagradzają ciekawskich <b>sekretami</b>.</li>
<li><b>Ryzyko i nagroda</b> – trudniejsza droga daje lepszy łup.</li>
<li><b>Bramki</b> (klucz → drzwi, nowa umiejętność → nowy obszar) – kontrolują kolejność odkrywania.</li>
<li><b>Unikaj nudnego cofania się</b> – skróty otwierane od drugiej strony (świetne w „Dark Souls”).</li>
<li><b>Bezpieczne punkty</b> – checkpointy przed trudnymi fragmentami.</li>
<li><b>Testuj na innych</b> – Ty znasz poziom na pamięć, gracz widzi go pierwszy raz.</li>
</ul>
${DEMO('grid')}
${KEY('Dobry poziom <b>uczy bez słów</b>, prowadzi światłem, kształtem i nagrodami, ma rytm napięcia i odpoczynku, a jego wymiary wynikają z <b>metryk postaci</b>.')}
${SRC(`${T3G}, rozdz. 7.1 (level designer) i 4.3 (whiteboxing); ${GB1}, rozdz. 18 (progresja) i 19 (flow).`)}`,
      `${KAPI('A level designer is a “digital urban planner”. From mechanic bricks they build a space where players <b>learn, face challenges and discover</b> – ideally without a single “go this way” arrow.')}
<h2>Metrics first</h2>
<p>Before drawing a map, know the <b>character metrics</b>: how high and far they jump, how fast they run, their attack range. A gap wider than the jump is a bug, and an obstacle “almost jumpable” frustrates. Metrics are set on a <b>whitebox</b> – a level of grey blocks.</p>
<h2>Guiding the player</h2>
${CARDS([
  ['💡', 'Light and colour', 'Players walk towards light and bold colours (e.g. yellow climbable edges).'],
  ['🗼', 'Landmarks', 'A tower, a mountain, a huge tree – visible from afar to avoid getting lost.'],
  ['🪙', 'Breadcrumbs', 'Coins, tracks, items form a path.'],
  ['📐', 'Leading lines', 'Roads, pipes, edges and composition “point” the way.'],
  ['👀', 'Sightlines', 'Show the goal before it can be reached – curiosity is born.'],
  ['🧲', 'Motion and sound', 'A flying bird or a distant sound draws attention.'],
])}
<h2>Structure and pacing</h2>
${STEPS([
  ['📘', 'Teach', 'A new mechanic in a safe spot – failure costs nothing.'],
  ['📝', 'Test', 'The same mechanic with real danger.'],
  ['🔀', 'Twist', 'A new combination or a twist (e.g. a moving platform over a pit).'],
  ['🏁', 'Conclude', 'A harder test of everything learnt – often a boss.'],
])}
<p>Nintendo uses this (a four-step approach linked to the Japanese <i>kishotenketsu</i> structure). Keep a <b>rhythm of tension</b>: after a hard fight – a calm moment and a reward.</p>
<h2>Good practices</h2>
<ul>
<li><b>Critical (golden) path</b> – the shortest way to the goal must be readable; side paths reward the curious with <b>secrets</b>.</li>
<li><b>Risk and reward</b> – a harder route gives better loot.</li>
<li><b>Gates</b> (key → door, new ability → new area) – control the order of discovery.</li>
<li><b>Avoid boring backtracking</b> – shortcuts opened from the other side (great in “Dark Souls”).</li>
<li><b>Safe points</b> – checkpoints before hard parts.</li>
<li><b>Test on others</b> – you know the level by heart, the player sees it for the first time.</li>
</ul>
${DEMO('grid')}
${KEY('A good level <b>teaches without words</b>, guides with light, shape and rewards, has a rhythm of tension and rest, and its sizes follow the <b>character metrics</b>.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 7.1 and 4.3; Gamebook. Theoria – Textbook 1, ch. 18 and 19.')}`),
      tasks: [
        QZ(1, T('Czym są <b>metryki postaci</b> w level designie?', 'What are <b>character metrics</b> in level design?'), [T('wymiary ruchu: wysokość i długość skoku, prędkość, zasięg', 'movement sizes: jump height and length, speed, range'), T('statystyki sprzedaży', 'sales statistics'), T('liczba fanów postaci', 'the character’s fan count'), T('wiek bohatera', 'the hero’s age')], T('Z metryk wynikają wymiary przeszkód.', 'Obstacle sizes follow from metrics.')),
        QZ(1, T('Wysoka wieża widoczna z każdego miejsca mapy to przykład…', 'A tall tower visible from everywhere is an example of…'), [T('punktu orientacyjnego', 'a landmark'), T('bramki', 'a gate'), T('ścieżki krytycznej', 'a critical path'), T('checkpointu', 'a checkpoint')], T('Landmark pomaga w orientacji.', 'A landmark helps orientation.')),
        ORD(1, T('Ułóż kroki wprowadzania nowej mechaniki w poziomie.', 'Order the steps of introducing a mechanic in a level.'), [T('ucz – bezpieczne miejsce', 'teach – a safe spot'), T('sprawdź – prawdziwe zagrożenie', 'test – real danger'), T('zaskocz – nowe połączenie', 'twist – a new combination'), T('podsumuj – trudny test, np. boss', 'conclude – a hard test, e.g. a boss')], T('Ucz → sprawdź → zaskocz → podsumuj.', 'Teach → test → twist → conclude.')),
        MATCH(2, T('Połącz technikę prowadzenia gracza z przykładem.', 'Match the guiding technique with an example.'), [[T('okruszki', 'breadcrumbs'), T('rząd monet prowadzący do ukrytej jaskini', 'a row of coins leading to a hidden cave')], [T('światło', 'light'), T('oświetlone drzwi w ciemnym korytarzu', 'a lit door in a dark corridor')], [T('linia wzroku', 'sightline'), T('skarb widoczny na wieży, zanim da się do niego dojść', 'treasure visible on a tower before you can reach it')], [T('ruch', 'motion'), T('ptak odlatujący w stronę wyjścia', 'a bird flying towards the exit')]], T('Prowadzimy gracza bez strzałek.', 'Guide the player without arrows.')),
        CAT(2, T('Dobra praktyka czy błąd level designu?', 'Good practice or level design mistake?'), [T('dobra praktyka', 'good practice'), T('błąd', 'mistake')], [[T('checkpoint przed trudnym fragmentem', 'a checkpoint before a hard part'), 0], [T('skrót otwierany od drugiej strony', 'a shortcut opened from the other side'), 0], [T('trudniejsza droga z lepszą nagrodą', 'a harder route with a better reward'), 0], [T('przepaść o 10 cm szersza niż maksymalny skok', 'a gap 10 cm wider than the max jump'), 1], [T('20 minut cofania się po pustym korytarzu', '20 minutes of backtracking down an empty corridor'), 1], [T('niewidoczna ściana bez żadnej wskazówki', 'an invisible wall without any hint'), 1]], T('Szanuj czas i inteligencję gracza.', 'Respect the player’s time and intelligence.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Whitebox pozwala ustalić wymiary poziomu przed grafiką.', 'A whitebox sets level sizes before art.'), true], [T('Najlepiej, gdy gracz cały czas jest w maksymalnym napięciu.', 'It is best if the player is at maximum tension all the time.'), false], [T('Sekrety na pobocznych ścieżkach nagradzają ciekawość.', 'Secrets on side paths reward curiosity.'), true], [T('Projektant to najlepszy tester własnego poziomu.', 'The designer is the best tester of their own level.'), false]], T('Potrzebny jest rytm napięcia i świeże oczy testerów.', 'You need a rhythm of tension and fresh eyes.')),
        NUM(2, T('Postać skacze maksymalnie na 4 kafelki w poziomie. Projektant chce, by przepaść była „trudna, ale uczciwa” – o 1 kafelek węższa niż maksimum. Jak szeroka ma być przepaść?', 'A character jumps at most 4 tiles horizontally. The designer wants a gap “hard but fair” – 1 tile narrower than the max. How wide is the gap?'), 3, T('4 − 1 = 3 kafelki.', '4 − 1 = 3 tiles.'), { unit: T('kafelki', 'tiles') }),
        MS(3, T('Gracze gubią się w lesie. Co pomoże bez dodawania strzałek na ekranie?', 'Players get lost in a forest. What helps without on-screen arrows?'), [T('wysoka wieża jako punkt orientacyjny', 'a tall tower as a landmark'), T('jaśniejsza ścieżka wydeptana w trawie', 'a brighter trodden path in the grass'), T('świetliki prowadzące w stronę celu', 'fireflies leading to the goal')], [T('więcej identycznych drzew', 'more identical trees'), T('ciemniejsze oświetlenie całego lasu', 'darker lighting everywhere')], T('Orientację dają kontrast, landmarki i okruszki.', 'Contrast, landmarks and breadcrumbs give orientation.')),
        ERR(3, T('Opis poziomu 1 platformówki ma jeden błąd w kolejności. Kliknij go.', 'A platformer level 1 description has one ordering mistake. Click it.'), [T('Start: bezpieczna łąka, gracz uczy się chodzić i skakać', 'Start: a safe meadow, learn to walk and jump'), T('Pierwsza niska przeszkoda – skok bez ryzyka', 'First low obstacle – a risk-free jump'), T('Od razu boss, który wymaga podwójnego skoku i odbijania się od ścian', 'Straight away a boss needing double jump and wall jumps'), T('Przepaść z kolcami – skok z ryzykiem', 'A spiked pit – a risky jump'), T('Ruchome platformy nad przepaścią – nowe połączenie', 'Moving platforms over a pit – a new combination')], 2, T('Boss na początku testuje umiejętności, których gracz jeszcze nie poznał.', 'An early boss tests skills the player has not learnt.'), { fix: T('Przenieść bossa na koniec i najpierw nauczyć podwójnego skoku oraz odbić od ścian.', 'Move the boss to the end and teach double and wall jumps first.') }),
        PROJ(3, T('Zaprojektuj na papierze (lub w demo Whitebox) <b>poziom uczący jednej mechaniki</b> i opisz go.', 'Design on paper (or in the Whitebox demo) <b>a level teaching one mechanic</b> and describe it.'), [[T('Mechanika i metryki postaci', 'The mechanic and character metrics'), 12, ''], [T('Przebieg: ucz – sprawdź – zaskocz – podsumuj', 'Flow: teach – test – twist – conclude'), 30, ''], [T('Jak prowadzisz gracza i gdzie jest sekret?', 'How do you guide the player and where is the secret?'), 15, '']], [T('Każdy etap ma inną trudność.', 'Each stage has a different difficulty.'), T('Wymiary przeszkód wynikają z metryk.', 'Obstacle sizes follow the metrics.'), T('Gracz nie potrzebuje strzałek.', 'The player needs no arrows.')]),
      ],
    }),
    LES('gdd', T('Game design document', 'Game design document'), {
      theory: T(`
${KAPI('GDD to „biblia projektu”. Nie piszemy jej dla nauczyciela ani do szuflady – to <b>narzędzie komunikacji</b>, dzięki któremu programistka, grafik i dźwiękowiec budują tę samą grę.')}
<h2>Po co GDD?</h2>
<ul>
<li>Każdy w zespole wie, <b>co</b> budujemy i <b>dlaczego</b>.</li>
<li>Nowe osoby szybko wchodzą w projekt.</li>
<li>Decyzje są zapisane – nie wracamy w kółko do tych samych sporów.</li>
<li>Na jego podstawie planuje się zadania, testy i rozmowy z wydawcą.</li>
</ul>
${QUOTE('Jest tylko jedno przykazanie dokumentacji projektowej: miej ją.', 'P. Milewski, M. Tymińska, Gamebook. Praxis')}
<h2>Nie ma jednego szablonu</h2>
${TABLE(['Szablon', 'Dla kogo', 'Szczegółowość'], [
  ['Tracy Fullerton („Game Design Workshop”)', 'duże zespoły, komunikacja wewnątrz studia', 'wysoka'],
  ['Vital Zigns (darmowy szablon)', 'małe zespoły, rozmowy z wydawcą', 'średnia'],
  ['Gamebook GDD', 'małe zespoły, wygodne aktualizowanie', 'średnia'],
  ['One-pager', 'pierwszy opis pomysłu, game jam', 'niska – jedna strona'],
])}
<h2>Struktura Gamebook GDD</h2>
${STEPS([
  ['🎯', 'Vision statement', 'O czym jest gra, jakie doświadczenie daje i dla kogo jest (koncept, fokus, logline, high concept).'],
  ['🕹️', 'Gameplay', 'Przebieg rozgrywki – na jego podstawie powstanie samouczek; także odrzucone warianty.'],
  ['📈', 'Lifecycle', 'Fazy życia gry: wdrażanie (onboarding) → wznoszenie (scaffolding) → mistrzostwo → zmierzch (endgame).'],
  ['⚙️', 'System', 'Gra jako system formalny: obiekty, atrybuty, stany, relacje – podstawa testów i iteracji.'],
  ['🖥️', 'Interface', 'Elementy interfejsu: diegetyczne czy nie, w przestrzeni gry czy poza nią.'],
  ['🌍', 'Blueprint', 'Świat, postacie i opowieść.'],
  ['🎨', 'Art description', 'Moodboardy, szkice, opisy stylu – by graficy i muzycy zrozumieli wizję.'],
  ['🔧', 'Technical spec', 'Technologia, platformy, ograniczenia (opcjonalnie).'],
])}
<h2>Dobre praktyki</h2>
<ul>
<li><b>Żywy dokument</b> – aktualizuj go razem z projektem (wiki, Notion, Google Docs), zapisuj historię zmian.</li>
<li><b>Krótko i konkretnie</b> – listy, tabele, rysunki i schematy zamiast ścian tekstu.</li>
<li><b>Liczby zamiast przymiotników</b> – nie „postać szybko biega”, tylko „prędkość biegu: 6 m/s”.</li>
<li><b>Jedno źródło prawdy</b> – wszyscy korzystają z tej samej, aktualnej wersji.</li>
</ul>
${TIP('W Warsztacie projektanta (🛠️) wypełnisz własny <b>one-pager GDD</b> i pobierzesz go jako plik.')}
${KEY('GDD to <b>narzędzie komunikacji</b>, a nie cel sam w sobie. Szablon dobierasz do projektu, ale dokument musi być aktualny, konkretny i dostępny dla całego zespołu.')}
${SRC(`${GB2}, rozdz. 5 „Game Design Document, czyli dokumentacja projektowa”; T. Fullerton, „Game Design Workshop”, rozdz. 14.`)}`,
      `${KAPI('The GDD is the “project bible”. We do not write it for the teacher or for a drawer – it is a <b>communication tool</b> that lets the programmer, artist and sound designer build the same game.')}
<h2>Why a GDD?</h2>
<ul>
<li>Everyone knows <b>what</b> we build and <b>why</b>.</li>
<li>Newcomers get into the project fast.</li>
<li>Decisions are recorded – no endless repeated arguments.</li>
<li>Tasks, tests and publisher talks are planned from it.</li>
</ul>
${QUOTE('There is only one commandment of design documentation: have it.', 'P. Milewski, M. Tyminska, Gamebook. Praxis')}
<h2>There is no single template</h2>
${TABLE(['Template', 'For whom', 'Detail'], [
  ['Tracy Fullerton (“Game Design Workshop”)', 'big teams, in-studio communication', 'high'],
  ['Vital Zigns (free template)', 'small teams, publisher talks', 'medium'],
  ['Gamebook GDD', 'small teams, easy updating', 'medium'],
  ['One-pager', 'a first idea description, game jams', 'low – one page'],
])}
<h2>The Gamebook GDD structure</h2>
${STEPS([
  ['🎯', 'Vision statement', 'What the game is about, what experience it gives and for whom (concept, focus, logline, high concept).'],
  ['🕹️', 'Gameplay', 'How play goes – the tutorial will be built from it; rejected variants too.'],
  ['📈', 'Lifecycle', 'Life phases: onboarding → scaffolding → mastery → endgame.'],
  ['⚙️', 'System', 'The game as a formal system: objects, attributes, states, relations – the basis of tests and iterations.'],
  ['🖥️', 'Interface', 'UI elements: diegetic or not, in game space or outside it.'],
  ['🌍', 'Blueprint', 'World, characters and story.'],
  ['🎨', 'Art description', 'Moodboards, sketches, style notes – so artists and composers get the vision.'],
  ['🔧', 'Technical spec', 'Technology, platforms, constraints (optional).'],
])}
<h2>Good practices</h2>
<ul>
<li><b>A living document</b> – update it with the project (wiki, Notion, Google Docs), keep a change history.</li>
<li><b>Short and concrete</b> – lists, tables, drawings and diagrams instead of walls of text.</li>
<li><b>Numbers, not adjectives</b> – not “runs fast” but “run speed: 6 m/s”.</li>
<li><b>One source of truth</b> – everyone uses the same current version.</li>
</ul>
${TIP('In the Designer’s workshop (🛠️) you can fill in your own <b>GDD one-pager</b> and download it.')}
${KEY('A GDD is a <b>communication tool</b>, not a goal in itself. Pick a template that fits, but keep the document current, concrete and available to the whole team.')}
${SRC('Gamebook. Praxis – Textbook 2, ch. 5; T. Fullerton, “Game Design Workshop”, ch. 14.')}`),
      tasks: [
        QZ(1, T('Do czego przede wszystkim służy GDD?', 'What is a GDD mainly for?'), [T('do komunikacji w zespole – wszyscy budują tę samą grę', 'team communication – everyone builds the same game'), T('do reklamy w telewizji', 'TV advertising'), T('do zabezpieczenia gry przed piractwem', 'anti-piracy protection'), T('do zastąpienia prototypu', 'replacing the prototype')], T('GDD to narzędzie komunikacji.', 'A GDD is a communication tool.')),
        QZ(1, T('Jakie jest „jedyne przykazanie” dokumentacji według Gamebooka?', 'What is the “only commandment” of documentation per Gamebook?'), [T('miej ją', 'have it'), T('pisz minimum 100 stron', 'write at least 100 pages'), T('używaj szablonu Fullerton', 'use the Fullerton template'), T('nigdy jej nie zmieniaj', 'never change it')], T('Szablon dowolny – ważne, żeby dokumentacja istniała.', 'Any template – it just has to exist.')),
        ORD(1, T('Ułóż fazy życia gry (lifecycle) z Gamebook GDD.', 'Order the game lifecycle phases from the Gamebook GDD.'), [T('wdrażanie (onboarding)', 'onboarding'), T('wznoszenie (scaffolding)', 'scaffolding'), T('mistrzostwo (mastery)', 'mastery'), T('zmierzch (endgame)', 'endgame')], T('Od poznawania gry do momentu, gdy nie ma już tajemnic.', 'From learning the game to having no secrets left.')),
        MATCH(2, T('Połącz sekcję Gamebook GDD z zawartością.', 'Match the Gamebook GDD section with its content.'), [['Vision statement', T('o czym jest gra i dla kogo', 'what the game is about and for whom')], ['System', T('obiekty, atrybuty, stany i relacje', 'objects, attributes, states and relations')], ['Blueprint', T('świat, postacie i opowieść', 'world, characters and story')], ['Art description', T('moodboardy i opisy stylu', 'moodboards and style notes')]], T('Każda sekcja ma swoich odbiorców w zespole.', 'Each section has its readers in the team.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Istnieje jeden obowiązkowy szablon GDD dla wszystkich gier.', 'There is one mandatory GDD template for all games.'), false], [T('GDD powinien być aktualizowany w trakcie projektu.', 'A GDD should be updated during the project.'), true], [T('Lepiej pisać „prędkość 6 m/s” niż „szybko biega”.', '“Speed 6 m/s” is better than “runs fast”.'), true], [T('GDD jest potrzebny tylko w zespołach AAA.', 'Only AAA teams need a GDD.'), false]], T('Szablon dobierasz do projektu; dokument żyje razem z grą.', 'Pick a template that fits; the document lives with the game.')),
        CAT(2, T('Do której sekcji GDD należy ta informacja?', 'Which GDD section does this belong to?'), ['Gameplay', 'Blueprint', 'Technical spec'], [[T('gracz zbiera 3 klucze, by otworzyć wyjście z poziomu', 'the player collects 3 keys to open the exit'), 0], [T('po porażce gracz wraca do ostatniego ogniska', 'after failing the player returns to the last bonfire'), 0], [T('kraina Pomarańczowych Wzgórz i jej historia', 'the Orange Hills land and its history'), 1], [T('Kapi – kapibara, która szuka przyjaciół', 'Kapi – a capybara looking for friends'), 1], [T('silnik Godot 4, eksport na Windows i przeglądarkę', 'Godot 4 engine, export to Windows and browser'), 2], [T('docelowo 60 FPS na laptopach szkolnych', 'target 60 FPS on school laptops'), 2]], T('Rozgrywka, świat i technologia to osobne sekcje.', 'Gameplay, world and tech are separate sections.')),
        MS(2, T('Które cechy ma dobry GDD?', 'Which features does a good GDD have?'), [T('jest aktualny', 'it is current'), T('używa liczb, list i schematów', 'it uses numbers, lists and diagrams'), T('jest dostępny dla całego zespołu', 'it is available to the whole team')], [T('ma jak najwięcej przymiotników', 'it has as many adjectives as possible'), T('zna go tylko lead designer', 'only the lead designer knows it')], T('Konkret, aktualność i dostępność.', 'Concrete, current and accessible.')),
        ERR(3, T('Fragment sekcji Gameplay jest nieprecyzyjny w jednym miejscu. Kliknij go.', 'A Gameplay excerpt is imprecise in one place. Click it.'), [T('Ruch: chód 3 m/s, bieg 6 m/s', 'Movement: walk 3 m/s, run 6 m/s'), T('Skok: wysokość 2 kafelki, długość 4 kafelki', 'Jump: height 2 tiles, length 4 tiles'), T('Zdrowie: 3 serca, utrata 1 serca po trafieniu', 'Health: 3 hearts, lose 1 when hit'), T('Wrogowie: są dosyć szybcy i całkiem groźni', 'Enemies: rather fast and quite dangerous'), T('Checkpoint: co 60 sekund rozgrywki lub przed bossem', 'Checkpoint: every 60 seconds of play or before a boss')], 3, T('„Dosyć szybcy” i „całkiem groźni” nic nie mówią programiście.', '“Rather fast” and “quite dangerous” tell the programmer nothing.'), { fix: T('„Wrogowie: prędkość 4 m/s, zadają 1 serce obrażeń, wykrywają gracza z 5 kafelków”.', '“Enemies: speed 4 m/s, deal 1 heart of damage, detect the player at 5 tiles”.') }),
        QZ(3, T('Element interfejsu wystylizowany jak część świata gry (np. stosik złota zamiast licznika) to element…', 'A UI element styled as part of the game world (e.g. a pile of gold instead of a counter) is…'), [T('diegetyczny', 'diegetic'), T('niediegetyczny', 'non-diegetic'), T('techniczny', 'technical'), T('meta', 'meta')], T('Diegetyczny = istniejący w świecie przedstawionym.', 'Diegetic = existing within the game world.')),
        PROJ(3, T('Napisz <b>one-pager GDD</b> swojej gry (możesz skorzystać z Warsztatu 🛠️).', 'Write a <b>GDD one-pager</b> for your game (you can use the Workshop 🛠️).'), [[T('Vision statement: o czym, dla kogo, jakie doświadczenie', 'Vision statement: what, for whom, which experience'), 25, ''], [T('Gameplay: cel, główne mechaniki z liczbami, warunek wygranej i przegranej', 'Gameplay: goal, core mechanics with numbers, win and lose conditions'), 35, ''], [T('Blueprint i styl: świat, bohater, oprawa', 'Blueprint and style: world, hero, look and sound'), 20, '']], [T('Użyłem/am konkretnych liczb.', 'I used concrete numbers.'), T('Jest warunek wygranej i przegranej.', 'There are win and lose conditions.'), T('Ktoś inny zrozumie grę bez mojego tłumaczenia.', 'Someone else would understand the game without my explanation.')]),
      ],
    }),
  ],
});

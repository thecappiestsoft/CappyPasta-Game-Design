// P1 · 11 (dodatkowe): Fizyka w grach; monetyzacja – modele biznesowe; tworzenie prototypów
CH({
  id: 'dodatkowe1', extra: true, icon: { neutral: '🧲', archeolog: '⚖️', astronauta: '🪂', cukiernik: '🧪' },
  name: { neutral: T('Fizyka, pieniądze i prototypy', 'Physics, money and prototypes'), archeolog: T('Prawa natury i skarbiec', 'Laws of nature and the treasury'), astronauta: T('Grawitacja i budżet misji', 'Gravity and mission budget'), cukiernik: T('Chemia wypieków i kasa', 'Baking chemistry and the till') },
  topic: T('Temat dodatkowy. Fizyka: ruch, prędkość, przyspieszenie, grawitacja, kolizje, silniki fizyki, „oszustwa” dla dobrego game feelu; monetyzacja: gra płatna, free-to-play, subskrypcje, reklamy, DLC, karnety, wskaźniki (konwersja, ARPU), etyka; prototypy: biały i upowłokowiony, papierowy i cyfrowy, czego dowiadujemy się z prototypu', 'Extra topic. Physics: motion, velocity, acceleration, gravity, collisions, physics engines, “cheats” for good game feel; monetisation: premium, free-to-play, subscriptions, ads, DLC, passes, metrics (conversion, ARPU), ethics; prototypes: white and shelled, paper and digital, what a prototype teaches'),
  ek: ['3.4', '4.4', '4.2'],
  lessons: [
    LES('fizyka', T('Fizyka w grach', 'Physics in games'), {
      theory: T(`
${KAPI('Skok, rzut, wybuch, zderzenie samochodów – wszędzie jest fizyka! Ale uwaga: w grach liczy się nie „prawdziwa” fizyka, tylko taka, która <b>daje frajdę i poczucie kontroli</b>. Zagraj w demo skoku poniżej.')}
<h2>Podstawy ruchu</h2>
${TABLE(['Pojęcie', 'Znaczenie', 'W grze'], [
  ['położenie', 'gdzie jest obiekt (x, y, z)', 'pozycja postaci na mapie'],
  ['prędkość', 'zmiana położenia w czasie (np. px/s)', 'jak szybko biegnie postać'],
  ['przyspieszenie', 'zmiana prędkości w czasie', 'rozpędzanie się samochodu'],
  ['grawitacja', 'stałe przyspieszenie w dół', 'spadanie po skoku'],
  ['tarcie', 'hamowanie przy kontakcie', 'ślizganie na lodzie (małe tarcie)'],
  ['sprężystość', 'jak mocno obiekt się odbija', 'piłka kontra worek z piaskiem'],
])}
<p>Gra liczy ruch klatka po klatce: <b>nowa prędkość = prędkość + przyspieszenie × czas klatki</b>, <b>nowe położenie = położenie + prędkość × czas klatki</b>.</p>
${DEMO('jump')}
<h2>Kolizje</h2>
<ul>
<li><b>Wykrywanie</b> – czy obiekty się nakładają? Najprościej przybliżamy je prostokątami (AABB), kołami lub kapsułami (collidery).</li>
<li><b>Reakcja</b> – zatrzymanie, odbicie, obrażenia, zebranie przedmiotu.</li>
<li><b>Triggery</b> – obszary bez fizycznej ściany, które tylko uruchamiają zdarzenie (np. wejście do jaskini).</li>
<li><b>Raycast</b> – „promień” sprawdzający, co jest na linii strzału lub wzroku.</li>
<li><b>Tunelowanie</b> – bardzo szybki obiekt może „przeskoczyć” ścianę między klatkami; pomaga stały krok fizyki i ciągłe wykrywanie kolizji.</li>
</ul>
<h2>Silniki fizyki</h2>
<p>Gotowe biblioteki liczą bryły sztywne, stawy, ragdolle i ciecze: <b>Box2D</b> (2D), <b>PhysX</b>, <b>Havok</b>, <b>Jolt</b>, a także fizyka wbudowana w Unity, Unreal i Godota.</p>
<h2>Fizyka „dla frajdy”</h2>
${CARDS([
  ['🐺', 'Coyote time', 'Gracz może skoczyć jeszcze ułamek sekundy po zejściu z krawędzi – jak kojot z kreskówki.'],
  ['⌛', 'Buforowanie skoku', 'Wciśnięcie skoku tuż przed lądowaniem i tak zadziała.'],
  ['🎚️', 'Zmienna wysokość skoku', 'Krótkie naciśnięcie – niski skok, długie – wysoki.'],
  ['⬇️', 'Szybsze opadanie', 'Większa grawitacja przy spadaniu daje „konkretny” skok.'],
  ['🪂', 'Prędkość graniczna', 'Ograniczenie maksymalnej prędkości spadania – gracz zachowuje kontrolę.'],
  ['🚗', 'Arcade vs symulacja', 'Wyścigi arcade „wybaczają”, symulatory odwzorowują fizykę jak najwierniej.'],
])}
${KEY('Fizyka w grze to <b>ruch, grawitacja i kolizje</b> liczone klatka po klatce. Projektant dostraja ją nie dla realizmu, tylko dla <b>czytelności, kontroli i frajdy</b>.')}
${SRC(`${T3G}, wstęp (matematyka i fizyka w tworzeniu gier) i rozdz. 4.5 (game feel); ${GB1}, rozdz. 13 (mechanika a technologia).`)}`,
      `${KAPI('Jumps, throws, explosions, car crashes – physics is everywhere! But in games what matters is not “real” physics, but physics that <b>is fun and gives control</b>. Try the jump demo below.')}
<h2>Motion basics</h2>
${TABLE(['Term', 'Meaning', 'In a game'], [
  ['position', 'where an object is (x, y, z)', 'the character’s place on the map'],
  ['velocity', 'change of position over time (e.g. px/s)', 'how fast the character runs'],
  ['acceleration', 'change of velocity over time', 'a car speeding up'],
  ['gravity', 'constant downward acceleration', 'falling after a jump'],
  ['friction', 'slowing on contact', 'sliding on ice (low friction)'],
  ['bounciness', 'how strongly an object bounces', 'a ball versus a sandbag'],
])}
<p>A game computes motion frame by frame: <b>new velocity = velocity + acceleration × frame time</b>, <b>new position = position + velocity × frame time</b>.</p>
${DEMO('jump')}
<h2>Collisions</h2>
<ul>
<li><b>Detection</b> – do objects overlap? We approximate them with boxes (AABB), circles or capsules (colliders).</li>
<li><b>Response</b> – stopping, bouncing, damage, picking up an item.</li>
<li><b>Triggers</b> – areas without a solid wall that just fire an event (e.g. entering a cave).</li>
<li><b>Raycast</b> – a “ray” checking what is on the line of fire or sight.</li>
<li><b>Tunnelling</b> – a very fast object can “skip” a wall between frames; a fixed physics step and continuous detection help.</li>
</ul>
<h2>Physics engines</h2>
<p>Ready libraries handle rigid bodies, joints, ragdolls and fluids: <b>Box2D</b> (2D), <b>PhysX</b>, <b>Havok</b>, <b>Jolt</b>, plus the physics built into Unity, Unreal and Godot.</p>
<h2>Physics “for fun”</h2>
${CARDS([
  ['🐺', 'Coyote time', 'You can still jump a split second after leaving a ledge – like the cartoon coyote.'],
  ['⌛', 'Jump buffering', 'Pressing jump just before landing still works.'],
  ['🎚️', 'Variable jump height', 'A short press – a low jump, a long press – a high one.'],
  ['⬇️', 'Faster falling', 'Higher gravity when falling makes a “snappy” jump.'],
  ['🪂', 'Terminal velocity', 'Capping fall speed keeps the player in control.'],
  ['🚗', 'Arcade vs simulation', 'Arcade racing is forgiving; simulators reproduce physics as faithfully as possible.'],
])}
${KEY('Game physics means <b>motion, gravity and collisions</b> computed frame by frame. Designers tune it not for realism but for <b>readability, control and fun</b>.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, intro and ch. 4.5; Gamebook. Theoria – Textbook 1, ch. 13.')}`),
      tasks: [
        QZ(1, T('Czym jest <b>coyote time</b>?', 'What is <b>coyote time</b>?'), [T('krótką chwilą, gdy można jeszcze skoczyć po zejściu z krawędzi', 'a brief moment when you can still jump after leaving a ledge'), T('czasem trwania dnia w grze', 'the length of an in-game day'), T('rodzajem grawitacji na Księżycu', 'a kind of Moon gravity'), T('przerwą na reklamę', 'an ad break')], T('Wybacza drobne spóźnienie gracza.', 'It forgives a slightly late press.')),
        QZ(1, T('Do czego służy <b>trigger</b> w silniku gry?', 'What is a <b>trigger</b> in an engine for?'), [T('do uruchomienia zdarzenia, gdy obiekt wejdzie w obszar', 'to fire an event when something enters an area'), T('do strzelania', 'for shooting'), T('do zapisu gry', 'for saving'), T('do zmiany języka', 'to change language')], T('Obszar bez fizycznej ściany, który tylko „wyzwala” akcję.', 'An area without a wall that just triggers an action.')),
        MATCH(1, T('Połącz pojęcie z przykładem w grze.', 'Match the concept with a game example.'), [[T('tarcie', 'friction'), T('poślizg na lodzie', 'sliding on ice')], [T('grawitacja', 'gravity'), T('spadanie po skoku', 'falling after a jump')], [T('sprężystość', 'bounciness'), T('piłka odbijająca się od ściany', 'a ball bouncing off a wall')], ['raycast', T('sprawdzenie, czy wróg widzi gracza', 'checking if an enemy sees the player')]], T('Fizyka i jej zastosowania.', 'Physics and its uses.')),
        NUM(2, T('Postać spada z prędkością 0 px/s, a grawitacja to 1000 px/s². Jaką prędkość (px/s) będzie mieć po 0,5 s spadania?', 'A character starts falling at 0 px/s with gravity 1000 px/s². What is its speed (px/s) after 0.5 s?'), 500, T('v = a · t = 1000 · 0,5 = 500 px/s.', 'v = a · t = 1000 · 0.5 = 500 px/s.'), { unit: 'px/s' }),
        NUM(2, T('Postać porusza się z prędkością 240 px/s. Gra działa w 60 FPS. O ile pikseli przesuwa się w jednej klatce?', 'A character moves at 240 px/s. The game runs at 60 FPS. How many pixels does it move per frame?'), 4, T('240 ÷ 60 = 4 px.', '240 ÷ 60 = 4 px.'), { unit: 'px' }),
        CAT(2, T('Arcade czy symulacja?', 'Arcade or simulation?'), ['arcade', T('symulacja', 'simulation')], [[T('samochód skręca idealnie nawet przy 200 km/h', 'the car turns perfectly even at 200 km/h'), 0], [T('dopalacz z niczego po zebraniu gwiazdki', 'a boost out of nowhere after a star'), 0], [T('zużycie opon i temperatura hamulców', 'tyre wear and brake temperature'), 1], [T('realistyczny opór powietrza samolotu', 'realistic aircraft drag'), 1]], T('Arcade wybacza, symulacja odwzorowuje.', 'Arcade forgives, simulation reproduces.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Bardzo szybki pocisk może przelecieć przez cienką ścianę między klatkami.', 'A very fast bullet can pass through a thin wall between frames.'), true], [T('Najlepsza fizyka w grach to zawsze w 100% realistyczna fizyka.', 'The best game physics is always 100% realistic.'), false], [T('Box2D to silnik fizyki 2D.', 'Box2D is a 2D physics engine.'), true], [T('Zmienna wysokość skoku daje graczowi większą kontrolę.', 'Variable jump height gives the player more control.'), true]], T('Fizyka służy frajdzie, nie realizmowi za wszelką cenę.', 'Physics serves fun, not realism at all costs.')),
        NUM(3, T('Wysokość skoku liczymy ze wzoru h = v² ÷ (2g). Prędkość wybicia v = 600 px/s, grawitacja g = 1500 px/s². Jaka jest maksymalna wysokość skoku?', 'Jump height is h = v² ÷ (2g). Take-off speed v = 600 px/s, gravity g = 1500 px/s². What is the max height?'), 120, T('600² = 360 000; 2g = 3000; 360 000 ÷ 3000 = 120 px.', '600² = 360,000; 2g = 3000; 360,000 ÷ 3000 = 120 px.'), { unit: 'px' }),
        MS(3, T('Gracze mówią, że skok jest „pływający” i niekontrolowany. Co poprawić?', 'Players say the jump feels “floaty” and uncontrolled. What to fix?'), [T('zwiększyć grawitację przy opadaniu', 'increase gravity when falling'), T('dodać zmienną wysokość skoku', 'add variable jump height'), T('ograniczyć prędkość graniczną spadania', 'cap the terminal fall speed')], [T('zmniejszyć grawitację o połowę', 'halve the gravity'), T('usunąć sterowanie w powietrzu i dodać losowe podmuchy', 'remove air control and add random gusts')], T('Szybsze opadanie i kontrola = „konkretny” skok.', 'Faster falls and control = a snappy jump.')),
        PROJ(3, T('Zaprojektuj <b>parametry skoku</b> do swojej platformówki.', 'Design the <b>jump parameters</b> for your platformer.'), [[T('Prędkość wybicia, grawitacja (wznoszenie i opadanie), sterowanie w powietrzu', 'Take-off speed, gravity (rise and fall), air control'), 20, ''], [T('Jakie „oszustwa” dla dobrego game feelu dodasz?', 'Which game-feel “cheats” will you add?'), 15, ''], [T('Jakie metryki poziomu z tego wynikają (wysokość, długość)?', 'What level metrics follow (height, length)?'), 12, '']], [T('Wypróbowałem/am parametry w demie skoku.', 'I tried the parameters in the jump demo.'), T('Podałem/am konkretne liczby.', 'I gave concrete numbers.')]),
      ],
    }),
    LES('monetyzacja', T('Monetyzacja gier – modele biznesowe', 'Game monetisation – business models'), {
      theory: T(`
${KAPI('Tworzenie gier to sztuka, ale też biznes – zespół musi z czegoś żyć. Pytanie brzmi: <b>jak zarabiać uczciwie</b>, nie psując zabawy i nie manipulując graczami?')}
<h2>Modele biznesowe</h2>
${CARDS([
  ['💳', 'Gra płatna (premium)', 'Płacisz raz i masz całą grę. Prosty i przejrzysty model (np. większość gier na Steamie i konsolach).'],
  ['🆓', 'Free-to-play (F2P)', 'Gra za darmo, zarabia na zakupach w grze. Często tylko kilka procent graczy cokolwiek płaci.'],
  ['📅', 'Subskrypcja', 'Opłata miesięczna: za grę (MMO) albo za dostęp do biblioteki gier (np. abonamenty konsolowe).'],
  ['📺', 'Reklamy', 'Typowe w grach mobilnych; reklama nagradzana: obejrzyj film, dostań bonus.'],
  ['🎁', 'DLC i dodatki', 'Nowa zawartość do kupienia: przygody, postacie, tryby.'],
  ['🎟️', 'Karnet sezonowy', 'Płatny „sezon” z nagrodami za wykonywanie zadań w grze.'],
  ['👕', 'Kosmetyka', 'Stroje, skórki, emotki – bez wpływu na siłę postaci.'],
  ['🤝', 'Crowdfunding i wczesny dostęp', 'Gracze finansują grę przed premierą lub kupują wersję w budowie.'],
])}
<h2>Wskaźniki, którymi żyje F2P</h2>
${TABLE(['Wskaźnik', 'Co oznacza'], [
  ['DAU / MAU', 'liczba aktywnych graczy dziennie / miesięcznie'],
  ['retencja (D1, D7, D30)', 'ilu graczy wraca po 1, 7, 30 dniach'],
  ['konwersja', 'jaki procent graczy cokolwiek kupił'],
  ['ARPU', 'średni przychód na jednego gracza (wszystkich)'],
  ['ARPPU', 'średni przychód na płacącego gracza'],
  ['LTV', 'ile średnio gracz wyda przez cały czas grania'],
])}
<h2>Uczciwie czy manipulacyjnie?</h2>
${VS([T('Uczciwe', 'Fair'), ['jasna cena w prawdziwej walucie', 'kosmetyka bez przewagi', 'rzetelne DLC z dużą porcją treści', 'karnet z przejrzystymi nagrodami']], [T('Kontrowersyjne', 'Controversial'), ['płatne lootboksy z losową zawartością', 'pay-to-win', 'FOMO i liczniki „ostatnia szansa!”', 'mylące waluty, celowe „resztki” do dokupienia']])}
<p>Model biznesowy wpływa na projekt gry: w F2P projektuje się pętle, które zachęcają do powrotu, a w grze premium – kompletne doświadczenie. Dobrze, gdy <b>zarabianie wynika z wartości</b>, którą gracz dostaje, a nie z presji. W grach dla dzieci szczególnie ważne są ochrona przed niekontrolowanymi zakupami i oznaczenie PEGI „zakupy w grze”.</p>
${DEMO('drop')}
${KEY('Model biznesowy (premium, F2P, subskrypcja, reklamy, DLC) to decyzja <b>projektowa</b>, nie tylko finansowa. Najtrwalszą walutą jest <b>zaufanie gracza</b>.')}
${SRC(`${T3G}, rozdz. 2.6–2.7 „Gry jako usługi” i „Jak branża zarabia na użytkownikach? Między pasją a manipulacją”; ${GB2}, rozdz. 9 (gry biznesowe).`)}`,
      `${KAPI('Making games is art, but also business – the team has to live on something. The question is: <b>how to earn fairly</b> without spoiling the fun or manipulating players?')}
<h2>Business models</h2>
${CARDS([
  ['💳', 'Premium', 'Pay once, get the whole game. Simple and transparent (most games on Steam and consoles).'],
  ['🆓', 'Free-to-play (F2P)', 'Free, earning from in-game purchases. Often only a few percent of players ever pay.'],
  ['📅', 'Subscription', 'A monthly fee: for one game (MMO) or for a game library (e.g. console subscriptions).'],
  ['📺', 'Ads', 'Typical on mobile; rewarded ads: watch a video, get a bonus.'],
  ['🎁', 'DLC and expansions', 'New content to buy: adventures, characters, modes.'],
  ['🎟️', 'Season pass', 'A paid “season” with rewards for completing in-game tasks.'],
  ['👕', 'Cosmetics', 'Outfits, skins, emotes – no effect on power.'],
  ['🤝', 'Crowdfunding and Early Access', 'Players fund the game before launch or buy a work-in-progress version.'],
])}
<h2>F2P metrics</h2>
${TABLE(['Metric', 'Meaning'], [
  ['DAU / MAU', 'daily / monthly active players'],
  ['retention (D1, D7, D30)', 'how many players return after 1, 7, 30 days'],
  ['conversion', 'what percentage of players bought anything'],
  ['ARPU', 'average revenue per user (all players)'],
  ['ARPPU', 'average revenue per paying user'],
  ['LTV', 'how much a player spends over their whole playtime'],
])}
<h2>Fair or manipulative?</h2>
${VS(['Fair', ['a clear price in real money', 'cosmetics without advantage', 'solid DLC with lots of content', 'a pass with transparent rewards']], ['Controversial', ['paid loot boxes with random contents', 'pay-to-win', 'FOMO and “last chance!” timers', 'confusing currencies, deliberate “leftovers” to top up']])}
<p>The business model shapes the design: F2P designs loops that bring players back, premium games aim for a complete experience. It is best when <b>earnings follow the value</b> players get, not pressure. Games for children need protection from uncontrolled purchases and the PEGI “in-game purchases” label.</p>
${DEMO('drop')}
${KEY('A business model (premium, F2P, subscription, ads, DLC) is a <b>design</b> decision, not only a financial one. The most lasting currency is <b>player trust</b>.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 2.6–2.7; Gamebook. Praxis – Textbook 2, ch. 9.')}`),
      tasks: [
        QZ(1, T('Na czym zarabia gra <b>free-to-play</b>?', 'How does a <b>free-to-play</b> game earn money?'), [T('na zakupach w grze lub reklamach', 'in-game purchases or ads'), T('na sprzedaży pudełek', 'selling boxed copies'), T('nie zarabia wcale', 'it earns nothing'), T('tylko na abonamencie internetu', 'only internet subscriptions')], T('Gra darmowa, płatne dodatki.', 'Free game, paid extras.')),
        QZ(1, T('Co oznacza <b>konwersja</b> w grze F2P?', 'What is <b>conversion</b> in a F2P game?'), [T('procent graczy, którzy cokolwiek kupili', 'the percentage of players who bought anything'), T('zmiana gatunku gry', 'changing the genre'), T('przeniesienie gry na konsolę', 'porting to a console'), T('zamiana waluty w grze', 'swapping in-game currency')], T('Zwykle tylko mała część graczy płaci.', 'Usually only a small share of players pay.')),
        MATCH(1, T('Połącz model z opisem.', 'Match the model with its description.'), [['premium', T('płacisz raz za całą grę', 'pay once for the whole game')], [T('subskrypcja', 'subscription'), T('opłata co miesiąc', 'a monthly fee')], [T('reklama nagradzana', 'rewarded ad'), T('obejrzyj film, dostań bonus', 'watch a video, get a bonus')], [T('karnet sezonowy', 'season pass'), T('płatny sezon z nagrodami za zadania', 'a paid season with task rewards')]], T('Różne sposoby zarabiania.', 'Different ways to earn.')),
        CAT(2, T('Uczciwy czy kontrowersyjny mechanizm?', 'Fair or controversial mechanism?'), [T('uczciwy', 'fair'), T('kontrowersyjny', 'controversial')], [[T('skórka postaci za 10 zł, bez wpływu na siłę', 'a 10 PLN skin with no power effect'), 0], [T('duży dodatek fabularny', 'a big story expansion'), 0], [T('ceny podane w złotówkach', 'prices shown in real money'), 0], [T('płatna skrzynka z losową bronią', 'a paid box with a random weapon'), 1], [T('kupowana za pieniądze przewaga w PvP', 'PvP advantage bought with money'), 1], [T('licznik „tylko 5 minut do końca oferty!”', 'a “only 5 minutes left!” timer'), 1]], T('Granica: wartość vs presja i hazard.', 'The line: value vs pressure and gambling.')),
        NUM(2, T('Gra F2P ma 20 000 graczy, a konwersja wynosi 3%. Ilu graczy płaci?', 'A F2P game has 20,000 players and 3% conversion. How many pay?'), 600, T('20 000 × 0,03 = 600.', '20,000 × 0.03 = 600.')),
        NUM(2, T('Gra zarobiła w miesiącu 30 000 zł i miała 15 000 graczy. Ile wynosi ARPU (zł na gracza)?', 'A game earned 30,000 PLN in a month with 15,000 players. What is ARPU (PLN per player)?'), 2, T('30 000 ÷ 15 000 = 2 zł.', '30,000 ÷ 15,000 = 2 PLN.'), { unit: T('zł', 'PLN') }),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Model biznesowy wpływa na projekt rozgrywki.', 'The business model affects gameplay design.'), true], [T('Przedmioty kosmetyczne dają przewagę w walce.', 'Cosmetic items give a combat advantage.'), false], [T('Retencja D7 mówi, ilu graczy wróciło po tygodniu.', 'D7 retention shows how many returned after a week.'), true], [T('W grach dla dzieci zakupy w grze nie wymagają żadnej ochrony.', 'In children’s games in-game purchases need no safeguards.'), false]], T('Kosmetyka nie zmienia siły; dzieci wymagają ochrony.', 'Cosmetics do not change power; children need protection.')),
        NUM(3, T('Przedmiot ma 2% szansy wypadnięcia ze skrzynki. Jaka jest szansa (w %, zaokrąglij do całości), że gracz NIE dostanie go w 50 skrzynkach? Wskazówka: 0,98⁵⁰ ≈ 0,364.', 'An item has a 2% drop chance per box. What is the chance (in %, rounded) a player does NOT get it in 50 boxes? Hint: 0.98⁵⁰ ≈ 0.364.'), 36, T('0,98⁵⁰ ≈ 0,364 → ok. 36% graczy nic nie dostanie po 50 skrzynkach – dlatego losowość za pieniądze bywa krzywdząca.', '0.98⁵⁰ ≈ 0.364 → about 36% get nothing after 50 boxes – why paid randomness can be harmful.'), { unit: '%' }),
        ERR(3, T('Plan monetyzacji gry mobilnej dla 10-latków ma jeden poważny problem. Kliknij go.', 'A monetisation plan for a mobile game for 10-year-olds has one serious problem. Click it.'), [T('Gra kosztuje 9,99 zł, bez reklam', 'The game costs 9.99 PLN, no ads'), T('Dodatkowe światy jako DLC z jasną ceną', 'Extra worlds as DLC with a clear price'), T('Zakupy wymagają potwierdzenia hasłem rodzica', 'Purchases require a parent’s password'), T('Płatne skrzynki z losowymi postaciami i licznikiem „ostatnia szansa!”', 'Paid boxes with random characters and a “last chance!” timer'), T('Oznaczenie PEGI z informacją o zakupach w grze', 'A PEGI label noting in-game purchases')], 3, T('Losowe płatne skrzynki i FOMO wobec dzieci to mechanizmy hazardowe i manipulacyjne.', 'Paid random boxes and FOMO aimed at children are gambling-like and manipulative.'), { fix: T('Postacie do kupienia bezpośrednio, z jasną ceną i bez presji czasu.', 'Characters bought directly, with a clear price and no time pressure.') }),
        PROJ(3, T('Zaproponuj <b>uczciwy model biznesowy</b> dla swojej gry.', 'Propose a <b>fair business model</b> for your game.'), [[T('Wybrany model i dlaczego pasuje do gry', 'The model and why it fits the game'), 20, ''], [T('Za co gracz płaci i co dostaje?', 'What does the player pay for and get?'), 20, ''], [T('Jak chronisz graczy przed manipulacją?', 'How do you protect players from manipulation?'), 15, '']], [T('Mój model nie zawiera pay-to-win ani płatnej losowości.', 'My model has no pay-to-win or paid randomness.'), T('Ceny są podane jasno.', 'Prices are clear.')]),
      ],
    }),
    LES('prototyp', T('Tworzenie prototypów gier', 'Making game prototypes'), {
      theory: T(`
${QUOTE('Prototypowanie to tworzenie działającego modelu Twojego pomysłu.', 'Tracy Fullerton, „Game Design Workshop”')}
${KAPI('Autorzy Gamebooka mówią wprost: <b>tworzenie gier to tworzenie prototypów</b>. Im wcześniej sprawdzisz pomysł, tym taniej poprawisz błędy – na papierze kosztuje to minutę, w gotowej grze miesiące.')}
<h2>Biały czy upowłokowiony?</h2>
${VS([T('Biały prototyp', 'White prototype'), ['tylko Szkielet: zasady, mechanika, symbole i ikony', 'bez przypadkowych ładnych obrazków – rozpraszają', 'sprawdza: wyzwania, decyzje, frajdę z pokonywania i odkrywania']], [T('Prototyp upowłokowiony', 'Shelled prototype'), ['bliski finalnej wersji: grafika, dźwięk, nazwy', 'elementy jednej grupy muszą być spójne', 'sprawdza: wrażenia zmysłowe, klimat, immersję w świat i postać']])}
<h2>Papierowy czy cyfrowy?</h2>
<p><b>Papierowy</b> (fizyczny) prototyp sprawdzi się nawet dla gier wideo: mapę, rozmieszczenie elementów, ruch, poziom trudności, zagadki, ilość informacji. Wystarczą kartki, nożyczki, kostki, żetony, guziki. Mechanika wielu gier komputerowych (np. RPG) wywodzi się z gier planszowych i fabularnych!</p>
<p><b>Cyfrowy</b> prototyp jest potrzebny, by sprawdzić: technologię, specyficzną mechanikę (np. fizykę), <b>odczucie sterowania</b> (game feel) i warstwę audiowizualną. Zasada: <b>jeden prototyp – jedno pytanie</b>.</p>
${STEPS([
  ['❓', 'Pytanie', 'Czego chcesz się dowiedzieć? („Czy przesuwanie bloków na czas jest zabawne?”)'],
  ['✂️', 'Najprostszy model', 'Najtańszy sposób odpowiedzi: papier, szare pudełka, gotowe assety.'],
  ['🎮', 'Test', 'Zagraj sam, potem daj innym – obserwuj.'],
  ['📝', 'Wnioski', 'Co działa, co nie, co zmienić?'],
  ['🔁', 'Iteracja', 'Popraw i testuj znowu – albo porzuć pomysł bez żalu.'],
])}
${DEMO('grid')}
<h2>Dobre praktyki</h2>
<ul>
<li><b>Szybko i tanio</b> – prototyp ma być brzydki, ale ma odpowiadać na pytanie.</li>
<li><b>Nie zakochuj się</b> – prototyp służy do sprawdzania, nie do obrony pomysłu za wszelką cenę.</li>
<li><b>Nazywaj wersje</b> – np. P1, P2… i zapisuj, co zmieniłeś i dlaczego.</li>
<li><b>Uważaj na cudze elementy</b> – charakterystyczne pionki z popularnej gry sprawią, że testerzy zaczną porównywać obie gry.</li>
</ul>
${KEY('Prototyp to <b>pytanie zadane grze</b>. Biały sprawdza Szkielet, upowłokowiony – Powłokę; papierowy jest najtańszy, cyfrowy sprawdza technologię i game feel. Testuj, wyciągaj wnioski, iteruj.')}
${SRC(`${GB2}, rozdz. 3 „Tworzenie prototypów” (z cytatami z T. Fullerton, „Game Design Workshop”); ${T3G}, rozdz. 8.1 (prototyp papierowy, whiteboxing, vertical slice).`)}`,
      `${QUOTE('Prototyping is the creation of a working model of your idea.', 'Tracy Fullerton, “Game Design Workshop”')}
${KAPI('The Gamebook authors say it plainly: <b>making games is making prototypes</b>. The sooner you test an idea, the cheaper the fixes – a minute on paper, months in a finished game.')}
<h2>White or shelled?</h2>
${VS(['White prototype', ['only the Skeleton: rules, mechanics, symbols and icons', 'no random pretty pictures – they distract', 'tests: challenges, decisions, the fun of overcoming and discovering']], ['Shelled prototype', ['close to final: art, sound, names', 'elements of one group must be consistent', 'tests: sensory impressions, mood, immersion in world and character']])}
<h2>Paper or digital?</h2>
<p>A <b>paper</b> (physical) prototype works even for video games: the map, element placement, movement, difficulty, puzzles, amount of information. Paper, scissors, dice, tokens and buttons are enough. Many computer games’ mechanics (e.g. RPGs) come from board and tabletop games!</p>
<p>A <b>digital</b> prototype is needed to test: technology, a specific mechanic (e.g. physics), <b>control feel</b> (game feel) and the audiovisual layer. Rule: <b>one prototype – one question</b>.</p>
${STEPS([
  ['❓', 'Question', 'What do you want to learn? (“Is pushing blocks against the clock fun?”)'],
  ['✂️', 'Simplest model', 'The cheapest way to answer: paper, grey boxes, ready assets.'],
  ['🎮', 'Test', 'Play it yourself, then give it to others – observe.'],
  ['📝', 'Conclusions', 'What works, what does not, what to change?'],
  ['🔁', 'Iterate', 'Fix and test again – or drop the idea without regret.'],
])}
${DEMO('grid')}
<h2>Good practices</h2>
<ul>
<li><b>Fast and cheap</b> – a prototype can be ugly, but it must answer the question.</li>
<li><b>Do not fall in love</b> – a prototype tests, it does not defend an idea at all costs.</li>
<li><b>Name versions</b> – e.g. P1, P2… and note what changed and why.</li>
<li><b>Beware of others’ pieces</b> – iconic pawns from a popular game make testers compare the two games.</li>
</ul>
${KEY('A prototype is <b>a question asked of the game</b>. White tests the Skeleton, shelled the Shell; paper is cheapest, digital tests tech and game feel. Test, conclude, iterate.')}
${SRC('Gamebook. Praxis – Textbook 2, ch. 3 (quoting T. Fullerton, “Game Design Workshop”); Turniej Trojgamiczny 2025/26 compendium, ch. 8.1.')}`),
      tasks: [
        QZ(1, T('Czym jest <b>biały prototyp</b>?', 'What is a <b>white prototype</b>?'), [T('modelem gry bez elementów Powłoki – tylko zasady i symbole', 'a model without Shell elements – only rules and symbols'), T('grą na białym tle', 'a game on a white background'), T('wersją gold', 'the gold build'), T('zwiastunem gry', 'a game trailer')], T('Sprawdza Szkielet gry.', 'It tests the game’s Skeleton.')),
        QZ(1, T('Jaka jest zasada dla prototypów cyfrowych według Gamebooka?', 'What is the rule for digital prototypes per Gamebook?'), [T('jeden prototyp – najlepiej jedno pytanie', 'one prototype – ideally one question'), T('wszystko testujemy naraz', 'test everything at once'), T('prototyp musi być piękny', 'a prototype must be beautiful'), T('prototypy są zbędne', 'prototypes are unnecessary')], T('Testuj jak najmniej elementów jednocześnie.', 'Test as few elements at once as possible.')),
        ORD(1, T('Ułóż kroki pracy z prototypem.', 'Order the prototyping steps.'), [T('zadaj pytanie', 'ask a question'), T('zbuduj najprostszy model', 'build the simplest model'), T('przetestuj', 'test it'), T('wyciągnij wnioski', 'draw conclusions'), T('popraw i testuj ponownie', 'fix and test again')], T('Cykl iteracji.', 'The iteration cycle.')),
        CAT(2, T('Biały czy upowłokowiony prototyp lepiej sprawdzi…?', 'Which prototype better tests…?'), [T('biały', 'white'), T('upowłokowiony', 'shelled')], [[T('czy decyzje w walce są ciekawe', 'whether combat decisions are interesting'), 0], [T('czy zagadka ma jedno rozwiązanie', 'whether a puzzle has one solution'), 0], [T('czy poziom trudności rośnie dobrze', 'whether difficulty ramps well'), 0], [T('czy muzyka buduje grozę', 'whether music builds dread'), 1], [T('czy gracz wczuwa się w postać', 'whether players connect with the character'), 1]], T('Szkielet vs Powłoka.', 'Skeleton vs Shell.')),
        CAT(2, T('Co sprawdzisz na prototypie papierowym, a co wymaga cyfrowego?', 'What can a paper prototype test, and what needs a digital one?'), [T('papierowy', 'paper'), T('cyfrowy', 'digital')], [[T('układ mapy i rozmieszczenie skarbów', 'map layout and treasure placement'), 0], [T('trudność zagadek', 'puzzle difficulty'), 0], [T('ilość informacji dla gracza', 'amount of info for the player'), 0], [T('odczucie sterowania przy skoku', 'jump control feel'), 1], [T('fizyka odbijających się przedmiotów', 'physics of bouncing objects'), 1]], T('Game feel i fizyka wymagają komputera.', 'Game feel and physics need a computer.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Prototyp papierowy może pomóc nawet przy grze wideo.', 'A paper prototype can help even with a video game.'), true], [T('W białym prototypie warto użyć przypadkowych ładnych obrazków z internetu.', 'A white prototype should use random pretty internet pictures.'), false], [T('Prototyp można porzucić, jeśli pomysł nie działa.', 'A prototype can be dropped if the idea does not work.'), true], [T('Prototyp musi być od razu kompletną grą.', 'A prototype must be a complete game right away.'), false]], T('Prototyp ma być szybki i skupiony.', 'A prototype should be fast and focused.')),
        MS(2, T('Co przyda się do papierowego prototypu?', 'What is useful for a paper prototype?'), [T('kartki i nożyczki', 'paper and scissors'), T('kostki i żetony', 'dice and tokens'), T('guziki jako waluta', 'buttons as currency')], [T('gotowy silnik graficzny', 'a finished graphics engine'), T('drogie figurki z popularnej gry', 'expensive figures from a popular game')], T('Proste, tanie materiały.', 'Simple, cheap materials.')),
        ERR(3, T('Plan prototypu ma jeden błąd. Kliknij go.', 'A prototype plan has one mistake. Click it.'), [T('Pytanie: czy gracze lubią układać trasy dla pociągów pod presją czasu?', 'Question: do players like laying train routes under time pressure?'), T('Model: kafelki z papieru, klepsydra jako timer', 'Model: paper tiles, an hourglass as a timer'), T('Testerzy: 3 osoby spoza zespołu', 'Testers: 3 people from outside the team'), T('W tym samym prototypie testujemy też muzykę, fabułę, sklep i grafikę 3D', 'In the same prototype we also test music, story, shop and 3D art'), T('Wnioski zapisujemy jako wersję P2', 'Conclusions are saved as version P2')], 3, T('Za dużo pytań naraz – nie dowiemy się, co zadziałało.', 'Too many questions at once – we will not know what worked.'), { fix: T('Ten prototyp sprawdza tylko układanie tras na czas; resztę w kolejnych.', 'This prototype tests only timed route-laying; the rest later.') }),
        QZ(3, T('Testerzy porównują Twoją grę z „Wsiąść do Pociągu”, choć mechanika jest zupełnie inna. Co mogło być przyczyną według Gamebooka?', 'Testers compare your game with “Ticket to Ride” though the mechanics differ. What could be the cause per Gamebook?'), [T('użycie charakterystycznych wagoników z tej gry w prototypie', 'using that game’s iconic train pieces in the prototype'), T('zbyt mała liczba testerów', 'too few testers'), T('brak muzyki', 'no music'), T('za krótka instrukcja', 'too short a rulebook')], T('Charakterystyczne elementy kierują skojarzenia w stronę oryginału.', 'Iconic pieces steer associations to the original.')),
        PROJ(3, T('Przygotuj <b>plan papierowego prototypu</b> dla swojej gry.', 'Prepare a <b>paper prototype plan</b> for your game.'), [[T('Jedno pytanie, na które odpowie prototyp', 'One question the prototype answers'), 10, ''], [T('Z czego go zbudujesz i jak będzie działał?', 'What will you build it from and how does it work?'), 25, ''], [T('Jak przeprowadzisz test i co uznasz za sukces?', 'How will you test it and what counts as success?'), 15, '']], [T('Prototyp odpowiada na jedno pytanie.', 'The prototype answers one question.'), T('Nie używam przypadkowej, rozpraszającej grafiki.', 'I use no random distracting art.'), T('Wiem, kiedy uznam pomysł za nieudany.', 'I know when I will call the idea a failure.')]),
      ],
    }),
  ],
});

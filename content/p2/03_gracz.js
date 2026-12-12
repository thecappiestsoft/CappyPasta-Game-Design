// P2 · 3: System nagród i motywacji; projektowanie UI i UX; czytelność informacji – feedback dla gracza
CH({
  id: 'gracz', icon: { neutral: '🎁', archeolog: '💎', astronauta: '🌠', cukiernik: '🍬' },
  name: { neutral: T('Nagrody, interfejs i feedback', 'Rewards, interface and feedback'), archeolog: T('Skarby i inskrypcje', 'Treasures and inscriptions'), astronauta: T('Medale i panele sterowania', 'Medals and control panels'), cukiernik: T('Wisienka na torcie', 'The cherry on top') },
  topic: T('Nagrody i motywacja: cechy dobrego celu, rodzaje nagród (zasoby, dostęp, możliwości, chwała), harmonogramy nagradzania, motywacja wewnętrzna, etyka; UI/UX w praktyce: architektura informacji, przepływ ekranów, makiety, heurystyki użyteczności, sterowanie, dostępność, testy UX; feedback: warstwy informacji, kanały (obraz, dźwięk, wibracje), juice, sygnał i szum', 'Rewards and motivation: good goal features, reward types (sustenance, access, facility, glory), reward schedules, intrinsic motivation, ethics; UI/UX in practice: information architecture, screen flow, wireframes, usability heuristics, controls, accessibility, UX tests; feedback: information layers, channels (visual, audio, haptic), juice, signal and noise'),
  ek: ['2.2', '3.3'],
  lessons: [
    LES('nagrody', T('System nagród i motywacji gracza', 'Player reward and motivation systems'), {
      theory: T(`
${KAPI('Dlaczego chcemy „jeszcze jedną rundę”? Bo gra mądrze <b>stawia cele i nagradza</b>. Projektant musi rozumieć motywację – i używać jej uczciwie.')}
<h2>Sześć cech dobrego celu</h2>
${CARDS([
  ['👀', 'Oczywisty', 'Gracz wie, czego gra od niego chce.'],
  ['🧗', 'Osiągalny', 'Da się go zrealizować – nie żądaj rzeczy niemożliwych.'],
  ['⭐', 'Istotny', 'Wysiłek się opłaca, wynik jest ważny dla gracza.'],
  ['😊', 'Satysfakcjonujący', 'Osiągnięcie daje poczucie spełnienia.'],
  ['📏', 'Mierzalny', 'Gracz zawsze wie, jak blisko jest celu.'],
  ['✅', 'Bezsporny', 'Nie ma wątpliwości, czy cel został osiągnięty.'],
])}
<h2>Rodzaje nagród</h2>
${TABLE(['Rodzaj', 'Co daje', 'Przykład'], [
  ['zasoby (przetrwanie)', 'pozwala grać dalej', 'apteczka, amunicja, życie'],
  ['dostęp', 'otwiera nowe miejsca i treści', 'klucz, nowy świat, odblokowany poziom'],
  ['możliwości', 'daje nowe umiejętności', 'podwójny skok, nowa broń, czar'],
  ['chwała', 'uznanie i ekspresja', 'osiągnięcia, rankingi, stroje, tytuły'],
  ['wiedza i historia', 'zaspokaja ciekawość', 'sekret fabularny, notatka, cutscenka'],
])}
<h2>Kiedy nagradzać?</h2>
<p>Psychologia opisuje <b>harmonogramy nagradzania</b>: stałe (co 10 zebranych monet – życie), zmienne (losowy łup z potwora), czasowe (codzienna nagroda). Nagrody losowe są bardzo wciągające – dlatego trzeba z nimi uważać: łatwo przekroczyć granicę manipulacji (lootboksy za pieniądze).</p>
${DEMO('drop')}
<h2>Motywacja na dłużej</h2>
<ul>
<li><b>Frajda z nauki</b> – Raph Koster: zabawa to uczenie się wzorców; gdy gracz wszystko rozgryzie, nadchodzi nuda (jak w kółku i krzyżyku).</li>
<li><b>Autonomia, kompetencja, więź</b> – dawaj wybór, pokazuj postęp umiejętności, łącz graczy.</li>
<li><b>Cele na różnych skalach</b> – krótkie (zbierz 3 klucze), średnie (pokonaj bossa), długie (ukończ grę na 100%).</li>
<li><b>Różni gracze, różne nagrody</b> – zdobywcy lubią osiągnięcia, odkrywcy sekrety, społecznicy wspólne cele (typologia Bartle’a).</li>
</ul>
${WARN('Nagroda nie może być ważniejsza od zabawy. Jeśli gracz robi coś <b>tylko</b> dla nagrody i nienawidzi samej czynności, projekt ma problem.')}
${KEY('Dobry cel jest <b>oczywisty, osiągalny, istotny, satysfakcjonujący, mierzalny i bezsporny</b>. Nagrody dawaj różne (zasoby, dostęp, możliwości, chwała) i uczciwe – wspierające motywację wewnętrzną.')}
${SRC(`${GB1}, rozdz. 4 „Bardzo poważna lekcja o frajdzie” (za R. Kosterem), 5 „Typologie graczy”, 6 „Motywacje i potrzeby graczy” i 12 „Cel gry”; ${T3G}, rozdz. 2.7 (etyka nagród).`)}`,
      `${KAPI('Why do we want “one more round”? Because the game wisely <b>sets goals and rewards</b>. Designers must understand motivation – and use it fairly.')}
<h2>Six features of a good goal</h2>
${CARDS([
  ['👀', 'Obvious', 'The player knows what the game wants.'],
  ['🧗', 'Achievable', 'It can be done – do not demand the impossible.'],
  ['⭐', 'Meaningful', 'The effort pays off, the result matters to the player.'],
  ['😊', 'Satisfying', 'Achieving it feels fulfilling.'],
  ['📏', 'Measurable', 'The player always knows how close they are.'],
  ['✅', 'Indisputable', 'No doubt whether the goal was reached.'],
])}
<h2>Kinds of rewards</h2>
${TABLE(['Kind', 'What it gives', 'Example'], [
  ['sustenance', 'lets you keep playing', 'a medkit, ammo, a life'],
  ['access', 'opens new places and content', 'a key, a new world, an unlocked level'],
  ['facility', 'gives new abilities', 'a double jump, a new weapon, a spell'],
  ['glory', 'recognition and expression', 'achievements, leaderboards, outfits, titles'],
  ['knowledge and story', 'feeds curiosity', 'a story secret, a note, a cutscene'],
])}
<h2>When to reward?</h2>
<p>Psychology describes <b>reward schedules</b>: fixed (every 10 coins – a life), variable (random loot from a monster), timed (a daily reward). Random rewards are very compelling – so be careful: it is easy to cross into manipulation (paid loot boxes).</p>
${DEMO('drop')}
<h2>Long-term motivation</h2>
<ul>
<li><b>The fun of learning</b> – Raph Koster: fun is learning patterns; once the player figures everything out, boredom arrives (like tic-tac-toe).</li>
<li><b>Autonomy, competence, relatedness</b> – give choice, show skill progress, connect players.</li>
<li><b>Goals at different scales</b> – short (collect 3 keys), medium (beat the boss), long (100% the game).</li>
<li><b>Different players, different rewards</b> – achievers like achievements, explorers secrets, socialisers shared goals (Bartle’s typology).</li>
</ul>
${WARN('A reward must not matter more than the fun. If players do something <b>only</b> for the reward and hate the activity itself, the design has a problem.')}
${KEY('A good goal is <b>obvious, achievable, meaningful, satisfying, measurable and indisputable</b>. Give varied (sustenance, access, facility, glory) and fair rewards that support intrinsic motivation.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 4 (after R. Koster), 5, 6 and 12; Turniej Trojgamiczny 2025/26 compendium, ch. 2.7.')}`),
      tasks: [
        MS(1, T('Które cechy dobrego celu wymienia Gamebook?', 'Which good-goal features does Gamebook list?'), [T('oczywisty', 'obvious'), T('osiągalny', 'achievable'), T('mierzalny', 'measurable'), T('bezsporny', 'indisputable')], [T('tajemniczy i niejasny', 'mysterious and unclear')], T('Plus: istotny i satysfakcjonujący.', 'Plus: meaningful and satisfying.')),
        CAT(1, T('Jaki to rodzaj nagrody?', 'Which kind of reward?'), [T('zasoby', 'sustenance'), T('dostęp', 'access'), T('możliwości', 'facility'), T('chwała', 'glory')], [[T('apteczka', 'a medkit'), 0], [T('klucz do zamku', 'a castle key'), 1], [T('podwójny skok', 'a double jump'), 2], [T('złoty tytuł przy nicku', 'a golden title next to your name'), 3], [T('amunicja', 'ammo'), 0], [T('nowa kraina na mapie', 'a new land on the map'), 1]], T('Nagrody pełnią różne funkcje.', 'Rewards serve different functions.')),
        QZ(1, T('Według Rapha Kostera frajda to…', 'According to Raph Koster, fun is…'), [T('uczenie się wzorców; nuda pojawia się, gdy wszystko rozgryziemy', 'learning patterns; boredom comes once we figure it all out'), T('zbieranie jak największej liczby punktów', 'collecting as many points as possible'), T('wyłącznie rywalizacja', 'only competition'), T('ładna grafika', 'nice graphics')], T('Dlatego kółko i krzyżyk szybko nudzi.', 'That is why tic-tac-toe soon bores.')),
        MATCH(2, T('Połącz harmonogram nagradzania z przykładem.', 'Match the reward schedule with an example.'), [[T('stały', 'fixed'), T('co 100 monet – dodatkowe życie', 'every 100 coins – an extra life')], [T('zmienny (losowy)', 'variable (random)'), T('rzadki miecz może wypaść z dowolnego potwora', 'a rare sword may drop from any monster')], [T('czasowy', 'timed'), T('nagroda za codzienne logowanie', 'a daily login reward')]], T('Losowe są najbardziej wciągające – i najbardziej ryzykowne.', 'Random ones are most compelling – and riskiest.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Cel powinien być mierzalny – gracz wie, jak blisko jest.', 'A goal should be measurable – players know how close they are.'), true], [T('Najlepiej, by cel był niemożliwy do osiągnięcia – to motywuje.', 'An impossible goal is best – it motivates.'), false], [T('Odkrywcy (wg Bartle’a) cenią sekrety i nowe miejsca.', 'Explorers (Bartle) value secrets and new places.'), true], [T('Nagroda powinna zawsze być ważniejsza od samej zabawy.', 'A reward should always matter more than the fun itself.'), false]], T('Cele osiągalne, a nagrody wspierają zabawę.', 'Achievable goals; rewards support the fun.')),
        ORD(2, T('Ułóż cele w grze przygodowej od najkrótszego do najdłuższego.', 'Order adventure game goals from shortest to longest.'), [T('otwórz skrzynię w tym pokoju', 'open the chest in this room'), T('zbierz 3 klucze w lochu', 'collect 3 keys in the dungeon'), T('pokonaj bossa krainy', 'beat the land’s boss'), T('ukończ grę na 100%', 'complete the game 100%')], T('Cele na różnych skalach podtrzymują motywację.', 'Goals at different scales sustain motivation.')),
        NUM(2, T('Przedmiot wypada z potwora z szansą 10%. Ile potworów średnio trzeba pokonać, żeby go zdobyć?', 'An item drops with a 10% chance. How many monsters on average must you defeat to get it?'), 10, T('Średnia liczba prób = 1 ÷ 0,1 = 10.', 'Average tries = 1 ÷ 0.1 = 10.')),
        ERR(3, T('Opis celu misji łamie jedną z cech dobrego celu. Kliknij błędną linię.', 'A mission goal description breaks one good-goal feature. Click the wrong line.'), [T('Misja: „Uratuj pszczoły z płonącej pasieki”', 'Mission: “Save the bees from the burning apiary”'), T('Licznik na ekranie: uratowane ule 0/5', 'On-screen counter: hives saved 0/5'), T('Limit czasu: 3 minuty, pasek czasu widoczny', 'Time limit: 3 minutes, a visible timer bar'), T('Warunek wygranej: „uratuj wystarczająco dużo uli” – gra nie mówi ile', 'Win condition: “save enough hives” – the game does not say how many'), T('Nagroda: miód i nowy ul do własnej pasieki', 'Reward: honey and a new hive for your apiary')], 3, T('Cel niemierzalny i sporny: gracz nie wie, ile to „wystarczająco”.', 'The goal is unmeasurable and disputable: how many is “enough”?'), { fix: T('„Warunek wygranej: uratuj co najmniej 4 z 5 uli”.', '“Win condition: save at least 4 of 5 hives”.') }),
        QZ(3, T('Gracze zbierają kwiaty tylko dla osiągnięcia i nie lubią tej czynności. Co zmienić?', 'Players collect flowers only for an achievement and dislike the activity. What to change?'), [T('uczynić zbieranie ciekawszym albo powiązać kwiaty z czymś, co zmienia grę (np. mikstury)', 'make collecting more interesting or tie flowers to something that changes play (e.g. potions)'), T('dodać więcej kwiatów do zebrania', 'add more flowers to collect'), T('podwoić nagrodę punktową', 'double the score reward'), T('ukryć licznik', 'hide the counter')], T('Nagroda powinna wynikać z sensownej, przyjemnej czynności.', 'The reward should come from a meaningful, enjoyable activity.')),
        PROJ(3, T('Zaprojektuj <b>system nagród</b> dla swojej gry.', 'Design a <b>reward system</b> for your game.'), [[T('Cele krótkie, średnie i długie', 'Short, medium and long goals'), 20, ''], [T('Nagrody czterech rodzajów (zasoby, dostęp, możliwości, chwała)', 'Rewards of four kinds (sustenance, access, facility, glory)'), 25, ''], [T('Jak dbasz o różne typy graczy i o uczciwość?', 'How do you serve different player types and fairness?'), 15, '']], [T('Każdy cel ma sześć cech dobrego celu.', 'Every goal has the six good-goal features.'), T('Nie ma płatnych nagród losowych.', 'There are no paid random rewards.')]),
      ],
    }),
    LES('uiux2', T('Projektowanie interfejsu (UI) oraz doświadczeń użytkownika (UX)', 'Designing the user interface (UI) and user experience (UX)'), {
      theory: T(`
${KAPI('Na poziomie 1 poznałeś zasady dobrego UI. Teraz zaprojektujesz interfejs <b>od zera</b>: od listy informacji, przez przepływ ekranów i makietę, po test z graczem.')}
<h2>Proces projektowania UI/UX</h2>
${STEPS([
  ['📋', 'Lista informacji', 'Co gracz musi wiedzieć? Kiedy? Jak często? Uporządkuj: krytyczne (zdrowie), ważne (cel), pomocnicze (statystyki).'],
  ['🗂️', 'Architektura informacji', 'Gdzie co jest: HUD, menu pauzy, ekwipunek, mapa. Jak najmniej „zakopanych” funkcji.'],
  ['🔗', 'Przepływ ekranów (flow)', 'Schemat przejść: ekran tytułowy → menu → gra → pauza → opcje. Ile kliknięć do najczęstszych akcji?'],
  ['✏️', 'Makieta (wireframe)', 'Szare prostokąty z opisami – bez grafiki. Narzędzia: papier, Figma, Miro.'],
  ['🎨', 'Projekt graficzny', 'Styl zgodny z grą, czytelne ikony, hierarchia wizualna.'],
  ['🧪', 'Test UX', 'Daj zadanie („zmień broń”, „znajdź mapę”) i mierz czas oraz błędy.'],
])}
<h2>Heurystyki użyteczności</h2>
${CARDS([
  ['👁️', 'Widoczny stan', 'Gracz zawsze wie, co się dzieje (ładowanie, zapis, cooldown).'],
  ['🌍', 'Język gracza', 'Ikony i słowa zrozumiałe dla odbiorcy, nie tylko dla twórców.'],
  ['↩️', 'Kontrola i cofanie', 'Łatwo wyjść, anulować, wrócić – bez kar za pomyłkę w menu.'],
  ['📐', 'Spójność', 'Te same przyciski robią to samo na wszystkich ekranach.'],
  ['🛡️', 'Zapobieganie błędom', 'Potwierdzenie przy nieodwracalnych akcjach („Na pewno sprzedać legendarny miecz?”).'],
  ['🧹', 'Minimalizm', 'Każdy dodatkowy element konkuruje o uwagę z tym, co ważne.'],
])}
<h2>Sterowanie to też UX</h2>
<ul>
<li><b>Mapowanie przycisków</b> – najczęstsze akcje pod najwygodniejszymi przyciskami; zgodność z konwencjami gatunku.</li>
<li><b>Zmiana sterowania</b> – pozwól graczowi przypisać przyciski po swojemu.</li>
<li><b>Bufor wejścia</b> – gra „pamięta” naciśnięcie sprzed ułamka sekundy.</li>
<li><b>Dostępność</b> – zgodnie z wytycznymi Game Accessibility Guidelines: duże napisy, kontrast, napisy do dialogów, tryby dla daltonistów, przytrzymanie zamiast szybkiego klikania.</li>
</ul>
${DEMO('hud')}
${KEY('UI/UX projektuje się procesem: <b>informacje → architektura → przepływ → makieta → grafika → test</b>. Heurystyki użyteczności i dostępność to nie dodatki, tylko podstawa.')}
${SRC(`${GB2}, rozdz. 4 (testy UX i UI) i 5 (sekcja Interface w GDD); ${GB1}, rozdz. 7 (dostępny design, Game Accessibility Guidelines).`)}`,
      `${KAPI('In level 1 you learnt the rules of good UI. Now you will design an interface <b>from scratch</b>: from the list of information, through screen flow and a wireframe, to a player test.')}
<h2>The UI/UX process</h2>
${STEPS([
  ['📋', 'Information list', 'What must the player know? When? How often? Sort: critical (health), important (objective), supporting (stats).'],
  ['🗂️', 'Information architecture', 'Where things live: HUD, pause menu, inventory, map. As few “buried” features as possible.'],
  ['🔗', 'Screen flow', 'A transition diagram: title → menu → game → pause → options. How many clicks to the most common actions?'],
  ['✏️', 'Wireframe', 'Grey rectangles with labels – no art. Tools: paper, Figma, Miro.'],
  ['🎨', 'Visual design', 'A style matching the game, readable icons, visual hierarchy.'],
  ['🧪', 'UX test', 'Give a task (“switch weapon”, “find the map”) and measure time and errors.'],
])}
<h2>Usability heuristics</h2>
${CARDS([
  ['👁️', 'Visible status', 'The player always knows what is happening (loading, saving, cooldowns).'],
  ['🌍', 'The player’s language', 'Icons and words the audience understands, not just the makers.'],
  ['↩️', 'Control and undo', 'Easy to exit, cancel, go back – no penalty for menu mistakes.'],
  ['📐', 'Consistency', 'The same buttons do the same on every screen.'],
  ['🛡️', 'Error prevention', 'Confirm irreversible actions (“Really sell the legendary sword?”).'],
  ['🧹', 'Minimalism', 'Every extra element competes for attention with what matters.'],
])}
<h2>Controls are UX too</h2>
<ul>
<li><b>Button mapping</b> – the most common actions on the most comfortable buttons; follow genre conventions.</li>
<li><b>Remapping</b> – let players assign buttons their own way.</li>
<li><b>Input buffering</b> – the game “remembers” a press from a split second earlier.</li>
<li><b>Accessibility</b> – following the Game Accessibility Guidelines: large text, contrast, subtitles, colour-blind modes, hold instead of rapid tapping.</li>
</ul>
${DEMO('hud')}
${KEY('UI/UX is designed by a process: <b>information → architecture → flow → wireframe → visuals → test</b>. Usability heuristics and accessibility are not extras – they are the basis.')}
${SRC('Gamebook. Praxis – Textbook 2, ch. 4 and 5; Gamebook. Theoria – Textbook 1, ch. 7 (accessible design, Game Accessibility Guidelines).')}`),
      tasks: [
        ORD(1, T('Ułóż etapy projektowania UI/UX.', 'Order the UI/UX design stages.'), [T('lista informacji', 'information list'), T('architektura informacji', 'information architecture'), T('przepływ ekranów', 'screen flow'), T('makieta (wireframe)', 'wireframe'), T('projekt graficzny', 'visual design'), T('test UX', 'UX test')], T('Od treści do formy i testu.', 'From content to form and testing.')),
        CAT(1, T('Jak ważna jest ta informacja w grze akcji?', 'How important is this info in an action game?'), [T('krytyczna (zawsze widoczna)', 'critical (always visible)'), T('pomocnicza (na żądanie)', 'supporting (on demand)')], [[T('zdrowie postaci', 'character health'), 0], [T('amunicja w magazynku', 'ammo in the magazine'), 0], [T('liczba zabitych wrogów w całej grze', 'total enemies killed all game'), 1], [T('czas gry od początku kampanii', 'playtime since the campaign start'), 1], [T('szczegółowe statystyki broni', 'detailed weapon stats'), 1]], T('Hierarchia informacji decyduje o układzie HUD.', 'Information hierarchy decides the HUD layout.')),
        QZ(1, T('Która heurystyka każe pytać „Na pewno sprzedać legendarny miecz?”', 'Which heuristic asks “Really sell the legendary sword?”'), [T('zapobieganie błędom', 'error prevention'), T('minimalizm', 'minimalism'), T('język gracza', 'the player’s language'), T('spójność', 'consistency')], T('Potwierdzenie przy nieodwracalnych akcjach.', 'Confirm irreversible actions.')),
        MATCH(2, T('Połącz problem w interfejsie z heurystyką, którą łamie.', 'Match the UI problem with the heuristic it breaks.'), [[T('gra „zawiesza się” bez znaku ładowania', 'the game “freezes” with no loading indicator'), T('widoczny stan', 'visible status')], [T('przycisk A raz potwierdza, raz anuluje', 'button A confirms once, cancels another time'), T('spójność', 'consistency')], [T('ikony zrozumiałe tylko dla programistów', 'icons only programmers understand'), T('język gracza', 'the player’s language')], [T('z menu opcji nie da się wrócić bez restartu', 'you cannot leave options without restarting'), T('kontrola i cofanie', 'control and undo')]], T('Heurystyki pomagają szybko znaleźć problemy.', 'Heuristics help spot problems fast.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Wireframe powinien mieć finalną grafikę.', 'A wireframe should have final art.'), false], [T('Bufor wejścia „pamięta” naciśnięcie sprzed ułamka sekundy.', 'Input buffering remembers a press from a split second before.'), true], [T('Możliwość zmiany przypisania przycisków to element dostępności.', 'Button remapping is an accessibility feature.'), true], [T('Najczęstszą akcję warto ukryć w trzecim podmenu.', 'The most common action is best hidden in a third submenu.'), false]], T('Najczęstsze akcje – najbliżej.', 'Most common actions – closest at hand.')),
        NUM(2, T('W teście UX 8 z 10 graczy znalazło mapę w ciągu 10 sekund. Jaki to procent?', 'In a UX test 8 of 10 players found the map within 10 seconds. What percentage is that?'), 80, T('8 ÷ 10 = 80%.', '8 ÷ 10 = 80%.'), { unit: '%' }),
        MS(2, T('Które rozwiązania pomagają graczom z trudnościami ruchowymi?', 'Which solutions help players with motor difficulties?'), [T('przytrzymanie zamiast szybkiego wielokrotnego klikania', 'hold instead of rapid repeated tapping'), T('zmiana przypisania przycisków', 'button remapping'), T('regulowana prędkość gry lub QTE bez limitu czasu', 'adjustable game speed or untimed QTEs')], [T('obowiązkowe szybkie sekwencje bez możliwości pominięcia', 'mandatory fast sequences that cannot be skipped')], T('Dostępność to wybór i elastyczność.', 'Accessibility means choice and flexibility.')),
        ERR(3, T('Przepływ ekranów ma jeden problem. Kliknij go.', 'A screen flow has one problem. Click it.'), [T('Ekran tytułowy → „Graj” → wybór zapisu → gra', 'Title → “Play” → choose save → game'), T('Gra → Esc → menu pauzy (wznów, opcje, wyjdź)', 'Game → Esc → pause menu (resume, options, quit)'), T('Menu pauzy → Opcje → Dźwięk / Grafika / Sterowanie', 'Pause → Options → Sound / Graphics / Controls'), T('Zmiana broni: Esc → Ekwipunek → Postać → Wyposażenie → Broń → Zatwierdź', 'Switch weapon: Esc → Inventory → Character → Equipment → Weapon → Confirm'), T('Mapa: klawisz M otwiera i zamyka mapę', 'Map: M opens and closes the map')], 3, T('Częsta akcja w walce wymaga sześciu kroków – za daleko.', 'A frequent combat action takes six steps – too deep.'), { fix: T('Szybkie koło broni pod jednym przyciskiem (np. Q) lub klawisze 1–4.', 'A quick weapon wheel on one button (e.g. Q) or keys 1–4.') }),
        QZ(3, T('Jak najlepiej sprawdzić, czy nowy ekran ekwipunku jest wygodny?', 'How best to check whether a new inventory screen is comfortable?'), [T('dać graczom zadania (np. „załóż lepszy hełm”) i mierzyć czas oraz błędy', 'give players tasks (e.g. “equip a better helmet”) and measure time and errors'), T('zapytać programistę, czy mu się podoba', 'ask the programmer if they like it'), T('policzyć liczbę kolorów', 'count the colours'), T('sprawdzić rozdzielczość tekstur', 'check texture resolution')], T('Test UX opiera się na zadaniach i obserwacji.', 'UX tests use tasks and observation.')),
        PROJ(3, T('Zaprojektuj <b>interfejs</b> swojej gry: listę informacji, przepływ ekranów i opis makiety HUD.', 'Design your game’s <b>interface</b>: info list, screen flow and a HUD wireframe description.'), [[T('Lista informacji z podziałem: krytyczne / ważne / pomocnicze', 'Info list: critical / important / supporting'), 20, ''], [T('Przepływ ekranów (od ekranu tytułowego do gry i pauzy)', 'Screen flow (from the title to the game and pause)'), 20, ''], [T('Makieta HUD: co, gdzie i dlaczego; jak przetestujesz UX?', 'HUD wireframe: what, where and why; how will you test UX?'), 25, '']], [T('Najczęstsze akcje są dostępne w 1–2 krokach.', 'Most common actions take 1–2 steps.'), T('Pomyślałem/am o dostępności.', 'I considered accessibility.'), T('Test ma konkretne zadania dla gracza.', 'The test has concrete tasks for the player.')]),
      ],
    }),
    LES('feedback', T('Czytelność informacji w grach – feedback dla gracza', 'Information readability – feedback for the player'), {
      theory: T(`
${KAPI('Kliknij pomarańczę w demo z włączonymi i wyłączonymi efektami. Ta sama mechanika – a zupełnie inne odczucia! Feedback to sposób, w jaki <b>gra odpowiada graczowi</b>.')}
${DEMO('juice')}
<h2>Po co feedback?</h2>
<p>Zgodnie z anatomią wyboru gracz po każdej akcji musi wiedzieć: <b>czy zadziałało?</b>, <b>co się zmieniło?</b>, <b>co dalej?</b> Bez informacji zwrotnej nie zaktualizuje swojego obrazu gry, a pętla decyzji się rwie.</p>
<h2>Kanały feedbacku</h2>
${CARDS([
  ['👁️', 'Obraz', 'Błysk trafienia, wyskakujące liczby obrażeń, zmiana koloru, cząsteczki, animacja reakcji.'],
  ['🔊', 'Dźwięk', 'Charakterystyczny dźwięk trafienia, krytyka, zebrania, porażki.'],
  ['📳', 'Dotyk (haptyka)', 'Wibracja pada przy wybuchu, opór spustu, delikatne „puknięcie” przy wyborze w menu.'],
  ['🎥', 'Kamera', 'Drżenie ekranu, przybliżenie, zwolnienie czasu (slow motion).'],
  ['⏸️', 'Czas', 'Hit-stop – zamrożenie gry na ułamek sekundy przy mocnym ciosie.'],
  ['📊', 'Interfejs', 'Paski, liczniki, ikony stanu, komunikaty.'],
])}
<h2>Warstwy informacji</h2>
${TABLE(['Warstwa', 'Opis', 'Przykład'], [
  ['pierwszoplanowa', 'musi dotrzeć natychmiast', 'otrzymane obrażenia, zagrożenie życia'],
  ['drugoplanowa', 'ważna, ale nie natychmiast', 'nowy cel misji, zebrany przedmiot'],
  ['trzecioplanowa', 'dla zainteresowanych', 'statystyki, opisy przedmiotów'],
])}
<p>Silniejsze kanały (dźwięk + obraz + kamera) rezerwuj dla warstwy pierwszoplanowej. Jeśli wszystko krzyczy, nic nie jest słyszalne.</p>
<h2>Sygnał i szum</h2>
<ul>
<li><b>Za mało feedbacku</b> – gracz nie wie, czy trafił; mechanika wydaje się „sucha”.</li>
<li><b>Za dużo</b> – efekty zasłaniają akcję, męczą, ukrywają to, co ważne (szum).</li>
<li><b>Niespójny</b> – ten sam efekt oznacza raz sukces, raz porażkę.</li>
<li><b>Opóźniony</b> – reakcja po pół sekundzie rozbija poczucie kontroli.</li>
</ul>
${TIP('„Juice” to wzmacnianie akcji drobnymi efektami: rozciąganie i zgniatanie, cząsteczki, dźwięk, drżenie. Dodawaj go z umiarem i <b>zawsze z myślą o czytelności</b>.')}
${KEY('Feedback zamyka pętlę decyzji. Używaj <b>wielu kanałów</b> (obraz, dźwięk, haptyka, kamera, czas), układaj informacje w <b>warstwy ważności</b> i pilnuj, by sygnał nie utonął w szumie.')}
${SRC(`${GB1}, rozdz. 11 (anatomia wyboru, informacja zwrotna, błędy interakcji); ${T3G}, rozdz. 4.5 „QA i miodność – co sprawia, że gra jest soczysta?”.`)}`,
      `${KAPI('Click the orange in the demo with effects on and off. Same mechanic – totally different feel! Feedback is how <b>the game answers the player</b>.')}
${DEMO('juice')}
<h2>Why feedback?</h2>
<p>Following the anatomy of choice, after each action the player must know: <b>did it work?</b>, <b>what changed?</b>, <b>what next?</b> Without feedback they cannot update their mental model and the decision loop breaks.</p>
<h2>Feedback channels</h2>
${CARDS([
  ['👁️', 'Visual', 'A hit flash, pop-up damage numbers, colour change, particles, a reaction animation.'],
  ['🔊', 'Audio', 'A distinctive sound for hits, crits, pickups, failure.'],
  ['📳', 'Touch (haptics)', 'Gamepad rumble on explosions, trigger resistance, a subtle “tick” in menus.'],
  ['🎥', 'Camera', 'Screen shake, zoom, slow motion.'],
  ['⏸️', 'Time', 'Hit-stop – freezing the game for a split second on a heavy blow.'],
  ['📊', 'Interface', 'Bars, counters, status icons, messages.'],
])}
<h2>Information layers</h2>
${TABLE(['Layer', 'Description', 'Example'], [
  ['primary', 'must arrive instantly', 'damage taken, a lethal threat'],
  ['secondary', 'important but not instant', 'a new objective, an item picked up'],
  ['tertiary', 'for the curious', 'stats, item descriptions'],
])}
<p>Reserve the strongest channels (sound + image + camera) for the primary layer. If everything shouts, nothing is heard.</p>
<h2>Signal and noise</h2>
<ul>
<li><b>Too little feedback</b> – the player does not know if they hit; the mechanic feels “dry”.</li>
<li><b>Too much</b> – effects cover the action, tire players, hide what matters (noise).</li>
<li><b>Inconsistent</b> – the same effect means success once and failure another time.</li>
<li><b>Delayed</b> – a reaction after half a second breaks the sense of control.</li>
</ul>
${TIP('“Juice” amplifies actions with small effects: squash and stretch, particles, sound, shake. Add it in moderation and <b>always with readability in mind</b>.')}
${KEY('Feedback closes the decision loop. Use <b>many channels</b> (visual, audio, haptic, camera, time), arrange info in <b>layers of importance</b> and keep the signal from drowning in noise.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 11; Turniej Trojgamiczny 2025/26 compendium, ch. 4.5.')}`),
      tasks: [
        QZ(1, T('Czym jest <b>hit-stop</b>?', 'What is <b>hit-stop</b>?'), [T('zamrożeniem gry na ułamek sekundy przy mocnym ciosie', 'freezing the game for a split second on a heavy blow'), T('przyciskiem pauzy', 'the pause button'), T('końcem gry', 'the game ending'), T('błędem kolizji', 'a collision bug')], T('Podkreśla siłę uderzenia.', 'It emphasises impact.')),
        MATCH(1, T('Połącz kanał feedbacku z przykładem.', 'Match the feedback channel with an example.'), [[T('obraz', 'visual'), T('błysk na wrogu po trafieniu', 'an enemy flash on hit')], [T('dźwięk', 'audio'), T('charakterystyczne „brzdęk” monety', 'a distinctive coin “clink”')], [T('haptyka', 'haptics'), T('wibracja pada przy wybuchu', 'gamepad rumble on an explosion')], [T('kamera', 'camera'), T('drżenie ekranu po upadku z wysoka', 'screen shake after a big fall')]], T('Feedback łączy wiele zmysłów.', 'Feedback combines senses.')),
        CAT(1, T('Do której warstwy informacji należy?', 'Which information layer?'), [T('pierwszoplanowa', 'primary'), T('drugoplanowa', 'secondary'), T('trzecioplanowa', 'tertiary')], [[T('postać otrzymała obrażenia', 'the character took damage'), 0], [T('za chwilę wybuchnie granat obok gracza', 'a grenade is about to explode next to the player'), 0], [T('nowy cel misji', 'a new mission objective'), 1], [T('zebrano przedmiot', 'an item was picked up'), 1], [T('opis historii miecza', 'the sword’s backstory'), 2], [T('statystyki celności z całej gry', 'all-game accuracy stats'), 2]], T('Najsilniejsze kanały dla najważniejszych informacji.', 'Strongest channels for the most important info.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Opóźniony feedback osłabia poczucie kontroli.', 'Delayed feedback weakens the sense of control.'), true], [T('Im więcej efektów, tym zawsze czytelniej.', 'More effects always mean more readability.'), false], [T('Ten sam efekt powinien zawsze znaczyć to samo.', 'The same effect should always mean the same.'), true], [T('Feedback jest potrzebny tylko w grach akcji.', 'Feedback is needed only in action games.'), false]], T('Spójny, szybki i wyważony feedback – w każdym gatunku.', 'Consistent, fast, balanced feedback – in every genre.')),
        MS(2, T('Gracze mówią, że walka jest „sucha”. Co dodać?', 'Players say combat feels “dry”. What to add?'), [T('dźwięk i błysk trafienia', 'a hit sound and flash'), T('krótki hit-stop przy mocnym ciosie', 'a short hit-stop on heavy blows'), T('reakcję wroga (odrzut, animacja)', 'an enemy reaction (knockback, animation)')], [T('dłuższy czas ładowania', 'longer loading times'), T('wyłączenie dźwięków walki', 'muting combat sounds')], T('Juice wzmacnia odczucie akcji.', 'Juice strengthens the feel of action.')),
        ORD(2, T('Ułóż etapy pętli decyzji z punktu widzenia feedbacku.', 'Order the decision loop stages from a feedback perspective.'), [T('gracz wykonuje akcję', 'the player acts'), T('gra natychmiast reaguje (obraz, dźwięk)', 'the game reacts instantly (visual, audio)'), T('gracz rozumie wynik', 'the player understands the result'), T('gracz aktualizuje obraz gry w głowie', 'the player updates their mental model'), T('gracz wybiera kolejną akcję', 'the player chooses the next action')], T('Feedback łączy działanie z kolejną decyzją.', 'Feedback links an action to the next decision.')),
        NUM(2, T('Gra działa w 60 FPS. Hit-stop trwa 6 klatek. Ile to milisekund?', 'A game runs at 60 FPS. Hit-stop lasts 6 frames. How many milliseconds?'), 100, T('6 ÷ 60 s = 0,1 s = 100 ms.', '6 ÷ 60 s = 0.1 s = 100 ms.'), { unit: 'ms' }),
        ERR(3, T('Lista efektów feedbacku ma jedną decyzję szkodzącą czytelności. Kliknij ją.', 'A feedback list has one decision that harms readability. Click it.'), [T('Trafienie wroga: biały błysk 0,1 s + krótki dźwięk', 'Enemy hit: a 0.1 s white flash + a short sound'), T('Otrzymanie obrażeń: czerwona winieta + wibracja', 'Taking damage: a red vignette + rumble'), T('Zebranie monety: delikatny dźwięk + +1 nad postacią', 'Coin pickup: a soft sound + +1 above the character'), T('Każdy krok postaci: drżenie ekranu, wybuch cząsteczek i fanfary', 'Every footstep: screen shake, a particle burst and fanfare'), T('Krytyczne trafienie: większa liczba obrażeń + mocniejszy dźwięk', 'Critical hit: a bigger damage number + a stronger sound')], 3, T('Najsilniejsze efekty przy zwykłych krokach to szum, który zagłusza ważne sygnały.', 'The strongest effects on ordinary steps are noise drowning important signals.'), { fix: T('„Krok: cichy dźwięk zależny od podłoża, bez efektów kamery”.', '“Step: a quiet surface-dependent sound, no camera effects”.') }),
        QZ(3, T('W grze karcianej gracze nie zauważają, że przeciwnik zagrał kartę pułapki. Co poprawić?', 'In a card game players miss that the opponent played a trap card. What to fix?'), [T('wyraźny feedback: animacja karty na środku, dźwięk, podświetlenie efektu', 'clear feedback: a card animation in the centre, a sound, effect highlighting'), T('mniejsza ikona karty', 'a smaller card icon'), T('wyłączenie animacji', 'disabling animations'), T('dłuższy opis w instrukcji', 'a longer description in the manual')], T('Ważne zdarzenie wymaga wyraźnego, wielokanałowego sygnału.', 'An important event needs a clear multi-channel signal.')),
        PROJ(3, T('Zaprojektuj <b>feedback</b> dla trzech akcji ze swojej gry.', 'Design <b>feedback</b> for three actions in your game.'), [[T('Akcja 1: co widzi, słyszy i czuje gracz?', 'Action 1: what does the player see, hear and feel?'), 15, ''], [T('Akcja 2', 'Action 2'), 15, ''], [T('Akcja 3 i uzasadnienie warstw ważności', 'Action 3 and the importance-layer rationale'), 20, '']], [T('Najsilniejsze kanały mam dla najważniejszych informacji.', 'The strongest channels are for the most important info.'), T('Żaden efekt nie zasłania akcji.', 'No effect covers the action.')]),
      ],
    }),
  ],
});

// P1 · 8: UX/UI w grach; zarządzanie projektem w gamedevie; testowanie gier
CH({
  id: 'projekt', icon: { neutral: '🧭', archeolog: '🔦', astronauta: '🧑‍🚀', cukiernik: '⏲️' },
  name: { neutral: T('Interfejs, plan i testy', 'Interface, plan and tests'), archeolog: T('Dziennik ekspedycji', 'The expedition log'), astronauta: T('Centrum kontroli lotów', 'Mission control'), cukiernik: T('Degustacja i kontrola jakości', 'Tasting and quality control') },
  topic: T('UX i UI: HUD, menu, typy interfejsu (diegetyczny, niediegetyczny, przestrzenny, meta), zasady czytelności, prawa Fittsa i Hicka, makiety, dostępność; zarządzanie projektem: trójkąt ograniczeń, kaskada i Agile, Scrum, Kanban, priorytety MoSCoW, ryzyka, crunch; testowanie: rodzaje testów (zespół, playtesty, UX/UI, QA), planowanie testów, raport błędu', 'UX and UI: HUD, menus, interface types (diegetic, non-diegetic, spatial, meta), readability rules, Fitts’ and Hick’s laws, mock-ups, accessibility; project management: the constraint triangle, waterfall and Agile, Scrum, Kanban, MoSCoW, risks, crunch; testing: test types (team, playtests, UX/UI, QA), planning tests, bug reports'),
  ek: ['3.3', '4.2', '4.3'],
  lessons: [
    LES('uxui', T('UX/UI w grach', 'UX/UI in games'), {
      theory: T(`
${KAPI('Najpiękniejsza gra polegnie, jeśli gracz nie wie, ile ma życia, gdzie iść i jak otworzyć ekwipunek. Dobry interfejs jest jak szyba – <b>nie zauważasz go, bo wszystko jest jasne</b>.')}
<h2>UI a UX</h2>
${VS(['UI – User Interface', ['to, co gracz widzi i klika: HUD, menu, ikony, przyciski', 'czytelność, układ, kolory, czcionki', 'pytanie: „czy to jest jasne?”']], ['UX – User Experience', ['całe doświadczenie korzystania z gry', 'emocje, wygoda, zrozumienie, płynność', 'pytanie: „jak gracz się z tym czuje?”']])}
<h2>Elementy interfejsu w grach</h2>
${CARDS([
  ['❤️', 'HUD', 'Informacje w trakcie gry: zdrowie, amunicja, mapa, cele.'],
  ['📋', 'Menu', 'Główne, pauzy, opcji – szybkie i przewidywalne.'],
  ['🎒', 'Ekwipunek', 'Przedmioty, porównania, sortowanie.'],
  ['🗺️', 'Mapa i kompas', 'Orientacja, znaczniki celów.'],
  ['💬', 'Dialogi i powiadomienia', 'Czytelne, nie zasłaniające akcji.'],
  ['🎮', 'Podpowiedzi sterowania', 'Ikony przycisków zgodne z używanym kontrolerem.'],
])}
<h2>Gdzie „żyje” interfejs?</h2>
${TABLE(['Typ', 'Opis', 'Przykład'], [
  ['diegetyczny', 'istnieje w świecie gry i widzi go postać', 'pasek zdrowia na plecach postaci w „Dead Space”'],
  ['niediegetyczny', 'klasyczna nakładka widoczna tylko dla gracza', 'liczniki i paski w rogu ekranu'],
  ['przestrzenny', 'w przestrzeni 3D, ale postać go nie widzi', 'zarys ścieżki na ziemi, obrys przedmiotu'],
  ['meta', 'efekt na ekranie wynikający ze stanu postaci', 'czerwone krople na ekranie przy niskim zdrowiu'],
])}
<h2>Zasady dobrego interfejsu</h2>
<ul>
<li><b>Czytelność</b> – kontrast, rozmiar czcionki, hierarchia (najważniejsze – największe).</li>
<li><b>Konsekwencja</b> – ten sam przycisk zawsze robi to samo, ikony mają jedno znaczenie.</li>
<li><b>Feedback</b> – każde kliknięcie ma reakcję (dźwięk, animacja).</li>
<li><b>Mniej znaczy więcej</b> – pokazuj tylko to, co potrzebne teraz; resztę schowaj.</li>
<li><b>Prawo Fittsa</b> – im większy i bliższy cel, tym szybciej go trafisz (ważne na ekranach dotykowych).</li>
<li><b>Prawo Hicka</b> – im więcej opcji, tym dłużej trwa decyzja; dziel długie menu na kategorie.</li>
<li><b>Dostępność</b> – zmiana sterowania, skalowanie napisów, tryby dla daltonistów, napisy.</li>
</ul>
${DEMO('hud')}
<h2>Jak się projektuje UI?</h2>
${STEPS([
  ['✏️', 'Szkic i makieta', 'Wireframe na papierze lub w Figmie – układ bez grafiki.'],
  ['🔗', 'Przepływ ekranów', 'Jak gracz przechodzi z menu do gry, z pauzy do opcji?'],
  ['🎨', 'Mock-up', 'Wygląd zgodny ze stylem gry.'],
  ['🧪', 'Test UX', 'Obserwujesz graczy: gdzie się gubią, co klikają, czego nie zauważają.'],
])}
${KEY('UI to to, co gracz widzi, a UX – jak się z tym czuje. Dobry interfejs jest <b>czytelny, konsekwentny, daje feedback i nie przeszkadza</b>.')}
${SRC(`${GB2}, rozdz. 4 (testy UX i UI) i 5 (sekcja Interface w GDD: diegetyczność i lokalizacja); ${T3G}, rozdz. 7.3 (UI programmer).`)}`,
      `${KAPI('The most beautiful game fails if players do not know their health, where to go or how to open the inventory. A good interface is like glass – <b>you do not notice it because everything is clear</b>.')}
<h2>UI vs UX</h2>
${VS(['UI – User Interface', ['what players see and click: HUD, menus, icons, buttons', 'readability, layout, colours, fonts', 'question: “is it clear?”']], ['UX – User Experience', ['the whole experience of using the game', 'emotions, comfort, understanding, flow', 'question: “how does the player feel?”']])}
<h2>Game interface elements</h2>
${CARDS([
  ['❤️', 'HUD', 'In-game info: health, ammo, map, objectives.'],
  ['📋', 'Menus', 'Main, pause, options – quick and predictable.'],
  ['🎒', 'Inventory', 'Items, comparisons, sorting.'],
  ['🗺️', 'Map and compass', 'Orientation, objective markers.'],
  ['💬', 'Dialogue and notifications', 'Readable, not covering the action.'],
  ['🎮', 'Control prompts', 'Button icons matching the controller in use.'],
])}
<h2>Where does the interface live?</h2>
${TABLE(['Type', 'Description', 'Example'], [
  ['diegetic', 'exists in the game world, the character sees it', 'the health bar on the character’s back in “Dead Space”'],
  ['non-diegetic', 'a classic overlay only the player sees', 'counters and bars in a screen corner'],
  ['spatial', 'in 3D space, but the character does not see it', 'a path outline on the ground, an item outline'],
  ['meta', 'an on-screen effect from the character’s state', 'red drops on screen at low health'],
])}
<h2>Rules of a good interface</h2>
<ul>
<li><b>Readability</b> – contrast, font size, hierarchy (most important – biggest).</li>
<li><b>Consistency</b> – the same button always does the same, icons have one meaning.</li>
<li><b>Feedback</b> – every click gets a reaction (sound, animation).</li>
<li><b>Less is more</b> – show only what is needed now; hide the rest.</li>
<li><b>Fitts’ law</b> – the bigger and closer a target, the faster you hit it (key on touch screens).</li>
<li><b>Hick’s law</b> – more options mean slower decisions; split long menus into categories.</li>
<li><b>Accessibility</b> – remapping, text scaling, colour-blind modes, subtitles.</li>
</ul>
${DEMO('hud')}
<h2>How is UI designed?</h2>
${STEPS([
  ['✏️', 'Sketch and wireframe', 'On paper or in Figma – the layout without art.'],
  ['🔗', 'Screen flow', 'How does the player move from menu to game, from pause to options?'],
  ['🎨', 'Mock-up', 'Visuals matching the game’s style.'],
  ['🧪', 'UX test', 'Watch players: where they get lost, what they click, what they miss.'],
])}
${KEY('UI is what players see, UX is how they feel about it. A good interface is <b>readable, consistent, gives feedback and stays out of the way</b>.')}
${SRC('Gamebook. Praxis – Textbook 2, ch. 4 and 5; Turniej Trojgamiczny 2025/26 compendium, ch. 7.3.')}`),
      tasks: [
        QZ(1, T('Czym jest <b>HUD</b>?', 'What is a <b>HUD</b>?'), [T('informacjami wyświetlanymi w trakcie gry, np. zdrowie i amunicja', 'in-game on-screen info such as health and ammo'), T('rodzajem kontrolera', 'a kind of controller'), T('menu zapisu', 'the save menu'), T('trybem wieloosobowym', 'a multiplayer mode')], T('Heads-up display.', 'Heads-up display.')),
        QZ(1, T('Czym różni się UX od UI?', 'How does UX differ from UI?'), [T('UX to całe doświadczenie i odczucia gracza, UI – to, co widzi i klika', 'UX is the whole experience and feelings, UI is what players see and click'), T('to dokładnie to samo', 'they are the same'), T('UI dotyczy tylko dźwięku', 'UI is only about sound'), T('UX to rodzaj silnika', 'UX is a kind of engine')], T('UI – wygląd i obsługa, UX – doświadczenie.', 'UI – look and controls, UX – experience.')),
        MATCH(1, T('Połącz typ interfejsu z przykładem.', 'Match the interface type with an example.'), [[T('diegetyczny', 'diegetic'), T('zegarek na ręce postaci pokazuje czas', 'a watch on the character’s wrist shows the time')], [T('niediegetyczny', 'non-diegetic'), T('licznik monet w rogu ekranu', 'a coin counter in the screen corner')], [T('przestrzenny', 'spatial'), T('świecący obrys skrzyni do otwarcia', 'a glowing outline of a chest to open')], ['meta', T('ekran szarzeje, gdy postać jest ranna', 'the screen greys out when the character is hurt')]], T('Podział wg diegetyczności i miejsca.', 'Split by diegesis and location.')),
        CAT(2, T('Dobra czy zła praktyka UI?', 'Good or bad UI practice?'), [T('dobra', 'good'), T('zła', 'bad')], [[T('duże przyciski na ekranie dotykowym', 'big buttons on a touch screen'), 0], [T('dźwięk potwierdzający kliknięcie', 'a sound confirming a click'), 0], [T('opcja powiększenia napisów', 'an option to enlarge subtitles'), 0], [T('ta sama ikonka raz oznacza zapis, raz wyjście', 'the same icon meaning save once and quit another time'), 1], [T('menu z 40 opcjami na jednym ekranie', 'a menu with 40 options on one screen'), 1], [T('jasnoszary tekst na białym tle', 'light grey text on white'), 1]], T('Czytelność, konsekwencja, feedback.', 'Readability, consistency, feedback.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Prawo Hicka: więcej opcji wydłuża podejmowanie decyzji.', 'Hick’s law: more options lengthen decisions.'), true], [T('Prawo Fittsa: mały i daleki przycisk trafia się najszybciej.', 'Fitts’ law: a small, distant button is hit fastest.'), false], [T('Wireframe pokazuje układ ekranu bez docelowej grafiki.', 'A wireframe shows the layout without final art.'), true], [T('HUD powinien pokazywać zawsze wszystkie możliwe informacje.', 'A HUD should always show all possible info.'), false]], T('Większe i bliższe cele trafia się szybciej; pokazuj to, co potrzebne.', 'Bigger, closer targets are faster; show what is needed.')),
        ORD(2, T('Ułóż kroki projektowania interfejsu.', 'Order the UI design steps.'), [T('szkic i wireframe', 'sketch and wireframe'), T('przepływ ekranów', 'screen flow'), T('mock-up w stylu gry', 'a styled mock-up'), T('test UX z graczami', 'a UX test with players'), T('poprawki', 'fixes')], T('Od układu przez wygląd do testów.', 'From layout through looks to tests.')),
        MS(2, T('Które opcje poprawiają dostępność interfejsu?', 'Which options improve interface accessibility?'), [T('zmiana przypisania przycisków', 'button remapping'), T('skalowanie wielkości tekstu', 'text size scaling'), T('tryb dla daltonistów', 'a colour-blind mode')], [T('wyłączenie napisów na stałe', 'permanently disabling subtitles'), T('drobna czcionka ozdobna', 'a tiny decorative font')], T('Dostępność = wybór i czytelność.', 'Accessibility = choice and readability.')),
        ERR(3, T('Opis HUD gry na telefon ma jeden błąd. Kliknij go.', 'A mobile game HUD description has one mistake. Click it.'), [T('Pasek zdrowia: lewy górny róg, czerwony + ikona serca', 'Health bar: top left, red + a heart icon'), T('Przycisk skoku: prawy dolny róg, 15 mm średnicy', 'Jump button: bottom right, 15 mm wide'), T('Pauza: prawy górny róg', 'Pause: top right'), T('Przycisk ataku: 4 mm średnicy, tuż przy przycisku pauzy', 'Attack button: 4 mm wide, right next to pause'), T('Licznik monet: pod paskiem zdrowia', 'Coin counter: under the health bar')], 3, T('Malutki przycisk przy pauzie łamie prawo Fittsa i grozi przypadkowym zatrzymaniem gry.', 'A tiny button next to pause breaks Fitts’ law and risks accidental pauses.'), { fix: T('„Przycisk ataku: ok. 12–15 mm, obok przycisku skoku, z dala od pauzy”.', '“Attack button: about 12–15 mm, next to jump, away from pause”.') }),
        QZ(3, T('Gracze nie zauważają, że mają mało zdrowia. Które rozwiązanie z kategorii <b>meta</b> pomoże?', 'Players miss that they are low on health. Which <b>meta</b> solution helps?'), [T('pulsująca czerwona winieta na krawędziach ekranu', 'a pulsing red vignette at the screen edges'), T('mniejszy pasek zdrowia', 'a smaller health bar'), T('liczba zdrowia w menu pauzy', 'health shown only in the pause menu'), T('cichsza muzyka', 'quieter music')], T('Efekt na całym ekranie trudno przeoczyć.', 'A whole-screen effect is hard to miss.')),
        PROJ(3, T('Zaprojektuj (słownie lub szkicem opisanym słowami) <b>HUD</b> swojej gry.', 'Design (in words or a described sketch) your game’s <b>HUD</b>.'), [[T('Jakie informacje są potrzebne graczowi w trakcie gry i dlaczego?', 'What info does the player need during play and why?'), 20, ''], [T('Gdzie i jak je pokażesz (typ interfejsu, kolory, ikony)?', 'Where and how will you show it (UI type, colours, icons)?'), 25, ''], [T('Opcje dostępności', 'Accessibility options'), 10, '']], [T('Pokazuję tylko informacje potrzebne teraz.', 'I show only info needed now.'), T('Kolor zawsze ma wsparcie w ikonie lub kształcie.', 'Colour is always backed by an icon or shape.')]),
      ],
    }),
    LES('zarzadzanie', T('Zarządzanie projektem w gamedevie', 'Project management in game dev'), {
      theory: T(`
${KAPI('Najczęstszy powód, dla którego gry nie powstają? Nie brak talentu, tylko <b>chaos</b>: nikt nie wie, co robić, terminy uciekają, a zespół się kłóci. Zarządzanie projektem to sztuka dowiezienia gry do końca.')}
<h2>Trójkąt ograniczeń</h2>
<p>Każdy projekt balansuje między <b>zakresem</b> (co robimy), <b>czasem</b> (do kiedy) i <b>kosztem/zasobami</b> (ile osób, ile pieniędzy). Zmiana jednego boku zmienia pozostałe – a gdy próbujemy oszukać trójkąt, cierpi <b>jakość</b> albo ludzie (crunch).</p>
<h2>Metodyki pracy</h2>
${VS([T('Kaskada (waterfall)', 'Waterfall'), ['etapy jeden po drugim: projekt → produkcja → testy', 'dobra, gdy wszystko jest znane z góry', 'ryzyko: błędy odkrywamy dopiero na końcu']], ['Agile (zwinnie)', ['krótkie cykle i częste grywalne wersje', 'reagowanie na wyniki testów', 'standard w gamedevie (Scrum, Kanban)']])}
${CARDS([
  ['🏃', 'Scrum', 'Praca w <b>sprintach</b> (1–4 tygodnie): planowanie z listy zadań (backlog), krótkie codzienne spotkania (daily), przegląd efektów i <b>retrospektywa</b> – co poprawić w sposobie pracy.'],
  ['📋', 'Kanban', 'Tablica z kolumnami (do zrobienia / w trakcie / testy / gotowe) i <b>limit WIP</b> – nie zaczynamy nowego, dopóki nie skończymy bieżącego.'],
  ['🚩', 'Kamienie milowe', 'MVP, vertical slice, alfa, beta, gold – punkty kontrolne z bramkami.'],
])}
${DEMO('kanban')}
<h2>Priorytety: metoda MoSCoW</h2>
${TABLE(['Kategoria', 'Znaczenie', 'Przykład'], [
  ['<b>M</b>ust have', 'bez tego gry nie ma', 'ruch, skok, cel poziomu'],
  ['<b>S</b>hould have', 'ważne, ale da się bez tego wydać', 'menu opcji, zapisywanie'],
  ['<b>C</b>ould have', 'miłe dodatki', 'skórki postaci, sekrety'],
  ['<b>W</b>on’t have (now)', 'świadomie odłożone', 'tryb wieloosobowy'],
])}
<h2>Ryzyka i ludzie</h2>
<ul>
<li><b>Lista ryzyk</b> – co może pójść nie tak (choroba programisty, za trudna technologia, scope creep) i jak temu zapobiec.</li>
<li><b>Szacowanie</b> – zadania dziel na małe (do 1–2 dni); dodawaj zapas czasu, bo wszystko trwa dłużej, niż myślisz.</li>
<li><b>Crunch</b> – wielotygodniowe nadgodziny przed premierą to objaw złego planowania, który prowadzi do wypalenia.</li>
<li><b>Komunikacja</b> – kontrakt zespołowy (zasady współpracy), jasne role, regularne docenianie postępów.</li>
<li><b>Narzędzia</b> – Trello, Jira, HacknPlan, Notion, Miro, Discord.</li>
</ul>
${KEY('Zarządzanie projektem to pilnowanie <b>zakresu, czasu i zasobów</b>. W gamedevie pracuje się zwinnie: w krótkich cyklach, z priorytetami (MoSCoW), listą ryzyk i dbałością o zespół.')}
${SRC(`${T3G}, rozdz. 4.4 (kamienie milowe), 8.2 (scope creep, MVP); ${URG} – kurs „Metody wsparcia pracy liderów i zarządzania zespołem” (kontrakt zespołowy, retrospektywy, docenianie).`)}`,
      `${KAPI('The most common reason games never get finished? Not lack of talent but <b>chaos</b>: nobody knows what to do, deadlines slip and the team argues. Project management is the art of shipping the game.')}
<h2>The constraint triangle</h2>
<p>Every project balances <b>scope</b> (what we make), <b>time</b> (by when) and <b>cost/resources</b> (how many people, how much money). Changing one side changes the others – and when we try to cheat the triangle, <b>quality</b> or people suffer (crunch).</p>
<h2>Methodologies</h2>
${VS(['Waterfall', ['stages one after another: design → production → testing', 'good when everything is known upfront', 'risk: problems found only at the end']], ['Agile', ['short cycles and frequent playable builds', 'reacting to test results', 'the game dev standard (Scrum, Kanban)']])}
${CARDS([
  ['🏃', 'Scrum', 'Work in <b>sprints</b> (1–4 weeks): planning from the backlog, short daily meetings, a review of results and a <b>retrospective</b> – what to improve in how we work.'],
  ['📋', 'Kanban', 'A board with columns (to do / in progress / testing / done) and a <b>WIP limit</b> – do not start new work until current work is done.'],
  ['🚩', 'Milestones', 'MVP, vertical slice, alpha, beta, gold – checkpoints with gates.'],
])}
${DEMO('kanban')}
<h2>Priorities: MoSCoW</h2>
${TABLE(['Category', 'Meaning', 'Example'], [
  ['<b>M</b>ust have', 'no game without it', 'movement, jumping, a level goal'],
  ['<b>S</b>hould have', 'important but shippable without', 'options menu, saving'],
  ['<b>C</b>ould have', 'nice extras', 'character skins, secrets'],
  ['<b>W</b>on’t have (now)', 'deliberately postponed', 'multiplayer'],
])}
<h2>Risks and people</h2>
<ul>
<li><b>A risk list</b> – what can go wrong (a programmer falls ill, tech too hard, scope creep) and how to prevent it.</li>
<li><b>Estimating</b> – split work into small tasks (up to 1–2 days); add buffer, everything takes longer than you think.</li>
<li><b>Crunch</b> – weeks of overtime before launch is a symptom of bad planning and leads to burnout.</li>
<li><b>Communication</b> – a team contract (rules of cooperation), clear roles, regular appreciation of progress.</li>
<li><b>Tools</b> – Trello, Jira, HacknPlan, Notion, Miro, Discord.</li>
</ul>
${KEY('Project management means watching <b>scope, time and resources</b>. Game dev works in an agile way: short cycles, priorities (MoSCoW), a risk list and care for the team.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 4.4 and 8.2; Uczymy Robic Gry! – “Supporting team leaders and team management” course.')}`),
      tasks: [
        QZ(1, T('Co oznacza <b>sprint</b> w metodyce Scrum?', 'What is a <b>sprint</b> in Scrum?'), [T('krótki, stały okres pracy (np. 2 tygodnie) z zaplanowanymi zadaniami', 'a short fixed work period (e.g. 2 weeks) with planned tasks'), T('wyścig w grze', 'a race in a game'), T('nadgodziny przed premierą', 'overtime before launch'), T('test wydajności', 'a performance test')], T('Sprint kończy się przeglądem i retrospektywą.', 'A sprint ends with a review and a retrospective.')),
        QZ(1, T('Do czego służy <b>limit WIP</b> w Kanbanie?', 'What is a <b>WIP limit</b> in Kanban for?'), [T('żeby kończyć zadania, zamiast zaczynać coraz to nowe', 'to finish tasks instead of starting new ones'), T('żeby ograniczyć liczbę graczy', 'to limit the number of players'), T('żeby zablokować testy', 'to block testing'), T('żeby skrócić grę', 'to shorten the game')], T('Work in progress – praca w toku.', 'Work in progress.')),
        CAT(1, T('MoSCoW dla prostej platformówki szkolnej.', 'MoSCoW for a simple school platformer.'), ['Must', 'Should', 'Could', 'Won’t'], [[T('skok', 'jumping'), 0], [T('meta poziomu', 'level goal'), 0], [T('zapis postępu', 'saving progress'), 1], [T('menu opcji dźwięku', 'sound options'), 1], [T('ukryte sekrety', 'hidden secrets'), 2], [T('tryb online dla 4 graczy', '4-player online mode'), 3]], T('Rdzeń najpierw, dodatki na końcu.', 'Core first, extras last.')),
        ORD(2, T('Ułóż wydarzenia jednego sprintu Scrum.', 'Order the events of one Scrum sprint.'), [T('planowanie sprintu', 'sprint planning'), T('codzienne krótkie spotkania (daily)', 'daily stand-ups'), T('przegląd efektów (review)', 'sprint review'), T('retrospektywa', 'retrospective')], T('Plan → praca z daily → przegląd → wnioski.', 'Plan → work with dailies → review → lessons.')),
        MATCH(2, T('Połącz pojęcie z definicją.', 'Match the term with its definition.'), [['backlog', T('uporządkowana lista zadań do zrobienia', 'an ordered list of work to do')], [T('retrospektywa', 'retrospective'), T('rozmowa o tym, jak poprawić sposób pracy', 'a talk on how to improve the way we work')], ['crunch', T('długie, przymusowe nadgodziny', 'long forced overtime')], [T('kamień milowy', 'milestone'), T('punkt kontrolny projektu z bramką', 'a project checkpoint with a gate')]], T('Słownik każdego producenta.', 'Every producer’s vocabulary.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Zwiększenie zakresu bez dodania czasu ani ludzi zwykle obniża jakość lub prowadzi do crunchu.', 'Adding scope without time or people usually lowers quality or causes crunch.'), true], [T('W metodzie kaskadowej błędy wychodzą zwykle wcześnie.', 'In waterfall, problems usually surface early.'), false], [T('Duże zadania warto dzielić na mniejsze, 1–2 dniowe.', 'Big tasks are best split into 1–2-day pieces.'), true], [T('Crunch to dowód dobrego planowania.', 'Crunch proves good planning.'), false]], T('Trójkąt ograniczeń działa zawsze; crunch to objaw złego planu.', 'The triangle always applies; crunch signals a bad plan.')),
        NUM(2, T('Zespół 3 osób ma 6 tygodni. Każda osoba pracuje 8 godzin tygodniowo przy projekcie. Ile godzin pracy ma cały zespół?', 'A team of 3 has 6 weeks. Each person works 8 hours a week on the project. How many hours does the team have?'), 144, T('3 × 8 × 6 = 144 godziny.', '3 × 8 × 6 = 144 hours.'), { unit: 'h' }),
        NUM(3, T('Zadania oszacowano na 120 godzin. Kierownik dodaje 25% zapasu na nieprzewidziane problemy. Ile godzin trzeba zaplanować?', 'Tasks are estimated at 120 hours. The lead adds a 25% buffer. How many hours to plan?'), 150, T('120 × 1,25 = 150 h.', '120 × 1.25 = 150 h.'), { unit: 'h' }),
        ERR(3, T('Lista ryzyk projektu ma jedną źle dobraną reakcję. Kliknij ją.', 'A project risk list has one poorly chosen response. Click it.'), [T('Ryzyko: choroba programisty → reakcja: drugi członek zespołu zna kod, dokumentujemy go', 'Risk: the programmer falls ill → response: a second member knows the code, we document it'), T('Ryzyko: utrata plików → reakcja: repozytorium Git z kopią w chmurze', 'Risk: losing files → response: a Git repo backed up in the cloud'), T('Ryzyko: scope creep → reakcja: lista MoSCoW i zgoda zespołu na każdą nową funkcję', 'Risk: scope creep → response: a MoSCoW list and team approval for any feature'), T('Ryzyko: opóźnienie → reakcja: wszyscy pracują po 14 godzin dziennie przez miesiąc', 'Risk: delay → response: everyone works 14 hours a day for a month'), T('Ryzyko: za trudna technologia → reakcja: prototyp techniczny w 1. tygodniu', 'Risk: tech too hard → response: a tech prototype in week 1')], 3, T('Wielotygodniowy crunch prowadzi do wypalenia i błędów.', 'Weeks of crunch lead to burnout and bugs.'), { fix: T('„Reakcja: cięcie zakresu (Could/Won’t) albo przesunięcie terminu”.', '“Response: cut scope (Could/Won’t) or move the deadline”.') }),
        PROJ(3, T('Przygotuj <b>plan pierwszego sprintu</b> (2 tygodnie) dla 3-osobowego zespołu robiącego grę.', 'Prepare a <b>first sprint plan</b> (2 weeks) for a 3-person game team.'), [[T('Cel sprintu (co będzie działać na koniec?)', 'Sprint goal (what will work at the end?)'), 10, ''], [T('Zadania z podziałem na osoby i szacunkiem godzin', 'Tasks per person with hour estimates'), 30, ''], [T('Dwa ryzyka i reakcje', 'Two risks and responses'), 15, '']], [T('Zadania są małe (max 1–2 dni).', 'Tasks are small (max 1–2 days).'), T('Cel sprintu da się sprawdzić w grze.', 'The sprint goal can be checked in the game.'), T('Nie planuję nadgodzin jako rozwiązania.', 'I do not plan overtime as a solution.')]),
      ],
    }),
    LES('testy', T('Testowanie gier', 'Testing games'), {
      theory: T(`
${KAPI('„Playtest to prototyp doświadczenia” – pisze Jesse Schell. Testy są ulubionym zajęciem… prawie nikogo, ale bez nich gra trafia do graczy pełna błędów i nieporozumień.')}
<h2>Rodzaje testów</h2>
${CARDS([
  ['👥', 'Grupy fokusowe', 'Sprawdzają preferencje odbiorców jeszcze przed powstaniem gry (zwykle zleca je wydawca).'],
  ['🧑‍🎨', 'Testy w procesie twórczym', 'Zespół testuje mechaniki od razu: krótko, intensywnie, zmieniając zasady w trakcie.'],
  ['🎮', 'Playtesty', 'Właściwe testy z graczami – od prototypu alfa do końca produkcji: czy gra bawi, jest uczciwa, nie za długa?'],
  ['🖥️', 'Testy UX/UI', 'Czy gracz rozumie interfejs, sterowanie i samouczek?'],
  ['🐞', 'Testy QA', 'Szukanie błędów technicznych: zawieszenia, kolizje, literówki, wydajność, zgodność z platformą.'],
], 3)}
<h2>Planowanie playtestu: 5 pytań</h2>
${STEPS([
  ['❓', 'Po co?', 'Czego chcesz się dowiedzieć? Nie „czy gra jest dobra”, tylko np. „czy poziom 2 jest za trudny?”, „czy jest dominująca strategia?”.'],
  ['👤', 'Z kim?', 'Kolejno: zespół → rodzina i znajomi → zapaleni gracze → grupa docelowa. Każda grupa ma zalety i wady.'],
  ['📍', 'Gdzie?', 'Studio, laboratorium, miejsce publiczne, dom testera, internet – zależnie od etapu i platformy.'],
  ['📝', 'Co?', 'Którą wersję i który fragment gry pokazujesz.'],
  ['🎬', 'Jak?', 'Krótka instrukcja, potem nie podpowiadasz! Obserwujesz, notujesz, na koniec zadajesz pytania.'],
])}
${TIP('Metoda „myślenia na głos”: poproś testera, by mówił, co myśli i czuje podczas gry. Gdy się zgubi – nie ratuj go, tylko zanotuj, gdzie i dlaczego.')}
<h2>Raport błędu (bug report)</h2>
${TABLE(['Pole', 'Przykład'], [
  ['Tytuł', 'Postać przenika przez ścianę przy szybkim skoku w rogu poziomu 3'],
  ['Kroki do odtworzenia', '1. Wejdź na poziom 3. 2. Podejdź do lewego rogu. 3. Biegnij i skacz w ścianę.'],
  ['Wynik oczekiwany', 'Postać zatrzymuje się na ścianie.'],
  ['Wynik rzeczywisty', 'Postać przenika i spada poza mapę.'],
  ['Priorytet / częstość', 'Wysoki / 7 na 10 prób'],
  ['Wersja i platforma', 'build 0.4.2, Windows 11'],
  ['Załączniki', 'zrzut ekranu, nagranie'],
])}
<h2>Feedback od testerów</h2>
<p>Testerzy często proponują <b>rozwiązania</b>, ale najcenniejsze są <b>problemy</b>, które zgłaszają. „Dodaj podwójny skok” może znaczyć „ta przepaść jest za szeroka”. Wyniki zbieraj, grupuj i priorytetyzuj – i testuj ponownie po poprawkach.</p>
${KEY('Testuj <b>wcześnie i często</b>, z różnymi grupami, z jasnym celem. Obserwuj zamiast tłumaczyć, a błędy opisuj tak, by każdy mógł je odtworzyć.')}
${SRC(`${GB2}, rozdz. 4 „Jak planować i prowadzić testy?” (na podstawie J. Schell, „The Art of Game Design”); ${GB1}, rozdz. 7 (testy korytarzowe, grupy fokusowe); ${T3G}, rozdz. 4.5 i 7.6.`)}`,
      `${KAPI('“A playtest is a prototype of experience” – writes Jesse Schell. Testing is the favourite job of… almost nobody, but without it a game reaches players full of bugs and misunderstandings.')}
<h2>Types of tests</h2>
${CARDS([
  ['👥', 'Focus groups', 'Check audience preferences before the game exists (usually ordered by a publisher).'],
  ['🧑‍🎨', 'Creative-process tests', 'The team tests mechanics right away: short, intense, changing rules mid-game.'],
  ['🎮', 'Playtests', 'Real tests with players – from the alpha prototype to the end: is it fun, fair, not too long?'],
  ['🖥️', 'UX/UI tests', 'Does the player understand the interface, controls and tutorial?'],
  ['🐞', 'QA tests', 'Hunting technical bugs: crashes, collisions, typos, performance, platform compliance.'],
], 3)}
<h2>Planning a playtest: 5 questions</h2>
${STEPS([
  ['❓', 'Why?', 'What do you want to learn? Not “is it good” but e.g. “is level 2 too hard?”, “is there a dominant strategy?”.'],
  ['👤', 'With whom?', 'In order: the team → family and friends → hardcore players → the target audience. Each group has pros and cons.'],
  ['📍', 'Where?', 'Studio, lab, a public place, the tester’s home, online – depending on stage and platform.'],
  ['📝', 'What?', 'Which build and which part of the game you show.'],
  ['🎬', 'How?', 'A short briefing, then no hints! Observe, take notes, ask questions at the end.'],
])}
${TIP('The “think aloud” method: ask testers to say what they think and feel while playing. When they get lost – do not rescue them, note where and why.')}
<h2>A bug report</h2>
${TABLE(['Field', 'Example'], [
  ['Title', 'The character clips through the wall on a fast jump in the corner of level 3'],
  ['Steps to reproduce', '1. Enter level 3. 2. Go to the left corner. 3. Run and jump into the wall.'],
  ['Expected result', 'The character stops at the wall.'],
  ['Actual result', 'The character clips through and falls off the map.'],
  ['Priority / frequency', 'High / 7 out of 10 tries'],
  ['Build and platform', 'build 0.4.2, Windows 11'],
  ['Attachments', 'a screenshot, a video'],
])}
<h2>Tester feedback</h2>
<p>Testers often suggest <b>solutions</b>, but the <b>problems</b> they report are most valuable. “Add a double jump” may mean “this gap is too wide”. Collect, group and prioritise results – and test again after fixes.</p>
${KEY('Test <b>early and often</b>, with different groups and a clear goal. Observe instead of explaining, and describe bugs so anyone can reproduce them.')}
${SRC('Gamebook. Praxis – Textbook 2, ch. 4 (based on J. Schell, “The Art of Game Design”); Gamebook. Theoria – Textbook 1, ch. 7; Turniej Trojgamiczny 2025/26 compendium, ch. 4.5 and 7.6.')}`),
      tasks: [
        QZ(1, T('Czym zajmują się testy <b>QA</b>?', 'What do <b>QA</b> tests do?'), [T('szukaniem błędów technicznych', 'hunting technical bugs'), T('sprawdzaniem preferencji rynku przed projektem', 'checking market preferences before a project'), T('pisaniem fabuły', 'writing the story'), T('promocją gry', 'promoting the game')], T('Quality Assurance – zapewnienie jakości.', 'Quality Assurance.')),
        QZ(1, T('Co robisz, gdy tester gubi się w trakcie playtestu?', 'What do you do when a tester gets lost in a playtest?'), [T('nie podpowiadam, notuję gdzie i dlaczego', 'no hints – I note where and why'), T('od razu mówię, gdzie iść', 'I tell them where to go immediately'), T('przerywam test', 'I stop the test'), T('przejmuję pada', 'I take the controller')], T('Podpowiedź zniszczy cenną informację.', 'A hint destroys valuable information.')),
        ORD(1, T('Ułóż grupy testerów w kolejności zalecanej przez Gamebook.', 'Order tester groups as Gamebook recommends.'), [T('zespół (designerzy i developerzy)', 'the team (designers and developers)'), T('rodzina i znajomi', 'family and friends'), T('zapaleni (hardkorowi) gracze', 'hardcore players'), T('docelowa grupa odbiorców', 'the target audience')], T('Im bardziej dopracowana wersja, tym bardziej „obcy” tester.', 'The more polished the build, the more “outside” the tester.')),
        MATCH(2, T('Połącz grupę testerów z jej wadą.', 'Match the tester group with its drawback.'), [[T('zespół', 'the team'), T('są emocjonalnie związani z projektem', 'emotionally attached to the project')], [T('rodzina i znajomi', 'family and friends'), T('boją się szczerze skrytykować', 'afraid to criticise honestly')], [T('hardkorowi gracze', 'hardcore players'), T('mają gusta odległe od przeciętnego gracza', 'tastes far from the average player')], [T('grupa docelowa', 'target audience'), T('traktują prototyp jak gotowy produkt', 'treat a prototype as a finished product')]], T('Każda grupa ma też zalety – dlatego testujemy z wieloma.', 'Each group also has strengths – so test with many.')),
        CAT(2, T('Jaki to rodzaj testu?', 'Which kind of test is it?'), ['playtest', 'UX/UI', 'QA'], [[T('czy poziom 3 jest za trudny?', 'is level 3 too hard?'), 0], [T('czy jest dominująca strategia?', 'is there a dominant strategy?'), 0], [T('czy gracz znajduje przycisk ekwipunku?', 'can the player find the inventory button?'), 1], [T('czy ikony w menu są zrozumiałe?', 'are menu icons understandable?'), 1], [T('czy gra zawiesza się po 2 godzinach?', 'does the game crash after 2 hours?'), 2], [T('czy postać przenika przez ściany?', 'does the character clip through walls?'), 2]], T('Projekt, interfejs, technika.', 'Design, interface, tech.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Dobre pytanie testowe to „czy gra jest dobra?”.', 'A good test question is “is the game good?”.'), false], [T('Raport błędu powinien zawierać kroki do odtworzenia.', 'A bug report should include steps to reproduce.'), true], [T('Propozycja testera często kryje prawdziwy problem.', 'A tester’s suggestion often hides the real problem.'), true], [T('Testuje się dopiero gotową grę tuż przed premierą.', 'You test only the finished game right before launch.'), false]], T('Pytania mają być konkretne, a testy – wczesne i częste.', 'Questions must be specific, tests early and frequent.')),
        MS(2, T('Co musi zawierać dobry raport błędu?', 'What must a good bug report contain?'), [T('kroki do odtworzenia', 'steps to reproduce'), T('wynik oczekiwany i rzeczywisty', 'expected and actual result'), T('wersję gry i platformę', 'build and platform')], [T('opinię o grafice', 'an opinion on the art'), T('ocenę programisty', 'a judgement of the programmer')], T('Raport ma pomóc naprawić, nie ocenić ludzi.', 'A report helps fix, not judge people.')),
        NUM(3, T('Błąd wystąpił w 7 z 20 prób. Jaki to procent prób?', 'A bug appeared in 7 of 20 tries. What percentage is that?'), 35, T('7 ÷ 20 = 0,35 = 35%.', '7 ÷ 20 = 0.35 = 35%.'), { unit: '%' }),
        ERR(3, T('Raport błędu ma jedno bezużyteczne pole. Kliknij je.', 'A bug report has one useless field. Click it.'), [T('Tytuł: Gra zawiesza się po otwarciu mapy w trakcie dialogu', 'Title: The game freezes when opening the map during dialogue'), T('Kroki: 1. Rozpocznij rozmowę z kowalem. 2. Wciśnij M.', 'Steps: 1. Start talking to the smith. 2. Press M.'), T('Oczekiwany wynik: mapa otwiera się albo przycisk jest nieaktywny', 'Expected: the map opens or the key is disabled'), T('Rzeczywisty wynik: coś jest nie tak, gra jest jakaś dziwna', 'Actual: something is wrong, the game is kind of weird'), T('Wersja: build 0.7.1, PC', 'Build: 0.7.1, PC')], 3, T('„Coś jest nie tak” nie mówi, co dokładnie się dzieje.', '“Something is wrong” does not say what happens.'), { fix: T('„Rzeczywisty wynik: obraz się zatrzymuje, dźwięk gra dalej, trzeba zamknąć grę”.', '“Actual: the image freezes, sound continues, the game must be killed”.') }),
        PROJ(3, T('Zaplanuj <b>playtest</b> swojej gry (albo dowolnej prostej gry) według 5 pytań.', 'Plan a <b>playtest</b> of your game (or any simple game) using the 5 questions.'), [[T('Po co? – 3 konkretne pytania badawcze', 'Why? – 3 specific research questions'), 20, ''], [T('Z kim, gdzie i którą wersję testujesz?', 'With whom, where and which build?'), 15, ''], [T('Jak? – instrukcja dla testera i pytania po teście', 'How? – tester briefing and post-test questions'), 25, '']], [T('Żadne pytanie nie brzmi „czy gra jest dobra?”.', 'No question is “is the game good?”.'), T('W trakcie testu nie podpowiadam.', 'I give no hints during the test.'), T('Wiem, jak zanotuję wyniki.', 'I know how I will record results.')]),
      ],
    }),
  ],
});

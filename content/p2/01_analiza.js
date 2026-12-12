// P2 · 1: Analiza projektu gry (Minecraft, Vampire Survivors, Portal); pętla rozgrywki; balansowanie mechanik
CH({
  id: 'analiza', icon: { neutral: '🔬', archeolog: '🔍', astronauta: '🔭', cukiernik: '🔬' },
  name: { neutral: T('Rozbiór gry, pętle i balans', 'Teardown, loops and balance'), archeolog: T('Badanie znaleziska', 'Studying the find'), astronauta: T('Analiza danych z sondy', 'Probe data analysis'), cukiernik: T('Degustacja konkurencji', 'Tasting the competition') },
  topic: T('Rozkładanie gotowej gry na mechaniki: MDA, tetrada Schella, czasowniki gracza, cele, zasoby; analiza Minecrafta, Vampire Survivors i Portalu; pętle i łuki, anatomia wyboru, pętla mikro i makro; balans: uczciwość, strategie dominujące, kamień–papier–nożyce, sprzężenia zwrotne, krzywa trudności, liczenie DPS i TTK', 'Breaking a game into mechanics: MDA, Schell’s tetrad, player verbs, goals, resources; analysing Minecraft, Vampire Survivors and Portal; loops and arcs, the anatomy of choice, micro and macro loops; balance: fairness, dominant strategies, rock–paper–scissors, feedback loops, difficulty curves, DPS and TTK'),
  ek: ['2.1', '2.2', '2.3'],
  lessons: [
    LES('analiza', T('Analiza projektu gry – rozkładanie gotowej gry na mechaniki', 'Game analysis – breaking a finished game into mechanics'), {
      theory: T(`
${KAPI('Projektant uczy się, grając… ale grając <b>z notesem</b>. Dziś rozbierzemy trzy słynne gry na części jak zegarek: sprawdzimy, co gracz robi, po co, i dlaczego to tak wciąga.')}
<h2>Narzędzia analizy</h2>
${CARDS([
  ['🔺', 'Tetrada Schella', 'Cztery filary: <b>mechanika</b>, <b>opowieść</b>, <b>estetyka</b>, <b>technologia</b>. Słaby jeden filar – chwieje się cała gra.'],
  ['🧭', 'MDA', 'Mechanika → dynamika → estetyka (doświadczenie). Gracz widzi je w odwrotnej kolejności.'],
  ['🏃', 'Czasowniki gracza', 'Co gracz <b>robi</b>? Kopie, buduje, strzela, przesuwa, rozmawia… To serce analizy.'],
  ['🎯', 'Cele i zasoby', 'Co gracz chce osiągnąć i czym zarządza (czas, życie, materiały, amunicja)?'],
], 2)}
<h2>Rozbiór trzech gier</h2>
${TABLE(['', '⛏️ Minecraft', '🧛 Vampire Survivors', '🌀 Portal'], [
  ['Czasowniki', 'kop, zbieraj, craftuj, buduj, walcz', 'poruszaj się (atak jest automatyczny), zbieraj, wybieraj ulepszenia', 'strzelaj portalami, przenoś kostki, skacz'],
  ['Cel', 'własny: przetrwaj, zbuduj, odkryj (plus opcjonalny Smok Kresu)', 'przeżyj 30 minut, odblokuj postacie i bronie', 'przejdź komnatę testową, ucieknij z laboratorium'],
  ['Główna pętla', 'zbieraj → craftuj → buduj → przetrwaj noc', 'przeżyj falę → zbierz kryształy → awans → wybierz ulepszenie', 'zobacz zagadkę → pomyśl → wypróbuj → „aha!”'],
  ['Zasoby', 'bloki, narzędzia, jedzenie, zdrowie, czas dnia', 'zdrowie, doświadczenie, złoto między rozgrywkami', 'portale (2), kostki, czas reakcji'],
  ['Dynamika', 'emergencja, ogromna kreatywność graczy', 'eskalacja: z garstki wrogów do tysięcy, poczucie mocy', 'stopniowe łączenie elementów, nauka bez słów'],
  ['Estetyka (MDA)', 'ekspresja, odkrywanie, przetrwanie', 'wyzwanie, przyjemność ze wzrostu siły', 'wyzwanie, odkrywanie, humor narracji'],
])}
<h2>Jak przeprowadzić własną analizę?</h2>
${STEPS([
  ['🎮', 'Zagraj świadomie', 'Notuj: co robisz, co czujesz, kiedy się nudzisz, kiedy nie możesz przestać.'],
  ['🧩', 'Wypisz elementy', 'Obiekty, ich atrybuty i stany, zasady, cele, zasoby, warunki wygranej i przegranej.'],
  ['🔁', 'Znajdź pętle', 'Co powtarzasz co kilka sekund, minut, godzin?'],
  ['📈', 'Opisz progresję', 'Jak zmienia się trudność i możliwości gracza w czasie?'],
  ['💬', 'Oceń i wyciągnij wnioski', 'Co działa i dlaczego? Co zrobiłbyś inaczej? Czego możesz się nauczyć do własnej gry?'],
])}
${DEMO('juice')}
${TIP('Analizując, oddzielaj <b>opis</b> („wrogów przybywa co minutę”) od <b>oceny</b> („to buduje napięcie”). Zawsze podawaj przykład z gry.')}
${KEY('Analiza gry to rozbiór na <b>czasowniki, cele, zasoby, pętle i progresję</b> oraz zrozumienie, jakie <b>doświadczenie</b> z nich powstaje. To najszybszy sposób, by uczyć się od najlepszych.')}
${SRC(`${T3G}, rozdz. 4.1 (tetrada Schella, MDA); ${GB1}, rozdz. 8 „Gry jako systemy”, 9 „Od MDA do DDE” i 13 „Mechaniki gry”; ${GB1Z} – ćwiczenia analityczne.`)}`,
      `${KAPI('A designer learns by playing… but playing <b>with a notebook</b>. Today we take three famous games apart like a watch: what the player does, why, and why it is so gripping.')}
<h2>Analysis tools</h2>
${CARDS([
  ['🔺', 'Schell’s tetrad', 'Four pillars: <b>mechanics</b>, <b>story</b>, <b>aesthetics</b>, <b>technology</b>. One weak pillar and the whole game wobbles.'],
  ['🧭', 'MDA', 'Mechanics → dynamics → aesthetics (experience). Players see them in reverse order.'],
  ['🏃', 'Player verbs', 'What does the player <b>do</b>? Dig, build, shoot, push, talk… The heart of the analysis.'],
  ['🎯', 'Goals and resources', 'What does the player want and what do they manage (time, health, materials, ammo)?'],
], 2)}
<h2>Three games taken apart</h2>
${TABLE(['', '⛏️ Minecraft', '🧛 Vampire Survivors', '🌀 Portal'], [
  ['Verbs', 'dig, gather, craft, build, fight', 'move (attacks are automatic), collect, pick upgrades', 'shoot portals, carry cubes, jump'],
  ['Goal', 'self-set: survive, build, explore (plus the optional Ender Dragon)', 'survive 30 minutes, unlock characters and weapons', 'clear the test chamber, escape the lab'],
  ['Core loop', 'gather → craft → build → survive the night', 'survive a wave → collect gems → level up → pick an upgrade', 'see the puzzle → think → try → “aha!”'],
  ['Resources', 'blocks, tools, food, health, time of day', 'health, experience, gold between runs', 'portals (2), cubes, reaction time'],
  ['Dynamics', 'emergence, huge player creativity', 'escalation: from a few enemies to thousands, a sense of power', 'gradually combining elements, wordless teaching'],
  ['Aesthetics (MDA)', 'expression, discovery, survival', 'challenge, the joy of growing power', 'challenge, discovery, narrative humour'],
])}
<h2>How to run your own analysis?</h2>
${STEPS([
  ['🎮', 'Play consciously', 'Note what you do, what you feel, when you are bored, when you cannot stop.'],
  ['🧩', 'List the elements', 'Objects, attributes and states, rules, goals, resources, win and lose conditions.'],
  ['🔁', 'Find the loops', 'What do you repeat every few seconds, minutes, hours?'],
  ['📈', 'Describe progression', 'How do difficulty and player abilities change over time?'],
  ['💬', 'Evaluate and conclude', 'What works and why? What would you change? What can you learn for your game?'],
])}
${DEMO('juice')}
${TIP('When analysing, separate <b>description</b> (“enemies multiply every minute”) from <b>evaluation</b> (“this builds tension”). Always give an example from the game.')}
${KEY('Game analysis breaks a game into <b>verbs, goals, resources, loops and progression</b> and explains the <b>experience</b> they create. It is the fastest way to learn from the best.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 4.1; Gamebook. Theoria – Textbook 1, ch. 8, 9 and 13; Gamebook. Theoria – Workbook 1.')}`),
      tasks: [
        QZ(1, T('Jakie cztery filary ma tetrada Schella?', 'What are the four pillars of Schell’s tetrad?'), [T('mechanika, opowieść, estetyka, technologia', 'mechanics, story, aesthetics, technology'), T('grafika, dźwięk, kod, marketing', 'art, sound, code, marketing'), T('cel, zasady, wynik, gracz', 'goal, rules, outcome, player'), T('PC, konsola, telefon, VR', 'PC, console, phone, VR')], T('Jesse Schell, „The Art of Game Design”.', 'Jesse Schell, “The Art of Game Design”.')),
        QZ(1, T('Który czasownik jest główny w „Vampire Survivors”?', 'Which verb is central in “Vampire Survivors”?'), [T('poruszanie się (atak dzieje się sam)', 'moving (attacks happen automatically)'), T('celowanie i strzelanie ręcznie', 'manual aiming and shooting'), T('budowanie', 'building'), T('rozmawianie', 'talking')], T('Prosty czasownik, cała głębia w wyborze ulepszeń.', 'A simple verb; depth lies in upgrade choices.')),
        MATCH(1, T('Połącz grę z jej główną pętlą.', 'Match the game with its core loop.'), [['Minecraft', T('zbieraj → craftuj → buduj → przetrwaj noc', 'gather → craft → build → survive the night')], ['Vampire Survivors', T('przeżyj falę → zbierz kryształy → awansuj → ulepsz', 'survive a wave → collect gems → level up → upgrade')], ['Portal', T('zobacz zagadkę → pomyśl → wypróbuj → „aha!”', 'see the puzzle → think → try → “aha!”')]], T('Każda gra ma inny rytm.', 'Each game has a different rhythm.')),
        CAT(2, T('Opis czy ocena w analizie gry?', 'Description or evaluation in a game analysis?'), [T('opis', 'description'), T('ocena', 'evaluation')], [[T('co minutę pojawia się nowa fala wrogów', 'a new wave of enemies appears every minute'), 0], [T('gracz ma dwa portale naraz', 'the player has two portals at once'), 0], [T('noc w Minecrafcie trwa ok. 7 minut', 'night in Minecraft lasts about 7 minutes'), 0], [T('rosnąca liczba wrogów świetnie buduje napięcie', 'the growing number of enemies builds tension brilliantly'), 1], [T('humor narratorki łagodzi frustrację', 'the narrator’s humour eases frustration'), 1]], T('Najpierw fakty, potem wnioski.', 'Facts first, then conclusions.')),
        ORD(2, T('Ułóż kroki analizy gry.', 'Order the game analysis steps.'), [T('zagraj świadomie i notuj', 'play consciously and take notes'), T('wypisz elementy i zasady', 'list elements and rules'), T('znajdź pętle', 'find the loops'), T('opisz progresję', 'describe progression'), T('oceń i wyciągnij wnioski', 'evaluate and conclude')], T('Od obserwacji do wniosków.', 'From observation to conclusions.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('W Minecrafcie gracz w dużej mierze sam wyznacza sobie cele.', 'In Minecraft the player largely sets their own goals.'), true], [T('Portal uczy nowych elementów głównie długimi tekstami.', 'Portal teaches new elements mainly with long texts.'), false], [T('W Vampire Survivors liczba wrogów rośnie z czasem.', 'In Vampire Survivors the enemy count grows over time.'), true], [T('Analiza gry to tylko opisanie grafiki.', 'Game analysis just describes the graphics.'), false]], T('Analiza obejmuje mechanikę, dynamikę i doświadczenie.', 'Analysis covers mechanics, dynamics and experience.')),
        MS(2, T('Które elementy to <b>zasoby</b>, którymi gracz zarządza w Minecrafcie?', 'Which are <b>resources</b> the player manages in Minecraft?'), [T('bloki i materiały', 'blocks and materials'), T('jedzenie', 'food'), T('zdrowie', 'health'), T('wytrzymałość narzędzi', 'tool durability')], [T('liczba kafelków w menu opcji', 'the number of tiles in the options menu')], T('Zasoby ograniczają i napędzają decyzje.', 'Resources limit and drive decisions.')),
        FILL(3, T('Uzupełnij analizę MDA „Vampire Survivors”.', 'Complete the MDA analysis of “Vampire Survivors”.'), T('Mechanika: atak jest __{automatyczny}__, a gracz wybiera ulepszenia. Dynamika: liczba wrogów stale __{rośnie|||wzrasta}__. Estetyka: przyjemność ze wzrostu __{siły|||mocy}__.', 'Mechanics: attacks are __{automatic}__ and the player picks upgrades. Dynamics: the enemy count keeps __{growing|||increasing|||rising}__. Aesthetics: the joy of growing __{power|||strength}__.'), T('Prosta mechanika → eskalacja → poczucie mocy.', 'Simple mechanics → escalation → a power fantasy.')),
        ERR(3, T('Analiza „Portalu” ma jeden błąd rzeczowy. Kliknij go.', 'An analysis of “Portal” has one factual error. Click it.'), [T('Czasowniki: strzelanie portalami, przenoszenie kostek, skakanie', 'Verbs: shooting portals, carrying cubes, jumping'), T('Pętla: zobacz zagadkę → pomyśl → wypróbuj → „aha!”', 'Loop: see the puzzle → think → try → “aha!”'), T('Nauka: nowe elementy pojawiają się stopniowo w kolejnych komnatach', 'Teaching: new elements appear gradually in later chambers'), T('Zasoby: gracz może postawić naraz dowolnie wiele portali', 'Resources: the player can place any number of portals at once'), T('Estetyka: wyzwanie, odkrywanie i humor', 'Aesthetics: challenge, discovery and humour')], 3, T('W Portalu działają naraz tylko dwa portale – to kluczowe ograniczenie zagadek.', 'Portal allows only two portals at once – the key puzzle constraint.'), { fix: T('„Zasoby: dwa portale naraz (wejście i wyjście), kostki, przyciski”.', '“Resources: two portals at once (in and out), cubes, buttons”.') }),
        PROJ(3, T('Wybierz grę, w którą grasz, i przeprowadź jej <b>rozbiór na mechaniki</b>.', 'Pick a game you play and do a <b>mechanics teardown</b>.'), [[T('Czasowniki gracza i cel gry', 'Player verbs and the goal'), 15, ''], [T('Główna pętla i zasoby', 'Core loop and resources'), 20, ''], [T('Mechanika → dynamika → estetyka (MDA) na jednym przykładzie', 'Mechanics → dynamics → aesthetics (MDA) on one example'), 20, ''], [T('Czego nauczysz się z tej gry do własnego projektu?', 'What will you take for your own project?'), 12, '']], [T('Oddzieliłem/am opis od oceny.', 'I separated description from evaluation.'), T('Każda teza ma przykład z gry.', 'Every claim has an example from the game.')]),
      ],
    }),
    LES('petla', T('Projektowanie pętli rozgrywki (Core Gameplay Loop)', 'Designing the core gameplay loop'), {
      theory: T(`
${KAPI('Pętla rozgrywki to <b>serce gry</b>: to, co gracz robi w kółko – i co sprawia, że chce zrobić to jeszcze raz. Dziś nauczysz się ją projektować świadomie.')}
<h2>Anatomia wyboru</h2>
<p>Salen i Zimmerman opisali każdy wybór w grze pięcioma pytaniami: <b>co się działo przed wyborem?</b> → <b>jak gra przedstawiła możliwości?</b> → <b>jak gracz zamanifestował wybór?</b> → <b>jaki był rezultat?</b> → <b>jak gra pokazała ten rezultat?</b> Po informacji zwrotnej gracz aktualizuje swój obraz gry i… wybiera znowu. To jest <b>pętla</b>.</p>
${CYCLE(['obraz gry w głowie', 'wybór akcji', 'działanie', 'reakcja gry', 'feedback'], 'Pętla decyzji')}
<h2>Pętle i łuki</h2>
${VS([T('Pętla', 'Loop'), ['cykl powtarzany wiele razy', 'gracz uczy się przez działanie', 'np. walka, zbieranie, budowanie']], [T('Łuk', 'Arc'), ['sekwencja przechodzona raz (lub rzadko)', 'prowadzi od początku do końca', 'np. fabuła, tutorial, zagadka z jednym rozwiązaniem']])}
<h2>Pętle na różnych skalach</h2>
${TABLE(['Pętla', 'Czas', 'Przykład (gra o kapibarze-ogrodniczce)'], [
  ['<b>mikro</b> (chwila do chwili)', 'sekundy', 'podlej grządkę → roślina rośnie → zbierz'],
  ['<b>główna</b> (core loop)', 'minuty', 'zbierz plony → sprzedaj → kup nasiona i narzędzia → sadź'],
  ['<b>meta</b> (makro)', 'godziny i dni', 'rozbuduj ogród → odblokuj nowe tereny i rośliny → zmieniaj strategię'],
])}
<h2>Jak zaprojektować dobrą pętlę?</h2>
${STEPS([
  ['🏃', 'Satysfakcjonujący czasownik', 'Sama czynność musi być przyjemna (game feel!).'],
  ['🎁', 'Nagroda, która coś zmienia', 'Wynik pętli daje nowe możliwości, a nie tylko liczbę.'],
  ['🔗', 'Wyjście = wejście', 'To, co zdobywasz w pętli, napędza kolejny obrót (zasoby, umiejętności).'],
  ['🎚️', 'Rosnące wyzwanie', 'Każdy obrót jest trochę trudniejszy lub ciekawszy.'],
  ['🌱', 'Nowe decyzje', 'Pętla nie może być bezmyślna – w każdym obrocie jest wybór.'],
])}
${DEMO('loops')}
${WARN('Pętla „grindu” – powtarzanie bez nowych decyzji i bez zmiany – szybko nudzi. Jeśli gracz robi to samo, a nic się nie zmienia, pętla jest zepsuta.')}
${KEY('Pętla to cykl <b>decyzja → działanie → feedback → nowa decyzja</b>. Dobre gry łączą pętle mikro, główną i meta, a wynik każdej pętli napędza następną.')}
${SRC(`${GB1}, rozdz. 11 „Gry jako systemy interaktywne: pętle, łuki, anatomia wyboru…” (za: K. Salen, E. Zimmerman, „Rules of Play”, i C. Crawford); ${GB1}, rozdz. 25 (pętla, łuk).`)}`,
      `${KAPI('The core loop is <b>the heart of a game</b>: what players do over and over – and what makes them want to do it again. Today you will learn to design it deliberately.')}
<h2>The anatomy of choice</h2>
<p>Salen and Zimmerman described every game choice with five questions: <b>what happened before the choice?</b> → <b>how were the options presented?</b> → <b>how did the player express the choice?</b> → <b>what was the result?</b> → <b>how was the result shown?</b> After the feedback, the player updates their mental model and… chooses again. That is a <b>loop</b>.</p>
${CYCLE(['mental model', 'choose an action', 'act', 'game reacts', 'feedback'], 'Decision loop')}
<h2>Loops and arcs</h2>
${VS(['Loop', ['a cycle repeated many times', 'players learn by doing', 'e.g. combat, gathering, building']], ['Arc', ['a sequence passed once (or rarely)', 'leads from start to end', 'e.g. a story, a tutorial, a single-solution puzzle']])}
<h2>Loops at different scales</h2>
${TABLE(['Loop', 'Time', 'Example (a capybara gardener game)'], [
  ['<b>micro</b> (moment to moment)', 'seconds', 'water a bed → the plant grows → harvest'],
  ['<b>core</b> loop', 'minutes', 'harvest → sell → buy seeds and tools → plant'],
  ['<b>meta</b> (macro)', 'hours and days', 'expand the garden → unlock new areas and plants → change strategy'],
])}
<h2>How to design a good loop?</h2>
${STEPS([
  ['🏃', 'A satisfying verb', 'The action itself must feel good (game feel!).'],
  ['🎁', 'A reward that changes something', 'The loop’s output gives new options, not just a number.'],
  ['🔗', 'Output = input', 'What you gain powers the next turn (resources, skills).'],
  ['🎚️', 'Rising challenge', 'Each turn is a bit harder or more interesting.'],
  ['🌱', 'New decisions', 'The loop must not be mindless – each turn has a choice.'],
])}
${DEMO('loops')}
${WARN('A “grind” loop – repetition without new decisions or change – bores quickly. If players do the same and nothing changes, the loop is broken.')}
${KEY('A loop is a cycle of <b>decision → action → feedback → new decision</b>. Good games link micro, core and meta loops, and each loop’s output powers the next.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 11 (after K. Salen, E. Zimmerman, “Rules of Play”, and C. Crawford) and ch. 25.')}`),
      tasks: [
        QZ(1, T('Czym różni się <b>pętla</b> od <b>łuku</b>?', 'How does a <b>loop</b> differ from an <b>arc</b>?'), [T('pętlę powtarza się wiele razy, łuk przechodzi się raz', 'a loop repeats many times, an arc is passed once'), T('łuk jest zawsze dłuższy', 'an arc is always longer'), T('to synonimy', 'they are synonyms'), T('pętla dotyczy tylko fabuły', 'a loop concerns only the story')], T('Pętle uczą przez powtarzanie, łuki prowadzą do końca.', 'Loops teach by repetition, arcs lead to an end.')),
        ORD(1, T('Ułóż pytania „anatomii wyboru” w kolejności.', 'Order the “anatomy of choice” questions.'), [T('co działo się przed wyborem?', 'what happened before the choice?'), T('jak gra przedstawiła możliwości?', 'how were the options presented?'), T('jak gracz zamanifestował wybór?', 'how did the player express the choice?'), T('jaki był rezultat?', 'what was the result?'), T('jak gra pokazała rezultat?', 'how was the result shown?')], T('Salen i Zimmerman, „Rules of Play”.', 'Salen and Zimmerman, “Rules of Play”.')),
        CAT(1, T('Pętla czy łuk?', 'Loop or arc?'), [T('pętla', 'loop'), T('łuk', 'arc')], [[T('walka z kolejnymi falami wrogów', 'fighting waves of enemies'), 0], [T('zbieranie i sprzedawanie plonów', 'harvesting and selling crops'), 0], [T('tutorial na początku gry', 'the opening tutorial'), 1], [T('główna linia fabularna', 'the main story line'), 1], [T('zagadka z jednym rozwiązaniem', 'a puzzle with one solution'), 1]], T('Powtarzane vs przechodzone raz.', 'Repeated vs passed once.')),
        CAT(2, T('Pętla mikro, główna czy meta?', 'Micro, core or meta loop?'), [T('mikro', 'micro'), T('główna', 'core'), 'meta'], [[T('celuj → strzel → trafienie', 'aim → shoot → hit'), 0], [T('podlej grządkę → zbierz', 'water → harvest'), 0], [T('misja → łup → ulepszenie → misja', 'mission → loot → upgrade → mission'), 1], [T('sezon → nowa liga → nowe cele', 'season → new league → new goals'), 2], [T('rozbudowa bazy przez wiele dni', 'expanding the base over many days'), 2]], T('Sekundy, minuty, dni.', 'Seconds, minutes, days.')),
        MS(2, T('Które cechy ma dobra pętla rozgrywki?', 'Which features does a good core loop have?'), [T('przyjemna sama czynność', 'an enjoyable action'), T('nagroda daje nowe możliwości', 'the reward gives new options'), T('wynik pętli napędza kolejny obrót', 'the output powers the next turn'), T('w każdym obrocie jest decyzja', 'each turn includes a decision')], [T('identyczne powtórzenia bez zmian przez godziny', 'identical repetitions for hours')], T('Bez zmian i decyzji pętla staje się grindem.', 'Without change and decisions a loop becomes grind.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Feedback zamyka pętlę decyzji.', 'Feedback closes the decision loop.'), true], [T('Grind to powtarzanie bez nowych decyzji i zmian.', 'Grind is repetition without new decisions or change.'), true], [T('Pętla meta trwa zwykle kilka sekund.', 'A meta loop usually lasts a few seconds.'), false], [T('Gra może mieć tylko jedną pętlę.', 'A game can have only one loop.'), false]], T('Gry łączą wiele pętli na różnych skalach.', 'Games link many loops at different scales.')),
        ORD(2, T('Ułóż główną pętlę gry o kapibarze-ogrodniczce.', 'Order the core loop of the capybara gardener game.'), [T('zbierz plony', 'harvest crops'), T('sprzedaj na targu', 'sell at the market'), T('kup nasiona i narzędzia', 'buy seeds and tools'), T('posadź i podlewaj', 'plant and water')], T('Wyjście (pieniądze) staje się wejściem (nasiona).', 'Output (money) becomes input (seeds).')),
        ERR(3, T('Projekt pętli ma jeden słaby element. Kliknij go.', 'A loop design has one weak element. Click it.'), [T('Czasownik: łowienie ryb z krótką mini-grą zręcznościową', 'Verb: fishing with a short dexterity mini-game'), T('Nagroda: ryby różnej rzadkości do kolekcji i sprzedaży', 'Reward: fish of varying rarity to collect and sell'), T('Wyjście → wejście: pieniądze na lepsze wędki i nowe łowiska', 'Output → input: money for better rods and new spots'), T('Wyzwanie: zawsze ta sama ryba, ta sama trudność, przez całą grę', 'Challenge: always the same fish and difficulty all game'), T('Decyzja: gdzie łowić i jaką przynętę wybrać', 'Decision: where to fish and which bait to pick')], 3, T('Brak rosnącego wyzwania zamienia pętlę w grind.', 'No rising challenge turns the loop into grind.'), { fix: T('„Wyzwanie: nowe łowiska mają rzadsze, trudniejsze ryby i zmienną pogodę”.', '“Challenge: new spots have rarer, harder fish and changing weather”.') }),
        QZ(3, T('Gracze mówią, że po godzinie gra jest „bez sensu”, bo nagrody to tylko rosnący licznik punktów. Co poprawić w pętli?', 'Players say after an hour the game feels “pointless” as rewards are just a growing score. What to fix?'), [T('nagrody powinny dawać nowe możliwości i decyzje', 'rewards should give new options and decisions'), T('dodać więcej zer do licznika', 'add more zeros to the counter'), T('skrócić grę do 5 minut', 'cut the game to 5 minutes'), T('usunąć nagrody', 'remove rewards')], T('Nagroda musi zmieniać rozgrywkę.', 'A reward must change gameplay.')),
        PROJ(3, T('Zaprojektuj <b>trzy pętle</b> (mikro, główną, meta) dla swojej gry.', 'Design <b>three loops</b> (micro, core, meta) for your game.'), [[T('Pętla mikro – czasownik i natychmiastowy feedback', 'Micro loop – verb and instant feedback'), 12, ''], [T('Pętla główna – 4–5 kroków, wyjście jest wejściem', 'Core loop – 4–5 steps, output is input'), 20, ''], [T('Pętla meta – co zmienia się przez godziny gry?', 'Meta loop – what changes over hours of play?'), 15, ''], [T('Gdzie w pętli głównej gracz podejmuje decyzję?', 'Where in the core loop does the player decide?'), 10, '']], [T('Pętle są ze sobą połączone.', 'The loops are linked.'), T('Nagrody dają nowe możliwości.', 'Rewards give new options.'), T('Wyzwanie rośnie z czasem.', 'Challenge grows over time.')]),
      ],
    }),
    LES('balans', T('Balansowanie mechanik – jak sprawić, by gra była uczciwa i angażująca', 'Balancing mechanics – making a game fair and engaging'), {
      theory: T(`
${KAPI('Balans to sztuka sprawiania, by <b>każdy wybór miał sens</b>, a gra była uczciwa – ani za łatwa, ani za trudna. Zbalansuj pojedynek rycerza i łotrzyka w demo!')}
<h2>Co znaczy „zbalansowana”?</h2>
<ul>
<li><b>Uczciwość</b> – zwycięstwo zależy od decyzji i umiejętności, nie od przypadku czy portfela.</li>
<li><b>Brak strategii dominującej</b> – nie ma jednej opcji, która zawsze wygrywa (wtedy inne są martwe).</li>
<li><b>Znaczące wybory</b> – różne opcje mają różne zalety i wady.</li>
<li><b>Odpowiednia trudność</b> – wyzwanie rośnie razem z umiejętnościami gracza (flow).</li>
</ul>
${DEMO('duel')}
<h2>Narzędzia balansu</h2>
${CARDS([
  ['✊', 'Kamień–papier–nożyce', 'Relacje nieprzechodnie: łucznik > piechota > kawaleria > łucznik. Każda jednostka ma kontrę.'],
  ['⚖️', 'Symetria i asymetria', 'Symetria: wszyscy mają to samo (szachy). Asymetria: różne frakcje, ale równe szanse – trudniejsza, ciekawsza.'],
  ['🧮', 'Liczby: DPS i TTK', 'Obrażenia na sekundę i czas potrzebny do pokonania wroga – porównuj, zamiast zgadywać.'],
  ['💰', 'Krzywa kosztów', 'Silniejsza rzecz powinna kosztować więcej (zasoby, czas, ryzyko).'],
  ['🔁', 'Sprzężenia zwrotne', 'Dodatnie: wygrywający staje się silniejszy (szybkie zakończenie). Ujemne: przegrywający dostaje pomoc (np. lepsze bonusy dla ostatnich w wyścigach).'],
  ['📊', 'Dane z testów', 'Odsetek wygranych, wybierane postacie, miejsca porażek – balans to ciągła praca.'],
])}
<h2>Liczymy!</h2>
<p><b>DPS</b> = obrażenia × liczba ataków na sekundę. <b>Liczba ciosów</b> = zaokrąglone w górę (HP ÷ obrażenia). <b>TTK</b> ≈ (liczba ciosów − 1) ÷ ataki na sekundę.</p>
<p>Przykład: miecz 20 obrażeń, 1 atak/s; wróg 100 HP → 5 ciosów, TTK ≈ 4 s. Sztylet 8 obrażeń, 3 ataki/s → DPS 24 (więcej niż miecz, 20), ale 13 ciosów; TTK ≈ 4 s – wyrównane, choć zupełnie inne w odczuciu!</p>
${WARN('Balansuj jedną zmienną naraz i małymi krokami (np. ±10%). Duże zmiany wielu liczb jednocześnie sprawiają, że nie wiadomo, co zadziałało.')}
${KEY('Balans to <b>uczciwość, brak strategii dominujących i znaczące wybory</b>. Używaj liczb (DPS, TTK, koszty), relacji kamień–papier–nożyce i danych z testów – i zmieniaj po jednej rzeczy.')}
${SRC(`${GB1}, rozdz. 25 (balans) i 15 „Losowość w grach”; ${T3G}, rozdz. 7.1 (balance designer); ${GB1}, rozdz. 19 (flow).`)}`,
      `${KAPI('Balance is the art of making <b>every choice matter</b> and the game fair – neither too easy nor too hard. Balance a duel between a knight and a rogue in the demo!')}
<h2>What does “balanced” mean?</h2>
<ul>
<li><b>Fairness</b> – winning depends on decisions and skill, not luck or a wallet.</li>
<li><b>No dominant strategy</b> – no option always wins (otherwise the others are dead).</li>
<li><b>Meaningful choices</b> – options have different strengths and weaknesses.</li>
<li><b>Right difficulty</b> – challenge grows with player skill (flow).</li>
</ul>
${DEMO('duel')}
<h2>Balance tools</h2>
${CARDS([
  ['✊', 'Rock–paper–scissors', 'Intransitive relations: archers > infantry > cavalry > archers. Every unit has a counter.'],
  ['⚖️', 'Symmetry and asymmetry', 'Symmetry: everyone has the same (chess). Asymmetry: different factions, equal chances – harder and more interesting.'],
  ['🧮', 'Numbers: DPS and TTK', 'Damage per second and time to kill – compare instead of guessing.'],
  ['💰', 'Cost curve', 'A stronger thing should cost more (resources, time, risk).'],
  ['🔁', 'Feedback loops', 'Positive: the winner gets stronger (quick endings). Negative: the loser gets help (e.g. better items for last place in races).'],
  ['📊', 'Test data', 'Win rates, picked characters, where players fail – balance is ongoing work.'],
])}
<h2>Let’s calculate!</h2>
<p><b>DPS</b> = damage × attacks per second. <b>Hits needed</b> = round up (HP ÷ damage). <b>TTK</b> ≈ (hits − 1) ÷ attacks per second.</p>
<p>Example: a sword 20 damage, 1 attack/s; an enemy with 100 HP → 5 hits, TTK ≈ 4 s. A dagger 8 damage, 3 attacks/s → DPS 24 (more than the sword’s 20) but 13 hits; TTK ≈ 4 s – even, yet totally different in feel!</p>
${WARN('Balance one variable at a time in small steps (e.g. ±10%). Big changes to many numbers at once hide what worked.')}
${KEY('Balance means <b>fairness, no dominant strategies and meaningful choices</b>. Use numbers (DPS, TTK, costs), rock–paper–scissors relations and test data – and change one thing at a time.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 25 and 15; Turniej Trojgamiczny 2025/26 compendium, ch. 7.1; Gamebook. Theoria – Textbook 1, ch. 19.')}`),
      tasks: [
        QZ(1, T('Czym jest <b>strategia dominująca</b>?', 'What is a <b>dominant strategy</b>?'), [T('opcją, która zawsze wygrywa, przez co inne tracą sens', 'an option that always wins, making others pointless'), T('strategią dla najlepszych graczy', 'a strategy for top players'), T('trybem gry dla dwóch osób', 'a two-player mode'), T('rodzajem samouczka', 'a kind of tutorial')], T('Balans dąży do ich usuwania.', 'Balance aims to remove them.')),
        QZ(1, T('Co oznacza <b>DPS</b>?', 'What does <b>DPS</b> mean?'), [T('obrażenia na sekundę', 'damage per second'), T('liczba graczy na serwerze', 'players per server'), T('rozdzielczość ekranu', 'screen resolution'), T('czas ładowania', 'loading time')], T('Damage per second.', 'Damage per second.')),
        NUM(1, T('Broń zadaje 15 obrażeń i atakuje 2 razy na sekundę. Ile wynosi jej DPS?', 'A weapon deals 15 damage and attacks twice per second. What is its DPS?'), 30, T('15 × 2 = 30.', '15 × 2 = 30.')),
        NUM(2, T('Wróg ma 100 HP, broń zadaje 15 obrażeń na cios. Ile ciosów potrzeba, by go pokonać?', 'An enemy has 100 HP and a weapon deals 15 per hit. How many hits are needed?'), 7, T('100 ÷ 15 = 6,67 → zaokrąglamy w górę do 7.', '100 ÷ 15 = 6.67 → round up to 7.')),
        CAT(2, T('Sprzężenie zwrotne dodatnie czy ujemne?', 'Positive or negative feedback loop?'), [T('dodatnie (wygrywający silniejszy)', 'positive (winner stronger)'), T('ujemne (pomoc przegrywającym)', 'negative (helps those behind)')], [[T('w Monopoly bogaty gracz kupuje więcej i zarabia jeszcze więcej', 'in Monopoly the rich player buys more and earns even more'), 0], [T('w RTS zdobyty teren daje więcej surowców', 'in an RTS captured land gives more resources'), 0], [T('w wyścigach kartingowych ostatni dostają lepsze bonusy', 'in kart racing the last places get better items'), 1], [T('zespół przegrywający w MOBA dostaje więcej doświadczenia za pokonanie lidera', 'the losing MOBA team gets bonus XP for beating the leader'), 1]], T('Dodatnie przyspiesza koniec, ujemne wyrównuje szanse.', 'Positive speeds the ending, negative evens chances.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('W układzie kamień–papier–nożyce każda opcja ma kontrę.', 'In rock–paper–scissors every option has a counter.'), true], [T('Najlepiej zmieniać wiele liczb naraz o 50%.', 'It is best to change many numbers at once by 50%.'), false], [T('Asymetryczne frakcje mogą być zbalansowane.', 'Asymmetric factions can be balanced.'), true], [T('Silniejszy przedmiot powinien zazwyczaj kosztować mniej.', 'A stronger item should usually cost less.'), false]], T('Małe kroki, jedna zmienna, rosnące koszty.', 'Small steps, one variable, rising costs.')),
        MATCH(2, T('Uzupełnij relacje nieprzechodnie: kto wygrywa z kim?', 'Complete intransitive relations: who beats whom?'), [[T('łucznicy', 'archers'), T('piechota', 'infantry')], [T('piechota', 'infantry'), T('kawaleria', 'cavalry')], [T('kawaleria', 'cavalry'), T('łucznicy', 'archers')]], T('Każda jednostka wygrywa z jedną i przegrywa z inną.', 'Each unit beats one and loses to another.')),
        NUM(3, T('Rycerz ma 200 HP. Łotrzyk zadaje 12 obrażeń, ale rycerz ma 2 punkty pancerza (każdy cios −2). Łotrzyk atakuje 2 razy na sekundę. Po ilu sekundach (TTK) rycerz padnie? Liczba ciosów = w górę(HP ÷ obrażenia), TTK = (ciosy − 1) ÷ ataki/s.', 'A knight has 200 HP. A rogue deals 12 damage but the knight has 2 armour (each hit −2). The rogue attacks twice per second. After how many seconds (TTK) does the knight fall? Hits = ceil(HP ÷ damage), TTK = (hits − 1) ÷ attacks/s.'), 9.5, T('Obrażenia 12 − 2 = 10; ciosy = 200 ÷ 10 = 20; TTK = (20 − 1) ÷ 2 = 9,5 s.', 'Damage 12 − 2 = 10; hits = 200 ÷ 10 = 20; TTK = (20 − 1) ÷ 2 = 9.5 s.'), { dp: 1, unit: 's' }),
        ERR(3, T('Tabela broni w grze ma jedną broń łamiącą balans. Kliknij ją.', 'A weapon table has one balance-breaking weapon. Click it.'), [T('Miecz: 20 obrażeń, 1 atak/s, koszt 100 – DPS 20', 'Sword: 20 damage, 1 attack/s, cost 100 – DPS 20'), T('Sztylet: 8 obrażeń, 3 ataki/s, koszt 110 – DPS 24, krótki zasięg', 'Dagger: 8 damage, 3 attacks/s, cost 110 – DPS 24, short range'), T('Topór: 45 obrażeń, 0,5 ataku/s, koszt 120 – DPS 22,5, wolny', 'Axe: 45 damage, 0.5 attacks/s, cost 120 – DPS 22.5, slow'), T('Łuk z gwiazdką: 40 obrażeń, 3 ataki/s, koszt 50, duży zasięg', 'Star bow: 40 damage, 3 attacks/s, cost 50, long range'), T('Włócznia: 25 obrażeń, 0,9 ataku/s, koszt 105 – DPS 22,5, średni zasięg', 'Spear: 25 damage, 0.9 attacks/s, cost 105 – DPS 22.5, mid range')], 3, T('DPS 120 przy najniższym koszcie i największym zasięgu to strategia dominująca.', 'DPS 120 at the lowest cost and longest range is a dominant strategy.'), { fix: T('Np. 15 obrażeń, 1,4 ataku/s (DPS ok. 21), koszt 115 – zasięg rekompensuje niższe obrażenia.', 'E.g. 15 damage, 1.4 attacks/s (DPS ~21), cost 115 – range offsets lower damage.') }),
        PROJ(3, T('Zaprojektuj i zbalansuj <b>trzy klasy postaci</b> do gry akcji (możesz użyć demo „Pojedynek”).', 'Design and balance <b>three character classes</b> for an action game (you may use the Duel demo).'), [[T('Statystyki każdej klasy (HP, obrażenia, ataki/s, pancerz)', 'Each class’s stats (HP, damage, attacks/s, armour)'), 20, ''], [T('Obliczenia DPS i TTK dla par klas', 'DPS and TTK for class pairs'), 20, ''], [T('Relacje kontr (kto ma przewagę nad kim i dlaczego)', 'Counter relations (who beats whom and why)'), 15, '']], [T('Żadna klasa nie wygrywa ze wszystkimi.', 'No class beats all others.'), T('Każda klasa ma wyraźną mocną i słabą stronę.', 'Each class has a clear strength and weakness.'), T('Liczby sprawdziłem/am rachunkiem.', 'I verified the numbers by calculation.')]),
      ],
    }),
  ],
});

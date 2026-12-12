// P2 · 7: Osiągnięcia, misje i questy; analiza błędów projektowych w znanych grach (po 15 zadań)
CH({
  id: 'tresc', icon: { neutral: '📜', archeolog: '🗝️', astronauta: '🧭', cukiernik: '🎂' },
  name: { neutral: T('Questy i lekcje z cudzych błędów', 'Quests and lessons from others’ mistakes'), archeolog: T('Zlecenia i klątwy przeszłości', 'Commissions and curses of the past'), astronauta: T('Misje i katastrofy', 'Missions and disasters'), cukiernik: T('Zamówienia i zakalce', 'Orders and soggy bottoms') },
  topic: T('Osiągnięcia, misje i questy: typy zadań, struktura questa (zahaczenie, rozwój, zwrot, rozwiązanie), wybory i konsekwencje, dziennik zadań, rodzaje osiągnięć i ich wpływ na typy graczy; błędy projektowe w znanych grach: obietnice a rzeczywistość, premiera w złym stanie, ekonomia i płatności, zakończenia, uciążliwe misje – i jak twórcy je naprawiali', 'Achievements, missions and quests: task types, quest structure (hook, development, twist, resolution), choices and consequences, the quest log, achievement kinds and player types; design mistakes in famous games: promises vs reality, broken launches, economies and payments, endings, tedious missions – and how creators fixed them'),
  ek: ['2.1', '2.2', '1.3', '4.2'],
  lessons: [
    LES('questy', T('Projektowanie systemu osiągnięć, misji i questów', 'Designing achievement, mission and quest systems'), {
      theory: T(`
${KAPI('„Przynieś 10 wilczych skór” – nuda. „Wilki atakują wioskę, bo ktoś wypędził je z lasu… kto i dlaczego?” – przygoda! Mechanika ta sama, różnica w <b>projekcie zadania</b>.')}
<h2>Typy zadań</h2>
${TABLE(['Typ', 'Przykład', 'Ryzyko'], [
  ['przynieś (fetch)', 'zbierz 5 ziół', 'monotonia, „listonoszenie”'],
  ['pokonaj', 'wyeliminuj bandytów', 'powtarzalność'],
  ['eskorta', 'odprowadź kupca', 'frustracja przy głupim AI towarzysza'],
  ['eksploracja', 'odnajdź zaginioną świątynię', 'zgubienie się bez wskazówek'],
  ['zagadka / śledztwo', 'kto ukradł kielich?', 'utknięcie'],
  ['wybór moralny', 'oddać artefakt muzeum czy kolekcjonerowi?', 'fałszywe wybory bez konsekwencji'],
])}
<h2>Struktura dobrego questa</h2>
${STEPS([
  ['🎣', 'Zahaczenie', 'Powód, dla którego gracz chce pomóc: ciekawość, nagroda, emocje, postać.'],
  ['🛤️', 'Rozwój', 'Kolejne kroki, najlepiej różne mechaniki: rozmowa, eksploracja, walka.'],
  ['🌀', 'Zwrot akcji', 'Coś okazuje się inne, niż się wydawało.'],
  ['⚖️', 'Decyzja', 'Gracz wybiera – a wybór ma widoczne konsekwencje.'],
  ['🎁', 'Rozwiązanie i nagroda', 'Domknięcie historii i nagroda pasująca do wysiłku.'],
])}
<p>Przykład znany z polskiego gamedevu: zadania w serii o wiedźminie słyną z tego, że proste z pozoru zlecenie na potwora zamienia się w historię z trudnym wyborem, którego skutki widać później.</p>
<h2>Osiągnięcia</h2>
${CARDS([
  ['📈', 'Postęp', 'Ukończ rozdział 3 – potwierdzają drogę (prawie każdy je zdobywa).'],
  ['🎯', 'Umiejętność', 'Pokonaj bossa bez obrażeń – wyzwanie dla zdobywców.'],
  ['🗺️', 'Odkrycie', 'Znajdź ukrytą jaskinię – nagroda dla odkrywców.'],
  ['😂', 'Humor', 'Spadnij z tej samej skały 10 razy – zabawa z graczem.'],
  ['🤝', 'Społeczne', 'Ukończ misję z przyjacielem – dla społeczników.'],
  ['⚠️', 'Przegapialne', 'Do zdobycia tylko w jednym momencie – frustrują, używaj ostrożnie.'],
])}
${DEMO('bartle')}
<h2>Dziennik zadań</h2>
<ul>
<li>Zawsze wiadomo: <b>co zrobić, gdzie i dlaczego</b>.</li>
<li>Podział: główne / poboczne / ukończone; zaznaczanie aktywnego zadania.</li>
<li>Mapa ze znacznikiem – albo celowo opisowe wskazówki (dla gier eksploracyjnych).</li>
</ul>
${KEY('Quest to <b>mała opowieść z mechaniką</b>: zahaczenie, rozwój, zwrot, decyzja i nagroda. Różnicuj typy zadań, dawaj prawdziwe wybory, a osiągnięcia projektuj dla różnych typów graczy.')}
${SRC(`${GB1}, rozdz. 12 „Cel gry” (cele główne i poboczne), 5 (typologie graczy) i 16 (narracja); ${T3G}, rozdz. 7.4 (narrative designer).`)}`,
      `${KAPI('“Bring 10 wolf pelts” – boring. “Wolves attack the village because someone drove them from the forest… who and why?” – adventure! Same mechanic, the difference is in <b>quest design</b>.')}
<h2>Task types</h2>
${TABLE(['Type', 'Example', 'Risk'], [
  ['fetch', 'collect 5 herbs', 'monotony, “postman” quests'],
  ['defeat', 'eliminate the bandits', 'repetition'],
  ['escort', 'escort the merchant', 'frustration with a dumb companion AI'],
  ['exploration', 'find the lost temple', 'getting lost without clues'],
  ['puzzle / investigation', 'who stole the chalice?', 'getting stuck'],
  ['moral choice', 'give the artefact to a museum or a collector?', 'fake choices with no consequences'],
])}
<h2>Structure of a good quest</h2>
${STEPS([
  ['🎣', 'Hook', 'A reason the player wants to help: curiosity, a reward, emotions, a character.'],
  ['🛤️', 'Development', 'Next steps, ideally different mechanics: talking, exploring, fighting.'],
  ['🌀', 'Twist', 'Something turns out different than it seemed.'],
  ['⚖️', 'Decision', 'The player chooses – and the choice has visible consequences.'],
  ['🎁', 'Resolution and reward', 'Closing the story with a reward matching the effort.'],
])}
<p>An example from Polish game dev: the witcher series’ quests are famous for turning a seemingly simple monster contract into a story with a hard choice whose effects appear later.</p>
<h2>Achievements</h2>
${CARDS([
  ['📈', 'Progress', 'Finish chapter 3 – confirm the journey (almost everyone gets them).'],
  ['🎯', 'Skill', 'Beat the boss without taking damage – a challenge for achievers.'],
  ['🗺️', 'Discovery', 'Find the hidden cave – a reward for explorers.'],
  ['😂', 'Humour', 'Fall off the same rock 10 times – playing with the player.'],
  ['🤝', 'Social', 'Finish a mission with a friend – for socialisers.'],
  ['⚠️', 'Missable', 'Only available at one moment – frustrating, use carefully.'],
])}
${DEMO('bartle')}
<h2>The quest log</h2>
<ul>
<li>Always clear: <b>what to do, where and why</b>.</li>
<li>Split: main / side / completed; marking the active quest.</li>
<li>A map marker – or deliberately descriptive directions (for exploration games).</li>
</ul>
${KEY('A quest is <b>a small story with mechanics</b>: hook, development, twist, decision and reward. Vary task types, give real choices, and design achievements for different player types.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 12, 5 and 16; Turniej Trojgamiczny 2025/26 compendium, ch. 7.4.')}`),
      tasks: [
        ORD(1, T('Ułóż etapy dobrego questa.', 'Order the stages of a good quest.'), [T('zahaczenie', 'hook'), T('rozwój', 'development'), T('zwrot akcji', 'twist'), T('decyzja', 'decision'), T('rozwiązanie i nagroda', 'resolution and reward')], T('Mała opowieść z mechaniką.', 'A small story with mechanics.')),
        CAT(1, T('Jaki to typ zadania?', 'Which task type?'), [T('przynieś', 'fetch'), T('eskorta', 'escort'), T('śledztwo', 'investigation')], [[T('zbierz 5 grzybów dla babci', 'collect 5 mushrooms for granny'), 0], [T('dostarcz list do kowala', 'deliver a letter to the smith'), 0], [T('odprowadź karawanę przez przełęcz', 'escort a caravan through the pass'), 1], [T('ustal, kto zatruł studnię', 'find out who poisoned the well'), 2], [T('zbadaj ślady w spalonym młynie', 'examine clues in the burnt mill'), 2]], T('Różnorodność typów zapobiega monotonii.', 'Variety prevents monotony.')),
        MATCH(1, T('Połącz typ osiągnięcia z typem gracza, którego najbardziej ucieszy.', 'Match the achievement kind with the player type it pleases most.'), [[T('pokonaj bossa bez obrażeń', 'beat the boss without damage'), T('zdobywca', 'achiever')], [T('znajdź ukrytą jaskinię', 'find the hidden cave'), T('odkrywca', 'explorer')], [T('ukończ misję z przyjacielem', 'finish a mission with a friend'), T('społecznik', 'socialiser')]], T('Typologia Bartle’a w praktyce.', 'Bartle’s typology in practice.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('Osiągnięcia przegapialne mogą frustrować graczy.', 'Missable achievements can frustrate players.'), true], [T('Wybór bez żadnych konsekwencji to dobry wybór moralny.', 'A choice without consequences is a good moral choice.'), false], [T('Dziennik zadań powinien mówić, co, gdzie i dlaczego zrobić.', 'A quest log should say what, where and why.'), true]], T('Wybory muszą coś znaczyć.', 'Choices must matter.')),
        QZ(2, T('Jak najlepiej ulepszyć zadanie „Przynieś 10 wilczych skór”?', 'How best to improve “Bring 10 wolf pelts”?'), [T('dodać powód i zwrot: wilki ktoś wypędził z lasu – śledztwo i wybór, co zrobić ze sprawcą', 'add a reason and twist: someone drove the wolves out – an investigation and a choice about the culprit'), T('zmienić 10 skór na 20', 'change 10 pelts to 20'), T('podwoić nagrodę w złocie', 'double the gold reward'), T('dodać limit czasu', 'add a time limit')], T('Historia i decyzja zamieniają zadanie w przygodę.', 'Story and decision turn a task into an adventure.')),
        MS(2, T('Jak złagodzić typowe problemy misji eskortowych?', 'How to ease typical escort mission problems?'), [T('towarzysz porusza się w tempie gracza', 'the companion matches the player’s pace'), T('towarzysz sam unika niebezpieczeństw lub potrafi się bronić', 'the companion avoids danger or can defend itself'), T('punkty kontrolne w trakcie eskorty', 'checkpoints during the escort')], [T('towarzysz ginie od jednego ciosu i idzie prosto na wrogów', 'the companion dies in one hit and walks into enemies')], T('Eskorta nie może karać za błędy AI.', 'Escorts must not punish for AI mistakes.')),
        NUM(2, T('Osiągnięcie zdobyło 4% graczy. Ilu graczy na 2500 to jest?', '4% of players earned an achievement. How many out of 2500?'), 100, T('2500 × 0,04 = 100.', '2500 × 0.04 = 100.')),
        CAT(2, T('Element dziennika zadań – dobry czy zły?', 'Quest log element – good or bad?'), [T('dobry', 'good'), T('zły', 'bad')], [[T('podział na główne i poboczne', 'main/side split'), 0], [T('zaznaczenie aktywnego zadania na mapie', 'the active quest marked on the map'), 0], [T('opis „idź tam, gdzie trzeba”', 'description “go where you need to”'), 1], [T('ukończone zadania zmieszane z aktywnymi', 'finished quests mixed with active ones'), 1]], T('Dziennik ma porządkować, nie mylić.', 'The log should organise, not confuse.')),
        QZ(3, T('Wybór w queście: „oddać artefakt muzeum czy kolekcjonerowi”. Gracze mówią, że to bez znaczenia. Dlaczego?', 'A quest choice: “museum or collector”. Players say it does not matter. Why?'), [T('oba wybory dają tę samą nagrodę i nic się później nie zmienia', 'both give the same reward and nothing changes later'), T('wybór jest za trudny', 'the choice is too hard'), T('muzeum jest nudne', 'museums are boring'), T('kolekcjoner jest za bogaty', 'the collector is too rich')], T('Wybór bez konsekwencji to fałszywy wybór.', 'A choice without consequences is a fake choice.')),
        ERR(3, T('Projekt questa ma jeden słaby punkt. Kliknij go.', 'A quest design has one weak point. Click it.'), [T('Zahaczenie: dzieci znikają nocą z wioski', 'Hook: children vanish from the village at night'), T('Rozwój: rozmowy ze świadkami, ślady prowadzą do lasu', 'Development: witness talks, tracks lead to the forest'), T('Zwrot: dzieci same uciekają do opiekuńczego ducha drzewa', 'Twist: the children run away to a caring tree spirit'), T('Decyzja: niezależnie od wyboru zakończenie jest identyczne', 'Decision: whatever you choose, the ending is identical'), T('Nagroda: wdzięczność wioski i amulet ducha', 'Reward: the village’s gratitude and a spirit amulet')], 3, T('Decyzja bez konsekwencji niszczy sens wyboru.', 'A decision without consequences ruins the point of choosing.'), { fix: T('Różne zakończenia: duch zostaje i chroni wioskę albo odchodzi, a dzieci wracają do domu.', 'Different endings: the spirit stays and guards the village, or leaves and the children return home.') }),
        ORD(3, T('Ułóż osiągnięcia od zwykle najczęściej do najrzadziej zdobywanego.', 'Order achievements from usually most to least commonly earned.'), [T('ukończ samouczek', 'finish the tutorial'), T('ukończ rozdział 1', 'finish chapter 1'), T('znajdź wszystkie sekrety rozdziału 1', 'find all chapter 1 secrets'), T('ukończ grę na najwyższym poziomie trudności', 'finish on the highest difficulty')], T('Osiągnięcia postępu zdobywa prawie każdy, mistrzowskie – nieliczni.', 'Progress ones almost everyone, mastery ones few.')),
        NUM(3, T('Quest ma 4 kroki po 3 minuty i walkę finałową 5 minut. Ile minut trwa cały quest?', 'A quest has 4 steps of 3 minutes and a 5-minute final fight. How many minutes total?'), 17, T('4 × 3 + 5 = 17.', '4 × 3 + 5 = 17.'), { unit: 'min' }),
        MS(3, T('Które osiągnięcia lepiej przemyśleć lub usunąć?', 'Which achievements should be reconsidered or removed?'), [T('zabij 10 000 wrogów (wymusza wielogodzinny grind)', 'kill 10,000 enemies (forces hours of grind)'), T('przegapialne osiągnięcie bez ostrzeżenia w jedynym momencie gry', 'a missable achievement with no warning at a single moment')], [T('znajdź ukrytą jaskinię', 'find the hidden cave'), T('ukończ rozdział 2', 'finish chapter 2'), T('pokonaj bossa bez leczenia', 'beat the boss without healing')], T('Osiągnięcie ma cieszyć, nie zmuszać.', 'An achievement should delight, not force.')),
        TF(3, T('Prawda czy fałsz?', 'True or false?'), [[T('Dobre questy łączą różne mechaniki: rozmowę, eksplorację, walkę.', 'Good quests mix mechanics: talking, exploring, fighting.'), true], [T('Nagroda powinna pasować do włożonego wysiłku.', 'A reward should match the effort.'), true], [T('Humorystyczne osiągnięcia zawsze psują klimat każdej gry.', 'Humorous achievements always spoil every game’s mood.'), false]], T('Humor – z wyczuciem klimatu gry.', 'Humour – with a feel for the game’s mood.')),
        PROJ(3, T('Zaprojektuj <b>quest</b> i <b>3 osiągnięcia</b> do swojej gry.', 'Design a <b>quest</b> and <b>3 achievements</b> for your game.'), [[T('Quest: zahaczenie, rozwój, zwrot, decyzja, rozwiązanie', 'Quest: hook, development, twist, decision, resolution'), 40, ''], [T('Konsekwencje każdej opcji wyboru', 'Consequences of each choice option'), 15, ''], [T('3 osiągnięcia różnych rodzajów (dla różnych typów graczy)', '3 achievements of different kinds (for different player types)'), 15, '']], [T('Wybór ma widoczne konsekwencje.', 'The choice has visible consequences.'), T('Osiągnięcia nie wymuszają grindu.', 'Achievements do not force grind.')]),
      ],
    }),
    LES('bledy', T('Analiza błędów projektowych w znanych grach', 'Analysing design mistakes in famous games'), {
      theory: T(`
${KAPI('Najlepsi też się mylą – czasem spektakularnie. Analizując <b>cudze błędy</b>, uczysz się taniej niż na własnych. Ważne: oceniamy decyzje projektowe i procesy, a nie ludzi, którzy często pracowali pod ogromną presją.')}
<h2>Słynne przypadki</h2>
${TABLE(['Gra', 'Co poszło źle', 'Lekcja'], [
  ['E.T. the Extra-Terrestrial (Atari 2600, 1982)', 'gra powstała w ok. 5 tygodni; myląca rozgrywka z ciągłym wpadaniem do dołów; niesprzedane kartridże zakopano na wysypisku w Nowym Meksyku (wykopano je w 2014 r.)', 'zbyt krótki czas produkcji i brak testów zabijają nawet znaną markę'],
  ['Diablo III (2012)', 'dom aukcyjny za prawdziwe pieniądze sprawił, że łatwiej było kupić sprzęt niż go zdobyć – psuł pętlę łupu; zamknięty w 2014 r.', 'ekonomia i płatności mogą zniszczyć główną pętlę'],
  ['No Man’s Sky (2016)', 'na premierę brakowało funkcji, których gracze oczekiwali po zapowiedziach; ogromne rozczarowanie', 'nie obiecuj więcej, niż możesz dowieźć; wieloletnie darmowe aktualizacje odbudowały zaufanie'],
  ['Cyberpunk 2077 (2020)', 'premiera w złym stanie technicznym zwłaszcza na konsolach starszej generacji; gra czasowo zniknęła z PlayStation Store', 'testuj na najsłabszej platformie; nie wydawaj pod presją terminu; łatki i dodatek z 2023 r. pokazały drogę naprawy'],
  ['Star Wars Battlefront II (2017)', 'progresja powiązana ze skrzynkami z losową zawartością budziła zarzuty „płać, by wygrać”; mikropłatności czasowo wyłączono', 'monetyzacja nie może dotykać balansu rozgrywki'],
  ['Mass Effect 3 (2012)', 'zakończenie nie oddawało wyborów z całej trylogii – gracze protestowali; studio wydało darmowe rozszerzone zakończenie', 'obietnica konsekwencji wyborów to kontrakt z graczem'],
])}
<h2>Kategorie błędów</h2>
${CARDS([
  ['📣', 'Obietnice', 'Marketing i zapowiedzi rozjeżdżają się z rzeczywistością.'],
  ['🐞', 'Jakość', 'Premiera bez wystarczających testów (crunch, termin, za duży zakres).'],
  ['💰', 'Ekonomia', 'Płatności lub handel psują motywację i balans.'],
  ['🧭', 'Czytelność', 'Gracz nie rozumie celu lub zasad.'],
  ['😤', 'Frustracja', 'Uciążliwe misje: eskorty, przegapialne elementy, nieuczciwa trudność.'],
  ['🔚', 'Niespełnione oczekiwania', 'Zakończenie lub wybory bez konsekwencji.'],
])}
<h2>Jak analizować błąd?</h2>
${STEPS([
  ['🔎', 'Objaw', 'Co zauważyli gracze (recenzje, opinie, dane)?'],
  ['🧠', 'Przyczyna', 'Decyzja projektowa? Proces? Czas? Technologia? Biznes?'],
  ['🛠️', 'Reakcja twórców', 'Łatki, przeprosiny, zmiany, darmowe treści?'],
  ['📚', 'Lekcja', 'Co zrobię inaczej w swoim projekcie?'],
])}
${TIP('Zasada „przyznaj się i napraw” działa: wiele gier po trudnym starcie odzyskało graczy dzięki szczerej komunikacji i długiemu wsparciu.')}
${KEY('Błędy projektowe zwykle mają <b>przyczynę w procesie</b>: za mało czasu, testów lub zbyt duże obietnice, a także ekonomia psująca pętlę gry. Analizuj objaw, przyczynę, reakcję i lekcję – i ucz się na cudzych potknięciach.')}
${SRC(`${T3G}, rozdz. 9 i 10 (rynek, recenzje, premiera); ${GB2}, rozdz. 3–4 (prototypowanie i testy); informacje o przypadkach: publicznie dostępne komunikaty wydawców i relacje prasy branżowej.`)}`,
      `${KAPI('The best make mistakes too – sometimes spectacularly. Analysing <b>others’ mistakes</b> teaches you more cheaply than your own. Important: we judge design decisions and processes, not the people, who often worked under huge pressure.')}
<h2>Famous cases</h2>
${TABLE(['Game', 'What went wrong', 'Lesson'], [
  ['E.T. the Extra-Terrestrial (Atari 2600, 1982)', 'made in about 5 weeks; confusing play with constant falling into pits; unsold cartridges were buried in a New Mexico landfill (dug up in 2014)', 'too little production time and no testing kill even a famous brand'],
  ['Diablo III (2012)', 'a real-money auction house made buying gear easier than finding it – breaking the loot loop; closed in 2014', 'economy and payments can destroy the core loop'],
  ['No Man’s Sky (2016)', 'at launch it lacked features players expected from previews; huge disappointment', 'do not promise more than you can deliver; years of free updates rebuilt trust'],
  ['Cyberpunk 2077 (2020)', 'launched in poor technical shape, especially on last-gen consoles; temporarily removed from the PlayStation Store', 'test on the weakest platform; do not ship under deadline pressure; patches and the 2023 expansion showed a path to repair'],
  ['Star Wars Battlefront II (2017)', 'progression tied to random loot crates drew “pay-to-win” criticism; microtransactions were temporarily switched off', 'monetisation must not touch gameplay balance'],
  ['Mass Effect 3 (2012)', 'the ending did not reflect choices across the trilogy – players protested; the studio released a free extended ending', 'promising meaningful choices is a contract with the player'],
])}
<h2>Mistake categories</h2>
${CARDS([
  ['📣', 'Promises', 'Marketing and previews diverge from reality.'],
  ['🐞', 'Quality', 'Launch without enough testing (crunch, deadline, too large a scope).'],
  ['💰', 'Economy', 'Payments or trading spoil motivation and balance.'],
  ['🧭', 'Readability', 'The player does not understand the goal or rules.'],
  ['😤', 'Frustration', 'Tedious missions: escorts, missables, unfair difficulty.'],
  ['🔚', 'Unmet expectations', 'An ending or choices without consequences.'],
])}
<h2>How to analyse a mistake?</h2>
${STEPS([
  ['🔎', 'Symptom', 'What did players notice (reviews, opinions, data)?'],
  ['🧠', 'Cause', 'A design decision? Process? Time? Technology? Business?'],
  ['🛠️', 'Creators’ response', 'Patches, apologies, changes, free content?'],
  ['📚', 'Lesson', 'What will I do differently in my project?'],
])}
${TIP('“Admit it and fix it” works: many games recovered their players after a rough start thanks to honest communication and long-term support.')}
${KEY('Design mistakes usually have <b>a cause in the process</b>: too little time, too few tests or too big promises, plus economies that break the game loop. Analyse symptom, cause, response and lesson – and learn from others’ stumbles.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 9 and 10; Gamebook. Praxis – Textbook 2, ch. 3–4; case information: public publisher statements and trade press reports.')}`),
      tasks: [
        MATCH(1, T('Połącz grę z głównym problemem.', 'Match the game with its main problem.'), [['Diablo III (2012)', T('dom aukcyjny za prawdziwe pieniądze psuł pętlę łupu', 'a real-money auction house broke the loot loop')], ['Cyberpunk 2077 (2020)', T('premiera w złym stanie technicznym na starszych konsolach', 'a poor technical launch on older consoles')], ['Mass Effect 3 (2012)', T('zakończenie nie oddawało wcześniejszych wyborów', 'the ending ignored earlier choices')], ['E.T. (1982)', T('ok. 5 tygodni produkcji i myląca rozgrywka', 'about 5 weeks of production and confusing play')]], T('Każdy przypadek uczy czegoś innego.', 'Each case teaches something different.')),
        CAT(1, T('Do jakiej kategorii błędu należy przypadek?', 'Which mistake category is it?'), [T('obietnice', 'promises'), T('ekonomia', 'economy'), T('jakość', 'quality')], [[T('zapowiedzi pokazywały funkcje, których nie było na premierę', 'previews showed features missing at launch'), 0], [T('skrzynki z losową zawartością wpływające na siłę postaci', 'random crates affecting character power'), 1], [T('handel za prawdziwe pieniądze ważniejszy od zdobywania łupu', 'real-money trading outweighing loot hunting'), 1], [T('masa błędów technicznych na premierę', 'masses of bugs at launch'), 2]], T('Kategorie pomagają szukać przyczyn.', 'Categories help find causes.')),
        ORD(1, T('Ułóż kroki analizy błędu projektowego.', 'Order the steps of analysing a design mistake.'), [T('objaw', 'symptom'), T('przyczyna', 'cause'), T('reakcja twórców', 'creators’ response'), T('lekcja dla mnie', 'lesson for me')], T('Od obserwacji do wniosku.', 'From observation to conclusion.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('Analizując błędy, oceniamy decyzje i procesy, a nie ludzi.', 'When analysing mistakes we judge decisions and processes, not people.'), true], [T('No Man’s Sky po premierze nie dostał już żadnych aktualizacji.', 'No Man’s Sky received no updates after launch.'), false], [T('Cyberpunk 2077 był czasowo niedostępny w PlayStation Store.', 'Cyberpunk 2077 was temporarily unavailable on the PlayStation Store.'), true]], T('Historia zna też udane naprawy.', 'History also knows successful repairs.')),
        QZ(2, T('Dlaczego dom aukcyjny za prawdziwe pieniądze w Diablo III uznano za błąd projektowy?', 'Why was Diablo III’s real-money auction house considered a design mistake?'), [T('kupowanie sprzętu było łatwiejsze niż jego zdobywanie, co odbierało sens pętli łupu', 'buying gear was easier than finding it, draining the loot loop’s meaning'), T('aukcje były zbyt kolorowe', 'auctions were too colourful'), T('gra nie miała ekwipunku', 'the game had no inventory'), T('nie dało się grać online', 'online play was impossible')], T('Ekonomia może zniszczyć główną pętlę gry.', 'An economy can destroy the core loop.')),
        MS(2, T('Jakie lekcje płyną z premiery Cyberpunka 2077?', 'What lessons come from Cyberpunk 2077’s launch?'), [T('testować na najsłabszej wspieranej platformie', 'test on the weakest supported platform'), T('nie wydawać gry wyłącznie pod presją terminu', 'do not ship purely under deadline pressure'), T('szczera komunikacja i długie wsparcie mogą odbudować zaufanie', 'honest communication and long support can rebuild trust')], [T('starsze konsole nie mają znaczenia dla graczy', 'older consoles do not matter to players')], T('Jakość i komunikacja.', 'Quality and communication.')),
        NUM(2, T('E.T. powstał w ok. 5 tygodni. Ile to mniej więcej dni?', 'E.T. was made in about 5 weeks. Roughly how many days?'), 35, T('5 × 7 = 35 dni.', '5 × 7 = 35 days.')),
        QZ(2, T('Jak studio odpowiedziało na protesty po zakończeniu Mass Effect 3?', 'How did the studio respond to protests over Mass Effect 3’s ending?'), [T('wydało darmowe rozszerzone zakończenie', 'released a free extended ending'), T('usunęło grę ze sprzedaży na zawsze', 'removed the game from sale forever'), T('zignorowało graczy', 'ignored the players'), T('zmieniło gatunek gry', 'changed the game’s genre')], T('Reakcja twórców to część analizy.', 'The creators’ response is part of the analysis.')),
        CAT(3, T('Objaw czy przyczyna?', 'Symptom or cause?'), [T('objaw', 'symptom'), T('przyczyna', 'cause')], [[T('fala negatywnych recenzji', 'a wave of negative reviews'), 0], [T('gracze masowo żądają zwrotu pieniędzy', 'players demand refunds en masse'), 0], [T('zbyt krótki czas na testy przed premierą', 'too little testing time before launch'), 1], [T('zbyt duży zakres projektu jak na zespół', 'too large a scope for the team'), 1]], T('Leczymy przyczyny, nie objawy.', 'We treat causes, not symptoms.')),
        ERR(3, T('Plan premiery małego studia powtarza błąd znany z historii gier. Kliknij go.', 'A small studio’s launch plan repeats a mistake known from history. Click it.'), [T('Zwiastun pokazuje tylko to, co już działa w grze', 'The trailer shows only what already works'), T('Testy na najsłabszym wspieranym sprzęcie od wersji beta', 'Tests on the weakest supported hardware from beta'), T('Strona sklepu obiecuje „nieskończony świat i 100 zakończeń” – tego jeszcze nie ma w planie', 'The store page promises “an infinite world and 100 endings” – not even planned yet'), T('Plan łatek na pierwsze 3 miesiące', 'A patch plan for the first 3 months'), T('Kanał zgłaszania błędów dla graczy', 'A bug-report channel for players')], 2, T('Obietnice bez pokrycia prowadzą do rozczarowania – jak w przypadkach z premier, które nie dowiozły zapowiedzi.', 'Empty promises lead to disappointment – as with launches that did not deliver previews.'), { fix: T('Opis sklepu zgodny z tym, co jest w grze w dniu premiery.', 'A store description matching what is in the game on launch day.') }),
        MS(3, T('Twoja gra kooperacyjna ma misję eskortową, którą testerzy nienawidzą. Co zrobić?', 'Your co-op game has an escort mission testers hate. What to do?'), [T('przeanalizować przyczynę (AI, tempo, kara za porażkę)', 'analyse the cause (AI, pace, failure penalty)'), T('poprawić zachowanie towarzysza i dodać punkty kontrolne', 'improve companion behaviour and add checkpoints'), T('rozważyć zamianę misji na inny typ zadania', 'consider replacing it with another task type')], [T('zostawić – testerzy zawsze narzekają', 'leave it – testers always complain'), T('wydłużyć misję dwukrotnie', 'make it twice as long')], T('Nienawidzone eskorty to klasyczny błąd do naprawy.', 'Hated escorts are a classic mistake to fix.')),
        NUM(3, T('Gra miała 40% pozytywnych recenzji na premierę, a po roku łatek 85%. O ile punktów procentowych wzrosła ocena?', 'A game had 40% positive reviews at launch and 85% after a year of patches. By how many percentage points did it rise?'), 45, T('85 − 40 = 45 punktów procentowych.', '85 − 40 = 45 percentage points.'), { unit: 'p.p.' }),
        QZ(3, T('Która lekcja ze Star Wars Battlefront II (2017) jest najważniejsza dla projektanta?', 'Which lesson from Star Wars Battlefront II (2017) matters most to a designer?'), [T('monetyzacja nie może wpływać na balans i progresję', 'monetisation must not affect balance and progression'), T('gry z licencji filmowych nie mają sensu', 'film licence games make no sense'), T('trzeba usuwać tryb wieloosobowy', 'multiplayer must be removed'), T('gracze nie lubią gwiezdnych wojen', 'players dislike star wars')], T('Zarzuty „płać, by wygrać” uderzyły w zaufanie.', '“Pay-to-win” criticism hit trust.')),
        TF(3, T('Prawda czy fałsz?', 'True or false?'), [[T('Za błędem projektowym często stoi presja czasu lub zbyt duży zakres.', 'A design mistake often stems from time pressure or too large a scope.'), true], [T('Jeden spektakularny błąd zawsze oznacza koniec studia.', 'One spectacular mistake always means the end of a studio.'), false], [T('Analiza cudzych błędów jest tańsza niż popełnianie własnych.', 'Analysing others’ mistakes is cheaper than making your own.'), true]], T('Wiele gier i studiów się podniosło.', 'Many games and studios recovered.')),
        PROJ(3, T('Przeanalizuj <b>błąd projektowy</b> w grze, którą znasz (lub w swoim projekcie).', 'Analyse a <b>design mistake</b> in a game you know (or in your project).'), [[T('Gra i objaw (co zauważyli gracze?)', 'The game and symptom (what did players notice?)'), 15, ''], [T('Przyczyna – decyzja, proces, czas, biznes?', 'Cause – decision, process, time, business?'), 20, ''], [T('Reakcja twórców i Twoja lekcja', 'Creators’ response and your lesson'), 20, '']], [T('Oddzieliłem/am objaw od przyczyny.', 'I separated symptom from cause.'), T('Oceniam decyzje, nie ludzi.', 'I judge decisions, not people.')]),
      ],
    }),
  ],
});

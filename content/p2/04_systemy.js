// P2 · 4: Ekonomia w grach; progresja i skalowanie trudności; paper prototyping
CH({
  id: 'systemy', icon: { neutral: '⚙️', archeolog: '🪙', astronauta: '⛽', cukiernik: '🍯' },
  name: { neutral: T('Systemy: ekonomia, progresja, papier', 'Systems: economy, progression, paper'), archeolog: T('Skarbiec i mapy na papirusie', 'The treasury and papyrus maps'), astronauta: T('Paliwo, orbity i makiety', 'Fuel, orbits and mock-ups'), cukiernik: T('Spiżarnia, przepis i szkic tortu', 'The pantry, the recipe and the cake sketch') },
  topic: T('Ekonomia: źródła i ujścia, waluty, przepływy, inflacja, handel, symulacja w arkuszu; progresja: krzywe doświadczenia (liniowa, wykładnicza, logarytmiczna), skalowanie przeciwników, dynamiczna trudność, losowość i wartość oczekiwana; paper prototyping: materiały, karty i plansze, pytania prototypu, szybkie iteracje', 'Economy: sources and sinks, currencies, flows, inflation, trading, spreadsheet simulation; progression: XP curves (linear, exponential, logarithmic), enemy scaling, dynamic difficulty, randomness and expected value; paper prototyping: materials, cards and boards, prototype questions, fast iterations'),
  ek: ['2.2', '2.3', '3.2'],
  lessons: [
    LES('ekonomia', T('Ekonomia w grach – zarządzanie zasobami i walutą', 'Game economies – managing resources and currency'), {
      theory: T(`
${KAPI('Złoto, drewno, energia, kryształy… W każdej grze z zasobami działa <b>mała gospodarka</b>. Jeśli jest źle zaprojektowana – po godzinie gracz ma milion monet i nic nie ma sensu. Sprawdź to w symulatorze!')}
${DEMO('economy')}
<h2>Źródła i ujścia</h2>
${VS(['🚰 Źródła (faucets)', ['Skąd zasoby wpływają do gry: łup z potworów, nagrody za misje, produkcja kopalni, codzienny bonus.']], ['🕳️ Ujścia (sinks)', ['Gdzie zasoby znikają: zakupy u sklepikarza, naprawa sprzętu, ulepszenia, opłaty, podatki, zużywalne przedmioty.']])}
<p>Jeśli <b>źródła > ujścia</b> – waluta się kumuluje i traci wartość (<b>inflacja</b>). Jeśli <b>ujścia > źródła</b> – gracze biednieją i czują frustrację. Zadaniem projektanta jest zachować równowagę, która zmienia się w czasie gry.</p>
<h2>Elementy ekonomii</h2>
${TABLE(['Element', 'Przykład', 'Pytanie projektanta'], [
  ['waluta podstawowa', 'złote monety', 'za co płacę najczęściej?'],
  ['waluta premium / rzadka', 'klejnoty, odłamki', 'czy jest uczciwa, gdy można ją kupić?'],
  ['zasoby produkcyjne', 'drewno, kamień, żelazo', 'czy każdy zasób jest potrzebny?'],
  ['konwertery', 'kuźnia: żelazo → miecz', 'jaki jest kurs wymiany?'],
  ['handel', 'rynek między graczami', 'jak zapobiec nadużyciom?'],
])}
<h2>Symulacja w arkuszu</h2>
<p>Projektanci modelują ekonomię w arkuszu kalkulacyjnym: wiersz = minuta (lub poziom) gry, kolumny = przychód, wydatki, saldo. Prosty model pokazuje, kiedy gracza stać na ulepszenie i czy saldo nie „ucieka” w nieskończoność.</p>
${TABLE(['Minuta', 'Przychód', 'Wydatki', 'Saldo'], [['1', '50', '20', '30'], ['2', '50', '20', '60'], ['3', '50', '80 (ulepszenie)', '30'], ['4', '70', '20', '80']])}
${TIP('Narzędzie Machinations (machinations.io) pozwala rysować diagramy przepływów zasobów i symulować je – używają go studia na całym świecie.')}
${WARN('Uważaj na ekonomię opartą na prawdziwych pieniądzach: waluta premium nie może dawać przewagi „płać, by wygrać” ani ukrywać realnych kosztów – zwłaszcza w grach dla młodszych graczy.')}
${KEY('Ekonomia gry to <b>przepływy zasobów</b>: źródła wprowadzają je, ujścia usuwają. Równowaga chroni przed inflacją i frustracją. Modeluj ją w arkuszu i testuj, zanim gracze znajdą luki.')}
${SRC(`${GB1}, rozdz. 8 (gry jako systemy, sprzężenia zwrotne) i 14 (zasady i zasoby); ${T3G}, rozdz. 9 (rynek i modele biznesowe); E. Adams, J. Dormans, „Game Mechanics: Advanced Game Design” (źródła, ujścia, Machinations).`)}`,
      `${KAPI('Gold, wood, energy, crystals… Every game with resources runs <b>a small economy</b>. Badly designed, after an hour the player has a million coins and nothing matters. Try it in the simulator!')}
${DEMO('economy')}
<h2>Sources and sinks</h2>
${VS(['🚰 Sources (faucets)', ['Where resources enter: monster loot, quest rewards, mine production, a daily bonus.']], ['🕳️ Sinks', ['Where resources leave: shop purchases, repairs, upgrades, fees, taxes, consumables.']])}
<p>If <b>sources > sinks</b> – currency piles up and loses value (<b>inflation</b>). If <b>sinks > sources</b> – players get poorer and frustrated. The designer keeps a balance that shifts during play.</p>
<h2>Economy elements</h2>
${TABLE(['Element', 'Example', 'Designer question'], [
  ['basic currency', 'gold coins', 'what do I pay for most often?'],
  ['premium / rare currency', 'gems, shards', 'is it fair if it can be bought?'],
  ['production resources', 'wood, stone, iron', 'is every resource needed?'],
  ['converters', 'forge: iron → sword', 'what is the exchange rate?'],
  ['trading', 'a player market', 'how to prevent abuse?'],
])}
<h2>Spreadsheet simulation</h2>
<p>Designers model economies in a spreadsheet: row = a minute (or level) of play, columns = income, spending, balance. A simple model shows when the player can afford an upgrade and whether the balance “runs away” forever.</p>
${TABLE(['Minute', 'Income', 'Spending', 'Balance'], [['1', '50', '20', '30'], ['2', '50', '20', '60'], ['3', '50', '80 (upgrade)', '30'], ['4', '70', '20', '80']])}
${TIP('Machinations (machinations.io) lets you draw resource-flow diagrams and simulate them – studios worldwide use it.')}
${WARN('Beware of real-money economies: premium currency must not give “pay-to-win” advantages or hide real costs – especially in games for younger players.')}
${KEY('A game economy is <b>resource flows</b>: sources bring them in, sinks take them out. Balance protects against inflation and frustration. Model it in a spreadsheet and test before players find loopholes.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 8 and 14; Turniej Trojgamiczny 2025/26 compendium, ch. 9; E. Adams, J. Dormans, “Game Mechanics: Advanced Game Design”.')}`),
      tasks: [
        CAT(1, T('Źródło czy ujście?', 'Source or sink?'), [T('źródło', 'source'), T('ujście', 'sink')], [[T('łup z pokonanego potwora', 'loot from a defeated monster'), 0], [T('nagroda za misję', 'a quest reward'), 0], [T('produkcja kopalni', 'mine production'), 0], [T('naprawa zbroi u kowala', 'armour repair at the smith'), 1], [T('opłata za teleport', 'a teleport fee'), 1], [T('zużycie mikstury', 'using up a potion'), 1]], T('Źródła wprowadzają, ujścia usuwają zasoby.', 'Sources add, sinks remove resources.')),
        QZ(1, T('Co dzieje się, gdy źródła waluty są dużo większe od ujść?', 'What happens when currency sources greatly exceed sinks?'), [T('inflacja – waluta traci wartość', 'inflation – currency loses value'), T('gracze biednieją', 'players get poorer'), T('nic, to idealny stan', 'nothing, it is ideal'), T('gra przestaje działać technicznie', 'the game stops working technically')], T('Nadmiar monet = nic nie jest cenne.', 'Too many coins = nothing is valuable.')),
        MATCH(1, T('Połącz element ekonomii z przykładem.', 'Match the economy element with an example.'), [[T('waluta podstawowa', 'basic currency'), T('złote monety', 'gold coins')], [T('waluta rzadka', 'rare currency'), T('magiczne odłamki', 'magic shards')], [T('konwerter', 'converter'), T('tartak: drewno → deski', 'sawmill: logs → planks')], [T('zasób produkcyjny', 'production resource'), T('kamień z kamieniołomu', 'quarry stone')]], T('Elementy tworzą sieć przepływów.', 'Elements form a flow network.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Ekonomię warto modelować w arkuszu kalkulacyjnym przed implementacją.', 'Model the economy in a spreadsheet before implementing.'), true], [T('Ujścia są zbędne – im więcej złota, tym lepiej.', 'Sinks are unnecessary – more gold is better.'), false], [T('Machinations służy do symulowania przepływów zasobów.', 'Machinations simulates resource flows.'), true], [T('„Płać, by wygrać” wspiera uczciwą rywalizację.', '“Pay-to-win” supports fair competition.'), false]], T('Równowaga i uczciwość.', 'Balance and fairness.')),
        NUM(2, T('Gracz zarabia 40 monet na minutę i wydaje 15 na minutę. Po ilu minutach stać go na ulepszenie za 200 monet (start od 0)?', 'A player earns 40 coins/min and spends 15/min. After how many minutes can they afford a 200-coin upgrade (starting at 0)?'), 8, T('Saldo rośnie o 25/min; 200 ÷ 25 = 8.', 'Balance grows 25/min; 200 ÷ 25 = 8.'), { unit: 'min' }),
        NUM(2, T('Kuźnia zamienia 3 sztabki żelaza na 1 miecz. Gracz ma 20 sztabek. Ile mieczy wykuje?', 'A forge turns 3 iron bars into 1 sword. A player has 20 bars. How many swords?'), 6, T('20 ÷ 3 = 6 (reszta 2 sztabki).', '20 ÷ 3 = 6 (2 bars left).')),
        MS(2, T('Gracze mają za dużo złota w późnej grze. Jakie ujścia dodać?', 'Players have too much gold late game. Which sinks to add?'), [T('drogie ulepszenia kosmetyczne', 'expensive cosmetic upgrades'), T('naprawa sprzętu rosnąca z poziomem przedmiotu', 'repairs scaling with item level'), T('opłata za szybkie podróże', 'fast-travel fees')], [T('podwojenie łupu z potworów', 'doubling monster loot'), T('codzienny bonus złota', 'a daily gold bonus')], T('Podwajanie łupu to nowe źródło, nie ujście.', 'Doubling loot is a source, not a sink.')),
        ERR(3, T('Arkusz ekonomii ma jeden błąd w saldzie. Kliknij błędny wiersz.', 'An economy sheet has one balance error. Click the wrong row.'), [T('Min 1: +50 −20 → saldo 30', 'Min 1: +50 −20 → balance 30'), T('Min 2: +50 −20 → saldo 60', 'Min 2: +50 −20 → balance 60'), T('Min 3: +50 −80 → saldo 30', 'Min 3: +50 −80 → balance 30'), T('Min 4: +70 −20 → saldo 90', 'Min 4: +70 −20 → balance 90'), T('Min 5: +70 −20 → saldo 130', 'Min 5: +70 −20 → balance 130')], 3, T('30 + 70 − 20 = 80, nie 90.', '30 + 70 − 20 = 80, not 90.'), { fix: T('Min 4: +70 −20 → saldo 80 (min 5: 130)', 'Min 4: +70 −20 → balance 80 (min 5: 130)') }),
        QZ(3, T('W grze z handlem między graczami jeden przedmiot da się kupić u NPC za 10 i sprzedać innemu NPC za 15. Co się stanie?', 'In a trading game an item can be bought from an NPC for 10 and sold to another NPC for 15. What will happen?'), [T('gracze znajdą nieskończone źródło złota (exploit) i ekonomia się załamie', 'players find an infinite gold source (exploit) and the economy collapses'), T('nic – to ciekawa mechanika', 'nothing – it is a fun mechanic'), T('ceny same się wyrównają', 'prices will level out on their own'), T('gracze zbiednieją', 'players will get poorer')], T('Pętla kup–sprzedaj z zyskiem to klasyczny exploit.', 'A buy–sell loop at profit is a classic exploit.')),
        PROJ(3, T('Zaprojektuj <b>ekonomię</b> swojej gry i policz pierwsze 5 minut w tabeli.', 'Design your game’s <b>economy</b> and calculate the first 5 minutes in a table.'), [[T('Waluty i zasoby', 'Currencies and resources'), 12, ''], [T('Źródła i ujścia (po co najmniej 3)', 'Sources and sinks (at least 3 each)'), 20, ''], [T('Tabela minuta po minucie: przychód, wydatki, saldo i wnioski', 'Minute-by-minute table: income, spending, balance and conclusions'), 25, '']], [T('Ujścia równoważą źródła.', 'Sinks balance sources.'), T('Sprawdziłem/am, czy nie ma pętli exploitu.', 'I checked there is no exploit loop.')]),
      ],
    }),
    LES('progresja', T('Systemy progresji i skalowanie trudności', 'Progression systems and difficulty scaling'), {
      theory: T(`
${KAPI('Poziom 2 wymaga 100 punktów doświadczenia, poziom 10 – 5000? Krzywe progresji decydują, czy gra jest wciągająca, czy męcząca. Zmieniaj krzywą w demo i obserwuj, jak rośnie wymaganie!')}
${DEMO('curve')}
<h2>Krzywe progresji</h2>
${TABLE(['Krzywa', 'Wzór (przykład)', 'Odczucie'], [
  ['liniowa', 'XP = 100 × poziom', 'równe tempo – może szybko się znudzić'],
  ['wykładnicza', 'XP = 100 × 1,5<sup>poziom</sup>', 'szybki start, potem coraz wolniej (RPG, MMO)'],
  ['potęgowa', 'XP = 100 × poziom<sup>2</sup>', 'kompromis – często stosowana'],
  ['logarytmiczna', 'szybkie wczesne zyski, potem płasko', 'umiejętności, które „nasycają się”'],
])}
<h2>Postęp postaci a postęp gracza</h2>
${VS(['📈 Progresja postaci', ['Liczby rosną: poziom, statystyki, ekwipunek, drzewko umiejętności.']], ['🧠 Progresja gracza', ['Rośnie wiedza i zręczność człowieka: zna wzorce wrogów, opanowuje sterowanie.']])}
<p>Najlepsze gry łączą oba. Gdy rośnie tylko postać, gra robi się „grindem”; gdy tylko gracz – może być za trudna dla części odbiorców.</p>
<h2>Skalowanie trudności</h2>
<ul>
<li><b>Stała krzywa</b> – projektant ustala trudność kolejnych poziomów (piła: wzrost, spadek, wyższy wzrost).</li>
<li><b>Skalowanie wrogów</b> – przeciwnicy rosną z poziomem gracza (uwaga: może zabić poczucie postępu!).</li>
<li><b>Dynamiczna trudność</b> – gra po cichu dopasowuje się do wyników (np. więcej apteczek po kilku porażkach).</li>
<li><b>Poziomy trudności i asysty</b> – wybór gracza: tryb fabularny, spowolnienie czasu, nieśmiertelność.</li>
</ul>
<h2>Losowość i wartość oczekiwana</h2>
<p>Gamebook opisuje dwa podejścia: <b>#IceDesign</b> (unikamy losowości) i <b>#FireDesign</b> (twórczo ją wykorzystujemy). Losowość daje regrywalność i emocje, ale trzeba ją <b>liczyć</b>. Wartość oczekiwana = suma (wynik × prawdopodobieństwo). Atak 10 obrażeń z 50% trafienia daje średnio 5 obrażeń – tyle samo co pewny atak za 5.</p>
${DEMO('dice')}
${KEY('Progresja to <b>krzywe</b> – liniowe, wykładnicze, potęgowe – dobrane do tempa gry. Łącz rozwój postaci z rozwojem gracza, dbaj o rytm trudności, a losowość licz wartością oczekiwaną.')}
${SRC(`${GB1}, rozdz. 15 „Losowość w grach” (Fire & Ice Design, wartość oczekiwana), 18 (progresja) i 19 (flow); ${T3G}, rozdz. 2.6.`)}`,
      `${KAPI('Level 2 needs 100 XP, level 10 – 5000? Progression curves decide whether a game is compelling or exhausting. Change the curve in the demo and watch the requirement grow!')}
${DEMO('curve')}
<h2>Progression curves</h2>
${TABLE(['Curve', 'Formula (example)', 'Feel'], [
  ['linear', 'XP = 100 × level', 'an even pace – can bore quickly'],
  ['exponential', 'XP = 100 × 1.5<sup>level</sup>', 'fast start, then slower and slower (RPGs, MMOs)'],
  ['power', 'XP = 100 × level<sup>2</sup>', 'a compromise – often used'],
  ['logarithmic', 'fast early gains, then flat', 'skills that “saturate”'],
])}
<h2>Character progress vs player progress</h2>
${VS(['📈 Character progression', ['Numbers grow: level, stats, gear, skill tree.']], ['🧠 Player progression', ['The human’s knowledge and skill grow: knows enemy patterns, masters controls.']])}
<p>The best games combine both. When only the character grows, the game becomes a “grind”; when only the player grows, it may be too hard for some.</p>
<h2>Difficulty scaling</h2>
<ul>
<li><b>A fixed curve</b> – the designer sets level difficulty (a sawtooth: rise, dip, higher rise).</li>
<li><b>Enemy scaling</b> – enemies grow with the player (careful: it can kill the sense of progress!).</li>
<li><b>Dynamic difficulty</b> – the game quietly adapts to results (e.g. more medkits after several deaths).</li>
<li><b>Difficulty levels and assists</b> – player choice: story mode, slow-motion, invincibility.</li>
</ul>
<h2>Randomness and expected value</h2>
<p>Gamebook describes two approaches: <b>#IceDesign</b> (avoid randomness) and <b>#FireDesign</b> (use it creatively). Randomness gives replayability and emotion, but must be <b>calculated</b>. Expected value = sum of (outcome × probability). A 10-damage attack with 50% to hit deals 5 on average – the same as a sure 5.</p>
${DEMO('dice')}
${KEY('Progression is <b>curves</b> – linear, exponential, power – matched to the pace. Combine character growth with player growth, keep a difficulty rhythm, and calculate randomness by expected value.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 15 (Fire & Ice Design, expected value), 18 and 19; Turniej Trojgamiczny 2025/26 compendium, ch. 2.6.')}`),
      tasks: [
        MATCH(1, T('Połącz krzywą progresji z odczuciem.', 'Match the progression curve with the feel.'), [[T('liniowa', 'linear'), T('równe tempo przez całą grę', 'an even pace all game')], [T('wykładnicza', 'exponential'), T('szybki start, potem coraz wolniej', 'fast start, then slower and slower')], [T('logarytmiczna', 'logarithmic'), T('duże zyski na początku, potem płasko', 'big early gains, then flat')]], T('Krzywa = tempo postępu.', 'Curve = pace of progress.')),
        CAT(1, T('Progresja postaci czy gracza?', 'Character or player progression?'), [T('postaci', 'character'), T('gracza', 'player')], [[T('nowy poziom i +5 do siły', 'a new level and +5 strength'), 0], [T('lepszy miecz z większymi obrażeniami', 'a better sword with more damage'), 0], [T('gracz nauczył się unikać ataku bossa', 'the player learnt to dodge the boss attack'), 1], [T('gracz opanował trudne combo', 'the player mastered a hard combo'), 1]], T('Liczby vs umiejętności człowieka.', 'Numbers vs human skill.')),
        QZ(1, T('Czym jest <b>#IceDesign</b> wg Gamebooka?', 'What is <b>#IceDesign</b> according to Gamebook?'), [T('podejściem unikającym losowości', 'an approach avoiding randomness'), T('projektowaniem gier zimowych', 'designing winter games'), T('twórczym używaniem losowości', 'creative use of randomness'), T('trybem trudności', 'a difficulty mode')], T('#FireDesign – przeciwnie: twórcza losowość.', '#FireDesign – the opposite: creative randomness.')),
        NUM(2, T('XP = 100 × poziom². Ile XP wymaga poziom 4?', 'XP = 100 × level². How much XP does level 4 need?'), 1600, T('100 × 4² = 100 × 16 = 1600.', '100 × 4² = 100 × 16 = 1600.'), { unit: 'XP' }),
        NUM(2, T('Atak zadaje 12 obrażeń z szansą trafienia 75%. Jaka jest wartość oczekiwana obrażeń?', 'An attack deals 12 damage with a 75% hit chance. What is the expected damage?'), 9, T('12 × 0,75 = 9.', '12 × 0.75 = 9.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Skalowanie wrogów z poziomem gracza może zniszczyć poczucie postępu.', 'Scaling enemies with player level can kill the sense of progress.'), true], [T('Dynamiczna trudność może dodawać apteczki po kilku porażkach.', 'Dynamic difficulty may add medkits after several deaths.'), true], [T('Losowości nie da się w żaden sposób policzyć.', 'Randomness cannot be calculated at all.'), false], [T('Tryb fabularny to forma dostępności.', 'Story mode is a form of accessibility.'), true]], T('Liczby pomagają panować nad losowością.', 'Numbers help control randomness.')),
        ORD(2, T('Ułóż poziomy trudności „piły” – od pierwszego do ostatniego, zgodnie z dobrą krzywą.', 'Order the “sawtooth” difficulty values – from first to last, following a good curve.'), [T('poziom 1: trudność 2', 'level 1: difficulty 2'), T('poziom 2: trudność 4', 'level 2: difficulty 4'), T('poziom 3 (oddech): trudność 3', 'level 3 (breather): difficulty 3'), T('poziom 4: trudność 6', 'level 4: difficulty 6'), T('poziom 5 (boss): trudność 8', 'level 5 (boss): difficulty 8')], T('Wzrost, chwila oddechu, wyższy szczyt.', 'Rise, a breather, a higher peak.')),
        QZ(3, T('Wybierz atak o wyższej wartości oczekiwanej.', 'Choose the attack with the higher expected value.'), [T('20 obrażeń, 40% szans → średnio 8', '20 damage, 40% chance → 8 on average'), T('pewne 7 obrażeń → średnio 7', 'a sure 7 damage → 7 on average'), T('30 obrażeń, 20% szans → średnio 6', '30 damage, 20% chance → 6 on average'), T('10 obrażeń, 50% szans → średnio 5', '10 damage, 50% chance → 5 on average')], T('20 × 0,4 = 8 to najwięcej – ale pewne 7 jest bezpieczniejsze. To ciekawy wybór!', '20 × 0.4 = 8 is most – but a sure 7 is safer. An interesting choice!')),
        ERR(3, T('Tabela XP (wzór 100 × poziom²) ma jeden błąd. Kliknij go.', 'An XP table (formula 100 × level²) has one error. Click it.'), [T('Poziom 1: 100 XP', 'Level 1: 100 XP'), T('Poziom 2: 400 XP', 'Level 2: 400 XP'), T('Poziom 3: 600 XP', 'Level 3: 600 XP'), T('Poziom 4: 1600 XP', 'Level 4: 1600 XP'), T('Poziom 5: 2500 XP', 'Level 5: 2500 XP')], 2, T('100 × 3² = 900, nie 600.', '100 × 3² = 900, not 600.'), { fix: T('Poziom 3: 900 XP', 'Level 3: 900 XP') }),
        PROJ(3, T('Zaprojektuj <b>system progresji</b> swojej gry.', 'Design your game’s <b>progression system</b>.'), [[T('Wzór krzywej XP i tabela dla poziomów 1–5', 'XP curve formula and a table for levels 1–5'), 15, ''], [T('Co rośnie u postaci, a czego uczy się gracz?', 'What grows for the character, and what does the player learn?'), 20, ''], [T('Jak skalujesz trudność i jakie dajesz asysty?', 'How do you scale difficulty and which assists do you offer?'), 15, '']], [T('Policzyłem/am tabelę według wzoru.', 'I calculated the table from the formula.'), T('Trudność ma rytm „piły”.', 'Difficulty has a sawtooth rhythm.')]),
      ],
    }),
    LES('papier', T('Projektowanie gry na papierze – paper prototyping', 'Designing a game on paper – paper prototyping'), {
      theory: T(`
${KAPI('Zanim napiszesz linijkę kodu – weź nożyczki! Papierowy prototyp powstaje w godzinę, a odpowiada na pytania, na które w silniku czekałbyś tygodnie. Mechaniki Diablo i World of Warcraft wyrosły z gier fabularnych przy stole.')}
<h2>Po co papier?</h2>
<ul>
<li>Prototyp to <b>działający model pomysłu</b> (Tracy Fullerton). Na papierze zmiana zasady trwa 10 sekund.</li>
<li>Abstrakcyjne zasady stają się <b>namacalne</b> – widzisz przestrzeń, zasoby, ruchy.</li>
<li>Im później zmiana, tym droższa – papier to najtańszy etap.</li>
<li>Testować może każdy – nie trzeba komputera ani umiejętności technicznych.</li>
</ul>
<h2>Skrzynka prototypera</h2>
${CARDS([
  ['✂️', 'Papier i nożyczki', 'Karteczki, tektura, klej, taśma, flamastry, ołówek z gumką.'],
  ['🎲', 'Komponenty', 'Kostki, klepsydry, żetony, monety, guziki, kamyki.'],
  ['🃏', 'Karty', 'Puste karty lub kartki z drukarki – łatwo dopisać i wyrzucić.'],
  ['🗺️', 'Plansza', 'Papier w kratkę lub heksy; postacie jako pionki.'],
  ['⚠️', 'Uwaga na cudze elementy', 'Charakterystyczne pionki z popularnych gier kierują myśli testerów w stronę oryginału.'],
  ['📝', 'Notatnik', 'Zapisuj każdą zmianę zasad i obserwacje z testów.'],
])}
<h2>Jak symulować grę cyfrową na papierze?</h2>
${TABLE(['Element cyfrowy', 'Papierowy odpowiednik'], [
  ['komputer liczy i pilnuje zasad', 'jedna osoba gra rolę „komputera” (mistrz gry)'],
  ['czas rzeczywisty', 'tury, klepsydra lub metronom'],
  ['AI przeciwnika', 'tabela reakcji lub rzut kostką'],
  ['mgła wojny', 'zakryte kafelki odkrywane po wejściu'],
  ['ekran HUD', 'karta postaci z żetonami życia i zasobów'],
])}
<h2>Pytania prototypu</h2>
<p>Każdy prototyp odpowiada na <b>konkretne pytanie</b>: „Czy wybór między atakiem a obroną jest ciekawy?”, „Czy 3 zasoby to nie za dużo?”, „Czy mapa zachęca do eksploracji?”. Nie próbuj sprawdzić wszystkiego naraz.</p>
${STEPS([
  ['❓', 'Pytanie', 'Wybierz jedną rzecz do sprawdzenia.'],
  ['✂️', 'Szybki model', 'Max godzina pracy – brzydko, ale grywalnie.'],
  ['🎲', 'Rozgrywka', 'Zagraj sam, potem z innymi. Obserwuj.'],
  ['📝', 'Wnioski', 'Co zadziałało, co nie? Odpowiedź na pytanie.'],
  ['🔁', 'Zmiana i powtórka', 'Popraw zasadę i zagraj znowu.'],
])}
${KEY('Paper prototyping to <b>najtańszy i najszybszy</b> sposób sprawdzania mechanik. Każdy prototyp ma jedno pytanie, powstaje szybko, a jedna osoba może „zagrać komputer”.')}
${SRC(`${GB2}, rozdz. 3 „Tworzenie prototypów” (za T. Fullerton, „Game Design Workshop”); ${T3G}, rozdz. 4.2 „Papierowe prototypowanie”.`)}`,
      `${KAPI('Before writing a line of code – grab scissors! A paper prototype takes an hour and answers questions you would wait weeks for in an engine. The mechanics of Diablo and World of Warcraft grew from tabletop role-playing games.')}
<h2>Why paper?</h2>
<ul>
<li>A prototype is <b>a working model of an idea</b> (Tracy Fullerton). On paper a rule change takes 10 seconds.</li>
<li>Abstract rules become <b>tangible</b> – you see space, resources, moves.</li>
<li>The later a change, the costlier – paper is the cheapest stage.</li>
<li>Anyone can test – no computer or technical skills needed.</li>
</ul>
<h2>The prototyper’s toolbox</h2>
${CARDS([
  ['✂️', 'Paper and scissors', 'Slips, cardboard, glue, tape, markers, a pencil and eraser.'],
  ['🎲', 'Components', 'Dice, sand timers, tokens, coins, buttons, pebbles.'],
  ['🃏', 'Cards', 'Blank cards or printer paper – easy to write on and throw away.'],
  ['🗺️', 'Board', 'Grid or hex paper; characters as pawns.'],
  ['⚠️', 'Careful with borrowed pieces', 'Distinctive pawns from popular games steer testers’ thoughts to the original.'],
  ['📝', 'Notebook', 'Record every rule change and test observation.'],
])}
<h2>Simulating a digital game on paper</h2>
${TABLE(['Digital element', 'Paper equivalent'], [
  ['the computer calculates and enforces rules', 'one person plays the “computer” (game master)'],
  ['real time', 'turns, a sand timer or a metronome'],
  ['enemy AI', 'a reaction table or a die roll'],
  ['fog of war', 'face-down tiles revealed on entry'],
  ['HUD', 'a character card with health and resource tokens'],
])}
<h2>Prototype questions</h2>
<p>Every prototype answers <b>a specific question</b>: “Is the choice between attack and defence interesting?”, “Are 3 resources too many?”, “Does the map invite exploration?”. Do not test everything at once.</p>
${STEPS([
  ['❓', 'Question', 'Pick one thing to check.'],
  ['✂️', 'Quick model', 'An hour of work max – ugly but playable.'],
  ['🎲', 'Play', 'Play alone, then with others. Observe.'],
  ['📝', 'Conclusions', 'What worked, what did not? Answer the question.'],
  ['🔁', 'Change and repeat', 'Fix the rule and play again.'],
])}
${KEY('Paper prototyping is the <b>cheapest and fastest</b> way to test mechanics. Each prototype has one question, is made quickly, and one person can “play the computer”.')}
${SRC('Gamebook. Praxis – Textbook 2, ch. 3 (after T. Fullerton, “Game Design Workshop”); Turniej Trojgamiczny 2025/26 compendium, ch. 4.2.')}`),
      tasks: [
        QZ(1, T('Jak Tracy Fullerton definiuje prototyp?', 'How does Tracy Fullerton define a prototype?'), [T('działający model pomysłu', 'a working model of an idea'), T('gotowa gra przed premierą', 'a finished game before launch'), T('plakat reklamowy', 'an advertising poster'), T('dokument budżetu', 'a budget document')], T('Model, w który da się zagrać.', 'A model you can play.')),
        MATCH(1, T('Połącz element gry cyfrowej z papierowym odpowiednikiem.', 'Match the digital element with its paper equivalent.'), [[T('czas rzeczywisty', 'real time'), T('klepsydra lub tury', 'a sand timer or turns')], [T('AI przeciwnika', 'enemy AI'), T('tabela reakcji i rzut kostką', 'a reaction table and a die roll')], [T('mgła wojny', 'fog of war'), T('zakryte kafelki', 'face-down tiles')], ['HUD', T('karta postaci z żetonami', 'a character card with tokens')]], T('Papier potrafi zasymulować wiele.', 'Paper can simulate a lot.')),
        TF(1, T('Prawda czy fałsz?', 'True or false?'), [[T('Papierowy prototyp przydaje się też przy grach cyfrowych.', 'A paper prototype helps with digital games too.'), true], [T('Prototyp powinien od razu sprawdzać wszystkie elementy gry.', 'A prototype should test every element at once.'), false], [T('Jedna osoba może pełnić rolę „komputera”.', 'One person can play the “computer”.'), true]], T('Jedno pytanie na prototyp.', 'One question per prototype.')),
        ORD(2, T('Ułóż cykl pracy z papierowym prototypem.', 'Order the paper prototype cycle.'), [T('wybierz pytanie', 'pick a question'), T('zrób szybki model', 'make a quick model'), T('zagraj i obserwuj', 'play and observe'), T('zapisz wnioski', 'write conclusions'), T('zmień zasadę i powtórz', 'change a rule and repeat')], T('Krótkie pętle iteracji.', 'Short iteration loops.')),
        MS(2, T('Które pytania nadają się na papierowy prototyp?', 'Which questions suit a paper prototype?'), [T('Czy wybór atak/obrona jest ciekawy?', 'Is the attack/defence choice interesting?'), T('Czy 3 zasoby to nie za dużo?', 'Are 3 resources too many?'), T('Czy mapa zachęca do eksploracji?', 'Does the map invite exploration?')], [T('Czy gra utrzyma 60 FPS na telefonie?', 'Will the game hold 60 FPS on a phone?'), T('Czy shader wody ładnie się błyszczy?', 'Does the water shader shine nicely?')], T('Wydajność i grafikę sprawdza się w silniku.', 'Performance and visuals are tested in an engine.')),
        CAT(2, T('Dobry czy zły pomysł przy papierowym prototypie?', 'Good or bad idea for a paper prototype?'), [T('dobry', 'good'), T('zły', 'bad')], [[T('ołówek z gumką do zmian na kartach', 'a pencil and eraser for card changes'), 0], [T('zapisywanie każdej zmiany zasad', 'recording every rule change'), 0], [T('tydzień na rysowanie pięknych kart przed pierwszym testem', 'a week drawing beautiful cards before the first test'), 1], [T('pionki z Monopoly jako bohaterowie gry', 'Monopoly pawns as game heroes'), 1]], T('Szybko, brzydko, bez skojarzeń z innymi grami.', 'Fast, ugly, without associations with other games.')),
        NUM(2, T('W walce rzucasz k6: trafiasz na 4, 5 lub 6. Jaka jest szansa trafienia w procentach?', 'In combat you roll a d6: you hit on 4, 5 or 6. What is the hit chance in percent?'), 50, T('3 z 6 wyników = 50%.', '3 of 6 outcomes = 50%.'), { unit: '%' }),
        NUM(3, T('Po teście zmieniasz zasadę: trafienie na 5 lub 6, ale obrażenia rosną z 4 do 7. Jak zmieni się wartość oczekiwana obrażeń na rzut? Podaj nową wartość (zaokrąglij do 2 miejsc). Wcześniej: 50% × 4 = 2.', 'After a test you change the rule: hit on 5 or 6, but damage goes from 4 to 7. What is the new expected damage per roll (2 decimals)? Before: 50% × 4 = 2.'), 2.33, T('2/6 × 7 ≈ 2,33 – nieco więcej, ale bardziej losowo.', '2/6 × 7 ≈ 2.33 – slightly more but more random.'), { dp: 2 }),
        ERR(3, T('Plan papierowego prototypu gry akcji ma jeden błąd. Kliknij go.', 'A paper prototype plan for an action game has one mistake. Click it.'), [T('Pytanie: czy wybór między dwoma broniami jest ciekawy?', 'Question: is the choice between two weapons interesting?'), T('Mapa: kartka w kratkę, pionek gracza i 6 żetonów wrogów', 'Map: grid paper, a player pawn and 6 enemy tokens'), T('Czas rzeczywisty: tury po 1 ruchu, wrogowie ruszają się wg tabeli', 'Real time: 1-move turns, enemies move by a table'), T('Przed testem: wydrukujemy kolorowe karty u drukarza (gotowe za 2 tygodnie)', 'Before testing: print colour cards at a print shop (ready in 2 weeks)'), T('Po teście: notujemy, którą broń wybierano i dlaczego', 'After testing: note which weapon was chosen and why')], 3, T('Czekanie 2 tygodnie na ładne karty przeczy idei szybkiego prototypu.', 'Waiting 2 weeks for pretty cards defeats the idea of quick prototyping.'), { fix: T('Karty z kartek i flamastra – gotowe w 20 minut.', 'Cards from slips and a marker – ready in 20 minutes.') }),
        PROJ(3, T('Zrób <b>papierowy prototyp</b> jednej mechaniki ze swojej gry i zagraj w niego co najmniej 2 razy.', 'Make a <b>paper prototype</b> of one mechanic from your game and play it at least twice.'), [[T('Pytanie prototypu', 'Prototype question'), 8, ''], [T('Materiały i zasady (jak symulujesz elementy cyfrowe?)', 'Materials and rules (how do you simulate digital elements?)'), 25, ''], [T('Wyniki 2 rozgrywek, wnioski i zmiana po pierwszej', 'Results of 2 sessions, conclusions and the change after the first'), 25, '']], [T('Prototyp powstał w mniej niż godzinę.', 'The prototype took under an hour.'), T('Zagrałem/am co najmniej 2 razy z poprawką między nimi.', 'I played at least twice with a fix in between.')]),
      ],
    }),
  ],
});

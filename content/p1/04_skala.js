// P1 · 4: Łączenie stylów i mechanik; gry indie i AAA; wybór silnika
CH({
  id: 'skala', icon: { neutral: '🧪', archeolog: '🗿', astronauta: '🪐', cukiernik: '🍰' },
  name: { neutral: T('Mieszanki, skala i silniki', 'Mash-ups, scale and engines'), archeolog: T('Skrzynia narzędzi', 'The tool chest'), astronauta: T('Moduły stacji', 'Station modules'), cukiernik: T('Przepisy fusion', 'Fusion recipes') },
  topic: T('Łączenie gatunków, mechanik i stylów (Szkielet i Powłoka, gry hybrydowe, pułapki mieszania); skala produkcji: indie, AA, AAA – budżet, zespół, czas, ryzyko; wybór silnika: Unity, Unreal, Godot, GameMaker i inne – kryteria wyboru', 'Mixing genres, mechanics and styles (Skeleton and Shell, hybrid games, mixing pitfalls); production scale: indie, AA, AAA – budget, team, time, risk; choosing an engine: Unity, Unreal, Godot, GameMaker and more – criteria'),
  ek: ['1.1', '2.1', '3.1'],
  lessons: [
    LES('hybrydy', T('Łączenie stylów i mechanik gier', 'Combining game styles and mechanics'), {
      theory: T(`
${KAPI('Wiele hitów powstało z pytania: „A co, jeśli połączymy X z Y?”. Rogalik z kartami? Farma z lochami? Puzzle z rytmem? Dziś nauczymy się mieszać gatunki tak, żeby wyszedł smaczny tort, a nie zakalec.')}
<h2>Szkielet i Powłoka</h2>
<p>Autorzy Gamebooka dzielą elementy gry na dwie grupy:</p>
${VS([T('Szkielet', 'Skeleton'), ['zasady, procedury, cele, obiekty i ich atrybuty', 'natura wyzwań, przestrzeń gry, technologia', 'satysfakcja z rozwiązywania (podróż intelektualna)']], [T('Powłoka', 'Shell'), ['świat, opowieść, bohaterowie, nazwy', 'oprawa audiowizualna, styl, konwencja', 'wrażenia zmysłowe (podróż sensoryczna)']])}
<p>Mieszać można w obu warstwach: <b>Szkielet</b> jednej gry z <b>Powłoką</b> innej (szachy w świecie kosmicznym), dwa Szkielety (karty + roguelike) albo dwie Powłoki (western + steampunk). Zasada nadrzędna: <b>projektuj od funkcji do formy</b> – forma ma wspierać to, co gra robi.</p>
<h2>Udane hybrydy</h2>
${TABLE(['Gra', 'Co połączono', 'Efekt'], [
  ['Slay the Spire', 'gra karciana (deckbuilding) + roguelike', 'każda partia to nowa talia i nowe decyzje'],
  ['Vampire Survivors', 'roguelite + automatyczne strzelanie + ulepszenia', 'proste sterowanie, ogromna satysfakcja z rozwoju'],
  ['Stardew Valley', 'symulator farmy + RPG + relacje z mieszkańcami + lochy', 'spokojna pętla dnia z celami na wiele godzin'],
  ['Frostpunk', 'city builder + survival + wybory moralne', 'zarządzanie miastem staje się dylematem etycznym'],
  ['Crypt of the NecroDancer', 'roguelike + gra rytmiczna', 'każdy ruch w rytm muzyki'],
  ['Cuphead', 'boss rush + styl kreskówek z lat 30.', 'wysoki poziom trudności w ręcznie rysowanej oprawie'],
])}
<h2>Jak mieszać mądrze?</h2>
${STEPS([
  ['🧩', 'Wybierz rdzeń', 'Jedna mechanika jest główna (np. walka), druga ją wzbogaca (np. budowanie talii).'],
  ['🔗', 'Połącz pętle', 'Efekt jednej mechaniki musi zasilać drugą: plony z farmy → mikstury na lochy → łup → lepsza farma.'],
  ['⏱️', 'Uzgodnij tempo', 'Szybka zręcznościówka i powolna strategia rzadko dobrze się łączą bez pauzy lub trybów.'],
  ['🧠', 'Pilnuj obciążenia', 'Każda nowa mechanika to coś do nauczenia. Wprowadzaj je stopniowo.'],
  ['🎨', 'Spójna Powłoka', 'Styl graficzny i dźwięk mają tłumaczyć mieszankę, a nie mylić gracza.'],
])}
${WARN('„Frankenstein design” – doklejanie mechanik, bo są modne (crafting, otwarty świat, battle royale), bez związku z rdzeniem gry. Pytaj: czy ta mechanika wzmacnia doświadczenie, które chcę dać?')}
${DEMO('palette')}
${KEY('Dobra hybryda to nie suma dwóch gier, tylko <b>nowa całość</b>, w której mechaniki się wzajemnie napędzają, a Powłoka spina je w spójne doświadczenie.')}
${SRC(`${GB1}, rozdz. 20 „Style projektowania gier” (Szkielet i Powłoka); ${T3G}, rozdz. 3 i 4.2.`)}`,
      `${KAPI('Many hits started with: “What if we combine X with Y?”. A roguelike with cards? A farm with dungeons? Puzzles with rhythm? Today we learn to mix genres so we get a tasty cake, not a soggy one.')}
<h2>Skeleton and Shell</h2>
<p>The Gamebook authors split game elements into two groups:</p>
${VS(['Skeleton', ['rules, procedures, goals, objects and attributes', 'the nature of challenges, game space, technology', 'satisfaction from solving (intellectual journey)']], ['Shell', ['world, story, heroes, names', 'audiovisual style, convention', 'sensory impressions (sensory journey)']])}
<p>You can mix both layers: the <b>Skeleton</b> of one game with the <b>Shell</b> of another (chess in space), two Skeletons (cards + roguelike) or two Shells (western + steampunk). The rule: <b>design from function to form</b> – form should support what the game does.</p>
<h2>Successful hybrids</h2>
${TABLE(['Game', 'What was combined', 'Effect'], [
  ['Slay the Spire', 'card game (deckbuilding) + roguelike', 'every run is a new deck and new decisions'],
  ['Vampire Survivors', 'roguelite + auto-shooting + upgrades', 'simple controls, huge satisfaction from growth'],
  ['Stardew Valley', 'farming sim + RPG + relationships + dungeons', 'a calm daily loop with goals for many hours'],
  ['Frostpunk', 'city builder + survival + moral choices', 'managing a city becomes an ethical dilemma'],
  ['Crypt of the NecroDancer', 'roguelike + rhythm game', 'every move to the beat'],
  ['Cuphead', 'boss rush + 1930s cartoon style', 'high difficulty in hand-drawn art'],
])}
<h2>How to mix wisely</h2>
${STEPS([
  ['🧩', 'Pick a core', 'One mechanic is primary (e.g. combat), the other enriches it (e.g. deckbuilding).'],
  ['🔗', 'Connect the loops', 'One mechanic’s output feeds the other: farm crops → potions for dungeons → loot → a better farm.'],
  ['⏱️', 'Match the pace', 'Fast action and slow strategy rarely mix well without pauses or modes.'],
  ['🧠', 'Watch the load', 'Every new mechanic is something to learn. Introduce them gradually.'],
  ['🎨', 'A coherent Shell', 'Art and sound should explain the mix, not confuse the player.'],
])}
${WARN('“Frankenstein design” – bolting on trendy mechanics (crafting, open world, battle royale) unrelated to the core. Ask: does this mechanic strengthen the experience I want to give?')}
${DEMO('palette')}
${KEY('A good hybrid is not two games added together but <b>a new whole</b> in which mechanics drive each other and the Shell ties them into one experience.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 20 (Skeleton and Shell); Turniej Trojgamiczny 2025/26 compendium, ch. 3 and 4.2.')}`),
      tasks: [
        QZ(1, T('Które elementy należą do <b>Powłoki</b> gry?', 'Which elements belong to a game’s <b>Shell</b>?'), [T('styl graficzny, muzyka, opowieść', 'art style, music, story'), T('zasady i procedury', 'rules and procedures'), T('cel gry', 'the goal of the game'), T('atrybuty obiektów', 'object attributes')], T('Powłoka to forma: świat, estetyka, narracja.', 'The Shell is form: world, aesthetics, narrative.')),
        MATCH(1, T('Połącz grę z tym, co w niej połączono.', 'Match the game with what it combines.'), [['Slay the Spire', T('karty + roguelike', 'cards + roguelike')], ['Crypt of the NecroDancer', T('roguelike + rytm', 'roguelike + rhythm')], ['Frostpunk', T('budowa miasta + przetrwanie + moralność', 'city building + survival + morality')], ['Stardew Valley', T('farma + RPG + relacje', 'farming + RPG + relationships')]], T('Hybrydy łączą Szkielety różnych gatunków.', 'Hybrids combine Skeletons of different genres.')),
        CAT(1, T('Szkielet czy Powłoka?', 'Skeleton or Shell?'), [T('Szkielet', 'Skeleton'), T('Powłoka', 'Shell')], [[T('limit ruchów na turę', 'a move limit per turn'), 0], [T('zasada: dotknięcie lawy kończy grę', 'rule: touching lava ends the game'), 0], [T('cel: zebrać 3 klucze', 'goal: collect 3 keys'), 0], [T('muzyka inspirowana słowiańskimi pieśniami', 'music inspired by Slavic songs'), 1], [T('cyberpunkowe ilustracje', 'cyberpunk illustrations'), 1], [T('imię bohatera i jego historia', 'the hero’s name and backstory'), 1]], T('Szkielet = system formalny, Powłoka = forma.', 'Skeleton = formal system, Shell = form.')),
        ORD(2, T('Ułóż pętlę hybrydy „farma + lochy” tak, by mechaniki się napędzały.', 'Order the “farm + dungeon” hybrid loop so mechanics feed each other.'), [T('uprawiasz zioła na farmie', 'grow herbs on the farm'), T('warzysz z nich mikstury', 'brew potions from them'), T('schodzisz do lochów z miksturami', 'go into the dungeon with potions'), T('przynosisz łup i nasiona rzadkich roślin', 'bring back loot and rare seeds'), T('rozbudowujesz farmę', 'expand the farm')], T('Wynik jednej mechaniki jest wejściem drugiej.', 'One mechanic’s output is another’s input.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Każda modna mechanika poprawi grę.', 'Every trendy mechanic improves a game.'), false], [T('Nowe mechaniki warto wprowadzać stopniowo.', 'New mechanics are best introduced gradually.'), true], [T('Forma powinna wspierać funkcję gry.', 'Form should support the game’s function.'), true], [T('Szybka zręcznościówka zawsze idealnie łączy się z powolną strategią.', 'Fast action always mixes perfectly with slow strategy.'), false]], T('Liczy się spójność, tempo i obciążenie gracza.', 'Coherence, pace and player load matter.')),
        MS(2, T('Które pytania warto zadać przed dodaniem nowej mechaniki do hybrydy?', 'Which questions should you ask before adding a mechanic to a hybrid?'), [T('Czy zasila główną pętlę?', 'Does it feed the core loop?'), T('Czy pasuje do tempa gry?', 'Does it fit the game’s pace?'), T('Ile gracz musi się nauczyć?', 'How much must the player learn?')], [T('Czy jest teraz modna?', 'Is it trendy right now?'), T('Czy konkurencja ma ją w zwiastunie?', 'Does a competitor show it in a trailer?')], T('Moda to zły powód – liczy się wpływ na doświadczenie.', 'Trends are a bad reason – impact on experience matters.')),
        QZ(2, T('Czym jest „Frankenstein design”?', 'What is “Frankenstein design”?'), [T('doklejaniem niepowiązanych mechanik, bo są modne', 'bolting on unrelated mechanics because they are trendy'), T('projektowaniem horrorów', 'designing horror games'), T('łączeniem tylko dwóch Powłok', 'combining only two Shells'), T('projektowaniem od funkcji do formy', 'designing from function to form')], T('Efekt: chaotyczna gra bez spójnego rdzenia.', 'Result: a chaotic game without a coherent core.')),
        ERR(3, T('Opis hybrydy ma jeden pomysł, który psuje spójność. Kliknij go.', 'A hybrid pitch has one idea that breaks coherence. Click it.'), [T('Gra: spokojna gra o prowadzeniu herbaciarni dla zmęczonych podróżnych', 'Game: a cosy game about running a tea house for tired travellers'), T('Rdzeń: dobierasz herbatę do nastroju gościa', 'Core: you match tea to the guest’s mood'), T('Druga mechanika: zbierasz zioła w ogrodzie, by odkrywać nowe smaki', 'Second mechanic: gather garden herbs to discover new flavours'), T('Trzecia mechanika: co 5 minut tryb battle royale ze 100 graczami', 'Third mechanic: a 100-player battle royale every 5 minutes'), T('Styl: akwarelowa grafika i ciche ambienty', 'Style: watercolour art and quiet ambience')], 3, T('Battle royale przeczy spokojnemu doświadczeniu i nie łączy się z rdzeniem.', 'Battle royale contradicts the calm experience and is unrelated to the core.'), { fix: T('Np. „Trzecia mechanika: rozmowy z gośćmi odblokowują ich historie i nowe przepisy”.', 'E.g. “Third mechanic: chats with guests unlock their stories and new recipes”.') }),
        FILL(3, T('Uzupełnij zasadę Gamebooka.', 'Complete the Gamebook rule.'), T('Projektuj od __{funkcji}__ do __{formy}__.', 'Design from __{function}__ to __{form}__.'), T('Forma (Powłoka) ma wspierać funkcję (Szkielet).', 'Form (Shell) supports function (Skeleton).')),
        PROJ(3, T('Zaprojektuj <b>hybrydę</b> dwóch gatunków, które rzadko się łączy.', 'Design a <b>hybrid</b> of two rarely mixed genres.'), [[T('Jakie gatunki łączysz? Który jest rdzeniem?', 'Which genres? Which is the core?'), 12, ''], [T('Pętla: jak jedna mechanika zasila drugą?', 'The loop: how does one feed the other?'), 20, T('X daje… → Y wykorzystuje… → …', 'X gives… → Y uses… → …')], [T('Powłoka: świat i styl, które spinają całość', 'The Shell: world and style tying it together'), 15, '']], [T('Mechaniki się napędzają, a nie tylko leżą obok siebie.', 'The mechanics drive each other, not just sit side by side.'), T('Sprawdziłem/am, czy tempo obu gatunków do siebie pasuje.', 'I checked the two paces match.')]),
      ],
    }),
    LES('indie', T('Gry indie i AAA – różnice w produkcji', 'Indie and AAA games – production differences'), {
      theory: T(`
${KAPI('Gry robią i jednoosobowe „samotne wilki”, i armie po kilkaset osób. Rozmiar projektu zmienia wszystko: budżet, sposób pracy, ryzyko i… to, jaką grę w ogóle warto zrobić.')}
<h2>Jak mierzymy skalę projektu?</h2>
<p>Nie po długości gry! Mała gra może zapewnić setki godzin zabawy, a wielki hit można skończyć w osiem. Liczą się trzy rzeczy: <b>budżet</b>, <b>wielkość zespołu</b> i <b>czas produkcji</b>.</p>
${TABLE(['', '🌱 Indie', '🌳 AA / AA+', '🏰 AAA'], [
  ['Zespół', '1–15 osób', 'ok. 30–150 osób', '500+ osób i podwykonawcy'],
  ['Budżet', 'od zera do kilku mln zł', 'kilkadziesiąt mln zł', 'często 100–200+ mln dolarów'],
  ['Czas', 'zwykle 1–3 lata', '2–4 lata', '4–8 lat'],
  ['Mocna strona', 'odwaga, oryginalny pomysł', 'unikalny styl, specjalizacja', 'skala, technologia, jakość'],
  ['Ryzyko', 'brak pieniędzy, wypalenie', 'konkurencja z gigantami', 'ogromny koszt porażki'],
  ['Przykłady', 'Manor Lords, Stardew Valley, Hollow Knight', 'This War of Mine, Frostpunk, Silent Hill 2 (remake)', 'Wiedźmin 3, Cyberpunk 2077, Dying Light'],
])}
<h2>Jak to wygląda w praktyce?</h2>
${VS(['Indie', ['jedna osoba robi wiele rzeczy: kod, grafikę, marketing', 'własne pieniądze, granty, crowdfunding, wydawca indie', 'szybkie decyzje, eksperymenty', 'sprzedaż głównie cyfrowa (Steam, itch.io, konsole)']], ['AAA', ['wąscy specjaliści (np. tylko oświetlenie lasów)', 'wielki wydawca lub studio na giełdzie', 'procedury, wiele działów, zarządzanie ryzykiem', 'ogromne kampanie marketingowe, premiery na wielu platformach']])}
<p>Ponad <b>70% polskich firm</b> to małe zespoły (do 16 osób), a jednocześnie Polska ma światowej klasy studia AAA (CD Projekt RED, Techland) i AA+ (11 bit studios, Bloober Team). „Manor Lords” – symulator budowy średniowiecznego miasta tworzony głównie przez jedną osobę – w 2024 r. trafił na szczyty list sprzedaży.</p>
${TIP('Twój szkolny zespół to klasyczne <b>indie</b>. Waszą siłą jest pomysł, nie budżet – zróbcie małą grę, ale dopracowaną.')}
<h2>Wydawca czy samodzielnie?</h2>
<ul>
<li><b>Self-publishing</b> – pełna kontrola i cały zysk, ale też cały marketing i ryzyko na Twojej głowie.</li>
<li><b>Wydawca</b> – finansowanie, marketing, porty na konsole, kontakty; w zamian część przychodów i wpływ na decyzje.</li>
<li><b>Granty i konkursy</b> – w Polsce np. programy wspierające gamedev, konkursy dla młodych twórców, akceleratory.</li>
</ul>
${KEY('Skalę mierzymy <b>budżetem, zespołem i czasem</b>. Indie wygrywa pomysłem i odwagą, AAA – rozmachem i technologią. Branża wybacza bycie małym, ale nie wybacza bycia nudnym.')}
${SRC(`${T3G}, rozdz. 5 „Od garażu do AAA – rozmiar ma znaczenie”.`)}`,
      `${KAPI('Games are made both by solo “lone wolves” and by armies of hundreds. Project size changes everything: budget, workflow, risk and… what kind of game is worth making at all.')}
<h2>How do we measure scale?</h2>
<p>Not by game length! A small game can offer hundreds of hours and a big hit can be finished in eight. Three things matter: <b>budget</b>, <b>team size</b> and <b>production time</b>.</p>
${TABLE(['', '🌱 Indie', '🌳 AA / AA+', '🏰 AAA'], [
  ['Team', '1–15 people', 'about 30–150', '500+ plus contractors'],
  ['Budget', 'from zero to a few million PLN', 'tens of millions PLN', 'often 100–200+ million USD'],
  ['Time', 'usually 1–3 years', '2–4 years', '4–8 years'],
  ['Strength', 'courage, an original idea', 'unique style, specialisation', 'scale, technology, quality'],
  ['Risk', 'no money, burnout', 'competing with giants', 'a huge cost of failure'],
  ['Examples', 'Manor Lords, Stardew Valley, Hollow Knight', 'This War of Mine, Frostpunk, Silent Hill 2 (remake)', 'The Witcher 3, Cyberpunk 2077, Dying Light'],
])}
<h2>In practice</h2>
${VS(['Indie', ['one person does many things: code, art, marketing', 'own money, grants, crowdfunding, an indie publisher', 'fast decisions, experiments', 'mostly digital sales (Steam, itch.io, consoles)']], ['AAA', ['narrow specialists (e.g. only forest lighting)', 'a big publisher or a listed studio', 'procedures, many departments, risk management', 'huge marketing, multi-platform launches']])}
<p>Over <b>70% of Polish studios</b> are small teams (up to 16 people), yet Poland has world-class AAA (CD Projekt RED, Techland) and AA+ studios (11 bit studios, Bloober Team). “Manor Lords” – a medieval city builder made mostly by one person – topped the sales charts in 2024.</p>
${TIP('Your school team is classic <b>indie</b>. Your strength is the idea, not the budget – make a small but polished game.')}
<h2>Publisher or self-publishing?</h2>
<ul>
<li><b>Self-publishing</b> – full control and all the profit, but also all the marketing and risk.</li>
<li><b>Publisher</b> – funding, marketing, console ports, contacts; in return a share of revenue and influence on decisions.</li>
<li><b>Grants and competitions</b> – e.g. game dev support programmes, young creator contests, accelerators.</li>
</ul>
${KEY('Scale is measured by <b>budget, team and time</b>. Indie wins with ideas and courage, AAA with scope and technology. The industry forgives being small, never being boring.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 5 “From the garage to AAA – size matters”.')}`),
      tasks: [
        QZ(1, T('Po czym branża mierzy skalę projektu?', 'How does the industry measure project scale?'), [T('budżet, wielkość zespołu i czas produkcji', 'budget, team size and production time'), T('długość gry w godzinach', 'game length in hours'), T('liczba poziomów', 'number of levels'), T('ocena PEGI', 'PEGI rating')], T('Długość gry nie mówi o skali produkcji.', 'Game length says nothing about production scale.')),
        QZ(1, T('Jak czyta się skrót AAA?', 'How is AAA read?'), ['triple-A', 'a-a-a-plus', 'trzy asy', 'ace'], T('Triple-A – najwyższa liga budżetowa.', 'Triple-A – the top budget league.')),
        CAT(1, T('Indie czy AAA?', 'Indie or AAA?'), ['indie', 'AAA'], [[T('jedna osoba robi kod, grafikę i marketing', 'one person does code, art and marketing'), 0], [T('finansowanie z crowdfundingu', 'crowdfunding'), 0], [T('szybkie, odważne eksperymenty', 'fast, bold experiments'), 0], [T('zespół 500+ osób w kilku krajach', 'a 500+ team in several countries'), 1], [T('budżet ponad 100 mln dolarów', 'a budget over 100 million USD'), 1], [T('specjalista tylko od oświetlenia', 'a lighting-only specialist'), 1]], T('Skala zmienia sposób pracy.', 'Scale changes how people work.')),
        MATCH(2, T('Połącz grę z klasą produkcji.', 'Match the game with its production class.'), [['Manor Lords', T('indie (głównie jedna osoba)', 'indie (mostly one person)')], ['Frostpunk', T('AA+ (średnie studio)', 'AA+ (mid-size studio)')], [T('Wiedźmin 3', 'The Witcher 3'), 'AAA'], ['Stardew Valley', T('indie (jeden twórca)', 'indie (solo creator)')]], T('Polska ma przykłady w każdej klasie.', 'Poland has examples in every class.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Ponad 70% polskich firm gamedev to małe zespoły.', 'Over 70% of Polish game companies are small teams.'), true], [T('Gra AAA powstaje zwykle w kilka miesięcy.', 'An AAA game is usually made in a few months.'), false], [T('Wydawca może sfinansować grę w zamian za część przychodów.', 'A publisher may fund a game for a share of revenue.'), true], [T('Mała gra nie może zapewnić setek godzin zabawy.', 'A small game cannot provide hundreds of hours of fun.'), false]], T('AAA to 4–8 lat; małe gry bywają bardzo długie.', 'AAA takes 4–8 years; small games can be very long.')),
        MS(2, T('Co zyskujesz, wydając grę z <b>wydawcą</b>?', 'What do you gain by releasing with a <b>publisher</b>?'), [T('finansowanie', 'funding'), T('pomoc w marketingu', 'marketing help'), T('porty na konsole i kontakty', 'console ports and contacts')], [T('100% przychodów dla siebie', '100% of revenue for yourself'), T('pełną kontrolę nad każdą decyzją', 'full control over every decision')], T('W zamian oddajesz część zysku i kontroli.', 'In return you give up some profit and control.')),
        NUM(2, T('Gra indie kosztuje 40 zł. Platforma zabiera 30%, a wydawca połowę tego, co zostaje. Ile zł z jednej kopii trafia do twórców?', 'An indie game costs 40 PLN. The platform takes 30% and the publisher half of the rest. How many PLN per copy go to the developers?'), 14, T('40 × 0,7 = 28 zł; połowa = 14 zł.', '40 × 0.7 = 28 PLN; half = 14 PLN.'), { unit: T('zł', 'PLN') }),
        ERR(3, T('Plan uczniowskiego zespołu (3 osoby, 6 miesięcy) ma jeden nierealny punkt. Kliknij go.', 'A student team plan (3 people, 6 months) has one unrealistic point. Click it.'), [T('Gra: platformówka 2D w stylu pixel art', 'Game: a 2D pixel-art platformer'), T('Zakres: 3 krótkie poziomy i jeden boss', 'Scope: 3 short levels and one boss'), T('Silnik: darmowy, znany zespołowi', 'Engine: free, known to the team'), T('Dodatkowo: otwarty świat 100 km² z pełnym dubbingiem w 10 językach', 'Also: a 100 km² open world fully voiced in 10 languages'), T('Premiera: itch.io i szkolny pokaz', 'Release: itch.io and a school showcase')], 3, T('Otwarty świat z dubbingiem to skala AAA, nie 3-osobowego zespołu w 6 miesięcy.', 'An open world with voice acting is AAA scale, not a team of 3 in 6 months.'), { fix: T('Usunąć albo zastąpić np. „mapa świata łącząca poziomy i napisy po polsku i angielsku”.', 'Remove it or replace with e.g. “a world map linking levels, subtitles in two languages”.') }),
        QZ(3, T('Dlaczego studia AA często stawiają na <b>specjalizację</b> (np. horrory psychologiczne)?', 'Why do AA studios often <b>specialise</b> (e.g. psychological horror)?'), [T('by wygrać z gigantami jakością w wąskiej dziedzinie', 'to beat the giants with quality in a niche'), T('bo prawo zabrania im robić inne gatunki', 'because the law forbids other genres'), T('bo nie mogą wydawać na PC', 'because they cannot release on PC'), T('bo specjalizacja nic nie kosztuje', 'because specialisation costs nothing')], T('Mistrzostwo w niszy to przewaga konkurencyjna.', 'Mastery of a niche is a competitive edge.')),
        PROJ(3, T('Wybierz jedną klasę (indie, AA, AAA) i opisz <b>grę, która do niej pasuje</b>.', 'Choose one class (indie, AA, AAA) and describe <b>a game that fits it</b>.'), [[T('Klasa i pomysł na grę', 'Class and game idea'), 12, ''], [T('Zespół, budżet i czas – realistycznie', 'Team, budget and time – realistically'), 15, ''], [T('Dlaczego ten pomysł pasuje do tej skali?', 'Why does this idea fit this scale?'), 15, '']], [T('Liczby są zgodne z tabelą z lekcji.', 'The numbers match the lesson table.'), T('Wskazałem/am mocną stronę i ryzyko.', 'I named a strength and a risk.')]),
      ],
    }),
    LES('silnik', T('Wybór silnika do tworzenia gier', 'Choosing a game engine'), {
      theory: T(`
${KAPI('Silnik gry to Twój cyfrowy warsztat: łączy grafikę, dźwięk, fizykę, sterowanie i skrypty w jedną grę. Nie musisz pisać wszystkiego od zera – ale musisz wybrać mądrze!')}
<h2>Co daje silnik?</h2>
<p>Renderowanie grafiki 2D/3D, fizykę i kolizje, obsługę wejścia (klawiatura, pad, dotyk), dźwięk, animacje, edytor scen, system skryptów i <b>eksport na różne platformy</b>. Silnik to jak klocki LEGO połączone z warsztatem stolarskim.</p>
<h2>Popularne silniki</h2>
${CARDS([
  ['🟦', 'Unity', 'Język <b>C#</b>. Bardzo popularny wśród indie i na urządzeniach mobilnych, 2D i 3D, ogromna społeczność i sklep z assetami. Darmowy plan do pewnego progu przychodów.'],
  ['⬛', 'Unreal Engine', '<b>C++</b> i wizualne skrypty <b>Blueprints</b>. Grafika najwyższej klasy (Lumen, Nanite), standard w AAA i filmie. Wymaga mocnego sprzętu; opłata licencyjna od przychodu po przekroczeniu progu.'],
  ['🤖', 'Godot', 'Darmowy i otwarty (licencja MIT), lekki, świetny do 2D, język <b>GDScript</b> (podobny do Pythona) lub C#. Bez opłat i tantiem.'],
  ['🟩', 'GameMaker', 'Szybkie tworzenie gier 2D, język <b>GML</b>. Powstały na nim m.in. „Undertale” i „Hyper Light Drifter”.'],
  ['🧱', 'Silniki bez kodu', '<b>Construct</b>, <b>GDevelop</b>, <b>RPG Maker</b>, <b>Scratch</b> – logika z klocków lub zdarzeń; idealne na start i game jamy.'],
  ['🏭', 'Własne silniki', 'Duże studia mają własne technologie (np. REDengine w CD Projekt RED, C-Engine w Techlandzie), choć coraz częściej przechodzą na Unreal.'],
])}
<h2>Jak wybrać?</h2>
${TABLE(['Kryterium', 'Pytanie'], [
  ['🎮 Rodzaj gry', '2D czy 3D? Jak ważna jest grafika?'],
  ['🖥️ Platforma', 'PC, telefon, konsola, przeglądarka, VR? Czy silnik eksportuje tam łatwo?'],
  ['🧑‍💻 Umiejętności', 'Znamy C#, C++, Pythona? A może wolimy wizualne skrypty?'],
  ['💻 Sprzęt', 'Czy komputery w pracowni uciągną ciężki silnik?'],
  ['💰 Licencja i koszty', 'Czy silnik jest darmowy? Czy są opłaty od przychodu?'],
  ['📚 Społeczność', 'Ile jest kursów, forów, gotowych rozwiązań?'],
  ['⏱️ Czas', 'Ile mamy czasu na naukę narzędzia przed produkcją?'],
])}
${DEMO('screens')}
${TIP('Na start wybierz silnik, który pozwoli Ci <b>najszybciej skończyć małą grę</b>. Umiejętności projektowe przenosi się między silnikami – a pierwszy silnik nie jest „na zawsze”.')}
${KEY('Nie ma „najlepszego” silnika – jest najlepszy <b>do Twojego projektu, zespołu i sprzętu</b>. Unity i Godot to świetny start, Unreal – gdy liczy się grafika 3D, narzędzia bez kodu – gdy liczy się czas.')}
${SRC(`${T3G}, rozdz. 4.3 i 6.1 „Trzy filary nowoczesnego warsztatu twórcy”; dokumentacja silników Unity, Unreal Engine i Godot.`)}`,
      `${KAPI('A game engine is your digital workshop: it combines graphics, sound, physics, input and scripts into one game. You do not need to write everything from scratch – but you must choose wisely!')}
<h2>What does an engine give you?</h2>
<p>2D/3D rendering, physics and collisions, input (keyboard, gamepad, touch), audio, animation, a scene editor, scripting and <b>export to many platforms</b>. An engine is like LEGO bricks plus a carpenter’s workshop.</p>
<h2>Popular engines</h2>
${CARDS([
  ['🟦', 'Unity', '<b>C#</b>. Very popular with indies and on mobile, 2D and 3D, a huge community and asset store. Free plan up to a revenue threshold.'],
  ['⬛', 'Unreal Engine', '<b>C++</b> and visual <b>Blueprints</b>. Top-tier graphics (Lumen, Nanite), the AAA and film standard. Needs strong hardware; a royalty on revenue above a threshold.'],
  ['🤖', 'Godot', 'Free and open source (MIT licence), light, great for 2D, <b>GDScript</b> (Python-like) or C#. No fees or royalties.'],
  ['🟩', 'GameMaker', 'Fast 2D game making, <b>GML</b>. “Undertale” and “Hyper Light Drifter” were made with it.'],
  ['🧱', 'No-code engines', '<b>Construct</b>, <b>GDevelop</b>, <b>RPG Maker</b>, <b>Scratch</b> – logic from blocks or events; ideal for beginners and jams.'],
  ['🏭', 'In-house engines', 'Big studios have their own tech (e.g. REDengine at CD Projekt RED, C-Engine at Techland), though many move to Unreal.'],
])}
<h2>How to choose?</h2>
${TABLE(['Criterion', 'Question'], [
  ['🎮 Game type', '2D or 3D? How important is the graphics?'],
  ['🖥️ Platform', 'PC, phone, console, browser, VR? Does the engine export there easily?'],
  ['🧑‍💻 Skills', 'Do we know C#, C++, Python? Or prefer visual scripting?'],
  ['💻 Hardware', 'Can the lab computers handle a heavy engine?'],
  ['💰 Licence and costs', 'Is it free? Are there revenue fees?'],
  ['📚 Community', 'How many courses, forums, ready solutions?'],
  ['⏱️ Time', 'How long can we learn the tool before production?'],
])}
${DEMO('screens')}
${TIP('At the start pick the engine that lets you <b>finish a small game fastest</b>. Design skills transfer between engines – your first engine is not “forever”.')}
${KEY('There is no “best” engine – only the best <b>for your project, team and hardware</b>. Unity and Godot are a great start, Unreal when 3D graphics matter, no-code tools when time matters.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 4.3 and 6.1; Unity, Unreal Engine and Godot documentation.')}`),
      tasks: [
        QZ(1, T('Jakiego języka używa się głównie w <b>Unity</b>?', 'Which language is mainly used in <b>Unity</b>?'), ['C#', 'GML', 'GDScript', 'PHP'], T('Unity = C#.', 'Unity = C#.')),
        QZ(1, T('Jak nazywa się system wizualnych skryptów w Unreal Engine?', 'What is Unreal Engine’s visual scripting system called?'), ['Blueprints', 'Prefabs', 'Nodes.js', 'Scratch'], T('Blueprints – logika z połączonych „pudełek”.', 'Blueprints – logic from connected boxes.')),
        MATCH(1, T('Połącz silnik z językiem.', 'Match the engine with its language.'), [['Unity', 'C#'], ['Unreal Engine', T('C++ i Blueprints', 'C++ and Blueprints')], ['Godot', 'GDScript'], ['GameMaker', 'GML']], T('Każdy silnik ma swój główny język.', 'Each engine has its main language.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Godot jest darmowy i ma otwarty kod.', 'Godot is free and open source.'), true], [T('Unreal Engine działa płynnie na każdym starym komputerze.', 'Unreal Engine runs smoothly on any old computer.'), false], [T('Silnik pozwala eksportować grę na różne platformy.', 'An engine lets you export a game to various platforms.'), true], [T('Na Scratchu nie da się zrobić żadnej gry.', 'You cannot make any game in Scratch.'), false]], T('Unreal wymaga mocnego sprzętu, a Scratch to świetne narzędzie startowe.', 'Unreal needs strong hardware; Scratch is a great starter.')),
        MS(2, T('Które kryteria są ważne przy wyborze silnika dla szkolnego zespołu?', 'Which criteria matter when a school team picks an engine?'), [T('moc komputerów w pracowni', 'lab computer power'), T('języki, które zna zespół', 'languages the team knows'), T('licencja i koszty', 'licence and costs'), T('docelowa platforma', 'target platform')], [T('który silnik ma najładniejsze logo', 'which engine has the nicest logo')], T('Liczy się projekt, zespół, sprzęt i koszty.', 'Project, team, hardware and costs matter.')),
        CAT(2, T('Który silnik najlepiej pasuje do opisu?', 'Which engine fits best?'), ['Unreal Engine', 'Godot', T('silnik bez kodu', 'no-code engine')], [[T('fotorealistyczna gra 3D na mocne PC', 'a photorealistic 3D game for strong PCs'), 0], [T('wirtualny plan filmowy', 'a virtual film set'), 0], [T('lekka gra 2D, darmowa, bez tantiem', 'a light 2D game, free, no royalties'), 1], [T('otwarty kod, który można zmieniać', 'open-source code you can modify'), 1], [T('8-godzinny jam dla osób, które nie programują', 'an 8-hour jam for non-programmers'), 2], [T('pierwsza gra dziecka w podstawówce', 'a primary-school child’s first game'), 2]], T('Dobieraj narzędzie do zadania.', 'Match the tool to the job.')),
        QZ(2, T('Zespół ma 5-letnie komputery i chce zrobić grę 2D na telefon. Co jest najrozsądniejsze?', 'A team has 5-year-old PCs and wants a 2D phone game. What is most sensible?'), [T('lekki silnik 2D, np. Godot albo Unity', 'a light 2D engine such as Godot or Unity'), T('Unreal z Nanite i Lumen', 'Unreal with Nanite and Lumen'), T('napisanie własnego silnika od zera', 'writing their own engine from scratch'), T('silnik konsolowy bez eksportu na telefon', 'a console engine without mobile export')], T('Lekki silnik z eksportem mobilnym pasuje do sprzętu i celu.', 'A light engine with mobile export fits the hardware and goal.')),
        ORD(3, T('Ułóż kroki rozsądnego wyboru silnika.', 'Order the steps of choosing an engine sensibly.'), [T('określ rodzaj gry i platformę', 'define the game type and platform'), T('sprawdź umiejętności zespołu i sprzęt', 'check team skills and hardware'), T('porównaj 2–3 silniki (licencja, społeczność)', 'compare 2–3 engines (licence, community)'), T('zrób w każdym mini-prototyp', 'make a mini prototype in each'), T('wybierz i zacznij produkcję', 'choose and start production')], T('Najpierw wymagania, potem porównanie i test.', 'Requirements first, then compare and test.')),
        ERR(3, T('Uzasadnienie wyboru silnika ma jeden błędny argument. Kliknij go.', 'An engine choice rationale has one wrong argument. Click it.'), [T('Wybieramy Godota, bo robimy grę 2D.', 'We choose Godot because we make a 2D game.'), T('Godot jest darmowy, więc nie zapłacimy tantiem.', 'Godot is free, so no royalties.'), T('GDScript przypomina Pythona, którego znamy.', 'GDScript resembles Python, which we know.'), T('Godot jest jedynym silnikiem, który obsługuje grafikę 2D.', 'Godot is the only engine that supports 2D graphics.'), T('Godot działa na naszych starszych komputerach.', 'Godot runs on our older computers.')], 3, T('2D obsługują też Unity, GameMaker, Construct i wiele innych.', 'Unity, GameMaker, Construct and many others support 2D too.'), { fix: T('„Godot ma bardzo dobre narzędzia do 2D (osobny silnik 2D, edytor tilemap)”.', '“Godot has very good 2D tools (a dedicated 2D renderer, tilemap editor)”.') }),
        PROJ(3, T('Doradź klasie <b>silnik</b> na projekt: gra przygodowa 2D na PC i przeglądarkę, 4 osoby, 3 miesiące, nikt nie zna C++.', 'Advise your class on an <b>engine</b>: a 2D adventure for PC and browser, 4 people, 3 months, nobody knows C++.'), [[T('Wybrany silnik', 'The chosen engine'), 3, ''], [T('Uzasadnienie według kryteriów z lekcji (min. 4 kryteria)', 'Rationale using the lesson criteria (at least 4)'), 35, ''], [T('Plan B – jaki inny silnik i kiedy?', 'Plan B – which other engine and when?'), 10, '']], [T('Silnik eksportuje na PC i do przeglądarki.', 'The engine exports to PC and browser.'), T('Wziąłem/am pod uwagę brak znajomości C++.', 'I took the lack of C++ into account.')]),
      ],
    }),
  ],
});

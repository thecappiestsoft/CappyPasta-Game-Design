// P1 · 12 (dodatkowe): Platformy wydawnicze; trendy i oceny krytyków; marketing gier; praca zespołowa
CH({
  id: 'rynek', extra: true, icon: { neutral: '📣', archeolog: '📯', astronauta: '📡', cukiernik: '🎀' },
  name: { neutral: T('Wydanie, marketing i zespół', 'Release, marketing and team'), archeolog: T('Wystawa w muzeum', 'The museum exhibition'), astronauta: T('Transmisja na żywo', 'Live broadcast'), cukiernik: T('Wielkie otwarcie cukierni', 'The grand bakery opening') },
  topic: T('Temat dodatkowy. Platformy wydawnicze: Steam, itch.io, GOG, Epic, sklepy konsolowe i mobilne, portale przeglądarkowe, strona sklepu; trendy w gamedevie, recenzje, agregatory, reagowanie na krytykę; marketing: grupa docelowa, haczyk, zwiastun, lista życzeń, festiwale, prasa, twórcy; praca zespołowa: role, kontrakt zespołowy, supermoce, feedback, rozwiązywanie konfliktów', 'Extra topic. Publishing platforms: Steam, itch.io, GOG, Epic, console and mobile stores, browser portals, store pages; trends, reviews, aggregators, responding to critics; marketing: audience, hook, trailer, wishlists, festivals, press, creators; teamwork: roles, team contract, superpowers, feedback, resolving conflicts'),
  ek: ['4.4', '4.3', '1.2'],
  lessons: [
    LES('wydawanie', T('Wydawanie gier – przegląd platform wydawniczych', 'Publishing games – an overview of platforms'), {
      theory: T(`
${KAPI('Gra gotowa! Ale gdzie ją wydać? Każda platforma ma inne zasady, opłaty i odbiorców. Dobra wiadomość: małą grę możesz opublikować już dziś – za darmo.')}
<h2>Gdzie wydaje się gry?</h2>
${TABLE(['Platforma', 'Dla kogo', 'Cechy'], [
  ['🎮 <b>Steam</b>', 'PC (i Steam Deck)', 'największy sklep z grami na PC; jednorazowa opłata za wydanie gry, standardowo 30% prowizji; listy życzeń, Wczesny dostęp, festiwale z demami (Steam Next Fest)'],
  ['🍬 <b>itch.io</b>', 'indie, jamy, eksperymenty', 'darmowa publikacja, gry w przeglądarce, twórca sam ustala cenę i udział platformy; dom game jamów'],
  ['💜 <b>GOG</b>', 'PC, klasyka i gry bez DRM', 'polski sklep grupy CD Projekt; gry bez zabezpieczeń DRM, selekcja tytułów'],
  ['⬛ <b>Epic Games Store</b>', 'PC', 'niższa prowizja niż standard, darmowe gry co tydzień, wybrane tytuły na wyłączność'],
  ['🎮 <b>Sklepy konsolowe</b>', 'PlayStation, Xbox, Nintendo', 'wymagają zgody producenta, dev kitów i certyfikacji; programy dla niezależnych twórców'],
  ['📱 <b>Google Play / App Store</b>', 'telefony i tablety', 'konto deweloperskie (opłata), przegląd aplikacji, zwykle 15–30% prowizji'],
  ['🌐 <b>Portale przeglądarkowe</b>', 'gry webowe', 'gry HTML5 grane bez instalacji, często zarabiające na reklamach'],
  ['🧱 <b>Platformy UGC</b>', 'Roblox, Fortnite (UEFN), Minecraft', 'tworzenie trybów wewnątrz istniejących gier, z podziałem przychodów'],
])}
${WARN('Opłaty i prowizje się zmieniają – przed wydaniem zawsze sprawdź aktualny regulamin platformy.')}
<h2>Strona sklepu – wizytówka gry</h2>
${CARDS([
  ['🖼️', 'Grafika kafelka (capsule)', 'Czytelna nawet w małym rozmiarze: tytuł + bohater + klimat.'],
  ['🎬', 'Zwiastun', 'Rozgrywka w pierwszych sekundach, nie logo studia.'],
  ['📸', 'Zrzuty ekranu', '5–10 najlepszych momentów, pokazujących różne mechaniki.'],
  ['📝', 'Opis i tagi', 'Krótko: co robisz, co jest wyjątkowe; tagi gatunkowe pomagają algorytmom sklepu.'],
  ['⭐', 'Lista życzeń', 'Gracze dodają grę przed premierą – sklep dostaje sygnał, że gra jest ciekawa.'],
  ['🧪', 'Demo', 'Darmowa próbka, często na festiwalach.'],
])}
<h2>Self-publishing czy wydawca?</h2>
<p>Możesz wydać grę <b>sam</b> (pełna kontrola, cały zysk, cała praca) albo z <b>wydawcą</b>, który pomoże w marketingu, finansowaniu, lokalizacji i portach w zamian za część przychodów. Na start: <b>itch.io</b> – darmowo, szybko, idealnie do portfolio i jamów.</p>
${KEY('Każda platforma ma inne <b>zasady, opłaty, odbiorców i wymagania</b>. Strona sklepu z dobrym kafelkiem, zwiastunem i zrzutami ekranu to często pierwsze (i jedyne) spotkanie gracza z grą.')}
${SRC(`${T3G}, rozdz. 2.1–2.3 (Steam, Early Access, GOG, konsole, mobile) i 9.3 (UGC: Roblox, UEFN, Minecraft); regulaminy platform (stan na 2025 r.).`)}`,
      `${KAPI('The game is done! But where to release it? Each platform has different rules, fees and audiences. Good news: you can publish a small game today – for free.')}
<h2>Where are games released?</h2>
${TABLE(['Platform', 'For whom', 'Features'], [
  ['🎮 <b>Steam</b>', 'PC (and Steam Deck)', 'the biggest PC game store; a one-off fee per game, a standard 30% cut; wishlists, Early Access, demo festivals (Steam Next Fest)'],
  ['🍬 <b>itch.io</b>', 'indie, jams, experiments', 'free publishing, browser games, creators set the price and the platform’s share; home of game jams'],
  ['💜 <b>GOG</b>', 'PC, classics and DRM-free games', 'a Polish store from the CD Projekt group; DRM-free, curated'],
  ['⬛ <b>Epic Games Store</b>', 'PC', 'a lower cut than standard, free weekly games, some exclusives'],
  ['🎮 <b>Console stores</b>', 'PlayStation, Xbox, Nintendo', 'need the maker’s approval, dev kits and certification; programmes for independents'],
  ['📱 <b>Google Play / App Store</b>', 'phones and tablets', 'a developer account (fee), app review, usually a 15–30% cut'],
  ['🌐 <b>Browser portals</b>', 'web games', 'HTML5 games without install, often earning from ads'],
  ['🧱 <b>UGC platforms</b>', 'Roblox, Fortnite (UEFN), Minecraft', 'making modes inside existing games, with revenue sharing'],
])}
${WARN('Fees and cuts change – always check the current platform terms before release.')}
<h2>The store page – your game’s business card</h2>
${CARDS([
  ['🖼️', 'Capsule art', 'Readable even small: title + hero + mood.'],
  ['🎬', 'Trailer', 'Gameplay in the first seconds, not the studio logo.'],
  ['📸', 'Screenshots', '5–10 best moments showing different mechanics.'],
  ['📝', 'Description and tags', 'Briefly: what you do, what is unique; genre tags help store algorithms.'],
  ['⭐', 'Wishlist', 'Players add the game before launch – a signal to the store that it is interesting.'],
  ['🧪', 'Demo', 'A free sample, often at festivals.'],
])}
<h2>Self-publishing or a publisher?</h2>
<p>You can publish <b>yourself</b> (full control, all profit, all the work) or with a <b>publisher</b> who helps with marketing, funding, localisation and ports for a share of revenue. To start: <b>itch.io</b> – free, fast, perfect for portfolios and jams.</p>
${KEY('Each platform has different <b>rules, fees, audiences and requirements</b>. A store page with a good capsule, trailer and screenshots is often a player’s first (and only) contact with the game.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 2.1–2.3 and 9.3; platform terms (as of 2025).')}`),
      tasks: [
        QZ(1, T('Która platforma pozwala opublikować grę za darmo i jest domem wielu game jamów?', 'Which platform lets you publish for free and is home to many game jams?'), ['itch.io', T('Sklep PlayStation', 'PlayStation Store'), 'Nintendo eShop', T('telewizja', 'television')], T('itch.io – idealne na start.', 'itch.io – ideal to start.')),
        QZ(1, T('Czym wyróżnia się sklep GOG?', 'What makes GOG stand out?'), [T('gry bez zabezpieczeń DRM', 'DRM-free games'), T('tylko gry mobilne', 'only mobile games'), T('tylko gry w przeglądarce', 'only browser games'), T('brak gier na PC', 'no PC games')], T('Polski sklep z grupy CD Projekt.', 'A Polish store from the CD Projekt group.')),
        MATCH(1, T('Połącz platformę z jej cechą.', 'Match the platform with a feature.'), [['Steam', T('listy życzeń i Wczesny dostęp', 'wishlists and Early Access')], [T('sklepy konsolowe', 'console stores'), T('certyfikacja i dev kity', 'certification and dev kits')], ['Roblox', T('tryby tworzone w istniejącej grze (UGC)', 'modes made inside an existing game (UGC)')], [T('portale przeglądarkowe', 'browser portals'), T('gry HTML5 bez instalacji', 'HTML5 games without install')]], T('Różne drogi do graczy.', 'Different roads to players.')),
        ORD(2, T('Ułóż kroki wydania gry na itch.io.', 'Order the steps of releasing on itch.io.'), [T('załóż konto twórcy', 'create a creator account'), T('przygotuj build i opis', 'prepare the build and description'), T('dodaj zrzuty ekranu i grafikę', 'add screenshots and art'), T('ustaw cenę lub „zapłać ile chcesz”', 'set a price or “pay what you want”'), T('opublikuj i udostępnij link', 'publish and share the link')], T('Prosto i szybko.', 'Simple and fast.')),
        CAT(2, T('Dobra czy słaba praktyka na stronie sklepu?', 'Good or poor store page practice?'), [T('dobra', 'good'), T('słaba', 'poor')], [[T('rozgrywka w pierwszych sekundach zwiastuna', 'gameplay in the first seconds of the trailer'), 0], [T('kafelek czytelny w małym rozmiarze', 'a capsule readable at small size'), 0], [T('trafne tagi gatunkowe', 'accurate genre tags'), 0], [T('zwiastun zaczyna się od 30 sekund logotypów', 'a trailer opening with 30 seconds of logos'), 1], [T('zrzuty ekranu z menu opcji', 'screenshots of the options menu'), 1], [T('opis na 5 stron bez akapitów', 'a 5-page description without paragraphs'), 1]], T('Pokaż grę szybko i czytelnie.', 'Show the game quickly and clearly.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Lista życzeń przed premierą pomaga grze w sklepie.', 'Pre-launch wishlists help a game in the store.'), true], [T('Na konsolę można wydać grę bez zgody producenta konsoli.', 'You can release on a console without the maker’s approval.'), false], [T('Opłaty i prowizje platform mogą się zmieniać.', 'Platform fees and cuts can change.'), true], [T('Demo nie ma sensu, bo gracze nic nie kupią.', 'A demo is pointless because players will not buy.'), false]], T('Konsole wymagają zgody; dema budują zainteresowanie.', 'Consoles need approval; demos build interest.')),
        NUM(2, T('Gra kosztuje 40 zł, a platforma pobiera 30% prowizji. Ile zł trafia do twórcy z każdej kopii (pomijając podatki)?', 'A game costs 40 PLN and the platform takes 30%. How many PLN per copy go to the developer (ignoring taxes)?'), 28, T('40 × 0,7 = 28 zł.', '40 × 0.7 = 28 PLN.'), { unit: T('zł', 'PLN') }),
        MS(3, T('Co zyskujesz, wydając grę z wydawcą?', 'What do you gain by releasing with a publisher?'), [T('pomoc w marketingu', 'marketing help'), T('finansowanie', 'funding'), T('lokalizację i porty', 'localisation and ports')], [T('cały przychód dla siebie', 'all revenue for yourself'), T('brak jakichkolwiek ustaleń umownych', 'no contractual arrangements at all')], T('W zamian oddajesz część przychodów.', 'In return you give a share of revenue.')),
        ERR(3, T('Plan wydania pierwszej szkolnej gry ma jeden nierealny punkt. Kliknij go.', 'A first school game release plan has one unrealistic point. Click it.'), [T('Wydajemy grę w przeglądarce na itch.io', 'We release a browser game on itch.io'), T('Robimy 20-sekundowy film z rozgrywki', 'We make a 20-second gameplay video'), T('Pokazujemy grę na szkolnym dniu otwartym', 'We show the game at the school open day'), T('W przyszłym tygodniu wydajemy ją też na PlayStation 5', 'Next week we also release it on PlayStation 5'), T('Zbieramy opinie i wydajemy aktualizację', 'We collect feedback and release an update')], 3, T('Wydanie na konsolę wymaga zgody producenta, dev kitów i certyfikacji.', 'A console release needs the maker’s approval, dev kits and certification.'), { fix: T('Konsole jako cel na później, np. z wydawcą, po sukcesie wersji PC.', 'Consoles as a later goal, e.g. with a publisher after PC success.') }),
        PROJ(3, T('Zaplanuj <b>stronę sklepu</b> swojej gry (np. na itch.io lub Steam).', 'Plan your game’s <b>store page</b> (e.g. on itch.io or Steam).'), [[T('Platforma i dlaczego', 'Platform and why'), 10, ''], [T('Opis gry (maks. 3 zdania) i 5 tagów', 'Game description (max 3 sentences) and 5 tags'), 25, ''], [T('Co pokażesz na kafelku, w zwiastunie i na zrzutach ekranu?', 'What will the capsule, trailer and screenshots show?'), 20, '']], [T('Zwiastun zaczyna się od rozgrywki.', 'The trailer opens with gameplay.'), T('Opis mówi, co robi gracz i co jest wyjątkowe.', 'The description says what players do and what is unique.')]),
      ],
    }),
    LES('trendy', T('Trendy w gamedevie i jak odnosić się do ocen krytyków', 'Game dev trends and responding to critics'), {
      theory: T(`
${KAPI('Branża gier zmienia się szybciej niż pogoda! Dziś wszyscy grają w jedno, jutro w drugie. Jak śledzić trendy, nie tracąc własnego pomysłu? I co zrobić, gdy ktoś skrytykuje Twoją grę?')}
<h2>Wybrane trendy</h2>
${CARDS([
  ['🤖', 'Sztuczna inteligencja', 'Narzędzia AI pomagają w grafice, kodzie i dialogach; trwają spory o prawa autorskie danych treningowych. Twórca staje się „reżyserem” narzędzi.'],
  ['🧱', 'Treści graczy (UGC)', 'Roblox, Fortnite (UEFN), Minecraft – gracze sami tworzą i zarabiają.'],
  ['🕶️', 'XR i spatial computing', 'Rzeczywistość mieszana: gry na Twoim biurku, sterowanie dłońmi i wzrokiem.'],
  ['🔁', 'Rogalite’y i krótkie sesje', 'Partie na kilkanaście minut, wysoka regrywalność.'],
  ['🧸', 'Gry „cozy”', 'Spokojne gry o tworzeniu, uprawie, dekorowaniu – bez presji.'],
  ['♿', 'Dostępność', 'Coraz więcej opcji, by mogło zagrać więcej osób.'],
  ['☁️', 'Cross-play i chmura', 'Gra z przyjaciółmi niezależnie od platformy.'],
  ['📉', 'Zmęczenie grami-usługami', 'Gracze mają ograniczony czas – nie wszystkie gry-usługi się utrzymują.'],
])}
${WARN('Pułapka trendu: zanim skończysz grę (1–3 lata), moda może minąć. Trendy traktuj jako inspirację, a nie przepis – wygrywa gra z wyraźnym, własnym pomysłem.')}
<h2>Recenzje i agregatory</h2>
<p>Oceny prasy zbierają <b>agregatory</b> (np. Metacritic, OpenCritic), a gracze wystawiają recenzje w sklepach (np. procent pozytywnych opinii na Steamie). Zdarza się też <b>review bombing</b> – zmasowane negatywne oceny z powodów niezwiązanych z samą grą.</p>
<h2>Jak przyjmować krytykę?</h2>
${STEPS([
  ['🧘', 'Odczekaj', 'Nie odpowiadaj w emocjach. Krytyka gry to nie krytyka Ciebie.'],
  ['🔎', 'Szukaj wzorców', 'Jedna opinia to opinia, dziesięć takich samych – problem do rozwiązania.'],
  ['⚖️', 'Gust czy problem?', '„Nie lubię pixel artu” to gust; „nie wiem, gdzie iść” to problem projektowy.'],
  ['🛠️', 'Działaj', 'Popraw to, co służy Twojej wizji i graczom; resztę świadomie zostaw.'],
  ['🙏', 'Podziękuj', 'Recenzent poświęcił grze czas – nawet krytyczny tekst to darmowy playtest.'],
])}
${TIP('Gamebook proponuje metodę feedbacku P.U.R.E.: informacja zwrotna powinna być <b>pozytywna</b>, <b>unikatowa</b>, <b>rzeczowa</b> i <b>edukacyjna</b>. Stosuj ją, gdy sam oceniasz cudze gry!')}
${KEY('Śledź trendy, ale <b>nie goń ich ślepo</b>. Krytykę traktuj jak dane: szukaj powtarzających się problemów, oddzielaj gust od błędów i nie kłóć się publicznie.')}
${SRC(`${T3G}, rozdz. 9 „Przyszłość – AI i nowe trendy”; ${GB1}, rozdz. 25 (P.U.R.E. feedback).`)}`,
      `${KAPI('The game industry changes faster than the weather! Today everyone plays one thing, tomorrow another. How do you follow trends without losing your idea? And what if someone criticises your game?')}
<h2>Selected trends</h2>
${CARDS([
  ['🤖', 'Artificial intelligence', 'AI tools help with art, code and dialogue; debates continue over training data copyright. Creators become “directors” of tools.'],
  ['🧱', 'User-generated content', 'Roblox, Fortnite (UEFN), Minecraft – players create and earn.'],
  ['🕶️', 'XR and spatial computing', 'Mixed reality: games on your desk, controlled by hands and eyes.'],
  ['🔁', 'Roguelites and short sessions', 'Runs of a dozen minutes, high replayability.'],
  ['🧸', '“Cozy” games', 'Calm games about creating, growing, decorating – no pressure.'],
  ['♿', 'Accessibility', 'More and more options so more people can play.'],
  ['☁️', 'Cross-play and cloud', 'Play with friends regardless of platform.'],
  ['📉', 'Live-service fatigue', 'Players have limited time – not every live game survives.'],
])}
${WARN('The trend trap: by the time you finish (1–3 years) the fashion may be gone. Treat trends as inspiration, not a recipe – a game with a clear idea of its own wins.')}
<h2>Reviews and aggregators</h2>
<p>Press scores are collected by <b>aggregators</b> (e.g. Metacritic, OpenCritic), and players review in stores (e.g. the percentage of positive reviews on Steam). There is also <b>review bombing</b> – a flood of negative reviews for reasons unrelated to the game itself.</p>
<h2>How to take criticism?</h2>
${STEPS([
  ['🧘', 'Wait', 'Do not reply emotionally. Criticism of the game is not criticism of you.'],
  ['🔎', 'Look for patterns', 'One opinion is an opinion, ten identical ones are a problem to fix.'],
  ['⚖️', 'Taste or problem?', '“I do not like pixel art” is taste; “I do not know where to go” is a design problem.'],
  ['🛠️', 'Act', 'Fix what serves your vision and players; consciously leave the rest.'],
  ['🙏', 'Say thanks', 'A reviewer spent time on your game – even a critical review is a free playtest.'],
])}
${TIP('Gamebook suggests P.U.R.E. feedback: it should be <b>positive</b>, <b>unique</b>, <b>related</b> and <b>educational</b>. Use it when you review others’ games!')}
${KEY('Follow trends but <b>do not chase them blindly</b>. Treat criticism as data: look for repeated problems, separate taste from bugs and never argue in public.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 9; Gamebook. Theoria – Textbook 1, ch. 25 (P.U.R.E. feedback).')}`),
      tasks: [
        QZ(1, T('Czym jest <b>review bombing</b>?', 'What is <b>review bombing</b>?'), [T('zmasowanymi negatywnymi ocenami z powodów niezwiązanych z grą', 'a flood of negative reviews for reasons unrelated to the game'), T('recenzją gry o bombach', 'a review of a game about bombs'), T('nagrodą dla najlepszej gry', 'an award for the best game'), T('testem wydajności', 'a performance test')], T('Oceny przestają mówić o samej grze.', 'Scores stop reflecting the game itself.')),
        QZ(1, T('Do czego służą serwisy takie jak Metacritic czy OpenCritic?', 'What are sites like Metacritic or OpenCritic for?'), [T('zbierają oceny recenzentów w jednym miejscu', 'they collect critics’ scores in one place'), T('sprzedają konsole', 'they sell consoles'), T('tworzą gry', 'they make games'), T('tłumaczą gry', 'they translate games')], T('To agregatory recenzji.', 'They are review aggregators.')),
        ORD(1, T('Ułóż kroki reagowania na krytykę.', 'Order the steps of handling criticism.'), [T('odczekaj, nie odpowiadaj w emocjach', 'wait, do not reply emotionally'), T('szukaj powtarzających się uwag', 'look for repeated comments'), T('oddziel gust od problemu', 'separate taste from problems'), T('popraw to, co służy wizji i graczom', 'fix what serves the vision and players'), T('podziękuj recenzentom', 'thank the reviewers')], T('Spokój → analiza → działanie → wdzięczność.', 'Calm → analysis → action → gratitude.')),
        CAT(2, T('Gust recenzenta czy problem projektowy?', 'Reviewer taste or a design problem?'), [T('gust', 'taste'), T('problem projektowy', 'design problem')], [[T('„Nie przepadam za pixel artem.”', '“I am not a fan of pixel art.”'), 0], [T('„Wolę gry science fiction niż fantasy.”', '“I prefer sci-fi to fantasy.”'), 0], [T('„Przez 20 minut nie wiedziałem, gdzie iść.”', '“For 20 minutes I did not know where to go.”'), 1], [T('„Boss zabija jednym ciosem bez żadnego ostrzeżenia.”', '“The boss kills in one hit without any warning.”'), 1], [T('„Tekst w menu jest nieczytelny na telewizorze.”', '“Menu text is unreadable on a TV.”'), 1]], T('Problemy da się naprawić, gustów nie trzeba.', 'Problems can be fixed; tastes need not be.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Trend popularny dziś może minąć, zanim skończysz grę.', 'A trend popular today may fade before you finish.'), true], [T('Dziesięć takich samych uwag to sygnał prawdziwego problemu.', 'Ten identical comments signal a real problem.'), true], [T('Najlepiej publicznie kłócić się z każdym krytykiem.', 'It is best to publicly argue with every critic.'), false], [T('Krytyczna recenzja nie ma żadnej wartości.', 'A critical review has no value.'), false]], T('Krytyka to dane – jak darmowy playtest.', 'Criticism is data – like a free playtest.')),
        MATCH(2, T('Połącz literę metody P.U.R.E. z jej znaczeniem.', 'Match the P.U.R.E. letter with its meaning.'), [['P', T('pozytywna – zaczynam od mocnych stron', 'positive – start with strengths')], ['U', T('unikatowa – odnosi się do tej konkretnej gry', 'unique – about this specific game')], ['R', T('rzeczowa – dotyczy faktów i elementów gry', 'related – about facts and game elements')], ['E', T('edukacyjna – pomaga twórcy się rozwinąć', 'educational – helps the creator grow')]], T('Feedback, który pomaga, a nie rani.', 'Feedback that helps, not hurts.')),
        MS(2, T('Które zjawiska kompendium opisuje jako ważne trendy?', 'Which phenomena does the compendium describe as key trends?'), [T('narzędzia AI w produkcji', 'AI tools in production'), T('treści tworzone przez graczy (UGC)', 'user-generated content (UGC)'), T('rzeczywistość mieszana i spatial computing', 'mixed reality and spatial computing')], [T('powrót gier na dyskietkach', 'a return of floppy-disk games'), T('zakaz gier niezależnych', 'a ban on indie games')], T('AI, UGC i XR – trzy filary rozdziału o przyszłości.', 'AI, UGC and XR – three pillars of the future chapter.')),
        ERR(3, T('Odpowiedź studia na negatywną recenzję ma jedno złe zdanie. Kliknij je.', 'A studio’s reply to a negative review has one bad sentence. Click it.'), [T('Dziękujemy za poświęcony czas i szczegółową opinię.', 'Thank you for your time and detailed feedback.'), T('Masz rację, że trzeci poziom jest za trudny – poprawimy to w aktualizacji 1.1.', 'You are right that level 3 is too hard – we will fix it in update 1.1.'), T('Najwyraźniej nie umiesz grać i nie rozumiesz naszej wizji.', 'Clearly you cannot play and do not understand our vision.'), T('Styl graficzny jest świadomym wyborem, ale rozumiemy, że nie każdemu odpowiada.', 'The art style is a deliberate choice, but we understand it is not for everyone.'), T('Zapraszamy na nasz Discord – chętnie posłuchamy więcej.', 'Join our Discord – we would love to hear more.')], 2, T('Atak na recenzenta niszczy zaufanie całej społeczności.', 'Attacking the reviewer destroys the whole community’s trust.'), { fix: T('Usunąć to zdanie; ewentualnie dodać wskazówkę, jak przejść trudny fragment.', 'Remove it; optionally add a tip on beating the hard part.') }),
        QZ(3, T('Twój zespół chce porzucić rozpoczętą grę logiczną, bo „teraz modne są battle royale”. Co doradzisz?', 'Your team wants to drop a puzzle game because “battle royales are trendy now”. What do you advise?'), [T('skończyć grę z własnym pomysłem – trend może minąć, a battle royale wymaga ogromnych zasobów', 'finish the game with its own idea – the trend may fade and battle royales need huge resources'), T('natychmiast zmienić gatunek', 'switch genre immediately'), T('dodać tryb battle royale do gry logicznej', 'add a battle royale mode to the puzzle game'), T('zrezygnować z tworzenia gier', 'give up making games')], T('Gonienie trendu bez zasobów to prosta droga do porażki.', 'Chasing a trend without resources leads to failure.')),
        PROJ(3, T('Napisz recenzję gry kolegi/koleżanki (lub dowolnej małej gry) metodą <b>P.U.R.E.</b>', 'Review a classmate’s game (or any small game) using <b>P.U.R.E.</b>'), [[T('P – co jest mocną stroną?', 'P – what is strong?'), 10, ''], [T('U i R – konkretne uwagi o elementach tej gry', 'U and R – specific notes on this game’s elements'), 20, ''], [T('E – jedna wskazówka, jak ją ulepszyć', 'E – one tip on how to improve it'), 10, '']], [T('Recenzja dotyczy gry, a nie autora.', 'The review is about the game, not the author.'), T('Każda uwaga jest konkretna.', 'Every comment is specific.')]),
      ],
    }),
    LES('marketing', T('Marketing gier – podstawowe zasady promocji', 'Game marketing – basic promotion principles'), {
      theory: T(`
${KAPI('Codziennie na Steamie pojawia się kilkadziesiąt nowych gier! Nawet najlepsza gra przepadnie, jeśli nikt się o niej nie dowie. Marketing zaczyna się <b>na długo przed premierą</b>.')}
<h2>Fundamenty</h2>
${CARDS([
  ['🎯', 'Grupa docelowa', 'Do kogo mówisz? Fani rogalików, rodzice małych dzieci, miłośnicy horrorów – każdy szuka gdzie indziej.'],
  ['🪝', 'Haczyk (hook)', 'Jedno zdanie lub obraz, który przyciąga: „Gotuj zupy dla duchów w nawiedzonej restauracji”.'],
  ['⭐', 'Wyróżnik (USP)', 'Co ma Twoja gra, czego nie ma konkurencja?'],
  ['🎨', 'Spójny wizerunek', 'Logo, kolory, styl wpisów – rozpoznawalne od pierwszego spojrzenia.'],
])}
<h2>Narzędzia promocji</h2>
${TABLE(['Narzędzie', 'Na co uważać'], [
  ['🎬 zwiastun', 'rozgrywka w pierwszych 3–5 sekundach, krótko (ok. 1 minuty), czytelnie bez dźwięku'],
  ['📸 GIF-y i krótkie filmy', 'jedna mechanika lub zabawny moment – idealne do mediów społecznościowych'],
  ['⭐ lista życzeń', 'zbieraj od chwili założenia strony sklepu – ważny sygnał dla algorytmów'],
  ['🧪 demo i festiwale', 'np. Steam Next Fest; w Polsce m.in. Pixel Heaven (Warszawa), Digital Dragons (Kraków), Poznań Game Arena'],
  ['📰 prasa i press kit', 'paczka dla dziennikarzy: opis, zrzuty, logo, zwiastun, kontakt'],
  ['📺 twórcy i streamerzy', 'wybieraj tych, którzy grają w podobne gry; klucze do gry, materiały'],
  ['💬 społeczność i devlogi', 'Discord, regularne posty o postępach'],
])}
<h2>Kalendarz kampanii</h2>
${STEPS([
  ['📢', 'Zapowiedź', 'Strona sklepu, pierwszy zwiastun, start zbierania list życzeń.'],
  ['📝', 'Budowanie zainteresowania', 'Devlogi, GIF-y, wydarzenia, demo, festiwale.'],
  ['🗓️', 'Data premiery', 'Unikaj dnia premiery wielkiego hitu w tym samym gatunku.'],
  ['🚀', 'Premiera', 'Zwiastun premierowy, kontakt z prasą i twórcami, obecność na Discordzie.'],
  ['🔄', 'Po premierze', 'Aktualizacje, promocje, dodatki, dziękowanie społeczności.'],
])}
${WARN('Marketing nie może kłamać: pokazuj prawdziwą rozgrywkę. Przesadne obietnice wracają jak bumerang (przypomnij sobie lekcję o „No Man’s Sky”).')}
${TIP('Tłumaczenie gry na kilka języków (lokalizacja) potrafi zwielokrotnić zasięg – Polska jest jednym z liderów w tej dziedzinie.')}
${KEY('Marketing to <b>właściwy komunikat do właściwych ludzi we właściwym czasie</b>: znaj odbiorcę, miej haczyk, zbieraj listy życzeń, pokazuj prawdziwą rozgrywkę i zaczynaj wcześnie.')}
${SRC(`${T3G}, rozdz. 1.3 (marketing, lokalizacja w ekosystemie branży) i 2.1 (Steam, listy życzeń, Early Access).`)}`,
      `${KAPI('Dozens of new games appear on Steam every day! Even the best game vanishes if nobody hears about it. Marketing starts <b>long before launch</b>.')}
<h2>Foundations</h2>
${CARDS([
  ['🎯', 'Target audience', 'Who are you talking to? Roguelike fans, parents of small kids, horror lovers – each looks elsewhere.'],
  ['🪝', 'The hook', 'One sentence or image that grabs: “Cook soups for ghosts in a haunted restaurant”.'],
  ['⭐', 'USP', 'What does your game have that competitors do not?'],
  ['🎨', 'A consistent image', 'Logo, colours, post style – recognisable at first glance.'],
])}
<h2>Promotion tools</h2>
${TABLE(['Tool', 'Watch out for'], [
  ['🎬 trailer', 'gameplay in the first 3–5 seconds, short (about a minute), readable without sound'],
  ['📸 GIFs and short videos', 'one mechanic or a funny moment – ideal for social media'],
  ['⭐ wishlists', 'collect from the moment the store page goes live – an important algorithm signal'],
  ['🧪 demos and festivals', 'e.g. Steam Next Fest; in Poland Pixel Heaven (Warsaw), Digital Dragons (Krakow), Poznan Game Arena'],
  ['📰 press and a press kit', 'a package for journalists: description, screenshots, logo, trailer, contact'],
  ['📺 creators and streamers', 'pick those who play similar games; keys and materials'],
  ['💬 community and devlogs', 'Discord, regular progress posts'],
])}
<h2>A campaign calendar</h2>
${STEPS([
  ['📢', 'Announcement', 'Store page, first trailer, start collecting wishlists.'],
  ['📝', 'Building interest', 'Devlogs, GIFs, events, a demo, festivals.'],
  ['🗓️', 'Launch date', 'Avoid the launch day of a big hit in the same genre.'],
  ['🚀', 'Launch', 'A launch trailer, press and creator outreach, presence on Discord.'],
  ['🔄', 'After launch', 'Updates, sales, expansions, thanking the community.'],
])}
${WARN('Marketing must not lie: show real gameplay. Overpromising comes back like a boomerang (remember the “No Man’s Sky” lesson).')}
${TIP('Translating the game into several languages (localisation) can multiply its reach – Poland is a leader in this field.')}
${KEY('Marketing is <b>the right message to the right people at the right time</b>: know your audience, have a hook, collect wishlists, show real gameplay and start early.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 1.3 and 2.1.')}`),
      tasks: [
        QZ(1, T('Co powinno pojawić się w pierwszych sekundach zwiastuna gry?', 'What should appear in the first seconds of a game trailer?'), [T('rozgrywka', 'gameplay'), T('długie logotypy studiów', 'long studio logos'), T('lista płac', 'the credits'), T('czarny ekran', 'a black screen')], T('Uwaga widza jest krótka.', 'Viewer attention is short.')),
        QZ(1, T('Czym jest <b>press kit</b>?', 'What is a <b>press kit</b>?'), [T('paczką materiałów dla dziennikarzy: opis, zrzuty, logo, zwiastun', 'a package for journalists: description, screenshots, logo, trailer'), T('zestawem do budowy konsoli', 'a console building kit'), T('rodzajem pada', 'a kind of gamepad'), T('kontem w sklepie', 'a store account')], T('Ułatwia pisanie o grze.', 'It makes writing about the game easy.')),
        MATCH(1, T('Połącz pojęcie z przykładem.', 'Match the term with an example.'), [[T('haczyk (hook)', 'hook'), T('„Gotuj zupy dla duchów w nawiedzonej restauracji”', '“Cook soups for ghosts in a haunted restaurant”')], [T('grupa docelowa', 'target audience'), T('fani spokojnych gier o gotowaniu, 12–25 lat', 'fans of calm cooking games, aged 12–25')], [T('festiwal', 'festival'), T('Digital Dragons w Krakowie', 'Digital Dragons in Krakow')], [T('lista życzeń', 'wishlist'), T('gracz klika „dodaj do listy życzeń” przed premierą', 'a player clicks “add to wishlist” before launch')]], T('Elementy kampanii.', 'Campaign elements.')),
        ORD(2, T('Ułóż etapy kampanii marketingowej.', 'Order the marketing campaign stages.'), [T('zapowiedź i strona sklepu', 'announcement and store page'), T('budowanie zainteresowania (devlogi, demo)', 'building interest (devlogs, demo)'), T('wybór daty premiery', 'choosing the launch date'), T('premiera', 'launch'), T('wsparcie po premierze', 'post-launch support')], T('Marketing zaczyna się długo przed premierą.', 'Marketing starts long before launch.')),
        CAT(2, T('Dobra czy zła decyzja marketingowa?', 'Good or bad marketing decision?'), [T('dobra', 'good'), T('zła', 'bad')], [[T('pokazywanie prawdziwej rozgrywki', 'showing real gameplay'), 0], [T('klucze dla twórców grających w podobne gry', 'keys for creators who play similar games'), 0], [T('zbieranie list życzeń od zapowiedzi', 'collecting wishlists from the announcement'), 0], [T('premiera w dniu wydania wielkiego hitu tego samego gatunku', 'launching on the day of a big hit in the same genre'), 1], [T('zwiastun z obiecaną funkcją, której w grze nie ma', 'a trailer promising a feature not in the game'), 1], [T('pierwsza informacja o grze w dniu premiery', 'the first info about the game on launch day'), 1]], T('Wcześnie, uczciwie, mądrze.', 'Early, honest, smart.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Marketing warto zacząć długo przed premierą.', 'Marketing should start long before launch.'), true], [T('Dobry zwiastun powinien być czytelny także bez dźwięku.', 'A good trailer should read even without sound.'), true], [T('Każdy streamer, niezależnie od gatunku, przyciągnie właściwych graczy.', 'Any streamer, regardless of genre, attracts the right players.'), false], [T('Lokalizacja może zwiększyć zasięg gry.', 'Localisation can increase a game’s reach.'), true]], T('Dobieraj twórców do gatunku.', 'Match creators to the genre.')),
        MS(2, T('Co powinno się znaleźć w press kicie?', 'What should a press kit contain?'), [T('krótki opis gry', 'a short description'), T('zrzuty ekranu w wysokiej jakości', 'high-quality screenshots'), T('logo i zwiastun', 'logo and trailer'), T('dane kontaktowe', 'contact details')], [T('kod źródłowy gry', 'the source code')], T('Wszystko, czego potrzebuje dziennikarz.', 'Everything a journalist needs.')),
        NUM(3, T('Na stronie gry było 8000 wizyt, a 6% odwiedzających dodało grę do listy życzeń. Ile to list życzeń?', 'A store page had 8000 visits and 6% of visitors wishlisted the game. How many wishlists?'), 480, T('8000 × 0,06 = 480.', '8000 × 0.06 = 480.')),
        ERR(3, T('Plan promocji ma jeden pomysł niezgodny z etyką marketingu. Kliknij go.', 'A promotion plan has one unethical idea. Click it.'), [T('GIF-y z rozgrywki co tydzień na mediach społecznościowych', 'Weekly gameplay GIFs on social media'), T('Demo na festiwalu z darmowymi grami', 'A demo at a free games festival'), T('Wpisy devlogu o postępach prac', 'Devlog posts on progress'), T('Kupienie setek fałszywych pozytywnych recenzji', 'Buying hundreds of fake positive reviews'), T('Klucze dla dziennikarzy i streamerów', 'Keys for journalists and streamers')], 3, T('Fałszywe recenzje oszukują graczy, łamią regulaminy sklepów i niszczą zaufanie.', 'Fake reviews deceive players, break store rules and destroy trust.'), { fix: T('Poprosić prawdziwych graczy z demo o szczere opinie.', 'Ask real demo players for honest feedback.') }),
        PROJ(3, T('Przygotuj <b>mini-kampanię</b> promocyjną swojej gry.', 'Prepare a promotional <b>mini campaign</b> for your game.'), [[T('Grupa docelowa i haczyk (jedno zdanie)', 'Target audience and hook (one sentence)'), 15, ''], [T('Scenariusz 30-sekundowego zwiastuna (co w których sekundach?)', 'A 30-second trailer script (what happens when?)'), 25, ''], [T('Plan na 4 tygodnie: kanały i działania', 'A 4-week plan: channels and actions'), 20, '']], [T('Zwiastun zaczyna się od rozgrywki.', 'The trailer starts with gameplay.'), T('Pokazuję tylko to, co naprawdę jest w grze.', 'I show only what is really in the game.')]),
      ],
    }),
    LES('zespol', T('Praca zespołowa w gamedevie', 'Teamwork in game dev'), {
      theory: T(`
${KAPI('Gra to sport zespołowy. Najlepszy programista nic nie zdziała, jeśli zespół się nie dogaduje. Dziś poznasz narzędzia, które sprawiają, że <b>praca razem jest lżejsza</b> – sprawdzone w szkolnych i profesjonalnych zespołach.')}
<h2>Role w małym zespole</h2>
<p>W szkolnym zespole jedna osoba często pełni kilka ról: <b>lider/producent</b> (plan, komunikacja), <b>designer</b>, <b>programista</b>, <b>grafik</b>, <b>dźwiękowiec</b>, <b>tester</b>. Ważne, żeby każdy wiedział, <b>za co odpowiada</b> i do kogo iść z pytaniem.</p>
<h2>Narzędzia dla zespołu</h2>
${CARDS([
  ['📜', 'Konstytucja zespołu', 'Wspólnie spisane zasady: kiedy jesteśmy dostępni, jak zgłaszamy problemy, co robimy przy opóźnieniu, jakie wartości wyznajemy („nie ma głupich pytań”).'],
  ['🦸', 'Giełda supermocy', 'Każdy pisze swoją mocną stronę, a inni dopisują, co w nim cenią. Zadania dzielimy według talentów.'],
  ['🌡️', 'Mapa emocji', 'Rozmowa o tym, co nas cieszy, a co frustruje w projekcie – emocje to sygnały o potrzebach.'],
  ['🏆', 'Ściana chwały', 'Konkretne podziękowania: „Dzięki za naprawienie kolizji – mogłem skończyć poziom przed weekendem”.'],
  ['🔁', 'Retrospektywa', 'Co poszło dobrze? Co poprawić? Co zrobimy inaczej w następnym sprincie?'],
  ['🕵️', 'Detektyw dobrych intencji', 'Zanim się zdenerwujesz, poszukaj życzliwego wyjaśnienia cudzego zachowania – i zapytaj.'],
])}
<h2>Trudna rozmowa w trzech krokach</h2>
${STEPS([
  ['📷', 'Fakty', 'Co się stało – tak, jak zarejestrowałaby kamera, bez ocen. „Modele drzew miały być wczoraj, a w repozytorium ich nie ma.”'],
  ['💡', 'Potrzeby', 'Dlaczego to ważne. „Potrzebuję ich, żeby przetestować poziom przed kamieniem milowym.”'],
  ['❓', 'Pytanie', 'Otwarcie na rozwiązanie. „Co się stało i jak możemy to razem rozwiązać?”'],
])}
<h2>Dobre nawyki</h2>
<ul>
<li><b>Sprawy grupy załatwiamy w grupie</b> – zamiast plotek, otwarta rozmowa.</li>
<li><b>Bezpieczeństwo psychologiczne</b> – można przyznać się do błędu bez strachu.</li>
<li><b>Feedback konkretny</b> – o zachowaniu i jego wpływie, nie o osobie.</li>
<li><b>Świętowanie małych sukcesów</b> – działający skok to powód do radości!</li>
<li><b>Wspólna odpowiedzialność</b> – zamiast „to nie moje zadanie”: „jak mogę pomóc?”.</li>
</ul>
${DEMO('kanban')}
${KEY('Dobry zespół ma <b>jasne role i zasady</b>, rozmawia o faktach i potrzebach, docenia konkretnie i regularnie zastanawia się, jak pracować lepiej.')}
${SRC(`${URG} – kurs „Metody wsparcia pracy liderów i zarządzania zespołem” oraz karty: Konstytucja Zespołu, Giełda Supermocy, Mapa Emocji Zespołu, Ściana Chwały, Trzy Kroki do Porozumienia, Detektyw Dobrych Intencji, Nasze Strategie Wsparcia; ${T3G}, rozdz. 7 (podsumowanie: jak budować zespół uczniowski).`)}`,
      `${KAPI('A game is a team sport. The best programmer achieves nothing if the team does not get along. Today you will learn tools that make <b>working together easier</b> – proven in school and professional teams.')}
<h2>Roles in a small team</h2>
<p>In a school team one person often has several roles: <b>leader/producer</b> (plan, communication), <b>designer</b>, <b>programmer</b>, <b>artist</b>, <b>sound designer</b>, <b>tester</b>. Everyone must know <b>what they are responsible for</b> and whom to ask.</p>
<h2>Team tools</h2>
${CARDS([
  ['📜', 'Team constitution', 'Rules written together: when we are available, how we report problems, what we do about delays, our values (“there are no stupid questions”).'],
  ['🦸', 'Superpower exchange', 'Everyone writes their strength and others add what they value in them. Tasks are split by talent.'],
  ['🌡️', 'Emotion map', 'Talking about what delights and frustrates us in the project – emotions signal needs.'],
  ['🏆', 'Wall of fame', 'Specific thanks: “Thanks for fixing the collision – I could finish the level before the weekend”.'],
  ['🔁', 'Retrospective', 'What went well? What to improve? What will we do differently next sprint?'],
  ['🕵️', 'Good intentions detective', 'Before getting angry, look for a kind explanation of someone’s behaviour – and ask.'],
])}
<h2>A difficult conversation in three steps</h2>
${STEPS([
  ['📷', 'Facts', 'What happened – as a camera would record it, no judgement. “The tree models were due yesterday and are not in the repo.”'],
  ['💡', 'Needs', 'Why it matters. “I need them to test the level before the milestone.”'],
  ['❓', 'Question', 'Open to a solution. “What happened and how can we solve it together?”'],
])}
<h2>Good habits</h2>
<ul>
<li><b>Group matters are handled in the group</b> – an open talk instead of gossip.</li>
<li><b>Psychological safety</b> – you can admit a mistake without fear.</li>
<li><b>Specific feedback</b> – about behaviour and its impact, not the person.</li>
<li><b>Celebrating small wins</b> – a working jump is a reason to cheer!</li>
<li><b>Shared responsibility</b> – instead of “not my job”: “how can I help?”.</li>
</ul>
${DEMO('kanban')}
${KEY('A good team has <b>clear roles and rules</b>, talks about facts and needs, appreciates specifically and regularly reflects on how to work better.')}
${SRC('Uczymy Robic Gry! – “Supporting team leaders and team management” course and its cards; Turniej Trojgamiczny 2025/26 compendium, ch. 7.')}`),
      tasks: [
        QZ(1, T('Czym jest <b>konstytucja (kontrakt) zespołu</b>?', 'What is a <b>team constitution (contract)</b>?'), [T('wspólnie spisanymi zasadami współpracy', 'jointly written rules of cooperation'), T('umową o pracę z wydawcą', 'an employment contract with a publisher'), T('regulaminem sklepu', 'store terms'), T('listą błędów', 'a bug list')], T('„Instrukcja obsługi nas samych”.', '“A user manual for ourselves”.')),
        QZ(1, T('Który komunikat to <b>konkretne docenienie</b>?', 'Which message is <b>specific appreciation</b>?'), [T('„Dzięki za szybką naprawę kolizji – mogłam skończyć poziom przed weekendem.”', '“Thanks for quickly fixing the collision – I finished the level before the weekend.”'), T('„Jesteś super.”', '“You are great.”'), T('„Dobra robota, czy coś.”', '“Good job, or whatever.”'), T('„Mogło być gorzej.”', '“Could be worse.”')], T('Zachowanie + wpływ.', 'Behaviour + impact.')),
        ORD(1, T('Ułóż kroki trudnej rozmowy.', 'Order the steps of a difficult conversation.'), [T('fakty', 'facts'), T('potrzeby', 'needs'), T('pytanie o rozwiązanie', 'a question about the solution')], T('Fakty → potrzeby → pytanie.', 'Facts → needs → question.')),
        MATCH(2, T('Połącz narzędzie z jego celem.', 'Match the tool with its purpose.'), [[T('giełda supermocy', 'superpower exchange'), T('poznać mocne strony członków zespołu', 'discover team members’ strengths')], [T('mapa emocji', 'emotion map'), T('zrozumieć, co frustruje i cieszy zespół', 'understand what frustrates and delights the team')], [T('ściana chwały', 'wall of fame'), T('nawyk konkretnego doceniania', 'a habit of specific appreciation')], [T('retrospektywa', 'retrospective'), T('poprawić sposób pracy w kolejnym cyklu', 'improve the way of working next cycle')]], T('Każde narzędzie wspiera inny aspekt współpracy.', 'Each tool supports a different aspect.')),
        CAT(2, T('Fakt czy interpretacja?', 'Fact or interpretation?'), [T('fakt', 'fact'), T('interpretacja', 'interpretation')], [[T('„Spotkanie zaczęło się o 15:00, dołączyłeś o 15:20.”', '“The meeting started at 15:00, you joined at 15:20.”'), 0], [T('„W repozytorium nie ma plików od dwóch dni.”', '“There have been no files in the repo for two days.”'), 0], [T('„Lekceważysz nas.”', '“You disrespect us.”'), 1], [T('„Nie zależy ci na projekcie.”', '“You do not care about the project.”'), 1]], T('Fakt to to, co zarejestrowałaby kamera.', 'A fact is what a camera would record.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Sprawy grupy najlepiej omawiać w grupie, a nie w plotkach.', 'Group matters are best discussed in the group, not via gossip.'), true], [T('Emocje w zespole zawsze trzeba tłumić.', 'Emotions in a team must always be suppressed.'), false], [T('Zakładanie dobrych intencji pomaga uniknąć niepotrzebnych konfliktów.', 'Assuming good intentions helps avoid needless conflicts.'), true], [T('Retrospektywa służy szukaniu winnych.', 'A retrospective is for finding culprits.'), false]], T('Emocje to sygnały, a retrospektywa poprawia proces.', 'Emotions are signals; retros improve the process.')),
        MS(2, T('Które zasady warto wpisać do konstytucji zespołu?', 'Which rules belong in a team constitution?'), [T('„Po 20:00 nie odpisujemy na wiadomości.”', '“We do not reply to messages after 8 pm.”'), T('„Opóźnienie zgłaszamy od razu, nie w dniu terminu.”', '“We report delays immediately, not on the deadline.”'), T('„Nie ma głupich pytań.”', '“There are no stupid questions.”')], [T('„Kto się spóźni, ten jest wyśmiewany.”', '“Whoever is late gets mocked.”'), T('„Problemów nie zgłaszamy, żeby nie psuć atmosfery.”', '“We do not report problems so as not to spoil the mood.”')], T('Zasady mają ułatwiać pracę, a nie karać.', 'Rules should help, not punish.')),
        ERR(3, T('Wiadomość lidera do spóźnionego grafika ma jedno złe zdanie. Kliknij je.', 'A leader’s message to a late artist has one bad sentence. Click it.'), [T('Hej, modele drzew miały być wczoraj, a w repozytorium ich nie ma.', 'Hi, the tree models were due yesterday and are not in the repo.'), T('Potrzebuję ich do testu poziomu przed kamieniem milowym w piątek.', 'I need them to test the level before Friday’s milestone.'), T('Jak zwykle wszystko psujesz i jesteś najgorszy w zespole.', 'As usual you ruin everything and are the worst on the team.'), T('Co się stało? Może mogę jakoś pomóc?', 'What happened? Can I help somehow?'), T('Jeśli trzeba, uprośćmy drzewa do wersji low-poly.', 'If needed, let’s simplify the trees to low-poly.')], 2, T('Ocena osoby zamiast faktów niszczy współpracę.', 'Judging the person instead of facts destroys cooperation.'), { fix: T('Usunąć ocenę; zostać przy faktach, potrzebach i pytaniu.', 'Remove the judgement; stick to facts, needs and a question.') }),
        QZ(3, T('Programista zamiast prostych drzwi przez 3 dni przebudowywał cały system interakcji. Jak zareagować według „detektywa dobrych intencji”?', 'Instead of a simple door, a programmer spent 3 days rebuilding the whole interaction system. How to react as a “good intentions detective”?'), [T('założyć, że chciał ułatwić przyszłą pracę, i zapytać o powody oraz ustalić priorytety', 'assume they wanted to ease future work, ask about reasons and agree priorities'), T('publicznie go skrytykować', 'criticise them publicly'), T('usunąć jego kod bez rozmowy', 'delete their code without talking'), T('udawać, że nic się nie stało', 'pretend nothing happened')], T('Życzliwa hipoteza + rozmowa o priorytetach.', 'A kind hypothesis + a talk about priorities.')),
        PROJ(3, T('Przygotuj <b>konstytucję zespołu</b> dla swojej (prawdziwej lub wymyślonej) drużyny gamedevowej.', 'Prepare a <b>team constitution</b> for your (real or imagined) game dev team.'), [[T('Dostępność i komunikacja (2–3 zasady)', 'Availability and communication (2–3 rules)'), 15, ''], [T('Trudne sytuacje: opóźnienia, błędy, konflikty (2–3 zasady)', 'Hard situations: delays, bugs, conflicts (2–3 rules)'), 20, ''], [T('Wartości i atmosfera (2–3 zasady)', 'Values and atmosphere (2–3 rules)'), 15, '']], [T('Żadna zasada nie polega na karaniu czy wyśmiewaniu.', 'No rule is about punishing or mocking.'), T('Jest zasada o zgłaszaniu problemów od razu.', 'There is a rule about reporting problems right away.'), T('Zasady da się sprawdzić w praktyce.', 'The rules can be checked in practice.')]),
      ],
    }),
  ],
});

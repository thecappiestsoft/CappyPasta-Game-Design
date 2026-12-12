// P1 · 9: Community management; adaptacja gier do różnych platform; VR i AR
CH({
  id: 'platformy', icon: { neutral: '📱', archeolog: '🏛️', astronauta: '🌍', cukiernik: '🍪' },
  name: { neutral: T('Społeczność, platformy i VR', 'Community, platforms and VR'), archeolog: T('Muzeum dla zwiedzających', 'A museum for visitors'), astronauta: T('Łączność z Ziemią', 'Link to Earth'), cukiernik: T('Cukiernia dla klientów', 'A bakery for customers') },
  topic: T('Community management: kanały, zasady, moderacja, devlogi, patch notes, kryzysy, feedback; platformy: PC, konsole, mobile, przeglądarka, chmura – sterowanie, wydajność, sesje, porty, certyfikacja; VR, AR, MR: immersja, choroba symulacyjna, ruch, interfejs, przykłady', 'Community management: channels, rules, moderation, devlogs, patch notes, crises, feedback; platforms: PC, consoles, mobile, browser, cloud – controls, performance, sessions, ports, certification; VR, AR, MR: immersion, simulator sickness, locomotion, UI, examples'),
  ek: ['3.4', '4.4'],
  lessons: [
    LES('community', T('Community management w branży gier', 'Community management in the game industry'), {
      theory: T(`
${KAPI('Gra to nie tylko produkt, to <b>społeczność</b>: gracze piszą na Discordzie, nagrywają filmy, tworzą mody i zgłaszają błędy. Community manager to most między nimi a studiem.')}
<h2>Kim jest community manager?</h2>
<p>To osoba, która <b>buduje i pielęgnuje społeczność</b> wokół gry: rozmawia z graczami, przekazuje ich opinie zespołowi, informuje o nowościach, organizuje wydarzenia i dba o dobrą atmosferę. Łączy zadania dziennikarza, moderatora, marketingowca i… mediatora.</p>
<h2>Kanały komunikacji</h2>
${CARDS([
  ['💬', 'Discord', 'Serwer gry: kanały z newsami, pomocą, zgłaszaniem błędów, fan-artem; rozmowy na żywo.'],
  ['🎮', 'Steam i sklepy', 'Strona gry, ogłoszenia, fora dyskusyjne, recenzje graczy.'],
  ['📱', 'Media społecznościowe', 'Krótkie filmy, zrzuty ekranu, memy, zapowiedzi; różny ton dla różnych serwisów.'],
  ['📺', 'Twórcy i streamerzy', 'Klucze do gry dla twórców, wspólne transmisje, programy partnerskie.'],
  ['📝', 'Devlog', 'Dziennik twórców: jak powstaje gra, kulisy, decyzje – buduje zaangażowanie przed premierą.'],
  ['🗒️', 'Patch notes', 'Lista zmian w aktualizacji – jasna, uczciwa, z wyjaśnieniem ważnych decyzji.'],
])}
<h2>Zasady i moderacja</h2>
<ul>
<li><b>Regulamin (code of conduct)</b> – jasne zasady: szacunek, zakaz nękania, spamu i spoilerów bez oznaczenia.</li>
<li><b>Moderatorzy</b> – często zaufani gracze-wolontariusze; reagują spójnie i według zasad.</li>
<li><b>Bezpieczeństwo młodszych</b> – ochrona danych, raportowanie niepokojących sytuacji, filtry czatu.</li>
<li><b>Toksyczność</b> – nie karmimy trolli, ale też nie ignorujemy realnych problemów graczy.</li>
</ul>
<h2>Pętla feedbacku</h2>
${CYCLE([T('słuchaj graczy', 'listen'), T('zbieraj i grupuj', 'collect'), T('przekaż zespołowi', 'pass on'), T('ogłoś zmiany', 'announce'), T('podziękuj', 'thank')], T('Feedback', 'Feedback'))}
<h2>Kryzys – co robić?</h2>
${STEPS([
  ['⚡', 'Szybka reakcja', 'Potwierdź problem („wiemy, pracujemy nad tym”), nawet jeśli nie znasz jeszcze rozwiązania.'],
  ['🎯', 'Szczerość', 'Nie obiecuj terminów, których nie dotrzymasz; przyznaj się do błędu.'],
  ['🔄', 'Informuj na bieżąco', 'Regularne aktualizacje są lepsze niż cisza.'],
  ['🙏', 'Zadośćuczynienie', 'Czasem warto dać graczom drobny prezent za kłopot.'],
])}
${TIP('Społeczność to też współtwórcy: mody, poziomy, fanowskie tłumaczenia i turnieje potrafią przedłużyć życie gry o lata.')}
${KEY('Community manager <b>słucha, informuje, moderuje i łączy</b> graczy ze studiem. Podstawą jest szczerość, jasne zasady i szacunek – zaufanie buduje się latami, a traci w jeden dzień.')}
${SRC(`${T3G}, rozdz. 1.3 (marketing i komunikacja w ekosystemie branży) oraz 2.1 (Steam, Early Access, GOG); ${URG} – kurs „Metody wsparcia pracy liderów…” (komunikacja, trudne rozmowy).`)}`,
      `${KAPI('A game is not just a product, it is a <b>community</b>: players chat on Discord, make videos, create mods and report bugs. A community manager is the bridge between them and the studio.')}
<h2>Who is a community manager?</h2>
<p>Someone who <b>builds and nurtures the community</b> around a game: talks to players, passes their opinions to the team, announces news, runs events and keeps the atmosphere healthy. They combine the jobs of journalist, moderator, marketer and… mediator.</p>
<h2>Channels</h2>
${CARDS([
  ['💬', 'Discord', 'A game server: news, help, bug reports, fan art; live chats.'],
  ['🎮', 'Steam and stores', 'The store page, announcements, discussion forums, player reviews.'],
  ['📱', 'Social media', 'Short videos, screenshots, memes, teasers; a different tone per platform.'],
  ['📺', 'Creators and streamers', 'Keys for creators, joint streams, partner programmes.'],
  ['📝', 'Devlog', 'A developer diary: how the game is made, behind the scenes, decisions – builds engagement before launch.'],
  ['🗒️', 'Patch notes', 'The list of changes in an update – clear, honest, explaining key decisions.'],
])}
<h2>Rules and moderation</h2>
<ul>
<li><b>A code of conduct</b> – clear rules: respect, no harassment, spam or unmarked spoilers.</li>
<li><b>Moderators</b> – often trusted volunteer players; they act consistently and by the rules.</li>
<li><b>Safety of younger players</b> – data protection, reporting worrying situations, chat filters.</li>
<li><b>Toxicity</b> – do not feed the trolls, but do not ignore real player problems either.</li>
</ul>
<h2>The feedback loop</h2>
${CYCLE(['listen', 'collect', 'pass on', 'announce', 'thank'], 'Feedback')}
<h2>A crisis – what to do?</h2>
${STEPS([
  ['⚡', 'React fast', 'Acknowledge the problem (“we know, we are on it”) even before you have a fix.'],
  ['🎯', 'Be honest', 'Do not promise dates you cannot keep; admit mistakes.'],
  ['🔄', 'Keep updating', 'Regular updates are better than silence.'],
  ['🙏', 'Make amends', 'Sometimes a small gift for the trouble is worth it.'],
])}
${TIP('The community also co-creates: mods, levels, fan translations and tournaments can extend a game’s life for years.')}
${KEY('A community manager <b>listens, informs, moderates and connects</b> players with the studio. Honesty, clear rules and respect are the basis – trust takes years to build and a day to lose.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 1.3 and 2.1; Uczymy Robic Gry! – team leadership course (communication, difficult conversations).')}`),
      tasks: [
        QZ(1, T('Czym zajmuje się <b>community manager</b>?', 'What does a <b>community manager</b> do?'), [T('buduje społeczność gry i łączy graczy ze studiem', 'builds the game’s community and connects players with the studio'), T('programuje fizykę', 'programs physics'), T('rysuje tekstury', 'paints textures'), T('komponuje muzykę', 'composes music')], T('To most między graczami a twórcami.', 'A bridge between players and creators.')),
        QZ(1, T('Czym są <b>patch notes</b>?', 'What are <b>patch notes</b>?'), [T('listą zmian w aktualizacji gry', 'a list of changes in an update'), T('nutami muzyki z gry', 'sheet music from the game'), T('notatkami testera', 'a tester’s notes'), T('instrukcją obsługi pada', 'a gamepad manual')], T('Informują, co poprawiono i zmieniono.', 'They say what was fixed and changed.')),
        MATCH(1, T('Połącz kanał z typowym zastosowaniem.', 'Match the channel with its typical use.'), [['Discord', T('rozmowy na żywo i kanał zgłaszania błędów', 'live chats and a bug report channel')], ['devlog', T('kulisy powstawania gry', 'behind-the-scenes of development')], [T('streamerzy', 'streamers'), T('pokazanie gry szerokiej publiczności na żywo', 'showing the game live to a wide audience')], [T('strona sklepu', 'store page'), T('opis gry, zrzuty ekranu i recenzje', 'description, screenshots and reviews')]], T('Każdy kanał ma swoją rolę.', 'Each channel has its role.')),
        ORD(2, T('Ułóż kroki pętli feedbacku społeczności.', 'Order the community feedback loop.'), [T('słuchaj graczy', 'listen to players'), T('zbieraj i grupuj opinie', 'collect and group feedback'), T('przekaż zespołowi', 'pass it to the team'), T('ogłoś wprowadzone zmiany', 'announce the changes'), T('podziękuj społeczności', 'thank the community')], T('Gracze widzą, że ich głos ma znaczenie.', 'Players see their voice matters.')),
        CAT(2, T('Dobra czy zła reakcja community managera?', 'Good or bad community manager reaction?'), [T('dobra', 'good'), T('zła', 'bad')], [[T('„Wiemy o błędzie z zapisem, pracujemy nad poprawką, kolejna informacja jutro.”', '“We know about the save bug, a fix is in progress, next update tomorrow.”'), 0], [T('przypięcie regulaminu serwera', 'pinning the server rules'), 0], [T('podziękowanie graczowi za dokładny raport błędu', 'thanking a player for a detailed bug report'), 0], [T('usuwanie wszystkich krytycznych recenzji', 'deleting all critical reviews'), 1], [T('obiecanie poprawki „na jutro” bez konsultacji z zespołem', 'promising a fix “tomorrow” without asking the team'), 1], [T('kłótnia z graczem na publicznym kanale', 'arguing with a player in a public channel'), 1]], T('Szczerość, spokój i fakty.', 'Honesty, calm and facts.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Regularne informowanie jest lepsze niż cisza w czasie kryzysu.', 'Regular updates beat silence in a crisis.'), true], [T('Moderatorzy mogą łamać zasady, które sami egzekwują.', 'Moderators may break the rules they enforce.'), false], [T('Mody tworzone przez graczy mogą przedłużyć życie gry.', 'Player-made mods can extend a game’s life.'), true], [T('Krytykę zawsze należy ukrywać.', 'Criticism should always be hidden.'), false]], T('Krytyka to cenna informacja; zasady obowiązują wszystkich.', 'Criticism is valuable; rules apply to all.')),
        MS(2, T('Co powinno się znaleźć w regulaminie serwera gry?', 'What should a game server code of conduct include?'), [T('zakaz nękania i obrażania', 'no harassment or insults'), T('zasady oznaczania spoilerów', 'spoiler tagging rules'), T('jak zgłaszać problemy moderatorom', 'how to report problems to moderators')], [T('obowiązek kupienia DLC', 'a duty to buy DLC'), T('zakaz krytykowania gry', 'a ban on criticising the game')], T('Regulamin chroni ludzi, a nie wizerunek za wszelką cenę.', 'Rules protect people, not the image at any cost.')),
        ERR(3, T('Patch notes mają jedną złą informację. Kliknij ją.', 'These patch notes have one bad entry. Click it.'), [T('Wersja 1.2.0 – 12 grudnia', 'Version 1.2.0 – 12 December'), T('Naprawiono: zawieszanie się gry po otwarciu mapy w dialogu', 'Fixed: freeze when opening the map during dialogue'), T('Balans: łuk zadaje 10% mniej obrażeń (był zbyt silny w PvP)', 'Balance: bow damage −10% (too strong in PvP)'), T('Różne poprawki i zmiany, nie będziemy ich opisywać', 'Various fixes and changes, we will not describe them'), T('Dziękujemy graczom za zgłoszenia na kanale #błędy!', 'Thanks to players for reports in #bugs!')], 3, T('Gracze chcą wiedzieć, co się zmieniło – ukrywanie zmian budzi nieufność.', 'Players want to know what changed – hiding changes breeds distrust.'), { fix: T('Wymienić najważniejsze zmiany, np. „Poprawiono kolizje w lesie, przyspieszono ładowanie o 20%”.', 'List key changes, e.g. “Fixed forest collisions, loading 20% faster”.') }),
        QZ(3, T('Na serwerze gry dla nastolatków dorosły użytkownik prosi młodszych graczy o prywatne dane. Co powinien zrobić moderator?', 'On a teen game server an adult asks younger players for private data. What should a moderator do?'), [T('zareagować zgodnie z regulaminem (blokada), zabezpieczyć dowody i zgłosić sprawę dalej', 'act by the rules (ban), keep evidence and escalate the report'), T('zignorować, bo to prywatna sprawa', 'ignore it as a private matter'), T('dołączyć do rozmowy', 'join the conversation'), T('usunąć serwer', 'delete the server')], T('Bezpieczeństwo młodszych graczy jest priorytetem.', 'Younger players’ safety is a priority.')),
        PROJ(3, T('Przygotuj <b>plan komunikacji</b> społeczności dla swojej gry na 4 tygodnie przed premierą.', 'Prepare a <b>community communication plan</b> for your game for the 4 weeks before launch.'), [[T('Kanały i do kogo trafiają', 'Channels and who they reach'), 15, ''], [T('Plan publikacji na każdy tydzień', 'A posting plan for each week'), 25, ''], [T('Trzy zasady regulaminu i plan na kryzys (np. krytyczny błąd w dniu premiery)', 'Three code of conduct rules and a crisis plan (e.g. a critical launch bug)'), 20, '']], [T('Plan uwzględnia słuchanie graczy, nie tylko ogłaszanie.', 'The plan includes listening, not just announcing.'), T('Komunikaty są szczere i nie obiecują rzeczy niepewnych.', 'Messages are honest and promise nothing uncertain.')]),
      ],
    }),
    LES('adaptacja', T('Adaptacja gier do różnych platform', 'Adapting games to different platforms'), {
      theory: T(`
${KAPI('Ta sama gra na PC, konsoli i telefonie to trzy różne doświadczenia! Inne sterowanie, inny ekran, inna moc i inne sytuacje, w których ludzie grają. Sprawdź w demo, jak zmienia się HUD.')}
<h2>Platformy i ich cechy</h2>
${TABLE(['Platforma', 'Sterowanie', 'Mocne strony', 'Wyzwania'], [
  ['💻 PC', 'mysz i klawiatura, pad', 'otwarty system, Steam, GOG, itch.io, mody', 'ogromna różnorodność sprzętu – optymalizacja i opcje grafiki'],
  ['🎮 Konsole', 'pad', 'identyczny sprzęt, wygoda „na kanapie”', 'dev kity, certyfikacja, opłaty, zamknięte sklepy'],
  ['📱 Mobile', 'dotyk, żyroskop', 'najwięcej graczy, gra zawsze pod ręką', 'krótkie sesje, bateria, przegrzewanie, mały ekran'],
  ['🌐 Przeglądarka', 'mysz, dotyk', 'bez instalacji, łatwe udostępnianie (itch.io)', 'ograniczona moc i pamięć'],
  ['☁️ Chmura', 'zależnie od urządzenia', 'gra na słabym sprzęcie', 'opóźnienia sieci (lag)'],
  ['🥽 VR', 'kontrolery ruchowe, ręce', 'pełna immersja', 'choroba symulacyjna, wysokie wymagania (lekcja obok)'],
])}
${DEMO('screens')}
<h2>Co trzeba dostosować?</h2>
${CARDS([
  ['🕹️', 'Sterowanie', 'Celowanie myszką jest precyzyjniejsze niż padem – na konsolach stosuje się wspomaganie celowania; na dotyku – duże przyciski i proste gesty.'],
  ['🖥️', 'Interfejs', 'Na TV gracz siedzi 2–3 m dalej: większa czcionka i „bezpieczny obszar” ekranu. Na telefonie – przyciski w zasięgu kciuków.'],
  ['⚙️', 'Wydajność', 'Ustawienia jakości, rozdzielczości, LOD; cel np. 30 lub 60 FPS.'],
  ['⏱️', 'Długość sesji', 'Mobile: 2–5 minut i łatwe przerwanie; konsola/PC: dłuższe sesje.'],
  ['💾', 'Zapisy i chmura', 'Zapis w chmurze, cross-save między urządzeniami.'],
  ['🌍', 'Wymagania platformy', 'Ikony przycisków konkretnego pada, osiągnięcia, zasady sklepu, oznaczenia wieku.'],
])}
<h2>Porty i premiery wieloplatformowe</h2>
<p><b>Port</b> to przeniesienie gry na nową platformę. Często robią to wyspecjalizowane studia. Gry wydawane od razu na wielu platformach projektuje się z myślą o najsłabszym docelowym urządzeniu i najprostszym sterowaniu. Wiele gier wspiera <b>cross-play</b> – wspólną grę osób na różnych platformach.</p>
${TIP('Dla szkolnego zespołu najprościej zacząć od PC lub przeglądarki – łatwo testować i udostępniać. Konsole to cel na później, zwykle z pomocą wydawcy.')}
${KEY('Adaptacja to nie tylko „uruchomienie” gry gdzie indziej. Trzeba dopasować <b>sterowanie, interfejs, wydajność i długość sesji</b> do sprzętu i sytuacji, w której ludzie grają.')}
${SRC(`${T3G}, rozdz. 2 „Na czym gramy? Świat urządzeń i kulisy cyfrowego biznesu”; ${GB1}, rozdz. 3 „Czym są platformy? Nośniki gier”.`)}`,
      `${KAPI('The same game on PC, console and phone is three different experiences! Different controls, screens, power and situations in which people play. See in the demo how the HUD changes.')}
<h2>Platforms and their features</h2>
${TABLE(['Platform', 'Controls', 'Strengths', 'Challenges'], [
  ['💻 PC', 'mouse and keyboard, gamepad', 'an open system, Steam, GOG, itch.io, mods', 'huge hardware variety – optimisation and graphics options'],
  ['🎮 Consoles', 'gamepad', 'identical hardware, couch comfort', 'dev kits, certification, fees, closed stores'],
  ['📱 Mobile', 'touch, gyroscope', 'the most players, always at hand', 'short sessions, battery, heat, a small screen'],
  ['🌐 Browser', 'mouse, touch', 'no install, easy sharing (itch.io)', 'limited power and memory'],
  ['☁️ Cloud', 'depends on the device', 'play on weak hardware', 'network latency (lag)'],
  ['🥽 VR', 'motion controllers, hands', 'full immersion', 'simulator sickness, high requirements (next lesson)'],
])}
${DEMO('screens')}
<h2>What must be adapted?</h2>
${CARDS([
  ['🕹️', 'Controls', 'Mouse aiming is more precise than a gamepad – consoles use aim assist; on touch – big buttons and simple gestures.'],
  ['🖥️', 'Interface', 'On a TV players sit 2–3 m away: larger text and a screen “safe area”. On phones – buttons within thumb reach.'],
  ['⚙️', 'Performance', 'Quality settings, resolution, LOD; a target such as 30 or 60 FPS.'],
  ['⏱️', 'Session length', 'Mobile: 2–5 minutes and easy interruption; console/PC: longer sessions.'],
  ['💾', 'Saves and cloud', 'Cloud saves, cross-save between devices.'],
  ['🌍', 'Platform requirements', 'The right gamepad icons, achievements, store rules, age ratings.'],
])}
<h2>Ports and multi-platform launches</h2>
<p>A <b>port</b> moves a game to a new platform, often done by specialised studios. Multi-platform games are designed for the weakest target device and the simplest controls. Many games support <b>cross-play</b> – people on different platforms playing together.</p>
${TIP('For a school team PC or browser is the easiest start – easy to test and share. Consoles come later, usually with a publisher.')}
${KEY('Adaptation is not just “running” a game elsewhere. You must fit <b>controls, interface, performance and session length</b> to the hardware and the situation people play in.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 2; Gamebook. Theoria – Textbook 1, ch. 3.')}`),
      tasks: [
        QZ(1, T('Czym jest <b>port</b> gry?', 'What is a game <b>port</b>?'), [T('przeniesieniem gry na inną platformę', 'moving a game to another platform'), T('miejscem w grze, gdzie cumują statki', 'a harbour in the game'), T('rodzajem kabla', 'a kind of cable'), T('dodatkiem DLC', 'a DLC')], T('Porty robią często wyspecjalizowane studia.', 'Specialised studios often do ports.')),
        QZ(1, T('Dlaczego na konsolach łatwiej przewidzieć wydajność gry niż na PC?', 'Why is performance easier to predict on consoles than PC?'), [T('każda konsola danego modelu ma ten sam sprzęt', 'every console of a model has the same hardware'), T('konsole nie mają procesora', 'consoles have no processor'), T('na konsolach nie ma grafiki 3D', 'consoles have no 3D'), T('konsole są zawsze mocniejsze od PC', 'consoles are always stronger than PCs')], T('Stały sprzęt = przewidywalność.', 'Fixed hardware = predictability.')),
        MATCH(1, T('Połącz platformę z jej typowym wyzwaniem.', 'Match the platform with its typical challenge.'), [['PC', T('ogromna różnorodność sprzętu', 'huge hardware variety')], [T('konsole', 'consoles'), T('certyfikacja i dev kity', 'certification and dev kits')], ['mobile', T('bateria i krótkie sesje', 'battery and short sessions')], [T('chmura', 'cloud'), T('opóźnienia sieci', 'network latency')]], T('Każda platforma ma swoje „ale”.', 'Each platform has its “but”.')),
        CAT(2, T('Na którą platformę najbardziej pasuje dana decyzja?', 'Which platform does each decision suit best?'), ['mobile', T('konsola/TV', 'console/TV'), 'PC'], [[T('sesja trwająca 3 minuty', 'a 3-minute session'), 0], [T('przyciski w zasięgu kciuków', 'buttons within thumb reach'), 0], [T('duża czcionka czytelna z kanapy', 'large text readable from the couch'), 1], [T('ikony przycisków konkretnego pada', 'specific gamepad button icons'), 1], [T('rozbudowane opcje grafiki dla różnego sprzętu', 'extensive graphics options for varied hardware'), 2], [T('wsparcie modów', 'mod support'), 2]], T('Dopasuj projekt do sytuacji grania.', 'Fit the design to how people play.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Gracz przed telewizorem siedzi dalej niż przed monitorem, więc potrzebuje większej czcionki.', 'A TV player sits further away than at a monitor, so needs larger text.'), true], [T('Gra mobilna powinna dać się łatwo przerwać bez utraty postępu.', 'A mobile game should be easy to pause without losing progress.'), true], [T('Uczeń może łatwo wgrać swoją grę na sprzedawaną konsolę bez zgody producenta.', 'A student can easily put their game on a retail console without permission.'), false], [T('Cross-play pozwala grać razem osobom na różnych platformach.', 'Cross-play lets people on different platforms play together.'), true]], T('Konsole wymagają dev kitów i certyfikacji.', 'Consoles require dev kits and certification.')),
        MS(2, T('Co trzeba zmienić, przenosząc strzelankę z PC na telefon?', 'What must change when porting a shooter from PC to phone?'), [T('sterowanie dotykowe i wspomaganie celowania', 'touch controls and aim assist'), T('krótsze sesje lub łatwe przerywanie', 'shorter sessions or easy pausing'), T('optymalizację pod baterię i temperaturę', 'optimisation for battery and heat')], [T('liczbę klawiszy na klawiaturze', 'the number of keyboard keys'), T('dodanie wymogu podłączenia myszy', 'requiring a mouse')], T('Dotyk, czas i sprzęt mobilny.', 'Touch, time and mobile hardware.')),
        NUM(2, T('Gra wyświetla 30 FPS na telefonie i 60 FPS na PC. Ile razy więcej klatek na sekundę rysuje wersja PC?', 'A game runs at 30 FPS on phone and 60 FPS on PC. How many times more frames per second does PC draw?'), 2, T('60 ÷ 30 = 2.', '60 ÷ 30 = 2.'), { unit: '×' }),
        ERR(3, T('Plan wersji gry na Nintendo Switch ma jeden błąd. Kliknij go.', 'A Nintendo Switch version plan has one mistake. Click it.'), [T('Ikony przycisków zgodne z kontrolerami Switcha', 'Button icons match Switch controllers'), T('Większa czcionka w trybie TV', 'Larger text in TV mode'), T('Obniżona jakość cieni, by utrzymać płynność', 'Reduced shadow quality to keep frame rate'), T('Wydanie bez certyfikacji, bo gra działa na PC', 'Release without certification because it works on PC'), T('Krótsze rozdziały dla gry w trybie przenośnym', 'Shorter chapters for handheld play')], 3, T('Każda gra konsolowa musi przejść certyfikację producenta.', 'Every console game must pass the maker’s certification.'), { fix: T('„Zaplanować czas na certyfikację i poprawki po niej”.', '“Plan time for certification and post-cert fixes”.') }),
        QZ(3, T('Gra ma wyjść jednocześnie na PC, konsole i Switcha. Pod które urządzenie projektujesz limity grafiki?', 'A game ships on PC, consoles and Switch at once. Which device sets the graphics limits?'), [T('najsłabsze z docelowych', 'the weakest target'), T('najmocniejszy PC', 'the strongest PC'), T('to bez znaczenia', 'it does not matter'), T('konsolę z największym ekranem', 'the console with the biggest screen')], T('Wszystkie wersje muszą działać płynnie.', 'All versions must run smoothly.')),
        PROJ(3, T('Twoja gra ma trafić z PC na <b>telefony</b>. Opisz adaptację.', 'Your game moves from PC to <b>phones</b>. Describe the adaptation.'), [[T('Sterowanie dotykowe – jak gracz wykona główne akcje?', 'Touch controls – how will the player do core actions?'), 20, ''], [T('Interfejs i długość sesji', 'Interface and session length'), 20, ''], [T('Wydajność, bateria, zapis postępu', 'Performance, battery, saving progress'), 15, '']], [T('Główna akcja wymaga najwyżej dwóch palców.', 'The core action needs at most two fingers.'), T('Grę da się przerwać w każdej chwili bez straty postępu.', 'The game can be interrupted anytime without loss.')]),
      ],
    }),
    LES('vrar', T('Wprowadzenie do VR i AR w gamedevie', 'Intro to VR and AR in game dev'), {
      theory: T(`
${KAPI('W VR nie patrzysz na grę – <b>jesteś w niej</b>. Stań na krawędzi wirtualnego dachu, a dłonie zaczną się pocić, choć stoisz na dywanie w klasie! To potęga immersji… i wyzwanie dla projektanta.')}
<h2>VR, AR, MR</h2>
${CARDS([
  ['🥽', 'VR – rzeczywistość wirtualna', 'Gogle całkowicie zasłaniają świat; wszystko, co widzisz i słyszysz, tworzy komputer (np. Beat Saber, Half-Life: Alyx).'],
  ['📱', 'AR – rzeczywistość rozszerzona', 'Cyfrowe obiekty nałożone na obraz prawdziwego świata, zwykle przez telefon (np. Pokémon GO).'],
  ['🕶️', 'MR – rzeczywistość mieszana', 'Cyfrowe obiekty zachowują się, jakby były prawdziwe – wirtualna piłka odbija się od Twojego stołu.'],
], 3)}
<h2>Wyzwania projektowe VR</h2>
${STEPS([
  ['🤢', 'Choroba symulacyjna', 'Gdy obraz się porusza, a ciało stoi, mózg dostaje sprzeczne sygnały – zawroty głowy i mdłości. Unikaj nagłych przyspieszeń i obrotów kamery bez kontroli gracza.'],
  ['🚶', 'Poruszanie się', 'Teleportacja, ruch z zawężonym polem widzenia (winieta), obrót skokowy, gry na stojąco w małej przestrzeni.'],
  ['⚡', 'Wydajność', 'Obraz renderowany dwa razy (osobno dla każdego oka), zwykle min. 72–90 klatek na sekundę – spadki są odczuwalne fizycznie.'],
  ['🖐️', 'Interakcja', 'Ręce zamiast przycisków: chwytanie, rzucanie, naciskanie – świat musi reagować fizycznie.'],
  ['🧭', 'Interfejs w świecie', 'Klasyczny HUD przeszkadza; menu na nadgarstku, panele w przestrzeni, informacje na przedmiotach (UI diegetyczne).'],
  ['🛋️', 'Komfort i bezpieczeństwo', 'Granice pokoju (guardian), krótsze sesje, opcje dla siedzących, wysokość stołów i przedmiotów.'],
])}
<h2>AR i gry lokalizacyjne</h2>
<p>Gry AR wykorzystują <b>kamerę, GPS i czujniki</b> telefonu. Świat gracza staje się planszą: spacer po parku, poszukiwanie obiektów w mieście, edukacyjne modele 3D na ławce. Projektant musi myśleć o <b>bezpieczeństwie</b> (gracz idzie po ulicy!), prywatności lokalizacji i warunkach oświetlenia.</p>
<h2>Zastosowania poza rozrywką</h2>
<p>Symulatory szkoleniowe (lotnictwo, medycyna, straż pożarna), edukacja (wycieczka do rzymskiego Koloseum, podróż wewnątrz komórki), terapia (np. oswajanie lęku wysokości), architektura i wizualizacje.</p>
${DEMO('jump')}
${TIP('Narzędzia: Unity i Unreal mają wsparcie VR/AR (np. OpenXR, AR Foundation); do szybkiego prototypu wystarczy telefon i prosty projekt AR.')}
${KEY('VR zanurza, AR wzbogaca prawdziwy świat. Projektując, dbaj o <b>komfort</b> (choroba symulacyjna), <b>wydajność</b>, <b>naturalną interakcję</b> rękami i <b>interfejs osadzony w świecie</b>.')}
${SRC(`${T3G}, rozdz. 2.4 „Wirtualna i rozszerzona rzeczywistość” i 9 (trendy, spatial computing); ${GB1}, rozdz. 19 (immersja).`)}`,
      `${KAPI('In VR you do not look at the game – <b>you are in it</b>. Stand on the edge of a virtual roof and your palms sweat, though you stand on a classroom rug! That is the power of immersion… and a designer’s challenge.')}
<h2>VR, AR, MR</h2>
${CARDS([
  ['🥽', 'VR – virtual reality', 'A headset fully blocks the world; everything you see and hear is computer-made (e.g. Beat Saber, Half-Life: Alyx).'],
  ['📱', 'AR – augmented reality', 'Digital objects over a view of the real world, usually via a phone (e.g. Pokemon GO).'],
  ['🕶️', 'MR – mixed reality', 'Digital objects behave as if real – a virtual ball bounces off your real table.'],
], 3)}
<h2>VR design challenges</h2>
${STEPS([
  ['🤢', 'Simulator sickness', 'When the image moves but the body stays still, the brain gets conflicting signals – dizziness and nausea. Avoid sudden accelerations and camera turns outside player control.'],
  ['🚶', 'Locomotion', 'Teleportation, movement with a narrowed field of view (vignette), snap turning, standing games in a small space.'],
  ['⚡', 'Performance', 'The image is rendered twice (once per eye), usually at 72–90+ FPS – drops are felt physically.'],
  ['🖐️', 'Interaction', 'Hands instead of buttons: grabbing, throwing, pressing – the world must react physically.'],
  ['🧭', 'UI in the world', 'A classic HUD gets in the way; wrist menus, panels in space, info on objects (diegetic UI).'],
  ['🛋️', 'Comfort and safety', 'Room boundaries (guardian), shorter sessions, seated options, table and object heights.'],
])}
<h2>AR and location-based games</h2>
<p>AR games use the phone’s <b>camera, GPS and sensors</b>. The player’s world becomes the board: a walk in the park, hunting objects in the city, educational 3D models on a bench. Designers must think about <b>safety</b> (the player walks down a street!), location privacy and lighting.</p>
<h2>Beyond entertainment</h2>
<p>Training simulators (aviation, medicine, firefighting), education (a trip to the Roman Colosseum, a journey inside a cell), therapy (e.g. facing fear of heights), architecture and visualisation.</p>
${DEMO('jump')}
${TIP('Tools: Unity and Unreal support VR/AR (e.g. OpenXR, AR Foundation); a phone and a simple AR project are enough for a quick prototype.')}
${KEY('VR immerses, AR enriches the real world. When designing, care for <b>comfort</b> (simulator sickness), <b>performance</b>, <b>natural hand interaction</b> and <b>UI embedded in the world</b>.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 2.4 and 9; Gamebook. Theoria – Textbook 1, ch. 19.')}`),
      tasks: [
        QZ(1, T('Czym różni się AR od VR?', 'How does AR differ from VR?'), [T('AR nakłada obiekty na prawdziwy świat, VR całkowicie go zastępuje', 'AR overlays objects on the real world, VR replaces it entirely'), T('niczym', 'not at all'), T('VR działa tylko na telefonie', 'VR works only on phones'), T('AR wymaga gogli zasłaniających oczy', 'AR needs eye-covering goggles')], T('Rozszerzona vs wirtualna rzeczywistość.', 'Augmented vs virtual reality.')),
        QZ(1, T('Która gra to przykład AR?', 'Which game is an AR example?'), ['Pokémon GO', 'Tetris', 'Wiedźmin 3', 'Minecraft (PC)'], T('Stworki pojawiają się na obrazie z kamery telefonu.', 'Creatures appear on the phone camera image.')),
        MATCH(1, T('Połącz technologię z opisem.', 'Match the technology with its description.'), [['VR', T('gogle zasłaniają prawdziwy świat', 'goggles block the real world')], ['AR', T('cyfrowe obiekty na obrazie z kamery', 'digital objects on a camera image')], ['MR', T('cyfrowe obiekty reagują na prawdziwe meble', 'digital objects react to real furniture')]], T('Trzy stopnie łączenia światów.', 'Three ways of mixing worlds.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Choroba symulacyjna powstaje, gdy obraz się porusza, a ciało stoi w miejscu.', 'Simulator sickness arises when the image moves but the body stays still.'), true], [T('W VR obraz renderuje się osobno dla każdego oka.', 'In VR the image is rendered separately for each eye.'), true], [T('Spadki płynności w VR są zupełnie niezauważalne.', 'Frame drops in VR are unnoticeable.'), false], [T('W grze AR na ulicy bezpieczeństwo gracza nie ma znaczenia.', 'In a street AR game player safety does not matter.'), false]], T('VR wymaga płynności; AR – dbałości o bezpieczeństwo.', 'VR needs smoothness; AR needs safety.')),
        MS(2, T('Które rozwiązania zmniejszają chorobę symulacyjną?', 'Which solutions reduce simulator sickness?'), [T('teleportacja zamiast płynnego chodzenia', 'teleportation instead of smooth walking'), T('winieta zawężająca pole widzenia podczas ruchu', 'a vignette narrowing view during motion'), T('obrót skokowy', 'snap turning'), T('stała, wysoka liczba klatek', 'a stable high frame rate')], [T('kamera trzęsąca się bez kontroli gracza', 'a camera shaking outside player control')], T('Mniej konfliktów między obrazem a ciałem.', 'Fewer conflicts between image and body.')),
        CAT(2, T('VR czy AR?', 'VR or AR?'), ['VR', 'AR'], [[T('wycieczka po wirtualnym Koloseum w goglach', 'a virtual Colosseum tour in a headset'), 0], [T('rytmiczne cięcie klocków mieczami świetlnymi', 'rhythmically slicing blocks with light sabres'), 0], [T('model serca 3D na szkolnej ławce widziany przez telefon', 'a 3D heart model on a school desk via a phone'), 1], [T('łapanie stworków w parku przez kamerę telefonu', 'catching creatures in a park via a phone camera'), 1]], T('Zastąpienie świata vs jego wzbogacenie.', 'Replacing the world vs enriching it.')),
        NUM(2, T('Gogle VR wymagają 90 klatek na sekundę. Ile klatek (obrazów) musi łącznie wyrenderować karta graficzna w ciągu sekundy, licząc osobno lewe i prawe oko?', 'A VR headset needs 90 FPS. How many images per second must the GPU render, counting left and right eye separately?'), 180, T('90 × 2 oczy = 180 obrazów.', '90 × 2 eyes = 180 images.')),
        ERR(3, T('Projekt gry VR ma jeden pomysł grożący chorobą symulacyjną. Kliknij go.', 'A VR design has one idea likely to cause simulator sickness. Click it.'), [T('Gracz porusza się teleportacją między punktami', 'The player teleports between points'), T('Menu wyświetla się na nadgarstku', 'The menu shows on the wrist'), T('Przedmioty chwyta się dłońmi', 'Objects are grabbed with hands'), T('Kamera sama robi beczki i obroty w trakcie lotu smokiem', 'The camera does barrel rolls by itself during a dragon flight'), T('Gra działa stabilnie w 90 FPS', 'The game runs stably at 90 FPS')], 3, T('Obroty kamery bez kontroli gracza to najpewniejszy sposób na mdłości.', 'Camera rolls outside player control are the surest way to nausea.'), { fix: T('Lot ze stabilnym horyzontem, sterowany przez gracza, z winietą.', 'A flight with a stable horizon, player-controlled, with a vignette.') }),
        QZ(3, T('Gdzie najlepiej umieścić licznik amunicji w grze VR?', 'Where best to put an ammo counter in a VR game?'), [T('na samej broni (interfejs diegetyczny)', 'on the weapon itself (diegetic UI)'), T('na środku pola widzenia na stałe', 'fixed in the middle of the view'), T('w menu pauzy', 'in the pause menu'), T('nigdzie', 'nowhere')], T('Informacja w świecie nie zasłania widoku.', 'In-world info does not block the view.')),
        PROJ(3, T('Wymyśl <b>edukacyjną grę AR lub VR</b> dla Twojej szkoły.', 'Invent an <b>educational AR or VR game</b> for your school.'), [[T('Technologia (AR/VR), przedmiot szkolny i pomysł', 'Technology (AR/VR), school subject and idea'), 15, ''], [T('Jak gracz się porusza i wchodzi w interakcję?', 'How does the player move and interact?'), 20, ''], [T('Komfort i bezpieczeństwo', 'Comfort and safety'), 15, '']], [T('Wybrałem/am sposób ruchu ograniczający chorobę symulacyjną (VR) lub zadbałem/am o bezpieczeństwo w terenie (AR).', 'I chose locomotion that limits sickness (VR) or ensured outdoor safety (AR).'), T('Interfejs jest osadzony w świecie.', 'The UI is embedded in the world.')]),
      ],
    }),
  ],
});

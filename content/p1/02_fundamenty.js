// P1 · 2: Prawa autorskie i etyka, terminologia gamedevu, etapy tworzenia gry: koncept i projekt
CH({
  id: 'fundamenty', icon: { neutral: '⚖️', archeolog: '📜', astronauta: '📡', cukiernik: '📖' },
  name: { neutral: T('Prawo, słowa i pomysł', 'Law, words and the idea'), archeolog: T('Tablice z prawami', 'Tablets of law'), astronauta: T('Regulamin stacji', 'Station rules'), cukiernik: T('Książka przepisów', 'The recipe book') },
  topic: T('Prawo autorskie (osobiste i majątkowe), licencje Creative Commons, assety, lista źródeł, PEGI, etyka monetyzacji i ciemne wzorce; słownik gamedevu i żargon designera; koncept gry: fokus, logline, high concept, elevator pitch, grupa docelowa, preprodukcja i projekt', 'Copyright (moral and economic), Creative Commons, assets, an attribution list, PEGI, monetisation ethics and dark patterns; game dev vocabulary and designer jargon; game concept: focus, logline, high concept, elevator pitch, target audience, pre-production and design'),
  ek: ['1.3', '4.1'],
  lessons: [
    LES('prawo', T('Prawa autorskie i etyka w gamedevie', 'Copyright and ethics in game dev'), {
      theory: T(`
${KAPI('Internet to nie „darmowy sklep z pomysłami”! Zanim wrzucisz do gry piosenkę z radia albo obrazek z wyszukiwarki, sprawdź, czy wolno Ci go użyć. To kwestia prawa – i szacunku do pracy innych twórców.')}
<h2>Prawo autorskie w pigułce</h2>
<p>W Polsce reguluje je <b>ustawa o prawie autorskim i prawach pokrewnych</b> (1994). Utwór (np. grafika, muzyka, tekst, kod, cała gra) jest chroniony <b>od chwili ustalenia</b> – nie trzeba go nigdzie rejestrować ani oznaczać znakiem ©.</p>
${VS([T('Prawa osobiste', 'Moral rights'), ['bycie uznanym za autora, podpis pod dziełem', 'nie wygasają i nie można ich sprzedać', 'np. nikt nie może podpisać się pod Twoją grafiką']], [T('Prawa majątkowe', 'Economic rights'), ['zarabianie na utworze i decydowanie o jego użyciu', 'można je sprzedać lub udzielić licencji', 'wygasają 70 lat po śmierci autora']])}
<ul>
<li><b>Pomysł nie jest chroniony</b> – chronione jest konkretne wykonanie. Mechanika „łącz 3 klejnoty” jest wolna, ale grafiki i kod konkretnej gry już nie.</li>
<li><b>Utwór pracowniczy</b> – gdy tworzysz w ramach pracy w studiu, prawa majątkowe zwykle przechodzą na pracodawcę.</li>
<li><b>Znaki towarowe</b> (nazwy, logo, postacie marek) chroni osobne prawo – nie zrobisz gry „Pokémon” bez zgody właściciela.</li>
<li><b>Dozwolony użytek</b> (np. cytat, użytek prywatny) ma ścisłe granice – nie obejmuje wrzucenia cudzej muzyki do gry, którą publikujesz.</li>
</ul>
<h2>Licencje i assety</h2>
${CARDS([
  ['🆓', 'CC0', 'Domena publiczna – autor zrzekł się praw. Możesz używać do wszystkiego, nawet bez podpisu (ale podpis to dobry zwyczaj).'],
  ['✍️', 'CC BY', 'Możesz używać, także komercyjnie, ale <b>musisz podać autora</b> (np. w napisach końcowych).'],
  ['🔁', 'CC BY-SA', 'Jak BY, a do tego utwór zależny musi mieć <b>tę samą licencję</b> (na tej licencji jest Gamebook, na którym opiera się ten kurs).'],
  ['🚫', 'CC BY-NC / ND', 'NC – tylko niekomercyjnie, ND – bez zmian. Uważaj, jeśli chcesz sprzedawać grę!'],
])}
<p>Bezpieczne źródła assetów: <b>OpenGameArt.org</b>, <b>Freesound.org</b>, paczki na <b>itch.io</b>, sklepy Unity Asset Store i Fab (Unreal). Zawsze czytaj licencję konkretnego pliku. Prowadź <b>listę źródeł</b>: <i>co</i>, <i>skąd (link)</i>, <i>autor</i>, <i>licencja</i> – bez niej publikacja gry np. na Steamie może skończyć się usunięciem gry albo karą.</p>
${TIP('„Strategia LEGO”: samodzielnie twórz to, co czyni grę wyjątkową (bohater, fabuła), a resztę składaj z legalnych, gotowych klocków.')}
<h2>Etyka projektanta</h2>
${CARDS([
  ['🎰', 'Lootboksy', 'Płatne skrzynki z losową zawartością przypominają hazard. Belgia uznała płatne lootboksy za hazard i ich zakazała; w wielu krajach trwają nad nimi debaty.'],
  ['💸', 'Pay-to-win', 'Przewaga kupowana za prawdziwe pieniądze niszczy uczciwą rywalizację.'],
  ['⏳', 'Ciemne wzorce', 'FOMO („tylko 10 minut!”), mylące waluty (diamenty zamiast złotówek), utrudnione anulowanie subskrypcji.'],
  ['🔞', 'PEGI', 'Europejskie oznaczenia wieku: 3, 7, 12, 16, 18 oraz ikony treści (przemoc, wulgaryzmy, strach, hazard, zakupy w grze…).'],
  ['♿', 'Dostępność', 'Napisy, zmiana sterowania, tryb dla daltonistów, autozapis – dzięki nim zagra więcej osób.'],
  ['🧑‍🤝‍🧑', 'Ludzie', 'Uczciwe warunki pracy (problem „crunchu” – wielotygodniowych nadgodzin), szacunek dla graczy i ich danych (RODO).'],
])}
${KEY('Najcenniejszą walutą w branży jest <b>zaufanie gracza</b>. Zadaj sobie pytanie: czy ten mechanizm sprawia, że gra jest lepsza, czy tylko próbuje mnie oszukać?')}
${SRC(`${T3G}, rozdz. 2.6–2.7 (etyka monetyzacji) i 6.4–6.5 (assety, prawo autorskie); ${GB1}, rozdz. 7 (dostępny design); ustawa o prawie autorskim i prawach pokrewnych; creativecommons.org; pegi.info.`)}`,
      `${KAPI('The internet is not a “free idea shop”! Before you put a radio song or a search-engine picture into your game, check whether you may use it. It is about law – and respect for other creators.')}
<h2>Copyright in a nutshell</h2>
<p>In Poland it is governed by the <b>Copyright Act</b> (1994). A work (art, music, text, code, a whole game) is protected <b>from the moment it is fixed</b> – no registration or © mark needed.</p>
${VS(['Moral rights', ['being credited as the author', 'never expire and cannot be sold', 'nobody may sign your artwork']], ['Economic rights', ['earning from the work and deciding how it is used', 'can be sold or licensed', 'expire 70 years after the author’s death']])}
<ul>
<li><b>Ideas are not protected</b> – only a specific expression. “Match 3 gems” is free, but a game’s art and code are not.</li>
<li><b>Work for hire</b> – when you create as a studio employee, economic rights usually go to the employer.</li>
<li><b>Trademarks</b> (names, logos, brand characters) are protected separately – no “Pokemon” game without permission.</li>
<li><b>Fair use / permitted use</b> (quotation, private use) is narrow – it does not cover putting someone else’s music in a game you publish.</li>
</ul>
<h2>Licences and assets</h2>
${CARDS([
  ['🆓', 'CC0', 'Public domain – the author waived the rights. Use it for anything, even without credit (though credit is good manners).'],
  ['✍️', 'CC BY', 'Use it, even commercially, but <b>credit the author</b> (e.g. in the credits).'],
  ['🔁', 'CC BY-SA', 'Like BY, and derivatives must use <b>the same licence</b> (Gamebook, which this course builds on, uses it).'],
  ['🚫', 'CC BY-NC / ND', 'NC – non-commercial only, ND – no changes. Careful if you want to sell your game!'],
])}
<p>Safe asset sources: <b>OpenGameArt.org</b>, <b>Freesound.org</b>, <b>itch.io</b> packs, the Unity Asset Store and Fab (Unreal). Always read the licence of each file. Keep an <b>attribution list</b>: <i>what</i>, <i>where (link)</i>, <i>author</i>, <i>licence</i> – without it, publishing on Steam may end with the game removed or a fine.</p>
${TIP('The “LEGO strategy”: make the unique parts yourself (hero, story) and build the rest from legal ready-made bricks.')}
<h2>Designer ethics</h2>
${CARDS([
  ['🎰', 'Loot boxes', 'Paid boxes with random contents resemble gambling. Belgium treats paid loot boxes as gambling and banned them; many countries are debating them.'],
  ['💸', 'Pay-to-win', 'Advantage bought with real money destroys fair competition.'],
  ['⏳', 'Dark patterns', 'FOMO (“only 10 minutes left!”), confusing currencies (gems instead of money), hard-to-cancel subscriptions.'],
  ['🔞', 'PEGI', 'European age ratings: 3, 7, 12, 16, 18 plus content icons (violence, bad language, fear, gambling, in-game purchases…).'],
  ['♿', 'Accessibility', 'Subtitles, remappable controls, colour-blind modes, autosave – more people can play.'],
  ['🧑‍🤝‍🧑', 'People', 'Fair working conditions (the problem of “crunch” – weeks of overtime), respect for players and their data (GDPR).'],
])}
${KEY('The most valuable currency in the industry is <b>player trust</b>. Ask: does this mechanism make the game better, or does it just try to trick me?')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 2.6–2.7 and 6.4–6.5; Gamebook. Theoria – Textbook 1, ch. 7; Polish Copyright Act; creativecommons.org; pegi.info.')}`),
      tasks: [
        QZ(1, T('Od kiedy Twoja grafika jest chroniona prawem autorskim?', 'From when is your artwork protected by copyright?'), [T('od chwili jej stworzenia (ustalenia)', 'from the moment it is created (fixed)'), T('od zarejestrowania w urzędzie', 'from registering it at an office'), T('od dodania znaku ©', 'from adding the © mark'), T('od pierwszej sprzedaży', 'from the first sale')], T('Ochrona powstaje automatycznie.', 'Protection is automatic.')),
        QZ(1, T('Która licencja pozwala użyć assetu bez żadnych warunków?', 'Which licence lets you use an asset with no conditions?'), ['CC0', 'CC BY', 'CC BY-NC', 'CC BY-ND'], T('CC0 to domena publiczna.', 'CC0 is the public domain.')),
        CAT(1, T('Czy to prawo osobiste, czy majątkowe?', 'Is it a moral or an economic right?'), [T('osobiste', 'moral'), T('majątkowe', 'economic')], [[T('prawo do podpisu pod dziełem', 'the right to be credited'), 0], [T('nienaruszalność treści i formy utworu', 'integrity of the work'), 0], [T('sprzedaż praw do gry wydawcy', 'selling game rights to a publisher'), 1], [T('udzielenie licencji na muzykę', 'licensing music'), 1], [T('zarabianie na sprzedaży kopii', 'earning from selling copies'), 1]], T('Osobiste chronią więź autora z dziełem, majątkowe – korzyści finansowe.', 'Moral rights protect the bond with the work; economic ones – the money.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Sam pomysł na mechanikę gry (np. „łącz trzy klejnoty”) nie jest chroniony prawem autorskim.', 'A mechanic idea alone (e.g. “match three gems”) is not protected by copyright.'), true], [T('Jeśli obrazek jest w wyszukiwarce, mogę go użyć w swojej grze.', 'If a picture is in a search engine, I can use it in my game.'), false], [T('Licencja CC BY wymaga podania autora.', 'CC BY requires crediting the author.'), true], [T('Prawa osobiste wygasają 70 lat po śmierci autora.', 'Moral rights expire 70 years after the author’s death.'), false]], T('Chronione jest wykonanie, nie idea; prawa osobiste nie wygasają.', 'Expression is protected, not ideas; moral rights never expire.')),
        MATCH(2, T('Połącz licencję z jej warunkiem.', 'Match the licence with its condition.'), [['CC BY', T('podaj autora', 'credit the author')], ['CC BY-SA', T('podaj autora i użyj tej samej licencji', 'credit and share alike')], ['CC BY-NC', T('podaj autora, tylko niekomercyjnie', 'credit, non-commercial only')], ['CC BY-ND', T('podaj autora, bez zmian w utworze', 'credit, no derivatives')]], T('BY – uznanie autorstwa, SA – na tych samych warunkach, NC – niekomercyjnie, ND – bez utworów zależnych.', 'BY – attribution, SA – share alike, NC – non-commercial, ND – no derivatives.')),
        MS(2, T('Które mechanizmy kompendium nazywa kontrowersyjnymi lub manipulacyjnymi?', 'Which mechanisms does the compendium call controversial or manipulative?'), [T('płatne lootboksy', 'paid loot boxes'), T('pay-to-win', 'pay-to-win'), T('licznik „tylko 10 minut na zakup!” (FOMO)', 'a “only 10 minutes left!” timer (FOMO)')], [T('przedmioty czysto kosmetyczne', 'purely cosmetic items'), T('duży dodatek fabularny (DLC)', 'a big story expansion (DLC)')], T('Kosmetyka i rzetelne DLC uważa się za uczciwe.', 'Cosmetics and solid DLC are considered fair.')),
        ORD(2, T('Ułóż oznaczenia PEGI od najniższego wieku.', 'Order PEGI ratings from the lowest age.'), ['PEGI 3', 'PEGI 7', 'PEGI 12', 'PEGI 16', 'PEGI 18'], T('Pięć progów wiekowych: 3, 7, 12, 16, 18.', 'Five age levels: 3, 7, 12, 16, 18.')),
        ERR(3, T('Fragment listy źródeł zespołu – jeden wpis łamie zasady. Kliknij go.', 'A team’s attribution list – one entry breaks the rules. Click it.'), [T('Kroki na trawie – Freesound.org, autor: Kapi_SFX, licencja CC0', 'Steps on grass – Freesound.org, by Kapi_SFX, CC0'), T('Pixelowe drzewa – OpenGameArt.org, autor: Ola, licencja CC BY 4.0 (podpis w napisach)', 'Pixel trees – OpenGameArt.org, by Ola, CC BY 4.0 (in the credits)'), T('Muzyka menu – piosenka z listy przebojów pobrana z YouTube, autor nieznany', 'Menu music – a chart hit ripped from YouTube, author unknown'), T('Czcionka – Google Fonts, licencja SIL Open Font License', 'Font – Google Fonts, SIL Open Font License'), T('Ikony – własne, narysowane przez zespół', 'Icons – our own, drawn by the team')], 2, T('Komercyjna piosenka bez licencji to naruszenie praw autorskich.', 'A commercial song without a licence is copyright infringement.'), { fix: T('Utwór z licencją CC0/CC BY (np. z OpenGameArt) albo własna muzyka – z autorem i licencją na liście.', 'A CC0/CC BY track (e.g. OpenGameArt) or your own music – with author and licence on the list.') }),
        QZ(3, T('Gra kosztuje 1000 „diamentów”, a paczka 1100 diamentów to 49,99 zł. Jaki ciemny wzorzec tu działa?', 'An item costs 1000 “gems” and a pack of 1100 gems is $9.99. Which dark pattern is this?'), [T('mylące waluty i „resztki” zmuszające do kolejnego zakupu', 'confusing currencies and “leftovers” forcing another purchase'), T('uczciwy dodatek DLC', 'a fair DLC'), T('karnet sezonowy', 'a season pass'), T('oznaczenie PEGI', 'a PEGI label')], T('Wirtualna waluta ukrywa prawdziwą cenę, a reszta diamentów kusi do dalszych zakupów.', 'Virtual currency hides the real price and leftovers tempt more purchases.')),
        PROJ(3, T('Przygotuj <b>kodeks etyczny</b> dla małego studia, które robi grę mobilną dla nastolatków.', 'Write an <b>ethics code</b> for a small studio making a mobile game for teens.'), [[T('Trzy zasady dotyczące zarabiania na grze', 'Three rules about monetisation'), 20, T('np. Nie sprzedajemy…', 'e.g. We never sell…')], [T('Dwie zasady dotyczące praw autorskich i assetów', 'Two rules about copyright and assets'), 15, ''], [T('Jedna zasada o dostępności lub dobrostanie graczy', 'One rule on accessibility or player well-being'), 10, '']], [T('Żadna zasada nie pozwala na pay-to-win ani hazard.', 'No rule allows pay-to-win or gambling.'), T('Wspomniałem/am o liście źródeł albo licencjach.', 'I mentioned the attribution list or licences.'), T('Pomyślałem/am o graczach, którzy są niepełnoletni.', 'I considered underage players.')]),
      ],
    }),
    LES('slownik', T('Terminologia stosowana w gamedevie i gamingu', 'Game dev and gaming terminology'), {
      theory: T(`
${KAPI('W studiu usłyszysz zdania typu: „Zróbmy whiteboxa, bo w core loopie brakuje game feelu, a QA zgłosiło buga w becie”. Spokojnie – po tej lekcji wszystko zrozumiesz!')}
<h2>Produkcja</h2>
${TABLE(['Termin', 'Znaczenie'], [
  ['<b>gamedev</b>', 'game development – wytwarzanie gier; potocznie cała branża'],
  ['<b>asset</b>', 'pojedynczy „klocek” gry: model 3D, tekstura, sprite, dźwięk, animacja'],
  ['<b>prototyp</b> / <b>whitebox</b>', 'wstępna wersja tylko z kluczowymi czynnościami / poziom z szarych brył bez grafiki'],
  ['<b>vertical slice</b>', 'krótki fragment gry na finalnym poziomie jakości – dowód, że zespół „dowiezie” całość'],
  ['<b>alfa</b> → <b>beta</b> → <b>gold</b>', 'wszystkie mechaniki → cała zawartość, naprawianie błędów → wersja gotowa do wydania'],
  ['<b>milestone</b>', 'kamień milowy – ważny etap harmonogramu, po którym pokazuje się efekty'],
  ['<b>scope creep</b>', 'niekontrolowane rozrastanie się projektu o nowe funkcje'],
  ['<b>bug</b> / <b>debugowanie</b> / <b>patch</b>', 'błąd / szukanie i naprawa błędów / łatka z poprawkami po premierze'],
])}
<h2>Projektowanie</h2>
${TABLE(['Termin', 'Znaczenie'], [
  ['<b>mechanika</b>', 'zasada działania gry: skok, walka, handel'],
  ['<b>core loop</b>', 'główna pętla – czynności powtarzane przez całą grę (np. biegnij → zbierz → ulepsz)'],
  ['<b>game feel</b> / <b>juice</b>', '„miodność” – satysfakcja z responsywności; „sok” to efekty wzmacniające akcje (drżenie ekranu, cząsteczki)'],
  ['<b>balans</b>', 'równowaga mechanik, dzięki której gra jest uczciwa i satysfakcjonująca'],
  ['<b>GDD</b>', 'Game Design Document – „biblia projektu”, dokumentacja dla całego zespołu'],
  ['<b>NPC</b>', 'non-player character – postać sterowana przez komputer'],
  ['<b>HUD</b>', 'heads-up display – informacje na ekranie: pasek życia, mapa, amunicja'],
  ['<b>top-down</b> / <b>bottom-up</b>', 'projektowanie od świata do mechaniki / od mechaniki do świata'],
])}
<h2>Gracze i rynek</h2>
${CARDS([
  ['🎮', 'Casual i hardcore', 'Gry przygodne (proste, krótkie sesje) i dla zaangażowanych graczy (wymagające, długie).'],
  ['💰', 'F2P, DLC, GaaS', 'Free-to-play (darmowa z płatnościami w grze), dodatki do pobrania, gra jako stale rozwijana usługa.'],
  ['🧪', 'Early Access', 'Sprzedaż nieukończonej gry, którą gracze współtworzą opiniami.'],
  ['🏆', 'Speedrun, e-sport', 'Przechodzenie gry na czas; profesjonalna rywalizacja.'],
  ['🗣️', 'Slang graczy', '<i>nerf</i> (osłabienie), <i>buff</i> (wzmocnienie), <i>meta</i> (najskuteczniejsze strategie), <i>grind</i> (żmudne powtarzanie dla nagród), <i>OP</i> (za silne).'],
  ['🧑‍🎨', 'UGC', 'User-generated content – treści tworzone przez graczy: mapy, mody, tryby.'],
])}
${DEMO('juice')}
${TIP('Słowa z żargonu Gamebooka: <b>fokus</b> (jednozdaniowy opis gry), <b>logline</b>, <b>high concept</b>, <b>elevator pitch</b>, <b>Szkielet</b> (mechanika, zasady) i <b>Powłoka</b> (estetyka, narracja) – poznasz je w kolejnej lekcji.')}
${KEY('Wspólny słownik oszczędza czas w zespole. Gdy ktoś mówi „to jest OP, nerfnijmy to”, designer wie, że trzeba zmienić balans.')}
${SRC(`${GB1}, rozdz. 24–25 „Słownik dla badających gry” i „Żargon game designera”; ${T3G}, „Słowniczek pojęć gamedevowych”.`)}`,
      `${KAPI('In a studio you will hear: “Let’s whitebox it, the core loop lacks game feel, and QA reported a bug in the beta”. Relax – after this lesson it will all make sense!')}
<h2>Production</h2>
${TABLE(['Term', 'Meaning'], [
  ['<b>game dev</b>', 'game development – making games; also the whole industry'],
  ['<b>asset</b>', 'a single game “brick”: a 3D model, texture, sprite, sound, animation'],
  ['<b>prototype</b> / <b>whitebox</b>', 'an early version with only key actions / a level of grey blocks without art'],
  ['<b>vertical slice</b>', 'a short piece of the game at final quality – proof that the team can deliver'],
  ['<b>alpha</b> → <b>beta</b> → <b>gold</b>', 'all mechanics → all content, bug fixing → ready to ship'],
  ['<b>milestone</b>', 'an important schedule point where results are shown'],
  ['<b>scope creep</b>', 'uncontrolled growth of features'],
  ['<b>bug</b> / <b>debugging</b> / <b>patch</b>', 'an error / finding and fixing errors / a post-launch fix'],
])}
<h2>Design</h2>
${TABLE(['Term', 'Meaning'], [
  ['<b>mechanic</b>', 'a rule of how the game works: jumping, combat, trading'],
  ['<b>core loop</b>', 'actions repeated throughout the game (e.g. run → collect → upgrade)'],
  ['<b>game feel</b> / <b>juice</b>', 'satisfaction from responsiveness; juice = effects that amplify actions (screen shake, particles)'],
  ['<b>balance</b>', 'equilibrium of mechanics that makes the game fair and satisfying'],
  ['<b>GDD</b>', 'Game Design Document – the project “bible” for the whole team'],
  ['<b>NPC</b>', 'non-player character – controlled by the computer'],
  ['<b>HUD</b>', 'heads-up display – on-screen info: health bar, map, ammo'],
  ['<b>top-down</b> / <b>bottom-up</b>', 'design from world to mechanics / from mechanics to world'],
])}
<h2>Players and the market</h2>
${CARDS([
  ['🎮', 'Casual and hardcore', 'Simple games with short sessions vs demanding, long games for dedicated players.'],
  ['💰', 'F2P, DLC, GaaS', 'Free-to-play (free with in-game payments), downloadable content, games as a constantly updated service.'],
  ['🧪', 'Early Access', 'Selling an unfinished game that players help shape with feedback.'],
  ['🏆', 'Speedrun, esports', 'Beating a game as fast as possible; professional competition.'],
  ['🗣️', 'Gamer slang', '<i>nerf</i> (weaken), <i>buff</i> (strengthen), <i>meta</i> (the most effective strategies), <i>grind</i> (tedious repetition for rewards), <i>OP</i> (overpowered).'],
  ['🧑‍🎨', 'UGC', 'User-generated content – maps, mods, modes made by players.'],
])}
${DEMO('juice')}
${TIP('Gamebook jargon: <b>focus</b> (a one-sentence description), <b>logline</b>, <b>high concept</b>, <b>elevator pitch</b>, <b>Skeleton</b> (mechanics, rules) and <b>Shell</b> (aesthetics, narrative) – next lesson.')}
${KEY('A shared vocabulary saves time. When someone says “it is OP, let’s nerf it”, the designer knows the balance must change.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 24–25 (glossaries); Turniej Trojgamiczny 2025/26 compendium, glossary.')}`),
      tasks: [
        QZ(1, T('Co to jest <b>NPC</b>?', 'What is an <b>NPC</b>?'), [T('postać sterowana przez komputer', 'a computer-controlled character'), T('najlepszy gracz w drużynie', 'the best player on a team'), T('nowy poziom gry', 'a new game level'), T('rodzaj błędu', 'a kind of bug')], T('Non-player character.', 'Non-player character.')),
        QZ(1, T('Co oznacza <b>nerf</b>?', 'What does <b>nerf</b> mean?'), [T('osłabienie czegoś w grze', 'weakening something in the game'), T('wzmocnienie postaci', 'strengthening a character'), T('zapis gry', 'saving the game'), T('nowy dodatek', 'a new expansion')], T('Przeciwieństwem jest buff.', 'The opposite is a buff.')),
        MATCH(1, T('Połącz termin ze znaczeniem.', 'Match the term with the meaning.'), [['asset', T('pojedynczy element gry, np. model lub dźwięk', 'a single game element, e.g. a model or sound')], ['HUD', T('informacje na ekranie podczas gry', 'on-screen information during play')], ['patch', T('łatka z poprawkami', 'an update with fixes')], ['GDD', T('dokumentacja projektu gry', 'the game design documentation')]], T('Podstawowe słowa każdego gamedevowca.', 'Basic words of every game dev.')),
        ORD(2, T('Ułóż wersje gry w kolejności powstawania.', 'Order the game versions as they are made.'), [T('prototyp', 'prototype'), T('vertical slice', 'vertical slice'), T('alfa', 'alpha'), T('beta', 'beta'), T('gold (wersja do wydania)', 'gold (release version)')], T('Od sprawdzenia pomysłu do wersji gotowej.', 'From testing the idea to the finished build.')),
        CAT(2, T('Czy to termin z produkcji, czy ze slangu graczy?', 'Is it a production term or gamer slang?'), [T('produkcja', 'production'), T('slang graczy', 'gamer slang')], [['milestone', 0], ['scope creep', 0], ['vertical slice', 0], ['OP', 1], ['grind', 1], ['meta', 1]], T('Twórcy i gracze mają trochę inne słowniki.', 'Makers and players use slightly different vocabularies.')),
        FILL(2, T('Uzupełnij zdanie.', 'Fill in the sentence.'), T('Wersja __{alfa|||alpha}__ ma wszystkie główne mechaniki, a w wersji __{beta}__ jest już cała zawartość i zespół naprawia błędy.', 'An __{alpha}__ build has all core mechanics, and in the __{beta}__ all content is in and the team fixes bugs.'), T('Alfa – mechaniki, beta – zawartość i bugfixing.', 'Alpha – mechanics, beta – content and bug fixing.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Whitebox to poziom zbudowany z prostych, szarych brył.', 'A whitebox is a level of simple grey blocks.'), true], [T('Free-to-play oznacza, że w grze nie ma żadnych płatności.', 'Free-to-play means there are no payments in the game.'), false], [T('UGC to treści tworzone przez graczy.', 'UGC is content created by players.'), true], [T('Scope creep pomaga szybciej skończyć grę.', 'Scope creep helps finish the game sooner.'), false]], T('F2P zwykle ma płatności w grze; scope creep opóźnia projekt.', 'F2P usually has in-game payments; scope creep delays.')),
        MS(3, T('Które słowa opisują projektowanie (design), a nie technikę produkcji?', 'Which words describe design rather than production technique?'), [T('core loop', 'core loop'), T('balans', 'balance'), T('game feel', 'game feel')], [T('debugowanie', 'debugging'), T('patch', 'patch'), T('build gold', 'gold build')], T('Pętla, balans i odczucia z gry to decyzje projektowe.', 'Loops, balance and feel are design decisions.')),
        ERR(3, T('Zespół spisał słowniczek – jedna definicja jest błędna. Kliknij ją.', 'The team’s glossary has one wrong definition. Click it.'), [T('Core loop – czynności powtarzane przez większość gry.', 'Core loop – actions repeated through most of the game.'), T('Buff – wzmocnienie postaci lub przedmiotu.', 'Buff – strengthening a character or item.'), T('Vertical slice – szkic gry na kartce, bez żadnej grafiki.', 'Vertical slice – a paper sketch of the game without any art.'), T('Early Access – sprzedaż gry przed ukończeniem.', 'Early Access – selling a game before it is finished.'), T('NPC – postać sterowana przez komputer.', 'NPC – a computer-controlled character.')], 2, T('Vertical slice ma finalną jakość – to przeciwieństwo szkicu.', 'A vertical slice is at final quality – the opposite of a sketch.'), { fix: T('Vertical slice – krótki fragment gry wykonany na finalnym poziomie jakości.', 'Vertical slice – a short piece of the game at final quality.') }),
        QZ(3, T('Gracz pisze: „Ten miecz jest OP, cała meta to tylko on”. Co powinien zrobić balance designer?', 'A player writes: “This sword is OP, the whole meta is just it”. What should the balance designer do?'), [T('rozważyć nerf miecza albo buff innych broni', 'consider nerfing the sword or buffing other weapons'), T('usunąć wszystkie inne bronie', 'remove all other weapons'), T('dodać miecz do lootboksów', 'add the sword to loot boxes'), T('nic – meta zawsze jest dobra', 'nothing – the meta is always fine')], T('Jedna dominująca strategia zabija różnorodność rozgrywki.', 'One dominant strategy kills variety.')),
      ],
    }),
    LES('koncept', T('Etapy tworzenia gry: koncept i projekt', 'Game development stages: concept and design'), {
      theory: T(`
${KAPI('Każda gra zaczyna się od iskry: „A gdyby tak…?”. Ale żeby z iskry zrobić grę, trzeba ją <b>opisać, sprawdzić i zaplanować</b>. Dziś przechodzimy przez dwa pierwsze etapy produkcji.')}
${STEPS([
  ['💡', 'Koncept', 'Pomysł, cel i doświadczenie gracza, grupa docelowa, pierwszy opis.'],
  ['📐', 'Projekt (preprodukcja)', 'Zasady, mechaniki, prototypy, GDD, plan produkcji i zespołu.'],
  ['🏗️', 'Produkcja', 'Tworzenie zawartości: kod, grafika, dźwięk, poziomy (następna lekcja).'],
  ['🚀', 'Wydanie i po premierze', 'Testy, premiera, łatki, dodatki, społeczność.'],
])}
<h2>Koncept: od iskry do opisu</h2>
<p>W tej fazie odpowiadasz na pytania: <b>o czym jest gra, dla kogo jest i co gracz w niej robi i czuje?</b> Gamebook proponuje opisy o rosnącej szczegółowości:</p>
${CARDS([
  ['🎯', 'Fokus', 'Jedno zdanie, które od razu przypisuje grę do gatunku i funkcji. <i>„Kooperacyjna gra logiczna o ratowaniu pszczół.”</i>'],
  ['🎬', 'Logline', 'Jedno zdanie z mechaniką i estetyką. <i>„Jako mała kapibara uciekasz przed powodzią, budując tamy z liści w ręcznie malowanym świecie.”</i>'],
  ['📄', 'High concept', 'Kilka zdań lub stron: mechaniki, narracja, doświadczenie gracza, wskazówki estetyczne.'],
  ['🛗', 'Elevator pitch', 'Prezentacja na „jazdę windą” (ok. 30–60 s) – zwięzła, jasna, przekonująca, konkretna, wiarygodna.'],
])}
<p>Warto też określić <b>grupę docelową</b> (wiek, doświadczenie, typ gracza, platforma) i stworzyć <b>personę</b> – opis wymyślonego, typowego gracza. Graczocentryczne projektowanie zakłada, że projektant jest „rzecznikiem gracza” i patrzy na grę jego oczami (Tracy Fullerton).</p>
${WARN('Opis „to ma być jak gra X, ale ze skakaniem” to nie koncept! Wypisz, jakie emocje, wyzwania i czynności ma dać gra.')}
<h2>Projekt: preprodukcja</h2>
${VS([T('Od mechaniki (bottom-up)', 'Bottom-up'), ['zaczynasz od zasad i „czasowników” gracza', 'sprawdzasz, czy rdzeń bawi', 'potem dobierasz świat i historię', 'częste na game jamach']], [T('Od świata (top-down)', 'Top-down'), ['zaczynasz od klimatu, historii, tematu', 'dobierasz mechaniki, które go wyrażą', 'ryzyko: piękny świat, nudna rozgrywka', 'częste w grach narracyjnych']])}
<ul>
<li><b>Prototyp</b> – papierowy lub cyfrowy, tylko kluczowe czynności. Błąd na papierze poprawisz gumką w 5 sekund.</li>
<li><b>GDD</b> – dokument projektu dla całego zespołu (osobna lekcja).</li>
<li><b>Plan</b> – zakres (scope), harmonogram z kamieniami milowymi, zespół, budżet, ryzyka.</li>
<li><b>Bramka</b> – warunek przejścia dalej, np. „zewnętrzny tester rozumie zasady bez pomocy i chce zagrać jeszcze raz”.</li>
</ul>
${DEMO('loops')}
${KEY('Koncept odpowiada na pytanie „<b>co i dla kogo</b>”, projekt – „<b>jak to zadziała</b>”. Im wcześniej sprawdzisz pomysł prototypem, tym taniej poprawisz błędy.')}
${SRC(`${GB1}, rozdz. 7 „Graczocentryczny proces projektowania gier” i rozdz. 25 (fokus, logline, high concept, elevator pitch); ${T3G}, rozdz. 4.2 i 8.1; T. Fullerton, „Game Design Workshop”.`)}`,
      `${KAPI('Every game starts with a spark: “What if…?”. To turn a spark into a game you must <b>describe it, test it and plan it</b>. Today we walk through the first two production stages.')}
${STEPS([
  ['💡', 'Concept', 'The idea, goal and player experience, target audience, first description.'],
  ['📐', 'Design (pre-production)', 'Rules, mechanics, prototypes, GDD, production and team plan.'],
  ['🏗️', 'Production', 'Making content: code, art, sound, levels (next lesson).'],
  ['🚀', 'Release and post-launch', 'Testing, launch, patches, expansions, community.'],
])}
<h2>Concept: from spark to description</h2>
<p>Here you answer: <b>what is the game about, who is it for, what does the player do and feel?</b> Gamebook suggests descriptions of growing detail:</p>
${CARDS([
  ['🎯', 'Focus', 'One sentence that tags the genre and purpose. <i>“A co-op puzzle game about saving bees.”</i>'],
  ['🎬', 'Logline', 'One sentence with mechanics and aesthetics. <i>“As a little capybara you escape a flood by building leaf dams in a hand-painted world.”</i>'],
  ['📄', 'High concept', 'A few sentences or pages: mechanics, narrative, player experience, aesthetic hints.'],
  ['🛗', 'Elevator pitch', 'A pitch for an “elevator ride” (about 30–60 s) – concise, clear, compelling, concrete, credible.'],
])}
<p>Define the <b>target audience</b> (age, experience, player type, platform) and create a <b>persona</b> – a description of an imagined typical player. Player-centric design means the designer is “the player’s advocate” and sees the game through their eyes (Tracy Fullerton).</p>
${WARN('“It is like game X, but with jumping” is not a concept! List the emotions, challenges and actions the game should give.')}
<h2>Design: pre-production</h2>
${VS(['Bottom-up', ['start from rules and player “verbs”', 'check if the core is fun', 'then pick the world and story', 'common at game jams']], ['Top-down', ['start from mood, story, theme', 'pick mechanics that express it', 'risk: a beautiful world, dull play', 'common in narrative games']])}
<ul>
<li><b>Prototype</b> – paper or digital, only key actions. A paper mistake is fixed with an eraser in 5 seconds.</li>
<li><b>GDD</b> – the design document for the whole team (separate lesson).</li>
<li><b>Plan</b> – scope, a schedule with milestones, team, budget, risks.</li>
<li><b>Gate</b> – a condition to move on, e.g. “an outside tester understands the rules without help and wants to play again”.</li>
</ul>
${DEMO('loops')}
${KEY('The concept answers “<b>what and for whom</b>”, the design – “<b>how it will work</b>”. The sooner you test with a prototype, the cheaper the fixes.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 7 and 25; Turniej Trojgamiczny 2025/26 compendium, ch. 4.2 and 8.1; T. Fullerton, “Game Design Workshop”.')}`),
      tasks: [
        QZ(1, T('Na jakie pytanie odpowiada faza <b>konceptu</b>?', 'Which question does the <b>concept</b> phase answer?'), [T('co to za gra i dla kogo', 'what the game is and who it is for'), T('jak zoptymalizować kod', 'how to optimise the code'), T('ile kosztuje reklama', 'how much ads cost'), T('jak naprawić błędy po premierze', 'how to fix post-launch bugs')], T('Koncept = pomysł, cel, doświadczenie, odbiorca.', 'Concept = idea, goal, experience, audience.')),
        ORD(1, T('Ułóż etapy tworzenia gry.', 'Order the game development stages.'), [T('koncept', 'concept'), T('projekt (preprodukcja)', 'design (pre-production)'), T('produkcja', 'production'), T('wydanie', 'release'), T('wsparcie po premierze', 'post-launch support')], T('Od pomysłu do łatek i dodatków.', 'From the idea to patches and expansions.')),
        QZ(1, T('Czym jest <b>persona</b> w projektowaniu gier?', 'What is a <b>persona</b> in game design?'), [T('opisem wymyślonego, typowego gracza z grupy docelowej', 'a description of an imagined typical player'), T('główną bohaterką gry', 'the main heroine of the game'), T('maską w grze RPG', 'a mask in an RPG'), T('aktorem dubbingowym', 'a voice actor')], T('Persona pomaga patrzeć na grę oczami odbiorcy.', 'A persona helps see the game through the audience’s eyes.')),
        MATCH(2, T('Połącz rodzaj opisu z przykładem.', 'Match the description type with an example.'), [[T('fokus', 'focus'), T('„Kooperacyjna gra logiczna o ratowaniu pszczół.”', '“A co-op puzzle game about saving bees.”')], ['logline', T('„Jako kapibara budujesz tamy z liści, uciekając przed powodzią w malowanym świecie.”', '“As a capybara you build leaf dams escaping a flood in a painted world.”')], ['high concept', T('kilkustronicowy opis mechanik, fabuły, emocji i stylu', 'a multi-page description of mechanics, story, emotions and style')], ['elevator pitch', T('przekonująca prezentacja na 30–60 sekund', 'a persuasive 30–60-second pitch')]], T('Opisy różnią się długością i szczegółowością.', 'They differ in length and detail.')),
        CAT(2, T('Bottom-up czy top-down?', 'Bottom-up or top-down?'), [T('od mechaniki (bottom-up)', 'bottom-up'), T('od świata (top-down)', 'top-down')], [[T('„Mamy fajny skok z odbiciem od ścian – dorobimy do niego świat.”', '“We have a cool wall jump – let’s build a world around it.”'), 0], [T('„Testujemy, czy samo zbieranie i ulepszanie bawi.”', '“We test if gathering and upgrading alone is fun.”'), 0], [T('„Chcemy opowiedzieć o życiu w oblężonym mieście.”', '“We want to tell about life in a besieged city.”'), 1], [T('„Klimat słowiańskiej baśni – jakie mechaniki go oddadzą?”', '“A Slavic fairy-tale mood – which mechanics express it?”'), 1]], T('Bottom-up zaczyna od zasad, top-down od tematu.', 'Bottom-up starts from rules, top-down from the theme.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('„To jak Minecraft, ale z pomarańczami” to wystarczający koncept.', '“It is like Minecraft but with oranges” is a sufficient concept.'), false], [T('Graczocentryczny projektant patrzy na grę oczami gracza.', 'A player-centric designer sees the game through the player’s eyes.'), true], [T('Prototyp papierowy jest tańszy w poprawianiu niż kod.', 'A paper prototype is cheaper to fix than code.'), true], [T('Grupę docelową określa się dopiero po premierze.', 'The target audience is defined only after launch.'), false]], T('Odbiorcę określa się na starcie, a koncept musi opisywać doświadczenie.', 'Define the audience at the start; a concept must describe the experience.')),
        MS(2, T('Co powinno się znaleźć w planie preprodukcji?', 'What belongs in the pre-production plan?'), [T('zakres gry (scope)', 'the scope'), T('harmonogram z kamieniami milowymi', 'a schedule with milestones'), T('lista ryzyk', 'a risk list')], [T('recenzje gry z prasy', 'press reviews of the game'), T('wyniki sprzedaży z pierwszego miesiąca', 'first-month sales results')], T('Recenzje i sprzedaż pojawiają się po premierze.', 'Reviews and sales come after launch.')),
        ERR(3, T('Fragment konceptu ma błąd projektowy. Kliknij linię.', 'This concept excerpt has a design flaw. Click the line.'), [T('Tytuł: Kapi i Zaginiona Pomarańcza', 'Title: Kapi and the Lost Orange'), T('Fokus: przygodowa gra logiczna dla dzieci 7–10 lat', 'Focus: an adventure puzzle game for kids aged 7–10'), T('Doświadczenie: radość z odkrywania i rozwiązywania zagadek bez presji czasu', 'Experience: joy of discovery and solving puzzles without time pressure'), T('Główna mechanika: zagadki z bardzo krótkim limitem czasu i karą za porażkę', 'Core mechanic: puzzles with a very short time limit and a penalty for failure'), T('Platforma: tablet', 'Platform: tablet')], 3, T('Presja czasu i kary przeczą zaplanowanemu doświadczeniu „bez presji”.', 'Time pressure and penalties contradict the planned “no pressure” experience.'), { fix: T('„Główna mechanika: zagadki z przesuwaniem elementów, bez limitu czasu, z podpowiedziami”.', '“Core mechanic: sliding puzzles, no time limit, with hints”.') }),
        QZ(3, T('Która bramka najlepiej kończy fazę prototypu papierowego?', 'Which gate best ends the paper prototype phase?'), [T('zewnętrzny tester rozumie zasady bez pomocy i chce zagrać ponownie', 'an outside tester understands the rules unaided and wants to replay'), T('prototyp ma kolorowe ilustracje', 'the prototype has colour illustrations'), T('autor uważa, że gra jest fajna', 'the author thinks the game is fun'), T('minął tydzień', 'a week has passed')], T('Bramka musi być sprawdzalna i opierać się na graczu, nie na autorze.', 'A gate must be testable and based on the player, not the author.')),
        PROJ(3, T('Wymyśl grę i opisz jej <b>koncept</b>.', 'Invent a game and describe its <b>concept</b>.'), [[T('Fokus (jedno zdanie)', 'Focus (one sentence)'), 8, ''], [T('Logline (jedno zdanie z mechaniką i estetyką)', 'Logline (one sentence with mechanics and aesthetics)'), 15, ''], [T('Grupa docelowa i persona', 'Target audience and persona'), 20, T('np. Ola, 14 lat, gra na telefonie w autobusie…', 'e.g. Ola, 14, plays on her phone on the bus…')], [T('Doświadczenie: co gracz robi i czuje?', 'Experience: what does the player do and feel?'), 20, '']], [T('Nie opisałem/am gry tylko przez porównanie do innej.', 'I did not describe the game only by comparison.'), T('Wiem, na jakiej platformie zagra moja persona.', 'I know which platform my persona plays on.'), T('Logline zawiera mechanikę i klimat.', 'The logline has a mechanic and a mood.')]),
      ],
    }),
  ],
});

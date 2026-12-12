// P1 · 7: Rola mechaniki w urozmaicaniu rozgrywki; niewerbalny przekaz w grze; udźwiękowienie
CH({
  id: 'mechaniki', icon: { neutral: '⚙️', archeolog: '🧭', astronauta: '🛸', cukiernik: '🥄' },
  name: { neutral: T('Mechaniki, znaki i dźwięki', 'Mechanics, signs and sounds'), archeolog: T('Hieroglify i mechanizmy', 'Hieroglyphs and mechanisms'), astronauta: T('Sygnały z kosmosu', 'Signals from space'), cukiernik: T('Smaki i aromaty', 'Flavours and aromas') },
  topic: T('Mechanika a zasady, MDA, mechaniki główne i poboczne, urozmaicanie rozgrywki, emergencja; przekaz niewerbalny: język wizualny, kolor, telegrafowanie, narracja środowiskowa, afordancja; udźwiękowienie: SFX, jingle, ambient, muzyka adaptacyjna, dźwięk diegetyczny, dostępność', 'Mechanics vs rules, MDA, core and secondary mechanics, adding variety, emergence; non-verbal communication: visual language, colour, telegraphing, environmental storytelling, affordance; sound: SFX, jingles, ambience, adaptive music, diegetic sound, accessibility'),
  ek: ['2.1', '2.4', '3.2'],
  lessons: [
    LES('mechanika', T('Rola mechaniki gier w urozmaicaniu rozgrywki', 'The role of mechanics in adding variety to play'), {
      theory: T(`
${QUOTE('Mechaniki gry są rdzeniem tego, czym gry naprawdę są. To interakcje i relacje, które zostają, gdy zabierzemy estetykę, technologię i narrację.', 'Jesse Schell, „The Art of Game Design”')}
<h2>Mechanika a zasady</h2>
<p><b>Zasady</b> mówią, co wolno i czego nie wolno. <b>Mechanika</b> to procedura działania gry jako systemu, która uruchamia się, gdy gracz wykonuje akcję: „naciśnij skok → postać wybija się z prędkością 6 m/s → grawitacja ściąga ją w dół”. Mechanika zawsze <b>służy celowi gry</b> – sprawia, że jest mierzalny, istotny i stanowi wyzwanie.</p>
<h2>Model MDA</h2>
${VS([T('Twórca widzi…', 'The designer sees…'), ['<b>Mechanikę</b> – zasady i kod', '→ <b>Dynamikę</b> – jak gra „chodzi”, gdy gracz działa', '→ <b>Estetykę</b> – doświadczenie i emocje gracza']], [T('Gracz widzi…', 'The player sees…'), ['najpierw <b>Estetykę</b> – „to jest ekscytujące!”', 'potem <b>Dynamikę</b> – „wrogowie mnie otaczają”', 'na końcu (jeśli w ogóle) <b>Mechanikę</b>']])}
<h2>Mechanika główna i poboczne</h2>
<p><b>Mechanika główna</b> (core mechanic) to czynność wykonywana najczęściej – skok w Mario, strzał w FPS, układanie klocków w Tetrisie. <b>Mechaniki poboczne</b> ją wzbogacają: power-upy, ekwipunek, rozmowy, crafting. Gra bez urozmaiceń szybko nudzi, a gra z zbyt wieloma – przytłacza.</p>
<h2>Jak urozmaicać rozgrywkę?</h2>
${CARDS([
  ['🆕', 'Nowe elementy co jakiś czas', '„Portal” co kilka komnat dodaje nowy element: kostki, przyciski, lasery, mosty świetlne, żele.'],
  ['🔀', 'Łączenie znanych mechanik', 'Skok + ruchoma platforma + wiatr = zupełnie nowe wyzwanie z prostych klocków.'],
  ['🎭', 'Zmiana kontekstu', 'Ta sama walka w ciemności, pod wodą albo na czas.'],
  ['🎚️', 'Zmiana parametrów', 'Szybsi wrogowie, mniej amunicji, większe przepaści.'],
  ['🔓', 'Nowe umiejętności gracza', 'Podwójny skok, hak, czapka Cappy w „Mario Odyssey” – stare miejsca nabierają nowego sensu.'],
  ['🎲', 'Losowość', 'Inne potwory, łup i mapy w każdej rozgrywce (roguelike).'],
])}
<h2>Emergencja</h2>
<p>Gdy proste mechaniki łączą się w nieprzewidziane przez autorów sposoby, powstaje <b>emergencja</b>: w „Zeldzie: Breath of the Wild” ogień, wiatr i fizyka pozwalają graczom wymyślać własne rozwiązania. Gamebook odróżnia <b>działania operacyjne</b> (te, które przewiduje mechanika) od <b>działań wynikowych</b> – strategii i zachowań, które gracze tworzą sami.</p>
${DEMO('dice')}
${KEY('Mechanika to serce gry: rodzi się z <b>celu</b>, tworzy <b>wyzwania</b> i reguluje działania graczy. Urozmaicaj rozgrywkę stopniowo – nowymi elementami, połączeniami i kontekstami.')}
${SRC(`${GB1}, rozdz. 9 (MDA), 13 „Mechaniki gry”, 14 „Zasady gry” i 18 (emergencja); ${T3G}, rozdz. 4.1 (tetrada Schella, MDA).`)}`,
      `${QUOTE('Game mechanics are the core of what a game truly is. They are the interactions and relationships that remain when all of the aesthetics, technology, and story are stripped away.', 'Jesse Schell, “The Art of Game Design”')}
<h2>Mechanics vs rules</h2>
<p><b>Rules</b> say what is allowed. A <b>mechanic</b> is the game’s procedure as a system, triggered when a player acts: “press jump → the character takes off at 6 m/s → gravity pulls it down”. A mechanic always <b>serves the game’s goal</b> – making it measurable, meaningful and challenging.</p>
<h2>The MDA model</h2>
${VS(['The designer sees…', ['<b>Mechanics</b> – rules and code', '→ <b>Dynamics</b> – how the game behaves in play', '→ <b>Aesthetics</b> – the player’s experience and emotions']], ['The player sees…', ['first <b>Aesthetics</b> – “this is exciting!”', 'then <b>Dynamics</b> – “enemies surround me”', 'last (if ever) the <b>Mechanics</b>']])}
<h2>Core and secondary mechanics</h2>
<p>The <b>core mechanic</b> is the most frequent action – jumping in Mario, shooting in an FPS, placing blocks in Tetris. <b>Secondary mechanics</b> enrich it: power-ups, inventory, dialogue, crafting. A game without variety soon bores, one with too much overwhelms.</p>
<h2>How to add variety?</h2>
${CARDS([
  ['🆕', 'New elements over time', '“Portal” adds something every few chambers: cubes, buttons, lasers, light bridges, gels.'],
  ['🔀', 'Combining known mechanics', 'Jump + moving platform + wind = a brand-new challenge from simple bricks.'],
  ['🎭', 'Changing context', 'The same fight in the dark, under water or against the clock.'],
  ['🎚️', 'Changing parameters', 'Faster enemies, less ammo, wider gaps.'],
  ['🔓', 'New player abilities', 'Double jump, a grappling hook, Cappy in “Mario Odyssey” – old places get new meaning.'],
  ['🎲', 'Randomness', 'Different monsters, loot and maps every run (roguelike).'],
])}
<h2>Emergence</h2>
<p>When simple mechanics combine in ways the authors did not foresee, we get <b>emergence</b>: in “Zelda: Breath of the Wild” fire, wind and physics let players invent their own solutions. Gamebook distinguishes <b>operational actions</b> (foreseen by the mechanics) from <b>resultant actions</b> – strategies and behaviours players create themselves.</p>
${DEMO('dice')}
${KEY('Mechanics are the heart of a game: born from the <b>goal</b>, they create <b>challenges</b> and regulate player actions. Add variety gradually – with new elements, combinations and contexts.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 9, 13, 14 and 18; Turniej Trojgamiczny 2025/26 compendium, ch. 4.1.')}`),
      tasks: [
        QZ(1, T('Co oznaczają litery w modelu <b>MDA</b>?', 'What do the letters in <b>MDA</b> stand for?'), [T('mechanika, dynamika, estetyka', 'mechanics, dynamics, aesthetics'), T('mapa, drużyna, akcja', 'map, team, action'), T('muzyka, dialog, animacja', 'music, dialogue, animation'), T('menu, dane, aplikacja', 'menu, data, app')], T('Mechanics, Dynamics, Aesthetics.', 'Mechanics, Dynamics, Aesthetics.')),
        QZ(1, T('Która czynność jest <b>mechaniką główną</b> w Tetrisie?', 'What is the <b>core mechanic</b> of Tetris?'), [T('obracanie i układanie spadających klocków', 'rotating and placing falling blocks'), T('wybieranie muzyki', 'choosing the music'), T('wpisywanie imienia do rankingu', 'typing your name in the leaderboard'), T('pauzowanie gry', 'pausing the game')], T('To czynność wykonywana przez całą grę.', 'It is done throughout the game.')),
        CAT(1, T('Mechanika główna czy poboczna w klasycznej platformówce?', 'Core or secondary mechanic in a classic platformer?'), [T('główna', 'core'), T('poboczna', 'secondary')], [[T('skakanie', 'jumping'), 0], [T('bieganie', 'running'), 0], [T('zbieranie monet na dodatkowe życie', 'collecting coins for extra lives'), 1], [T('power-up dający niewrażliwość', 'an invincibility power-up'), 1], [T('ukryte bloki z sekretami', 'hidden secret blocks'), 1]], T('Rdzeń to ruch i skok; reszta go wzbogaca.', 'The core is moving and jumping; the rest enriches it.')),
        ORD(2, T('Ułóż elementy MDA w kolejności, w jakiej <b>gracz</b> je dostrzega.', 'Order MDA elements as the <b>player</b> perceives them.'), [T('estetyka – emocje i doświadczenie', 'aesthetics – emotions and experience'), T('dynamika – jak gra zachowuje się w praktyce', 'dynamics – how the game behaves'), T('mechanika – zasady i kod', 'mechanics – rules and code')], T('Gracz zaczyna od emocji, twórca od mechaniki.', 'Players start from emotions, designers from mechanics.')),
        MATCH(2, T('Połącz sposób urozmaicania z przykładem.', 'Match the variety technique with an example.'), [[T('nowy element', 'new element'), T('w kolejnych komnatach pojawiają się lasery', 'lasers appear in later chambers')], [T('zmiana kontekstu', 'context change'), T('znany poziom, ale w całkowitej ciemności', 'a known level in total darkness')], [T('nowa umiejętność', 'new ability'), T('hak pozwala dotrzeć do wcześniej niedostępnych miejsc', 'a grappling hook reaches previously unreachable places')], [T('zmiana parametrów', 'parameter change'), T('wrogowie są dwa razy szybsi', 'enemies are twice as fast')]], T('Różne narzędzia, ten sam cel: świeżość rozgrywki.', 'Different tools, one goal: fresh gameplay.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Mechanika powinna wynikać z celu gry.', 'Mechanics should follow from the game’s goal.'), true], [T('Im więcej mechanik naraz na starcie, tym lepiej.', 'The more mechanics at once at the start, the better.'), false], [T('Emergencja to zachowania, których autorzy wprost nie zaplanowali.', 'Emergence is behaviour the authors did not directly plan.'), true], [T('Zasady i mechanika to dokładnie to samo.', 'Rules and mechanics are exactly the same.'), false]], T('Mechaniki wprowadza się stopniowo; zasady określają granice, mechanika – działanie systemu.', 'Introduce mechanics gradually; rules set limits, mechanics drive the system.')),
        MS(2, T('Które zjawiska to przykłady <b>emergencji</b>?', 'Which are examples of <b>emergence</b>?'), [T('gracze używają ognia i wiatru, by lecieć na prądach powietrza', 'players use fire and wind to ride updrafts'), T('gracze w MMO tworzą własną gospodarkę i ceny', 'MMO players create their own economy and prices'), T('speedrunnerzy odkrywają nieplanowane skróty', 'speedrunners find unplanned shortcuts')], [T('samouczek pokazuje, jak skakać', 'a tutorial shows how to jump'), T('cutscenka po wygraniu walki', 'a cutscene after a fight')], T('Emergencja wynika z interakcji systemów i graczy.', 'Emergence comes from systems and players interacting.')),
        FILL(3, T('Uzupełnij zdanie o Gamebooku.', 'Complete the Gamebook sentence.'), T('Działania, które przewiduje mechanika, to działania __{operacyjne}__, a strategie tworzone przez samych graczy to działania __{wynikowe}__.', 'Actions foreseen by the mechanics are __{operational}__ actions, and strategies players create themselves are __{resultant}__ actions.'), T('Gamebook, rozdz. 13.', 'Gamebook, ch. 13.')),
        ERR(3, T('Plan urozmaicenia gry logicznej ma jeden błąd. Kliknij go.', 'A puzzle game’s variety plan has one mistake. Click it.'), [T('Świat 1: przesuwanie skrzyń na przyciski', 'World 1: pushing crates onto buttons'), T('Świat 2: dochodzą teleporty – łączymy je ze skrzyniami', 'World 2: teleports added – combined with crates'), T('Świat 3: lód – skrzynie ślizgają się do przeszkody', 'World 3: ice – crates slide until blocked'), T('Świat 4: wszystkie 12 nowych mechanik naraz, bez wprowadzenia', 'World 4: all 12 new mechanics at once, without introduction'), T('Świat 5: finał łączący poznane elementy', 'World 5: a finale combining known elements')], 3, T('12 nowości naraz przytłoczy gracza – nowe mechaniki wprowadza się stopniowo.', '12 new things at once overwhelm – introduce mechanics gradually.'), { fix: T('„Świat 4: jedna nowa mechanika (np. lasery) wprowadzona w bezpiecznej komnacie”.', '“World 4: one new mechanic (e.g. lasers) introduced in a safe chamber”.') }),
        PROJ(3, T('Weź prostą grę (np. „kapibara zbiera pomarańcze”) i zaplanuj <b>urozmaicenie</b> na 5 poziomów.', 'Take a simple game (e.g. “a capybara collects oranges”) and plan <b>variety</b> for 5 levels.'), [[T('Mechanika główna', 'Core mechanic'), 6, ''], [T('Co nowego pojawia się na każdym z 5 poziomów i dlaczego?', 'What is new on each of the 5 levels and why?'), 40, ''], [T('Gdzie mogą pojawić się zachowania emergentne?', 'Where could emergent behaviour appear?'), 12, '']], [T('Na każdym poziomie jest tylko jedna nowość.', 'Each level has just one new thing.'), T('Ostatni poziom łączy poznane elementy.', 'The last level combines known elements.')]),
      ],
    }),
    LES('niewerbalny', T('Niewerbalny przekaz wiadomości w grze', 'Non-verbal communication in games'), {
      theory: T(`
${KAPI('Najlepsze gry mówią do gracza bez słów: czerwone beczki wybuchają, żółte krawędzie da się chwycić, a przeciwnik, który bierze zamach, zaraz uderzy. To <b>język wizualny</b> – i projektant musi go świadomie tworzyć.')}
<h2>Kanały przekazu bez słów</h2>
${CARDS([
  ['🎨', 'Kolor', 'Kodowanie znaczeń: czerwony – zagrożenie lub zdrowie, zielony – bezpieczny, żółty – interakcja. Ważna jest konsekwencja w całej grze.'],
  ['🔺', 'Kształt', 'Ostre kształty – niebezpieczeństwo, obłe – bezpieczeństwo. Różne sylwetki wrogów = różne zachowania.'],
  ['🗡️', 'Telegrafowanie', 'Wróg zapowiada atak: świecące oczy, zamach, dźwięk. Gracz ma czas zareagować – porażka jest uczciwa.'],
  ['🖐️', 'Afordancja', 'Wygląd podpowiada użycie: klamka „mówi” pociągnij, drabina – wspinaj się, pęknięta ściana – zniszcz mnie.'],
  ['🏚️', 'Narracja środowiskowa', 'Otoczenie opowiada historię: porzucony obóz, ślady walki, zapiski na ścianach (np. ukryte kryjówki w „Portalu”).'],
  ['🎵', 'Dźwięk', 'Zmiana muzyki przed walką, charakterystyczny dźwięk sekretu, odgłos zbliżającego się potwora.'],
])}
<h2>Mowa ciała i gesty</h2>
<p>Postacie komunikują emocje animacją: zwieszona głowa, podskoki radości, drżenie ze strachu. W grach sieciowych gracze porozumiewają się <b>emotkami, pingami i gestami</b> – w „Journey” towarzysze mogą tylko „śpiewać” krótkie dźwięki, a mimo to tworzą głęboką więź. System pingów w grach drużynowych pozwala zaznaczyć wroga czy cel bez mówienia.</p>
<h2>Uczenie bez słów</h2>
<p>Pierwszy poziom „Super Mario Bros.” uczy wszystkiego bez napisów: Mario stoi po lewej, więc trzeba iść w prawo; pierwszy Goomba idzie prosto na gracza, więc trzeba go przeskoczyć lub na niego wskoczyć; blok ze znakiem zapytania zachęca, by w niego uderzyć.</p>
${WARN('Konsekwencja! Jeśli raz czerwona beczka wybucha, a raz nie – gracz przestaje ufać Twojemu językowi wizualnemu. Uważaj też na daltonistów: kolor zawsze wspieraj kształtem lub ikoną.')}
${DEMO('hud')}
${KEY('Przekaz niewerbalny (kolor, kształt, animacja, dźwięk, otoczenie) pozwala grze <b>uczyć i opowiadać bez słów</b>. Musi być konsekwentny i czytelny dla wszystkich.')}
${SRC(`${GB1}, rozdz. 16 „Gry jako metafory” i 17 „Storytelling i elementy narracyjne w grach”; ${GB1}, rozdz. 7 (dostępny design).`)}`,
      `${KAPI('The best games talk to players without words: red barrels explode, yellow edges can be grabbed, and an enemy winding up is about to strike. This is <b>visual language</b> – and designers must build it deliberately.')}
<h2>Wordless channels</h2>
${CARDS([
  ['🎨', 'Colour', 'Encoding meaning: red – danger or health, green – safe, yellow – interactable. Consistency across the game is key.'],
  ['🔺', 'Shape', 'Sharp shapes – danger, round – safety. Different enemy silhouettes = different behaviour.'],
  ['🗡️', 'Telegraphing', 'An enemy announces its attack: glowing eyes, a wind-up, a sound. The player has time to react – failure feels fair.'],
  ['🖐️', 'Affordance', 'Looks suggest use: a handle says pull, a ladder – climb, a cracked wall – break me.'],
  ['🏚️', 'Environmental storytelling', 'The surroundings tell a story: an abandoned camp, signs of a fight, notes on walls (e.g. hidden dens in “Portal”).'],
  ['🎵', 'Sound', 'Music changing before a fight, a signature secret jingle, an approaching monster’s noise.'],
])}
<h2>Body language and gestures</h2>
<p>Characters show emotion through animation: a lowered head, joyful hops, trembling with fear. In online games players talk via <b>emotes, pings and gestures</b> – in “Journey” companions can only “sing” short sounds, yet they form a deep bond. Ping systems in team games mark an enemy or a goal without speaking.</p>
<h2>Teaching without words</h2>
<p>The first level of “Super Mario Bros.” teaches everything without text: Mario starts on the left, so you go right; the first Goomba walks straight at you, so you jump over or onto it; a question-mark block invites a hit.</p>
${WARN('Consistency! If a red barrel explodes once and not another time, players stop trusting your visual language. Mind colour-blind players too: always support colour with shape or an icon.')}
${DEMO('hud')}
${KEY('Non-verbal communication (colour, shape, animation, sound, environment) lets a game <b>teach and tell stories without words</b>. It must be consistent and readable for everyone.')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 16, 17 and 7.')}`),
      tasks: [
        QZ(1, T('Czym jest <b>telegrafowanie</b> ataku?', 'What is <b>telegraphing</b> an attack?'), [T('zapowiedzią ataku przez animację lub dźwięk, zanim nastąpi', 'announcing an attack with animation or sound before it lands'), T('wysłaniem wiadomości do gracza', 'sending the player a message'), T('atakiem z zaskoczenia', 'a surprise attack'), T('pauzą w grze', 'a game pause')], T('Dzięki temu porażka jest uczciwa.', 'It makes failure fair.')),
        QZ(1, T('Pęknięta ściana sugeruje, że można ją zniszczyć. To przykład…', 'A cracked wall suggests it can be broken. This is…'), [T('afordancji', 'affordance'), T('mikropłatności', 'a microtransaction'), T('balansu', 'balance'), T('lokalizacji', 'localisation')], T('Wygląd podpowiada sposób użycia.', 'Looks suggest use.')),
        MATCH(1, T('Połącz sygnał z typowym znaczeniem w grach.', 'Match the signal with its typical game meaning.'), [[T('czerwona beczka', 'a red barrel'), T('wybuchnie', 'it will explode')], [T('żółta krawędź', 'a yellow edge'), T('można się jej chwycić', 'you can grab it')], [T('zmiana muzyki na szybszą', 'music speeding up'), T('zbliża się walka', 'a fight is coming')], [T('świecące oczy wroga', 'an enemy’s glowing eyes'), T('zaraz zaatakuje', 'it will attack soon')]], T('Konwencje, które gracze znają z wielu gier.', 'Conventions players know from many games.')),
        CAT(2, T('Jaki kanał przekazu wykorzystano?', 'Which channel is used?'), [T('narracja środowiskowa', 'environmental storytelling'), T('telegrafowanie', 'telegraphing'), T('afordancja', 'affordance')], [[T('porzucony plecak i ślady pazurów przy wejściu do jaskini', 'an abandoned backpack and claw marks by a cave'), 0], [T('rysunki dzieci na ścianach opuszczonej szkoły', 'children’s drawings on walls of an abandoned school'), 0], [T('boss unosi młot nad głowę przez sekundę', 'a boss raises a hammer overhead for a second'), 1], [T('ziemia drży przed atakiem czerwia', 'the ground shakes before a worm attacks'), 1], [T('wystający uchwyt na skale', 'a protruding handhold on a rock'), 2], [T('drzwi z wyraźną klamką', 'a door with a clear handle'), 2]], T('Każdy kanał ma inny cel: opowiadać, ostrzegać, podpowiadać.', 'Each channel has a goal: tell, warn, hint.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Język wizualny musi być konsekwentny w całej grze.', 'Visual language must be consistent across the game.'), true], [T('Kolor wystarczy, by każdy gracz odróżnił sojusznika od wroga.', 'Colour alone lets every player tell ally from enemy.'), false], [T('Gracze w „Journey” porozumiewają się bez słów.', 'Players in “Journey” communicate without words.'), true], [T('Pierwszy poziom Mario uczy głównie długimi napisami.', 'Mario’s first level teaches mainly with long texts.'), false]], T('Kolor wspieraj kształtem i ikoną – myśl o daltonistach.', 'Support colour with shape and icons – think of colour-blind players.')),
        MS(2, T('Jak bez słów pokazać, że most zaraz się zawali?', 'How to show without words that a bridge is about to collapse?'), [T('skrzypienie desek', 'creaking planks'), T('spadające kawałki drewna', 'falling bits of wood'), T('lekkie drżenie kamery', 'a slight camera shake')], [T('wyskakujący długi tekst z ostrzeżeniem', 'a pop-up with a long warning'), T('ten sam wygląd co bezpieczne mosty', 'the same look as safe bridges')], T('Dźwięk, ruch i obraz zamiast tekstu.', 'Sound, motion and image instead of text.')),
        QZ(2, T('Dlaczego w „Super Mario Bros.” postać zaczyna przy lewej krawędzi ekranu?', 'Why does Mario start at the left edge of the screen?'), [T('pusta przestrzeń po prawej podpowiada kierunek ruchu', 'the empty space on the right suggests the direction'), T('bo tak było łatwiej zaprogramować', 'because it was easier to code'), T('przez przypadek', 'by accident'), T('żeby ukryć wrogów', 'to hide enemies')], T('Kompozycja ekranu prowadzi gracza.', 'Screen composition guides the player.')),
        ERR(3, T('Opis języka wizualnego gry ma jedną niekonsekwencję. Kliknij ją.', 'A game’s visual language description has one inconsistency. Click it.'), [T('Zielone rośliny – można je zebrać', 'Green plants – can be picked'), T('Fioletowe kryształy – zadają obrażenia przy dotyku', 'Purple crystals – hurt on touch'), T('Żółte krawędzie – można się wspinać', 'Yellow edges – climbable'), T('Poziom 5: fioletowe kryształy leczą gracza przy dotyku', 'Level 5: purple crystals heal the player on touch'), T('Niebieskie światło – punkt zapisu', 'Blue light – a save point')], 3, T('Ten sam kolor nie może raz ranić, a raz leczyć.', 'The same colour cannot hurt once and heal another time.'), { fix: T('Leczące kryształy w innym kolorze i kształcie (np. zielone, okrągłe).', 'Healing crystals in a different colour and shape (e.g. green, round).') }),
        QZ(3, T('Który sposób najlepiej pokaże daltoniście różnicę między miną a apteczką?', 'What best shows a colour-blind player the difference between a mine and a medkit?'), [T('różne kształty i ikony, a nie tylko kolory', 'different shapes and icons, not only colours'), T('czerwony i zielony odcień', 'red and green tints'), T('ten sam kształt, inny odcień', 'the same shape, a different tint'), T('tekst w instrukcji', 'text in the manual')], T('Kształt jest czytelny niezależnie od widzenia barw.', 'Shape reads regardless of colour vision.')),
        PROJ(3, T('Zaprojektuj <b>słownik wizualny</b> swojej gry: co oznaczają kolory, kształty, dźwięki.', 'Design your game’s <b>visual dictionary</b>: what colours, shapes and sounds mean.'), [[T('Kolory i ich znaczenia (min. 4)', 'Colours and meanings (at least 4)'), 20, ''], [T('Jak przeciwnicy telegrafują ataki?', 'How do enemies telegraph attacks?'), 15, ''], [T('Jedna scena narracji środowiskowej', 'One environmental storytelling scene'), 15, '']], [T('Każdy kolor ma jedno znaczenie w całej grze.', 'Each colour has one meaning across the game.'), T('Kolory wspieram kształtem lub ikoną.', 'I support colours with shape or icons.')]),
      ],
    }),
    LES('dzwiek', T('Udźwiękowienie w grach', 'Sound in games'), {
      theory: T(`
${KAPI('Wyłącz dźwięk w ulubionej grze – i nagle wszystko traci życie! Mówi się, że dźwięk to <b>połowa klimatu</b> gry. Zagraj w generator poniżej i posłuchaj, jak brzmi „nagroda”, a jak „porażka”.')}
<h2>Rodzaje dźwięków</h2>
${CARDS([
  ['💥', 'Efekty (SFX)', 'Pojedyncze odgłosy czynności: kroki (inne na trawie, inne na metalu), skok, cios, otwieranie drzwi.'],
  ['🎺', 'Dżingle', 'Krótkie (2–3 s) motywy: zebranie przedmiotu, awans, „game over” – budują satysfakcję.'],
  ['🌲', 'Ambient', 'Tło: szum lasu, gwar miasta, wiatr w zamku – wypełnia ciszę i buduje nastrój.'],
  ['🎼', 'Muzyka', 'Nadaje emocje i tempo; motywy przewodnie postaci i miejsc.'],
  ['🗣️', 'Dialogi i głos', 'Aktorzy głosowi, okrzyki, reakcje; „gibberish” jak w „Animal Crossing”.'],
  ['🖱️', 'Dźwięki interfejsu', 'Kliknięcia, przewijanie menu, powiadomienia – potwierdzają akcje.'],
])}
${DEMO('sfx')}
<h2>Diegetyczny czy nie?</h2>
${VS([T('Diegetyczny', 'Diegetic'), ['słyszą go postacie w świecie gry', 'radio w samochodzie, kroki, rozmowy', 'buduje wiarygodność świata']], [T('Niediegetyczny', 'Non-diegetic'), ['słyszy go tylko gracz', 'muzyka w tle, dżingiel awansu, dźwięki menu', 'prowadzi emocje i informuje']])}
<h2>Muzyka adaptacyjna</h2>
<p>Muzyka w grze rzadko jest stała – <b>reaguje na to, co robi gracz</b>. Dwie popularne techniki to:</p>
<ul>
<li><b>Warstwy (pionowo)</b> – przy zagrożeniu dochodzą bębny, przy spokoju zostaje tylko melodia.</li>
<li><b>Przełączanie fragmentów (poziomo)</b> – po wejściu do walki muzyka płynnie przechodzi w inny utwór.</li>
</ul>
<p>Do tego służy oprogramowanie typu <b>middleware</b>: <b>FMOD</b> i <b>Wwise</b>. Dźwięk przestrzenny (3D) pozwala usłyszeć, skąd nadchodzi wróg.</p>
<h2>Dobre praktyki</h2>
<ul>
<li><b>Feedback</b> – każda ważna akcja ma dźwięk; dźwięk rosnący kojarzy się z nagrodą, opadający – z porażką.</li>
<li><b>Różnorodność</b> – kilka wariantów kroków czy ciosów, by uniknąć „karabinu maszynowego” tych samych próbek.</li>
<li><b>Miksowanie</b> – ważne dźwięki (ostrzeżenie, dialog) muszą przebić się przez tło.</li>
<li><b>Cisza też gra</b> – nagła cisza buduje napięcie, zwłaszcza w horrorach.</li>
<li><b>Dostępność</b> – napisy, opisy dźwięków i wizualne wskaźniki (np. strzałka pokazująca źródło strzałów) dla osób niesłyszących.</li>
<li><b>Licencje</b> – muzyka i efekty muszą być legalne (Freesound, OpenGameArt, własne nagrania).</li>
</ul>
${KEY('Dźwięk to feedback, nastrój i informacja. Łącz <b>SFX, dżingle, ambient i muzykę adaptacyjną</b>, dbaj o czytelny miks i dostępność dla osób, które nie słyszą.')}
${SRC(`${T3G}, rozdz. 6.2.2 „Składniki dźwiękowe” i 7.5 „Pion dźwiękowy i ruchu”; ${GB1}, rozdz. 7 (dostępność).`)}`,
      `${KAPI('Mute your favourite game – and suddenly everything loses life! They say sound is <b>half of a game’s atmosphere</b>. Play with the generator below and hear what “reward” and “failure” sound like.')}
<h2>Kinds of sounds</h2>
${CARDS([
  ['💥', 'Effects (SFX)', 'Single action sounds: footsteps (different on grass and metal), a jump, a hit, a door opening.'],
  ['🎺', 'Jingles', 'Short (2–3 s) motifs: picking up an item, levelling up, “game over” – they build satisfaction.'],
  ['🌲', 'Ambience', 'Background: forest rustle, city buzz, castle wind – fills silence and builds mood.'],
  ['🎼', 'Music', 'Sets emotion and pace; leitmotifs for characters and places.'],
  ['🗣️', 'Dialogue and voice', 'Voice actors, shouts, reactions; “gibberish” like in “Animal Crossing”.'],
  ['🖱️', 'UI sounds', 'Clicks, menu scrolls, notifications – confirm actions.'],
])}
${DEMO('sfx')}
<h2>Diegetic or not?</h2>
${VS(['Diegetic', ['characters in the world hear it', 'a car radio, footsteps, conversations', 'makes the world believable']], ['Non-diegetic', ['only the player hears it', 'background music, a level-up jingle, menu sounds', 'guides emotions and informs']])}
<h2>Adaptive music</h2>
<p>Game music is rarely fixed – it <b>reacts to what the player does</b>. Two popular techniques:</p>
<ul>
<li><b>Layers (vertical)</b> – drums join when danger appears, only the melody stays when calm.</li>
<li><b>Switching sections (horizontal)</b> – entering combat smoothly moves to another piece.</li>
</ul>
<p>This is done with <b>middleware</b>: <b>FMOD</b> and <b>Wwise</b>. Spatial (3D) audio tells you where an enemy comes from.</p>
<h2>Good practices</h2>
<ul>
<li><b>Feedback</b> – every important action has a sound; rising pitch feels like reward, falling like failure.</li>
<li><b>Variety</b> – several footstep or hit variants to avoid a “machine gun” of identical samples.</li>
<li><b>Mixing</b> – key sounds (warnings, dialogue) must cut through the background.</li>
<li><b>Silence plays too</b> – sudden silence builds tension, especially in horror.</li>
<li><b>Accessibility</b> – subtitles, sound captions and visual indicators (e.g. an arrow showing where shots come from) for deaf players.</li>
<li><b>Licences</b> – music and effects must be legal (Freesound, OpenGameArt, your own recordings).</li>
</ul>
${KEY('Sound is feedback, mood and information. Combine <b>SFX, jingles, ambience and adaptive music</b>, keep a clear mix and make it accessible to players who cannot hear.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 6.2.2 and 7.5; Gamebook. Theoria – Textbook 1, ch. 7.')}`),
      tasks: [
        QZ(1, T('Czym jest <b>ambient</b>?', 'What is <b>ambience</b>?'), [T('dźwiękowym tłem budującym nastrój', 'a sound background that builds mood'), T('krótkim motywem po zdobyciu punktu', 'a short motif after scoring'), T('głosem narratora', 'the narrator’s voice'), T('dźwiękiem kliknięcia w menu', 'a menu click sound')], T('Np. szum lasu, gwar miasta.', 'E.g. forest rustle, city buzz.')),
        QZ(1, T('Do czego służą FMOD i Wwise?', 'What are FMOD and Wwise for?'), [T('do tworzenia dźwięku reagującego na grę (middleware audio)', 'creating sound that reacts to play (audio middleware)'), T('do rysowania tekstur', 'painting textures'), T('do zarządzania zadaniami', 'managing tasks'), T('do testowania wydajności', 'performance testing')], T('Middleware audio łączy dźwięk z logiką gry.', 'Audio middleware links sound with game logic.')),
        CAT(1, T('Dźwięk diegetyczny czy niediegetyczny?', 'Diegetic or non-diegetic sound?'), [T('diegetyczny', 'diegetic'), T('niediegetyczny', 'non-diegetic')], [[T('radio grające w samochodzie bohatera', 'a radio in the hero’s car'), 0], [T('kroki strażnika za ścianą', 'a guard’s footsteps behind a wall'), 0], [T('rozmowa dwóch NPC na rynku', 'two NPCs talking at the market'), 0], [T('muzyka w menu głównym', 'main menu music'), 1], [T('dżingiel awansu na wyższy poziom', 'a level-up jingle'), 1], [T('dźwięk kliknięcia w ekwipunku', 'an inventory click'), 1]], T('Diegetyczny słyszą postacie w świecie gry.', 'Diegetic sound is heard by characters in the world.')),
        MATCH(2, T('Połącz rodzaj dźwięku z przykładem.', 'Match the sound type with an example.'), [['SFX', T('odgłos kroków po żwirze', 'footsteps on gravel')], [T('dżingiel', 'jingle'), T('3-sekundowa fanfara po zebraniu gwiazdki', 'a 3-second fanfare after a star')], ['ambient', T('szum deszczu i odległe grzmoty', 'rain and distant thunder')], [T('muzyka adaptacyjna', 'adaptive music'), T('bębny dołączają, gdy zbliża się wróg', 'drums join as an enemy nears')]], T('Każdy rodzaj ma inne zadanie.', 'Each type has a different job.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Dźwięk o rosnącej wysokości często kojarzy się z nagrodą.', 'Rising pitch is often associated with reward.'), true], [T('Najlepiej mieć jedną próbkę kroków i odtwarzać ją zawsze tak samo.', 'It is best to have one footstep sample played identically every time.'), false], [T('Cisza może budować napięcie.', 'Silence can build tension.'), true], [T('Napisy i wskaźniki dźwięku pomagają osobom niesłyszącym.', 'Subtitles and sound indicators help deaf players.'), true]], T('Warianty dźwięków brzmią naturalniej niż jedna próbka.', 'Sound variants sound more natural than one sample.')),
        MS(2, T('Co zrobić, żeby ostrzeżenie o zagrożeniu było dobrze słyszalne?', 'How to make a danger warning clearly audible?'), [T('wyciszyć na chwilę muzykę i tło (ducking)', 'briefly lower music and background (ducking)'), T('nadać mu charakterystyczne brzmienie', 'give it a distinctive sound'), T('dodać wizualny wskaźnik dla niesłyszących', 'add a visual indicator for deaf players')], [T('zagrać je ciszej niż ambient', 'play it quieter than the ambience'), T('użyć tego samego dźwięku co przy zebraniu monety', 'use the same sound as a coin pickup')], T('Ważne dźwięki muszą być wyraźne i jednoznaczne.', 'Important sounds must be clear and unambiguous.')),
        ORD(2, T('Ułóż warstwy muzyki adaptacyjnej od najspokojniejszej sytuacji do walki z bossem.', 'Order adaptive music layers from calm to a boss fight.'), [T('tylko delikatna melodia', 'only a soft melody'), T('melodia + smyczki (eksploracja)', 'melody + strings (exploration)'), T('dochodzą bębny (wróg w pobliżu)', 'drums join (enemy nearby)'), T('pełna orkiestra i chór (boss)', 'full orchestra and choir (boss)')], T('Warstwy dodaje się wraz z napięciem.', 'Layers are added as tension grows.')),
        ERR(3, T('Lista dźwięków do gry ma jeden problem. Kliknij go.', 'A game’s sound list has one problem. Click it.'), [T('Kroki: 4 warianty na trawę, 4 na kamień – Freesound, CC0', 'Steps: 4 grass and 4 stone variants – Freesound, CC0'), T('Moneta: krótki dźwięk rosnący – własne nagranie', 'Coin: a short rising sound – own recording'), T('Muzyka walki: znany przebój z radia, bez licencji', 'Battle music: a famous radio hit, unlicensed'), T('Ambient lasu: OpenGameArt, CC BY – autor w napisach', 'Forest ambience: OpenGameArt, CC BY – author in credits'), T('Porażka: opadający dźwięk + napis „Spróbuj jeszcze raz”', 'Failure: a falling sound + “Try again” text')], 2, T('Komercyjny utwór bez licencji łamie prawo autorskie.', 'A commercial song without a licence breaks copyright.'), { fix: T('Muzyka z licencją (CC0/CC BY) albo skomponowana przez zespół.', 'Licensed music (CC0/CC BY) or composed by the team.') }),
        QZ(3, T('Gracz z niedosłuchem nie słyszy, z której strony strzela wróg. Co pomoże najbardziej?', 'A hard-of-hearing player cannot hear where shots come from. What helps most?'), [T('wizualny wskaźnik kierunku źródła dźwięku', 'a visual indicator of the sound’s direction'), T('głośniejsza muzyka', 'louder music'), T('dłuższe dżingle', 'longer jingles'), T('więcej efektów cząsteczkowych w menu', 'more particles in the menu')], T('Dostępność = informacja dźwiękowa także w formie wizualnej.', 'Accessibility = sound information also shown visually.')),
        PROJ(3, T('Przygotuj <b>listę dźwięków</b> (sound list) dla jednego poziomu swojej gry.', 'Prepare a <b>sound list</b> for one level of your game.'), [[T('Efekty SFX (min. 5) – co, kiedy, jakie brzmienie', 'SFX (at least 5) – what, when, what it sounds like'), 30, ''], [T('Ambient i muzyka – jak zmienia się wraz z akcją?', 'Ambience and music – how do they change with action?'), 20, ''], [T('Skąd weźmiesz dźwięki i jak zadbasz o dostępność?', 'Where will sounds come from and how will you ensure accessibility?'), 15, '']], [T('Każda ważna akcja gracza ma dźwięk.', 'Every important player action has a sound.'), T('Źródła dźwięków są legalne.', 'Sound sources are legal.'), T('Ważne informacje dźwiękowe mają też odpowiednik wizualny.', 'Key audio info also has a visual equivalent.')]),
      ],
    }),
  ],
});

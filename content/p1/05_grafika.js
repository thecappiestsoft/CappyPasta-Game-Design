// P1 · 5: Języki programowania i narzędzia; grafika 2D i 3D; tworzenie postaci
CH({
  id: 'grafika', icon: { neutral: '🎨', archeolog: '🖌️', astronauta: '🛠️', cukiernik: '🎨' },
  name: { neutral: T('Narzędzia, grafika i postacie', 'Tools, art and characters'), archeolog: T('Pędzelki i malowidła', 'Brushes and murals'), astronauta: T('Warsztat orbitalny', 'Orbital workshop'), cukiernik: T('Dekoracje z lukru', 'Icing decorations') },
  topic: T('Języki programowania w gamedevie (C#, C++, GDScript, Lua, Python, JavaScript) i narzędzia (IDE, Git, grafika, audio, zarządzanie); grafika 2D (piksele, wektory, sprite, tileset) i 3D (siatka, UV, tekstury, rig, LOD), style graficzne; tworzenie postaci: rola, archetyp, sylwetka, język kształtów, karta postaci', 'Programming languages in game dev (C#, C++, GDScript, Lua, Python, JavaScript) and tools (IDE, Git, art, audio, management); 2D art (pixels, vectors, sprites, tilesets) and 3D (mesh, UV, textures, rig, LOD), art styles; character creation: role, archetype, silhouette, shape language, character sheet'),
  ek: ['3.1', '3.2'],
  lessons: [
    LES('narzedzia', T('Języki programowania i narzędzia w gamedevie', 'Programming languages and tools in game dev'), {
      theory: T(`
${KAPI('Gry powstają w wielu językach i dziesiątkach programów. Nie musisz znać wszystkich! Ważne, żeby wiedzieć, <b>do czego służy które narzędzie</b> i jak zespół pracuje razem nad jednym projektem.')}
<h2>Języki programowania</h2>
${TABLE(['Język', 'Gdzie się go używa'], [
  ['<b>C#</b>', 'Unity, Godot (opcjonalnie) – logika gier indie i mobilnych'],
  ['<b>C++</b>', 'Unreal Engine i silniki AAA – najwyższa wydajność'],
  ['<b>GDScript</b>', 'Godot – prosty, podobny do Pythona'],
  ['<b>Lua</b>', 'skrypty w wielu grach i silnikach (np. Roblox używa Luau), modyfikacje'],
  ['<b>Python</b>', 'narzędzia, automatyzacja, Ren’Py (visual novels), prototypy, Blender'],
  ['<b>JavaScript / TypeScript</b>', 'gry w przeglądarce (np. Phaser), aplikacje webowe'],
  ['<b>HLSL / GLSL</b>', 'shadery – programy dla karty graficznej (woda, ogień, światło)'],
  ['<b>Wizualne skrypty</b>', 'Blueprints (Unreal), Visual Scripting (Unity) – logika bez pisania tekstu'],
])}
<h2>Narzędzia zespołu</h2>
${CARDS([
  ['💻', 'Programowanie', '<b>Visual Studio</b>, <b>VS Code</b>, <b>Rider</b> – edytory i debugery.'],
  ['🌳', 'Kontrola wersji', '<b>Git</b> (GitHub, GitLab) – historia zmian, praca wielu osób naraz; przy dużych plikach graficznych: Git LFS, Perforce, Unity Version Control.'],
  ['🎨', 'Grafika 2D', '<b>Krita</b>, <b>GIMP</b>, Photoshop, <b>Aseprite</b>/LibreSprite, <b>Piskel</b> (pixel art w przeglądarce).'],
  ['🧊', 'Grafika 3D', '<b>Blender</b> (darmowy), Maya, 3ds Max, ZBrush (rzeźbienie), Substance Painter (tekstury).'],
  ['🎵', 'Dźwięk', '<b>Audacity</b>, Reaper, generatory efektów (sfxr), <b>FMOD</b> i <b>Wwise</b> – dźwięk reagujący na grę.'],
  ['🗂️', 'Organizacja', '<b>Trello</b>, <b>Jira</b>, Notion, <b>Miro</b> (tablice), Figma (projekt UI), Discord (komunikacja).'],
])}
<h2>Jak zespół pracuje z kodem?</h2>
${STEPS([
  ['🌿', 'Gałąź (branch)', 'Każda osoba pracuje na swojej gałęzi, żeby nie psuć pracy innych.'],
  ['💾', 'Commit', 'Zapis zmian z opisem: „Dodano skok z odbiciem od ściany”.'],
  ['🔀', 'Pull request i przegląd', 'Ktoś z zespołu przegląda zmiany, zanim trafią do głównej wersji.'],
  ['🏗️', 'Build', 'Zbudowanie grywalnej wersji, którą testuje QA.'],
])}
${TIP('Nawet w jednoosobowym projekcie używaj Gita – to „maszyna czasu”, która uratuje Cię, gdy coś zepsujesz.')}
${KEY('Język zależy od silnika (Unity – C#, Unreal – C++, Godot – GDScript). Do tego dochodzą narzędzia do grafiki, dźwięku, kontroli wersji i organizacji pracy – gra to praca <b>całego zespołu</b>.')}
${SRC(`${T3G}, rozdz. 6.1–6.3 i słowniczek (C#, Blueprints, Blender, narzędzia pixel art).`)}`,
      `${KAPI('Games are made in many languages and dozens of programs. You do not need to know them all! What matters is knowing <b>what each tool is for</b> and how a team works on one project.')}
<h2>Programming languages</h2>
${TABLE(['Language', 'Where it is used'], [
  ['<b>C#</b>', 'Unity, Godot (optional) – indie and mobile game logic'],
  ['<b>C++</b>', 'Unreal Engine and AAA engines – top performance'],
  ['<b>GDScript</b>', 'Godot – simple, Python-like'],
  ['<b>Lua</b>', 'scripting in many games and engines (Roblox uses Luau), mods'],
  ['<b>Python</b>', 'tools, automation, Ren’Py (visual novels), prototypes, Blender'],
  ['<b>JavaScript / TypeScript</b>', 'browser games (e.g. Phaser), web apps'],
  ['<b>HLSL / GLSL</b>', 'shaders – programs for the GPU (water, fire, light)'],
  ['<b>Visual scripting</b>', 'Blueprints (Unreal), Visual Scripting (Unity) – logic without typing code'],
])}
<h2>Team tools</h2>
${CARDS([
  ['💻', 'Programming', '<b>Visual Studio</b>, <b>VS Code</b>, <b>Rider</b> – editors and debuggers.'],
  ['🌳', 'Version control', '<b>Git</b> (GitHub, GitLab) – change history, many people at once; for big art files: Git LFS, Perforce, Unity Version Control.'],
  ['🎨', '2D art', '<b>Krita</b>, <b>GIMP</b>, Photoshop, <b>Aseprite</b>/LibreSprite, <b>Piskel</b> (pixel art in the browser).'],
  ['🧊', '3D art', '<b>Blender</b> (free), Maya, 3ds Max, ZBrush (sculpting), Substance Painter (textures).'],
  ['🎵', 'Sound', '<b>Audacity</b>, Reaper, effect generators (sfxr), <b>FMOD</b> and <b>Wwise</b> – sound that reacts to play.'],
  ['🗂️', 'Organisation', '<b>Trello</b>, <b>Jira</b>, Notion, <b>Miro</b> (boards), Figma (UI design), Discord (communication).'],
])}
<h2>How does a team work with code?</h2>
${STEPS([
  ['🌿', 'Branch', 'Everyone works on their own branch so as not to break others’ work.'],
  ['💾', 'Commit', 'Saving changes with a message: “Added wall jump”.'],
  ['🔀', 'Pull request and review', 'A teammate reviews changes before they reach the main version.'],
  ['🏗️', 'Build', 'Building a playable version for QA to test.'],
])}
${TIP('Use Git even in a solo project – it is a “time machine” that saves you when you break something.')}
${KEY('The language depends on the engine (Unity – C#, Unreal – C++, Godot – GDScript). Add art, sound, version control and organisation tools – a game is the work of <b>the whole team</b>.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 6.1–6.3 and glossary.')}`),
      tasks: [
        QZ(1, T('Do czego służy <b>Git</b>?', 'What is <b>Git</b> for?'), [T('do kontroli wersji i historii zmian', 'version control and change history'), T('do rysowania sprite’ów', 'drawing sprites'), T('do nagrywania dźwięku', 'recording sound'), T('do sprzedaży gier', 'selling games')], T('Git zapamiętuje każdą zmianę i pozwala pracować wielu osobom.', 'Git remembers every change and lets many people work.')),
        QZ(1, T('Który darmowy program służy do tworzenia grafiki 3D?', 'Which free program is used for 3D art?'), ['Blender', 'Audacity', 'Trello', 'Piskel'], T('Blender – modelowanie, rzeźbienie, animacja, rendering.', 'Blender – modelling, sculpting, animation, rendering.')),
        MATCH(1, T('Połącz narzędzie z zastosowaniem.', 'Match the tool with its use.'), [['Aseprite', T('pixel art i animacje 2D', 'pixel art and 2D animation')], ['Audacity', T('edycja dźwięku', 'audio editing')], ['Trello', T('tablica zadań zespołu', 'a team task board')], ['Visual Studio', T('pisanie i debugowanie kodu', 'writing and debugging code')]], T('Każdy dział ma swoje narzędzia.', 'Each department has its tools.')),
        MATCH(2, T('Połącz język z typowym zastosowaniem.', 'Match the language with a typical use.'), [['HLSL / GLSL', T('shadery dla karty graficznej', 'GPU shaders')], ['Lua', T('skrypty i modyfikacje w grach', 'scripting and mods')], ['JavaScript', T('gry w przeglądarce', 'browser games')], ['Python', T('narzędzia i automatyzacja', 'tools and automation')]], T('Języki mają swoje specjalizacje.', 'Languages have their specialities.')),
        ORD(2, T('Ułóż kroki pracy z Gitem w zespole.', 'Order the steps of team work with Git.'), [T('utwórz gałąź (branch)', 'create a branch'), T('wprowadź zmiany i zrób commit', 'make changes and commit'), T('otwórz pull request', 'open a pull request'), T('przegląd kodu przez kolegę', 'a teammate reviews the code'), T('połącz zmiany z główną gałęzią', 'merge into the main branch')], T('Gałąź → commit → PR → przegląd → scalenie.', 'Branch → commit → PR → review → merge.')),
        CAT(2, T('Do którego działu należy narzędzie?', 'Which department uses the tool?'), [T('grafika', 'art'), T('dźwięk', 'sound'), T('organizacja', 'organisation')], [['Krita', 0], ['Substance Painter', 0], ['FMOD', 1], ['Wwise', 1], ['Jira', 2], ['Miro', 2]], T('FMOD i Wwise to tzw. middleware audio.', 'FMOD and Wwise are audio middleware.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Blueprints pozwalają tworzyć logikę bez pisania kodu tekstowego.', 'Blueprints let you create logic without typing code.'), true], [T('Git przydaje się tylko w dużych zespołach.', 'Git is useful only in big teams.'), false], [T('Shadery to programy wykonywane na karcie graficznej.', 'Shaders are programs run on the GPU.'), true], [T('Każda gra musi być napisana w C++.', 'Every game must be written in C++.'), false]], T('Git przyda się każdemu, a języków jest wiele.', 'Git helps everyone and there are many languages.')),
        FILL(3, T('Uzupełnij zdania.', 'Fill in the sentences.'), T('W Unity piszemy w języku __{C#|||c sharp}__, w Unreal Engine w __{C++}__, a w Godocie najczęściej w __{GDScript}__.', 'In Unity we write in __{C#|||c sharp}__, in Unreal Engine in __{C++}__, and in Godot usually in __{GDScript}__.'), T('Trzy najpopularniejsze pary silnik–język.', 'The three most popular engine–language pairs.')),
        ERR(3, T('Opis zasad pracy zespołu ma jeden ryzykowny punkt. Kliknij go.', 'A team workflow description has one risky point. Click it.'), [T('Każdy pracuje na swojej gałęzi.', 'Everyone works on their own branch.'), T('Commit opisujemy jednym zdaniem: co zmieniono.', 'Commit messages say in one sentence what changed.'), T('Zmiany przegląda druga osoba przed scaleniem.', 'A second person reviews changes before merging.'), T('Kopie zapasowe robimy raz na koniec projektu, na pendrive.', 'We back up once at the end of the project, on a USB stick.'), T('Duże pliki graficzne trzymamy w Git LFS.', 'Big art files live in Git LFS.')], 3, T('Jedna kopia na końcu to ogromne ryzyko utraty pracy.', 'One backup at the end risks losing all work.'), { fix: T('Kod i assety w repozytorium (np. GitHub) – kopia przy każdym pushu.', 'Code and assets in a repository (e.g. GitHub) – a copy with every push.') }),
        PROJ(3, T('Skompletuj <b>zestaw narzędzi</b> dla 4-osobowego zespołu, który robi grę 2D w Godocie.', 'Assemble a <b>toolkit</b> for a 4-person team making a 2D game in Godot.'), [[T('Narzędzia dla programisty, grafika i dźwiękowca', 'Tools for the programmer, artist and sound designer'), 20, ''], [T('Jak będziecie dzielić się plikami i śledzić zadania?', 'How will you share files and track tasks?'), 15, ''], [T('Ile to kosztuje? Wybierz darmowe zamienniki tam, gdzie się da', 'What does it cost? Pick free alternatives where possible'), 10, '']], [T('Mam narzędzie do kontroli wersji.', 'I have a version control tool.'), T('Wszystkie narzędzia działają z Godotem lub są od niego niezależne.', 'All tools work with Godot or are independent of it.')]),
      ],
    }),
    LES('grafika2d3d', T('Grafika w grach – wprowadzenie do 2D i 3D', 'Game art – an intro to 2D and 3D'), {
      theory: T(`
${KAPI('Grafika to pierwsze, co gracz widzi. Ale w gamedevie liczy się nie tylko „ładnie”: grafika ma być <b>czytelna</b>, pasować do gry i działać płynnie na sprzęcie gracza.')}
<h2>Grafika 2D</h2>
${CARDS([
  ['🟥', 'Rastrowa (piksele)', 'Obraz z siatki pikseli; przy powiększeniu traci ostrość. Pixel art to styl, w którym piksele są celowo widoczne (Terraria, Celeste).'],
  ['✒️', 'Wektorowa', 'Kształty opisane matematycznie – skaluje się bez utraty jakości; dobra do UI i ikon.'],
  ['🧍', 'Sprite i sprite sheet', 'Sprite to płaski obrazek obiektu; arkusz sprite’ów zawiera kolejne klatki animacji.'],
  ['🧱', 'Tileset i tilemapa', 'Kafelki (np. 16×16 px), z których jak z klocków buduje się poziomy.'],
  ['🌄', 'Paralaksa', 'Warstwy tła przesuwają się z różną prędkością – złudzenie głębi.'],
  ['📐', 'Rzuty', 'Z boku (platformówki), z góry (top-down), izometria (pozorne 3D pod kątem).'],
])}
<h2>Grafika 3D</h2>
${STEPS([
  ['🔷', 'Modelowanie', 'Siatka (mesh) z wierzchołków, krawędzi i ścian (wielokątów, zwykle trójkątów). Low-poly – mało wielokątów, high-poly – dużo.'],
  ['🗺️', 'UV unwrapping', '„Rozcięcie” modelu na płasko, by wiedzieć, jak nałożyć teksturę.'],
  ['🖌️', 'Tekstury i materiały', 'Kolor, połysk, chropowatość, mapy normalnych (złudzenie detali bez dodatkowych wielokątów).'],
  ['🦴', 'Rigging', 'Wirtualny szkielet z kośćmi, który pozwala animować model.'],
  ['💡', 'Oświetlenie i rendering', 'Silnik oblicza światło i cienie, tworząc obraz klatka po klatce.'],
])}
${DEMO('mesh')}
<h2>Wydajność</h2>
<p>Gra musi wyświetlać płynnie zwykle <b>30 lub 60 klatek na sekundę</b> (FPS). Dlatego artyści dbają o liczbę wielokątów, rozmiar tekstur i stosują <b>LOD</b> (level of detail) – prostsze modele dla obiektów w oddali.</p>
<h2>Style graficzne</h2>
${TABLE(['Styl', 'Cechy', 'Przykład'], [
  ['realistyczny', 'fotorealizm, drogi w produkcji', 'Cyberpunk 2077'],
  ['stylizowany', 'uproszczone kształty, wyraziste kolory, ponadczasowy', 'Fortnite, Zelda: Breath of the Wild'],
  ['cel-shading', 'płaskie cienie jak w komiksie', 'Borderlands'],
  ['low-poly', 'widoczne wielokąty, czyste kolory', 'Superhot'],
  ['pixel art', 'widoczne piksele, nostalgia, lekkość', 'Stardew Valley'],
  ['ręcznie rysowany', 'animacja klatkowa, ilustracja', 'Cuphead, Hollow Knight'],
])}
${TIP('Styl stylizowany starzeje się wolniej niż fotorealizm, a dla małego zespołu jest znacznie tańszy. Wybieraj styl, który zespół <b>da radę utrzymać</b> w całej grze.')}
${KEY('2D buduje się z pikseli, wektorów, sprite’ów i kafelków, a 3D z siatek, tekstur i szkieletów. Najważniejsze: <b>czytelność, spójny styl i płynność działania</b>.')}
${SRC(`${T3G}, rozdz. 6.2–6.3 (assety wizualne, pixel art) i słowniczek (tekstura, LOD, VFX, optymalizacja).`)}`,
      `${KAPI('Art is the first thing players see. But in game dev “pretty” is not enough: art must be <b>readable</b>, fit the game and run smoothly on the player’s hardware.')}
<h2>2D art</h2>
${CARDS([
  ['🟥', 'Raster (pixels)', 'An image made of a pixel grid; blurs when enlarged. Pixel art keeps pixels deliberately visible (Terraria, Celeste).'],
  ['✒️', 'Vector', 'Mathematically described shapes – scale without losing quality; good for UI and icons.'],
  ['🧍', 'Sprite and sprite sheet', 'A sprite is a flat image of an object; a sprite sheet holds animation frames.'],
  ['🧱', 'Tileset and tilemap', 'Tiles (e.g. 16×16 px) used like bricks to build levels.'],
  ['🌄', 'Parallax', 'Background layers move at different speeds – an illusion of depth.'],
  ['📐', 'Views', 'Side view (platformers), top-down, isometric (fake 3D at an angle).'],
])}
<h2>3D art</h2>
${STEPS([
  ['🔷', 'Modelling', 'A mesh of vertices, edges and faces (polygons, usually triangles). Low-poly – few polygons, high-poly – many.'],
  ['🗺️', 'UV unwrapping', '“Cutting” the model flat to know how to apply a texture.'],
  ['🖌️', 'Textures and materials', 'Colour, gloss, roughness, normal maps (fake detail without extra polygons).'],
  ['🦴', 'Rigging', 'A virtual skeleton of bones that lets you animate the model.'],
  ['💡', 'Lighting and rendering', 'The engine computes light and shadows, drawing frame after frame.'],
])}
${DEMO('mesh')}
<h2>Performance</h2>
<p>A game must usually run at <b>30 or 60 frames per second</b> (FPS). Artists watch polygon counts and texture sizes and use <b>LOD</b> (level of detail) – simpler models for distant objects.</p>
<h2>Art styles</h2>
${TABLE(['Style', 'Features', 'Example'], [
  ['realistic', 'photorealism, expensive to make', 'Cyberpunk 2077'],
  ['stylised', 'simplified shapes, bold colours, timeless', 'Fortnite, Zelda: Breath of the Wild'],
  ['cel-shading', 'flat comic-like shadows', 'Borderlands'],
  ['low-poly', 'visible polygons, clean colours', 'Superhot'],
  ['pixel art', 'visible pixels, nostalgia, light', 'Stardew Valley'],
  ['hand-drawn', 'frame-by-frame animation, illustration', 'Cuphead, Hollow Knight'],
])}
${TIP('Stylised art ages slower than photorealism and is much cheaper for a small team. Choose a style the team <b>can sustain</b> across the whole game.')}
${KEY('2D is built from pixels, vectors, sprites and tiles; 3D from meshes, textures and skeletons. What matters most: <b>readability, a coherent style and smooth performance</b>.')}
${SRC('Turniej Trojgamiczny 2025/26 compendium, ch. 6.2–6.3 and glossary.')}`),
      tasks: [
        QZ(1, T('Czym jest <b>sprite</b>?', 'What is a <b>sprite</b>?'), [T('płaskim obrazkiem obiektu w grze 2D', 'a flat image of an object in a 2D game'), T('rodzajem napoju', 'a kind of drink'), T('modelem 3D z kośćmi', 'a 3D model with bones'), T('dźwiękiem w tle', 'background sound')], T('Sprite = grafika 2D obiektu.', 'Sprite = 2D image of an object.')),
        QZ(1, T('Z czego składa się siatka (mesh) modelu 3D?', 'What is a 3D mesh made of?'), [T('z wierzchołków, krawędzi i ścian (wielokątów)', 'vertices, edges and faces (polygons)'), T('z pikseli i kafelków', 'pixels and tiles'), T('z dźwięków', 'sounds'), T('z linii kodu', 'lines of code')], T('Wielokąty tworzą powierzchnię modelu.', 'Polygons form the model surface.')),
        CAT(1, T('2D czy 3D?', '2D or 3D?'), ['2D', '3D'], [['tileset', 0], ['sprite sheet', 0], [T('paralaksa tła', 'parallax background'), 0], ['rigging', 1], ['UV unwrapping', 1], [T('mapa normalnych', 'normal map'), 1]], T('Pojęcia typowe dla obu światów.', 'Typical terms of each world.')),
        ORD(2, T('Ułóż etapy tworzenia modelu 3D postaci.', 'Order the stages of making a 3D character.'), [T('modelowanie siatki', 'modelling the mesh'), T('UV unwrapping', 'UV unwrapping'), T('teksturowanie', 'texturing'), T('rigging (szkielet)', 'rigging (skeleton)'), T('animacja', 'animation')], T('Kształt → rozkładówka UV → kolory → kości → ruch.', 'Shape → UV layout → colours → bones → motion.')),
        MATCH(2, T('Połącz styl graficzny z grą.', 'Match the art style with a game.'), [['pixel art', 'Stardew Valley'], [T('ręcznie rysowany', 'hand-drawn'), 'Cuphead'], ['cel-shading', 'Borderlands'], ['low-poly', 'Superhot']], T('Styl jest częścią tożsamości gry.', 'Style is part of a game’s identity.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Grafikę wektorową można powiększać bez utraty jakości.', 'Vector art can be enlarged without losing quality.'), true], [T('Więcej wielokątów zawsze znaczy lepszą grę.', 'More polygons always means a better game.'), false], [T('LOD to prostsze modele dla obiektów w oddali.', 'LOD means simpler models for distant objects.'), true], [T('Izometria to rzut z boku, jak w Mario.', 'Isometric is a side view like in Mario.'), false]], T('Liczy się wydajność; izometria to widok pod kątem.', 'Performance matters; isometric is an angled view.')),
        NUM(2, T('Poziom ma 20 × 12 kafelków po 16 px. Ile pikseli szerokości ma cały poziom?', 'A level is 20 × 12 tiles of 16 px. How many pixels wide is it?'), 320, T('20 × 16 = 320 px.', '20 × 16 = 320 px.'), { unit: 'px' }),
        NUM(3, T('Gra działa w 60 FPS. Ile milisekund (w przybliżeniu) ma silnik na przygotowanie jednej klatki?', 'A game runs at 60 FPS. How many milliseconds (approximately) does the engine have per frame?'), 16.7, T('1000 ms ÷ 60 ≈ 16,7 ms.', '1000 ms ÷ 60 ≈ 16.7 ms.'), { dp: 1, unit: 'ms' }),
        MS(3, T('Jak zmniejszyć obciążenie karty graficznej bez psucia wyglądu?', 'How to reduce GPU load without ruining the look?'), [T('LOD dla dalekich obiektów', 'LOD for distant objects'), T('mapy normalnych zamiast tysięcy wielokątów', 'normal maps instead of thousands of polygons'), T('mniejsze tekstury dla małych obiektów', 'smaller textures for small objects')], [T('dodanie 8 milionów wielokątów do kamienia w tle', 'adding 8 million polygons to a background rock'), T('wyłączenie limitu klatek i dodanie efektów wszędzie', 'removing the frame cap and adding effects everywhere')], T('Optymalizacja to sprytne oszczędzanie.', 'Optimisation is smart saving.')),
        PROJ(3, T('Wybierz <b>styl graficzny</b> dla gry swojego pomysłu i uzasadnij wybór.', 'Choose an <b>art style</b> for your game idea and justify it.'), [[T('Gra (jedno zdanie) i wybrany styl', 'The game (one sentence) and the style'), 12, ''], [T('Dlaczego ten styl pasuje do klimatu i grupy docelowej?', 'Why does the style fit the mood and audience?'), 20, ''], [T('Czy zespół da radę go utrzymać? (czas, umiejętności, sprzęt)', 'Can the team sustain it? (time, skills, hardware)'), 15, '']], [T('Wspomniałem/am o czytelności.', 'I mentioned readability.'), T('Wziąłem/am pod uwagę wydajność na docelowej platformie.', 'I considered performance on the target platform.')]),
      ],
    }),
    LES('postac', T('Tworzenie postaci – od koncepcji do projektu', 'Character creation – from concept to design'), {
      theory: T(`
${KAPI('Mario, Lara Croft, Geralt, Kirby… Dobrą postać poznasz po samym cieniu! Projektowanie bohatera to połączenie <b>historii, funkcji w rozgrywce i wyglądu</b>.')}
<h2>Najpierw funkcja, potem wygląd</h2>
<p>Zgodnie z zasadą „od funkcji do formy” zaczynamy od pytań: <b>co postać robi w grze?</b> (bohater, przeciwnik, sprzedawca, przewodnik), jakie ma <b>umiejętności</b> (skacze, leczy, skrada się), jaki ma <b>cel, motywację i słabość</b>. Gracz musi z daleka rozpoznać, czy postać jest przyjazna, czy groźna.</p>
<h2>Archetypy</h2>
${CARDS([
  ['🦸', 'Bohater', 'Wyrusza w podróż i się zmienia.'],
  ['🧙', 'Mentor', 'Uczy, daje rady i przedmioty.'],
  ['😈', 'Cień / antagonista', 'Stoi na drodze, odbija lęki bohatera.'],
  ['🃏', 'Trickster', 'Wprowadza chaos i humor.'],
  ['🛡️', 'Strażnik progu', 'Sprawdza, czy bohater jest gotowy (np. boss).'],
  ['🤝', 'Sojusznik', 'Pomaga, ale ma własne cele.'],
])}
<h2>Wygląd: sylwetka, kształty, kolory</h2>
<ul>
<li><b>Sylwetka</b> – postać musi być rozpoznawalna po samym konturze (test: zamaluj ją na czarno).</li>
<li><b>Język kształtów</b> – koła kojarzą się z przyjaznością, kwadraty z siłą i stabilnością, trójkąty z niebezpieczeństwem.</li>
<li><b>Kolor</b> – ograniczona paleta, kolor przewodni (czerwień Mario), kontrast z tłem.</li>
<li><b>Przesada</b> – duża głowa, wielkie dłonie, charakterystyczny detal (wąsy Mario powstały, bo przy małej liczbie pikseli usta były nieczytelne).</li>
</ul>
${DEMO('shapes')}
<h2>Proces projektowania postaci</h2>
${STEPS([
  ['📝', 'Opis (brief)', 'Rola, historia, cechy, emocje, umiejętności.'],
  ['🔍', 'Referencje', 'Moodboard: zdjęcia, stroje, zwierzęta, epoka.'],
  ['✏️', 'Miniatury (thumbnails)', 'Dziesiątki szybkich sylwetek – wybieramy najczytelniejsze.'],
  ['🎨', 'Koncept i kolor', 'Dopracowane szkice, warianty kolorystyczne.'],
  ['🔄', 'Karta postaci (turnaround)', 'Widok z przodu, z boku i z tyłu oraz arkusz min (emocje) – dla modelarzy i animatorów.'],
  ['🧊', 'Realizacja', 'Sprite lub model 3D, rig i animacje.'],
])}
${TIP('Postać żyje w świecie. Kurs „Światotworzenie” radzi: pilnuj <b>logiki świata</b> – strój, narzędzia i zachowanie bohatera muszą wynikać z miejsca, w którym żyje.')}
${KEY('Dobra postać jest <b>czytelna</b> (sylwetka, kształty, kolor), <b>funkcjonalna</b> (pasuje do mechaniki) i <b>wiarygodna</b> (ma cel i motywację w spójnym świecie).')}
${SRC(`${GB1}, rozdz. 17 (storytelling) i 20 (od funkcji do formy); ${URG} – kurs „Światotworzenie” (logika świata); ${T3G}, rozdz. 7.2 (character artist).`)}`,
      `${KAPI('Mario, Lara Croft, Geralt, Kirby… You can recognise a good character by the shadow alone! Character design combines <b>story, gameplay function and looks</b>.')}
<h2>Function first, then looks</h2>
<p>Following “from function to form” we start with: <b>what does the character do in the game?</b> (hero, enemy, shopkeeper, guide), what <b>abilities</b> does it have (jump, heal, sneak), what <b>goal, motivation and flaw</b>. Players must tell from afar whether a character is friendly or dangerous.</p>
<h2>Archetypes</h2>
${CARDS([
  ['🦸', 'Hero', 'Sets off on a journey and changes.'],
  ['🧙', 'Mentor', 'Teaches, gives advice and items.'],
  ['😈', 'Shadow / antagonist', 'Stands in the way, mirrors the hero’s fears.'],
  ['🃏', 'Trickster', 'Brings chaos and humour.'],
  ['🛡️', 'Threshold guardian', 'Tests whether the hero is ready (e.g. a boss).'],
  ['🤝', 'Ally', 'Helps, but has their own goals.'],
])}
<h2>Looks: silhouette, shapes, colours</h2>
<ul>
<li><b>Silhouette</b> – recognisable by outline alone (test: paint it black).</li>
<li><b>Shape language</b> – circles feel friendly, squares strong and stable, triangles dangerous.</li>
<li><b>Colour</b> – a limited palette, a signature colour (Mario’s red), contrast with the background.</li>
<li><b>Exaggeration</b> – a big head, large hands, a signature detail (Mario’s moustache exists because a mouth was unreadable in so few pixels).</li>
</ul>
${DEMO('shapes')}
<h2>The character design process</h2>
${STEPS([
  ['📝', 'Brief', 'Role, story, traits, emotions, abilities.'],
  ['🔍', 'References', 'A moodboard: photos, costumes, animals, era.'],
  ['✏️', 'Thumbnails', 'Dozens of quick silhouettes – pick the most readable.'],
  ['🎨', 'Concept and colour', 'Refined sketches, colour variants.'],
  ['🔄', 'Character sheet (turnaround)', 'Front, side and back views plus an expression sheet – for modellers and animators.'],
  ['🧊', 'Production', 'A sprite or a 3D model, rig and animations.'],
])}
${TIP('A character lives in a world. The “Worldbuilding” course advises: keep <b>world logic</b> – the hero’s clothes, tools and behaviour must follow from where they live.')}
${KEY('A good character is <b>readable</b> (silhouette, shapes, colour), <b>functional</b> (fits the mechanics) and <b>believable</b> (has a goal and motivation in a coherent world).')}
${SRC('Gamebook. Theoria – Textbook 1, ch. 17 and 20; Uczymy Robic Gry! – “Worldbuilding” course; Turniej Trojgamiczny 2025/26 compendium, ch. 7.2.')}`),
      tasks: [
        QZ(1, T('Jak sprawdzić, czy postać ma czytelną <b>sylwetkę</b>?', 'How do you check if a character has a readable <b>silhouette</b>?'), [T('zamalować ją na czarno i zobaczyć, czy nadal ją rozpoznajemy', 'fill it black and see if it is still recognisable'), T('dodać więcej kolorów', 'add more colours'), T('powiększyć teksturę', 'enlarge the texture'), T('nadać jej imię', 'give it a name')], T('Test sylwetki to klasyka projektowania postaci.', 'The silhouette test is a character design classic.')),
        QZ(1, T('Z czym kojarzą się postacie oparte na <b>trójkątach</b>?', 'What do <b>triangle</b>-based characters suggest?'), [T('z niebezpieczeństwem i dynamiką', 'danger and dynamism'), T('z przyjaznością i miękkością', 'friendliness and softness'), T('ze stabilnością i siłą', 'stability and strength'), T('z nudą', 'boredom')], T('Ostre kąty = zagrożenie.', 'Sharp angles = threat.')),
        MATCH(1, T('Połącz archetyp z rolą w opowieści.', 'Match the archetype with its role.'), [[T('mentor', 'mentor'), T('uczy bohatera i daje mu rady', 'teaches and advises the hero')], [T('cień', 'shadow'), T('jest głównym przeciwnikiem', 'is the main opponent')], ['trickster', T('wprowadza chaos i humor', 'brings chaos and humour')], [T('strażnik progu', 'threshold guardian'), T('sprawdza, czy bohater jest gotowy', 'tests if the hero is ready')]], T('Archetypy pomagają szybko budować relacje postaci.', 'Archetypes quickly build character relations.')),
        CAT(2, T('Jak gracz odczyta postać o takim kształcie?', 'How will players read a character built on this shape?'), [T('koło', 'circle'), T('kwadrat', 'square'), T('trójkąt', 'triangle')], [[T('przyjazna maskotka', 'a friendly mascot'), 0], [T('zabawny pomocnik', 'a funny sidekick'), 0], [T('obrońca drużyny', 'the team’s defender'), 1], [T('stabilny, uparty siłacz', 'a stable, stubborn strongman'), 1], [T('podstępny złoczyńca', 'a cunning villain'), 2], [T('szybki drapieżnik', 'a fast predator'), 2]], T('Język kształtów wpływa na pierwsze wrażenie.', 'Shape language shapes first impressions.')),
        ORD(2, T('Ułóż etapy projektowania postaci.', 'Order the character design stages.'), [T('opis (brief)', 'brief'), T('referencje i moodboard', 'references and moodboard'), T('miniatury sylwetek', 'silhouette thumbnails'), T('koncept i kolor', 'concept and colour'), T('karta postaci (turnaround)', 'character sheet (turnaround)')], T('Od opisu do arkusza dla modelarzy.', 'From the brief to the sheet for modellers.')),
        TF(2, T('Prawda czy fałsz?', 'True or false?'), [[T('Wąsy Mario pomogły pokazać twarz przy małej liczbie pikseli.', 'Mario’s moustache helped show the face with few pixels.'), true], [T('Wygląd postaci projektuje się przed określeniem jej roli w grze.', 'Looks are designed before the role in the game.'), false], [T('Karta postaci pokazuje ją z kilku stron.', 'A character sheet shows it from several sides.'), true], [T('Im więcej kolorów, tym czytelniejsza postać.', 'More colours always mean a more readable character.'), false]], T('Najpierw funkcja; ograniczona paleta zwykle jest czytelniejsza.', 'Function first; a limited palette is usually clearer.')),
        MS(2, T('Co powinien zawierać <b>brief</b> postaci?', 'What should a character <b>brief</b> contain?'), [T('rola w grze', 'role in the game'), T('cel i motywacja', 'goal and motivation'), T('umiejętności', 'abilities'), T('słabość lub wada', 'a weakness or flaw')], [T('liczba wielokątów modelu', 'the model’s polygon count')], T('Liczba wielokątów to szczegół techniczny na później.', 'Polygon count is a later technical detail.')),
        ERR(3, T('Karta postaci ma jeden element niezgodny z resztą. Kliknij go.', 'A character sheet has one inconsistent element. Click it.'), [T('Imię: Pina, młoda pszczelarka z górskiej wioski', 'Name: Pina, a young beekeeper from a mountain village'), T('Rola: bohaterka – przyjazna, ciekawska, odważna', 'Role: heroine – friendly, curious, brave'), T('Kształty: okrągła twarz, miękkie linie, ciepłe kolory', 'Shapes: round face, soft lines, warm colours'), T('Sylwetka: ostre kolce na całym ciele i czerwone świecące oczy', 'Silhouette: sharp spikes all over and glowing red eyes'), T('Atrybut: kapelusz z siatką i dymiarka', 'Item: a veiled hat and a bee smoker')], 3, T('Kolce i świecące oczy mówią „złoczyńca”, a postać ma być przyjazna.', 'Spikes and glowing eyes say “villain”, but she is friendly.'), { fix: T('„Sylwetka: szeroki kapelusz z siatką i duża torba na plastry miodu”.', '“Silhouette: a wide veiled hat and a big honeycomb bag”.') }),
        QZ(3, T('Projektujesz bossa, który ma budzić respekt, ale nie wyglądać „złowrogo” – to strażnik lasu. Jaki język kształtów wybierzesz?', 'You design a boss who should inspire respect but not look evil – a forest guardian. Which shape language?'), [T('głównie kwadraty – siła i stabilność', 'mainly squares – strength and stability'), T('same trójkąty i kolce', 'only triangles and spikes'), T('same małe kółka', 'only small circles'), T('losowe kształty', 'random shapes')], T('Kwadraty dają masę i powagę bez agresji.', 'Squares give mass and gravity without aggression.')),
        PROJ(3, T('Zaprojektuj <b>postać</b> do swojej gry – na razie słowami.', 'Design a <b>character</b> for your game – in words for now.'), [[T('Brief: rola, cel, motywacja, słabość', 'Brief: role, goal, motivation, flaw'), 25, ''], [T('Wygląd: sylwetka, główny kształt, 2–3 kolory, charakterystyczny detal', 'Looks: silhouette, main shape, 2–3 colours, a signature detail'), 25, ''], [T('Jak wygląd pasuje do umiejętności i świata?', 'How do the looks fit the abilities and world?'), 15, '']], [T('Postać jest rozpoznawalna po sylwetce.', 'The character is recognisable by silhouette.'), T('Kształty pasują do roli (przyjaciel/wróg).', 'Shapes fit the role (friend/foe).'), T('Wygląd wynika z logiki świata.', 'The looks follow world logic.')]),
      ],
    }),
  ],
});

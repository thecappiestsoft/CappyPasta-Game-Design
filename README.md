# CappyPasta - Game Design

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyPasta – Game Design na CappySoft.pl](https://cappysoft.pl/2026/12/12/cappypasta-game-design/)

Kurs projektowania gier z kapibarą Kapi, w dwóch poziomach do wyboru w jednej aplikacji. Prowadzi od pytania „czym jest gra?” do własnego game jamu, prezentacji projektu i portfolio. Działa w przeglądarce, bez instalacji i bez internetu, po polsku i po angielsku.

Kurs jest zrobiony tak, żeby uczeń **robił, a nie tylko czytał**. W kursie są:
- 22 interaktywne dema „CappyLab” wbudowane w teorię: kości, krzywe XP, ekonomia, AI przeciwnika, whitebox, fizyka skoku, generator dźwięków, pixel art i inne,
- zadania projektowe, w których uczeń buduje własną grę krok po kroku,
- Warsztat, czyli notatnik projektu gry,
- trzy przygody: **Archeolog 🏺**, **Astronauta 🚀**, **Cukiernik 🧁**,
- odznaki, XP, seria dni i cel dzienny.

## Poziom 1 – 12 działów, 37 tematów, 370 zadań

1. Witaj w gamedevie: definicja gry, kariera, game jamy
2. Prawo, słowa i pomysł: prawo autorskie i licencje, słownik gamedevu, koncept gry
3. Produkcja, gamifikacja i gatunki: etapy wydania gry, gamifikacja, gatunki
4. Mieszanki, skala i silniki: hybrydy gatunków, indie i AAA, wybór silnika
5. Narzędzia, grafika i postacie: języki i narzędzia, grafika 2D i 3D, projektowanie postaci
6. Ruch, poziomy i GDD: animacja, level design, game design document
7. Mechaniki, znaki i dźwięki: mechaniki, przekaz niewerbalny, dźwięk
8. Interfejs, plan i testy: UX/UI, zarządzanie projektem, testowanie
9. Społeczność, platformy i VR: community management, adaptacja na platformy, VR i AR
10. Portfolio, lekcje i pułapki: portfolio, ścieżki edukacji, trudności w produkcji
11. *(dodatkowy)* Fizyka, pieniądze i prototypy: fizyka w grach, monetyzacja, prototypowanie
12. *(dodatkowy)* Wydanie, marketing i zespół: platformy wydawnicze, trendy i krytyka, marketing, praca zespołowa

## Poziom 2 – 9 działów, 25 tematów, 270 zadań

1. Rozbiór gry, pętle i balans: analiza znanej gry, core loop, balans mechanik
2. Plansze, bloki i przeciwnicy: level design w praktyce, whiteboxing w silniku, AI przeciwników
3. Nagrody, interfejs i feedback: system nagród i motywacji, UI/UX, czytelność informacji
4. Systemy: ekonomia w grach, progresja i skalowanie trudności, paper prototyping
5. Testy, dane i gra z innymi: playtesty, interpretacja wyników, gry wieloosobowe
6. Platformy, nauka gry i dokumentacja: projektowanie pod platformy, tutoriale i onboarding, część funkcjonalna GDD
7. Questy i lekcje z cudzych błędów: osiągnięcia, misje i questy, analiza błędów projektowych w znanych grach
8. Game jam: planowanie, realizacja, testowanie i poprawki
9. Wielki finał: prezentacja i ewaluacja projektu, analiza procesu projektowego i portfolio

Każdy temat ma teorię z ramkami (Kapi mówi, wskazówki, ostrzeżenia, podsumowanie) i źródłem. Ma też co najmniej 10 zadań na trzech poziomach trudności, w tym zadanie projektowe.

## Jak to działa

- **Typy zadań:**
  - quiz jednokrotnego wyboru,
  - wielokrotny wybór,
  - prawda/fałsz,
  - porządkowanie,
  - łączenie w pary,
  - kategorie,
  - zadania liczbowe (balans, prawdopodobieństwo, ekonomia, metryki),
  - uzupełnianie luk,
  - wskazywanie błędu w dokumencie projektowym,
  - **zadania projektowe**: pola z minimalną liczbą słów i lista kontrolna. Odpowiedzi widzi nauczyciel.
- **Sprawdzanie:** odpowiedzi są zapisane w kursie jako skróty (hash), więc nie da się ich podejrzeć w kodzie strony.
- **CappyLab:** dema w `js/gdlab.js`, rysowane na `canvas`, bez zewnętrznych bibliotek.
- **Warsztat:** notatnik projektu gry (pitch, gatunek, grupa docelowa, pętla rozgrywki…) i laboratorium z wszystkimi demami.
- **Panel nauczyciela:**
  - efekty kształcenia,
  - postęp ucznia,
  - podgląd odpowiedzi z zadań projektowych,
  - odblokowywanie działów,
  - plik postępu ucznia z weryfikacją rozwiązań.

## Uruchomienie

Aplikacja jest statyczna. Wystarczy dowolny serwer HTTP w katalogu repozytorium (albo samo otwarcie `index.html`):

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Jest też wersja w jednym pliku: `node tools/bundle.js` tworzy `dist/cappypasta-game-design.html`.

## Budowanie i testy

Treść kursów leży w `content/p1/*.js` i `content/p2/*.js`. Jest napisana po polsku, z angielskim tłumaczeniem w `T('pl', 'en')`. Pomocniki treści są w `content/_common.js`.

```bash
node tools/build.js                        # buduje js/data/course.js (oba poziomy, PL i EN)
python3 tools/uitest.py --lang=pl          # rozwiązuje KAŻDE zadanie przez interfejs w Chrome
python3 tools/uitest.py --lang=en --course=p2
node tools/bundle.js                       # wersja w jednym pliku
```

Build zgłasza błąd, gdy:
- teoria jest za krótka,
- lekcja ma mniej niż 10 zadań albo dział mniej niż 30,
- brakuje któregoś poziomu trudności,
- opcje się powtarzają,
- liczba opcji jest zła,
- w treści jest nieznane demo,
- brakuje tłumaczenia,
- w tekście angielskim są polskie znaki.

CI (GitHub Actions) uruchamia build, test interfejsu w obu językach i bundle.

## Struktura

- `js/app.js`, `js/ui2.js`, `js/scenes.js`: silnik aplikacji CappyPasta
- `js/gdui.js`: widoki lekcji i zadań, Warsztat, panel nauczyciela
- `js/gdlab.js`: interaktywne dema CappyLab
- `js/config.js`: kursy, przygody, efekty kształcenia
- `js/i18n-app.js`: teksty interfejsu i bibliografia (`GD_BIB`), widoczna w aplikacji na stronie startowej („Źródła i bibliografia”)
- `css/gd.css`: styl „Kapi Engine”
- `content/`: treść kursów, `tools/`: build, testy i bundle

## Bibliografia

Treść kursu opracowano na podstawie poniższych materiałów:

**Materiały podstawowe**
1. P. Milewski, M. Tymińska, *Gamebook. Theoria – Podręcznik 1*. Stowarzyszenie Twórców Gier FunReal, projekt POPOJUTRZE 2.0 – Kształcenie (popojutrze2.pl). Licencja CC BY-SA 4.0.
2. P. Milewski, M. Tymińska, *Gamebook. Theoria – Zeszyt ćwiczeń 1*, j.w., CC BY-SA 4.0.
3. P. Milewski, M. Tymińska, *Gamebook. Praxis – Podręcznik 2*, j.w., CC BY-SA 4.0.
4. P. Milewski, M. Tymińska, *Gamebook. Praxis – Zeszyt ćwiczeń 2*, j.w., CC BY-SA 4.0.
5. *Turniej Trójgamiczny 2025/2026 – Kompendium wiedzy dla nauczycieli* (materiały konkursowe).
6. *Uczymy Robić Gry!*, kursy dla nauczycieli:
   - „Światotworzenie”,
   - „Metody wsparcia pracy liderów i zarządzania zespołem”, wraz z kartami pracy.

**Literatura przywoływana w materiałach i kursie**
7. J. Huizinga, *Homo ludens* (1938); R. Caillois, *Gry i ludzie* (1958).
8. R. Hunicke, M. LeBlanc, R. Zubek, *MDA: A Formal Approach to Game Design and Game Research* (2004).
9. R. Bartle, *Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs* (1996).
10. M. Csíkszentmihályi, *Przepływ. Psychologia optymalnego doświadczenia* (1990).
11. K. Salen, E. Zimmerman, *Rules of Play: Game Design Fundamentals* (2003).
12. J. Schell, *The Art of Game Design: A Book of Lenses* (wyd. 3, 2019).
13. T. Fullerton, *Game Design Workshop* (wyd. 4, 2018).
14. R. Koster, *A Theory of Fun for Game Design* (2005).
15. E. Adams, J. Dormans, *Game Mechanics: Advanced Game Design* (2012).
16. F. Thomas, O. Johnston, *The Illusion of Life: Disney Animation* (1981).

**Źródła uzupełniające**
17. Dane o rynku gier i platformach:
    - za Kompendium Turnieju Trójgamicznego (rozdz. 9–10, w tym przywoływany tam raport *The Game Industry of Poland*),
    - publiczne informacje platform: Steam, PlayStation, Xbox, Nintendo, App Store, Google Play, itch.io.
18. *Game Accessibility Guidelines* (gameaccessibilityguidelines.com).
19. Dokumentacja silników Unity, Unreal Engine i Godot (narzędzia whiteboxingu i systemy sterowania).
20. Ustawa z dnia 4 lutego 1994 r. o prawie autorskim i prawach pokrewnych; licencje Creative Commons (creativecommons.org); system PEGI (pegi.info).
21. Studia przypadków błędów projektowych (E.T., Diablo III, No Man’s Sky, Cyberpunk 2077, Star Wars Battlefront II, Mass Effect 3): publiczne komunikaty wydawców i relacje prasy branżowej.

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyPasta-Game-Design/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.

## Licencja

- **Kod aplikacji:** MIT, zobacz plik [LICENSE](LICENSE).
- **Treść kursu** (teksty teorii i zadania w `content/`): **CC BY-SA 4.0**, zobacz plik [LICENSE-CONTENT](LICENSE-CONTENT). Jest to utwór zależny od podręczników *Gamebook* (P. Milewski, M. Tymińska, FunReal, CC BY-SA 4.0), więc może być dalej rozpowszechniany na tej samej licencji, z podaniem autorów.

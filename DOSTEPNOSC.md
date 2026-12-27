# Dostępność – CappyPasta-Game-Design

Cel: WCAG 2.2, poziom AA. Wzorzec: cappy-a11y v1.
Ostatni przegląd: 2026-12-27 (axe-core w Chrome, klawiatura sprawdzona skryptem, szerokość 320 px czyli powiększenie 400%, zwiększone odstępy tekstu, ograniczony ruch, czytanie kodu).
Czytnik ekranu (NVDA) i test ręczny: jeszcze nie wykonane.

Błędy WCAG w axe przed i po poprawkach: 2484 → 0. Liczone łącznie na wszystkich sprawdzonych ekranach, po polsku i angielsku, przy 1280 i 320 px. Test automatyczny wykrywa tylko część problemów.

## Spełnione

- [x] Język strony zmienia się razem z przełącznikiem PL/EN (3.1.1)
- [x] Link „Przejdź do treści”, `<main>`, nagłówek główny i tytuł strony z nazwą ekranu (1.3.1, 2.4.1, 2.4.2)
- [x] Po przerysowaniu ekranu fokus klawiatury zostaje na miejscu, a po zmianie ekranu przechodzi na treść (2.4.3)
- [x] Kontrast tekstu co najmniej 4,5 : 1 na sprawdzonych ekranach (1.4.3)
- [x] Szerokość 320 px (powiększenie 400%) i zwiększone odstępy tekstu bez przewijania strony w bok (1.4.10, 1.4.12)
- [x] Drzewo tematów, zadania, okna i ustawienia działają z klawiatury (2.1.1)
- [x] Brak skrótów jednoklawiszowych (2.1.4)
- [x] Kontrast policzony dla każdego motywu, trybu jasnego i ciemnego i każdego wyglądu IDE (1.4.3)
- [x] Okna mają nazwę, zatrzymują w sobie fokus i oddają go po zamknięciu (2.4.3, 4.1.2)
- [x] Dobra i zła odpowiedź mają znak ✔ albo ✘, nie tylko kolor (1.4.1)
- [x] Słowa Kapi, wynik odpowiedzi i sprawdzania są ogłaszane (4.1.3)
- [x] „Mniej ruchu” w Ustawieniach zatrzymuje animacje (2.2.2)

## Do zrobienia

- [ ] Test z NVDA i ręczny test klawiaturą.
- [ ] Opisy scenek i rysunków w lekcjach (1.1.1): trzeba je sprawdzić ręcznie, lekcja po lekcji.

## Znane ograniczenia

- Kroje pisma są pobierane z Google Fonts, tak jak wcześniej. Bez sieci działają kroje systemowe.
- Kapi, animowane scenki i rysunki w lekcjach są dodatkiem do tekstu. Czytnik nie opisuje ich krok po kroku.

## Zgłaszanie problemów

Problemy z dostępnością: zakładka Issues w tym repozytorium albo kontakt przez cappysoft.pl.

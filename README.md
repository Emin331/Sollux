# Sollux New — landing page (zadanie rekrutacyjne IdoMods, Frontend)

Landing page zakodowany na podstawie projektu w Figmie. Czysty **HTML + CSS + JavaScript**: bez frameworków, bez bundlera i bez zależności w runtime.

## Uruchomienie

**Najprościej:** otwórz plik `index.html` w przeglądarce (dwuklik). Strona działa bezpośrednio z dysku (`file://`), bez serwera.

Opcjonalnie możesz ją uruchomić przez lokalny serwer:

```bash
npx http-server -p 5173      # albo: python -m http.server 5173
```

Następnie otwórz <http://localhost:5173>.

Font *Red Hat Display* ładuje się z Google Fonts. Bez internetu strona użyje fontu systemowego.

## Struktura

```
index.html                  gotowa strona (generowana z src/index.template.html)
src/index.template.html     źródło HTML
assets/css/style.css        style (wartości 1:1 z Figmy)
assets/js/main.js           menu, slider, lampy
assets/js/shader.js         sekcja shader (WebGL)
assets/img|icons|visuals    grafiki wyeksportowane z pliku .fig
tools/                      narzędzia deweloperskie: dekoder .fig, build, testy (strona ich nie potrzebuje)
design/spec.json            wartości z Figmy (pozycje, rozmiary, kolory, typografia) dla 492 warstw
design/reference/           render ramki z Figmy 1920×4048 (wzorzec do testu overlay)
design/uploads/             osobno przesłane pliki (lampy, slajd 2, komentarze, pełny widok)
test/                       wyniki testu: report.md, zrzuty ekranu, overlay
conversation-log/           pełny zapis rozmowy (JSON)
```

## Wytyczne z komentarzy w Figmie

| Komentarz | Realizacja |
|---|---|
| **01 Zasady ogólne** | Hover 200–250 ms, większe ruchy 500–800 ms. Jeden easing: `cubic-bezier(0.4, 0, 0.2, 1)`, a dla powiększeń ease-out. Animowane są tylko `transform` i `opacity`. Wyjątki to zmiany koloru, które komentarze opisują wprost (tekst w menu, tło przycisku na kafelku). |
| **02 Menu** | Na hover tło nagłówka przechodzi z przezroczystego na `#FFFFFF` (biała warstwa animowana przez `opacity`). Tekst, ikony i logo przechodzą z białego na czarny. Wszystko trwa 250 ms ease-in-out, tak samo przy powrocie. |
| **03 Lampy w hero** | Lampy to osobne warstwy (wycięte z pliku .fig, tło bez lamp uzupełnione automatycznie). Ruch kursora daje parallax z różną głębią dla każdej lampy, a lampy delikatnie „unoszą się”. **Kliknięcie lampy ją włącza:** pojawia się blask klosza i stożek światła, a scena przyciemnia się tym bardziej, im więcej lamp świeci. Lampy to przyciski (`aria-pressed`), więc działają też z klawiatury. Autoplay czeka, gdy kursor jest nad lampą. |
| **04 Slider** | Autoplay co 3 s, crossfade 600 ms ease-in-out, scale obrazu 1.05 → 1.0 (800 ms ease-out). Żółty pasek postępu wypełnia się liniowo przez 3 s i resetuje po zmianie slajdu. Dostępne są też strzałki, kliknięcie w pasek i swipe na telefonie. |
| **05 Kafelki** | Obraz: scale 1 → 1.1, 500 ms ease-out, `overflow: hidden`. Przycisk: tło czarne → `#4A4A4A`, 200 ms ease-in-out. |
| **06 Sekcja shader** | Fragment shader WebGL w czasie rzeczywistym, bez GIF-a i wideo. Czas jest mapowany na okrąg w przestrzeni szumu, więc pętla 24 s nie ma początku ani końca i nie ma zacięcia. Ruch jest falujący (noise + domain warp), a tekst i przycisk są statyczne nad animacją. Gdy brak WebGL, pojawia się fallback w CSS. Animacja zatrzymuje się, gdy sekcja jest poza ekranem. |

Dodatkowo:
- responsywność: 1920 / 1440 / 1240 / 900 / 640 / 375 px, menu mobilne;
- obsługa `prefers-reduced-motion`;
- semantyczny HTML, etykiety ARIA, focus z klawiatury;
- obrazy w WebP (cały folder `assets/` ma ok. 1 MB).

## Jak powstały zasoby i wymiary

Plik `.fig` to archiwum ZIP z binarnym `canvas.fig` (format *kiwi*, kompresja zstd/deflate). Napisany dekoder (`tools/fig/`) odczytuje z niego dokładne wartości (pozycje, auto-layout, padding, gap, kolory, typografię) i eksportuje:
- ikony i logo jako SVG (z geometrii wektorów),
- grafiki kafelków (mockupy z maskami i gradientami) jako SVG,
- zdjęcia jako zoptymalizowane WebP,
- render całej ramki 1920×4048 (razem z kształtami liter z Figmy), który służy jako wzorzec do testu.

Narzędzia są opcjonalne. Strona działa bez nich:

```bash
cd tools && npm install
npm run fig:decode && npm run fig:spec && npm run fig:assets && npm run fig:reference
npm run build      # src/index.template.html -> index.html (inline ikon i grafik)
npm test           # test overlay + liczbowy -> test/report.md
```

`.fig` trzeba wcześniej rozpakować do `design/fig/` (plik `canvas.fig` i folder `images/`).

## Test (wynik w `test/report.md`)

`npm test` uruchamia Chrome (puppeteer-core) i wykonuje cztery rodzaje sprawdzeń:

1. **Zrzuty** w szerokościach 1920, 768 i 375 px, z kontrolą błędów w konsoli i poziomego przewijania.
2. **Overlay** przy 1920 px: strona nałożona na render z Figmy. Wynik to obrazy *blend 50%* i *difference* w `test/overlay/` oraz procent zgodnych pikseli dla każdej sekcji.
3. **Wartości liczbowe:** 1220 sprawdzeń, w których każda zmapowana warstwa Figmy jest porównywana z wartościami obliczonymi w przeglądarce. Sprawdzane są: x, y, szerokość, wysokość, font-size, font-weight, line-height, letter-spacing, kolor, tło, border-radius, padding i gap. Tolerancja wynosi ±1 px.
4. **Interakcje:** autoplay, pasek postępu, crossfade, lampy, parallax, hover menu, hover kafelków i WebGL.

Ostatni wynik:

| | Wynik |
|---|---|
| Wartości liczbowe | **1220 / 1220 ✅** |
| Interakcje | **11 / 11 ✅** |
| Przesłane pliki (lampy, slajd 2) | **100% / 100% / 100% / 99,98%**, rozmiary identyczne |
| Overlay: hero | 99,2% pikseli identycznych |
| Overlay: value props + kafelki | 98,9% |
| Overlay: footer | 97,1% |
| Overlay: shader | ~36%, bo to animacja (projekt zawiera statyczną klatkę); tekst i przycisk sprawdzone osobno, ±1 px |
| Błędy w konsoli | 0 |

Pozostałe różnice pikselowe to wygładzanie krawędzi tekstu (Chrome i Figma renderują fonty inaczej) oraz kompresja WebP.

### Świadome odstępstwa

- **Środek sekcji shader:** w projekcie ta sekcja jest zrzutem ekranu innej strony z paskiem przewijania, więc jej treść jest przesunięta o ok. 8 px w lewo. Na stronie treść jest dokładnie wyśrodkowana.
- **Zaokrąglanie tekstu:** Figma układa pola tekstowe na pełnych pikselach (np. 13 px × 1.1 = 14,3 → pole 14 px). Strona robi to samo: wysokości przez CSS, szerokości przez mały skrypt `snapText` w `main.js`. Bez tego rzędy linków przesuwały się o 1–3 px.
- **Mobile/tablet:** projekt istnieje tylko w wersji 1920 px, więc widoki mobilne zostały zaprojektowane w tym samym stylu.

## Log pracy

Pełny zapis rozmowy jest w `conversation-log/conversation.json`, razem z listą użytych narzędzi, skilli i serwerów MCP. Klucze, hasła i dane osobowe niezwiązane z zadaniem zostały usunięte. Eksport: `node tools/export-chat.js <ścieżka-do-pliku.jsonl>`.

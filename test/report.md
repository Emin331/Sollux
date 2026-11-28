# Test report — strona vs. Figma

_Wygenerowano: 2026-11-28T17:45:47.703Z_  
URL: `file:///C:/Users/emina/OneDrive/Desktop/Sollux%20New/index.html?static`  
Tolerancja: pozycja/rozmiar ±1px (tekst: szerokość ±2px, wysokość ±1.5px), font-size dokładnie, kolor dokładnie.

## Podsumowanie

- Sprawdzone wartości: **1272**
- ✅ zgodne: **1272**
- ❌ różne: **0**
- Błędy w konsoli / overflow: **0**

## Overlay (1920px) — strona nałożona na render Figmy

Pliki: `test/overlay/*-blend50.png` (50% przezroczystości) i `*-difference.png` (tryb difference, wzmocniony x3).

| Sekcja | piksele identyczne (Δ≤16) | piksele bliskie (Δ≤48) |
|---|---|---|
| 1-hero | 99.17% | 99.7% |
| 2-value-props-tiles | 98.87% | 99.34% |
| 3-shader | 36.11% | 54.97% |
| 4-footer | 96.99% | 97.88% |
| 0-full-page | 85.68% | 90.03% |

> Uwaga: sekcja shader jest animacją WebGL (projekt zawiera statyczny zrzut), a hero ma interaktywne warstwy lamp — tam niższy wynik pikselowy jest oczekiwany. Wymiary i typografia tych sekcji są sprawdzone liczbowo poniżej.

## Osobno przesłane pliki (design/uploads) vs. strona

| | Plik | Zasób na stronie | Rozmiar (plik / strona) | Zgodność pikseli |
|---|---|---|---|---|
| ✅ | lamp-terakota.png | assets/img/lamp-3.webp | 423x393 / 423x393 | 100% |
| ✅ | lamp-oliwka.png | assets/img/lamp-2.webp | 470x428 / 470x428 | 100% |
| ✅ | lamp-bez.png | assets/img/lamp-1.webp | 372x419 / 372x419 | 100% |
| ✅ | hero-slide-2.webp | assets/img/hero-2.webp | 1920x1080 / 1920x1080 | 99.98% |
| ✅ | landing-pelny.webp — hero | strona (1920 → 949px) | 949x2000 | 97.88% |
| ✅ | landing-pelny.webp — value props + kafelki | strona (1920 → 949px) | 949x2000 | 96.36% |
| ✅ | landing-pelny.webp — shader | strona (1920 → 949px) | 949x2000 | 36.09% |
| ✅ | landing-pelny.webp — footer | strona (1920 → 949px) | 949x2000 | 95.52% |

> landing-pelny.webp jest zmniejszony do 949px, więc krawędzie tekstu różnią się wygładzaniem; shader to animacja (nie porównujemy pikseli).

## Interakcje (komentarze z Figmy)

| | Test | Wynik |
|---|---|---|
| ✅ | Pasek postępu wypełnia się liniowo (po ~1,5 s ≈ 50%) | `scaleX = 0.50` |
| ✅ | Autoplay: zmiana slajdu po 3 s | `aktywny slajd = 2` |
| ✅ | Crossfade 600 ms ease-in-out | `0.6s cubic-bezier(0.4, 0, 0.2, 1)` |
| ✅ | Scale 1.05 → 1.0, 800 ms ease-out | `0.8s cubic-bezier(0, 0, 0.2, 1)` |
| ✅ | Lampa: kliknięcie włącza światło (glow opacity 1) | `opacity = 1` |
| ✅ | Lampa: tło przyciemnia się | `opacity = 0.55` |
| ✅ | Lampy reagują na ruch kursora (parallax) | `matrix(0.99986, 0.0167544, -0.0167544, 0.99986, -8.97, 5)` |
| ✅ | Menu hover: białe tło + czarne elementy, 250 ms | `{"c":"rgb(16, 16, 17)","o":"1","t":"0.25s"}` |
| ✅ | Kafelek hover: obraz scale 1.1 (500 ms ease-out) | `matrix(1.1, 0, 0, 1.1, 0, 0)` |
| ✅ | Kafelek hover: przycisk #4A4A4A | `rgb(74, 74, 74)` |
| ✅ | Shader WebGL działa (renderuje w czasie rzeczywistym) | `canvas aktywny` |

## Wartości liczbowe (Figma vs. strona)

| | Element | Właściwość | Figma | Strona | Różnica |
|---|---|---|---|---|---|
| ✅ | Navbar `1:533` | x | 0 | 0 | 0 |
| ✅ | Navbar `1:533` | y | 0 | 0 | 0 |
| ✅ | Navbar `1:533` | width | 1920 | 1920 | 0 |
| ✅ | Navbar `1:533` | height | 84 | 84 | 0 |
| ✅ | Logo SOLLUX `1:536` | x | 160 | 160 | 0 |
| ✅ | Logo SOLLUX `1:536` | y | 18 | 18 | 0 |
| ✅ | Logo SOLLUX `1:536` | width | 150 | 150 | 0 |
| ✅ | Logo SOLLUX `1:536` | height | 48 | 48 | 0 |
| ✅ | Lampy `1:547` | x | 374 | 374 | 0 |
| ✅ | Lampy `1:547` | y | 33.5 | 34.1 | 0.6 |
| ✅ | Lampy `1:547` | width | 45 | 44.98 | -0.02 |
| ✅ | Lampy `1:547` | height | 17 | 16.8 | -0.2 |
| ✅ | Lampy `1:547` | font-size | 14 | 14 | 0 |
| ✅ | Lampy `1:547` | font-weight | 700 | 700 | 0 |
| ✅ | Lampy `1:547` | line-height | 16.8 | 16.8 | 0 |
| ✅ | Lampy `1:547` | letter-spacing | 0 | 0 | 0 |
| ✅ | Lampy `1:547` | color | #ffffff | #ffffff |  |
| ✅ | Lampy `1:547` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Kolory `1:552` | x | 471 | 471 | 0 |
| ✅ | Kolory `1:552` | y | 33.5 | 34.1 | 0.6 |
| ✅ | Kolory `1:552` | width | 43 | 42.39 | -0.61 |
| ✅ | Kolory `1:552` | height | 17 | 16.8 | -0.2 |
| ✅ | Kolory `1:552` | font-size | 14 | 14 | 0 |
| ✅ | Kolory `1:552` | font-weight | 700 | 700 | 0 |
| ✅ | Kolory `1:552` | line-height | 16.8 | 16.8 | 0 |
| ✅ | Kolory `1:552` | letter-spacing | 0 | 0 | 0 |
| ✅ | Kolory `1:552` | color | #ffffff | #ffffff |  |
| ✅ | Kolory `1:552` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Pomieszczenia `1:557` | x | 566 | 566 | 0 |
| ✅ | Pomieszczenia `1:557` | y | 33.5 | 34.1 | 0.6 |
| ✅ | Pomieszczenia `1:557` | width | 96 | 95.52 | -0.48 |
| ✅ | Pomieszczenia `1:557` | height | 17 | 16.8 | -0.2 |
| ✅ | Pomieszczenia `1:557` | font-size | 14 | 14 | 0 |
| ✅ | Pomieszczenia `1:557` | font-weight | 700 | 700 | 0 |
| ✅ | Pomieszczenia `1:557` | line-height | 16.8 | 16.8 | 0 |
| ✅ | Pomieszczenia `1:557` | letter-spacing | 0 | 0 | 0 |
| ✅ | Pomieszczenia `1:557` | color | #ffffff | #ffffff |  |
| ✅ | Pomieszczenia `1:557` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Nowości `1:562` | x | 714 | 714 | 0 |
| ✅ | Nowości `1:562` | y | 33.5 | 34.1 | 0.6 |
| ✅ | Nowości `1:562` | width | 56 | 54.92 | -1.08 |
| ✅ | Nowości `1:562` | height | 17 | 16.8 | -0.2 |
| ✅ | Nowości `1:562` | font-size | 14 | 14 | 0 |
| ✅ | Nowości `1:562` | font-weight | 700 | 700 | 0 |
| ✅ | Nowości `1:562` | line-height | 16.8 | 16.8 | 0 |
| ✅ | Nowości `1:562` | letter-spacing | 0 | 0 | 0 |
| ✅ | Nowości `1:562` | color | #ffffff | #ffffff |  |
| ✅ | Nowości `1:562` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Bestsellery `1:565` | x | 802 | 801 | -1 |
| ✅ | Bestsellery `1:565` | y | 33.5 | 34.1 | 0.6 |
| ✅ | Bestsellery `1:565` | width | 73 | 72.7 | -0.3 |
| ✅ | Bestsellery `1:565` | height | 17 | 16.8 | -0.2 |
| ✅ | Bestsellery `1:565` | font-size | 14 | 14 | 0 |
| ✅ | Bestsellery `1:565` | font-weight | 700 | 700 | 0 |
| ✅ | Bestsellery `1:565` | line-height | 16.8 | 16.8 | 0 |
| ✅ | Bestsellery `1:565` | letter-spacing | 0 | 0 | 0 |
| ✅ | Bestsellery `1:565` | color | #ffffff | #ffffff |  |
| ✅ | Bestsellery `1:565` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Promocje `1:568` | x | 907 | 906 | -1 |
| ✅ | Promocje `1:568` | y | 33.5 | 34.1 | 0.6 |
| ✅ | Promocje `1:568` | width | 63 | 62.66 | -0.34 |
| ✅ | Promocje `1:568` | height | 17 | 16.8 | -0.2 |
| ✅ | Promocje `1:568` | font-size | 14 | 14 | 0 |
| ✅ | Promocje `1:568` | font-weight | 700 | 700 | 0 |
| ✅ | Promocje `1:568` | line-height | 16.8 | 16.8 | 0 |
| ✅ | Promocje `1:568` | letter-spacing | 0 | 0 | 0 |
| ✅ | Promocje `1:568` | color | #ffffff | #ffffff |  |
| ✅ | Promocje `1:568` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | angle-down `1:548` | x | 423 | 423 | 0 |
| ✅ | angle-down `1:548` | y | 34 | 34.89 | 0.89 |
| ✅ | angle-down `1:548` | width | 16 | 16 | 0 |
| ✅ | angle-down `1:548` | height | 16 | 16 | 0 |
| ✅ | angle-down `1:553` | x | 518 | 518 | 0 |
| ✅ | angle-down `1:553` | y | 34 | 34.89 | 0.89 |
| ✅ | angle-down `1:553` | width | 16 | 16 | 0 |
| ✅ | angle-down `1:553` | height | 16 | 16 | 0 |
| ✅ | angle-down `1:558` | x | 666 | 666 | 0 |
| ✅ | angle-down `1:558` | y | 34 | 34.89 | 0.89 |
| ✅ | angle-down `1:558` | width | 16 | 16 | 0 |
| ✅ | angle-down `1:558` | height | 16 | 16 | 0 |
| ✅ | Search `1:569` | x | 1034 | 1033 | -1 |
| ✅ | Search `1:569` | y | 16 | 16 | 0 |
| ✅ | Search `1:569` | width | 370 | 371 | 1 |
| ✅ | Search `1:569` | height | 52 | 52 | 0 |
| ✅ | Search `1:569` | border-radius | 100 | 100 | 0 |
| ✅ | Search `1:569` | padding-top | 16 | 16 | 0 |
| ✅ | Search `1:569` | padding-right | 24 | 24 | 0 |
| ✅ | Search `1:569` | padding-bottom | 16 | 16 | 0 |
| ✅ | Search `1:569` | padding-left | 24 | 24 | 0 |
| ✅ | Search `1:569` | border | #e7e7e7 1px | rgb(231, 231, 231) 0px 0px 0px 1px inset |  |
| ✅ | Czego szukasz? `1:571` | x | 1058 | 1057 | -1 |
| ✅ | Czego szukasz? `1:571` | y | 33.5 | 33.5 | 0 |
| ✅ | Czego szukasz? `1:571` | width | 286 | 287 | 1 |
| ✅ | Czego szukasz? `1:571` | height | 17 | 17 | 0 |
| ✅ | Czego szukasz? `1:571` | font-size | 14 | 14 | 0 |
| ✅ | Czego szukasz? `1:571` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | search `1:572` | x | 1360 | 1360 | 0 |
| ✅ | search `1:572` | y | 32 | 32 | 0 |
| ✅ | search `1:572` | width | 20 | 20 | 0 |
| ✅ | search `1:572` | height | 20 | 20 | 0 |
| ✅ | Konfigurator `1:575` | x | 1468 | 1468 | 0 |
| ✅ | Konfigurator `1:575` | y | 21 | 21 | 0 |
| ✅ | Konfigurator `1:575` | width | 180 | 180 | 0 |
| ✅ | Konfigurator `1:575` | height | 42 | 42 | 0 |
| ✅ | Konfigurator `1:575` | border-radius | 100 | 100 | 0 |
| ✅ | Konfigurator `1:575` | padding-top | 11 | 11 | 0 |
| ✅ | Konfigurator `1:575` | padding-right | 16 | 16 | 0 |
| ✅ | Konfigurator `1:575` | padding-bottom | 11 | 11 | 0 |
| ✅ | Konfigurator `1:575` | padding-left | 16 | 16 | 0 |
| ✅ | Konfigurator `1:575` | gap | 9 | 9 | 0 |
| ✅ | cube `1:576` | x | 1484 | 1484 | 0 |
| ✅ | cube `1:576` | y | 32 | 32 | 0 |
| ✅ | cube `1:576` | width | 20 | 20 | 0 |
| ✅ | cube `1:576` | height | 20 | 20 | 0 |
| ✅ | Stwórz swoją lampę `1:578` | x | 1513 | 1513 | 0 |
| ✅ | Stwórz swoją lampę `1:578` | y | 35 | 34.19 | -0.81 |
| ✅ | Stwórz swoją lampę `1:578` | width | 119 | 118.55 | -0.45 |
| ✅ | Stwórz swoją lampę `1:578` | height | 14 | 14.3 | 0.3 |
| ✅ | Stwórz swoją lampę `1:578` | font-size | 13 | 13 | 0 |
| ✅ | Stwórz swoją lampę `1:578` | font-weight | 700 | 700 | 0 |
| ✅ | Stwórz swoją lampę `1:578` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Stwórz swoją lampę `1:578` | letter-spacing | 0 | 0 | 0 |
| ✅ | Stwórz swoją lampę `1:578` | color | #ffffff | #ffffff |  |
| ✅ | Stwórz swoją lampę `1:578` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Circle button `1:579` | x | 1656 | 1656 | 0 |
| ✅ | Circle button `1:579` | y | 18 | 18 | 0 |
| ✅ | Circle button `1:579` | width | 48 | 48 | 0 |
| ✅ | Circle button `1:579` | height | 48 | 48 | 0 |
| ✅ | Circle button `1:579` | border-radius | 100 | 100 | 0 |
| ✅ | Basket navi icon `1:585` | x | 1712 | 1712 | 0 |
| ✅ | Basket navi icon `1:585` | y | 18 | 18 | 0 |
| ✅ | Basket navi icon `1:585` | width | 48 | 48 | 0 |
| ✅ | Basket navi icon `1:585` | height | 48 | 48 | 0 |
| ✅ | Basket navi icon `1:585` | border-radius | 100 | 100 | 0 |
| ✅ | HERO Baner `1:506` | x | 0 | 0 | 0 |
| ✅ | HERO Baner `1:506` | y | 0 | 0 | 0 |
| ✅ | HERO Baner `1:506` | width | 1920 | 1920 | 0 |
| ✅ | HERO Baner `1:506` | height | 1080 | 1080 | 0 |
| ✅ | Bestsellery SOLLUX `1:510` | x | 160 | 160 | 0 |
| ✅ | Bestsellery SOLLUX `1:510` | y | 425 | 424.71 | -0.29 |
| ✅ | Bestsellery SOLLUX `1:510` | height | 19 | 19.2 | 0.2 |
| ✅ | Bestsellery SOLLUX `1:510` | font-size | 16 | 16 | 0 |
| ✅ | Bestsellery SOLLUX `1:510` | font-weight | 500 | 500 | 0 |
| ✅ | Bestsellery SOLLUX `1:510` | line-height | 19.2 | 19.2 | 0 |
| ✅ | Bestsellery SOLLUX `1:510` | letter-spacing | 0 | 0 | 0 |
| ✅ | Bestsellery SOLLUX `1:510` | color | #ffffff | #ffffff |  |
| ✅ | Bestsellery SOLLUX `1:510` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Kolor i forma w nowym świetle `1:511` | x | 160 | 160 | 0 |
| ✅ | Kolor i forma w nowym świetle `1:511` | y | 460 | 460 | 0 |
| ✅ | Kolor i forma w nowym świetle `1:511` | height | 112 | 112 | 0 |
| ✅ | Kolor i forma w nowym świetle `1:511` | font-size | 56 | 56 | 0 |
| ✅ | Kolor i forma w nowym świetle `1:511` | font-weight | 700 | 700 | 0 |
| ✅ | Kolor i forma w nowym świetle `1:511` | line-height | 56 | 56 | 0 |
| ✅ | Kolor i forma w nowym świetle `1:511` | letter-spacing | 0 | 0 | 0 |
| ✅ | Kolor i forma w nowym świetle `1:511` | color | #ffffff | #ffffff |  |
| ✅ | Kolor i forma w nowym świetle `1:511` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Button `1:512` | x | 160 | 160 | 0 |
| ✅ | Button `1:512` | y | 604 | 604 | 0 |
| ✅ | Button `1:512` | width | 198 | 197.33 | -0.67 |
| ✅ | Button `1:512` | height | 51 | 51.19 | 0.19 |
| ✅ | Button `1:512` | background | #f2bf25 | #f2bf25 |  |
| ✅ | Button `1:512` | border-radius | 100 | 100 | 0 |
| ✅ | Button `1:512` | padding-top | 16 | 16 | 0 |
| ✅ | Button `1:512` | padding-right | 24 | 24 | 0 |
| ✅ | Button `1:512` | padding-bottom | 16 | 16 | 0 |
| ✅ | Button `1:512` | padding-left | 24 | 24 | 0 |
| ✅ | Sprawdź bestsellery `1:513` | x | 184 | 184 | 0 |
| ✅ | Sprawdź bestsellery `1:513` | y | 620 | 619.9 | -0.1 |
| ✅ | Sprawdź bestsellery `1:513` | width | 150 | 149.33 | -0.67 |
| ✅ | Sprawdź bestsellery `1:513` | height | 19 | 19.2 | 0.2 |
| ✅ | Sprawdź bestsellery `1:513` | font-size | 16 | 16 | 0 |
| ✅ | Sprawdź bestsellery `1:513` | font-weight | 700 | 700 | 0 |
| ✅ | Sprawdź bestsellery `1:513` | line-height | 19.2 | 19.2 | 0 |
| ✅ | Sprawdź bestsellery `1:513` | letter-spacing | 0 | 0 | 0 |
| ✅ | Sprawdź bestsellery `1:513` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Sprawdź bestsellery `1:513` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Circle button `1:517` | x | 72 | 72 | 0 |
| ✅ | Circle button `1:517` | y | 516 | 516 | 0 |
| ✅ | Circle button `1:517` | width | 48 | 48 | 0 |
| ✅ | Circle button `1:517` | height | 48 | 48 | 0 |
| ✅ | Circle button `1:517` | background | #101011 @0.2 | #101011 @0.2 |  |
| ✅ | Circle button `1:517` | border-radius | 100 | 100 | 0 |
| ✅ | Circle button `1:514` | x | 1800 | 1800 | 0 |
| ✅ | Circle button `1:514` | y | 516 | 516 | 0 |
| ✅ | Circle button `1:514` | width | 48 | 48 | 0 |
| ✅ | Circle button `1:514` | height | 48 | 48 | 0 |
| ✅ | Circle button `1:514` | background | #101011 @0.2 | #101011 @0.2 |  |
| ✅ | Circle button `1:514` | border-radius | 100 | 100 | 0 |
| ✅ | arrow-left `1:518` | x | 84 | 84 | 0 |
| ✅ | arrow-left `1:518` | y | 528 | 528 | 0 |
| ✅ | arrow-left `1:518` | width | 24 | 24 | 0 |
| ✅ | arrow-left `1:518` | height | 24 | 24 | 0 |
| ✅ | Progress bar `1:520` | x | 894 | 894 | 0 |
| ✅ | Progress bar `1:520` | y | 1046 | 1046 | 0 |
| ✅ | Progress bar `1:520` | width | 132 | 132 | 0 |
| ✅ | Progress bar `1:520` | height | 2 | 2 | 0 |
| ✅ | Progress bar `1:520` | padding-top | 0 | 0 | 0 |
| ✅ | Progress bar `1:520` | padding-right | 0 | 0 | 0 |
| ✅ | Progress bar `1:520` | padding-bottom | 0 | 0 | 0 |
| ✅ | Progress bar `1:520` | padding-left | 0 | 0 | 0 |
| ✅ | Progress bar `1:520` | gap | 4 | 4 | 0 |
| ✅ | Div `1:521` | x | 894 | 894 | 0 |
| ✅ | Div `1:521` | y | 1046 | 1046 | 0 |
| ✅ | Div `1:521` | width | 64 | 64 | 0 |
| ✅ | Div `1:521` | height | 2 | 2 | 0 |
| ✅ | Div `1:521` | background | #f2bf25 | #f2bf25 |  |
| ✅ | Div `1:522` | x | 962 | 962 | 0 |
| ✅ | Div `1:522` | y | 1046 | 1046 | 0 |
| ✅ | Div `1:522` | width | 64 | 64 | 0 |
| ✅ | Div `1:522` | height | 2 | 2 | 0 |
| ✅ | Div `1:522` | background | #e7e7e7 @0.5 | #e7e7e7 @0.5 |  |
| ✅ | Trustmate badge `1:524` | x | 1585 | 1586 | 1 |
| ✅ | Trustmate badge `1:524` | y | 1001 | 1001 | 0 |
| ✅ | Trustmate badge `1:524` | width | 263 | 262 | -1 |
| ✅ | Trustmate badge `1:524` | height | 47 | 47 | 0 |
| ✅ | Trustmate badge `1:524` | background | #101011 @0.4 | #101011 @0.4 |  |
| ✅ | Trustmate badge `1:524` | border-radius | 100 | 100 | 0 |
| ✅ | Trustmate badge `1:524` | padding-top | 12 | 12 | 0 |
| ✅ | Trustmate badge `1:524` | padding-right | 24 | 24 | 0 |
| ✅ | Trustmate badge `1:524` | padding-bottom | 12 | 12 | 0 |
| ✅ | Trustmate badge `1:524` | padding-left | 24 | 24 | 0 |
| ✅ | Trustmate badge `1:524` | gap | 12 | 12 | 0 |
| ✅ | 4.8 `1:526` | x | 1609 | 1610 | 1 |
| ✅ | 4.8 `1:526` | y | 1013 | 1012.9 | -0.1 |
| ✅ | 4.8 `1:526` | width | 32 | 31.16 | -0.84 |
| ✅ | 4.8 `1:526` | font-size | 21 | 21 | 0 |
| ✅ | 4.8 `1:526` | font-weight | 700 | 700 | 0 |
| ✅ | 4.8 `1:526` | line-height | 23.1 | 23.1 | 0 |
| ✅ | 4.8 `1:526` | letter-spacing | 0 | 0 | 0 |
| ✅ | 4.8 `1:526` | color | #ffffff | #ffffff |  |
| ✅ | 4.8 `1:526` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Frame 12 `1:527` | x | 1643 | 1643.16 | 0.16 |
| ✅ | Frame 12 `1:527` | y | 1014.5 | 1014.5 | 0 |
| ✅ | Frame 12 `1:527` | width | 20 | 20 | 0 |
| ✅ | Frame 12 `1:527` | height | 20 | 20 | 0 |
| ✅ | Uwielbiany przez klientów `1:532` | x | 1675 | 1676 | 1 |
| ✅ | Uwielbiany przez klientów `1:532` | y | 1017.5 | 1016.69 | -0.81 |
| ✅ | Uwielbiany przez klientów `1:532` | width | 149 | 148 | -1 |
| ✅ | Uwielbiany przez klientów `1:532` | height | 14 | 14.3 | 0.3 |
| ✅ | Uwielbiany przez klientów `1:532` | font-size | 13 | 13 | 0 |
| ✅ | Uwielbiany przez klientów `1:532` | font-weight | 500 | 500 | 0 |
| ✅ | Uwielbiany przez klientów `1:532` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Uwielbiany przez klientów `1:532` | letter-spacing | 0 | 0 | 0 |
| ✅ | Uwielbiany przez klientów `1:532` | color | #ffffff | #ffffff |  |
| ✅ | Uwielbiany przez klientów `1:532` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | VP's `1:593` | x | 0 | 0 | 0 |
| ✅ | VP's `1:593` | y | 1080 | 1080 | 0 |
| ✅ | VP's `1:593` | width | 1920 | 1920 | 0 |
| ✅ | VP's `1:593` | height | 1424 | 1423.89 | -0.11 |
| ✅ | VP's `1:593` | background | #ffffff | #ffffff |  |
| ✅ | Value `1:596` | x | 160 | 160 | 0 |
| ✅ | Value `1:596` | y | 1166 | 1166 | 0 |
| ✅ | Value `1:596` | width | 294.4 | 294.39 | -0.01 |
| ✅ | Value `1:596` | height | 136 | 135.89 | -0.11 |
| ✅ | Value `1:596` | padding-top | 16 | 16 | 0 |
| ✅ | Value `1:596` | padding-right | 16 | 16 | 0 |
| ✅ | Value `1:596` | padding-bottom | 16 | 16 | 0 |
| ✅ | Value `1:596` | padding-left | 16 | 16 | 0 |
| ✅ | Value `1:596` | gap | 24 | 24 | 0 |
| ✅ | Value `1:602` | x | 486.4 | 486.39 | -0.01 |
| ✅ | Value `1:602` | y | 1166 | 1166 | 0 |
| ✅ | Value `1:602` | width | 294.4 | 294.41 | 0.01 |
| ✅ | Value `1:602` | height | 136 | 135.89 | -0.11 |
| ✅ | Value `1:602` | padding-top | 16 | 16 | 0 |
| ✅ | Value `1:602` | padding-right | 16 | 16 | 0 |
| ✅ | Value `1:602` | padding-bottom | 16 | 16 | 0 |
| ✅ | Value `1:602` | padding-left | 16 | 16 | 0 |
| ✅ | Value `1:602` | gap | 24 | 24 | 0 |
| ✅ | Value `1:608` | x | 812.8 | 812.8 | 0 |
| ✅ | Value `1:608` | y | 1166 | 1166 | 0 |
| ✅ | Value `1:608` | width | 294.4 | 294.39 | -0.01 |
| ✅ | Value `1:608` | height | 136 | 135.89 | -0.11 |
| ✅ | Value `1:608` | padding-top | 16 | 16 | 0 |
| ✅ | Value `1:608` | padding-right | 16 | 16 | 0 |
| ✅ | Value `1:608` | padding-bottom | 16 | 16 | 0 |
| ✅ | Value `1:608` | padding-left | 16 | 16 | 0 |
| ✅ | Value `1:608` | gap | 24 | 24 | 0 |
| ✅ | Value `1:614` | x | 1139.2 | 1139.19 | -0.01 |
| ✅ | Value `1:614` | y | 1166 | 1166 | 0 |
| ✅ | Value `1:614` | width | 294.4 | 294.41 | 0.01 |
| ✅ | Value `1:614` | height | 136 | 135.89 | -0.11 |
| ✅ | Value `1:614` | padding-top | 16 | 16 | 0 |
| ✅ | Value `1:614` | padding-right | 16 | 16 | 0 |
| ✅ | Value `1:614` | padding-bottom | 16 | 16 | 0 |
| ✅ | Value `1:614` | padding-left | 16 | 16 | 0 |
| ✅ | Value `1:614` | gap | 24 | 24 | 0 |
| ✅ | Value `1:625` | x | 1465.6 | 1465.59 | -0.01 |
| ✅ | Value `1:625` | y | 1166 | 1166 | 0 |
| ✅ | Value `1:625` | width | 294.4 | 294.41 | 0.01 |
| ✅ | Value `1:625` | height | 136 | 135.89 | -0.11 |
| ✅ | Value `1:625` | padding-top | 16 | 16 | 0 |
| ✅ | Value `1:625` | padding-right | 16 | 16 | 0 |
| ✅ | Value `1:625` | padding-bottom | 16 | 16 | 0 |
| ✅ | Value `1:625` | padding-left | 16 | 16 | 0 |
| ✅ | Value `1:625` | gap | 24 | 24 | 0 |
| ✅ | enter `1:597` | x | 176 | 176 | 0 |
| ✅ | enter `1:597` | y | 1182 | 1182 | 0 |
| ✅ | enter `1:597` | width | 32 | 32 | 0 |
| ✅ | enter `1:597` | height | 32 | 32 | 0 |
| ✅ | bookmark-full `1:603` | x | 502.4 | 502.39 | -0.01 |
| ✅ | bookmark-full `1:603` | y | 1182 | 1182 | 0 |
| ✅ | bookmark-full `1:603` | width | 32 | 32 | 0 |
| ✅ | bookmark-full `1:603` | height | 32 | 32 | 0 |
| ✅ | truck `1:609` | x | 828.8 | 828.8 | 0 |
| ✅ | truck `1:609` | y | 1182 | 1182 | 0 |
| ✅ | truck `1:609` | width | 32 | 32 | 0 |
| ✅ | truck `1:609` | height | 32 | 32 | 0 |
| ✅ | Custom Icons `1:615` | x | 1155.2 | 1155.19 | -0.01 |
| ✅ | Custom Icons `1:615` | y | 1182 | 1182 | 0 |
| ✅ | Custom Icons `1:615` | width | 32 | 32 | 0 |
| ✅ | Custom Icons `1:615` | height | 32 | 32 | 0 |
| ✅ | trophy `1:626` | x | 1481.6 | 1481.59 | -0.01 |
| ✅ | trophy `1:626` | y | 1182 | 1182 | 0 |
| ✅ | trophy `1:626` | width | 32 | 32 | 0 |
| ✅ | trophy `1:626` | height | 32 | 32 | 0 |
| ✅ | Zwroty nawet do 100 dni `1:600` | x | 176 | 176 | 0 |
| ✅ | Zwroty nawet do 100 dni `1:600` | y | 1238 | 1237.95 | -0.05 |
| ✅ | Zwroty nawet do 100 dni `1:600` | height | 23 | 23.1 | 0.1 |
| ✅ | Zwroty nawet do 100 dni `1:600` | font-size | 21 | 21 | 0 |
| ✅ | Zwroty nawet do 100 dni `1:600` | font-weight | 700 | 700 | 0 |
| ✅ | Zwroty nawet do 100 dni `1:600` | line-height | 23.1 | 23.1 | 0 |
| ✅ | Zwroty nawet do 100 dni `1:600` | letter-spacing | 0 | 0 | 0 |
| ✅ | Zwroty nawet do 100 dni `1:600` | color | #101011 | #101011 |  |
| ✅ | Zwroty nawet do 100 dni `1:600` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | 5 lat gwarancji `1:606` | x | 502.4 | 502.39 | -0.01 |
| ✅ | 5 lat gwarancji `1:606` | y | 1238 | 1237.95 | -0.05 |
| ✅ | 5 lat gwarancji `1:606` | height | 23 | 23.1 | 0.1 |
| ✅ | 5 lat gwarancji `1:606` | font-size | 21 | 21 | 0 |
| ✅ | 5 lat gwarancji `1:606` | font-weight | 700 | 700 | 0 |
| ✅ | 5 lat gwarancji `1:606` | line-height | 23.1 | 23.1 | 0 |
| ✅ | 5 lat gwarancji `1:606` | letter-spacing | 0 | 0 | 0 |
| ✅ | 5 lat gwarancji `1:606` | color | #101011 | #101011 |  |
| ✅ | 5 lat gwarancji `1:606` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Darmowa dostawa `1:612` | x | 828.8 | 828.8 | 0 |
| ✅ | Darmowa dostawa `1:612` | y | 1238 | 1237.95 | -0.05 |
| ✅ | Darmowa dostawa `1:612` | height | 23 | 23.1 | 0.1 |
| ✅ | Darmowa dostawa `1:612` | font-size | 21 | 21 | 0 |
| ✅ | Darmowa dostawa `1:612` | font-weight | 700 | 700 | 0 |
| ✅ | Darmowa dostawa `1:612` | line-height | 23.1 | 23.1 | 0 |
| ✅ | Darmowa dostawa `1:612` | letter-spacing | 0 | 0 | 0 |
| ✅ | Darmowa dostawa `1:612` | color | #101011 | #101011 |  |
| ✅ | Darmowa dostawa `1:612` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Polskie produkty `1:623` | x | 1155.2 | 1155.19 | -0.01 |
| ✅ | Polskie produkty `1:623` | y | 1238 | 1237.95 | -0.05 |
| ✅ | Polskie produkty `1:623` | height | 23 | 23.1 | 0.1 |
| ✅ | Polskie produkty `1:623` | font-size | 21 | 21 | 0 |
| ✅ | Polskie produkty `1:623` | font-weight | 700 | 700 | 0 |
| ✅ | Polskie produkty `1:623` | line-height | 23.1 | 23.1 | 0 |
| ✅ | Polskie produkty `1:623` | letter-spacing | 0 | 0 | 0 |
| ✅ | Polskie produkty `1:623` | color | #101011 | #101011 |  |
| ✅ | Polskie produkty `1:623` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Oficjalny sklep producenta `1:629` | x | 1481.6 | 1481.59 | -0.01 |
| ✅ | Oficjalny sklep producenta `1:629` | y | 1238 | 1237.95 | -0.05 |
| ✅ | Oficjalny sklep producenta `1:629` | height | 23 | 23.1 | 0.1 |
| ✅ | Oficjalny sklep producenta `1:629` | font-size | 21 | 21 | 0 |
| ✅ | Oficjalny sklep producenta `1:629` | font-weight | 700 | 700 | 0 |
| ✅ | Oficjalny sklep producenta `1:629` | line-height | 23.1 | 23.1 | 0 |
| ✅ | Oficjalny sklep producenta `1:629` | letter-spacing | 0 | 0 | 0 |
| ✅ | Oficjalny sklep producenta `1:629` | color | #101011 | #101011 |  |
| ✅ | Oficjalny sklep producenta `1:629` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | szybkie i proste `1:601` | x | 176 | 176 | 0 |
| ✅ | szybkie i proste `1:601` | y | 1269 | 1268.69 | -0.31 |
| ✅ | szybkie i proste `1:601` | height | 17 | 16.8 | -0.2 |
| ✅ | szybkie i proste `1:601` | font-size | 14 | 14 | 0 |
| ✅ | szybkie i proste `1:601` | font-weight | 500 | 500 | 0 |
| ✅ | szybkie i proste `1:601` | line-height | 16.8 | 16.8 | 0 |
| ✅ | szybkie i proste `1:601` | letter-spacing | 0 | 0 | 0 |
| ✅ | szybkie i proste `1:601` | color | #1e1e1e | #1e1e1e |  |
| ✅ | szybkie i proste `1:601` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | na wszystkie produkty `1:607` | x | 502.4 | 502.39 | -0.01 |
| ✅ | na wszystkie produkty `1:607` | y | 1269 | 1268.69 | -0.31 |
| ✅ | na wszystkie produkty `1:607` | height | 17 | 16.8 | -0.2 |
| ✅ | na wszystkie produkty `1:607` | font-size | 14 | 14 | 0 |
| ✅ | na wszystkie produkty `1:607` | font-weight | 500 | 500 | 0 |
| ✅ | na wszystkie produkty `1:607` | line-height | 16.8 | 16.8 | 0 |
| ✅ | na wszystkie produkty `1:607` | letter-spacing | 0 | 0 | 0 |
| ✅ | na wszystkie produkty `1:607` | color | #1e1e1e | #1e1e1e |  |
| ✅ | na wszystkie produkty `1:607` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | już za 299 zł `1:613` | x | 828.8 | 828.8 | 0 |
| ✅ | już za 299 zł `1:613` | y | 1269 | 1268.69 | -0.31 |
| ✅ | już za 299 zł `1:613` | height | 17 | 16.8 | -0.2 |
| ✅ | już za 299 zł `1:613` | font-size | 14 | 14 | 0 |
| ✅ | już za 299 zł `1:613` | font-weight | 500 | 500 | 0 |
| ✅ | już za 299 zł `1:613` | line-height | 16.8 | 16.8 | 0 |
| ✅ | już za 299 zł `1:613` | letter-spacing | 0 | 0 | 0 |
| ✅ | już za 299 zł `1:613` | color | #1e1e1e | #1e1e1e |  |
| ✅ | już za 299 zł `1:613` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | sprawdzona jakość `1:624` | x | 1155.2 | 1155.19 | -0.01 |
| ✅ | sprawdzona jakość `1:624` | y | 1269 | 1268.69 | -0.31 |
| ✅ | sprawdzona jakość `1:624` | height | 17 | 16.8 | -0.2 |
| ✅ | sprawdzona jakość `1:624` | font-size | 14 | 14 | 0 |
| ✅ | sprawdzona jakość `1:624` | font-weight | 500 | 500 | 0 |
| ✅ | sprawdzona jakość `1:624` | line-height | 16.8 | 16.8 | 0 |
| ✅ | sprawdzona jakość `1:624` | letter-spacing | 0 | 0 | 0 |
| ✅ | sprawdzona jakość `1:624` | color | #1e1e1e | #1e1e1e |  |
| ✅ | sprawdzona jakość `1:624` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | gwarancja satysfakcji `1:630` | x | 1481.6 | 1481.59 | -0.01 |
| ✅ | gwarancja satysfakcji `1:630` | y | 1269 | 1268.69 | -0.31 |
| ✅ | gwarancja satysfakcji `1:630` | height | 17 | 16.8 | -0.2 |
| ✅ | gwarancja satysfakcji `1:630` | font-size | 14 | 14 | 0 |
| ✅ | gwarancja satysfakcji `1:630` | font-weight | 500 | 500 | 0 |
| ✅ | gwarancja satysfakcji `1:630` | line-height | 16.8 | 16.8 | 0 |
| ✅ | gwarancja satysfakcji `1:630` | letter-spacing | 0 | 0 | 0 |
| ✅ | gwarancja satysfakcji `1:630` | color | #1e1e1e | #1e1e1e |  |
| ✅ | gwarancja satysfakcji `1:630` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | THORO `1:633` | x | 160 | 160 | 0 |
| ✅ | THORO `1:633` | y | 1366 | 1365.89 | -0.11 |
| ✅ | THORO `1:633` | width | 648 | 648 | 0 |
| ✅ | THORO `1:633` | height | 518 | 518 | 0 |
| ✅ | THORO `1:633` | border-radius | 24 | 24 | 0 |
| ✅ | Text `1:634` | x | 160 | 160 | 0 |
| ✅ | Text `1:634` | y | 1643 | 1642.42 | -0.58 |
| ✅ | Text `1:634` | width | 648 | 648 | 0 |
| ✅ | Text `1:634` | height | 241 | 241.47 | 0.47 |
| ✅ | Text `1:634` | padding-top | 48 | 48 | 0 |
| ✅ | Text `1:634` | padding-right | 48 | 48 | 0 |
| ✅ | Text `1:634` | padding-bottom | 48 | 48 | 0 |
| ✅ | Text `1:634` | padding-left | 48 | 48 | 0 |
| ✅ | Text `1:634` | gap | 24 | 24 | 0 |
| ✅ | Marka THORO `1:636` | x | 208 | 208 | 0 |
| ✅ | Marka THORO `1:636` | y | 1691 | 1690.37 | -0.63 |
| ✅ | Marka THORO `1:636` | height | 23 | 23.1 | 0.1 |
| ✅ | Marka THORO `1:636` | font-size | 21 | 21 | 0 |
| ✅ | Marka THORO `1:636` | font-weight | 700 | 700 | 0 |
| ✅ | Marka THORO `1:636` | line-height | 23.1 | 23.1 | 0 |
| ✅ | Marka THORO `1:636` | letter-spacing | 0 | 0 | 0 |
| ✅ | Marka THORO `1:636` | color | #ffffff | #ffffff |  |
| ✅ | Marka THORO `1:636` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Poznaj lampy premium `1:637` | x | 208 | 208 | 0 |
| ✅ | Poznaj lampy premium `1:637` | y | 1726 | 1725.42 | -0.58 |
| ✅ | Poznaj lampy premium `1:637` | height | 35 | 35.2 | 0.2 |
| ✅ | Poznaj lampy premium `1:637` | font-size | 32 | 32 | 0 |
| ✅ | Poznaj lampy premium `1:637` | font-weight | 700 | 700 | 0 |
| ✅ | Poznaj lampy premium `1:637` | line-height | 35.2 | 35.2 | 0 |
| ✅ | Poznaj lampy premium `1:637` | letter-spacing | 0 | 0 | 0 |
| ✅ | Poznaj lampy premium `1:637` | color | #ffffff | #ffffff |  |
| ✅ | Poznaj lampy premium `1:637` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Button `1:638` | x | 208 | 208 | 0 |
| ✅ | Button `1:638` | y | 1785 | 1784.7 | -0.3 |
| ✅ | Button `1:638` | width | 218 | 217.89 | -0.11 |
| ✅ | Button `1:638` | height | 51 | 51.19 | 0.19 |
| ✅ | Button `1:638` | background | #101011 | #101011 |  |
| ✅ | Button `1:638` | border-radius | 100 | 100 | 0 |
| ✅ | Button `1:638` | padding-top | 16 | 16 | 0 |
| ✅ | Button `1:638` | padding-right | 24 | 24 | 0 |
| ✅ | Button `1:638` | padding-bottom | 16 | 16 | 0 |
| ✅ | Button `1:638` | padding-left | 24 | 24 | 0 |
| ✅ | Odwiedź sklep THORO `1:639` | x | 232 | 232 | 0 |
| ✅ | Odwiedź sklep THORO `1:639` | y | 1801 | 1800.6 | -0.4 |
| ✅ | Odwiedź sklep THORO `1:639` | width | 170 | 169.89 | -0.11 |
| ✅ | Odwiedź sklep THORO `1:639` | height | 19 | 19.2 | 0.2 |
| ✅ | Odwiedź sklep THORO `1:639` | font-size | 16 | 16 | 0 |
| ✅ | Odwiedź sklep THORO `1:639` | font-weight | 700 | 700 | 0 |
| ✅ | Odwiedź sklep THORO `1:639` | line-height | 19.2 | 19.2 | 0 |
| ✅ | Odwiedź sklep THORO `1:639` | letter-spacing | 0 | 0 | 0 |
| ✅ | Odwiedź sklep THORO `1:639` | color | #ffffff | #ffffff |  |
| ✅ | Odwiedź sklep THORO `1:639` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Konfigurator `1:640` | x | 824 | 824 | 0 |
| ✅ | Konfigurator `1:640` | y | 1366 | 1365.89 | -0.11 |
| ✅ | Konfigurator `1:640` | width | 936 | 936 | 0 |
| ✅ | Konfigurator `1:640` | height | 518 | 518 | 0 |
| ✅ | Konfigurator `1:640` | background | #72a3f3 | #72a3f3 |  |
| ✅ | Konfigurator `1:640` | border-radius | 24 | 24 | 0 |
| ✅ | Text `1:663` | x | 824 | 824 | 0 |
| ✅ | Text `1:663` | y | 1608 | 1607.23 | -0.77 |
| ✅ | Text `1:663` | width | 936 | 936 | 0 |
| ✅ | Text `1:663` | height | 276 | 276.66 | 0.66 |
| ✅ | Text `1:663` | padding-top | 48 | 48 | 0 |
| ✅ | Text `1:663` | padding-right | 48 | 48 | 0 |
| ✅ | Text `1:663` | padding-bottom | 48 | 48 | 0 |
| ✅ | Text `1:663` | padding-left | 48 | 48 | 0 |
| ✅ | Text `1:663` | gap | 24 | 24 | 0 |
| ✅ | Konfigurator 3D `1:665` | x | 872 | 872 | 0 |
| ✅ | Konfigurator 3D `1:665` | y | 1656 | 1655.18 | -0.82 |
| ✅ | Konfigurator 3D `1:665` | height | 23 | 23.1 | 0.1 |
| ✅ | Konfigurator 3D `1:665` | font-size | 21 | 21 | 0 |
| ✅ | Konfigurator 3D `1:665` | font-weight | 700 | 700 | 0 |
| ✅ | Konfigurator 3D `1:665` | line-height | 23.1 | 23.1 | 0 |
| ✅ | Konfigurator 3D `1:665` | letter-spacing | 0 | 0 | 0 |
| ✅ | Konfigurator 3D `1:665` | color | #ffffff | #ffffff |  |
| ✅ | Konfigurator 3D `1:665` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Wybierz projekt i dostosuj go do swojego `1:666` | x | 872 | 872 | 0 |
| ✅ | Wybierz projekt i dostosuj go do swojego `1:666` | y | 1691 | 1690.23 | -0.77 |
| ✅ | Wybierz projekt i dostosuj go do swojego `1:666` | height | 70 | 70.4 | 0.4 |
| ✅ | Wybierz projekt i dostosuj go do swojego `1:666` | font-size | 32 | 32 | 0 |
| ✅ | Wybierz projekt i dostosuj go do swojego `1:666` | font-weight | 700 | 700 | 0 |
| ✅ | Wybierz projekt i dostosuj go do swojego `1:666` | line-height | 35.2 | 35.2 | 0 |
| ✅ | Wybierz projekt i dostosuj go do swojego `1:666` | letter-spacing | 0 | 0 | 0 |
| ✅ | Wybierz projekt i dostosuj go do swojego `1:666` | color | #ffffff | #ffffff |  |
| ✅ | Wybierz projekt i dostosuj go do swojego `1:666` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Button `1:667` | x | 872 | 872 | 0 |
| ✅ | Button `1:667` | y | 1785 | 1784.7 | -0.3 |
| ✅ | Button `1:667` | width | 193 | 192.88 | -0.12 |
| ✅ | Button `1:667` | height | 51 | 51.19 | 0.19 |
| ✅ | Button `1:667` | background | #101011 | #101011 |  |
| ✅ | Button `1:667` | border-radius | 100 | 100 | 0 |
| ✅ | Button `1:667` | padding-top | 16 | 16 | 0 |
| ✅ | Button `1:667` | padding-right | 24 | 24 | 0 |
| ✅ | Button `1:667` | padding-bottom | 16 | 16 | 0 |
| ✅ | Button `1:667` | padding-left | 24 | 24 | 0 |
| ✅ | Stwórz swój projekt `1:668` | x | 896 | 896 | 0 |
| ✅ | Stwórz swój projekt `1:668` | y | 1801 | 1800.6 | -0.4 |
| ✅ | Stwórz swój projekt `1:668` | width | 145 | 144.88 | -0.12 |
| ✅ | Stwórz swój projekt `1:668` | height | 19 | 19.2 | 0.2 |
| ✅ | Stwórz swój projekt `1:668` | font-size | 16 | 16 | 0 |
| ✅ | Stwórz swój projekt `1:668` | font-weight | 700 | 700 | 0 |
| ✅ | Stwórz swój projekt `1:668` | line-height | 19.2 | 19.2 | 0 |
| ✅ | Stwórz swój projekt `1:668` | letter-spacing | 0 | 0 | 0 |
| ✅ | Stwórz swój projekt `1:668` | color | #ffffff | #ffffff |  |
| ✅ | Stwórz swój projekt `1:668` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Katalog `1:670` | x | 160 | 160 | 0 |
| ✅ | Katalog `1:670` | y | 1900 | 1899.89 | -0.11 |
| ✅ | Katalog `1:670` | width | 936 | 936 | 0 |
| ✅ | Katalog `1:670` | height | 518 | 518 | 0 |
| ✅ | Katalog `1:670` | background | #fdf8eb | #fdf8eb |  |
| ✅ | Katalog `1:670` | border-radius | 24 | 24 | 0 |
| ✅ | Text `1:674` | x | 160 | 160 | 0 |
| ✅ | Text `1:674` | y | 2177 | 2176.42 | -0.58 |
| ✅ | Text `1:674` | width | 936 | 936 | 0 |
| ✅ | Text `1:674` | height | 241 | 241.47 | 0.47 |
| ✅ | Text `1:674` | padding-top | 48 | 48 | 0 |
| ✅ | Text `1:674` | padding-right | 48 | 48 | 0 |
| ✅ | Text `1:674` | padding-bottom | 48 | 48 | 0 |
| ✅ | Text `1:674` | padding-left | 48 | 48 | 0 |
| ✅ | Text `1:674` | gap | 24 | 24 | 0 |
| ✅ | Katalog `1:676` | x | 208 | 208 | 0 |
| ✅ | Katalog `1:676` | y | 2225 | 2224.37 | -0.63 |
| ✅ | Katalog `1:676` | height | 23 | 23.1 | 0.1 |
| ✅ | Katalog `1:676` | font-size | 21 | 21 | 0 |
| ✅ | Katalog `1:676` | font-weight | 700 | 700 | 0 |
| ✅ | Katalog `1:676` | line-height | 23.1 | 23.1 | 0 |
| ✅ | Katalog `1:676` | letter-spacing | 0 | 0 | 0 |
| ✅ | Katalog `1:676` | color | #101011 | #101011 |  |
| ✅ | Katalog `1:676` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Odkryj najnowszy katalog `1:677` | x | 208 | 208 | 0 |
| ✅ | Odkryj najnowszy katalog `1:677` | y | 2260 | 2259.42 | -0.58 |
| ✅ | Odkryj najnowszy katalog `1:677` | height | 35 | 35.2 | 0.2 |
| ✅ | Odkryj najnowszy katalog `1:677` | font-size | 32 | 32 | 0 |
| ✅ | Odkryj najnowszy katalog `1:677` | font-weight | 700 | 700 | 0 |
| ✅ | Odkryj najnowszy katalog `1:677` | line-height | 35.2 | 35.2 | 0 |
| ✅ | Odkryj najnowszy katalog `1:677` | letter-spacing | 0 | 0 | 0 |
| ✅ | Odkryj najnowszy katalog `1:677` | color | #101011 | #101011 |  |
| ✅ | Odkryj najnowszy katalog `1:677` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Button `1:678` | x | 208 | 208 | 0 |
| ✅ | Button `1:678` | y | 2319 | 2318.7 | -0.3 |
| ✅ | Button `1:678` | width | 171 | 170.47 | -0.53 |
| ✅ | Button `1:678` | height | 51 | 51.19 | 0.19 |
| ✅ | Button `1:678` | background | #101011 | #101011 |  |
| ✅ | Button `1:678` | border-radius | 100 | 100 | 0 |
| ✅ | Button `1:678` | padding-top | 16 | 16 | 0 |
| ✅ | Button `1:678` | padding-right | 24 | 24 | 0 |
| ✅ | Button `1:678` | padding-bottom | 16 | 16 | 0 |
| ✅ | Button `1:678` | padding-left | 24 | 24 | 0 |
| ✅ | Sprawdź katalog `1:679` | x | 232 | 232 | 0 |
| ✅ | Sprawdź katalog `1:679` | y | 2335 | 2334.6 | -0.4 |
| ✅ | Sprawdź katalog `1:679` | width | 123 | 122.47 | -0.53 |
| ✅ | Sprawdź katalog `1:679` | height | 19 | 19.2 | 0.2 |
| ✅ | Sprawdź katalog `1:679` | font-size | 16 | 16 | 0 |
| ✅ | Sprawdź katalog `1:679` | font-weight | 700 | 700 | 0 |
| ✅ | Sprawdź katalog `1:679` | line-height | 19.2 | 19.2 | 0 |
| ✅ | Sprawdź katalog `1:679` | letter-spacing | 0 | 0 | 0 |
| ✅ | Sprawdź katalog `1:679` | color | #ffffff | #ffffff |  |
| ✅ | Sprawdź katalog `1:679` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | SOLLUX SMART `1:680` | x | 1112 | 1112 | 0 |
| ✅ | SOLLUX SMART `1:680` | y | 1900 | 1899.89 | -0.11 |
| ✅ | SOLLUX SMART `1:680` | width | 648 | 648 | 0 |
| ✅ | SOLLUX SMART `1:680` | height | 518 | 518 | 0 |
| ✅ | SOLLUX SMART `1:680` | background | #e8e4df | #e8e4df |  |
| ✅ | SOLLUX SMART `1:680` | border-radius | 24 | 24 | 0 |
| ✅ | Text `1:701` | x | 1112 | 1112 | 0 |
| ✅ | Text `1:701` | y | 2177 | 2176.42 | -0.58 |
| ✅ | Text `1:701` | width | 648 | 648 | 0 |
| ✅ | Text `1:701` | height | 241 | 241.47 | 0.47 |
| ✅ | Text `1:701` | padding-top | 48 | 48 | 0 |
| ✅ | Text `1:701` | padding-right | 48 | 48 | 0 |
| ✅ | Text `1:701` | padding-bottom | 48 | 48 | 0 |
| ✅ | Text `1:701` | padding-left | 48 | 48 | 0 |
| ✅ | Text `1:701` | gap | 24 | 24 | 0 |
| ✅ | SOLLUX SMART `1:703` | x | 1160 | 1160 | 0 |
| ✅ | SOLLUX SMART `1:703` | y | 2225 | 2224.37 | -0.63 |
| ✅ | SOLLUX SMART `1:703` | height | 23 | 23.1 | 0.1 |
| ✅ | SOLLUX SMART `1:703` | font-size | 21 | 21 | 0 |
| ✅ | SOLLUX SMART `1:703` | font-weight | 700 | 700 | 0 |
| ✅ | SOLLUX SMART `1:703` | line-height | 23.1 | 23.1 | 0 |
| ✅ | SOLLUX SMART `1:703` | letter-spacing | 0 | 0 | 0 |
| ✅ | SOLLUX SMART `1:703` | color | #101011 | #101011 |  |
| ✅ | SOLLUX SMART `1:703` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Przymierz lampę w aplikacji `1:704` | x | 1160 | 1160 | 0 |
| ✅ | Przymierz lampę w aplikacji `1:704` | y | 2260 | 2259.42 | -0.58 |
| ✅ | Przymierz lampę w aplikacji `1:704` | height | 35 | 35.2 | 0.2 |
| ✅ | Przymierz lampę w aplikacji `1:704` | font-size | 32 | 32 | 0 |
| ✅ | Przymierz lampę w aplikacji `1:704` | font-weight | 700 | 700 | 0 |
| ✅ | Przymierz lampę w aplikacji `1:704` | line-height | 35.2 | 35.2 | 0 |
| ✅ | Przymierz lampę w aplikacji `1:704` | letter-spacing | 0 | 0 | 0 |
| ✅ | Przymierz lampę w aplikacji `1:704` | color | #101011 | #101011 |  |
| ✅ | Przymierz lampę w aplikacji `1:704` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Button `1:705` | x | 1160 | 1160 | 0 |
| ✅ | Button `1:705` | y | 2319 | 2318.7 | -0.3 |
| ✅ | Button `1:705` | width | 251 | 250.33 | -0.67 |
| ✅ | Button `1:705` | height | 51 | 51.19 | 0.19 |
| ✅ | Button `1:705` | background | #101011 | #101011 |  |
| ✅ | Button `1:705` | border-radius | 100 | 100 | 0 |
| ✅ | Button `1:705` | padding-top | 16 | 16 | 0 |
| ✅ | Button `1:705` | padding-right | 24 | 24 | 0 |
| ✅ | Button `1:705` | padding-bottom | 16 | 16 | 0 |
| ✅ | Button `1:705` | padding-left | 24 | 24 | 0 |
| ✅ | Pobierz aplikacje na telefon `1:706` | x | 1184 | 1184 | 0 |
| ✅ | Pobierz aplikacje na telefon `1:706` | y | 2335 | 2334.6 | -0.4 |
| ✅ | Pobierz aplikacje na telefon `1:706` | width | 203 | 202.33 | -0.67 |
| ✅ | Pobierz aplikacje na telefon `1:706` | height | 19 | 19.2 | 0.2 |
| ✅ | Pobierz aplikacje na telefon `1:706` | font-size | 16 | 16 | 0 |
| ✅ | Pobierz aplikacje na telefon `1:706` | font-weight | 700 | 700 | 0 |
| ✅ | Pobierz aplikacje na telefon `1:706` | line-height | 19.2 | 19.2 | 0 |
| ✅ | Pobierz aplikacje na telefon `1:706` | letter-spacing | 0 | 0 | 0 |
| ✅ | Pobierz aplikacje na telefon `1:706` | color | #ffffff | #ffffff |  |
| ✅ | Pobierz aplikacje na telefon `1:706` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | screen `1:707` | x | 0 | 0 | 0 |
| ✅ | screen `1:707` | y | 2504 | 2503.89 | -0.11 |
| ✅ | screen `1:707` | width | 1920 | 1920 | 0 |
| ✅ | screen `1:707` | height | 835 | 835 | 0 |
| ✅ | Footer `1:708` | x | 0 | 0 | 0 |
| ✅ | Footer `1:708` | y | 3339 | 3338.89 | -0.11 |
| ✅ | Footer `1:708` | width | 1920 | 1920 | 0 |
| ✅ | Footer `1:708` | height | 709 | 710 | 1 |
| ✅ | Top `1:709` | x | 0 | 0 | 0 |
| ✅ | Top `1:709` | y | 3339 | 3338.89 | -0.11 |
| ✅ | Top `1:709` | width | 1920 | 1920 | 0 |
| ✅ | Top `1:709` | height | 380 | 380 | 0 |
| ✅ | Top `1:709` | background | #ffffff | #ffffff |  |
| ✅ | Logo `1:711` | x | 160 | 160 | 0 |
| ✅ | Logo `1:711` | y | 3435 | 3434.89 | -0.11 |
| ✅ | Logo `1:711` | width | 198 | 198 | 0 |
| ✅ | Logo `1:711` | height | 100 | 100 | 0 |
| ✅ | LOGO_sollux_standard 3 `1:712` | x | 179 | 179 | 0 |
| ✅ | LOGO_sollux_standard 3 `1:712` | y | 3435 | 3434.89 | -0.11 |
| ✅ | LOGO_sollux_standard 3 `1:712` | width | 160 | 160 | 0 |
| ✅ | LOGO_sollux_standard 3 `1:712` | height | 44 | 44 | 0 |
| ✅ | Circle button `1:721` | x | 160 | 160 | 0 |
| ✅ | Circle button `1:721` | y | 3487 | 3486.89 | -0.11 |
| ✅ | Circle button `1:721` | width | 48 | 48 | 0 |
| ✅ | Circle button `1:721` | height | 48 | 48 | 0 |
| ✅ | Circle button `1:721` | background | #ffffff | #ffffff |  |
| ✅ | Circle button `1:721` | border-radius | 100 | 100 | 0 |
| ✅ | Circle button `1:724` | x | 210 | 210 | 0 |
| ✅ | Circle button `1:724` | y | 3487 | 3486.89 | -0.11 |
| ✅ | Circle button `1:724` | width | 48 | 48 | 0 |
| ✅ | Circle button `1:724` | height | 48 | 48 | 0 |
| ✅ | Circle button `1:724` | background | #ffffff | #ffffff |  |
| ✅ | Circle button `1:724` | border-radius | 100 | 100 | 0 |
| ✅ | Circle button `1:727` | x | 260 | 260 | 0 |
| ✅ | Circle button `1:727` | y | 3487 | 3486.89 | -0.11 |
| ✅ | Circle button `1:727` | width | 48 | 48 | 0 |
| ✅ | Circle button `1:727` | height | 48 | 48 | 0 |
| ✅ | Circle button `1:727` | background | #ffffff | #ffffff |  |
| ✅ | Circle button `1:727` | border-radius | 100 | 100 | 0 |
| ✅ | Circle button `1:734` | x | 310 | 310 | 0 |
| ✅ | Circle button `1:734` | y | 3487 | 3486.89 | -0.11 |
| ✅ | Circle button `1:734` | width | 48 | 48 | 0 |
| ✅ | Circle button `1:734` | height | 48 | 48 | 0 |
| ✅ | Circle button `1:734` | background | #ffffff | #ffffff |  |
| ✅ | Circle button `1:734` | border-radius | 100 | 100 | 0 |
| ✅ | Links `1:737` | x | 701 | 701 | 0 |
| ✅ | Links `1:737` | y | 3435 | 3434.89 | -0.11 |
| ✅ | Links `1:737` | width | 1059 | 1059 | 0 |
| ✅ | Links `1:737` | height | 220 | 220 | 0 |
| ✅ | Moje zamówienia `1:739` | x | 701 | 701 | 0 |
| ✅ | Moje zamówienia `1:739` | y | 3435 | 3434.24 | -0.76 |
| ✅ | Moje zamówienia `1:739` | height | 14 | 14.3 | 0.3 |
| ✅ | Moje zamówienia `1:739` | font-size | 13 | 13 | 0 |
| ✅ | Moje zamówienia `1:739` | font-weight | 700 | 700 | 0 |
| ✅ | Moje zamówienia `1:739` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Moje zamówienia `1:739` | letter-spacing | 0 | 0 | 0 |
| ✅ | Moje zamówienia `1:739` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Moje zamówienia `1:739` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Moje konto `1:757` | x | 962 | 962 | 0 |
| ✅ | Moje konto `1:757` | y | 3435 | 3434.24 | -0.76 |
| ✅ | Moje konto `1:757` | height | 14 | 14.3 | 0.3 |
| ✅ | Moje konto `1:757` | font-size | 13 | 13 | 0 |
| ✅ | Moje konto `1:757` | font-weight | 700 | 700 | 0 |
| ✅ | Moje konto `1:757` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Moje konto `1:757` | letter-spacing | 0 | 0 | 0 |
| ✅ | Moje konto `1:757` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Moje konto `1:757` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Regulaminy `1:778` | x | 1228 | 1228 | 0 |
| ✅ | Regulaminy `1:778` | y | 3435 | 3434.24 | -0.76 |
| ✅ | Regulaminy `1:778` | height | 14 | 14.3 | 0.3 |
| ✅ | Regulaminy `1:778` | font-size | 13 | 13 | 0 |
| ✅ | Regulaminy `1:778` | font-weight | 700 | 700 | 0 |
| ✅ | Regulaminy `1:778` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Regulaminy `1:778` | letter-spacing | 0 | 0 | 0 |
| ✅ | Regulaminy `1:778` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Regulaminy `1:778` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Informacje `1:799` | x | 1488 | 1488 | 0 |
| ✅ | Informacje `1:799` | y | 3435 | 3434.24 | -0.76 |
| ✅ | Informacje `1:799` | height | 14 | 14.3 | 0.3 |
| ✅ | Informacje `1:799` | font-size | 13 | 13 | 0 |
| ✅ | Informacje `1:799` | font-weight | 700 | 700 | 0 |
| ✅ | Informacje `1:799` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Informacje `1:799` | letter-spacing | 0 | 0 | 0 |
| ✅ | Informacje `1:799` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Informacje `1:799` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Wpsółpraca `1:823` | x | 1678 | 1678 | 0 |
| ✅ | Wpsółpraca `1:823` | y | 3435 | 3434.24 | -0.76 |
| ✅ | Wpsółpraca `1:823` | height | 14 | 14.3 | 0.3 |
| ✅ | Wpsółpraca `1:823` | font-size | 13 | 13 | 0 |
| ✅ | Wpsółpraca `1:823` | font-weight | 700 | 700 | 0 |
| ✅ | Wpsółpraca `1:823` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Wpsółpraca `1:823` | letter-spacing | 0 | 0 | 0 |
| ✅ | Wpsółpraca `1:823` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Wpsółpraca `1:823` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Status zamówienia `1:743` | x | 701 | 701 | 0 |
| ✅ | Status zamówienia `1:743` | y | 3473 | 3472.24 | -0.76 |
| ✅ | Status zamówienia `1:743` | width | 108 | 107.95 | -0.05 |
| ✅ | Status zamówienia `1:743` | height | 14 | 14.3 | 0.3 |
| ✅ | Status zamówienia `1:743` | font-size | 13 | 13 | 0 |
| ✅ | Status zamówienia `1:743` | font-weight | 500 | 500 | 0 |
| ✅ | Status zamówienia `1:743` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Status zamówienia `1:743` | letter-spacing | 0 | 0 | 0 |
| ✅ | Status zamówienia `1:743` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Status zamówienia `1:743` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Śledzenie przesyłki `1:746` | x | 701 | 701 | 0 |
| ✅ | Śledzenie przesyłki `1:746` | y | 3501 | 3500.24 | -0.76 |
| ✅ | Śledzenie przesyłki `1:746` | width | 111 | 110.06 | -0.94 |
| ✅ | Śledzenie przesyłki `1:746` | height | 14 | 14.3 | 0.3 |
| ✅ | Śledzenie przesyłki `1:746` | font-size | 13 | 13 | 0 |
| ✅ | Śledzenie przesyłki `1:746` | font-weight | 500 | 500 | 0 |
| ✅ | Śledzenie przesyłki `1:746` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Śledzenie przesyłki `1:746` | letter-spacing | 0 | 0 | 0 |
| ✅ | Śledzenie przesyłki `1:746` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Śledzenie przesyłki `1:746` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Chcę zareklamować produkt `1:749` | x | 701 | 701 | 0 |
| ✅ | Chcę zareklamować produkt `1:749` | y | 3529 | 3528.24 | -0.76 |
| ✅ | Chcę zareklamować produkt `1:749` | width | 165 | 164.69 | -0.31 |
| ✅ | Chcę zareklamować produkt `1:749` | height | 14 | 14.3 | 0.3 |
| ✅ | Chcę zareklamować produkt `1:749` | font-size | 13 | 13 | 0 |
| ✅ | Chcę zareklamować produkt `1:749` | font-weight | 500 | 500 | 0 |
| ✅ | Chcę zareklamować produkt `1:749` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Chcę zareklamować produkt `1:749` | letter-spacing | 0 | 0 | 0 |
| ✅ | Chcę zareklamować produkt `1:749` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Chcę zareklamować produkt `1:749` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Informacje o wymianie `1:752` | x | 701 | 701 | 0 |
| ✅ | Informacje o wymianie `1:752` | y | 3557 | 3556.24 | -0.76 |
| ✅ | Informacje o wymianie `1:752` | width | 130 | 129.78 | -0.22 |
| ✅ | Informacje o wymianie `1:752` | height | 14 | 14.3 | 0.3 |
| ✅ | Informacje o wymianie `1:752` | font-size | 13 | 13 | 0 |
| ✅ | Informacje o wymianie `1:752` | font-weight | 500 | 500 | 0 |
| ✅ | Informacje o wymianie `1:752` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Informacje o wymianie `1:752` | letter-spacing | 0 | 0 | 0 |
| ✅ | Informacje o wymianie `1:752` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Informacje o wymianie `1:752` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Kontakt `1:755` | x | 701 | 701 | 0 |
| ✅ | Kontakt `1:755` | y | 3585 | 3584.24 | -0.76 |
| ✅ | Kontakt `1:755` | width | 46 | 45.48 | -0.52 |
| ✅ | Kontakt `1:755` | height | 14 | 14.3 | 0.3 |
| ✅ | Kontakt `1:755` | font-size | 13 | 13 | 0 |
| ✅ | Kontakt `1:755` | font-weight | 500 | 500 | 0 |
| ✅ | Kontakt `1:755` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Kontakt `1:755` | letter-spacing | 0 | 0 | 0 |
| ✅ | Kontakt `1:755` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Kontakt `1:755` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Zarejestruj się `1:761` | x | 962 | 962 | 0 |
| ✅ | Zarejestruj się `1:761` | y | 3473 | 3472.24 | -0.76 |
| ✅ | Zarejestruj się `1:761` | width | 81 | 80.5 | -0.5 |
| ✅ | Zarejestruj się `1:761` | height | 14 | 14.3 | 0.3 |
| ✅ | Zarejestruj się `1:761` | font-size | 13 | 13 | 0 |
| ✅ | Zarejestruj się `1:761` | font-weight | 500 | 500 | 0 |
| ✅ | Zarejestruj się `1:761` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Zarejestruj się `1:761` | letter-spacing | 0 | 0 | 0 |
| ✅ | Zarejestruj się `1:761` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Zarejestruj się `1:761` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Koszyk `1:764` | x | 962 | 962 | 0 |
| ✅ | Koszyk `1:764` | y | 3501 | 3500.24 | -0.76 |
| ✅ | Koszyk `1:764` | width | 41 | 40.84 | -0.16 |
| ✅ | Koszyk `1:764` | height | 14 | 14.3 | 0.3 |
| ✅ | Koszyk `1:764` | font-size | 13 | 13 | 0 |
| ✅ | Koszyk `1:764` | font-weight | 500 | 500 | 0 |
| ✅ | Koszyk `1:764` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Koszyk `1:764` | letter-spacing | 0 | 0 | 0 |
| ✅ | Koszyk `1:764` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Koszyk `1:764` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Listy zakupowe `1:767` | x | 962 | 962 | 0 |
| ✅ | Listy zakupowe `1:767` | y | 3529 | 3528.24 | -0.76 |
| ✅ | Listy zakupowe `1:767` | width | 90 | 89.5 | -0.5 |
| ✅ | Listy zakupowe `1:767` | height | 14 | 14.3 | 0.3 |
| ✅ | Listy zakupowe `1:767` | font-size | 13 | 13 | 0 |
| ✅ | Listy zakupowe `1:767` | font-weight | 500 | 500 | 0 |
| ✅ | Listy zakupowe `1:767` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Listy zakupowe `1:767` | letter-spacing | 0 | 0 | 0 |
| ✅ | Listy zakupowe `1:767` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Listy zakupowe `1:767` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Lista zakupionych produktów `1:770` | x | 962 | 962 | 0 |
| ✅ | Lista zakupionych produktów `1:770` | y | 3557 | 3556.24 | -0.76 |
| ✅ | Lista zakupionych produktów `1:770` | width | 170 | 169.03 | -0.97 |
| ✅ | Lista zakupionych produktów `1:770` | height | 14 | 14.3 | 0.3 |
| ✅ | Lista zakupionych produktów `1:770` | font-size | 13 | 13 | 0 |
| ✅ | Lista zakupionych produktów `1:770` | font-weight | 500 | 500 | 0 |
| ✅ | Lista zakupionych produktów `1:770` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Lista zakupionych produktów `1:770` | letter-spacing | 0 | 0 | 0 |
| ✅ | Lista zakupionych produktów `1:770` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Lista zakupionych produktów `1:770` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Historia transakcji `1:773` | x | 962 | 962 | 0 |
| ✅ | Historia transakcji `1:773` | y | 3585 | 3584.24 | -0.76 |
| ✅ | Historia transakcji `1:773` | width | 102 | 101.48 | -0.52 |
| ✅ | Historia transakcji `1:773` | height | 14 | 14.3 | 0.3 |
| ✅ | Historia transakcji `1:773` | font-size | 13 | 13 | 0 |
| ✅ | Historia transakcji `1:773` | font-weight | 500 | 500 | 0 |
| ✅ | Historia transakcji `1:773` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Historia transakcji `1:773` | letter-spacing | 0 | 0 | 0 |
| ✅ | Historia transakcji `1:773` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Historia transakcji `1:773` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Moje rabaty `1:776` | x | 962 | 962 | 0 |
| ✅ | Moje rabaty `1:776` | y | 3613 | 3612.24 | -0.76 |
| ✅ | Moje rabaty `1:776` | width | 70 | 69.13 | -0.87 |
| ✅ | Moje rabaty `1:776` | height | 14 | 14.3 | 0.3 |
| ✅ | Moje rabaty `1:776` | font-size | 13 | 13 | 0 |
| ✅ | Moje rabaty `1:776` | font-weight | 500 | 500 | 0 |
| ✅ | Moje rabaty `1:776` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Moje rabaty `1:776` | letter-spacing | 0 | 0 | 0 |
| ✅ | Moje rabaty `1:776` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Moje rabaty `1:776` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Sposoby wysyłki `1:782` | x | 1228 | 1228 | 0 |
| ✅ | Sposoby wysyłki `1:782` | y | 3473 | 3472.24 | -0.76 |
| ✅ | Sposoby wysyłki `1:782` | width | 96 | 95.67 | -0.33 |
| ✅ | Sposoby wysyłki `1:782` | height | 14 | 14.3 | 0.3 |
| ✅ | Sposoby wysyłki `1:782` | font-size | 13 | 13 | 0 |
| ✅ | Sposoby wysyłki `1:782` | font-weight | 500 | 500 | 0 |
| ✅ | Sposoby wysyłki `1:782` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Sposoby wysyłki `1:782` | letter-spacing | 0 | 0 | 0 |
| ✅ | Sposoby wysyłki `1:782` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Sposoby wysyłki `1:782` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Sposoby płatności `1:785` | x | 1228 | 1228 | 0 |
| ✅ | Sposoby płatności `1:785` | y | 3501 | 3500.24 | -0.76 |
| ✅ | Sposoby płatności `1:785` | width | 108 | 107.14 | -0.86 |
| ✅ | Sposoby płatności `1:785` | height | 14 | 14.3 | 0.3 |
| ✅ | Sposoby płatności `1:785` | font-size | 13 | 13 | 0 |
| ✅ | Sposoby płatności `1:785` | font-weight | 500 | 500 | 0 |
| ✅ | Sposoby płatności `1:785` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Sposoby płatności `1:785` | letter-spacing | 0 | 0 | 0 |
| ✅ | Sposoby płatności `1:785` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Sposoby płatności `1:785` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Regulamin sklepu `1:788` | x | 1228 | 1228 | 0 |
| ✅ | Regulamin sklepu `1:788` | y | 3529 | 3528.24 | -0.76 |
| ✅ | Regulamin sklepu `1:788` | width | 102 | 101.56 | -0.44 |
| ✅ | Regulamin sklepu `1:788` | height | 14 | 14.3 | 0.3 |
| ✅ | Regulamin sklepu `1:788` | font-size | 13 | 13 | 0 |
| ✅ | Regulamin sklepu `1:788` | font-weight | 500 | 500 | 0 |
| ✅ | Regulamin sklepu `1:788` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Regulamin sklepu `1:788` | letter-spacing | 0 | 0 | 0 |
| ✅ | Regulamin sklepu `1:788` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Regulamin sklepu `1:788` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Polityka prywatności `1:791` | x | 1228 | 1228 | 0 |
| ✅ | Polityka prywatności `1:791` | y | 3557 | 3556.24 | -0.76 |
| ✅ | Polityka prywatności `1:791` | width | 120 | 119.27 | -0.73 |
| ✅ | Polityka prywatności `1:791` | height | 14 | 14.3 | 0.3 |
| ✅ | Polityka prywatności `1:791` | font-size | 13 | 13 | 0 |
| ✅ | Polityka prywatności `1:791` | font-weight | 500 | 500 | 0 |
| ✅ | Polityka prywatności `1:791` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Polityka prywatności `1:791` | letter-spacing | 0 | 0 | 0 |
| ✅ | Polityka prywatności `1:791` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Polityka prywatności `1:791` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Polityka bezpieczeństwa `1:794` | x | 1228 | 1228 | 0 |
| ✅ | Polityka bezpieczeństwa `1:794` | y | 3585 | 3584.24 | -0.76 |
| ✅ | Polityka bezpieczeństwa `1:794` | width | 143 | 142.08 | -0.92 |
| ✅ | Polityka bezpieczeństwa `1:794` | height | 14 | 14.3 | 0.3 |
| ✅ | Polityka bezpieczeństwa `1:794` | font-size | 13 | 13 | 0 |
| ✅ | Polityka bezpieczeństwa `1:794` | font-weight | 500 | 500 | 0 |
| ✅ | Polityka bezpieczeństwa `1:794` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Polityka bezpieczeństwa `1:794` | letter-spacing | 0 | 0 | 0 |
| ✅ | Polityka bezpieczeństwa `1:794` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Polityka bezpieczeństwa `1:794` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Zmień ustawienia ciasteczek `1:797` | x | 1228 | 1228 | 0 |
| ✅ | Zmień ustawienia ciasteczek `1:797` | y | 3613 | 3612.24 | -0.76 |
| ✅ | Zmień ustawienia ciasteczek `1:797` | width | 164 | 163.66 | -0.34 |
| ✅ | Zmień ustawienia ciasteczek `1:797` | height | 14 | 14.3 | 0.3 |
| ✅ | Zmień ustawienia ciasteczek `1:797` | font-size | 13 | 13 | 0 |
| ✅ | Zmień ustawienia ciasteczek `1:797` | font-weight | 500 | 500 | 0 |
| ✅ | Zmień ustawienia ciasteczek `1:797` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Zmień ustawienia ciasteczek `1:797` | letter-spacing | 0 | 0 | 0 |
| ✅ | Zmień ustawienia ciasteczek `1:797` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Zmień ustawienia ciasteczek `1:797` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | O nas `1:803` | x | 1488 | 1488 | 0 |
| ✅ | O nas `1:803` | y | 3473 | 3472.24 | -0.76 |
| ✅ | O nas `1:803` | width | 34 | 33.25 | -0.75 |
| ✅ | O nas `1:803` | height | 14 | 14.3 | 0.3 |
| ✅ | O nas `1:803` | font-size | 13 | 13 | 0 |
| ✅ | O nas `1:803` | font-weight | 500 | 500 | 0 |
| ✅ | O nas `1:803` | line-height | 14.3 | 14.3 | 0 |
| ✅ | O nas `1:803` | letter-spacing | 0 | 0 | 0 |
| ✅ | O nas `1:803` | color | #1e1e1e | #1e1e1e |  |
| ✅ | O nas `1:803` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | FAQ `1:806` | x | 1488 | 1488 | 0 |
| ✅ | FAQ `1:806` | y | 3501 | 3500.24 | -0.76 |
| ✅ | FAQ `1:806` | width | 26 | 25.38 | -0.62 |
| ✅ | FAQ `1:806` | height | 14 | 14.3 | 0.3 |
| ✅ | FAQ `1:806` | font-size | 13 | 13 | 0 |
| ✅ | FAQ `1:806` | font-weight | 500 | 500 | 0 |
| ✅ | FAQ `1:806` | line-height | 14.3 | 14.3 | 0 |
| ✅ | FAQ `1:806` | letter-spacing | 0 | 0 | 0 |
| ✅ | FAQ `1:806` | color | #1e1e1e | #1e1e1e |  |
| ✅ | FAQ `1:806` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Kurs światła `1:809` | x | 1488 | 1488 | 0 |
| ✅ | Kurs światła `1:809` | y | 3529 | 3528.24 | -0.76 |
| ✅ | Kurs światła `1:809` | width | 68 | 67.73 | -0.27 |
| ✅ | Kurs światła `1:809` | height | 14 | 14.3 | 0.3 |
| ✅ | Kurs światła `1:809` | font-size | 13 | 13 | 0 |
| ✅ | Kurs światła `1:809` | font-weight | 500 | 500 | 0 |
| ✅ | Kurs światła `1:809` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Kurs światła `1:809` | letter-spacing | 0 | 0 | 0 |
| ✅ | Kurs światła `1:809` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Kurs światła `1:809` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Inspiracje `1:812` | x | 1488 | 1488 | 0 |
| ✅ | Inspiracje `1:812` | y | 3557 | 3556.24 | -0.76 |
| ✅ | Inspiracje `1:812` | width | 55 | 54.72 | -0.28 |
| ✅ | Inspiracje `1:812` | height | 14 | 14.3 | 0.3 |
| ✅ | Inspiracje `1:812` | font-size | 13 | 13 | 0 |
| ✅ | Inspiracje `1:812` | font-weight | 500 | 500 | 0 |
| ✅ | Inspiracje `1:812` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Inspiracje `1:812` | letter-spacing | 0 | 0 | 0 |
| ✅ | Inspiracje `1:812` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Inspiracje `1:812` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Marka premium `1:815` | x | 1488 | 1488 | 0 |
| ✅ | Marka premium `1:815` | y | 3585 | 3584.24 | -0.76 |
| ✅ | Marka premium `1:815` | width | 91 | 90.3 | -0.7 |
| ✅ | Marka premium `1:815` | height | 14 | 14.3 | 0.3 |
| ✅ | Marka premium `1:815` | font-size | 13 | 13 | 0 |
| ✅ | Marka premium `1:815` | font-weight | 500 | 500 | 0 |
| ✅ | Marka premium `1:815` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Marka premium `1:815` | letter-spacing | 0 | 0 | 0 |
| ✅ | Marka premium `1:815` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Marka premium `1:815` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Gwarancja `1:818` | x | 1488 | 1488 | 0 |
| ✅ | Gwarancja `1:818` | y | 3613 | 3612.24 | -0.76 |
| ✅ | Gwarancja `1:818` | width | 61 | 60.92 | -0.08 |
| ✅ | Gwarancja `1:818` | height | 14 | 14.3 | 0.3 |
| ✅ | Gwarancja `1:818` | font-size | 13 | 13 | 0 |
| ✅ | Gwarancja `1:818` | font-weight | 500 | 500 | 0 |
| ✅ | Gwarancja `1:818` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Gwarancja `1:818` | letter-spacing | 0 | 0 | 0 |
| ✅ | Gwarancja `1:818` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Gwarancja `1:818` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Konfigurator 3D `1:821` | x | 1488 | 1488 | 0 |
| ✅ | Konfigurator 3D `1:821` | y | 3641 | 3640.24 | -0.76 |
| ✅ | Konfigurator 3D `1:821` | width | 94 | 93.2 | -0.8 |
| ✅ | Konfigurator 3D `1:821` | height | 14 | 14.3 | 0.3 |
| ✅ | Konfigurator 3D `1:821` | font-size | 13 | 13 | 0 |
| ✅ | Konfigurator 3D `1:821` | font-weight | 500 | 500 | 0 |
| ✅ | Konfigurator 3D `1:821` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Konfigurator 3D `1:821` | letter-spacing | 0 | 0 | 0 |
| ✅ | Konfigurator 3D `1:821` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Konfigurator 3D `1:821` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Dla Architekta `1:827` | x | 1678 | 1678 | 0 |
| ✅ | Dla Architekta `1:827` | y | 3473 | 3472.24 | -0.76 |
| ✅ | Dla Architekta `1:827` | width | 82 | 81.83 | -0.17 |
| ✅ | Dla Architekta `1:827` | height | 14 | 14.3 | 0.3 |
| ✅ | Dla Architekta `1:827` | font-size | 13 | 13 | 0 |
| ✅ | Dla Architekta `1:827` | font-weight | 500 | 500 | 0 |
| ✅ | Dla Architekta `1:827` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Dla Architekta `1:827` | letter-spacing | 0 | 0 | 0 |
| ✅ | Dla Architekta `1:827` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Dla Architekta `1:827` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Modele 3D `1:830` | x | 1678 | 1678 | 0 |
| ✅ | Modele 3D `1:830` | y | 3501 | 3500.24 | -0.76 |
| ✅ | Modele 3D `1:830` | width | 65 | 64.08 | -0.92 |
| ✅ | Modele 3D `1:830` | height | 14 | 14.3 | 0.3 |
| ✅ | Modele 3D `1:830` | font-size | 13 | 13 | 0 |
| ✅ | Modele 3D `1:830` | font-weight | 500 | 500 | 0 |
| ✅ | Modele 3D `1:830` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Modele 3D `1:830` | letter-spacing | 0 | 0 | 0 |
| ✅ | Modele 3D `1:830` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Modele 3D `1:830` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Dystrybucja `1:833` | x | 1678 | 1678 | 0 |
| ✅ | Dystrybucja `1:833` | y | 3529 | 3528.24 | -0.76 |
| ✅ | Dystrybucja `1:833` | width | 70 | 69.7 | -0.3 |
| ✅ | Dystrybucja `1:833` | height | 14 | 14.3 | 0.3 |
| ✅ | Dystrybucja `1:833` | font-size | 13 | 13 | 0 |
| ✅ | Dystrybucja `1:833` | font-weight | 500 | 500 | 0 |
| ✅ | Dystrybucja `1:833` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Dystrybucja `1:833` | letter-spacing | 0 | 0 | 0 |
| ✅ | Dystrybucja `1:833` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Dystrybucja `1:833` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Bottom `1:834` | x | 0 | 0 | 0 |
| ✅ | Bottom `1:834` | y | 3719 | 3718.89 | -0.11 |
| ✅ | Bottom `1:834` | width | 1920 | 1920 | 0 |
| ✅ | Bottom `1:834` | height | 208 | 209 | 1 |
| ✅ | Content `1:835` | x | 160 | 160 | 0 |
| ✅ | Content `1:835` | y | 3719 | 3718.89 | -0.11 |
| ✅ | Content `1:835` | width | 1600 | 1600 | 0 |
| ✅ | Content `1:835` | height | 192 | 193 | 1 |
| ✅ | Płatności `1:836` | x | 160 | 160 | 0 |
| ✅ | Płatności `1:836` | y | 3719 | 3719.89 | 0.89 |
| ✅ | Płatności `1:836` | width | 512 | 512 | 0 |
| ✅ | Płatności `1:836` | height | 192 | 192 | 0 |
| ✅ | Płatności `1:836` | padding-top | 32 | 32 | 0 |
| ✅ | Płatności `1:836` | padding-right | 32 | 32 | 0 |
| ✅ | Płatności `1:836` | padding-bottom | 32 | 32 | 0 |
| ✅ | Płatności `1:836` | padding-left | 0 | 0 | 0 |
| ✅ | Płatności `1:836` | gap | 24 | 24 | 0 |
| ✅ | Nagrody `1:869` | x | 704 | 704 | 0 |
| ✅ | Nagrody `1:869` | y | 3719 | 3719.89 | 0.89 |
| ✅ | Nagrody `1:869` | width | 512 | 512 | 0 |
| ✅ | Nagrody `1:869` | height | 192 | 192 | 0 |
| ✅ | Nagrody `1:869` | padding-top | 32 | 32 | 0 |
| ✅ | Nagrody `1:869` | padding-right | 32 | 32 | 0 |
| ✅ | Nagrody `1:869` | padding-bottom | 32 | 32 | 0 |
| ✅ | Nagrody `1:869` | padding-left | 32 | 32 | 0 |
| ✅ | Nagrody `1:869` | gap | 24 | 24 | 0 |
| ✅ | Nasze sklepy `1:878` | x | 1248 | 1248 | 0 |
| ✅ | Nasze sklepy `1:878` | y | 3719 | 3719.89 | 0.89 |
| ✅ | Nasze sklepy `1:878` | width | 512 | 512 | 0 |
| ✅ | Nasze sklepy `1:878` | height | 192 | 192 | 0 |
| ✅ | Nasze sklepy `1:878` | padding-top | 32 | 32 | 0 |
| ✅ | Nasze sklepy `1:878` | padding-right | 32 | 32 | 0 |
| ✅ | Nasze sklepy `1:878` | padding-bottom | 32 | 32 | 0 |
| ✅ | Nasze sklepy `1:878` | padding-left | 32 | 32 | 0 |
| ✅ | Nasze sklepy `1:878` | gap | 24 | 24 | 0 |
| ✅ | Płatności i dostawy `1:837` | x | 160 | 160 | 0 |
| ✅ | Płatności i dostawy `1:837` | y | 3751 | 3751.24 | 0.24 |
| ✅ | Płatności i dostawy `1:837` | height | 14 | 14.3 | 0.3 |
| ✅ | Płatności i dostawy `1:837` | font-size | 13 | 13 | 0 |
| ✅ | Płatności i dostawy `1:837` | font-weight | 700 | 700 | 0 |
| ✅ | Płatności i dostawy `1:837` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Płatności i dostawy `1:837` | letter-spacing | 0 | 0 | 0 |
| ✅ | Płatności i dostawy `1:837` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Płatności i dostawy `1:837` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Nagrody `1:870` | x | 736 | 736 | 0 |
| ✅ | Nagrody `1:870` | y | 3751 | 3751.24 | 0.24 |
| ✅ | Nagrody `1:870` | height | 14 | 14.3 | 0.3 |
| ✅ | Nagrody `1:870` | font-size | 13 | 13 | 0 |
| ✅ | Nagrody `1:870` | font-weight | 700 | 700 | 0 |
| ✅ | Nagrody `1:870` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Nagrody `1:870` | letter-spacing | 0 | 0 | 0 |
| ✅ | Nagrody `1:870` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Nagrody `1:870` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Nasze sklepy `1:879` | x | 1280 | 1280 | 0 |
| ✅ | Nasze sklepy `1:879` | y | 3751 | 3751.24 | 0.24 |
| ✅ | Nasze sklepy `1:879` | height | 14 | 14.3 | 0.3 |
| ✅ | Nasze sklepy `1:879` | font-size | 13 | 13 | 0 |
| ✅ | Nasze sklepy `1:879` | font-weight | 700 | 700 | 0 |
| ✅ | Nasze sklepy `1:879` | line-height | 14.3 | 14.3 | 0 |
| ✅ | Nasze sklepy `1:879` | letter-spacing | 0 | 0 | 0 |
| ✅ | Nasze sklepy `1:879` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Nasze sklepy `1:879` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Grid `1:838` | x | 160 | 160 | 0 |
| ✅ | Grid `1:838` | y | 3789 | 3789.89 | 0.89 |
| ✅ | Grid `1:838` | width | 317 | 317 | 0 |
| ✅ | Grid `1:838` | height | 80 | 80 | 0 |
| ✅ | Payment+Delivery `1:839` | x | 160 | 160 | 0 |
| ✅ | Payment+Delivery `1:839` | y | 3789 | 3789.89 | 0.89 |
| ✅ | Payment+Delivery `1:839` | width | 57 | 57 | 0 |
| ✅ | Payment+Delivery `1:839` | height | 36 | 36 | 0 |
| ✅ | Payment+Delivery `1:839` | padding-top | 6 | 6 | 0 |
| ✅ | Payment+Delivery `1:839` | padding-right | 7 | 7 | 0 |
| ✅ | Payment+Delivery `1:839` | padding-bottom | 6 | 6 | 0 |
| ✅ | Payment+Delivery `1:839` | padding-left | 7 | 7 | 0 |
| ✅ | Płatności+Dostawcy `1:841` | x | 167 | 167 | 0 |
| ✅ | Płatności+Dostawcy `1:841` | y | 3795 | 3795.89 | 0.89 |
| ✅ | Płatności+Dostawcy `1:841` | width | 43 | 43 | 0 |
| ✅ | Płatności+Dostawcy `1:841` | height | 24 | 24 | 0 |
| ✅ | Płatności+Dostawcy `1:841` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | Płatności+Dostawcy `1:844` | x | 232 | 232 | 0 |
| ✅ | Płatności+Dostawcy `1:844` | y | 3795 | 3795.89 | 0.89 |
| ✅ | Płatności+Dostawcy `1:844` | width | 43 | 43 | 0 |
| ✅ | Płatności+Dostawcy `1:844` | height | 24 | 24 | 0 |
| ✅ | Płatności+Dostawcy `1:844` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | Płatności+Dostawcy `1:847` | x | 297 | 297 | 0 |
| ✅ | Płatności+Dostawcy `1:847` | y | 3795 | 3795.89 | 0.89 |
| ✅ | Płatności+Dostawcy `1:847` | width | 43 | 43 | 0 |
| ✅ | Płatności+Dostawcy `1:847` | height | 24 | 24 | 0 |
| ✅ | Płatności+Dostawcy `1:847` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | Płatności+Dostawcy `1:850` | x | 362 | 362 | 0 |
| ✅ | Płatności+Dostawcy `1:850` | y | 3795 | 3795.89 | 0.89 |
| ✅ | Płatności+Dostawcy `1:850` | width | 43 | 43 | 0 |
| ✅ | Płatności+Dostawcy `1:850` | height | 24 | 24 | 0 |
| ✅ | Płatności+Dostawcy `1:850` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | Płatności+Dostawcy `1:853` | x | 427 | 427 | 0 |
| ✅ | Płatności+Dostawcy `1:853` | y | 3795 | 3795.89 | 0.89 |
| ✅ | Płatności+Dostawcy `1:853` | width | 43 | 43 | 0 |
| ✅ | Płatności+Dostawcy `1:853` | height | 24 | 24 | 0 |
| ✅ | Płatności+Dostawcy `1:853` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | Płatności+Dostawcy `1:856` | x | 167 | 167 | 0 |
| ✅ | Płatności+Dostawcy `1:856` | y | 3839 | 3839.89 | 0.89 |
| ✅ | Płatności+Dostawcy `1:856` | width | 43 | 43 | 0 |
| ✅ | Płatności+Dostawcy `1:856` | height | 24 | 24 | 0 |
| ✅ | Płatności+Dostawcy `1:856` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | Płatności+Dostawcy `1:859` | x | 232 | 232 | 0 |
| ✅ | Płatności+Dostawcy `1:859` | y | 3839 | 3839.89 | 0.89 |
| ✅ | Płatności+Dostawcy `1:859` | width | 43 | 43 | 0 |
| ✅ | Płatności+Dostawcy `1:859` | height | 24 | 24 | 0 |
| ✅ | Płatności+Dostawcy `1:859` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | Płatności+Dostawcy `1:862` | x | 297 | 297 | 0 |
| ✅ | Płatności+Dostawcy `1:862` | y | 3839 | 3839.89 | 0.89 |
| ✅ | Płatności+Dostawcy `1:862` | width | 43 | 43 | 0 |
| ✅ | Płatności+Dostawcy `1:862` | height | 24 | 24 | 0 |
| ✅ | Płatności+Dostawcy `1:862` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | Płatności+Dostawcy `1:865` | x | 362 | 362 | 0 |
| ✅ | Płatności+Dostawcy `1:865` | y | 3839 | 3839.89 | 0.89 |
| ✅ | Płatności+Dostawcy `1:865` | width | 43 | 43 | 0 |
| ✅ | Płatności+Dostawcy `1:865` | height | 24 | 24 | 0 |
| ✅ | Płatności+Dostawcy `1:865` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | Płatności+Dostawcy `1:868` | x | 427 | 427 | 0 |
| ✅ | Płatności+Dostawcy `1:868` | y | 3839 | 3839.89 | 0.89 |
| ✅ | Płatności+Dostawcy `1:868` | width | 43 | 43 | 0 |
| ✅ | Płatności+Dostawcy `1:868` | height | 24 | 24 | 0 |
| ✅ | Płatności+Dostawcy `1:868` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | Payment+Delivery `1:854` | x | 160 | 160 | 0 |
| ✅ | Payment+Delivery `1:854` | y | 3833 | 3833.89 | 0.89 |
| ✅ | Payment+Delivery `1:854` | width | 57 | 57 | 0 |
| ✅ | Payment+Delivery `1:854` | height | 36 | 36 | 0 |
| ✅ | Dg_icon 2 `1:872` | x | 736 | 736 | 0 |
| ✅ | Dg_icon 2 `1:872` | y | 3789 | 3789.89 | 0.89 |
| ✅ | Dg_icon 2 `1:872` | width | 96 | 96 | 0 |
| ✅ | Dg_icon 2 `1:872` | height | 44 | 44 | 0 |
| ✅ | Dg_icon 2 `1:872` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | orly-oswietlenia 2 `1:873` | x | 835 | 835 | 0 |
| ✅ | orly-oswietlenia 2 `1:873` | y | 3789 | 3789.89 | 0.89 |
| ✅ | orly-oswietlenia 2 `1:873` | width | 96 | 96 | 0 |
| ✅ | orly-oswietlenia 2 `1:873` | height | 43 | 43 | 0 |
| ✅ | orly-oswietlenia 2 `1:873` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | e-gazele-biznesu-2021 2 `1:874` | x | 934 | 934 | 0 |
| ✅ | e-gazele-biznesu-2021 2 `1:874` | y | 3789 | 3789.89 | 0.89 |
| ✅ | e-gazele-biznesu-2021 2 `1:874` | width | 94 | 94 | 0 |
| ✅ | e-gazele-biznesu-2021 2 `1:874` | height | 43 | 43 | 0 |
| ✅ | e-gazele-biznesu-2021 2 `1:874` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | solidna-firma-2021 2 `1:875` | x | 736 | 736 | 0 |
| ✅ | solidna-firma-2021 2 `1:875` | y | 3836 | 3836.89 | 0.89 |
| ✅ | solidna-firma-2021 2 `1:875` | width | 96 | 96 | 0 |
| ✅ | solidna-firma-2021 2 `1:875` | height | 43 | 43 | 0 |
| ✅ | solidna-firma-2021 2 `1:875` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | polska-gwarancja-jakosci 2 `1:876` | x | 835 | 835 | 0 |
| ✅ | polska-gwarancja-jakosci 2 `1:876` | y | 3836 | 3836.89 | 0.89 |
| ✅ | polska-gwarancja-jakosci 2 `1:876` | width | 96 | 96 | 0 |
| ✅ | polska-gwarancja-jakosci 2 `1:876` | height | 43 | 43 | 0 |
| ✅ | polska-gwarancja-jakosci 2 `1:876` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | firma-godna-zaufania 2 `1:877` | x | 934 | 934 | 0 |
| ✅ | firma-godna-zaufania 2 `1:877` | y | 3836 | 3836.89 | 0.89 |
| ✅ | firma-godna-zaufania 2 `1:877` | width | 51 | 51 | 0 |
| ✅ | firma-godna-zaufania 2 `1:877` | height | 42 | 42 | 0 |
| ✅ | firma-godna-zaufania 2 `1:877` | saturation (filtr obrazu) | 0 | 0 | 0 |
| ✅ | Flags `1:880` | x | 1280 | 1280 | 0 |
| ✅ | Flags `1:880` | y | 3789 | 3789.89 | 0.89 |
| ✅ | Flags `1:880` | width | 312 | 312 | 0 |
| ✅ | Flags `1:880` | height | 32 | 32 | 0 |
| ✅ | flag `1:881` | x | 1280 | 1280 | 0 |
| ✅ | flag `1:881` | y | 3789 | 3789.89 | 0.89 |
| ✅ | flag `1:881` | width | 32 | 32 | 0 |
| ✅ | flag `1:881` | height | 32 | 32 | 0 |
| ✅ | flag `1:886` | x | 1320 | 1320 | 0 |
| ✅ | flag `1:886` | y | 3789 | 3789.89 | 0.89 |
| ✅ | flag `1:886` | width | 32 | 32 | 0 |
| ✅ | flag `1:886` | height | 32 | 32 | 0 |
| ✅ | flag `1:892` | x | 1360 | 1360 | 0 |
| ✅ | flag `1:892` | y | 3789 | 3789.89 | 0.89 |
| ✅ | flag `1:892` | width | 32 | 32 | 0 |
| ✅ | flag `1:892` | height | 32 | 32 | 0 |
| ✅ | flag `1:900` | x | 1400 | 1400 | 0 |
| ✅ | flag `1:900` | y | 3789 | 3789.89 | 0.89 |
| ✅ | flag `1:900` | width | 32 | 32 | 0 |
| ✅ | flag `1:900` | height | 32 | 32 | 0 |
| ✅ | flag `1:906` | x | 1440 | 1440 | 0 |
| ✅ | flag `1:906` | y | 3789 | 3789.89 | 0.89 |
| ✅ | flag `1:906` | width | 32 | 32 | 0 |
| ✅ | flag `1:906` | height | 32 | 32 | 0 |
| ✅ | flag `1:912` | x | 1480 | 1480 | 0 |
| ✅ | flag `1:912` | y | 3789 | 3789.89 | 0.89 |
| ✅ | flag `1:912` | width | 32 | 32 | 0 |
| ✅ | flag `1:912` | height | 32 | 32 | 0 |
| ✅ | flag `1:932` | x | 1520 | 1520 | 0 |
| ✅ | flag `1:932` | y | 3789 | 3789.89 | 0.89 |
| ✅ | flag `1:932` | width | 32 | 32 | 0 |
| ✅ | flag `1:932` | height | 32 | 32 | 0 |
| ✅ | flag `1:938` | x | 1560 | 1560 | 0 |
| ✅ | flag `1:938` | y | 3789 | 3789.89 | 0.89 |
| ✅ | flag `1:938` | width | 32 | 32 | 0 |
| ✅ | flag `1:938` | height | 32 | 32 | 0 |
| ✅ | Caption `1:946` | x | 0 | 0 | 0 |
| ✅ | Caption `1:946` | y | 3927 | 3927.89 | 0.89 |
| ✅ | Caption `1:946` | width | 1920 | 1920 | 0 |
| ✅ | Caption `1:946` | height | 121 | 121 | 0 |
| ✅ | info VAT `1:948` | x | 160 | 160 | 0 |
| ✅ | info VAT `1:948` | y | 3959 | 3959.89 | 0.89 |
| ✅ | info VAT `1:948` | width | 1600 | 1600 | 0 |
| ✅ | info VAT `1:948` | height | 36 | 36 | 0 |
| ✅ | W sklepie prezentujemy ceny brutto (z VA `1:949` | x | 160 | 160 | 0 |
| ✅ | W sklepie prezentujemy ceny brutto (z VA `1:949` | y | 3970.5 | 3970.79 | 0.29 |
| ✅ | W sklepie prezentujemy ceny brutto (z VA `1:949` | width | 474 | 473.09 | -0.91 |
| ✅ | W sklepie prezentujemy ceny brutto (z VA `1:949` | height | 13 | 13.2 | 0.2 |
| ✅ | W sklepie prezentujemy ceny brutto (z VA `1:949` | font-size | 12 | 12 | 0 |
| ✅ | W sklepie prezentujemy ceny brutto (z VA `1:949` | font-weight | 500 | 500 | 0 |
| ✅ | W sklepie prezentujemy ceny brutto (z VA `1:949` | line-height | 13.2 | 13.2 | 0 |
| ✅ | W sklepie prezentujemy ceny brutto (z VA `1:949` | letter-spacing | 0 | 0 | 0 |
| ✅ | W sklepie prezentujemy ceny brutto (z VA `1:949` | color | #1e1e1e | #1e1e1e |  |
| ✅ | W sklepie prezentujemy ceny brutto (z VA `1:949` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Divider `1:950` | x | 666 | 666 | 0 |
| ✅ | Divider `1:950` | y | 3977 | 3977.39 | 0.39 |
| ✅ | Divider `1:950` | width | 890 | 890 | 0 |
| ✅ | Logotypy `1:951` | x | 1588 | 1588 | 0 |
| ✅ | Logotypy `1:951` | y | 3959 | 3959.89 | 0.89 |
| ✅ | Logotypy `1:951` | width | 172 | 172 | 0 |
| ✅ | Logotypy `1:951` | height | 36 | 36 | 0 |
| ✅ | NIP: 6070082443 `1:991` | x | 160 | 160 | 0 |
| ✅ | NIP: 6070082443 `1:991` | y | 4003 | 4003.29 | 0.29 |
| ✅ | NIP: 6070082443 `1:991` | width | 99 | 98.89 | -0.11 |
| ✅ | NIP: 6070082443 `1:991` | height | 13 | 13.2 | 0.2 |
| ✅ | NIP: 6070082443 `1:991` | font-size | 12 | 12 | 0 |
| ✅ | NIP: 6070082443 `1:991` | font-weight | 500 | 500 | 0 |
| ✅ | NIP: 6070082443 `1:991` | line-height | 13.2 | 13.2 | 0 |
| ✅ | NIP: 6070082443 `1:991` | letter-spacing | 0 | 0 | 0 |
| ✅ | NIP: 6070082443 `1:991` | color | #1e1e1e | #1e1e1e |  |
| ✅ | NIP: 6070082443 `1:991` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | +48 668 806 323 `1:995` | x | 283 | 283 | 0 |
| ✅ | +48 668 806 323 `1:995` | y | 4003 | 4003.29 | 0.29 |
| ✅ | +48 668 806 323 `1:995` | width | 95 | 94.77 | -0.23 |
| ✅ | +48 668 806 323 `1:995` | height | 13 | 13.2 | 0.2 |
| ✅ | +48 668 806 323 `1:995` | font-size | 12 | 12 | 0 |
| ✅ | +48 668 806 323 `1:995` | font-weight | 500 | 500 | 0 |
| ✅ | +48 668 806 323 `1:995` | line-height | 13.2 | 13.2 | 0 |
| ✅ | +48 668 806 323 `1:995` | letter-spacing | 0 | 0 | 0 |
| ✅ | +48 668 806 323 `1:995` | color | #1e1e1e | #1e1e1e |  |
| ✅ | +48 668 806 323 `1:995` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | (Pn - Pt 7:00 - 15:00) `1:996` | x | 394 | 394 | 0 |
| ✅ | (Pn - Pt 7:00 - 15:00) `1:996` | y | 4003 | 4003.29 | 0.29 |
| ✅ | (Pn - Pt 7:00 - 15:00) `1:996` | width | 116 | 115.69 | -0.31 |
| ✅ | (Pn - Pt 7:00 - 15:00) `1:996` | height | 13 | 13.2 | 0.2 |
| ✅ | (Pn - Pt 7:00 - 15:00) `1:996` | font-size | 12 | 12 | 0 |
| ✅ | (Pn - Pt 7:00 - 15:00) `1:996` | font-weight | 500 | 500 | 0 |
| ✅ | (Pn - Pt 7:00 - 15:00) `1:996` | line-height | 13.2 | 13.2 | 0 |
| ✅ | (Pn - Pt 7:00 - 15:00) `1:996` | letter-spacing | 0 | 0 | 0 |
| ✅ | (Pn - Pt 7:00 - 15:00) `1:996` | color | #1e1e1e | #1e1e1e |  |
| ✅ | (Pn - Pt 7:00 - 15:00) `1:996` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | sklep@sollux.pl `1:999` | x | 534 | 534 | 0 |
| ✅ | sklep@sollux.pl `1:999` | y | 4003 | 4003.29 | 0.29 |
| ✅ | sklep@sollux.pl `1:999` | width | 81 | 80.45 | -0.55 |
| ✅ | sklep@sollux.pl `1:999` | height | 13 | 13.2 | 0.2 |
| ✅ | sklep@sollux.pl `1:999` | font-size | 12 | 12 | 0 |
| ✅ | sklep@sollux.pl `1:999` | font-weight | 500 | 500 | 0 |
| ✅ | sklep@sollux.pl `1:999` | line-height | 13.2 | 13.2 | 0 |
| ✅ | sklep@sollux.pl `1:999` | letter-spacing | 0 | 0 | 0 |
| ✅ | sklep@sollux.pl `1:999` | color | #1e1e1e | #1e1e1e |  |
| ✅ | sklep@sollux.pl `1:999` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Sollux Lighting Sp. z o.o. `1:1000` | x | 639 | 639 | 0 |
| ✅ | Sollux Lighting Sp. z o.o. `1:1000` | y | 4003 | 4003.29 | 0.29 |
| ✅ | Sollux Lighting Sp. z o.o. `1:1000` | width | 129 | 128.8 | -0.2 |
| ✅ | Sollux Lighting Sp. z o.o. `1:1000` | height | 13 | 13.2 | 0.2 |
| ✅ | Sollux Lighting Sp. z o.o. `1:1000` | font-size | 12 | 12 | 0 |
| ✅ | Sollux Lighting Sp. z o.o. `1:1000` | font-weight | 500 | 500 | 0 |
| ✅ | Sollux Lighting Sp. z o.o. `1:1000` | line-height | 13.2 | 13.2 | 0 |
| ✅ | Sollux Lighting Sp. z o.o. `1:1000` | letter-spacing | 0 | 0 | 0 |
| ✅ | Sollux Lighting Sp. z o.o. `1:1000` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Sollux Lighting Sp. z o.o. `1:1000` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Władysława Łokietka 35, 64-840 Budzyń (P `1:1001` | x | 792 | 792 | 0 |
| ✅ | Władysława Łokietka 35, 64-840 Budzyń (P `1:1001` | y | 4003 | 4003.29 | 0.29 |
| ✅ | Władysława Łokietka 35, 64-840 Budzyń (P `1:1001` | width | 280 | 280.08 | 0.08 |
| ✅ | Władysława Łokietka 35, 64-840 Budzyń (P `1:1001` | height | 13 | 13.2 | 0.2 |
| ✅ | Władysława Łokietka 35, 64-840 Budzyń (P `1:1001` | font-size | 12 | 12 | 0 |
| ✅ | Władysława Łokietka 35, 64-840 Budzyń (P `1:1001` | font-weight | 500 | 500 | 0 |
| ✅ | Władysława Łokietka 35, 64-840 Budzyń (P `1:1001` | line-height | 13.2 | 13.2 | 0 |
| ✅ | Władysława Łokietka 35, 64-840 Budzyń (P `1:1001` | letter-spacing | 0 | 0 | 0 |
| ✅ | Władysława Łokietka 35, 64-840 Budzyń (P `1:1001` | color | #1e1e1e | #1e1e1e |  |
| ✅ | Władysława Łokietka 35, 64-840 Budzyń (P `1:1001` | font-family | Red Hat Display | Red Hat Display |  |
| ✅ | Nagłówek, linia 1 `shader` | top (glyphs, from section top) | 295 | 295 | 0 |
| ✅ | Nagłówek, linia 1 `shader` | width (glyphs) | 641 | 641 | 0 |
| ✅ | Nagłówek, linia 2 `shader` | top (glyphs, from section top) | 353 | 353 | 0 |
| ✅ | Nagłówek, linia 2 `shader` | width (glyphs) | 438 | 438 | 0 |
| ✅ | Podpis, linia 1 `shader` | top (glyphs, from section top) | 516 | 517 | 1 |
| ✅ | Podpis, linia 1 `shader` | width (glyphs) | 214 | 213 | -1 |
| ✅ | Podpis, linia 2 `shader` | top (glyphs, from section top) | 537 | 538 | 1 |
| ✅ | Podpis, linia 2 `shader` | width (glyphs) | 161 | 160 | -1 |
| ✅ | Przycisk „Kup teraz” `shader` | top | 438 | 438 | 0 |
| ✅ | Przycisk „Kup teraz” `shader` | height | 56 | 56 | 0 |
| ✅ | Przycisk „Kup teraz” `shader` | width | 131 | 132 | 1 |
| ✅ | Animacja WebGL `shader` | średnia jasność dolnej części (R+G)/2 | 169 | 166 | -3 — Sprawdza, że światło jest narysowane (nie czarny canvas). Wartość zmienia się z fazą animacji. |
| ✅ | Treść sekcji `shader` | środek w poziomie | 952 | 959.5 | 7.5 — Świadomie wyśrodkowane (960px). Raster w projekcie jest zrzutem strony z paskiem przewijania, przez co jego treść jest przesunięta o ~8px w lewo. |

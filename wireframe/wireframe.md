# Wireframe – domovská stránka (mobil)

**Projekt:** Family Organizer – rodinná nástenka
**Zariadenie:** bežný smartfón, šírka 390 px (iPhone 12–15 / Android ~ 360–412 px)
**Nástroj:** Figma (lo-fi wireframe + hi-fi návrh)

| Súbor | Obsah |
|---|---|
| `wireframe-mobil-prehlad.png` | lo-fi wireframe domovskej stránky, bloky 1–8 |
| `wireframe-anotacie.png` | popis blokov z Figmy |
| `wireframe-s-popisom.png` | wireframe a popis vedľa seba |
| `mobil-hifi-prehlad.png` | výsledný vizuálny návrh (hi-fi) |

![Wireframe s popisom](wireframe-s-popisom.png)

## Štruktúra stránky (zhora nadol)

> Pôvodný wireframe z Figmy (obrázok vyššie) mal bloky 3 a 7 zvlášť a blok 5 ako výdavky.
> Pri UX redizajne sa zlúčili a zjednodušili. Tabuľka popisuje **aktuálnu** implementáciu.

| # | Blok | Popis | Bootstrap komponenty |
|---|---|---|---|
| 1 | **Navigácia** | Logo / názov „Family Organizer“, prepínač svetlej/tmavej témy, upozornenia, avatar prihláseného člena (Môj profil, Členovia, Nastavenia, Režim nástenky, Prepnúť člena). Na mobile je 7 položiek menu pod hamburgerom. Názov položky vedie na stránku, šípka vedľa otvára podmenu. | `navbar`, `navbar-toggler`, `collapse`, `dropdown`, Bootstrap Icons |
| – | Pozdrav | „Ahoj, [meno]!“ a krátky podnadpis. | typografia |
| 2 | **Carousel** | 3 rotujúce snímky s fotkou a textom cez obrázok (rodinný výlet, dovolenka, víťaz týždňa). Hneď pod logom a menu. Na mobile sa skryje tlačidlo a dlhší text. | `carousel`, `carousel-caption`, `carousel-indicators` |
| 2b | **Rýchly prístup** | 6 dlaždíc s ikonou a živým údajom: Kalendár (počet akcií), Domáce práce (hotové úlohy), Nákupy, Škola a krúžky (nové oznamy), Galéria, Financie (zostatok mesiaca). | grid `row`/`col`, Bootstrap Icons |
| 3 | **Tento týždeň** (pôvodne bloky 3 + 7) | Riadok na člena: avatar s kruhom splnených úloh, meno, pruh %, počet hviezdičiek. Zoradené podľa hviezdičiek. | vlastný „ring“ + „rank-bar“, `list-unstyled` |
| 4 | **Najbližšie akcie** | 3 udalosti: dátum, názov, čas, miesto a farebný štítok člena. Po ťuknutí sa otvorí detail. | `modal` |
| 5 | **Rozpočet mesiaca** (pôvodne výdavky) | Minuté Kč z plánu, pruh čerpania so značkou dnešného dňa v mesiaci a slovné vyhodnotenie („držíme sa plánu“ / „míňame rýchlejšie“). | progress pruh, ikony |
| 6 | **Nákup** | Počet položiek na kúpenie a koľko je v košíku, odkaz na zoznam. | odkaz-karta |
| 7 | **Dnešné úlohy** | Úlohy rodiny na dnes; vlastné sa dajú označiť „Hotovo“, voľné „Beriem si“. | tlačidlá, toast |
| 7b | **Novinky zo školy a škôlky** | 3 posledné oznamy so štítkom člena. | `list-unstyled`, badge |
| 7c | **Z galérie** | 4 fotky s popisom, odkaz na galériu. | grid, obrázky |
| 8 | **Päta** | Motto, copyright. | `footer` |

Na mobile sú všetky bloky pod sebou na celú šírku, od 576 px sú bloky 5 a 6 vedľa seba.

## Responzívne správanie

| Šírka | Rozloženie |
|---|---|
| < 576 px (mobil) | 1 stĺpec, KPI 2 vedľa seba, 4 kruhy v jednom riadku, menu pod hamburgerom |
| 576–991 px (tablet) | rozpočet a nákup vedľa seba |
| ≥ 992 px (notebook) | mriežka 12 stĺpcov: tento týždeň 5 / akcie 4 / rozpočet + nákup 3; od 1200 px menu viditeľné celé |

## Farby a pravidlá (design tokens)

- Pozadie navy `#3a539b`, karty `#2e4485`, lišta `#1b2a5c`, text `#f3f6ff`
- Každý člen má svoju farbu: Daška koralová, Vláďa fialová, Riško žltá, Samík mätová
- Akcia (tlačidlá) modrá `#6b9bff`, text na svetlých farbách tmavomodrý `#0f1d47`
- Písmo Nunito, ovládacie prvky vysoké min. 44 px

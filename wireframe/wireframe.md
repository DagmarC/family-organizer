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

| # | Blok | Popis | Bootstrap komponenty |
|---|---|---|---|
| 1 | **Navigácia** | Logo / názov „Family Organizer“, ikona upozornení, avatar prihláseného člena (menu Môj profil, Členovia, Nastavenia, Prepnúť člena). Na mobile je 7 položiek menu skrytých pod hamburgerom. | `navbar`, `navbar-toggler`, `collapse`, `dropdown`, Bootstrap Icons |
| – | Pozdrav | „Dobrý deň, [meno]“ a krátky podnadpis (pridané pri implementácii, aby bolo jasné, kto je prihlásený). | typografia |
| 2 | **Carousel** | 3 rotujúce snímky s fotkou a textom cez obrázok (najbližšia rodinná akcia, nákup, víťaz týždňa). Hneď pod logom a menu, ako vyžaduje zadanie. Na mobile sa skryje tlačidlo a dlhší text, ostane štítok, nadpis a dátum. | `carousel`, `carousel-caption`, `carousel-indicators` |
| 3 | **Úlohy tento týždeň** | 4 kruhové ukazovatele, jeden na člena, s % splnených domácich prác. Farba kruhu = farba člena. | `card`/widget, vlastný CSS „ring“ |
| 4 | **Najbližšie akcie** | 3 udalosti: dátum (deň + skratka dňa), názov, čas, miesto a farebný štítok člena. Po ťuknutí sa otvorí detail. | `list-unstyled`, `modal` |
| 5 | **Výdavky mesiaca** | Suma v Kč a trend oproti minulému mesiacu (▲/▼ %). | widget, `badge` |
| 6 | **Nákup** | Počet položiek, ktoré treba kúpiť, a koľko je už v košíku; odkaz na zoznam. | widget, odkaz |
| 7 | **Rebríček** | Hviezdičky týždňa: avatar, meno, pruh a počet ★, zoradené od najlepšieho. | vlastný „rank-bar“ |
| 8 | **Päta** | Motto, copyright, odkaz na pomoc. | `footer` |

Bloky 5 a 6 sú na mobile vedľa seba (2 stĺpce), ostatné sú na celú šírku.

## Responzívne správanie

| Šírka | Rozloženie |
|---|---|
| < 576 px (mobil) | 1 stĺpec, KPI 2 vedľa seba, 4 kruhy v jednom riadku, menu pod hamburgerom |
| 768–991 px (tablet) | pribudne graf výdavkov a karta „Malé víťazstvá“ |
| ≥ 992 px (notebook) | mriežka 12 stĺpcov: úlohy 5 / akcie 4 / KPI 3, druhý riadok rebríček 4 / graf 5 / víťazstvá 3; menu viditeľné celé |

## Farby a pravidlá (design tokens)

- Pozadie navy `#3a539b`, karty `#2e4485`, lišta `#1b2a5c`, text `#f3f6ff`
- Každý člen má svoju farbu: Daška koralová, Vláďa fialová, Riško žltá, Samík mätová
- Akcia (tlačidlá) modrá `#6b9bff`, text na svetlých farbách tmavomodrý `#0f1d47`
- Písmo Nunito, ovládacie prvky vysoké min. 44 px

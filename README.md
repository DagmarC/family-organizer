# Family Organizer

Rodinná nástenka pre štvorčlennú domácnosť: kalendár akcií, domáce práce s hviezdičkami pre deti, nákupný zoznam, škola a krúžky, galéria a rodinné financie v českých korunách.

Semestrálny projekt – responzívny web v **Bootstrap 5.3**.

**Online:** https://dagmarc.github.io/family-organizer/ (adresa je aj v `url.txt`)

## Stránky (7 položiek menu + 2 mimo menu)

| Stránka | Súbor | Hlavný obsah |
|---|---|---|
| Prehľad | `index.html` | carousel, tento týždeň (úlohy + hviezdičky), najbližšie akcie, rozpočet mesiaca, nákup |
| Kalendár | `kalendar.html` | mesiac / týždeň / agenda (FullCalendar), filter členov, detail v modale, pridanie udalosti (offcanvas) |
| Domáce práce | `domace-prace.html` | 3 záložky: rozpis týždňa, body a odmeny, história (graf) |
| Nákupy | `nakupy.html` | zoznam s odškrtávaním, obľúbené položky, jedálniček, tlač |
| Škola a krúžky | `skola.html` | 4 záložky (člen), oznamy v accordione, rozvrh krúžkov |
| Galéria | `galeria.html` | filter albumov, zväčšenie fotky v modale s listovaním |
| Financie | `financie.html` | KPI, príjmy a výdavky po mesiacoch, donut top 4 kategórií, rozpočet, **DataTable s 81 transakciami**, export CSV |
| Môj profil | `profil.html` | **formulár so 14 poľami** a validáciou, členovia, nastavenia (z menu avatara) |
| Režim nástenky | `nastenka.html` | zobrazenie pre tablet na chladničke |

## Splnenie zadania

| Požiadavka | Kde |
|---|---|
| Logo / názov projektu hore | `.navbar-brand` „Family Organizer“ na každej stránke |
| 5–7 položiek menu so skutočným obsahom | 7 položiek s ikonami, 5 z nich s rozbaľovacím menu |
| Carousel pod logom a menu, text cez obrázky | `index.html`, 3 snímky |
| Breadcrumb | všetky podstránky (Prehľad / …) |
| Komplexný formulár (≥ 10 polí, text, radio, checkbox, select, textarea, Uložiť, input group, tipy) | `profil.html`, 14 polí, 3 input groups, 9 tipov `form-text`, validácia |
| Tabuľka DataTable ≥ 50 záznamov, stránkovanie, triedenie, vyhľadávanie | `financie.html`, 81 transakcií |
| Rôzne štýly tlačidiel a odkazov, ikony v menu a tlačidlách | primary, outline, success, danger, link, sm/lg, Bootstrap Icons |
| Modal s detailom | detail akcie (Prehľad, Kalendár), fotka (Galéria), platba, nová úloha, potvrdenie |
| Aspoň 3 záložky | `domace-prace.html` (3), `skola.html` (4) |
| Ďalšie komponenty | dropdown, offcanvas, accordion, toast, tooltip, scrollspy, progress, badge, list group, button group, form switch |
| Wireframe mobilnej domovskej stránky + popis | priečinok `wireframe/` |
| Svetlá a tmavá téma | prepínač v lište (slnko / mesiac), Môj profil → Nastavenia; predvolene podľa systému |
| URL projektu | `url.txt` |

Overenie: automatický test (Playwright) skontroloval všetky požiadavky, 0 chýb v konzole, žiadne vodorovné pretečenie na 390 px a 1440 px, axe-core WCAG 2 A/AA bez porušení, HTML validné (html-validate).

## Rozšírenia

1. Rozdeľovanie domácich prác: „Beriem si“ → „Hotovo“, automatické rozdelenie voľných úloh
2. Gamifikácia pre deti: hviezdičky, rebríček, odmeny
3. Prepínač člena: celý web sa prefarbí podľa člena (menu avatara)
5. Režim nástenky pre tablet
6. Grafy (Chart.js)
7. Kalendár (FullCalendar, slovenská lokalizácia)

## Technológie

- Bootstrap 5.3.3, Bootstrap Icons 1.11.3 (CDN s kontrolou integrity – SRI)
- DataTables 2.1.8 (Bootstrap 5 štýl), Chart.js 4.4.4, FullCalendar 6.1.15
- Vlastná téma `css/theme.css`: tokeny base → semantic → component, farba člena cez `data-member`
- Čistý JavaScript bez buildovacích nástrojov; stav (profil, úlohy, nákup, platby) sa ukladá do `localStorage`

## Štruktúra

```
index.html … nastenka.html   stránky
css/theme.css                téma a komponenty
js/data.js                   demo dáta (DemoAdapter) – neskôr nahradí API banky / škôlky
js/app.js                    spoločné jadro (člen, formátovanie Kč, úlohy, akcie, toasty)
js/<stránka>.js              logika jednotlivých stránok
img/                         obrázky (carousel, galéria, favicon)
wireframe/                   wireframe z Figmy + popis štruktúry
_build/                      zdroj stránok: spoločné menu a päta sa skladajú skriptom build.py
```

Menu, hlavička a päta sú spoločné pre všetky stránky. Ak ich treba zmeniť, uprav `_build/build.py` (alebo obsah v `_build/pages/`) a spusti `python3 _build/build.py`.

## Spustenie

Stačí otvoriť `index.html` v prehliadači (potrebný je internet kvôli CDN). Alebo lokálny server: `python3 -m http.server` a otvoriť http://localhost:8000.

## Poznámky

- Všetky dáta sú vymyslené (demo). Dátum „dnes“ je v demo dátach pevne 18. 6. 2026, aby k sebe sedeli akcie, úlohy aj transakcie.
- Fotky sú z [Pexels](https://www.pexels.com/license/) (bezplatná licencia, použitie na webe povolené), orezané a zmenšené:
  Luke Miller (lesná cesta), ayyeee ayyeee (pláž), FreeStockPro (prechádzka), Quang Nguyen Vinh (hory), Pexels foto ID 8653916 (chodník).
- Obnovenie demo dát: Môj profil → Nastavenia → Obnoviť demo dáta.
- Stav pred UX redizajnom je zálohovaný vo vetve `zaloha-pred-redizajnom`. Redizajn je rozdelený do commitov A–D, každý sa dá vrátiť samostatne (`git revert <commit>`).

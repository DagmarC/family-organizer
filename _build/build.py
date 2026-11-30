"""Zostaví statické HTML stránky zo spoločných častí (menu, hlavička, päta).
Výstup sú obyčajné .html súbory – fungujú z disku aj na GitHub Pages."""
import pathlib

SRC = pathlib.Path(__file__).parent / "pages"
OUT = pathlib.Path(__file__).resolve().parent.parent  # koreň webu

CDN = {
    "bootstrap_css": '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">',
    "icons_css": '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" integrity="sha384-XGjxtQfXaH2tnPFa9x+ruJTuLE3Aa6LhHSWRr1XeTyhezb4abCG4ccI5AkVDxqC+" crossorigin="anonymous">',
    "dt_css": '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/datatables.net-bs5@2.1.8/css/dataTables.bootstrap5.min.css" integrity="sha384-3ptzuE+Rcpo/oIGgcQ40Oz3iGZ2GxGeQ/RZEyYncPivDl3lFBCI4eiS7PZAghYuS" crossorigin="anonymous">',
    "bootstrap_js": '<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>',
    "chart_js": '<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.js" integrity="sha384-G436+Z2nlA8+PNoeRvWdxKbvOf8E/y+lYxqht2iBwNHTQDV5CJr3+AGVj8fGZi5t" crossorigin="anonymous"></script>',
    "jquery_js": '<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js" integrity="sha384-1H217gwSVyLSIfaLxHbE7dRb3v4mYCKbpQvzx0cegeju1MVsGrX5xXxAvs/HgeFs" crossorigin="anonymous"></script>',
    "dt_js": '<script src="https://cdn.jsdelivr.net/npm/datatables.net@2.1.8/js/dataTables.min.js" integrity="sha384-MgwUq0TVErv5Lkj/jIAgQpC+iUIqwhwXxJMfrZQVAOhr++1MR02yXH8aXdPc3fk0" crossorigin="anonymous"></script>\n'
             '<script src="https://cdn.jsdelivr.net/npm/datatables.net-bs5@2.1.8/js/dataTables.bootstrap5.min.js" integrity="sha384-G85lmdZCo2WkHaZ8U1ZceHekzKcg37sFrs4St2+u/r2UtfvSDQmQrkMsEx4Cgv/W" crossorigin="anonymous"></script>',
    "fc_js": '<script src="https://cdn.jsdelivr.net/npm/fullcalendar@6.1.15/index.global.min.js" integrity="sha384-B1OFx8Gy9GjPu8UbUyXbGQpzll9ubAUQ9agInFJ8NnD7nYG1u/CLR+Sqr5yifl4q" crossorigin="anonymous"></script>\n'
             '<script src="https://cdn.jsdelivr.net/npm/@fullcalendar/core@6.1.15/locales/sk.global.min.js" integrity="sha384-hbKCb1PIGjT1y6JcdkI3a13fOoP4NXhdBX5t4xHf09i7iRZkeIRsHAJgwf526TTR" crossorigin="anonymous"></script>',
}

NAV = [
    ("prehlad", "index.html", "bi-house", "Prehľad", None),
    ("kalendar", "kalendar.html", "bi-calendar-event", "Kalendár",
     [("kalendar.html", "Mesiac"), ("kalendar.html#tyzden", "Týždeň"), ("kalendar.html#agenda", "Agenda")]),
    ("prace", "domace-prace.html", "bi-check2-square", "Domáce práce",
     [("domace-prace.html", "Rozpis týždňa"), ("domace-prace.html#body", "Body a odmeny"), ("domace-prace.html#historia", "História")]),
    ("nakupy", "nakupy.html", "bi-cart", "Nákupy",
     [("nakupy.html", "Aktuálny zoznam"), ("nakupy.html#jedalnicek", "Jedálniček na týždeň"), ("nakupy.html#oblubene", "Obľúbené položky")]),
    ("skola", "skola.html", "bi-backpack", "Škola a krúžky",
     [("skola.html", "Oznamy"), ("skola.html#kruzky", "Krúžky a rozvrh"), ("galeria.html#skolka", "Fotky zo škôlky")]),
    ("galeria", "galeria.html", "bi-images", "Galéria", None),
    ("financie", "financie.html", "bi-wallet2", "Financie",
     [("financie.html", "Prehľad a transakcie"), ("financie.html#rozpocet", "Rozpočet"), ("financie.html#grafy", "Grafy")]),
]

PAGES = [
    dict(file="index.html", title="Prehľad", nav="prehlad", crumb=None, libs=["chart"], js="prehlad.js",
         desc="Rodinná nástenka – úlohy, akcie, nákupy a výdavky na jednom mieste."),
    dict(file="kalendar.html", title="Kalendár", nav="kalendar", crumb="Kalendár", libs=["fc"], js="kalendar.js",
         desc="Spoločný rodinný kalendár s akciami všetkých členov."),
    dict(file="domace-prace.html", title="Domáce práce", nav="prace", crumb="Domáce práce", libs=["chart"], js="domace-prace.js",
         desc="Týždenný rozpis domácich prác, hviezdičky a odmeny."),
    dict(file="nakupy.html", title="Nákupy", nav="nakupy", crumb="Nákupy", libs=[], js="nakupy.js",
         desc="Spoločný nákupný zoznam a jedálniček na týždeň."),
    dict(file="skola.html", title="Škola a krúžky", nav="skola", crumb="Škola a krúžky", libs=[], js="skola.js",
         desc="Oznamy zo školy a škôlky, krúžky a rozvrh."),
    dict(file="galeria.html", title="Galéria", nav="galeria", crumb="Galéria", libs=[], js="galeria.js",
         desc="Rodinné fotky z výletov, škôlky a domova."),
    dict(file="financie.html", title="Financie", nav="financie", crumb="Financie", libs=["chart", "dt"], js="financie.js",
         desc="Rodinný rozpočet, príjmy, výdavky a transakcie v českých korunách."),
    dict(file="profil.html", title="Môj profil", nav=None, crumb="Môj profil", libs=[], js="profil.js",
         desc="Profil člena domácnosti, členovia a nastavenia."),
    dict(file="nastenka.html", title="Režim nástenky", nav=None, crumb=None, libs=[], js="nastenka.js", kiosk=True,
         desc="Režim nástenky pre tablet na chladničke."),
]


def nav_html(active):
    items = []
    for key, href, icon, label, sub in NAV:
        is_active = key == active
        if sub:
            dd = "\n".join(f'            <li><a class="dropdown-item" href="{h}">{t}</a></li>' for h, t in sub)
            items.append(f'''        <li class="nav-item dropdown nav-split">
          <a class="nav-link{' active' if is_active else ''}" href="{href}"{' aria-current="page"' if is_active else ''}><i class="bi {icon}" aria-hidden="true"></i>{label}</a>
          <button class="nav-link dropdown-toggle dropdown-toggle-split" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Podmenu: {label}"></button>
          <ul class="dropdown-menu">
{dd}
          </ul>
        </li>''')
        else:
            items.append(f'        <li class="nav-item"><a class="nav-link{" active" if is_active else ""}" href="{href}"{" aria-current=\"page\"" if is_active else ""}><i class="bi {icon}" aria-hidden="true"></i>{label}</a></li>')
    members = "\n".join(
        f'          <li><button class="dropdown-item" type="button" data-switch-member="{mid}" aria-pressed="false"><span class="avatar avatar-sm avatar-outline" data-member="{mid}" aria-hidden="true">{name[0]}</span>{name}</button></li>'
        for mid, name in (("daska", "Daška"), ("vlada", "Vláďa"), ("risko", "Riško"), ("samik", "Samík")))
    return f'''<nav class="navbar navbar-expand-xl sticky-top" aria-label="Hlavná navigácia">
  <div class="container-xxl">
    <a class="navbar-brand brand-logo" href="index.html">Family Organizer <span class="dot" aria-hidden="true">•</span></a>

    <div class="d-flex align-items-center gap-1 order-xl-last ms-auto ms-xl-3">
      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Otvoriť menu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <button type="button" class="icon-btn theme-toggle" id="themeToggle" aria-label="Prepnúť tému" data-bs-toggle="tooltip" data-bs-title="Svetlá / tmavá téma"><i class="bi bi-moon-stars" aria-hidden="true"></i><i class="bi bi-sun" aria-hidden="true"></i></button>
      <a class="icon-btn d-none d-sm-inline-grid" href="nastenka.html" aria-label="Režim nástenky" data-bs-toggle="tooltip" data-bs-title="Režim nástenky pre tablet"><i class="bi bi-display" aria-hidden="true"></i></a>
      <a class="icon-btn" href="skola.html" aria-label="Upozornenia: 2 nové oznamy" data-bs-toggle="tooltip" data-bs-title="2 nové oznamy zo školy"><i class="bi bi-bell" aria-hidden="true"></i></a>
      <div class="dropdown">
        <button class="avatar-btn dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Môj účet a prepnutie člena">
          <span class="avatar" data-me-initial>D</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end">
          <li><h2 class="dropdown-header h6">Prihlásený člen: <span data-me-name>Daška</span></h2></li>
          <li><a class="dropdown-item" href="profil.html"><i class="bi bi-person" aria-hidden="true"></i>Môj profil</a></li>
          <li><a class="dropdown-item" href="profil.html#clenovia"><i class="bi bi-people" aria-hidden="true"></i>Členovia</a></li>
          <li><a class="dropdown-item" href="profil.html#nastavenia"><i class="bi bi-gear" aria-hidden="true"></i>Nastavenia</a></li>
          <li><a class="dropdown-item" href="nastenka.html"><i class="bi bi-tablet-landscape" aria-hidden="true"></i>Režim nástenky</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><h2 class="dropdown-header h6"><i class="bi bi-arrow-left-right" aria-hidden="true"></i> Prepnúť člena</h2></li>
{members}
        </ul>
      </div>
    </div>

    <div class="collapse navbar-collapse" id="mainNav">
      <ul class="navbar-nav ms-xl-3">
{chr(10).join(items)}
      </ul>
    </div>
  </div>
</nav>'''


def page(cfg):
    body = (SRC / cfg["file"]).read_text(encoding="utf-8")
    libs = cfg["libs"]
    head_libs = CDN["dt_css"] if "dt" in libs else ""
    scripts = [CDN["bootstrap_js"]]
    if "chart" in libs:
        scripts.append(CDN["chart_js"])
    if "dt" in libs:
        scripts += [CDN["jquery_js"], CDN["dt_js"]]
    if "fc" in libs:
        scripts.append(CDN["fc_js"])
    scripts += ['<script src="js/data.js"></script>', '<script src="js/app.js"></script>']
    if "chart" in libs:
        scripts.append('<script src="js/chart-theme.js"></script>')
    scripts.append(f'<script src="js/{cfg["js"]}"></script>')

    crumb = ""
    if cfg.get("crumb"):
        crumb = f'''  <nav aria-label="Navigačná cesta" class="mb-2">
    <ol class="breadcrumb mb-0">
      <li class="breadcrumb-item"><a href="index.html"><i class="bi bi-house" aria-hidden="true"></i> Prehľad</a></li>
      <li class="breadcrumb-item active" aria-current="page">{cfg["crumb"]}</li>
    </ol>
  </nav>
'''
    kiosk = cfg.get("kiosk")
    nav = "" if kiosk else nav_html(cfg["nav"])
    footer = "" if kiosk else '''<footer class="site-footer">
  <div class="container-xxl d-flex flex-wrap justify-content-between gap-2">
    <span>Family Organizer · Náš domov, náš tím.</span>
    <span>© <span data-year>2026</span> Family Organizer · semestrálny projekt · demo dáta</span>
  </div>
</footer>'''
    main_open = '<main id="obsah" class="kiosk-main">' if kiosk else '<main id="obsah" class="container-xxl py-4">'
    return f'''<!DOCTYPE html>
<html lang="sk" data-bs-theme="dark" data-member="daska">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{cfg["title"]} · Family Organizer</title>
  <meta name="description" content="{cfg["desc"]}">
  <meta name="theme-color" content="#1b2a5c">
  <meta name="color-scheme" content="dark light">
  <script>
    /* téma pred vykreslením (bez preblikutia): uložená voľba, inak podľa systému */
    (function () {{
      var t = "auto";
      try {{ t = JSON.parse(localStorage.getItem("fo-theme")) || "auto"; }} catch (e) {{}}
      if (t === "auto") t = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
      document.documentElement.setAttribute("data-bs-theme", t);
    }})();
  </script>
  <link rel="icon" href="img/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&amp;display=swap">
  {CDN["bootstrap_css"]}
  {CDN["icons_css"]}
  {head_libs}
  <link rel="stylesheet" href="css/theme.css">
</head>
<body{' class="kiosk"' if kiosk else ''}>
<a class="visually-hidden-focusable skip-link" href="#obsah">Preskočiť na obsah</a>
{nav}

{main_open}
{crumb}{body}
</main>

{footer}
<div id="toastArea" class="toast-container position-fixed bottom-0 end-0 p-3"></div>

{chr(10).join(scripts)}
</body>
</html>
'''


def bust_cache(html):
    """Pridá ?v=<hash> k lokálnym CSS/JS, aby prehliadač po zmene nepoužil starú verziu z cache."""
    import hashlib, re
    def ver(m):
        path = OUT / m.group(2)
        h = hashlib.md5(path.read_bytes()).hexdigest()[:8] if path.exists() else "0"
        return f'{m.group(1)}="{m.group(2)}?v={h}"'
    return re.sub(r'(href|src)="((?:css|js)/[^"?]+\.(?:css|js))"', ver, html)


if __name__ == "__main__":
    import sys
    only = sys.argv[1:]
    for cfg in PAGES:
        if only and cfg["file"] not in only:
            continue
        if not (SRC / cfg["file"]).exists():
            print("chýba", cfg["file"])
            continue
        (OUT / cfg["file"]).write_text(bust_cache(page(cfg)), encoding="utf-8")
        print("ok", cfg["file"])

// Family Organizer – DEMO dáta (DemoAdapter).
// Všetko je vymyslené. Neskôr ich nahradí BankAdapter / SchoolAdapter;
// tvar objektov zostáva rovnaký, takže stránky sa meniť nebudú.
window.FO_DATA = {
  // Pevný "dnešok", aby k sebe sedeli akcie, úlohy aj transakcie.
  demoToday: "2026-06-18",
  currency: "CZK",

  members: {
    daska: { name: "Daška", role: "dospelý", color: "Koralová" },
    vlada: { name: "Vláďa", role: "dospelý", color: "Fialová" },
    risko: { name: "Riško", role: "dieťa", color: "Žltá" },
    samik: { name: "Samík", role: "dieťa", color: "Mätová" }
  },

  /* ---------- Kalendár ----------
     weekly: opakované akcie (dow: 1 = pondelok … 7 = nedeľa)
     events: jednorazové akcie */
  weekly: [
    { dow: 2, time: "16:00", end: "16:45", title: "Klavír", place: "ZUŠ", member: "risko" },
    { dow: 4, time: "16:30", end: "17:30", title: "Plávanie", place: "Mestská plaváreň", member: "samik" },
    { dow: 3, time: "18:00", end: "19:30", title: "Keramika", place: "Kultúrny dom", member: "daska" }
  ],
  events: [
    { date: "2026-06-06", time: "09:00", end: "15:00", title: "Výlet na bicykloch", place: "Cyklotrasa pri rieke", member: "all", note: "Skontrolovať pumpu a prilby." },
    { date: "2026-06-12", time: "17:00", end: "18:00", title: "Besiedka v škôlke", place: "Materská škola", member: "samik", note: "Samík recituje básničku o slniečku." },
    { date: "2026-06-17", time: "15:00", end: "15:30", title: "Zubár", place: "Zubná ambulancia", member: "daska", note: "Kontrola, vziať kartičku poisťovne." },
    { date: "2026-06-19", time: "17:00", end: "18:30", title: "Rodičovské združenie", place: "Základná škola", member: "vlada", note: "Triedna učiteľka chce prebrať výlet na konci roka." },
    { date: "2026-06-20", time: "09:00", end: "16:00", title: "Rodinný výlet", place: "Hrad Devín", member: "all", note: "Zbalíme si desiatu, vodu a pršiplášte. Stretávame sa o 8:45 pri aute." },
    { date: "2026-06-24", time: "10:00", end: "11:00", title: "Fotografovanie v škole", place: "Základná škola", member: "risko", note: "Biele tričko." },
    { date: "2026-06-27", time: "14:00", end: "18:00", title: "Narodeninová oslava", place: "Záhrada u babky", member: "all", note: "Darček je kúpený, treba ho zabaliť." },
    { date: "2026-07-18", time: "06:00", end: "20:00", title: "Odchod na dovolenku k moru", place: "Doma", member: "all", note: "18. – 25. júla. Plavky, krémy, nafukovacie koleso a dobrá nálada." }
  ],

  /* ---------- Domáce práce ----------
     days: dni v týždni (1–7), owner: predvolený človek, stars: odmena */
  chores: [
    { id: "riad", icon: "🍽️", name: "Umyť riad", stars: 2, days: [1, 2, 3, 4, 5, 6, 7], owner: "daska" },
    { id: "smeti", icon: "🗑️", name: "Vyniesť smeti", stars: 2, days: [1, 4], owner: "vlada" },
    { id: "kvety", icon: "🪴", name: "Poliať kvety", stars: 2, days: [1, 4, 7], owner: "risko" },
    { id: "postel", icon: "🛏️", name: "Ustlať posteľ", stars: 1, days: [1, 2, 3, 4, 5], owner: "samik" },
    { id: "hracky", icon: "🧸", name: "Upratať hračky", stars: 2, days: [1, 2, 3, 4, 5, 6, 7], owner: "samik" },
    { id: "stol", icon: "🍴", name: "Prestrieť stôl", stars: 1, days: [1, 2, 3, 4, 5, 6, 7], owner: "risko" },
    { id: "pradlo", icon: "🧺", name: "Vyprať prádlo", stars: 3, days: [2, 5], owner: "vlada" },
    { id: "vysavac", icon: "🧹", name: "Povysávať obývačku", stars: 3, days: [3, 6], owner: "daska" },
    { id: "rybky", icon: "🐠", name: "Nakŕmiť rybky", stars: 1, days: [1, 2, 3, 4, 5, 6, 7], owner: "risko" }
  ],
  rewards: [
    { stars: 20, name: "Kino s rodičmi", icon: "🎬" },
    { stars: 35, name: "Výber víkendového výletu", icon: "🗺️" },
    { stars: 50, name: "Nová stolová hra", icon: "🎲" }
  ],

  /* ---------- Nákupy ---------- */
  shopping: [
    { name: "Mlieko 1,5 %", qty: "2 l", cat: "Mliečne", done: true },
    { name: "Chlieb", qty: "1 ks", cat: "Pečivo", done: true },
    { name: "Banány", qty: "1 kg", cat: "Ovocie a zelenina", done: false },
    { name: "Paradajky", qty: "500 g", cat: "Ovocie a zelenina", done: false },
    { name: "Kuracie prsia", qty: "600 g", cat: "Mäso", done: false },
    { name: "Ryža", qty: "1 kg", cat: "Trvanlivé", done: false },
    { name: "Jogurty pre deti", qty: "6 ks", cat: "Mliečne", done: false },
    { name: "Prací gél", qty: "1 ks", cat: "Drogéria", done: false },
    { name: "Syr eidam", qty: "300 g", cat: "Mliečne", done: false },
    { name: "Jablká", qty: "1 kg", cat: "Ovocie a zelenina", done: false }
  ],
  favorites: ["Mlieko 1,5 %", "Chlieb", "Banány", "Vajcia", "Maslo", "Toaletný papier", "Cestoviny", "Rožky"],
  mealPlan: [
    { day: "Pondelok", lunch: "Kurací vývar", dinner: "Palacinky" },
    { day: "Utorok", lunch: "Špagety bolonské", dinner: "Chlieb s nátierkou" },
    { day: "Streda", lunch: "Rizoto so zeleninou", dinner: "Jogurt s ovocím" },
    { day: "Štvrtok", lunch: "Kuracie prsia s ryžou", dinner: "Omeleta" },
    { day: "Piatok", lunch: "Rybie prsty so zemiakmi", dinner: "Pizza doma" },
    { day: "Sobota", lunch: "Výlet – desiata so sebou", dinner: "Grilovanie" },
    { day: "Nedeľa", lunch: "Sviečková", dinner: "Ovocný šalát" }
  ],

  /* ---------- Škola a krúžky ---------- */
  school: {
    risko: {
      institution: "Základná škola · 1. B",
      notices: [
        { date: "2026-06-16", title: "Fotografovanie triedy", text: "Vo štvrtok 24. 6. fotografovanie. Prosíme biele tričko." },
        { date: "2026-06-12", title: "Školský výlet", text: "Výlet do ZOO bude 26. 6. Príspevok 250 Kč do pondelka." },
        { date: "2026-06-05", title: "Vysvedčenie", text: "Odovzdávanie vysvedčení bude 30. 6. o 9:00." }
      ]
    },
    samik: {
      institution: "Materská škola · trieda Slniečka",
      notices: [
        { date: "2026-06-15", title: "Letná prevádzka", text: "Od 13. 7. do 7. 8. je škôlka zatvorená. Prihlášky na letnú prevádzku do 22. 6." },
        { date: "2026-06-10", title: "Besiedka", text: "Ďakujeme za účasť na besiedke! Fotky nájdete v galérii." },
        { date: "2026-06-03", title: "Pyžamový deň", text: "V piatok si deti môžu priniesť pyžamo a obľúbenú hračku." }
      ]
    },
    daska: { institution: "Kurzy pre dospelých", notices: [{ date: "2026-06-14", title: "Keramika – vypaľovanie", text: "Výrobky si môžete vyzdvihnúť od 1. 7." }] },
    vlada: { institution: "Šport a voľný čas", notices: [{ date: "2026-06-11", title: "Futbal – letná pauza", text: "Tréningy pokračujú od septembra." }] }
  },
  clubs: [
    { member: "risko", name: "Klavír", day: "Utorok", time: "16:00–16:45", place: "ZUŠ", price: 1600 },
    { member: "risko", name: "Florbal", day: "Piatok", time: "15:00–16:00", place: "Telocvičňa ZŠ", price: 900 },
    { member: "samik", name: "Plávanie", day: "Štvrtok", time: "16:30–17:30", place: "Mestská plaváreň", price: 1450 },
    { member: "samik", name: "Výtvarná dielňa", day: "Pondelok", time: "15:30–16:30", place: "Materská škola", price: 600 },
    { member: "daska", name: "Keramika", day: "Streda", time: "18:00–19:30", place: "Kultúrny dom", price: 900 },
    { member: "vlada", name: "Futbal (pauza)", day: "Nedeľa", time: "10:00–11:30", place: "Ihrisko", price: 0 }
  ],

  /* ---------- Galéria ---------- */
  gallery: [
    { img: "img/galeria-cesta-lesom-sq.jpg", full: "img/galeria-cesta-lesom-full.jpg", shape: "big", title: "Cesta na hory", album: "Výlety", date: "2026-06-06", text: "Ranná hmla nad lesom cestou na víkendový výlet.", alt: "Cesta cez hmlistý ihličnatý les s jesennými stromami", credit: "Luke Miller" },
    { img: "img/galeria-more.jpg", full: "img/galeria-more-full.jpg", shape: "", title: "Večer pri mori", album: "Výlety", date: "2026-05-30", text: "Skákanie cez vlny pri západe slnka.", alt: "Silueta dievčaťa skákajúceho na pláži pri západe slnka", credit: "ayyeee ayyeee" },
    { img: "img/galeria-prechadzka-v.jpg", full: "img/galeria-prechadzka-full.jpg", shape: "tall", title: "Prechádzka nad mestom", album: "Výlety", date: "2026-05-16", text: "Mama so synom cestou k vyhliadke nad morom.", alt: "Žena drží za ruku chlapca na chodníku s palmami a výhľadom na more", credit: "FreeStockPro" },
    { img: "img/galeria-chodnik.jpg", full: "img/galeria-chodnik-full.jpg", shape: "", title: "Večer za domom", album: "Doma", date: "2026-06-12", text: "Krátka prechádzka po drevenom chodníku pred spaním.", alt: "Dieťa v šiltovke beží po drevenom chodníku pri západe slnka", credit: "Pexels (ID 8653916)" },
    { img: "img/galeria-hory-w.jpg", full: "img/galeria-hory-full.jpg", shape: "wide", title: "Výlet do hôr so škôlkou", album: "Škola a škôlka", date: "2026-06-02", text: "Spoločná fotka na vrchole – najviac sa tešili na desiatu.", alt: "Skupina detí a dvaja dospelí pri veľkom kameni na zelenom kopci nad údolím", credit: "Quang Nguyen Vinh" }
  ],

  /* ---------- Financie ---------- */
  savings: { name: "Rodinná rezerva", balance: 214500 },
  budget: [
    { cat: "Bývanie", limit: 23000 },
    { cat: "Potraviny", limit: 14000 },
    { cat: "Deti", limit: 4000 },
    { cat: "Krúžky", limit: 5000 },
    { cat: "Doprava", limit: 3500 },
    { cat: "Voľný čas", limit: 3500 },
    { cat: "Zdravie", limit: 1000 },
    { cat: "Ostatné", limit: 2000 }
  ],
  transactions: [
    {"date": "2026-06-18", "desc": "Darček na narodeniny", "cat": "Ostatné", "member": "vlada", "account": "Spoločný", "amount": -1030, "id": 1},
    {"date": "2026-06-17", "desc": "Nákup – Kaufland", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -1520, "id": 2},
    {"date": "2026-06-16", "desc": "Prevod na rezervu", "cat": "Sporenie", "member": "all", "account": "Spoločný", "amount": -5000, "id": 3},
    {"date": "2026-06-15", "desc": "Výplata – Vláďa", "cat": "Príjem", "member": "vlada", "account": "Osobný – Vláďa", "amount": 46800, "id": 4},
    {"date": "2026-06-15", "desc": "Výplata – Daška", "cat": "Príjem", "member": "daska", "account": "Osobný – Daška", "amount": 39500, "id": 5},
    {"date": "2026-06-14", "desc": "Keramika – kurz", "cat": "Krúžky", "member": "daska", "account": "Spoločný", "amount": -900, "id": 6},
    {"date": "2026-06-13", "desc": "Nákup – Albert", "cat": "Potraviny", "member": "vlada", "account": "Spoločný", "amount": -2000, "id": 7},
    {"date": "2026-06-12", "desc": "Topánky pre deti", "cat": "Deti", "member": "samik", "account": "Spoločný", "amount": -1290, "id": 8},
    {"date": "2026-06-11", "desc": "Kino – rodinné predstavenie", "cat": "Voľný čas", "member": "all", "account": "Spoločný", "amount": -640, "id": 9},
    {"date": "2026-06-10", "desc": "Energie – záloha", "cat": "Bývanie", "member": "all", "account": "Spoločný", "amount": -3200, "id": 10},
    {"date": "2026-06-10", "desc": "Internet a mobily", "cat": "Bývanie", "member": "all", "account": "Spoločný", "amount": -899, "id": 11},
    {"date": "2026-06-09", "desc": "Nákup – Kaufland", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -1560, "id": 12},
    {"date": "2026-06-08", "desc": "Knihy do školy", "cat": "Deti", "member": "risko", "account": "Spoločný", "amount": -660, "id": 13},
    {"date": "2026-06-07", "desc": "Benzín", "cat": "Doprava", "member": "vlada", "account": "Spoločný", "amount": -1430, "id": 14},
    {"date": "2026-06-06", "desc": "Nákup – Kaufland", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -2730, "id": 15},
    {"date": "2026-06-05", "desc": "Lekáreň", "cat": "Zdravie", "member": "daska", "account": "Spoločný", "amount": -590, "id": 16},
    {"date": "2026-06-04", "desc": "Klavír – lekcie", "cat": "Krúžky", "member": "risko", "account": "Spoločný", "amount": -1600, "id": 17},
    {"date": "2026-06-03", "desc": "Plávanie – mesačný kurz", "cat": "Krúžky", "member": "samik", "account": "Spoločný", "amount": -1450, "id": 18},
    {"date": "2026-06-02", "desc": "Strava v škôlke", "cat": "Deti", "member": "samik", "account": "Spoločný", "amount": -1180, "id": 19},
    {"date": "2026-06-02", "desc": "Nákup – Lidl", "cat": "Potraviny", "member": "vlada", "account": "Spoločný", "amount": -1950, "id": 20},
    {"date": "2026-06-01", "desc": "Hypotéka", "cat": "Bývanie", "member": "all", "account": "Spoločný", "amount": -18500, "id": 21},
    {"date": "2026-05-30", "desc": "Nákup – Kaufland", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -1920, "id": 22},
    {"date": "2026-05-28", "desc": "Reštaurácia", "cat": "Voľný čas", "member": "all", "account": "Spoločný", "amount": -1210, "id": 23},
    {"date": "2026-05-27", "desc": "Nákup – Kaufland", "cat": "Potraviny", "member": "vlada", "account": "Spoločný", "amount": -2600, "id": 24},
    {"date": "2026-05-25", "desc": "Hračky", "cat": "Deti", "member": "risko", "account": "Spoločný", "amount": -760, "id": 25},
    {"date": "2026-05-24", "desc": "Nákup – Lidl", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -1950, "id": 26},
    {"date": "2026-05-22", "desc": "Kaderníctvo", "cat": "Ostatné", "member": "daska", "account": "Spoločný", "amount": -650, "id": 27},
    {"date": "2026-05-21", "desc": "Benzín", "cat": "Doprava", "member": "vlada", "account": "Spoločný", "amount": -1740, "id": 28},
    {"date": "2026-05-20", "desc": "Nákup – Lidl", "cat": "Potraviny", "member": "vlada", "account": "Spoločný", "amount": -1180, "id": 29},
    {"date": "2026-05-19", "desc": "Rodinný výlet – vstupné", "cat": "Voľný čas", "member": "all", "account": "Spoločný", "amount": -1280, "id": 30},
    {"date": "2026-05-18", "desc": "Darček na narodeniny", "cat": "Ostatné", "member": "vlada", "account": "Spoločný", "amount": -660, "id": 31},
    {"date": "2026-05-17", "desc": "Nákup – Albert", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -2670, "id": 32},
    {"date": "2026-05-16", "desc": "Prevod na rezervu", "cat": "Sporenie", "member": "all", "account": "Spoločný", "amount": -5000, "id": 33},
    {"date": "2026-05-15", "desc": "Výplata – Vláďa", "cat": "Príjem", "member": "vlada", "account": "Osobný – Vláďa", "amount": 46800, "id": 34},
    {"date": "2026-05-15", "desc": "Výplata – Daška", "cat": "Príjem", "member": "daska", "account": "Osobný – Daška", "amount": 39500, "id": 35},
    {"date": "2026-05-14", "desc": "Keramika – kurz", "cat": "Krúžky", "member": "daska", "account": "Spoločný", "amount": -900, "id": 36},
    {"date": "2026-05-13", "desc": "Nákup – Kaufland", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -2780, "id": 37},
    {"date": "2026-05-12", "desc": "Topánky pre deti", "cat": "Deti", "member": "samik", "account": "Spoločný", "amount": -880, "id": 38},
    {"date": "2026-05-11", "desc": "Kino – rodinné predstavenie", "cat": "Voľný čas", "member": "all", "account": "Spoločný", "amount": -640, "id": 39},
    {"date": "2026-05-10", "desc": "Energie – záloha", "cat": "Bývanie", "member": "all", "account": "Spoločný", "amount": -3200, "id": 40},
    {"date": "2026-05-10", "desc": "Internet a mobily", "cat": "Bývanie", "member": "all", "account": "Spoločný", "amount": -899, "id": 41},
    {"date": "2026-05-09", "desc": "Nákup – Albert", "cat": "Potraviny", "member": "vlada", "account": "Spoločný", "amount": -2580, "id": 42},
    {"date": "2026-05-08", "desc": "Knihy do školy", "cat": "Deti", "member": "risko", "account": "Spoločný", "amount": -760, "id": 43},
    {"date": "2026-05-07", "desc": "Benzín", "cat": "Doprava", "member": "vlada", "account": "Spoločný", "amount": -1430, "id": 44},
    {"date": "2026-05-06", "desc": "Nákup – Billa", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -1940, "id": 45},
    {"date": "2026-05-05", "desc": "Lekáreň", "cat": "Zdravie", "member": "daska", "account": "Spoločný", "amount": -610, "id": 46},
    {"date": "2026-05-04", "desc": "Klavír – lekcie", "cat": "Krúžky", "member": "risko", "account": "Spoločný", "amount": -1600, "id": 47},
    {"date": "2026-05-03", "desc": "Plávanie – mesačný kurz", "cat": "Krúžky", "member": "samik", "account": "Spoločný", "amount": -1450, "id": 48},
    {"date": "2026-05-02", "desc": "Strava v škôlke", "cat": "Deti", "member": "samik", "account": "Spoločný", "amount": -1180, "id": 49},
    {"date": "2026-05-02", "desc": "Nákup – Kaufland", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -2840, "id": 50},
    {"date": "2026-05-01", "desc": "Hypotéka", "cat": "Bývanie", "member": "all", "account": "Spoločný", "amount": -18500, "id": 51},
    {"date": "2026-04-30", "desc": "Nákup – Lidl", "cat": "Potraviny", "member": "vlada", "account": "Spoločný", "amount": -1850, "id": 52},
    {"date": "2026-04-28", "desc": "Reštaurácia", "cat": "Voľný čas", "member": "all", "account": "Spoločný", "amount": -1340, "id": 53},
    {"date": "2026-04-27", "desc": "Nákup – Billa", "cat": "Potraviny", "member": "vlada", "account": "Spoločný", "amount": -990, "id": 54},
    {"date": "2026-04-25", "desc": "Hračky", "cat": "Deti", "member": "risko", "account": "Spoločný", "amount": -520, "id": 55},
    {"date": "2026-04-24", "desc": "Nákup – Lidl", "cat": "Potraviny", "member": "vlada", "account": "Spoločný", "amount": -1540, "id": 56},
    {"date": "2026-04-22", "desc": "Kaderníctvo", "cat": "Ostatné", "member": "daska", "account": "Spoločný", "amount": -650, "id": 57},
    {"date": "2026-04-21", "desc": "Benzín", "cat": "Doprava", "member": "daska", "account": "Spoločný", "amount": -1780, "id": 58},
    {"date": "2026-04-20", "desc": "Nákup – Lidl", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -2410, "id": 59},
    {"date": "2026-04-19", "desc": "Rodinný výlet – vstupné", "cat": "Voľný čas", "member": "all", "account": "Spoločný", "amount": -720, "id": 60},
    {"date": "2026-04-18", "desc": "Darček na narodeniny", "cat": "Ostatné", "member": "vlada", "account": "Spoločný", "amount": -930, "id": 61},
    {"date": "2026-04-17", "desc": "Nákup – Albert", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -1530, "id": 62},
    {"date": "2026-04-16", "desc": "Prevod na rezervu", "cat": "Sporenie", "member": "all", "account": "Spoločný", "amount": -5000, "id": 63},
    {"date": "2026-04-15", "desc": "Výplata – Vláďa", "cat": "Príjem", "member": "vlada", "account": "Osobný – Vláďa", "amount": 46800, "id": 64},
    {"date": "2026-04-15", "desc": "Výplata – Daška", "cat": "Príjem", "member": "daska", "account": "Osobný – Daška", "amount": 39500, "id": 65},
    {"date": "2026-04-14", "desc": "Keramika – kurz", "cat": "Krúžky", "member": "daska", "account": "Spoločný", "amount": -900, "id": 66},
    {"date": "2026-04-13", "desc": "Nákup – Albert", "cat": "Potraviny", "member": "vlada", "account": "Spoločný", "amount": -1060, "id": 67},
    {"date": "2026-04-12", "desc": "Topánky pre deti", "cat": "Deti", "member": "samik", "account": "Spoločný", "amount": -900, "id": 68},
    {"date": "2026-04-11", "desc": "Kino – rodinné predstavenie", "cat": "Voľný čas", "member": "all", "account": "Spoločný", "amount": -640, "id": 69},
    {"date": "2026-04-10", "desc": "Energie – záloha", "cat": "Bývanie", "member": "all", "account": "Spoločný", "amount": -3200, "id": 70},
    {"date": "2026-04-10", "desc": "Internet a mobily", "cat": "Bývanie", "member": "all", "account": "Spoločný", "amount": -899, "id": 71},
    {"date": "2026-04-09", "desc": "Nákup – Lidl", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -2710, "id": 72},
    {"date": "2026-04-08", "desc": "Knihy do školy", "cat": "Deti", "member": "risko", "account": "Spoločný", "amount": -410, "id": 73},
    {"date": "2026-04-07", "desc": "Benzín", "cat": "Doprava", "member": "vlada", "account": "Spoločný", "amount": -1390, "id": 74},
    {"date": "2026-04-06", "desc": "Nákup – Kaufland", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -1550, "id": 75},
    {"date": "2026-04-05", "desc": "Lekáreň", "cat": "Zdravie", "member": "daska", "account": "Spoločný", "amount": -390, "id": 76},
    {"date": "2026-04-04", "desc": "Klavír – lekcie", "cat": "Krúžky", "member": "risko", "account": "Spoločný", "amount": -1600, "id": 77},
    {"date": "2026-04-03", "desc": "Plávanie – mesačný kurz", "cat": "Krúžky", "member": "samik", "account": "Spoločný", "amount": -1450, "id": 78},
    {"date": "2026-04-02", "desc": "Strava v škôlke", "cat": "Deti", "member": "samik", "account": "Spoločný", "amount": -1180, "id": 79},
    {"date": "2026-04-02", "desc": "Nákup – Albert", "cat": "Potraviny", "member": "daska", "account": "Spoločný", "amount": -2870, "id": 80},
    {"date": "2026-04-01", "desc": "Hypotéka", "cat": "Bývanie", "member": "all", "account": "Spoločný", "amount": -18500, "id": 81}
  ]
};

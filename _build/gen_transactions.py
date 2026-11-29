# Deterministicky generuje demo transakcie (apríl–jún 2026) v CZK
import json, random, pathlib
random.seed(42)
T = []
def add(d, desc, cat, member, acc, amt):
    T.append({"date": d, "desc": desc, "cat": cat, "member": member, "account": acc, "amount": amt})
def months():
    for m, last in ((4, 30), (5, 31), (6, 18)):
        yield m, last
for m, last in months():
    D = lambda day: f"2026-{m:02d}-{day:02d}"
    if 1 <= last:
        add(D(1), "Hypotéka", "Bývanie", "all", "Spoločný", -18500)
    if 10 <= last or m < 6:
        add(D(10), "Energie – záloha", "Bývanie", "all", "Spoločný", -3200)
        add(D(10), "Internet a mobily", "Bývanie", "all", "Spoločný", -899)
    if 15 <= last:
        add(D(15), "Výplata – Vláďa", "Príjem", "vlada", "Osobný – Vláďa", 46800)
        add(D(15), "Výplata – Daška", "Príjem", "daska", "Osobný – Daška", 39500)
        add(D(16), "Prevod na rezervu", "Sporenie", "all", "Spoločný", -5000)
    add(D(2), "Strava v škôlke", "Deti", "samik", "Spoločný", -1180)
    add(D(3), "Plávanie – mesačný kurz", "Krúžky", "samik", "Spoločný", -1450)
    add(D(4), "Klavír – lekcie", "Krúžky", "risko", "Spoločný", -1600)
    shops = ["Albert", "Lidl", "Kaufland", "Billa"]
    for day in (2, 6, 9, 13, 17, 20, 24, 27, 30):
        if day <= last:
            add(D(day), f"Nákup – {random.choice(shops)}", "Potraviny", random.choice(["daska", "vlada"]), "Spoločný", -random.randrange(980, 2900, 10))
    for day in (7, 21):
        if day <= last:
            add(D(day), "Benzín", "Doprava", random.choice(["daska", "vlada"]), "Spoločný", -random.randrange(1300, 1900, 10))
    extras = [
        (5, "Lekáreň", "Zdravie", "daska", -random.randrange(180, 620, 10)),
        (8, "Knihy do školy", "Deti", "risko", -random.randrange(350, 900, 10)),
        (11, "Kino – rodinné predstavenie", "Voľný čas", "all", -640),
        (12, "Topánky pre deti", "Deti", "samik", -random.randrange(790, 1490, 10)),
        (14, "Keramika – kurz", "Krúžky", "daska", -900),
        (18, "Darček na narodeniny", "Ostatné", "vlada", -random.randrange(450, 1200, 10)),
        (19, "Rodinný výlet – vstupné", "Voľný čas", "all", -random.randrange(600, 1400, 10)),
        (22, "Kaderníctvo", "Ostatné", "daska", -650),
        (25, "Hračky", "Deti", "risko", -random.randrange(300, 800, 10)),
        (28, "Reštaurácia", "Voľný čas", "all", -random.randrange(900, 1700, 10)),
    ]
    for day, desc, cat, mem, amt in extras:
        if day <= last:
            add(D(day), desc, cat, mem, "Spoločný", amt)
T.sort(key=lambda t: t["date"], reverse=True)
for i, t in enumerate(T, 1):
    t["id"] = i
print(len(T))
open(pathlib.Path(__file__).with_name("transactions.json"), "w").write(json.dumps(T, ensure_ascii=False, indent=0))

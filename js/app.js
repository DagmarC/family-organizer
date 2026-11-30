/* Family Organizer – spoločné jadro pre všetky stránky
   - prepínač člena (data-member na <html>)
   - formátovanie (Kč, dátumy po slovensky)
   - stav domácich prác (localStorage)
   - akcie kalendára (jednorazové + opakované)
   - toast notifikácie                                          */
window.FO = (function () {
  "use strict";

  const D = window.FO_DATA;
  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- úložisko (bezpečne aj v súkromnom režime) ---------- */
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem("fo-" + key); return v === null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem("fo-" + key, JSON.stringify(value)); } catch (e) { /* bez úložiska */ }
    },
    remove(key) { try { localStorage.removeItem("fo-" + key); } catch (e) { /* nič */ } }
  };

  /* ---------- formátovanie ---------- */
  const today = new Date(D.demoToday + "T12:00:00");
  // Kč píšeme ručne – niektoré prehliadače by pri sk-SK zobrazili „CZK“
  const numFmt0 = new Intl.NumberFormat("sk-SK", { maximumFractionDigits: 0 });
  const numFmt2 = new Intl.NumberFormat("sk-SK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const czk = (n, decimals = 0) => (decimals ? numFmt2 : numFmt0).format(n) + "\u00a0Kč";
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const parseDate = (iso) => new Date(iso + "T12:00:00");
  const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const longDate = (d) => cap(d.toLocaleDateString("sk-SK", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
  const shortDate = (d) => d.toLocaleDateString("sk-SK", { day: "numeric", month: "numeric", year: "numeric" });
  const MONTH_LOCATIVE = ["januári", "februári", "marci", "apríli", "máji", "júni", "júli", "auguste", "septembri", "októbri", "novembri", "decembri"];
  const WEEKDAY_SHORT = ["NE", "PO", "UT", "ST", "ŠT", "PI", "SO"];
  const WEEKDAY_LONG = ["Pondelok", "Utorok", "Streda", "Štvrtok", "Piatok", "Sobota", "Nedeľa"];
  const dow = (d) => (d.getDay() + 6) % 7 + 1; // 1 = pondelok … 7 = nedeľa
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- členovia ---------- */
  const memberIds = Object.keys(D.members);
  const memberName = (id) => (id === "all" ? "Všetci" : (D.members[id] ? D.members[id].name : "—"));
  const initial = (id) => (id === "all" ? "★" : memberName(id).charAt(0));
  const current = () => root.dataset.member || "daska";

  function setMember(id) {
    if (!D.members[id]) id = "daska";
    root.dataset.member = id;
    store.set("member", id);
    $$("[data-me-name]").forEach((el) => (el.textContent = memberName(id)));
    $$("[data-me-initial]").forEach((el) => (el.textContent = initial(id)));
    $$("[data-switch-member]").forEach((btn) => {
      const on = btn.dataset.switchMember === id;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    document.dispatchEvent(new CustomEvent("fo:member", { detail: id }));
  }

  /* ---------- téma: light / dark / auto (podľa systému) ---------- */
  const mqLight = window.matchMedia("(prefers-color-scheme: light)");
  const themePref = () => store.get("theme", "auto");
  const resolveTheme = (pref) => (pref === "auto" ? (mqLight.matches ? "light" : "dark") : pref);
  function applyTheme(pref) {
    const theme = resolveTheme(pref);
    const changed = root.getAttribute("data-bs-theme") !== theme;
    root.setAttribute("data-bs-theme", theme);
    $$("#themeToggle").forEach((b) => b.setAttribute("aria-label", theme === "dark" ? "Prepnúť na svetlú tému" : "Prepnúť na tmavú tému"));
    $$('input[name="themePref"]').forEach((r) => (r.checked = r.value === pref));
    if (changed) document.dispatchEvent(new CustomEvent("fo:theme", { detail: theme }));
  }
  function setTheme(pref) { store.set("theme", pref); applyTheme(pref); }
  mqLight.addEventListener("change", () => { if (themePref() === "auto") applyTheme("auto"); });

  /* ---------- toast ---------- */
  function toast(message, icon = "bi-check-circle") {
    const box = $("#toastArea");
    if (!box || !window.bootstrap) return;
    const el = document.createElement("div");
    el.className = "toast align-items-center";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.innerHTML = `<div class="d-flex"><div class="toast-body"><i class="bi ${icon} me-2"></i>${escapeHtml(message)}</div>
      <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Zavrieť"></button></div>`;
    box.appendChild(el);
    el.addEventListener("hidden.bs.toast", () => el.remove());
    new bootstrap.Toast(el, { delay: 3500 }).show();
  }

  /* ---------- kalendár: jednorazové + opakované akcie ---------- */
  function eventsBetween(from, to) {
    const out = D.events.map((e, i) => ({ ...e, id: "e" + i }));
    for (let d = new Date(from); d <= to; d.setDate(d.getDate() + 1)) {
      D.weekly.forEach((w, i) => {
        if (dow(d) === w.dow) out.push({ ...w, date: isoDate(d), id: `w${i}-${isoDate(d)}`, note: "Pravidelná aktivita každý týždeň." });
      });
    }
    return out
      .filter((e) => parseDate(e.date) >= from && parseDate(e.date) <= to)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  }
  function upcoming(n = 3) {
    const nowKey = isoDate(today) + "12:00";
    const end = new Date(today); end.setDate(end.getDate() + 30);
    return eventsBetween(new Date(today.getFullYear(), today.getMonth(), today.getDate()), end)
      .filter((e) => e.date + e.time >= nowKey)
      .slice(0, n);
  }

  /* ---------- domáce práce: stav týždňa ---------- */
  // úlohy pridané cez formulár "Nová úloha"
  D.chores.push(...store.get("custom-chores", []));
  const todayDow = dow(today);
  const weekStart = new Date(today); weekStart.setDate(today.getDate() - (todayDow - 1));
  const weekKey = "chores-" + isoDate(weekStart);

  function seedChores() {
    const s = {};
    D.chores.forEach((c, idx) => {
      c.days.forEach((d) => {
        const key = `${c.id}:${d}`;
        if (d < todayDow) s[key] = { owner: c.owner, done: (idx + d) % 6 !== 0 };
        else if (d === todayDow) s[key] = { owner: c.id === "smeti" ? null : c.owner, done: ["postel", "hracky", "rybky"].includes(c.id) };
        else s[key] = { owner: idx % 2 === 0 ? c.owner : null, done: false };
      });
    });
    return s;
  }
  let choreState = store.get(weekKey, null) || seedChores();
  const chores = {
    todayDow,
    weekStart,
    list: D.chores,
    get: (id, d) => choreState[`${id}:${d}`] || { owner: null, done: false },
    set(id, d, patch) {
      const key = `${id}:${d}`;
      choreState[key] = { ...chores.get(id, d), ...patch };
      store.set(weekKey, choreState);
      document.dispatchEvent(new CustomEvent("fo:chores"));
    },
    reset() { choreState = seedChores(); store.remove(weekKey); document.dispatchEvent(new CustomEvent("fo:chores")); },
    forDay: (d) => D.chores.filter((c) => c.days.includes(d)),
    stats() {
      const st = {};
      memberIds.forEach((m) => (st[m] = { assigned: 0, done: 0, stars: 0, pct: 0 }));
      D.chores.forEach((c) => c.days.forEach((d) => {
        const s = chores.get(c.id, d);
        if (!s.owner || !st[s.owner]) return;
        st[s.owner].assigned++;
        if (s.done) { st[s.owner].done++; st[s.owner].stars += c.stars; }
      }));
      memberIds.forEach((m) => (st[m].pct = st[m].assigned ? Math.round(st[m].done / st[m].assigned * 100) : 0));
      return st;
    },
    totalDone: () => Object.values(choreState).filter((s) => s.done).length,
    freeCount: (d) => chores.forDay(d).filter((c) => !chores.get(c.id, d).owner).length
  };

  /* ---------- financie: odvodené hodnoty ---------- */
  // platby pridané cez formulár na stránke Financie
  const addedPayments = store.get("payments", []);
  if (addedPayments.length) D.transactions.unshift(...addedPayments);
  const monthKey = (d) => d.slice(0, 7);
  const thisMonth = isoDate(today).slice(0, 7);
  const prevMonthDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const prevMonth = isoDate(prevMonthDate).slice(0, 7);
  function monthTotals(month, untilDay = 31) {
    let income = 0, expenses = 0;
    D.transactions.forEach((t) => {
      if (monthKey(t.date) !== month || Number(t.date.slice(8)) > untilDay) return;
      if (t.cat === "Sporenie") return; // prevod na rezervu nie je výdavok
      if (t.amount > 0) income += t.amount; else expenses += -t.amount;
    });
    return { income, expenses, balance: income - expenses };
  }
  const finance = {
    thisMonth, prevMonth, monthTotals,
    // porovnanie s rovnakým obdobím minulého mesiaca (férovejšie v polovici mesiaca)
    expenseTrendPct() {
      const day = today.getDate();
      const now = monthTotals(thisMonth, day).expenses;
      const before = monthTotals(prevMonth, day).expenses;
      return before ? Math.round((now - before) / before * 100) : 0;
    }
  };

  /* ---------- spoločná inicializácia ---------- */
  function init() {
    setMember(store.get("member", "daska"));
    $$("[data-switch-member]").forEach((btn) => btn.addEventListener("click", () => {
      setMember(btn.dataset.switchMember);
      toast(`Prepnuté na člena ${memberName(btn.dataset.switchMember)}`, "bi-person-check");
    }));
    $$("[data-today]").forEach((el) => (el.textContent = longDate(today)));
    $$("[data-month-locative]").forEach((el) => (el.textContent = MONTH_LOCATIVE[today.getMonth()]));
    $$("[data-year]").forEach((el) => (el.textContent = today.getFullYear()));
    $$('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));
    applyTheme(themePref());
    $$("#themeToggle").forEach((b) => b.addEventListener("click", () => {
      setTheme(root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark");
      bootstrap.Tooltip.getInstance(b)?.hide();
    }));
    $$('input[name="themePref"]').forEach((r) => r.addEventListener("change", () => setTheme(r.value)));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  return {
    D, $, $$, store, today, czk, cap, parseDate, isoDate, longDate, shortDate, dow, escapeHtml,
    MONTH_LOCATIVE, WEEKDAY_SHORT, WEEKDAY_LONG,
    memberIds, memberName, initial, current, setMember, toast, setTheme,
    eventsBetween, upcoming, chores, finance
  };
})();

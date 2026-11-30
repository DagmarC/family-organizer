/* Prehľad (index.html) */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const { D, $, $$, czk, parseDate, longDate, WEEKDAY_SHORT, memberIds, memberName, initial, chores, upcoming, finance, today, escapeHtml, store } = window.FO;

  /* ---------- Tento týždeň: úlohy + hviezdičky v jednom zozname ---------- */
  function renderWeek() {
    const st = chores.stats();
    const sorted = memberIds.slice().sort((a, b) => st[b].stars - st[a].stars || st[b].pct - st[a].pct);
    $("#weekList").innerHTML = sorted.map((id) => {
      const s = st[id];
      return `
      <li class="week-row">
        <span class="ring ring-avatar" data-member="${id}" style="--value:${s.pct}" aria-hidden="true"><span>${initial(id)}</span></span>
        <div class="min-w-0">
          <div class="d-flex justify-content-between gap-2">
            <span class="fw-bold">${memberName(id)}</span>
            <span class="small text-body-secondary">${s.done} / ${s.assigned} úloh · ${s.pct} %</span>
          </div>
          <span class="rank-bar mt-1" role="img" aria-label="${memberName(id)}: splnených ${s.pct} % úloh">
            <span style="--value:${s.pct}; --bar: var(--member-${id})"></span>
          </span>
        </div>
        <span class="week-stars" aria-label="${s.stars} hviezdičiek">${s.stars}<i class="bi bi-star-fill" aria-hidden="true"></i></span>
      </li>`;
    }).join("");
    const leader = sorted[0];
    $$("[data-kpi='leader']").forEach((el) => (el.textContent = `${memberName(leader)} má ${st[leader].stars} hviezdičiek!`));
  }
  renderWeek();
  document.addEventListener("fo:chores", renderWeek);

  /* ---------- Najbližšie akcie ---------- */
  const events = upcoming(3);
  $("#eventList").innerHTML = events.map((ev, i) => {
    const d = parseDate(ev.date);
    return `
      <li>
        <button type="button" class="event-row w-100 border-0 text-start text-reset" data-bs-toggle="modal" data-bs-target="#eventModal" data-event="${i}">
          <span class="event-date"><b>${d.getDate()}</b><small>${WEEKDAY_SHORT[d.getDay()]}</small></span>
          <span class="flex-grow-1">
            <span class="event-title d-block">${escapeHtml(ev.title)}</span>
            <span class="event-meta">${ev.time} · ${escapeHtml(ev.place)}</span>
          </span>
          <span class="member-chip" data-member="${ev.member}">${memberName(ev.member)}</span>
        </button>
      </li>`;
  }).join("");

  /* ---------- Modal s detailom akcie ---------- */
  const featured = D.events.find((e) => e.title === "Rodinný výlet");
  $("#eventModal").addEventListener("show.bs.modal", (e) => {
    const idx = e.relatedTarget && e.relatedTarget.dataset.event;
    const ev = idx === "featured" || idx === undefined ? featured : events[Number(idx)];
    $("#eventModalTitle").textContent = ev.title;
    $("#eventModalDate").textContent = longDate(parseDate(ev.date));
    $("#eventModalTime").textContent = `${ev.time} – ${ev.end}`;
    $("#eventModalPlace").textContent = ev.place;
    $("#eventModalNote").textContent = ev.note || "";
    const who = ev.member === "all" ? memberIds : [ev.member];
    $("#eventModalPeople").innerHTML = who.map((id) =>
      `<span class="avatar avatar-sm avatar-outline" data-member="${id}" title="${memberName(id)}">${initial(id)}</span>`).join("");
  });

  /* ---------- Rozpočet mesiaca: minuté vs. plán vs. dnešný deň ---------- */
  const spent = finance.monthTotals(finance.thisMonth).expenses;
  const plan = D.budget.reduce((s, b) => s + b.limit, 0);
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const elapsed = Math.round(today.getDate() / daysInMonth * 100);
  const used = Math.round(spent / plan * 100);
  $$("[data-kpi='expenses']").forEach((el) => (el.textContent = czk(spent)));
  $$("[data-kpi='budget']").forEach((el) => (el.textContent = czk(plan)));
  $$("[data-kpi='budget-bar']").forEach((el) => {
    el.style.setProperty("--used", Math.min(used, 100));
    el.style.setProperty("--today", elapsed);
    el.classList.toggle("is-over", used > elapsed + 5);
    el.setAttribute("aria-label", `Minuté ${used} % plánu, uplynulo ${elapsed} % mesiaca`);
  });
  $$("[data-kpi='budget-note']").forEach((el) => {
    el.innerHTML = used - elapsed > 5
      ? `<i class="bi bi-exclamation-circle text-danger" aria-hidden="true"></i> Minuté ${used} % plánu, mesiac je na ${elapsed} %.`
      : `<i class="bi bi-check-circle text-success" aria-hidden="true"></i> Držíme sa plánu (${used} % pri ${elapsed} % mesiaca).`;
  });

  /* ---------- Nákup ---------- */
  const list = store.get("shopping", D.shopping);
  const open = list.filter((s) => !s.done).length;
  $$("[data-kpi='shopping']").forEach((el) => (el.textContent = open));
  $$("[data-kpi='shopping-cart']").forEach((el) => (el.textContent = list.length - open));

  /* ---------- Moduly: živé údaje na dlaždiciach ---------- */
  function renderModules() {
    const st = chores.stats();
    const done = memberIds.reduce((n, id) => n + st[id].done, 0);
    const assigned = memberIds.reduce((n, id) => n + st[id].assigned, 0);
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    const eventsMonth = window.FO.eventsBetween(monthStart, monthEnd).length;
    const weekAgo = new Date(today); weekAgo.setDate(today.getDate() - 7);
    const newNotices = Object.values(D.school).flatMap((s) => s.notices).filter((n) => parseDate(n.date) >= weekAgo).length;
    const albums = new Set(D.gallery.map((g) => g.album)).size;
    const balance = finance.monthTotals(finance.thisMonth).balance;
    const stats = {
      kalendar: `${eventsMonth} akcií v ${window.FO.MONTH_LOCATIVE[today.getMonth()]}`,
      prace: `${done} / ${assigned} hotových`,
      nakupy: `${open} na kúpenie`,
      skola: `${newNotices} ${newNotices === 1 ? "nový oznam" : newNotices < 5 ? "nové oznamy" : "nových oznamov"}`,
      galeria: `${D.gallery.length} fotiek · ${albums} albumy`,
      financie: `${balance >= 0 ? "+" : "−"}${czk(Math.abs(balance))}`
    };
    Object.entries(stats).forEach(([k, v]) => $$(`[data-mod="${k}"]`).forEach((el) => (el.textContent = v)));
  }

  /* ---------- Dnešné úlohy rodiny (moje a voľné sa dajú hneď vybaviť) ---------- */
  function renderToday() {
    const me = window.FO.current();
    const d = chores.todayDow;
    const rank = (c) => { const s = chores.get(c.id, d); return s.done ? 3 : s.owner === me ? 0 : !s.owner ? 1 : 2; };
    const all = chores.forDay(d);
    const list = all.slice().sort((a, b) => rank(a) - rank(b)).slice(0, 6);
    const doneAll = all.filter((c) => chores.get(c.id, d).done).length;
    $("#todayCount").textContent = `${doneAll} / ${all.length} hotových`;
    $("#todayChores").innerHTML = list.map((c) => {
      const s = chores.get(c.id, d);
      let action;
      if (s.done) action = '<i class="bi bi-check-circle-fill fs-4 text-success" role="img" aria-label="Hotovo"></i>';
      else if (s.owner === me) action = `<button type="button" class="btn btn-sm btn-success" data-act="done" data-id="${c.id}"><i class="bi bi-check-lg" aria-hidden="true"></i> Hotovo</button>`;
      else if (!s.owner) action = `<button type="button" class="btn btn-sm btn-outline-primary" data-act="claim" data-id="${c.id}">Beriem si</button>`;
      else action = `<span class="avatar avatar-sm avatar-outline" data-member="${s.owner}" title="${memberName(s.owner)}">${initial(s.owner)}</span>`;
      const who = !s.owner ? "voľná" : s.owner === me ? "moja úloha" : memberName(s.owner);
      return `
        <li class="col">
          <div class="today-chore ${s.done ? "is-done" : ""} ${s.owner ? "" : "is-free"}">
            <span class="today-icon" aria-hidden="true">${c.icon}</span>
            <span class="flex-grow-1 min-w-0"><span class="d-block fw-bold text-truncate">${escapeHtml(c.name)}</span><span class="small text-body-secondary">${who} · ${c.stars} ★</span></span>
            ${action}
          </div>
        </li>`;
    }).join("");
    $$("#todayChores [data-act]").forEach((btn) => btn.addEventListener("click", () => {
      const c = D.chores.find((x) => x.id === btn.dataset.id);
      if (btn.dataset.act === "claim") { chores.set(c.id, d, { owner: me }); window.FO.toast(`${memberName(me)} si berie: ${c.name}`, "bi-hand-thumbs-up"); }
      else { chores.set(c.id, d, { done: true }); window.FO.toast(`+${c.stars} ★ pre ${memberName(me)} – ${c.name} hotovo!`, "bi-star-fill"); }
    }));
  }

  /* ---------- Novinky zo školy ---------- */
  const notices = Object.entries(D.school)
    .flatMap(([id, s]) => s.notices.map((n) => ({ ...n, member: id })))
    .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  $("#noticeList").innerHTML = notices.map((n) => `
    <li class="notice">
      <div class="d-flex justify-content-between align-items-center gap-2 mb-1">
        <span class="fw-bold">${escapeHtml(n.title)}</span>
        <span class="member-chip" data-member="${n.member}">${memberName(n.member)}</span>
      </div>
      <p class="small text-body-secondary mb-0">${parseDate(n.date).toLocaleDateString("sk-SK", { day: "numeric", month: "numeric" })} · ${escapeHtml(n.text)}</p>
    </li>`).join("");

  /* ---------- Z galérie ---------- */
  $("#galleryStrip").innerHTML = D.gallery.slice(0, 4).map((g) => `
    <div class="col-6 col-lg-3">
      <a class="strip-photo" href="galeria.html">
        <img src="${g.img}" alt="${escapeHtml(g.alt)}" loading="lazy">
        <span class="strip-caption">${escapeHtml(g.title)}</span>
      </a>
    </div>`).join("");

  renderModules();
  renderToday();
  document.addEventListener("fo:chores", () => { renderModules(); renderToday(); });
  document.addEventListener("fo:member", renderToday);

  /* ---------- Carousel – počítadlo ---------- */
  const carousel = $("#heroCarousel");
  const counter = $(".carousel-counter", carousel);
  const total = $$(".carousel-item", carousel).length;
  carousel.addEventListener("slid.bs.carousel", (e) => {
    counter.textContent = `${String(e.to + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  });
});

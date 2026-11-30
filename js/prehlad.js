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

  /* ---------- Carousel – počítadlo ---------- */
  const carousel = $("#heroCarousel");
  const counter = $(".carousel-counter", carousel);
  const total = $$(".carousel-item", carousel).length;
  carousel.addEventListener("slid.bs.carousel", (e) => {
    counter.textContent = `${String(e.to + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  });
});

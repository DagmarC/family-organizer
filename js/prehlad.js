/* Prehľad (index.html) */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const { D, $, $$, czk, parseDate, longDate, WEEKDAY_SHORT, memberIds, memberName, initial, chores, upcoming, finance, today, escapeHtml } = window.FO;

  /* Úlohy tento týždeň + hviezdičky + malé víťazstvá */
  function renderChoreWidgets() {
    const st = chores.stats();
    $("#weekRings").innerHTML = memberIds.map((id) => `
      <div class="text-center">
        <div class="ring" data-member="${id}" style="--value:${st[id].pct}" role="img" aria-label="${memberName(id)}: splnených ${st[id].pct} % úloh">
          <span class="ring-value">${st[id].pct} %</span>
        </div>
        <div class="ring-name">${memberName(id)}</div>
      </div>`).join("");

    const sorted = memberIds.map((id) => [id, st[id].stars]).sort((a, b) => b[1] - a[1]);
    const max = Math.max(20, ...sorted.map((s) => s[1]));
    $("#rankList").innerHTML = sorted.map(([id, n]) => `
      <li class="rank-row">
        <span class="avatar" data-member="${id}" aria-hidden="true">${initial(id)}</span>
        <span class="fw-semibold">${memberName(id)}</span>
        <span class="rank-bar" role="img" aria-label="${memberName(id)}: ${n} hviezdičiek"><span style="--value:${Math.round(n / max * 100)}; --bar: var(--member-${id})"></span></span>
        <span class="rank-count">${n} ★</span>
      </li>`).join("");
    $$("[data-kpi='chores-done']").forEach((el) => (el.textContent = chores.totalDone()));
    const leader = sorted[0];
    $$("[data-kpi='leader']").forEach((el) => (el.textContent = `${memberName(leader[0])} má ${leader[1]} hviezdičiek!`));
  }
  renderChoreWidgets();
  document.addEventListener("fo:chores", renderChoreWidgets);

  /* Najbližšie akcie */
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

  /* Modal s detailom akcie */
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

  /* KPI: výdavky a nákup */
  const m = finance.monthTotals(finance.thisMonth);
  const trend = finance.expenseTrendPct();
  $$("[data-kpi='expenses']").forEach((el) => (el.textContent = czk(m.expenses)));
  $$("[data-kpi='trend']").forEach((el) => {
    el.innerHTML = `<i class="bi bi-caret-${trend <= 0 ? "down" : "up"}-fill"></i>${Math.abs(trend)} % ${trend <= 0 ? "menej" : "viac"}`;
    el.classList.toggle("trend-up", trend <= 0);
    el.classList.toggle("trend-down", trend > 0);
  });
  const list = window.FO.store.get("shopping", D.shopping);
  const open = list.filter((s) => !s.done).length;
  $$("[data-kpi='shopping']").forEach((el) => (el.textContent = open));
  $$("[data-kpi='shopping-cart']").forEach((el) => (el.textContent = list.length - open));

  /* Carousel – počítadlo */
  const carousel = $("#heroCarousel");
  const counter = $(".carousel-counter", carousel);
  const total = $$(".carousel-item", carousel).length;
  carousel.addEventListener("slid.bs.carousel", (e) => {
    counter.textContent = `${String(e.to + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  });

  /* Graf: kumulatívne výdavky v aktuálnom mesiaci (prekreslí sa aj po zmene témy) */
  let expensesChart;
  function renderExpensesChart() {
    const canvas = $("#expensesChart");
    if (!canvas || !window.Chart) return;
    expensesChart?.destroy();
    const days = today.getDate();
    const perDay = Array(days).fill(0);
    D.transactions.forEach((t) => {
      if (t.date.startsWith(finance.thisMonth) && t.amount < 0 && t.cat !== "Sporenie") perDay[Number(t.date.slice(8)) - 1] += -t.amount;
    });
    let run = 0;
    const cumulative = perDay.map((v) => (run += v));
    const ctx = canvas.getContext("2d");
    const fill = ctx.createLinearGradient(0, 0, 0, 180);
    fill.addColorStop(0, "rgba(107,155,255,.40)");
    fill.addColorStop(1, "rgba(107,155,255,0)");
    const month = today.getMonth() + 1;
    expensesChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: cumulative.map((_, i) => `${i + 1}. ${month}.`),
        datasets: [{ label: "Výdavky spolu", data: cumulative, borderColor: window.NASTENKA_COLORS.action, backgroundColor: fill, fill: true }]
      },
      options: {
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => " " + czk(c.parsed.y) } } },
        scales: {
          x: { grid: { display: false }, ticks: { maxTicksLimit: 6, maxRotation: 0 } },
          y: { beginAtZero: true, ticks: { maxTicksLimit: 4, callback: (v) => czk(v) } }
        }
      }
    });
  }
  renderExpensesChart();
  document.addEventListener("fo:theme", renderExpensesChart);
});

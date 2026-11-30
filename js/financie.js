/* Financie (financie.html) – KPI, grafy, rozpočet, DataTable transakcií */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const { D, $, $$, czk, parseDate, shortDate, isoDate, memberName, finance, today, store, toast, escapeHtml, MONTH_LOCATIVE } = window.FO;
  const C = window.NASTENKA_COLORS;
  const charts = {};
  const pct = (a, b) => (b ? Math.round((a - b) / b * 100) : 0);
  const prevMonthName = MONTH_LOCATIVE[(today.getMonth() + 11) % 12];

  function trendBadge(el, value, goodWhenDown, suffix) {
    if (value === 0) {
      el.className = "trend trend-up";
      el.innerHTML = `<i class="bi bi-dash-lg" aria-hidden="true"></i>rovnako ako v ${suffix.replace("oproti ", "")}`;
      return;
    }
    const down = value < 0;
    const good = goodWhenDown ? down : !down;
    el.className = "trend " + (good ? "trend-up" : "trend-down");
    el.innerHTML = `<i class="bi bi-caret-${down ? "down" : "up"}-fill" aria-hidden="true"></i>${Math.abs(value)} % ${suffix}`;
  }

  const monthTx = () => D.transactions.filter((t) => t.date.startsWith(finance.thisMonth));
  const isExpense = (t) => t.amount < 0 && t.cat !== "Sporenie";

  /* ---------- KPI ---------- */
  function renderKpis() {
    const day = today.getDate();
    const now = finance.monthTotals(finance.thisMonth, day);
    const before = finance.monthTotals(finance.prevMonth, day);
    $("#kpiIncome").textContent = czk(now.income);
    trendBadge($("#kpiIncomeNote"), pct(now.income, before.income), false, `oproti ${prevMonthName}`);
    $("#kpiExpenses").textContent = czk(now.expenses);
    trendBadge($("#kpiExpensesTrend"), pct(now.expenses, before.expenses), true, `oproti ${prevMonthName}`);
    $("#kpiBalance").textContent = czk(now.balance);
    const bal = $("#kpiBalanceNote");
    bal.className = "trend " + (now.balance >= 0 ? "trend-up" : "trend-down");
    bal.innerHTML = now.balance >= 0
      ? '<i class="bi bi-check-lg" aria-hidden="true"></i> Všetko pod kontrolou'
      : '<i class="bi bi-exclamation-triangle" aria-hidden="true"></i> Míňame viac, než zarábame';
    const transfers = D.transactions.filter((t) => t.cat === "Sporenie");
    const savedThisMonth = transfers.filter((t) => t.date.startsWith(finance.thisMonth)).reduce((s, t) => s - t.amount, 0);
    const savedTotal = transfers.reduce((s, t) => s - t.amount, 0);
    $("#kpiSavings").textContent = czk(D.savings.balance + savedTotal);
    $("#kpiSavingsNote").innerHTML = `<i class="bi bi-caret-up-fill" aria-hidden="true"></i>${czk(savedThisMonth)} tento mesiac`;
  }

  /* ---------- Graf: príjmy a výdavky po mesiacoch + ušetrené ---------- */
  const MONTH_SHORT = ["jan", "feb", "mar", "apr", "máj", "jún", "júl", "aug", "sep", "okt", "nov", "dec"];
  function renderFlow() {
    const months = [...new Set(D.transactions.map((t) => t.date.slice(0, 7)))].sort().slice(-3);
    const totals = months.map((m) => finance.monthTotals(m));
    const labels = months.map((m) => {
      const label = MONTH_SHORT[Number(m.slice(5)) - 1] + " " + m.slice(0, 4);
      return m === finance.thisMonth ? `${label} (k ${today.getDate()}. ${today.getMonth() + 1}.)` : label;
    });
    charts.flow?.destroy();
    charts.flow = new Chart($("#flowChart"), {
      type: "bar",
      data: {
        labels,
        datasets: [
          { type: "bar", label: "Príjmy", data: totals.map((t) => t.income), backgroundColor: C.success, maxBarThickness: 42, order: 2 },
          { type: "bar", label: "Výdavky", data: totals.map((t) => t.expenses), backgroundColor: C.danger, maxBarThickness: 42, order: 2 },
          { type: "line", label: "Ušetrené", data: totals.map((t) => t.balance), borderColor: C.text, backgroundColor: C.text,
            borderWidth: 2, pointRadius: 4, pointHoverRadius: 6, tension: 0, order: 1 }
        ]
      },
      options: {
        interaction: { mode: "index", intersect: false },
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${czk(c.parsed.y)}` } } },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true, ticks: { maxTicksLimit: 5, callback: (v) => czk(v) } }
        }
      }
    });
  }

  /* ---------- Donut podľa kategórie ---------- */
  function byCategory() {
    const map = {};
    monthTx().filter(isExpense).forEach((t) => (map[t.cat] = (map[t.cat] || 0) - t.amount));
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }
  function renderDonut() {
    const all = byCategory();
    const top = all.slice(0, 4);
    const rest = all.slice(4).reduce((sum, c) => sum + c[1], 0);
    const cats = rest ? [...top, ["Ostatné spolu", rest]] : top;
    const total = cats.reduce((s, c) => s + c[1], 0);
    const palette = [C.action, C.success, C.warning, C.danger, C.muted];
    charts.donut?.destroy();
    charts.donut = new Chart($("#categoryChart"), {
      type: "doughnut",
      data: { labels: cats.map((c) => c[0]), datasets: [{ data: cats.map((c) => c[1]), backgroundColor: palette, borderColor: C.surface, borderWidth: 2 }] },
      options: { cutout: "70%", plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ` ${czk(c.parsed)}` } } } }
    });
    $("#donutTotal").textContent = czk(total);
    $("#categoryLegend").innerHTML = cats.map((c, i) => `
      <li class="d-flex align-items-center gap-2">
        <span class="legend-dot" style="background:${palette[i]}" aria-hidden="true"></span>
        <span class="flex-grow-1">${c[0]}</span>
        <span class="text-body-secondary">${czk(c[1])}</span>
        <span class="fw-bold text-end" style="min-width:3ch">${Math.round(c[1] / total * 100)} %</span>
      </li>`).join("");
  }

  /* ---------- Top 5 ---------- */
  function renderTop() {
    const top = monthTx().filter(isExpense).sort((a, b) => a.amount - b.amount).slice(0, 5);
    $("#topList").innerHTML = top.map((t, i) => `
      <li class="d-flex align-items-center gap-3">
        <span class="top-rank">${String(i + 1).padStart(2, "0")}</span>
        <span class="flex-grow-1"><span class="fw-bold d-block">${escapeHtml(t.desc)}</span><span class="small text-body-secondary">${shortDate(parseDate(t.date))} · ${t.cat}</span></span>
        <span class="top-amount">${czk(-t.amount)}</span>
      </li>`).join("");
  }

  /* ---------- Rozpočet ---------- */
  function renderBudget() {
    const spent = Object.fromEntries(byCategory());
    $("#budgetList").innerHTML = D.budget.map((b) => {
      const s = spent[b.cat] || 0;
      const p = Math.round(s / b.limit * 100);
      const cls = p >= 100 ? "bg-danger" : p >= 80 ? "bg-warning" : "bg-success";
      return `
        <div class="col">
          <div class="d-flex justify-content-between small mb-1"><span class="fw-bold">${b.cat}</span><span>${czk(s)} / ${czk(b.limit)}</span></div>
          <div class="progress" role="progressbar" aria-label="Čerpanie rozpočtu ${b.cat}" aria-valuenow="${Math.min(p, 100)}" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-bar ${cls}" style="width:${Math.min(p, 100)}%">${p} %</div>
          </div>
        </div>`;
    }).join("");
  }

  /* ---------- DataTable ---------- */
  const typeFilter = { value: "" };
  DataTable.ext.search.push((settings, data, idx, row) => {
    if (settings.nTable.id !== "txTable" || !typeFilter.value) return true;
    return typeFilter.value === "in" ? row.amount > 0 : row.amount < 0;
  });
  const table = new DataTable("#txTable", {
    data: D.transactions,
    autoWidth: false,
    order: [[0, "desc"]],
    pageLength: 10,
    lengthMenu: [10, 25, 50, { label: "Všetky", value: -1 }],
    columns: [
      {
        data: "date", type: "string", className: "text-nowrap",
        render: (d, type) => {
          if (type === "filter") return shortDate(parseDate(d));
          if (type !== "display") return d;
          const dt = parseDate(d);
          // na mobile bez roka, aby sa tabuľka zmestila na šírku
          return `<span class="d-none d-sm-inline">${shortDate(dt)}</span><span class="d-sm-none">${dt.getDate()}. ${dt.getMonth() + 1}.</span>`;
        }
      },
      {
        data: "desc",
        render: (d, type, row) => (type === "display"
          ? `${escapeHtml(d)}<div class="d-md-none small text-body-secondary mt-1">${row.cat} · <span class="member-chip" data-member="${row.member}">${memberName(row.member)}</span></div>`
          : d)
      },
      { data: "cat" },
      { data: "member", render: (d, type) => (type === "display" ? `<span class="member-chip" data-member="${d}">${memberName(d)}</span>` : memberName(d)) },
      { data: "account" },
      {
        data: "amount", type: "num", className: "text-end text-nowrap",
        render: (d, type) => (type === "display"
          ? `<span class="${d > 0 ? "text-success" : ""} fw-bold">${d > 0 ? "+" : "−"}\u00a0<span class="d-none d-sm-inline">${czk(Math.abs(d), 2)}</span><span class="d-sm-none">${czk(Math.abs(d))}</span></span>`
          : d)
      }
    ],
    language: {
      search: "Hľadať:",
      searchPlaceholder: "platba, kategória, člen…",
      lengthMenu: "Zobraziť _MENU_ riadkov",
      info: "Zobrazené _START_–_END_ z _TOTAL_ platieb",
      infoEmpty: "Žiadne platby",
      infoFiltered: "(vyfiltrované z _MAX_)",
      zeroRecords: "Nič sa nenašlo. Skús iné slovo.",
      emptyTable: "Zatiaľ žiadne platby",
      paginate: { first: "Prvá", previous: "‹", next: "›", last: "Posledná" },
      aria: { sortAscending: ": zoradiť vzostupne", sortDescending: ": zoradiť zostupne" }
    }
  });
  $$('input[name="txType"]').forEach((r) => r.addEventListener("change", () => { typeFilter.value = r.value; table.draw(); }));

  /* Responzívne stĺpce: skrývame ich cez DataTables (nie CSS), aby tabuľka vždy vyplnila celú šírku */
  const mqMd = window.matchMedia("(min-width: 768px)");
  const mqLg = window.matchMedia("(min-width: 992px)");
  function fitColumns() {
    table.column(2).visible(mqMd.matches, false); // Kategória
    table.column(3).visible(mqMd.matches, false); // Člen
    table.column(4).visible(mqLg.matches, false); // Účet
    table.columns.adjust().draw(false);
  }
  mqMd.addEventListener("change", fitColumns);
  mqLg.addEventListener("change", fitColumns);
  fitColumns();

  /* ---------- Export CSV (aktuálne vyfiltrované riadky) ---------- */
  $("#exportCsv").addEventListener("click", () => {
    const rows = table.rows({ search: "applied", order: "applied" }).data().toArray();
    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [["Dátum", "Popis", "Kategória", "Člen", "Účet", "Suma (Kč)"].map(esc).join(";")]
      .concat(rows.map((t) => [t.date, t.desc, t.cat, memberName(t.member), t.account, t.amount].map(esc).join(";")));
    const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `transakcie-${isoDate(today)}.csv` });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(`Exportovaných ${rows.length} platieb`, "bi-download");
  });

  /* ---------- Pridať platbu ---------- */
  const form = $("#paymentForm");
  const cats = [...new Set(D.budget.map((b) => b.cat).concat(["Príjem"]))];
  $("#payCat").innerHTML = cats.map((c) => `<option>${c}</option>`).join("");
  $("#payDate").value = isoDate(today);
  $$('input[name="payType"]').forEach((r) => r.addEventListener("change", () => {
    $("#payCat").value = r.value === "in" ? "Príjem" : "Potraviny";
  }));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
    const sign = $("#payTypeIn").checked ? 1 : -1;
    const tx = {
      id: Date.now(),
      date: $("#payDate").value,
      desc: $("#payDesc").value.trim(),
      cat: $("#payCat").value,
      member: $("#payMember").value,
      account: "Spoločný",
      amount: sign * Math.abs(Number($("#payAmount").value))
    };
    D.transactions.unshift(tx);
    store.set("payments", [tx, ...store.get("payments", [])]);
    table.row.add(tx).draw();
    renderAll();
    bootstrap.Modal.getInstance($("#paymentModal")).hide();
    form.reset(); form.classList.remove("was-validated"); $("#payDate").value = isoDate(today);
    toast(`Platba „${tx.desc}“ uložená`);
  });

  function renderAll() { renderKpis(); renderFlow(); renderDonut(); renderTop(); renderBudget(); }
  document.addEventListener("fo:theme", () => { renderFlow(); renderDonut(); });
  renderAll();
});

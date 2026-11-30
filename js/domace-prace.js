/* Domáce práce (domace-prace.html) – rozpis týždňa, body a odmeny, história */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const { D, $, $$, store, toast, memberIds, memberName, initial, current, chores, WEEKDAY_LONG, escapeHtml } = window.FO;
  const DAY_SHORT = ["Po", "Ut", "St", "Št", "Pi", "So", "Ne"];
  let selectedDay = chores.todayDow;

  /* ---------- záložky podľa #hash (aj z menu) ---------- */
  const openTabFromHash = () => {
    const id = { "#body": "#tab-body", "#historia": "#tab-historia" }[location.hash] || "#tab-rozpis";
    bootstrap.Tab.getOrCreateInstance($(id)).show();
  };
  openTabFromHash();
  window.addEventListener("hashchange", openTabFromHash);
  $$("#choreTabs button").forEach((b) => b.addEventListener("shown.bs.tab", () => {
    const hash = { "tab-body": "#body", "tab-historia": "#historia" }[b.id] || " ";
    history.replaceState(null, "", hash === " " ? location.pathname : hash);
    if (b.id === "tab-historia") renderHistory();
  }));

  /* ---------- výber dňa ---------- */
  function renderDays() {
    $("#dayPills").innerHTML = DAY_SHORT.map((d, i) => {
      const day = i + 1;
      const free = chores.freeCount(day);
      return `<button type="button" class="nav-link ${day === selectedDay ? "active" : ""}" data-day="${day}" aria-pressed="${day === selectedDay}"
        aria-label="${WEEKDAY_LONG[i]}${free ? `, ${free} voľné úlohy` : ""}">${d}${free ? `<span class="badge-dot" aria-hidden="true">${free}</span>` : ""}</button>`;
    }).join("");
    $$("#dayPills [data-day]").forEach((b) => b.addEventListener("click", () => { selectedDay = Number(b.dataset.day); renderAll(); }));
  }

  /* ---------- karty úloh ---------- */
  function choreCard(c) {
    const s = chores.get(c.id, selectedDay);
    const me = current();
    const past = selectedDay < chores.todayDow;
    let state = "free", action;
    if (s.done) {
      state = "done";
      action = `<button type="button" class="btn btn-sm btn-link text-reset" data-act="undo" data-id="${c.id}" aria-label="Vrátiť úlohu ${escapeHtml(c.name)} medzi nesplnené"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i></button>
                <i class="bi bi-check-circle-fill fs-3 text-success" aria-hidden="true"></i>`;
    } else if (!s.owner) {
      action = `<button type="button" class="btn btn-outline-primary" data-act="claim" data-id="${c.id}">Beriem si</button>`;
    } else if (s.owner === me) {
      state = "claimed";
      action = `<button type="button" class="btn btn-success" data-act="done" data-id="${c.id}"><i class="bi bi-check-lg" aria-hidden="true"></i> Hotovo</button>
                <button type="button" class="btn btn-sm btn-link text-reset" data-act="release" data-id="${c.id}" aria-label="Uvoľniť úlohu ${escapeHtml(c.name)}"><i class="bi bi-x-lg" aria-hidden="true"></i></button>`;
    } else {
      state = "claimed";
      action = `<span class="avatar avatar-outline" data-member="${s.owner}" title="${memberName(s.owner)}">${initial(s.owner)}</span>`;
    }
    const meta = s.done ? `${memberName(s.owner)} · hotovo` : s.owner ? `${memberName(s.owner)} · ${c.stars} ★` : `Voľná úloha · ${c.stars} ★`;
    return `
      <div class="col">
        <article class="chore" data-state="${state}" ${s.owner ? `data-owner="${s.owner}"` : ""}>
          <span class="chore-tile" aria-hidden="true">${c.icon}</span>
          <div class="flex-grow-1 min-w-0">
            <h3 class="chore-name">${escapeHtml(c.name)}</h3>
            <div class="chore-meta">${meta}${past && !s.done && s.owner ? ' · <span class="text-warning">nesplnené</span>' : ""}</div>
          </div>
          <div class="d-flex align-items-center gap-1">${action}</div>
        </article>
      </div>`;
  }

  function renderList() {
    const list = chores.forDay(selectedDay);
    const isToday = selectedDay === chores.todayDow;
    $("#dayTitle").textContent = `${isToday ? "Dnes · " : ""}${WEEKDAY_LONG[selectedDay - 1]}`;
    $("#choreList").innerHTML = list.length ? list.map(choreCard).join("") : '<p class="text-body-secondary">V tento deň nie sú žiadne úlohy.</p>';
    $$("#choreList [data-act]").forEach((b) => b.addEventListener("click", () => act(b.dataset.act, b.dataset.id)));
  }

  function act(type, id) {
    const c = D.chores.find((x) => x.id === id);
    const me = current();
    if (type === "claim") { chores.set(id, selectedDay, { owner: me }); toast(`${memberName(me)} si berie: ${c.name}`, "bi-hand-thumbs-up"); }
    if (type === "release") { chores.set(id, selectedDay, { owner: null }); toast(`Úloha ${c.name} je opäť voľná`, "bi-arrow-repeat"); }
    if (type === "done") { chores.set(id, selectedDay, { done: true }); toast(`+${c.stars} ★ pre ${memberName(me)} – ${c.name} hotovo!`, "bi-star-fill"); }
    if (type === "undo") { chores.set(id, selectedDay, { done: false }); }
  }

  /* ---------- bočný panel ---------- */
  function renderSide() {
    const st = chores.stats();
    const me = st[current()];
    $("#myRing").style.setProperty("--value", me.pct);
    $("#myPct").textContent = `${me.pct} %`;
    $("#myCount").textContent = `${me.done} / ${me.assigned} úloh`;
    $("#myStars").textContent = me.stars;
    const sorted = memberIds.map((id) => [id, st[id].stars]).sort((a, b) => b[1] - a[1]);
    const max = Math.max(20, ...sorted.map((x) => x[1]));
    $("#rankList").innerHTML = sorted.map(([id, n]) => `
      <li class="rank-row">
        <span class="avatar" data-member="${id}" aria-hidden="true">${initial(id)}</span>
        <span class="fw-semibold">${memberName(id)}</span>
        <span class="rank-bar" role="img" aria-label="${memberName(id)}: ${n} hviezdičiek"><span style="--value:${Math.round(n / max * 100)}; --bar: var(--member-${id})"></span></span>
        <span class="rank-count">${n} ★</span>
      </li>`).join("");
  }

  /* ---------- body a odmeny ---------- */
  function renderRewards() {
    const st = chores.stats();
    $("#starCards").innerHTML = memberIds.map((id) => {
      const s = st[id];
      return `
        <div class="col">
          <div class="widget text-center">
            <div class="ring ring-xl mx-auto" data-member="${id}" style="--value:${s.pct}" role="img" aria-label="${memberName(id)}: ${s.pct} % úloh splnených">
              <span><span class="ring-value d-block">${s.stars} ★</span><span class="ring-label">${s.done} / ${s.assigned} úloh</span></span>
            </div>
            <h3 class="h5 fw-bolder mt-3 mb-0">${memberName(id)}</h3>
            <span class="small text-body-secondary">${s.pct} % splnených úloh</span>
          </div>
        </div>`;
    }).join("");
    const total = memberIds.reduce((sum, id) => sum + st[id].stars, 0);
    $("#rewardList").innerHTML = D.rewards.map((r) => {
      const p = Math.min(100, Math.round(total / r.stars * 100));
      const done = total >= r.stars;
      return `
        <div class="col-md-4">
          <div class="reward ${done ? "reward-done" : ""}">
            <span class="fs-1" aria-hidden="true">${r.icon}</span>
            <h3 class="h6 fw-bolder mt-2 mb-1">${r.name}</h3>
            <div class="small text-body-secondary mb-2">${Math.min(total, r.stars)} / ${r.stars} ★ ${done ? "· získané!" : ""}</div>
            <div class="progress" role="progressbar" aria-label="Postup k odmene ${r.name}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-bar ${done ? "bg-success" : "bg-warning"}" style="width:${p}%">${p} %</div>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  /* ---------- história ---------- */
  let chart;
  function renderHistory() {
    if (!window.Chart) return;
    const data = memberIds.map((id) => DAY_SHORT.map((_, i) =>
      D.chores.filter((c) => c.days.includes(i + 1)).filter((c) => { const s = chores.get(c.id, i + 1); return s.done && s.owner === id; }).length));
    chart?.destroy();
    chart = new Chart($("#historyChart"), {
      type: "bar",
      data: {
        labels: DAY_SHORT,
        datasets: memberIds.map((id, k) => ({ label: memberName(id), data: data[k], backgroundColor: window.NASTENKA_COLORS.members[id], stack: "s" }))
      },
      options: {
        plugins: { legend: { position: "bottom" } },
        scales: { x: { stacked: true, grid: { display: false } }, y: { stacked: true, beginAtZero: true, ticks: { precision: 0 } } }
      }
    });
    const done = [];
    for (let d = chores.todayDow; d >= 1; d--) {
      chores.forDay(d).forEach((c) => { const s = chores.get(c.id, d); if (s.done) done.push({ c, s, d }); });
    }
    $("#doneList").innerHTML = done.slice(0, 8).map(({ c, s, d }) => `
      <li class="list-group-item d-flex align-items-center gap-3">
        <span class="fs-4" aria-hidden="true">${c.icon}</span>
        <span class="flex-grow-1"><span class="fw-bold d-block">${escapeHtml(c.name)}</span><span class="small text-body-secondary">${WEEKDAY_LONG[d - 1]}</span></span>
        <span class="member-chip" data-member="${s.owner}">${memberName(s.owner)}</span>
      </li>`).join("");
  }

  /* ---------- automatické rozdelenie ---------- */
  $("#autoAssign").addEventListener("click", () => {
    let n = 0;
    const load = Object.fromEntries(memberIds.map((id) => [id, chores.stats()[id].assigned]));
    for (let d = chores.todayDow; d <= 7; d++) {
      chores.forDay(d).forEach((c) => {
        if (chores.get(c.id, d).owner) return;
        const who = memberIds.slice().sort((a, b) => load[a] - load[b])[0];
        chores.set(c.id, d, { owner: who }); load[who]++; n++;
      });
    }
    toast(n ? `Rozdelených ${n} voľných úloh` : "Všetky úlohy už niekto má", "bi-shuffle");
  });

  /* ---------- nová úloha ---------- */
  $("#chDays").innerHTML = DAY_SHORT.map((d, i) => `
    <input type="checkbox" class="btn-check" id="chD${i + 1}" value="${i + 1}" ${i < 5 ? "checked" : ""}>
    <label class="btn btn-sm btn-outline-primary" for="chD${i + 1}">${d}</label>`).join("");
  const form = $("#choreForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const days = $$("#chDays input:checked").map((x) => Number(x.value));
    $("#chDaysError").classList.toggle("d-none", days.length > 0);
    $("#chDaysError").classList.toggle("d-block", days.length === 0);
    if (!form.checkValidity() || !days.length) { form.classList.add("was-validated"); return; }
    const chore = {
      id: "c" + Date.now(),
      icon: $("#chIcon").value,
      name: $("#chName").value.trim(),
      stars: Number(form.querySelector('input[name="chStars"]:checked').value),
      days,
      owner: $("#chOwner").value || null
    };
    D.chores.push(chore);
    store.set("custom-chores", [...store.get("custom-chores", []), chore]);
    days.filter((d) => d >= chores.todayDow).forEach((d) => chores.set(chore.id, d, { owner: chore.owner, done: false }));
    bootstrap.Modal.getInstance($("#choreModal")).hide();
    form.reset(); form.classList.remove("was-validated");
    toast(`Úloha ${chore.icon} ${chore.name} pridaná`);
  });

  function renderAll() { renderDays(); renderList(); renderSide(); renderRewards(); if ($("#tab-historia").classList.contains("active")) renderHistory(); }
  document.addEventListener("fo:chores", renderAll);
  document.addEventListener("fo:member", renderAll);
  document.addEventListener("fo:theme", () => { if ($("#tab-historia").classList.contains("active")) renderHistory(); });
  renderAll();
});

/* Režim nástenky (nastenka.html) – tablet na chladničke */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const { D, $, $$, store, toast, memberIds, memberName, initial, chores, upcoming, parseDate, WEEKDAY_SHORT, escapeHtml } = window.FO;
  const d = chores.todayDow;

  /* hodiny */
  const tick = () => ($("#clock").textContent = new Date().toLocaleTimeString("sk-SK", { hour: "2-digit", minute: "2-digit" }));
  tick(); setInterval(tick, 15000);

  /* celá obrazovka */
  $("#fullscreen").addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => toast("Celá obrazovka nie je dostupná", "bi-info-circle"));
    else document.exitFullscreen();
  });

  function render() {
    const today = chores.forDay(d);
    $("#todaySummary").textContent = `${memberIds.length} členovia · ${today.length} úloh dnes`;
    $("#kioskMembers").innerHTML = memberIds.map((id) => {
      const mine = today.filter((c) => chores.get(c.id, d).owner === id);
      const done = mine.filter((c) => chores.get(c.id, d).done);
      const next = mine.find((c) => !chores.get(c.id, d).done);
      const all = mine.length && done.length === mine.length;
      return `
        <div class="col">
          <article class="kiosk-card" data-member="${id}">
            <div class="d-flex align-items-center gap-2 mb-3">
              <span class="avatar avatar-outline" data-member="${id}" aria-hidden="true">${initial(id)}</span>
              <h3 class="h4 fw-bolder mb-0">${memberName(id)}</h3>
            </div>
            <div class="kiosk-task" aria-hidden="true">${next ? next.icon : all ? "🎉" : "😎"}</div>
            <p class="h5 fw-bolder mt-3 mb-1">${next ? escapeHtml(next.name) : all ? "Všetko hotové!" : "Dnes voľno"}</p>
            <p class="small ${all ? "text-success" : "text-body-secondary"}">${mine.length ? `${done.length} z ${mine.length} úloh hotových` : "Žiadna úloha"}${next ? ` · ${next.stars} ★` : ""}</p>
            ${next
              ? `<button type="button" class="btn btn-me btn-lg w-100" data-done="${next.id}" data-who="${id}">Označiť ako hotové</button>`
              : `<a class="btn btn-outline-primary btn-lg w-100" href="domace-prace.html">Pozrieť úlohy</a>`}
          </article>
        </div>`;
    }).join("");
    $$("[data-done]").forEach((b) => b.addEventListener("click", () => {
      const c = D.chores.find((x) => x.id === b.dataset.done);
      chores.set(c.id, d, { done: true });
      toast(`Super, ${memberName(b.dataset.who)}! +${c.stars} ★ za ${c.name}`, "bi-star-fill");
    }));

    const st = chores.stats();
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

  const ev = upcoming(1)[0];
  if (ev) {
    const dt = parseDate(ev.date);
    $("#kioskEvent").innerHTML = `
      <div class="d-flex align-items-center gap-3">
        <div class="kiosk-date" data-member="${ev.member}"><b>${dt.getDate()}</b><small>${WEEKDAY_SHORT[dt.getDay()]}</small></div>
        <div>
          <p class="h4 fw-bolder mb-1">${escapeHtml(ev.title)}</p>
          <p class="mb-0 text-body-secondary">${ev.time} – ${ev.end} · ${escapeHtml(ev.place)}</p>
          <span class="member-chip mt-2" data-member="${ev.member}">${memberName(ev.member)}</span>
        </div>
      </div>`;
  }
  $("#kioskShop").textContent = store.get("shopping", D.shopping).filter((s) => !s.done).length;

  document.addEventListener("fo:chores", render);
  render();
});

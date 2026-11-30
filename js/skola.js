/* Škola a krúžky (skola.html) – záložky podľa člena, oznamy (accordion), rozvrh krúžkov */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const { D, $, czk, memberName, initial, parseDate, shortDate, current, escapeHtml } = window.FO;
  const order = ["risko", "samik", "daska", "vlada"]; // deti prvé
  const DAY_ORDER = ["Pondelok", "Utorok", "Streda", "Štvrtok", "Piatok", "Sobota", "Nedeľa"];

  /* ---------- záložky (4) ---------- */
  const start = order.includes(current()) ? current() : "risko";
  $("#memberTabs").innerHTML = order.map((id) => `
    <li class="nav-item" role="presentation">
      <button class="nav-link d-flex align-items-center gap-2 ${id === start ? "active" : ""}" id="t-${id}" data-bs-toggle="tab" data-bs-target="#p-${id}" type="button" role="tab" aria-controls="p-${id}" aria-selected="${id === start}">
        <span class="avatar avatar-sm avatar-outline" data-member="${id}" aria-hidden="true">${initial(id)}</span>${memberName(id)}
        <span class="badge rounded-pill text-bg-secondary">${D.school[id].notices.length}</span>
      </button>
    </li>`).join("");

  $("#memberPanes").innerHTML = order.map((id) => {
    const s = D.school[id];
    const clubs = D.clubs.filter((c) => c.member === id);
    return `
      <div class="tab-pane fade ${id === start ? "show active" : ""}" id="p-${id}" role="tabpanel" aria-labelledby="t-${id}" tabindex="0">
        <div class="row g-4">
          <div class="col-lg-8">
            <p class="fw-bold mb-2"><i class="bi bi-building" aria-hidden="true"></i> ${escapeHtml(s.institution)}</p>
            <div class="accordion" id="acc-${id}">
              ${s.notices.map((n, i) => `
                <div class="accordion-item">
                  <h3 class="accordion-header">
                    <button class="accordion-button ${i ? "collapsed" : ""}" type="button" data-bs-toggle="collapse" data-bs-target="#n-${id}-${i}" aria-expanded="${!i}" aria-controls="n-${id}-${i}">
                      <span class="me-2 small text-body-secondary">${shortDate(parseDate(n.date))}</span> ${escapeHtml(n.title)}
                    </button>
                  </h3>
                  <div id="n-${id}-${i}" class="accordion-collapse collapse ${i ? "" : "show"}" data-bs-parent="#acc-${id}">
                    <div class="accordion-body">${escapeHtml(n.text)}</div>
                  </div>
                </div>`).join("")}
            </div>
          </div>
          <div class="col-lg-4">
            <h3 class="h6 fw-bolder">Krúžky</h3>
            <ul class="list-group">
              ${clubs.map((c) => `<li class="list-group-item d-flex justify-content-between align-items-center gap-2">
                  <span><span class="fw-bold d-block">${escapeHtml(c.name)}</span><span class="small text-body-secondary">${c.day} · ${c.time}</span></span>
                  <span class="text-nowrap">${c.price ? czk(c.price) : "—"}</span></li>`).join("") || '<li class="list-group-item text-body-secondary">Žiadne krúžky</li>'}
            </ul>
          </div>
        </div>
      </div>`;
  }).join("");

  /* ---------- rozvrh krúžkov ---------- */
  const sorted = D.clubs.slice().sort((a, b) => DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day) || a.time.localeCompare(b.time));
  $("#clubTable").innerHTML = sorted.map((c) => `
    <tr>
      <th scope="row">${c.day}</th>
      <td>${escapeHtml(c.name)}</td>
      <td><span class="member-chip" data-member="${c.member}">${memberName(c.member)}</span></td>
      <td class="text-nowrap">${c.time}</td>
      <td>${escapeHtml(c.place)}</td>
      <td class="text-end text-nowrap">${c.price ? czk(c.price) : "—"}</td>
    </tr>`).join("");
  // mobil: kartičky zoskupené podľa dňa (bez posúvania tabuľky do strany)
  const days = [...new Set(sorted.map((c) => c.day))];
  $("#clubCards").innerHTML = days.map((day) => `
    <section>
      <h3 class="cat-title mb-2">${day}</h3>
      <ul class="list-unstyled d-grid gap-2 mb-0">
        ${sorted.filter((c) => c.day === day).map((c) => `
          <li class="club-card" data-member="${c.member}">
            <div class="d-flex justify-content-between align-items-start gap-2">
              <span class="fw-bolder">${escapeHtml(c.name)}</span>
              <span class="member-chip" data-member="${c.member}">${memberName(c.member)}</span>
            </div>
            <div class="small text-body-secondary mt-1">
              <i class="bi bi-clock" aria-hidden="true"></i> ${c.time} · <i class="bi bi-geo-alt" aria-hidden="true"></i> ${escapeHtml(c.place)}
              <span class="float-end text-body fw-bold">${c.price ? czk(c.price) : "—"}</span>
            </div>
          </li>`).join("")}
      </ul>
    </section>`).join("");
  $("#clubTotal").textContent = czk(D.clubs.reduce((s, c) => s + c.price, 0));
});

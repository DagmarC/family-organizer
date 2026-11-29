/* Galéria (galeria.html) – filter albumov + modal s listovaním */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const { D, $, $$, parseDate, shortDate, escapeHtml } = window.FO;
  const modal = new bootstrap.Modal($("#photoModal"));
  let shown = [], idx = 0;

  function render(album) {
    shown = D.gallery.filter((p) => !album || p.album === album);
    $("#photoGrid").innerHTML = shown.map((p, i) => `
      <div class="col">
        <figure class="card photo-card h-100 mb-0">
          <button type="button" class="photo-btn" data-i="${i}" aria-label="Zväčšiť fotku: ${escapeHtml(p.title)}">
            <img src="${p.img}" class="card-img-top" alt="${escapeHtml(p.alt)}" loading="lazy" width="800" height="560">
          </button>
          <figcaption class="card-body">
            <div class="d-flex justify-content-between align-items-start gap-2">
              <h2 class="h6 fw-bolder mb-1">${escapeHtml(p.title)}</h2>
              <span class="badge rounded-pill text-bg-secondary">${p.album}</span>
            </div>
            <p class="small text-body-secondary mb-0">${shortDate(parseDate(p.date))}</p>
          </figcaption>
        </figure>
      </div>`).join("");
    $$(".photo-btn").forEach((b) => b.addEventListener("click", () => open(Number(b.dataset.i))));
  }

  function open(i) {
    idx = (i + shown.length) % shown.length;
    const p = shown[idx];
    $("#photoTitle").textContent = p.title;
    $("#photoImg").src = p.img;
    $("#photoImg").alt = p.alt;
    $("#photoCredit").innerHTML = `Foto: ${escapeHtml(p.credit)} / <a href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a>`;
    $("#photoText").textContent = p.text;
    $("#photoMeta").textContent = `${p.album} · ${shortDate(parseDate(p.date))} · ${idx + 1} / ${shown.length}`;
    modal.show();
  }
  $("#photoPrev").addEventListener("click", () => open(idx - 1));
  $("#photoNext").addEventListener("click", () => open(idx + 1));
  $("#photoModal").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") open(idx - 1);
    if (e.key === "ArrowRight") open(idx + 1);
  });

  $$('input[name="album"]').forEach((r) => r.addEventListener("change", () => render(r.value)));
  // galeria.html#skolka otvorí rovno album Škôlka (odkaz z menu)
  const preset = { "#skolka": "al-skolka", "#skola": "al-skolka", "#vylety": "al-vylety", "#doma": "al-doma" }[location.hash];
  if (preset) { $("#" + preset).checked = true; render($("#" + preset).value); } else render("");
});

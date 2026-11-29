/* Galéria (galeria.html) – mozaika, filter albumov, lightbox s miniatúrami a swipe */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const { D, $, $$, parseDate, shortDate, escapeHtml } = window.FO;
  const modalEl = $("#photoModal");
  const modal = new bootstrap.Modal(modalEl);
  let shown = [], idx = 0;

  /* ---------- mozaika ---------- */
  function render(album) {
    shown = D.gallery.filter((p) => !album || p.album === album);
    // pri filtri sú dlaždice rovnaké, mozaika len pre "Všetko"
    $("#photoGrid").classList.toggle("is-filtered", !!album);
    $("#photoGrid").innerHTML = shown.map((p, i) => `
      <button type="button" class="tile ${p.shape ? "tile-" + p.shape : ""}" data-i="${i}" aria-label="Otvoriť fotku: ${escapeHtml(p.title)}">
        <img src="${p.img}" alt="${escapeHtml(p.alt)}" loading="${i < 3 ? "eager" : "lazy"}">
        <span class="tile-album">${escapeHtml(p.album)}</span>
        <span class="tile-zoom" aria-hidden="true"><i class="bi bi-arrows-angle-expand"></i></span>
        <span class="tile-caption">
          <span class="tile-title">${escapeHtml(p.title)}</span>
          <span class="tile-date">${shortDate(parseDate(p.date))}</span>
        </span>
      </button>`).join("");
    $$("#photoGrid .tile").forEach((b) => b.addEventListener("click", () => open(Number(b.dataset.i))));
    $("#photoThumbs").innerHTML = shown.map((p, i) => `
      <button type="button" class="lb-thumb" data-i="${i}" aria-label="Fotka ${i + 1}: ${escapeHtml(p.title)}">
        <img src="${p.img}" alt="" loading="lazy">
      </button>`).join("");
    $$("#photoThumbs .lb-thumb").forEach((b) => b.addEventListener("click", () => show(Number(b.dataset.i))));
  }

  /* ---------- lightbox ---------- */
  function show(i) {
    idx = (i + shown.length) % shown.length;
    const p = shown[idx];
    const img = $("#photoImg");
    const src = p.full || p.img;
    img.classList.add("is-changing");
    const pre = new Image();
    pre.onload = pre.onerror = () => {
      img.src = src;
      img.alt = p.alt;
      if (pre.naturalWidth) { img.width = pre.naturalWidth; img.height = pre.naturalHeight; }
      requestAnimationFrame(() => img.classList.remove("is-changing"));
    };
    pre.src = src;
    $("#photoTitle").textContent = p.title;
    $("#photoAlbum").textContent = p.album;
    $("#photoText").textContent = p.text;
    $("#photoMeta").textContent = shortDate(parseDate(p.date));
    $("#photoCredit").innerHTML = `Foto: ${escapeHtml(p.credit)} / <a href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a>`;
    $("#photoCounter").textContent = `${idx + 1} / ${shown.length}`;
    $("#photoOpen").href = src;
    $$("#photoThumbs .lb-thumb").forEach((t, k) => {
      t.classList.toggle("active", k === idx);
      t.setAttribute("aria-current", k === idx ? "true" : "false");
    });
    const single = shown.length < 2;
    $("#photoPrev").hidden = single;
    $("#photoNext").hidden = single;
  }
  function open(i) { show(i); modal.show(); }
  modalEl.addEventListener("shown.bs.modal", () => {
    $("#photoThumbs .lb-thumb.active")?.scrollIntoView({ block: "nearest", inline: "center" });
  });

  $("#photoPrev").addEventListener("click", () => show(idx - 1));
  $("#photoNext").addEventListener("click", () => show(idx + 1));
  modalEl.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });

  /* swipe na dotykových zariadeniach */
  let startX = null;
  const stage = $("#lbStage");
  stage.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") startX = e.clientX; });
  stage.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  });

  /* ---------- filter ---------- */
  $$('input[name="album"]').forEach((r) => r.addEventListener("change", () => render(r.value)));
  // galeria.html#skolka otvorí rovno album (odkaz z menu)
  const preset = { "#skolka": "al-skolka", "#skola": "al-skolka", "#vylety": "al-vylety", "#doma": "al-doma" }[location.hash];
  if (preset) { $("#" + preset).checked = true; render($("#" + preset).value); } else render("");
});

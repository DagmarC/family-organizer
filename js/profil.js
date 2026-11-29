/* Môj profil (profil.html) – formulár s validáciou, členovia, nastavenia */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const { D, $, $$, store, toast, memberIds, memberName, initial, current, setMember, chores, isoDate, today } = window.FO;

  const DEFAULTS = {
    daska: { fullName: "Dagmar Nováková", nickname: "Daška", role: "dospelý", birthDate: "1990-05-24", color: "daska", email: "daska@rodina.sk", phone: "777 123 456", favChores: ["varenie", "nakupy"], clubs: ["keramika"], note: "V stredu poobede vyzdvihujem deti ja." },
    vlada: { fullName: "Vladimír Novák", nickname: "Vláďa", role: "dospelý", birthDate: "1988-02-11", color: "vlada", email: "vlada@rodina.sk", phone: "", favChores: ["pranie", "zahrada"], clubs: ["futbal"], note: "" },
    risko: { fullName: "Richard Novák", nickname: "Riško", role: "dieťa", birthDate: "2019-09-03", color: "risko", email: "rodicia@rodina.sk", phone: "", favChores: ["zahrada"], clubs: ["klavir", "florbal"], note: "Rád polieva kvety." },
    samik: { fullName: "Samuel Novák", nickname: "Samík", role: "dieťa", birthDate: "2021-04-17", color: "samik", email: "rodicia@rodina.sk", phone: "", favChores: ["upratovanie"], clubs: ["plavanie", "vytvarna"], note: "" }
  };
  const form = $("#profileForm");
  const load = (id) => ({ ...DEFAULTS[id], notifyChores: true, notifyEvents: true, avatarIcon: "initial", avatarData: null, ...store.get("profile-" + id, {}) });

  /* ---------- naplnenie formulára ---------- */
  function fill(id) {
    const p = load(id);
    form.classList.remove("was-validated");
    form.fullName.value = p.fullName;
    form.nickname.value = p.nickname;
    $$('input[name="role"]').forEach((r) => (r.checked = r.value === p.role));
    form.birthDate.value = p.birthDate || "";
    form.color.value = p.color;
    form.email.value = p.email;
    form.phone.value = p.phone;
    $$('input[name="favChores"]').forEach((c) => (c.checked = p.favChores.includes(c.value)));
    form.notifyChores.checked = p.notifyChores;
    form.notifyEvents.checked = p.notifyEvents;
    Array.from(form.clubs.options).forEach((o) => (o.selected = p.clubs.includes(o.value)));
    form.note.value = p.note;
    $$('input[name="avatarIcon"]').forEach((r) => (r.checked = r.value === p.avatarIcon));
    form.avatarFile.value = "";
    showAvatar(p.avatarData);
    $("#sideRole").textContent = p.role === "dieťa" ? "Dieťa" : "Dospelý";
    updateNoteCount(); updateSwatch();
  }

  function showAvatar(dataUrl) {
    const img = $("#avatarPreview");
    if (dataUrl) { img.src = dataUrl; img.classList.remove("d-none"); $("#avatarInitialPreview").classList.add("d-none"); }
    else { img.removeAttribute("src"); img.classList.add("d-none"); $("#avatarInitialPreview").classList.remove("d-none"); }
  }
  const updateNoteCount = () => ($("#noteCount").textContent = form.note.value.length);
  const updateSwatch = () => ($("#colorSwatch").style.background = `var(--member-${form.color.value})`);
  form.note.addEventListener("input", updateNoteCount);
  form.color.addEventListener("change", updateSwatch);

  /* ---------- fotka: kontrola veľkosti + náhľad ---------- */
  let pendingAvatar;
  form.avatarFile.addEventListener("change", () => {
    const file = form.avatarFile.files[0];
    const err = $("#avatarError");
    pendingAvatar = undefined;
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      form.avatarFile.setCustomValidity("Súbor je príliš veľký");
      form.avatarFile.classList.add("is-invalid"); err.classList.remove("d-none");
      return;
    }
    form.avatarFile.setCustomValidity("");
    form.avatarFile.classList.remove("is-invalid"); err.classList.add("d-none");
    const reader = new FileReader();
    reader.onload = () => { pendingAvatar = reader.result; showAvatar(pendingAvatar); };
    reader.readAsDataURL(file);
  });

  /* ---------- vlastná validácia dátumu ---------- */
  form.birthDate.max = isoDate(today);
  form.birthDate.addEventListener("input", () => {
    form.birthDate.setCustomValidity(form.birthDate.value && form.birthDate.value > isoDate(today) ? "budúcnosť" : "");
  });
  form.phone.addEventListener("input", () => {
    const digits = form.phone.value.replace(/\D/g, "");
    form.phone.setCustomValidity(form.phone.value && digits.length !== 9 ? "9 číslic" : "");
  });

  /* ---------- uloženie ---------- */
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      const first = form.querySelector(":invalid");
      if (first) first.focus();
      toast("Skontroluj označené polia", "bi-exclamation-triangle");
      return;
    }
    const id = current();
    const prev = load(id);
    const data = {
      fullName: form.fullName.value.trim(),
      nickname: form.nickname.value.trim(),
      role: form.querySelector('input[name="role"]:checked').value,
      birthDate: form.birthDate.value,
      color: form.color.value,
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      favChores: $$('input[name="favChores"]:checked').map((c) => c.value),
      notifyChores: form.notifyChores.checked,
      notifyEvents: form.notifyEvents.checked,
      clubs: Array.from(form.clubs.selectedOptions).map((o) => o.value),
      note: form.note.value.trim(),
      avatarIcon: form.querySelector('input[name="avatarIcon"]:checked').value,
      avatarData: pendingAvatar !== undefined ? pendingAvatar : prev.avatarData
    };
    store.set("profile-" + id, data);
    form.classList.remove("was-validated");
    $("#sideRole").textContent = data.role === "dieťa" ? "Dieťa" : "Dospelý";
    renderMembers();
    toast(`Profil ${data.nickname} uložený`, "bi-check-circle");
  });
  form.addEventListener("reset", (e) => { e.preventDefault(); fill(current()); toast("Zmeny zrušené", "bi-arrow-counterclockwise"); });

  /* ---------- členovia ---------- */
  function renderMembers() {
    const st = chores.stats();
    $("#memberCards").innerHTML = memberIds.map((id) => {
      const p = load(id);
      const face = p.avatarData
        ? `<img src="${p.avatarData}" class="avatar avatar-lg" data-member="${id}" alt="Fotka: ${memberName(id)}">`
        : `<span class="avatar avatar-lg avatar-outline" data-member="${id}" aria-hidden="true">${p.avatarIcon !== "initial" ? p.avatarIcon : initial(id)}</span>`;
      return `
        <div class="col">
          <div class="member-card text-center h-100">
            ${face}
            <div class="fw-bolder mt-2">${memberName(id)}</div>
            <div class="small text-body-secondary">${p.role === "dieťa" ? "Dieťa" : "Dospelý"} · ${st[id].stars} ★</div>
            ${id === current()
              ? '<span class="badge-me d-inline-block mt-2">Prihlásený</span>'
              : `<button type="button" class="btn btn-sm btn-outline-primary mt-2" data-switch-to="${id}">Prepnúť</button>`}
          </div>
        </div>`;
    }).join("");
    $$("[data-switch-to]").forEach((b) => b.addEventListener("click", () => setMember(b.dataset.switchTo)));
  }

  /* ---------- obnova demo dát ---------- */
  $("#resetConfirm").addEventListener("click", () => {
    try { Object.keys(localStorage).filter((k) => k.startsWith("fo-")).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* nič */ }
    location.reload();
  });

  /* ---------- ScrollSpy pre bočné menu ---------- */
  const sideNav = $(".profile-side nav");
  sideNav.id = "profileNav";
  new bootstrap.ScrollSpy(document.body, { target: "#profileNav", rootMargin: "0px 0px -60%" });

  document.addEventListener("fo:member", (e) => { fill(e.detail); renderMembers(); });
  fill(current());
  renderMembers();
});

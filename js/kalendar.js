/* Kalendár (kalendar.html) – FullCalendar + filter členov + modal + offcanvas formulár */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const { $, $$, store, toast, memberIds, memberName, initial, eventsBetween, parseDate, longDate, isoDate, today, upcoming } = window.FO;

  const visible = new Set(store.get("calendar-filter", [...memberIds, "all"]));
  const userEvents = () => store.get("events", []);

  /* ---------- filter členov ---------- */
  const filterIds = [...memberIds, "all"];
  $("#calendarFilters").innerHTML = filterIds.map((id) => `
    <div class="form-check filter-check">
      <input class="form-check-input" type="checkbox" id="f-${id}" value="${id}" ${visible.has(id) ? "checked" : ""} data-member="${id}">
      <label class="form-check-label d-flex align-items-center gap-2" for="f-${id}">
        <span class="avatar avatar-sm avatar-outline" data-member="${id}" aria-hidden="true">${initial(id)}</span>${id === "all" ? "Spoločné akcie" : memberName(id)}
      </label>
    </div>`).join("");
  $$("#calendarFilters input").forEach((cb) => cb.addEventListener("change", () => {
    cb.checked ? visible.add(cb.value) : visible.delete(cb.value);
    store.set("calendar-filter", [...visible]);
    calendar.refetchEvents();
  }));

  /* ---------- zdroj udalostí ---------- */
  function collect(start, end) {
    const last = new Date(end); last.setDate(last.getDate() - 1);
    const added = userEvents().filter((e) => e.date >= isoDate(start) && e.date <= isoDate(last));
    return eventsBetween(start, last).concat(added).filter((e) => visible.has(e.member));
  }

  let current;
  // na mobile je mesačná mriežka príliš úzka – predvolene agenda
  const isNarrow = window.matchMedia("(max-width: 767.98px)").matches;
  const startView = { "#tyzden": "timeGridWeek", "#agenda": "listWeek" }[location.hash] || (isNarrow ? "listWeek" : "dayGridMonth");
  const calendar = new FullCalendar.Calendar($("#calendar"), {
    locale: "sk",
    initialDate: isoDate(today),
    now: isoDate(today) + "T12:00:00",
    initialView: startView,
    firstDay: 1,
    height: "auto",
    dayMaxEvents: 3,
    eventDisplay: "block",
    slotMinTime: "07:00:00",
    slotMaxTime: "21:00:00",
    headerToolbar: isNarrow
      ? { left: "prev,next", center: "title", right: "dayGridMonth,listWeek" }
      : { left: "prev,next today", center: "title", right: "dayGridMonth,timeGridWeek,listWeek" },
    buttonText: { listWeek: "Agenda" },
    eventTimeFormat: { hour: "2-digit", minute: "2-digit", hour12: false },
    events(info, success) {
      success(collect(info.start, info.end).map((e) => ({
        id: e.id,
        title: e.title,
        start: `${e.date}T${e.time}`,
        end: `${e.date}T${e.end}`,
        classNames: ["ev-" + e.member],
        extendedProps: e
      })));
    },
    eventClick(info) { info.jsEvent.preventDefault(); openModal(info.event.extendedProps); },
    datesSet() {
      updateSidebar();
      // ikony šípok sú dekorácia – tlačidlá už majú vlastný popis
      $$(".fc-icon").forEach((i) => { i.removeAttribute("role"); i.setAttribute("aria-hidden", "true"); });
    }
  });
  calendar.render();
  window.addEventListener("hashchange", () => {
    const v = { "#tyzden": "timeGridWeek", "#agenda": "listWeek" }[location.hash] || "dayGridMonth";
    calendar.changeView(v);
  });

  /* ---------- bočný panel ---------- */
  function updateSidebar() {
    const d = calendar.getDate();
    const from = new Date(d.getFullYear(), d.getMonth(), 1);
    const to = new Date(d.getFullYear(), d.getMonth() + 1, 1);
    $("#monthCount").textContent = collect(from, to).length;
    const fam = upcoming(20).find((e) => e.member === "all");
    $("#nextFamilyEvent").textContent = fam
      ? `${longDate(parseDate(fam.date))}: ${fam.title}. ${fam.note || ""}`
      : "Zatiaľ nič naplánované – čo tak výlet?";
  }

  /* ---------- modal ---------- */
  const modal = new bootstrap.Modal($("#eventModal"));
  function openModal(e) {
    current = e;
    $("#eventModalTitle").textContent = e.title;
    const chip = $("#eventModalChip");
    chip.dataset.member = e.member;
    chip.textContent = e.member === "all" ? "Spoločný čas" : memberName(e.member);
    $("#eventModalDate").textContent = longDate(parseDate(e.date));
    $("#eventModalTime").textContent = `${e.time} – ${e.end}`;
    $("#eventModalPlace").textContent = e.place || "—";
    $("#eventModalNote").textContent = e.note || "";
    const who = e.member === "all" ? memberIds : [e.member];
    $("#eventModalPeople").innerHTML = who.map((id) => `<span class="avatar avatar-sm avatar-outline" data-member="${id}" title="${memberName(id)}">${initial(id)}</span>`).join("");
    $("#eventDelete").classList.toggle("d-none", !String(e.id).startsWith("u"));
    modal.show();
  }
  $("#eventDelete").addEventListener("click", () => {
    store.set("events", userEvents().filter((x) => x.id !== current.id));
    modal.hide();
    calendar.refetchEvents(); updateSidebar();
    toast(`Udalosť „${current.title}“ zmazaná`, "bi-trash");
  });

  /* ---------- offcanvas formulár ---------- */
  const form = $("#eventForm");
  $("#evDate").value = isoDate(today);
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const endOk = $("#evEnd").value > $("#evTime").value;
    $("#evEnd").setCustomValidity(endOk ? "" : "koniec pred začiatkom");
    if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
    const e = {
      id: "u" + Date.now(),
      date: $("#evDate").value, time: $("#evTime").value, end: $("#evEnd").value,
      title: $("#evTitle").value.trim(), place: $("#evPlace").value.trim(),
      member: $("#evMember").value, note: $("#evNote").value.trim()
    };
    store.set("events", [...userEvents(), e]);
    visible.add(e.member);
    $(`#f-${e.member}`).checked = true;
    calendar.gotoDate(e.date);
    calendar.refetchEvents(); updateSidebar();
    bootstrap.Offcanvas.getInstance($("#addEvent")).hide();
    form.reset(); form.classList.remove("was-validated"); $("#evDate").value = isoDate(today);
    toast(`Udalosť „${e.title}“ pridaná do kalendára`, "bi-calendar-check");
  });
});

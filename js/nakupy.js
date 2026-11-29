/* Nákupy (nakupy.html) – zoznam s checkboxmi, pridávanie, obľúbené, jedálniček */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const { D, $, $$, store, toast, escapeHtml } = window.FO;
  const CATS = ["Ovocie a zelenina", "Pečivo", "Mliečne", "Mäso", "Trvanlivé", "Drogéria", "Iné"];
  const CAT_ICON = { "Ovocie a zelenina": "🥕", "Pečivo": "🥖", "Mliečne": "🥛", "Mäso": "🍗", "Trvanlivé": "🍝", "Drogéria": "🧴", "Iné": "🛒" };
  let items = store.get("shopping", null) || D.shopping.map((x, i) => ({ ...x, id: i + 1 }));
  const save = () => { store.set("shopping", items); render(); };

  $("#itemCat").innerHTML = CATS.map((c) => `<option>${c}</option>`).join("");
  $("#itemCat").value = "Iné";
  $("#favoritesList").innerHTML = D.favorites.map((f) => `<option value="${escapeHtml(f)}"></option>`).join("");

  function render() {
    const open = items.filter((i) => !i.done).length;
    $("#listCount").textContent = `${open} na kúpenie · ${items.length - open} v košíku`;
    const groups = CATS.map((cat) => [cat, items.filter((i) => i.cat === cat)]).filter(([, list]) => list.length);
    $("#shoppingList").innerHTML = groups.length ? groups.map(([cat, list]) => `
      <h3 class="cat-title"><span aria-hidden="true">${CAT_ICON[cat]}</span> ${cat}</h3>
      <ul class="list-group list-group-flush mb-3">
        ${list.sort((a, b) => a.done - b.done).map((i) => `
          <li class="list-group-item d-flex align-items-center gap-3 shop-item ${i.done ? "is-done" : ""}">
            <input class="form-check-input m-0" type="checkbox" id="it${i.id}" data-id="${i.id}" ${i.done ? "checked" : ""}>
            <label class="form-check-label flex-grow-1" for="it${i.id}">${escapeHtml(i.name)}</label>
            <span class="badge rounded-pill text-bg-secondary">${escapeHtml(i.qty || "")}</span>
            <button type="button" class="btn btn-sm btn-link text-reset" data-del="${i.id}" aria-label="Odstrániť ${escapeHtml(i.name)}"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
          </li>`).join("")}
      </ul>`).join("") : '<p class="text-body-secondary">Zoznam je prázdny. Pridaj prvú položku vyššie.</p>';
    $$("#shoppingList input[type=checkbox]").forEach((cb) => cb.addEventListener("change", () => {
      items.find((i) => i.id === Number(cb.dataset.id)).done = cb.checked; save();
    }));
    $$("#shoppingList [data-del]").forEach((b) => b.addEventListener("click", () => {
      const it = items.find((i) => i.id === Number(b.dataset.del));
      items = items.filter((i) => i !== it); save();
      toast(`${it.name} odstránené zo zoznamu`, "bi-trash");
    }));
  }

  function addItem(name, qty = "", cat = "Iné") {
    if (items.some((i) => i.name.toLowerCase() === name.toLowerCase() && !i.done)) { toast(`${name} už v zozname je`, "bi-info-circle"); return; }
    items.push({ id: Date.now(), name, qty, cat, done: false });
    save();
    toast(`${name} pridané do zoznamu`, "bi-cart-plus");
  }

  const form = $("#addItem");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
    addItem($("#itemName").value.trim(), $("#itemQty").value.trim(), $("#itemCat").value);
    form.reset(); form.classList.remove("was-validated"); $("#itemCat").value = "Iné"; $("#itemName").focus();
  });

  $("#favoriteChips").innerHTML = D.favorites.map((f) => `<button type="button" class="btn btn-sm btn-outline-primary" data-fav="${escapeHtml(f)}"><i class="bi bi-plus" aria-hidden="true"></i> ${escapeHtml(f)}</button>`).join("");
  $$("[data-fav]").forEach((b) => b.addEventListener("click", () => addItem(b.dataset.fav)));

  $("#mealPlan").innerHTML = D.mealPlan.map((m) => `<tr><th scope="row">${m.day}</th><td>${escapeHtml(m.lunch)}</td><td>${escapeHtml(m.dinner)}</td></tr>`).join("");

  $("#clearDone").addEventListener("click", () => {
    const n = items.filter((i) => i.done).length;
    items = items.filter((i) => !i.done); save();
    toast(n ? `Odstránených ${n} kúpených položiek` : "Nič kúpené na odstránenie", "bi-trash");
  });
  $("#printList").addEventListener("click", () => window.print());
  render();
});

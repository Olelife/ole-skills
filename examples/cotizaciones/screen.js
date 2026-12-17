const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const STATUSES = [
  { id: "cotizacion", label: "En cotización", chip: "st-cot" },
  { id: "solicitud", label: "En solicitud", chip: "st-sol" },
  { id: "evaluacion", label: "En evaluación", chip: "st-eva" },
  { id: "aprobada", label: "Aprobada", chip: "st-ok" },
  { id: "rechazada", label: "Rechazada", chip: "st-no" },
];
const ORIGINS = ["Portal", "Referido"];

const quotes = [
  { id: "Q-INT0000481", name: "Camila Herrera", email: "camila.herrera@correo.com", created: "2026-12-03", status: "cotizacion", premium: 186, origin: "Portal" },
  { id: "Q-INT0000474", name: "Mateo Rivas", email: "mateo.rivas@correo.com", created: "2026-11-28", status: "evaluacion", premium: 240, origin: "Referido", alert: true },
  { id: "Q-INT0000462", name: "Lucía Navarro", email: "lucia.navarro@correo.com", created: "2026-11-12", status: "aprobada", premium: 132, origin: "Portal" },
  { id: "Q-INT0000455", name: "Andrés Molina", email: "andres.molina@correo.com", created: "2026-11-02", status: "rechazada", premium: 98, origin: "Referido" },
  { id: "Q-INT0000448", name: "Sofía Beltrán", email: "sofia.beltran@correo.com", created: "2026-10-21", status: "solicitud", premium: 210, origin: "Portal" },
  { id: "Q-INT0000439", name: "Diego Paredes", email: "diego.paredes@correo.com", created: "2026-10-09", status: "cotizacion", premium: 156, origin: "Referido" },
];

const state = {
  collapsed: false,
  account: false,
  layer: null,
  detailId: null,
  view: "tabla",
  query: "",
  status: "todos",
  applied: new Set(),
  draft: new Set(),
  sortKey: "created",
  sortDir: "desc",
  menuId: null,
  toastTimer: 0,
  returnFocus: null,
};

const $ = (id) => document.getElementById(id);

function statusOf(id) {
  return STATUSES.find((item) => item.id === id);
}

function initials(name) {
  return name.split(" ").slice(0, 2).map((part) => part[0]).join("");
}

function dateLabel(iso) {
  const [year, month, day] = iso.split("-");
  return `Creada el ${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}

function matches(row, originSet) {
  const query = state.query.trim().toLowerCase();
  if (query) {
    const blob = `${row.name} ${row.email} ${row.id}`.toLowerCase();
    if (!blob.includes(query)) return false;
  }
  if (state.status !== "todos" && row.status !== state.status) return false;
  if (originSet.size && !originSet.has(row.origin)) return false;
  return true;
}

function visibleRows() {
  const rows = quotes.filter((row) => matches(row, state.applied));
  const dir = state.sortDir === "asc" ? 1 : -1;
  rows.sort((a, b) => {
    if (state.sortKey === "premium") return (a.premium - b.premium) * dir;
    return a.created.localeCompare(b.created) * dir;
  });
  return rows;
}

function draftCount() {
  return quotes.filter((row) => matches(row, state.draft)).length;
}

function svg(paths, size) {
  const ns = "http://www.w3.org/2000/svg";
  const node = document.createElementNS(ns, "svg");
  node.setAttribute("viewBox", "0 0 24 24");
  node.setAttribute("width", String(size));
  node.setAttribute("height", String(size));
  node.setAttribute("fill", "none");
  node.setAttribute("stroke", "currentColor");
  node.setAttribute("stroke-width", "1.8");
  node.setAttribute("stroke-linecap", "round");
  node.setAttribute("stroke-linejoin", "round");
  node.setAttribute("aria-hidden", "true");
  paths.forEach((d) => {
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", d);
    node.append(path);
  });
  return node;
}

const CHECK = ["M5 12l4 4 10-8"];
const FLAG = ["M6 4v16", "M6 5h11l-2 3 2 3H6"];
const DOTS = ["M12 6v.01", "M12 12v.01", "M12 18v.01"];

function chip(row) {
  const meta = statusOf(row.status);
  const node = document.createElement("span");
  node.className = `st ${meta.chip}`;
  const dot = document.createElement("i");
  dot.setAttribute("aria-hidden", "true");
  node.append(dot, document.createTextNode(meta.label));
  return node;
}

function alertLine() {
  const line = document.createElement("span");
  line.className = "alert";
  line.append(svg(FLAG, 12), document.createTextNode("Corrección requerida"));
  return line;
}

function person(row, tag) {
  const wrap = document.createElement(tag || "div");
  wrap.className = "who";
  const avatar = document.createElement("span");
  avatar.className = "avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = initials(row.name);
  const text = document.createElement("span");
  const name = document.createElement("b");
  name.textContent = row.name;
  const mail = document.createElement("small");
  mail.textContent = row.email;
  text.append(name, mail);
  wrap.append(avatar, text);
  return wrap;
}

function paintStatus() {
  const host = $("status-row");
  host.replaceChildren();
  const pool = quotes.filter((row) => {
    const query = state.query.trim().toLowerCase();
    if (query && !`${row.name} ${row.email} ${row.id}`.toLowerCase().includes(query)) return false;
    if (state.applied.size && !state.applied.has(row.origin)) return false;
    return true;
  });
  const options = [{ id: "todos", label: "Todos" }, ...STATUSES];
  options.forEach((option) => {
    const count = option.id === "todos" ? pool.length : pool.filter((row) => row.status === option.id).length;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pill";
    button.setAttribute("aria-pressed", String(state.status === option.id));
    if (state.status === option.id) button.append(svg(CHECK, 14));
    button.append(document.createTextNode(`${option.label} ${count}`));
    button.addEventListener("click", () => {
      state.status = option.id;
      paint();
    });
    host.append(button);
  });
}

function paintApplied() {
  const host = $("applied");
  const button = $("btn-filters");
  const badge = $("fcount");
  if (!state.applied.size) {
    host.hidden = true;
    host.replaceChildren();
    button.classList.remove("is-on");
    badge.hidden = true;
    return;
  }
  host.hidden = false;
  button.classList.add("is-on");
  badge.hidden = false;
  badge.textContent = "1";
  host.replaceChildren();
  const label = document.createElement("span");
  label.className = "applied-label";
  label.textContent = "1 filtro";
  host.append(label);
  const values = [...state.applied].join(", ");
  const chipBtn = document.createElement("button");
  chipBtn.type = "button";
  chipBtn.className = "chip-x";
  chipBtn.setAttribute("aria-label", `Quitar filtro Origen: ${values}`);
  const k = document.createElement("span");
  k.textContent = "Origen:";
  chipBtn.append(k, document.createTextNode(` ${values} `), document.createTextNode("×"));
  chipBtn.addEventListener("click", () => {
    state.applied.clear();
    paint();
  });
  const clear = document.createElement("button");
  clear.type = "button";
  clear.className = "linkish";
  clear.textContent = "Quitar todos";
  clear.addEventListener("click", () => {
    state.applied.clear();
    paint();
  });
  host.append(chipBtn, clear);
}

function paintTable(rows) {
  const body = $("rows");
  body.replaceChildren();
  rows.forEach((row) => {
    const line = document.createElement("div");
    line.className = "trow";
    line.setAttribute("role", "row");
    if (state.menuId === row.id) line.classList.add("is-open");
    line.addEventListener("click", () => openDetail(row.id));

    const idCell = document.createElement("div");
    const num = document.createElement("span");
    num.className = "num";
    num.textContent = row.id;
    const when = document.createElement("span");
    when.className = "sub";
    when.textContent = dateLabel(row.created);
    idCell.append(num, when);

    const stateCell = document.createElement("div");
    stateCell.append(chip(row));
    if (row.alert) stateCell.append(alertLine());

    const money = document.createElement("div");
    money.className = "money";
    money.append(document.createTextNode(String(row.premium)), document.createTextNode(" "));
    const unit = document.createElement("span");
    unit.textContent = "/ mes";
    money.append(unit);

    const origin = document.createElement("div");
    origin.className = "origin";
    origin.textContent = row.origin;

    const actions = document.createElement("div");
    const more = document.createElement("button");
    more.type = "button";
    more.className = "icon-btn";
    more.setAttribute("aria-haspopup", "menu");
    more.setAttribute("aria-expanded", String(state.menuId === row.id));
    more.setAttribute("aria-label", `Acciones de ${row.id}`);
    more.append(svg(DOTS, 18));
    more.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleRowMenu(row.id, more);
    });
    actions.append(more);

    line.append(person(row), idCell, stateCell, money, origin, actions);
    body.append(line);
  });
  const total = quotes.length;
  const shown = rows.length;
  $("foot-count").textContent = `Mostrando ${shown} de ${total} cotizaciones`;
  $("empty").hidden = shown !== 0;
  $("foot").hidden = shown === 0;
  markSort("sort-created", "created");
  markSort("sort-premium", "premium");
}

function markSort(id, key) {
  const button = $(id);
  button.setAttribute("aria-sort", state.sortKey === key ? (state.sortDir === "asc" ? "ascending" : "descending") : "none");
  const mark = button.querySelector(".sort-mark");
  if (state.sortKey !== key) {
    mark.textContent = "";
    return;
  }
  mark.textContent = state.sortDir === "asc" ? "↑" : "↓";
}

function paintPipe(rows) {
  const host = $("pipe-view");
  host.replaceChildren();
  STATUSES.forEach((meta) => {
    const col = document.createElement("section");
    col.className = "pcol";
    const title = document.createElement("h3");
    const sample = { status: meta.id };
    title.append(chip(sample));
    const count = document.createElement("span");
    count.className = "count";
    const list = rows.filter((row) => row.status === meta.id);
    count.textContent = String(list.length);
    title.append(count);
    col.append(title);
    if (!list.length) {
      const empty = document.createElement("p");
      empty.className = "cuerpo-chico";
      empty.textContent = "Sin cotizaciones";
      col.append(empty);
    }
    list.forEach((row) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "pcard";
      const name = document.createElement("b");
      name.textContent = row.name;
      const sub = document.createElement("span");
      sub.className = "sub";
      sub.textContent = row.id;
      const when = document.createElement("span");
      when.className = "sub";
      when.textContent = dateLabel(row.created);
      const prima = document.createElement("p");
      prima.className = "prima";
      prima.append(document.createTextNode(String(row.premium)), document.createTextNode(" "));
      const unit = document.createElement("span");
      unit.textContent = "/ mes";
      prima.append(unit);
      card.append(name, sub, when, prima);
      if (row.alert) card.append(alertLine());
      card.addEventListener("click", () => openDetail(row.id));
      col.append(card);
    });
    host.append(col);
  });
}

function paintCards(rows) {
  const host = $("cards");
  host.replaceChildren();
  rows.forEach((row) => {
    const card = document.createElement("article");
    card.className = "q-mcard";
    const top = document.createElement("div");
    top.className = "q-top";
    const open = person(row, "button");
    open.type = "button";
    open.addEventListener("click", () => openDetail(row.id));
    const more = document.createElement("button");
    more.type = "button";
    more.className = "icon-btn";
    more.setAttribute("aria-haspopup", "menu");
    more.setAttribute("aria-label", `Acciones de ${row.id}`);
    more.append(svg(DOTS, 18));
    more.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleRowMenu(row.id, more);
    });
    top.append(open, more);
    const pairs = document.createElement("dl");
    pairs.className = "pairs";
    [
      ["Número", row.id],
      ["Fecha", dateLabel(row.created)],
      ["Prima", `${row.premium} / mes`],
      ["Origen", row.origin],
    ].forEach(([key, value]) => {
      const dt = document.createElement("dt");
      dt.textContent = key;
      const dd = document.createElement("dd");
      dd.textContent = value;
      const wrap = document.createElement("div");
      wrap.append(dt, dd);
      pairs.append(wrap);
    });
    const stateRow = document.createElement("div");
    const dt = document.createElement("dt");
    dt.textContent = "Estado";
    const dd = document.createElement("dd");
    dd.append(chip(row));
    stateRow.append(dt, dd);
    pairs.append(stateRow);
    card.append(top, pairs);
    if (row.alert) card.append(alertLine());
    host.append(card);
  });
}

function paint() {
  const rows = visibleRows();
  $("stat-count").textContent = String(quotes.length);
  paintStatus();
  paintApplied();
  paintTable(rows);
  paintPipe(rows);
  paintCards(rows);
  const table = state.view === "tabla";
  $("table-view").hidden = !table;
  $("pipe-view").hidden = table;
  $("view-tabla").setAttribute("aria-pressed", String(table));
  $("view-pipeline").setAttribute("aria-pressed", String(!table));
  if (state.menuId && !rows.some((row) => row.id === state.menuId)) closeRowMenu();
}

function openLayer(name) {
  closeRowMenu();
  state.returnFocus = document.activeElement;
  state.layer = name;
  $("veil").hidden = false;
  $("veil").classList.toggle("is-soft", name === "filters");
  $("dlg-new").hidden = name !== "new";
  $("dlg-detail").hidden = name !== "detail";
  $("dlg-filters").hidden = name !== "filters";
  $("sheet-more").hidden = name !== "more";
  $("btn-filters").setAttribute("aria-expanded", String(name === "filters"));
  $("btn-more").setAttribute("aria-expanded", String(name === "more"));
  document.body.style.overflow = "hidden";
  const focusTarget = {
    new: $("f-name"),
    detail: $("dlg-detail").querySelector("[data-close]"),
    filters: $("dlg-filters").querySelector("[data-close]"),
    more: $("sheet-more").querySelector("[data-close]"),
  }[name];
  focusTarget.focus();
}

function closeLayer() {
  state.layer = null;
  $("veil").hidden = true;
  ["dlg-new", "dlg-detail", "dlg-filters", "sheet-more"].forEach((id) => {
    $(id).hidden = true;
  });
  $("btn-filters").setAttribute("aria-expanded", "false");
  $("btn-more").setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  if (state.returnFocus && state.returnFocus.focus) state.returnFocus.focus();
}

function openNew() {
  $("form-new").reset();
  ["field-name", "field-email"].forEach((id) => {
    const field = $(id);
    field.classList.remove("is-invalid");
    field.querySelector(".field-error").hidden = true;
  });
  $("btn-save").disabled = true;
  $("btn-save").textContent = "Crear cotización";
  $("btn-save").removeAttribute("aria-busy");
  openLayer("new");
}

function nameError(value) {
  const parts = value.trim().split(/\s+/).filter(Boolean);
  if (parts.length < 2) return "Escribe el nombre y el apellido.";
  return "";
}

function emailError(value) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
    return "Escribe un correo válido, como nombre@correo.com";
  }
  return "";
}

function showFieldError(id, message) {
  const field = $(id);
  const note = field.querySelector(".field-error");
  if (!message) {
    field.classList.remove("is-invalid");
    note.hidden = true;
    note.replaceChildren();
    return;
  }
  field.classList.add("is-invalid");
  note.hidden = false;
  note.replaceChildren(svg(["M12 8v5", "M12 16h.01"], 14), document.createTextNode(message));
}

function refreshSave() {
  const nameOk = !nameError($("f-name").value);
  const emailOk = !emailError($("f-email").value);
  $("btn-save").disabled = !(nameOk && emailOk);
}

function openDetail(id) {
  const row = quotes.find((item) => item.id === id);
  if (!row) return;
  closeRowMenu();
  state.detailId = id;
  $("detail-title").textContent = row.name;
  $("detail-email").textContent = row.email;
  const body = $("detail-body");
  body.replaceChildren();
  const list = document.createElement("dl");
  const bits = [
    ["Número", row.id],
    ["Fecha", dateLabel(row.created)],
    ["Origen", row.origin],
    ["Prima", `${row.premium} / mes`],
  ];
  bits.forEach(([key, value]) => {
    const dt = document.createElement("dt");
    dt.textContent = key;
    const dd = document.createElement("dd");
    dd.textContent = value;
    list.append(dt, dd);
  });
  const dt = document.createElement("dt");
  dt.textContent = "Estado";
  const dd = document.createElement("dd");
  dd.append(chip(row));
  list.append(dt, dd);
  body.append(list);
  if (row.alert) body.append(alertLine());
  openLayer("detail");
}

function toast(title, support) {
  window.clearTimeout(state.toastTimer);
  const host = $("toasts");
  host.replaceChildren();
  const node = document.createElement("div");
  node.className = "ole-toast";
  node.dataset.tipo = "ok";
  node.setAttribute("role", "status");
  node.setAttribute("aria-live", "polite");
  const icon = document.createElement("span");
  icon.className = "ole-toast-ic";
  icon.setAttribute("aria-hidden", "true");
  icon.append(svg(CHECK, 16));
  const text = document.createElement("span");
  text.className = "ole-toast-t";
  const strong = document.createElement("b");
  strong.textContent = title;
  const sub = document.createElement("span");
  sub.textContent = support;
  text.append(strong, sub);
  const close = document.createElement("button");
  close.type = "button";
  close.className = "ole-toast-x";
  close.setAttribute("aria-label", "Cerrar aviso");
  close.append(svg(["M6 6l12 12", "M18 6L6 18"], 18));
  close.addEventListener("click", () => host.replaceChildren());
  node.append(icon, text, close);
  host.append(node);
  state.toastTimer = window.setTimeout(() => host.replaceChildren(), 5000);
}

function toggleRowMenu(id, anchor) {
  const menu = $("row-menu");
  if (state.menuId === id) {
    closeRowMenu();
    return;
  }
  state.menuId = id;
  menu.hidden = false;
  menu.replaceChildren();
  const item = document.createElement("button");
  item.type = "button";
  item.setAttribute("role", "menuitem");
  item.textContent = "Ver detalle";
  item.addEventListener("click", () => openDetail(id));
  menu.append(item);
  const rect = anchor.getBoundingClientRect();
  menu.style.top = `${rect.bottom + 6}px`;
  menu.style.left = `${Math.max(8, rect.right - 180)}px`;
  paint();
  const fresh = document.querySelector(`[aria-label="Acciones de ${id}"]`);
  if (fresh) fresh.focus();
}

function closeRowMenu() {
  state.menuId = null;
  $("row-menu").hidden = true;
}

function openFilters() {
  state.draft = new Set(state.applied);
  paintDraft();
  openLayer("filters");
}

function paintDraft() {
  const host = $("origen-pills");
  host.replaceChildren();
  ORIGINS.forEach((origin) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pill";
    button.style.marginRight = "8px";
    button.setAttribute("aria-pressed", String(state.draft.has(origin)));
    if (state.draft.has(origin)) button.append(svg(CHECK, 14));
    button.append(document.createTextNode(origin));
    button.addEventListener("click", () => {
      if (state.draft.has(origin)) state.draft.delete(origin);
      else state.draft.add(origin);
      paintDraft();
    });
    host.append(button);
  });
  $("origen-clear").hidden = state.draft.size === 0;
  const count = draftCount();
  const apply = $("btn-apply");
  const clear = $("draft-clear");
  clear.setAttribute("aria-disabled", String(state.draft.size === 0));
  if (count === 0) {
    apply.disabled = true;
    apply.textContent = "Sin resultados";
  } else {
    apply.disabled = false;
    apply.textContent = count === 1 ? "Ver 1 resultado" : `Ver ${count} resultados`;
  }
}

function setCollapsed(next) {
  state.collapsed = next;
  $("mn").classList.toggle("is-collapsed", next);
  $("mn-toggle").setAttribute("aria-expanded", String(!next));
  $("mn-toggle").setAttribute("aria-label", next ? "Ampliar menú" : "Contraer menú");
}

$("mn-toggle").addEventListener("click", () => setCollapsed(!state.collapsed));
$("mn-user").addEventListener("click", () => {
  state.account = !state.account;
  $("mn-account").hidden = !state.account;
  $("mn-user").setAttribute("aria-expanded", String(state.account));
});
$("mn-logout").addEventListener("click", () => {
  state.account = false;
  $("mn-account").hidden = true;
  $("mn-user").setAttribute("aria-expanded", "false");
});
$("sheet-logout").addEventListener("click", () => closeLayer());
$("mn-cot").addEventListener("click", (event) => {
  event.preventDefault();
  openNew();
});
$("mb-cot").addEventListener("click", (event) => {
  event.preventDefault();
  openNew();
});
$("btn-new").addEventListener("click", openNew);
$("btn-more").addEventListener("click", () => openLayer("more"));
$("btn-filters").addEventListener("click", openFilters);
$("veil").addEventListener("click", closeLayer);
document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", closeLayer);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.layer) closeLayer();
});
$("q").addEventListener("input", () => {
  state.query = $("q").value;
  paint();
});
$("view-tabla").addEventListener("click", () => {
  state.view = "tabla";
  paint();
});
$("view-pipeline").addEventListener("click", () => {
  state.view = "pipeline";
  paint();
});
$("sort-created").addEventListener("click", () => {
  if (state.sortKey === "created") state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
  else {
    state.sortKey = "created";
    state.sortDir = "desc";
  }
  paint();
});
$("sort-premium").addEventListener("click", () => {
  if (state.sortKey === "premium") state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
  else {
    state.sortKey = "premium";
    state.sortDir = "desc";
  }
  paint();
});
$("btn-clear-filters").addEventListener("click", () => {
  state.query = "";
  state.status = "todos";
  state.applied.clear();
  $("q").value = "";
  paint();
});
$("f-name").addEventListener("blur", () => showFieldError("field-name", nameError($("f-name").value)));
$("f-email").addEventListener("blur", () => showFieldError("field-email", emailError($("f-email").value)));
$("f-name").addEventListener("input", refreshSave);
$("f-email").addEventListener("input", refreshSave);
$("form-new").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("f-name").value.trim();
  const email = $("f-email").value.trim();
  showFieldError("field-name", nameError(name));
  showFieldError("field-email", emailError(email));
  if (nameError(name) || emailError(email)) return;
  const save = $("btn-save");
  save.textContent = "Guardando…";
  save.setAttribute("aria-busy", "true");
  window.setTimeout(() => {
    const next = quotes.length + 439;
    quotes.unshift({
      id: `Q-INT0000${next}`,
      name,
      email,
      created: "2026-12-16",
      status: "cotizacion",
      premium: 120,
      origin: "Portal",
    });
    closeLayer();
    paint();
    toast("Creamos la cotización", "Ya aparece en tu lista.");
    save.textContent = "Crear cotización";
    save.removeAttribute("aria-busy");
  }, 400);
});
$("origen-clear").addEventListener("click", () => {
  state.draft.clear();
  paintDraft();
});
$("draft-clear").addEventListener("click", () => {
  if ($("draft-clear").getAttribute("aria-disabled") === "true") return;
  state.draft.clear();
  paintDraft();
});
$("btn-apply").addEventListener("click", () => {
  state.applied = new Set(state.draft);
  closeLayer();
  paint();
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("#mn-user") && !event.target.closest("#mn-account")) {
    state.account = false;
    $("mn-account").hidden = true;
    $("mn-user").setAttribute("aria-expanded", "false");
  }
  if (state.menuId && !event.target.closest("#row-menu") && !event.target.closest(".icon-btn")) {
    closeRowMenu();
    paint();
  }
});

paint();

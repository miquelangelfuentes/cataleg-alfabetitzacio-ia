"use strict";

const accents = {
  llengues: "#175089", stem: "#165a43", social: "#8a4528",
  arts: "#703b78", benestar: "#8e3655", transversal: "#43546d", fp: "#65521e",
};
const views = {tasca: "activitats", competencia: "descriptors", material: "materials"};
const questions = ["", "Què és la IA?", "Com es fa servir?", "Quins riscos i límits té?", "Per què importen el pensament crític i l’autonomia?"];
const byId = new Map(CATALEG_CAT.map(entry => [entry.id, entry]));
const size = 20;
const get = id => document.getElementById(id);
const form = get("filters");
const results = get("entries");
const controls = ["query", "level", "category", "mode"].map(get);
const collator = new Intl.Collator("ca");
const indexed = CATALEG_CAT.map(entry => ({
  ...entry,
  searchText: normalitza([entry.title, entry.original, entry.ref, entry.code, etapes[entry.level][1], entry.category, entry.ailit, entry.domain,
    entry.format, ...entry.codes, ...Object.values(entry.fields)].join(" ")),
}));
let view = "tasca";
let pageNumber = 1;

function element(tag, value = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function link(label, href) {
  const node = element("a", label);
  node.href = href;
  return node;
}

function source(entry) {
  const file = entry.type === "competencia"
    ? "ai_literacy_competence_descriptions_3.0_en.pdf" : "ai_literacy_task_bank_en_2026-12.pdf";
  const l = link(`PDF original en anglès, pàgina ${entry.p}`, `assets/${file}#page=${entry.p}`);
  l.hreflang = "en";
  return l;
}

function options(id, placeholder, items, selected) {
  const select = get(id);
  select.replaceChildren(new Option(placeholder, ""));
  items.forEach(([value, name]) => select.add(new Option(name, value)));
  select.value = items.some(([value]) => value === selected) ? selected : "";
}

function setOptions(values = {}) {
  const shown = CATALEG_CAT.filter(row => row.type === view);
  const items = key => [...new Set(shown.map(row => row[key]).filter(Boolean))]
    .sort(collator.compare).map(value => [value, value]);
  options("level", "Totes les etapes", etapes.map(([, name], index) => [String(index), name]), values.level);
  options("category", "Tots els àmbits", items("category"), values.category);
  options("mode", "Qualsevol", items("mode"), values.mode);
  get("field-mode").hidden = view === "material";
  get("mode-label").textContent = view === "competencia" ? "Tipus de descriptor" : "Ús d’IA";
  get("category-label").textContent = {material: "Tipus de material", tasca: "Àrea, matèria o àmbit", competencia: "Àmbit d’alfabetització en IA"}[view];
}

function entryLink(entry) {
  const title = `${entry.code} · ${entry.title}`;
  return link(title, `#fitxa=${encodeURIComponent(entry.code)}`);
}

function addField(list, title, value) {
  if (!value) return;
  const dd = element("dd");
  if (typeof value !== "string") {
    dd.append(value);
  } else if (value.includes("●")) {
    const [intro, ...items] = value.split("●");
    if (intro.trim()) dd.append(element("p", intro.trim()));
    const bullets = element("ul");
    items.filter(item => item.trim()).forEach(item => bullets.append(element("li", item.trim())));
    dd.append(bullets);
  } else {
    dd.textContent = value;
  }
  list.append(element("dt", title), dd);
}

function relatedList(ids) {
  const list = element("ul");
  for (const id of ids) {
    const item = element("li");
    item.append(entryLink(byId.get(id)));
    list.append(item);
  }
  return list;
}

function makeEntry(entry) {
  const detail = element("details", "", "entry");
  detail.id = `entry-${entry.id}`;
  detail.style.setProperty("--accent", accents[entry.accent]);
  const summary = element("summary");
  summary.append(element("span", entry.title, "entry-title"));
  const meta = element("span", "", "entry-meta");
  for (const label of [etapes[entry.level][1], entry.category, entry.code].filter(Boolean)) meta.append(element("span", label));
  summary.append(meta);
  detail.append(summary);
  detail.addEventListener("toggle", () => {
    if (!detail.open || detail.querySelector(".entry-body")) return;
    const body = element("div", "", "entry-body");
    const list = element("dl");
    if (entry.type === "competencia") {
      addField(list, "Tipus", entry.mode);
      addField(list, "Pregunta de treball", questions[entry.question]);
    } else {
      addField(list, "Modalitat", entry.mode);
      addField(list, "Durada", entry.fields.Durada);
      addField(list, "Objectiu d’aprenentatge", entry.fields["Objectiu d’aprenentatge"]);
      addField(list, "Activitat", entry.fields.Activitat);
      for (const [label, value] of Object.entries(entry.fields)) {
        if (["Durada", "Objectiu d’aprenentatge", "Activitat"].includes(label) || originalField(label)) continue;
        addField(list, label, codisCatalans(value, entry.level));
      }
      addField(list, "Àmbit AILit", entry.domain);
      addField(list, "Pregunta de treball", questions[entry.question]);
      if (entry.codes.length) addField(list, "Descriptors relacionats", relatedList(entry.codes));
      if (entry.related?.length) addField(list, entry.type === "material" ? "Activitats relacionades" : "Materials vinculats", relatedList(entry.related));
    }
    addField(list, "Aplicació al currículum català", enfocamentCatala(entry));
    addField(list, "Correspondències", link("Consulteu l’encaix de l’etapa", `correspondencies.html#etapa-${entry.level}`));
    const provenance = element("details", "", "context-entry");
    provenance.append(element("summary", "Referència original de Faktabaari"));
    const original = element("dl");
    addField(original, "Codi original", entry.ref);
    addField(original, "Tram dins l’original", entry.sublevel);
    addField(original, "Codi del marc AILit", entry.ailit);
    for (const [label, value] of Object.entries(entry.fields)) {
      if (originalField(label)) addField(original, label, value);
    }
    addField(original, "Font", source(entry));
    provenance.append(original);
    const direct = new URL(location.href);
    direct.hash = `fitxa=${encodeURIComponent(entry.code)}`;
    addField(list, "Enllaç permanent", link("Obriu la fitxa amb un enllaç directe", direct.href));
    body.append(list, provenance);
    detail.append(body);
  });
  return detail;
}

function matches() {
  const [query, level, category, mode] = controls.map(control => control.value);
  const terms = normalitza(query).trim().split(/\s+/).filter(Boolean);
  return indexed.filter(entry => entry.type === view
    && (!level || entry.level === Number(level)) && (!category || entry.category === category)
    && (!mode || entry.mode === mode) && terms.every(term => entry.searchText.includes(term)));
}

function render(focusFirst = false) {
  const rows = matches();
  const max = Math.max(1, Math.ceil(rows.length / size));
  pageNumber = Math.min(max, Math.max(1, pageNumber));
  const start = (pageNumber - 1) * size;
  results.replaceChildren(...rows.slice(start, start + size).map(makeEntry));
  const label = rows.length === 1 ? {tasca: "activitat", competencia: "descriptor", material: "material"}[view] : views[view];
  get("status").textContent = rows.length
    ? `${rows.length} ${label} · ${start + 1}–${Math.min(start + size, rows.length)}`
    : "Cap resultat. Proveu una altra cerca o esborreu els filtres.";
  get("page").textContent = `${pageNumber} de ${max}`;
  get("prev").disabled = pageNumber === 1;
  get("next").disabled = pageNumber === max;
  get("next").parentElement.hidden = max < 2;
  if (focusFirst) results.querySelector("summary")?.focus();
}

function clearFilters() {
  controls.forEach(control => { control.value = ""; });
}

function updateFilters() {
  if (location.hash.startsWith("#fitxa=")) history.replaceState(null, "", "#cataleg");
  pageNumber = 1;
  render();
}

function navigate() {
  if (location.hash.startsWith("#etapa-")) {
    location.replace(`correspondencies.html${location.hash}`);
    return;
  }
  if (!location.hash.startsWith("#fitxa=")) return;
  let id;
  try { id = decodeURIComponent(location.hash.slice(7)); } catch { return; }
  const entry = byId.get(id) || CATALEG_CAT.find(row => row.code === id);
  if (!entry) return;
  view = entry.type;
  get("views").querySelector(`[value="${view}"]`).checked = true;
  setOptions();
  clearFilters();
  pageNumber = Math.floor(matches().findIndex(item => item.id === entry.id) / size) + 1;
  render();
  const detail = get(`entry-${entry.id}`);
  detail.open = true;
  detail.querySelector("summary").focus();
}

for (const type of Object.keys(views)) get(`count-${type}`).textContent = CATALEG_CAT.filter(row => row.type === type).length;
get("views").addEventListener("change", event => {
  view = event.target.value;
  setOptions({level: get("level").value});
  updateFilters();
});
form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("input", updateFilters);
form.addEventListener("reset", event => {
  event.preventDefault();
  clearFilters();
  updateFilters();
  get("query").focus();
});
get("prev").addEventListener("click", () => { pageNumber--; render(true); });
get("next").addEventListener("click", () => { pageNumber++; render(true); });
window.addEventListener("hashchange", navigate);
setOptions();
render();
navigate();

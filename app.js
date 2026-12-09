"use strict";

const stages = [
  ["Educació infantil (1–5 anys)", "El tram finlandès abasta part dels dos cicles d’infantil. A Catalunya, situa la proposta a l’eix Un infant que descobreix l’entorn amb curiositat. Observa com els infants expliquen què fa el dispositiu i què hi fa l’adult.", "https://xtec.gencat.cat/ca/curriculum/infantil/decret-21-2023/"],
  ["Transició d’infantil a primària (6 anys)", "L’educació preprimària finlandesa de sis anys se situa a prop de la transició entre I5 i 1r de primària a Catalunya. Pots treballar la distinció entre una persona i un dispositiu amb conversa guiada, joc simbòlic o exemples preparats.", "https://xtec.gencat.cat/ca/curriculum/infantil/decret-21-2023/"],
  ["Educació primària", "El tram finlandès de 1r a 6è s’aproxima a primària. Tria el cicle segons la lectura que demana la fitxa. Pots vincular la comparació de fonts a la competència digital i a l’àrea de llengua o de coneixement del medi, segons el contingut.", "https://xtec.gencat.cat/ca/curriculum/primaria/curriculum-175-2022/"],
  ["ESO", "Els cursos finlandesos 7–9 s’aproximen per edat a 1r–3r d’ESO. Les fitxes també es poden adaptar a 4t. Per observar la competència digital, demana que l’alumnat documenti les fonts consultades i justifiqui quina informació conserva.", "https://xtec.gencat.cat/ca/curriculum/eso/curriculum-175-2022/"],
  ["Batxillerat", "El tram finlandès de secundària general superior s’aproxima a batxillerat. En una matèria o al treball de recerca, pots recollir una justificació de les decisions preses i la traça de les fonts consultades.", "https://xtec.gencat.cat/ca/curriculum/batxillerat/curriculum-171-2022/"],
  ["Formació professional", "Adapta la proposta al cicle i al mòdul. Vincula-la a un resultat d’aprenentatge i al criteri corresponent. Una evidència pot ser la justificació de quan cal la revisió professional dins d’un procés de treball simulat.", "https://xtec.gencat.cat/ca/curriculum/professionals/"],
  ["Educació superior", "El document inclou universitats i institucions finlandeses de ciències aplicades. Ajusta la proposta als resultats d’aprenentatge de l’assignatura i a la política d’IA de la institució. En una activitat de recerca, demana que es faci explícit el mètode de verificació de les fonts.", ""],
];
const accents = {
  llengues: "#175089", stem: "#165a43", social: "#8a4528",
  arts: "#703b78", benestar: "#8e3655", transversal: "#43546d", fp: "#65521e",
};
const views = {tasca: "activitats", competencia: "descriptors", material: "materials"};
const questions = ["", "Què és la IA?", "Com es fa servir?", "Quins riscos i límits té?", "Per què importen el pensament crític i l’autonomia?"];
const byId = new Map(CATALOG.map(entry => [entry.id, entry]));
const size = 20;
const get = id => document.getElementById(id);
const form = get("filters");
const results = get("entries");
const controls = ["query", "level", "category", "mode"].map(get);
const collator = new Intl.Collator("ca");
const normalized = text => String(text).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const indexed = CATALOG.map(entry => ({
  ...entry,
  searchText: normalized([entry.title, entry.original, entry.ref, entry.category, entry.ailit, entry.domain,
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
  const shown = CATALOG.filter(row => row.type === view);
  const items = key => [...new Set(shown.map(row => row[key]).filter(Boolean))]
    .sort(collator.compare).map(value => [value, value]);
  options("level", "Totes les etapes", stages.map(([name], index) => [String(index), name]), values.level);
  options("category", "Tots els àmbits", items("category"), values.category);
  options("mode", "Qualsevol", items("mode"), values.mode);
  get("field-mode").hidden = view === "material";
  get("mode-label").textContent = view === "competencia" ? "Tipus de descriptor" : "Ús d’IA";
  get("category-label").textContent = view === "material" ? "Tipus de material" : "Àmbit";
}

function entryLink(entry) {
  const title = entry.type === "competencia" ? entry.ref : [entry.ref, entry.title].filter(Boolean).join(" · ");
  return link(title, `#fitxa=${encodeURIComponent(entry.id)}`);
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
  for (const label of [stages[entry.level][0], entry.category, entry.ref].filter(Boolean)) meta.append(element("span", label));
  summary.append(meta);
  detail.append(summary);
  detail.addEventListener("toggle", () => {
    if (!detail.open || detail.querySelector(".entry-body")) return;
    const body = element("div", "", "entry-body");
    const list = element("dl");
    if (entry.type === "competencia") {
      addField(list, "Tipus", entry.mode);
      addField(list, "Tram dins l’original", entry.sublevel);
      addField(list, "Pregunta de treball", questions[entry.question]);
      addField(list, "Codi del marc AILit", entry.ailit);
    } else {
      addField(list, "Modalitat", entry.mode);
      addField(list, "Durada", entry.fields.Durada);
      addField(list, "Objectiu d’aprenentatge", entry.fields["Objectiu d’aprenentatge"]);
      addField(list, "Activitat", entry.fields.Activitat);
      for (const [label, value] of Object.entries(entry.fields)) {
        if (["Durada", "Objectiu d’aprenentatge", "Activitat"].includes(label)) continue;
        addField(list, label, value);
      }
      addField(list, "Àmbit AILit", entry.domain);
      addField(list, "Pregunta de treball", questions[entry.question]);
      if (entry.codes.length) addField(list, "Descriptors relacionats", relatedList(entry.codes));
      if (entry.related?.length) addField(list, entry.type === "material" ? "Activitats relacionades" : "Materials vinculats", relatedList(entry.related));
    }
    const contextLink = link("Orientacions per a aquesta etapa", `#etapa-${entry.level}`);
    addField(list, "Context català", contextLink);
    addField(list, "Font", source(entry));
    const direct = new URL(location.href);
    direct.hash = `fitxa=${encodeURIComponent(entry.id)}`;
    addField(list, "Enllaç permanent", link("Obre la fitxa amb un enllaç directe", direct.href));
    body.append(list);
    detail.append(body);
  });
  return detail;
}

function matches() {
  const [query, level, category, mode] = controls.map(control => control.value);
  const terms = normalized(query).trim().split(/\s+/).filter(Boolean);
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
    : "Cap resultat. Prova una altra cerca o esborra els filtres.";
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
    const context = get(location.hash.slice(1));
    if (context) {
      context.open = true;
      context.querySelector("summary").focus();
    }
    return;
  }
  if (!location.hash.startsWith("#fitxa=")) return;
  let id;
  try { id = decodeURIComponent(location.hash.slice(7)); } catch { return; }
  const entry = byId.get(id);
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

stages.forEach(([title, description, href], index) => {
  const detail = element("details", "", "context-entry");
  detail.id = `etapa-${index}`;
  detail.append(element("summary", title), element("p", description));
  if (href) detail.append(link("Consulta el currículum i les orientacions a XTEC", href));
  get("context-rows").append(detail);
});

for (const type of Object.keys(views)) get(`count-${type}`).textContent = CATALOG.filter(row => row.type === type).length;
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

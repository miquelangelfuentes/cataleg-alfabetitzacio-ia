"use strict";

const accents = {
  llengues: "#175089", stem: "#165a43", social: "#8a4528",
  arts: "#703b78", benestar: "#8e3655", transversal: "#43546d", fp: "#65521e",
};
const views = {tasca: "activitats", competencia: "descriptors", material: "materials"};
const questions = ["", "Què és la IA?", "Com es fa servir?", "Quins riscos i límits té?", "Quin paper tenen el pensament crític i l’autonomia?"];
const byId = new Map(CATALEG_CAT.map(entry => [entry.id, entry]));
const size = 20;
const get = id => document.getElementById(id);
const form = get("filters");
const results = get("entries");
const controls = ["query", "level", "category", "mode", "domain", "ailit"].map(get);
const collator = new Intl.Collator("ca");
const ailitDomains = {E:"Interactuar amb la IA", C:"Crear amb la IA", M:"Gestionar la IA", S:"Donar forma a la IA"};
const ailitCodes = Object.entries({E:7,C:4,M:4,S:4}).flatMap(([prefix,count]) => Array.from({length:count}, (_,i) => prefix+(i+1)));
// Enunciats adaptats al català a partir del marc AILit de l’OCDE i la Comissió Europea.
const ailitCompetences = {
  "E1": "Reconèixer el paper i la influència de la IA en diferents contextos.",
  "E2": "Explicar com funciona la IA en les tasques, amb un llenguatge que corregeixi idees errònies habituals.",
  "E3": "Valorar si cal acceptar, revisar o rebutjar els resultats de la IA.",
  "E4": "Examinar com les recomanacions predictives amplien o limiten les perspectives.",
  "E5": "Comparar el consum energètic i de recursos naturals dels sistemes d’IA.",
  "E6": "Explicar com la IA pot amplificar els biaixos socials.",
  "E7": "Analitzar si l’ús de la IA respecta els principis ètics i els valors humans.",
  "C1": "Explorar perspectives i enfocaments nous amb IA a partir d’idees pròpies.",
  "C2": "Visualitzar, prototipar i combinar idees amb diferents tipus de sistemes d’IA.",
  "C3": "Orientar la IA generativa per obtenir retroacció, perfeccionar resultats i facilitar la reflexió.",
  "C4": "Analitzar com la IA pot protegir o vulnerar l’autenticitat dels continguts i la propietat intel·lectual.",
  "M1": "Decidir si convé utilitzar IA segons la naturalesa de la tasca.",
  "M2": "Triar l’enfocament d’IA adequat comparant el funcionament i la idoneïtat dels sistemes.",
  "M3": "Descompondre problemes per determinar quan i com automatitzar o complementar tasques amb IA.",
  "M4": "Supervisar i avaluar l’ús de la IA durant la resolució de problemes.",
  "S1": "Investigar el funcionament previst, els destinataris i els límits d’un sistema d’IA.",
  "S2": "Avaluar sistemes d’IA amb criteris, resultats esperats, casos de prova i retroacció dels usuaris.",
  "S3": "Dissenyar sistemes d’IA considerant com l’origen i la selecció de dades i el flux d’informació afecten el comportament i els resultats.",
  "S4": "Millorar els sistemes d’IA per afavorir el benestar humà i el benefici social."
};
function codesFor(entry) {
  const values = [entry.ailit, ...entry.codes.map(id => byId.get(id)?.ailit)];
  if (entry.type === "material") for (const id of entry.related || []) {
    const activity = byId.get(id);
    if (activity) values.push(...activity.codes.map(code => byId.get(code)?.ailit));
  }
  return [...new Set(values.flatMap(value => (value || "").match(/[ECMS][1-7]/g) || []).filter(code => ailitCodes.includes(code)))];
}
const indexed = CATALEG_CAT.map(entry => ({
  ailitCodes: codesFor(entry),
  ...entry,
  searchText: normalitza([entry.title, entry.original, entry.ref, entry.code, etapes[entry.level][1], entry.category, entry.ailit, entry.domain,
    entry.format, ...codesFor(entry), ...codesFor(entry).map(code => ailitCompetences[code]), ...entry.codes, ...Object.values(entry.fields)].join(" ")),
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
  node.target = "_blank";
  node.rel = "noopener noreferrer";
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
  options("mode", "Qualsevol", items("mode").map(([v,n]) => [v, n === "Exercici digital" ? "Activitat digital" : n]), values.mode);
  options("domain", "Tots els àmbits AILit", Object.entries(ailitDomains), values.domain);
  options("ailit", "Totes les competències", ailitCodes.map(code => [code, code + " - " + ailitCompetences[code]]), values.ailit);
  get("field-mode").hidden = view === "material";
  get("mode-label").textContent = view === "competencia" ? "Tipus de descriptor" : "Ús d’IA";
  get("category-label").textContent = {material: "Tipus de material", tasca: "Àrea, matèria o àmbit", competencia: "Àmbit d’alfabetització en IA"}[view];
}

function entryLink(entry) {
  const title = `${entry.code} - ${entry.title}`;
  return link(title, `#fitxa=${encodeURIComponent(entry.code)}`);
}

const resources = {
  "Little Language Machine": "https://lm.gen-ai.fi/",
  "GenAI Teachable Machine": "https://tm.gen-ai.fi/",
  "Breakable Machine": "https://spoof.gen-ai.fi/",
  "Somekone": "https://somekone.gen-ai.fi/",
  "Profiling Game": "https://classroom.gen-ai.fi/",
  "Generation AI": "https://www.gen-ai.fi/en",
  "gen-ai.fi": "https://www.gen-ai.fi/en",
  "duck.ai": "https://duck.ai/",
  "Duck.ai": "https://duck.ai/",
  "tm.gen-ai.fi": "https://tm.gen-ai.fi/",
  "lm.gen-ai.fi": "https://lm.gen-ai.fi/",
  "spoof.gen-ai.fi": "https://spoof.gen-ai.fi/",
  "somekone.gen-ai.fi": "https://somekone.gen-ai.fi/"
};
const resourcePattern = /https?:\/\/[^\s<>"\u00ab\u00bb“”]+|(?<![\p{L}\p{N}.@:-])(?:[\w-]+\.)+(?:fi|org|com|net|edu|ai|cat|es|build|eu)(?:\/[^\s<>"\u00ab\u00bb“”]*)?(?![\p{L}\p{N}-]|\.[\p{L}\p{N}])|(?<![\p{L}\p{N}.@-])(?:Little Language Machine|GenAI Teachable Machine|Breakable Machine|Somekone|Profiling Game|Generation AI)(?![\p{L}\p{N}.-])/gu;
function trimResourceToken(value) {
  let token = value.replace(/[.,;:!?]+$/, "");
  // Retireu només els delimitadors de tancament que no formen part de l'URL.
  for (const [open, close] of [["(", ")"], ["[", "]"]]) {
    while (token.endsWith(close) && token.split(close).length > token.split(open).length) token = token.slice(0, -1);
  }
  return token.replace(/[.,;:!?]+$/, "");
}
// Enllaceu l'expressió que identifica el recurs, en comptes de repetir-ne l'URL.
const contextLabel = /(?<![\p{L}\p{N}.@-])((?:Avís individual(?: recuperat del codi font)?|(?:L[’'])?avís (?:general del portal(?: Generation AI)?|institucional de Faktabaari|específic|legal del CAC)|(?:El repositori del |El |el )?codi font(?: en anglès)?|(?:El |el )?repositori(?: original d[’']AI Duet| de biblioteques i exemples)?|Font(?: tècnica| metodològica| departamental| de context| de la dada de 2025| de mètriques| del cas| de prevenció)?|Referència(?: complementària sobre plataformes educatives)?|Informació (?:del proveïdor|oficial)|Portal oficial en anglès|[Dd]ocumentació(?: oficial| del codi)?|[Pp]reguntes freqüents|[Ll]licència (?:MIT del codi|CC BY 4\.0)|[Cc]ondicions generals(?: de Google)?|[Cc]ondicions d[’']ús|[Cc]ondicions|[Pp]olítica de (?:privacitat|privadesa)|[Pp]rivacitat|[Pp]rivadesa|[Tt]erminologia|[Aa]plicació|[Pp]lataforma|[Cc]urrículum de primària|Decret (?:21\/2023|171\/2022)|Innokas, 10 Questions About AI|["\u00ab]Än, yy, tee nyt!["\u00bb]|Älyä tekoälyä d[’']Yle|(?:Little Language Machine|GenAI Teachable Machine|Breakable Machine|Somekone|Profiling Game)(?: \(Generation AI\))?|Generation AI|Google Teachable Machine|Google Translate|Google Imatges|Google Lens|Duck\.ai|AI-to(?: de Faktabaari)?|AI Unplugged|Blob Opera|Two Truths & AI|ThingLink|3Cat|À Punt|IB3|SGAE|DIEC|ESCO|SOC|Idescat|INE|Banc d[’']Espanya|Institut Cartogràfic i Geològic de Catalunya|Servei Meteorològic de Catalunya|Canal Salut|eduCAC|Day of AI|DAILy original|Machine Learning for Kids|Face Sensing|AI for Oceans|How AI Works|Studyinfo|Elements of AI|ChatGPT personal|Gemini personal|Microsoft Copilot(?: consum)?|Perplexity Enterprise|Perplexity|Copernicus|IPCC AR6|APDCAT|BOE|Observatori del Treball(?: i Model Productiu)?|Preinscripció universitària|Reglament europeu d[’']IA|Reglament \(UE\) 2024\/1689|IA Act|Trusted Sources|en castellà|d[’']organització|institucional|Education|d[’']historial|introducció en castellà|versió global))(\s*(?:\(\s*|:\s*|,\s*|\s+))$/iu;

const hostNames = {
  "github.com":"GitHub", "duckduckgo.com":"DuckDuckGo", "duck.ai":"Duck.ai",
  "lm.gen-ai.fi":"Little Language Machine", "tm.gen-ai.fi":"GenAI Teachable Machine",
  "spoof.gen-ai.fi":"Breakable Machine", "somekone.gen-ai.fi":"Somekone",
  "classroom.gen-ai.fi":"Profiling Game", "gen-ai.fi":"Generation AI",
  "new.gen-ai.fi":"Generation AI", "faktabaari.fi":"Faktabaari", "peli.faktabaari.fi":"AI-to",
  "xtec.gencat.cat":"XTEC", "repositori.educacio.gencat.cat":"Repositori d’Educació",
  "educacio.gencat.cat":"Departament d’Educació", "projectes.xtec.cat":"XTEC",
  "apdcat.cat":"APDCAT", "aepd.es":"AEPD", "boe.es":"BOE",
  "eur-lex.europa.eu":"EUR-Lex", "ai-act-service-desk.ec.europa.eu":"Reglament d’IA",
  "digital-strategy.ec.europa.eu":"Comissió Europea", "commission.europa.eu":"Comissió Europea",
  "support.google.com":"Ajuda de Google", "knowledge.workspace.google.com":"Google Workspace",
  "policies.google.com":"Google", "blog.google":"Blog de Google", "translate.google.com":"Google Translate",
  "teachablemachine.withgoogle.com":"Google Teachable Machine", "artsandculture.google.com":"Google Arts & Culture",
  "commonsense.org":"Common Sense Education", "commonsensemedia.org":"Common Sense Media",
  "interactives.commonsense.org":"Common Sense Education", "iea.org":"AIE",
  "oecd.org":"OCDE", "unesco.org":"UNESCO", "who.int":"OMS", "ilo.org":"OIT",
  "doi.org":"DOI", "arxiv.org":"arXiv", "pubmed.ncbi.nlm.nih.gov":"PubMed",
  "pmc.ncbi.nlm.nih.gov":"PubMed Central", "creativecommons.org":"Creative Commons",
  "termcat.cat":"TERMCAT", "tic.termcat.cat":"TERMCAT", "dlc.iec.cat":"DIEC",
  "dsff.uab.cat":"Diccionari de frases fetes", "verificat.cat":"Verificat",
  "canalsalut.gencat.cat":"Canal Salut", "acsa.gencat.cat":"ACSA", "idescat.cat":"Idescat",
  "icgc.cat":"ICGC", "meteo.cat":"Meteocat", "triaeducativa.gencat.cat":"Tria educativa",
  "preinscripcio.gencat.cat":"Preinscripció", "universitats.gencat.cat":"Canal Universitats",
  "openai.com":"OpenAI", "learn.microsoft.com":"Microsoft Learn", "support.microsoft.com":"Ajuda de Microsoft",
  "microsoft.com":"Microsoft", "perplexity.ai":"Perplexity", "newsroom-deezer.com":"Deezer",
  "yle.fi":"Yle", "innokas.fi":"Innokas", "experience-ai.org":"Experience AI",
  "elementsofai.com":"Elements of AI", "machinelearningforkids.co.uk":"Machine Learning for Kids"
};

function resourceLabel(parsed) {
  const host = parsed.hostname.replace(/^www\./, "");
  const name = hostNames[host] || host;
  const path = parsed.pathname.replace(/\/+$/, "");
  const last = path.split("/").pop() || "";
  const identifier = parsed.searchParams.get("id") || parsed.searchParams.get("uri");
  if (host === "repositori.educacio.gencat.cat") {
    if (last === "8382") return "Orientacions per a l’ús de la IA";
    if (last === "8043") return "El Treball de Recerca en temps d’IA";
  }
  if (host === "github.com") {
    const parts = path.split("/").filter(Boolean);
    return parts.length > 2 ? "GitHub: " + last : "Repositori " + (parts[1] || "GitHub");
  }
  if (host === "boe.es" && identifier) return name + ": " + identifier + (parsed.hash ? ", " + parsed.hash.replace(/^#a/, "art. ") : "");
  if (host === "eur-lex.europa.eu" && identifier) return name + ": " + identifier;
  if (host === "ai-act-service-desk.ec.europa.eu") {
    const article = last.match(/^(article|annex)-(\d+)$/);
    if (article) return name + ", " + (article[1] === "article" ? "article " : "annex ") + article[2];
  }
  if (/\/(?:privacy|privacy-policy|privacy-terms|privacitat|politica-privacitat|tietosuoja)\/?$/i.test(path)) return "Privacitat de " + name;
  if (/\/(?:terms|terms-of-use|terms-of-service|termsofuse|terms-and-conditions)\/?$/i.test(path)) return "Condicions d’ús: " + name;
  if (/\/faq$/i.test(path)) return "Preguntes freqüents: " + name;
  if (/\/about$/i.test(path) && host.endsWith(".gen-ai.fi")) return "Avís individual: " + name;
  if (host === "doi.org" || host === "arxiv.org") return name + (path ? ": " + last : "");
  if (!path || /^\/(?:ca|en|es|en-US)$/.test(path)) return name;
  // Manteniu una referència breu i diferenciable quan no hi ha cap títol explícit.
  let short = last;
  try { short = decodeURIComponent(short); } catch {}
  short = short.replace(/\.html?$/i, "").replace(/^\d{8,}-/, "").replace(/[-_]+/g, " ").trim();
  if (short.length > 64) short = short.slice(0, 61).replace(/\s+\S*$/, "") + "…";
  return short ? name + ": " + short : name;
}

function appendText(node, value) {
  const spans = [];
  let boundary = 0;
  for (const match of value.matchAll(resourcePattern)) {
    const token = trimResourceToken(match[0]);
    if (!token) continue;
    const url = resources[token] || (/^https?:\/\//.test(token) ? token : "https://" + token);
    let parsed;
    try { parsed = new URL(url); } catch { continue; }
    if (!["https:", "http:"].includes(parsed.protocol) || !parsed.hostname || parsed.username || parsed.password) continue;
    const explicit = /^https?:\/\//.test(token) || (!resources[token] && token.includes("/"));
    let start = match.index;
    let end = start + token.length;
    let label = explicit ? resourceLabel(parsed) : token;
    if (explicit) {
      const prefix = value.slice(boundary, start);
      const context = prefix.match(contextLabel);
      if (context) {
        const parenthesis = context[2].includes("(");
        // No elimineu parèntesis que també contenen una explicació o una altra font.
        const closing = parenthesis ? value.slice(end).match(/^\s*\)/) : null;
        if (!parenthesis || closing) {
          start = boundary + context.index;
          label = context[1];
          if (closing) end += closing[0].length;
        }
      }
      // El nom d'una eina pot haver estat detectat abans que la seva URL.
      while (spans.length && spans[spans.length - 1].start >= start) spans.pop();
      boundary = end;
    }
    spans.push({start, end, label, url});
  }
  let pos = 0;
  for (const span of spans) {
    if (span.start < pos) continue;
    node.append(document.createTextNode(value.slice(pos, span.start)), link(span.label, span.url));
    pos = span.end;
  }
  node.append(document.createTextNode(value.slice(pos)));
}
function richText(tag, value) {
  const node = element(tag);
  appendText(node, value);
  return node;
}
function addField(list, title, value) {
  if (!value) return;
  const dd = element("dd");
  if (typeof value !== "string") {
    dd.append(value);
  } else if (value.includes("●")) {
    const [intro, ...items] = value.split("●");
    if (intro.trim()) dd.append(richText("p", intro.trim()));
    const bullets = element("ul");
    items.filter(item => item.trim()).forEach(item => bullets.append(richText("li", item.trim())));
    dd.append(bullets);
  } else {
    appendText(dd, value);
  }
  list.append(element("dt", title), dd);
}

function addMaterialField(list, label, value, level) {
  const text = codisCatalans(value, level);
  // Preserve all extracted text; split only on explicit section markers.
  const markers = /(?:^|\s)(Fitxes relacionades:|Preparació:|Material necessari:|Demostració conjunta:|Temps:|Indicacions preparades:|Posada en comú:|Pla alternatiu:|Missatge clau|Preguntes de reflexió:|Obriu o descarregueu:|Eines:|Nota:)/gu;
  const matches = [...text.matchAll(markers)];
  if (!matches.length) { addField(list, label, text); return; }
  const first = text.slice(0, matches[0].index).trim();
  if (first) addField(list, label, first);
  matches.forEach((match,i) => {
    const section = text.slice(match.index+match[0].length, matches[i+1]?.index ?? text.length).trim();
    if (section) addField(list, match[1].replace(/:$/,""), section);
  });
}
function relatedList(ids) {
  const list = element("ul");
  for (const id of ids) {
    const item = element("li");
    if (!byId.has(id)) continue;
    item.append(entryLink(byId.get(id)));
    list.append(item);
  }
  return list;
}

function ailitList(codes) {
  const content = element("div");
  const list = element("ul");
  for (const code of codes) {
    const item = element("li");
    item.append(element("strong", code + ": "), document.createTextNode(ailitCompetences[code]));
    list.append(item);
  }
  content.append(list, link("Consulteu el marc AILit original (en anglès)", "https://ailiteracyframework.org/frameworks/"));
  return content;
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
      addField(list, "Modalitat", entry.mode === "Exercici digital" ? "Activitat digital" : entry.mode);
      addField(list, "Durada", entry.fields.Durada);
      addField(list, "Objectiu d’aprenentatge", entry.fields["Objectiu d’aprenentatge"]);
      addField(list, "Activitat", entry.fields.Activitat);
      for (const [label, value] of Object.entries(entry.fields)) {
        if (["Durada", "Objectiu d’aprenentatge", "Activitat"].includes(label) || originalField(label)) continue;
        if (entry.type === "material" && /^Part \d+$/.test(label)) addMaterialField(list, label.replace("Part", "Secció"), value, entry.level);
        else addField(list, label, codisCatalans(value, entry.level));
      }
      addField(list, "Àmbit AILit", entry.domain);
      addField(list, "Pregunta de treball", questions[entry.question]);
      if (entry.codes.length) addField(list, "Descriptors relacionats", relatedList(entry.codes));
      if (entry.related?.length) addField(list, entry.type === "material" ? "Activitats relacionades" : "Materials vinculats", relatedList(entry.related));
    }
    const codes = codesFor(entry);
    if (codes.length) addField(list, "Competències AILit vinculades", ailitList(codes));
    addField(list, "Aplicació al currículum català", enfocamentCatala(entry));
    addField(list, "Correspondències", link("Consulteu la correspondència de l’etapa", `correspondencies.html#etapa-${entry.level}`));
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
  const [query, level, category, mode, domain, ailit] = controls.map(control => control.value);
  const terms = normalitza(query).trim().split(/\s+/).filter(Boolean);
  return indexed.filter(entry => entry.type === view
    && (!level || entry.level === Number(level)) && (!category || entry.category === category)
    && (!mode || entry.mode === mode) && (!domain || entry.ailitCodes.some(code => code[0] === domain))
    && (!ailit || entry.ailitCodes.includes(ailit)) && terms.every(term => entry.searchText.includes(term)));
}

function render(focusFirst = false) {
  const rows = matches();
  const max = Math.max(1, Math.ceil(rows.length / size));
  pageNumber = Math.min(max, Math.max(1, pageNumber));
  const start = (pageNumber - 1) * size;
  results.replaceChildren(...rows.slice(start, start + size).map(makeEntry));
  const label = rows.length === 1 ? {tasca: "activitat", competencia: "descriptor", material: "material"}[view] : views[view];
  get("status").textContent = rows.length
    ? `${rows.length} ${label} - ${start + 1}–${Math.min(start + size, rows.length)}`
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

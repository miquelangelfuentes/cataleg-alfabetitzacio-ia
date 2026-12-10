"use strict";

const cerca = document.getElementById("cerca");
const resultats = document.getElementById("resultats-cerca");
const estat = document.getElementById("estat-cerca");
const etapesContainer = document.getElementById("etapes");

function node(tag, value) {
  const element = document.createElement(tag);
  element.textContent = value;
  return element;
}

function enllac(text, href) {
  const element = node("a", text);
  element.href = href;
  element.target = "_blank";
  element.rel = "noopener noreferrer";
  return element;
}

etapes.forEach(([prefix, local, original, notes, href], index) => {
  const stage = node("section", "");
  stage.id = `etapa-${index}`;
  stage.className = "stage-match";
  stage.append(node("h3", local), node("p", `Origen: ${original} - Codis: ${prefix}`), node("p", notes));
  if (href) stage.append(enllac("Currículum i orientacions a XTEC", href));
  etapesContainer.append(stage);
});

const esCodi = /^[\p{L}\d .-]+$/u;
const clauCodi = text => normalitza(text).replace(/[^a-z0-9]/g, "");

function actualitzaResultats() {
  resultats.replaceChildren();
  const consulta = cerca.value.trim();
  if (!consulta) {
    estat.textContent = "";
    return;
  }
  const terms = normalitza(consulta).split(/\s+/);
  const codi = esCodi.test(consulta) ? clauCodi(consulta) : "";
  const exactes = codi ? CATALEG_CAT.filter(entry => [entry.ref, entry.code].some(ref => ref && clauCodi(ref) === codi)) : [];
  const files = exactes.length ? exactes : CATALEG_CAT.filter(entry => {
    const text = normalitza([entry.title, entry.code, entry.ref, entry.category].join(" "));
    return terms.every(term => text.includes(term));
  });
  const limit = 30;
  estat.textContent = files.length > limit ? `${files.length} coincidències. Es mostren les primeres ${limit}. Afegiu un terme per afinar la cerca.` :
    files.length ? `${files.length} ${files.length === 1 ? "coincidència" : "coincidències"}` : "Cap coincidència.";
  for (const entry of files.slice(0, limit)) {
    const item = node("li", "");
    const original = entry.ref ? ` - Codi original ${entry.ref}` : ` - Pàgina ${entry.p} del document original`;
    item.append(enllac(`${entry.code} - ${entry.title}`, `index.html#fitxa=${encodeURIComponent(entry.code)}`),
      node("span", `${tipusRecurs[entry.type][1]} - ${etapes[entry.level][1]}${original}`));
    resultats.append(item);
  }
}

cerca.form.addEventListener("submit", event => event.preventDefault());
cerca.addEventListener("input", actualitzaResultats);
actualitzaResultats();

"use strict";

const etapes = [
  ["INF", "Educació infantil", "Educació infantil, 1–5 anys", "Propostes per als dos cicles. Ajusteu el joc, el llenguatge i l’acompanyament a l’edat del grup.", "https://xtec.gencat.cat/ca/curriculum/infantil/decret-21-2023/"],
  ["I5-P1", "Transició d’I5 a 1r de primària", "Educació preprimària, 6 anys", "Franja de transició. A I5, vinculeu l’activitat a un eix d’infantil. A 1r, situeu-la a l’àrea que es treballi.", "https://xtec.gencat.cat/ca/curriculum/primaria/curriculum-175-2022/"],
  ["PRI", "Educació primària", "Educació bàsica, cursos 1–6", "Trieu el cicle segons la lectura, el grau d’autonomia i els coneixements que demana la tasca.", "https://xtec.gencat.cat/ca/curriculum/primaria/curriculum-175-2022/"],
  ["ESO", "Educació secundària obligatòria (ESO)", "Educació bàsica, cursos 7–9", "Per edat, el tram d’origen s’acosta a 1r–3r d’ESO. Les fitxes també es poden adaptar a 4t en funció de la matèria i de l’objectiu.", "https://xtec.gencat.cat/ca/curriculum/eso/curriculum-175-2022/"],
  ["BAT", "Batxillerat", "Secundària superior general", "Vinculeu la proposta a una matèria de batxillerat o al procés de documentació del Treball de Recerca.", "https://xtec.gencat.cat/ca/curriculum/batxillerat/curriculum-171-2022/"],
  ["FP", "Formació professional", "Formació professional", "Trieu el mòdul del cicle i el resultat d’aprenentatge que s’ajusti a la tasca. Adapteu-ne els casos al sector professional.", "https://xtec.gencat.cat/ca/curriculum/professionals/"],
  ["SUP", "Educació superior", "Universitats i institucions de ciències aplicades", "Ajusteu les activitats als resultats d’aprenentatge de l’assignatura i a la política d’IA de la institució.", ""],
];

function ambitCatala(entry) {
  if (entry.type !== "tasca") return entry.category;
  const {category, level} = entry;
  if (level < 2) return "Descoberta de l’entorn i comunicació";
  if (level === 5) {
    const professional = {
      "Llengua i literatura": "Comunicació en l’àmbit professional",
      "Matemàtiques": "Matemàtiques aplicades",
      "Coneixement del medi": "Entorn i sostenibilitat",
      "Història i ciències socials": "Societat i món laboral",
      "Biologia, física i química": "Ciència aplicada",
      "Arts i oficis manuals": "Projectes i processos de creació",
      "Música": "Projectes i processos de creació",
      "Tecnologia i programació": "Digitalització aplicada al sector",
    };
    return professional[category] || category;
  }
  if (level === 6) return category;
  const ambits = {
    "Llengua i literatura": "Llengües i literatura",
    "Coneixement del medi": "Coneixement del medi natural, social i cultural",
    "Història i ciències socials": level === 2 ? "Coneixement del medi natural, social i cultural" : level === 3 ? "Ciències Socials: Geografia i Història" : "Història i ciències socials",
    "Geografia": level === 3 ? "Ciències Socials: Geografia i Història" : "Geografia",
    "Biologia, física i química": "Biologia, Geologia, Física i Química",
    "Arts i oficis manuals": level === 2 ? "Educació artística" : "Educació visual i plàstica",
    "Educació visual i plàstica": level === 2 ? "Educació artística" : "Educació visual i plàstica",
    "Oficis manuals": level === 2 ? "Educació artística" : "Educació visual i plàstica",
    "Música": level === 2 ? "Educació artística" : "Música",
    "Tecnologia i programació": level === 2 ? "Competència digital i pensament computacional" : level === 3 ? "Tecnologia i Digitalització" : "Tecnologia i programació",
    "Religió i ètica secular": "Ètica, convivència i ciutadania",
    "Educació per a la salut": "Salut i benestar",
    "Economia domèstica": "Consum i vida quotidiana",
    "Orientació acadèmica i professional": "Tutoria i orientació acadèmica i professional",
    "Treball transversal": "Competències transversals",
  };
  return ambits[category] || category;
}

function enfocamentCatala(entry) {
  const {level, type, category} = entry;
  if (level < 2) return "Observeu com els infants expliquen què fa el dispositiu i què hi fa l’adult. A infantil es pot treballar a l’eix Un infant que descobreix l’entorn amb curiositat.";
  if (level === 5) return "Relacioneu la proposta amb un resultat d’aprenentatge del mòdul. Demaneu una justificació de les decisions que requereixen supervisió professional.";
  if (level === 6) return "Vinculeu la proposta a un resultat d’aprenentatge de l’assignatura i demaneu que es documenti el procés de verificació.";
  if (type !== "tasca") return etapes[level][3];
  if (category === "Tutoria i orientació acadèmica i professional" || category === "Suport a l’aprenentatge") return "Treballeu la proposta des de la tutoria o l’orientació. Feu que l’alumnat expliqui quina decisió ha pres i en quina informació es basa.";
  if (level === 4) return "Trieu una competència específica i un criteri de la matèria. Si la tasca s’aplica al Treball de Recerca, recolliu una traça de les fonts i de l’ús d’IA.";
  return "Trieu una competència específica i un criteri de l’àrea o matèria. Si també avalueu la competència digital, consulteu els criteris del cicle o curs a les orientacions de XTEC.";
}

const tipusRecurs = {tasca: ["A", "Activitat"], competencia: ["D", "Descriptor"], material: ["M", "Material"]};
const comptadors = new Map();
// Manteniu l’ordre del fitxer de dades quan s’hi incorporin noves entrades.
const CATALEG_CAT = CATALOG.map(entry => {
  const [prefix] = etapes[entry.level];
  const [tipus] = tipusRecurs[entry.type];
  const serie = `${prefix}-${tipus}`;
  const numero = (comptadors.get(serie) || 0) + 1;
  comptadors.set(serie, numero);
  return {...entry, category: ambitCatala(entry), code: `${serie}${String(numero).padStart(2, "0")}`};
});

const originalField = label => /currículum finlandès|a Finlàndia|Unitats comunes|^On encaixa$/i.test(label);
const normalitza = text => String(text).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const referencies = etapes.map((_, nivell) => {
  const codis = CATALEG_CAT.filter(entry => entry.level === nivell && entry.ref)
    .map(entry => [entry.ref, entry.code]);
  const mapa = new Map(codis);
  // Les referències ambigües continuen vinculades als enllaços explícits de la fitxa.
  for (const [ref] of codis) {
    if (codis.filter(([codi]) => codi === ref).length > 1) mapa.delete(ref);
  }
  const patrons = [...mapa.keys()].sort((a, b) => b.length - a.length)
    .map(ref => ref.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return [mapa, new RegExp(`(?<![\\p{L}\\p{N}])(?:${patrons.join("|")})(?![\\p{L}\\p{N}])`, "gu")];
});

function codisCatalans(text, nivell) {
  const [mapa, patro] = referencies[nivell];
  return text.replace(patro, ref => mapa.get(ref) || ref);
}

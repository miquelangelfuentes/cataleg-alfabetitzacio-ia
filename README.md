# Alfabetització en IA

Catàleg en català per a docents, a partir dels materials que Faktabaari EDU va publicar el desembre de 2026 dins el projecte *From AI to Supporting Intelligence*. Inclou 351 activitats, 269 descriptors i 147 materials de suport o projecció.

## Obrir i modificar el catàleg

Descarregueu el repositori i obriu `index.html`. Tots els fitxers necessaris són locals. També podeu executar `python3 -m http.server 8000` des de l’arrel i obrir <http://localhost:8000>. A GitHub Pages, seleccioneu **Deploy from a branch**, la branca principal i l’arrel del repositori com a font.

- `index.html` conté l’estructura, el context general i els crèdits.
- `app.js` defineix el context per etapa, els accents, els filtres i la navegació entre fitxes.
- `adaptacio.js` defineix les etapes i els àmbits que es mostren a Catalunya i assigna els identificadors del catàleg. Afegiu les entrades noves al final del fitxer de dades per conservar els codis.
- `correspondencies.html` i `correspondencies.js` expliquen les correlacions curriculars i resolen els codis originals.
- `style.css` conté la tipografia i la disposició responsiva.
- `assets/catalog.js` conté l’inventari. Cada entrada té un identificador estable, un tipus, una pàgina de l’original i una etapa. A les activitats, els codis de `codes` han de coincidir amb els identificadors dels descriptors. `related` conté identificadors de fitxes relacionades.
- `assets/*.pdf` són els documents originals. Alguns materials inclouen composicions amb taules o gràfics. La pàgina original n’ofereix la disposició completa.

## Decisions editorials i tècniques

- Les correspondències d’etapa són orientatives. Els codis i les referències al currículum finlandès es mantenen per poder seguir la traça de cada fitxa. Les notes sobre Catalunya apunten al currículum aplicable perquè cada equip docent pugui programar a partir dels seus criteris.
- S’ha conservat l’enllaç a la pàgina exacta del PDF per contrastar la traducció i recuperar taules, gràfics o l’ordre espacial dels materials originals.
- Els filtres i les consultes funcionen al navegador. No s’envien les cerques ni es fan servir comptes, galetes, analítica o emmagatzematge persistent. Inter es carrega des dels fitxers del catàleg. Els enllaços externs s’activen per decisió de qui consulta la pàgina.
- Les fitxes tenen un control natiu de desplegament i un enllaç directe, perquè es puguin obrir i compartir amb teclat. El nom de l’àmbit acompanya sempre el seu color.

## Autoria, llicències i ús d’IA

Font dels PDF i del contingut adaptat: [Faktabaari EDU](https://faktabaari.fi/edu/ai-competence-descriptions-3-0-and-351-task-cards-ai-literacy-from-early-childhood-to-higher-education/). Les dues fonts i l’adaptació textual s’ofereixen sota [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ca). Els PDF retenen els crèdits originals.

Adaptació web preparada per a Miquel Àngel Fuentes. Codi sota [MIT](LICENSE.txt). Tipografia [Inter](https://rsms.me/inter/), de Rasmus Andersson, sota [SIL OFL 1.1](fonts/OFL.txt). El web fa servir formes CSS i caràcters de la mateixa font per als indicadors visuals.

S’han emprat eines d’IA per extreure i traduir el text, ajustar-ne el registre, redactar les notes curriculars i construir el web. S’han verificat els recomptes, les referències internes i una mostra de fitxes contra els originals. La verificació lingüística i didàctica humana de totes les entrades queda pendent.

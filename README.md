# La IA al servei de l’aprenentatge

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

Font dels PDF i del contingut adaptat: [Faktabaari EDU](https://faktabaari.fi/edu/ai-competence-descriptions-3-0-and-351-task-cards-ai-literacy-from-early-childhood-to-higher-education/). Les dues fonts i l’adaptació textual s’ofereixen sota [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ca). Els PDF retenen els crèdits originals. Els recursos externs enllaçats o citats mantenen les seves llicències i els drets de tercers; no queden relicenciats sota CC BY 4.0 pel fet d'aparèixer al catàleg. Qualsevol adaptació directa d'un material extern ha de respectar les seves condicions específiques i identificar-se separadament.

Codi propi sota [GNU GPL v3](LICENSE.txt) (GPL-3.0-only). Les versions anteriors sota MIT mantenen els permisos concedits; vegeu [l’avís anterior](LICENSE-MIT-previous.txt) i [l’abast de la llicència](LICENSE-SCOPE.md). Tipografia [Inter](https://rsms.me/inter/), de Rasmus Andersson, sota [SIL OFL 1.1](fonts/OFL.txt). El web fa servir formes CSS i caràcters de la mateixa font per als indicadors visuals.

S’han emprat eines d’IA per extreure i traduir el text, ajustar-ne el registre, redactar les notes curriculars i construir el web. S’han verificat els recomptes, les referències internes i una mostra de fitxes contra els originals. S’ha aplicat una primera revisió sistemàtica de terminologia i referències externes a les 767 entrades, amb correccions individuals de contingut i contextualització. S’han preservat els identificadors, els codis, les pàgines i les relacions. La validació humana individual de totes les entrades, la comprovació funcional dels recursos que requereixen JavaScript i la revisió de la maquetació original dels materials continuen pendents.

## Fonts de contextualització de la revisió

- [TERMCAT](https://www.termcat.cat/ca/diccionaris-en-linia/347): terminologia catalana (indicació, model de llenguatge gran, segment textual, bot de conversa, afinament, entrenament).
- [Generation AI](https://www.gen-ai.fi/en): denominacions i accés als simuladors educatius.
- [AILit](https://ailiteracyframework.org/frameworks/): àmbits i competències. Els filtres d’activitats i materials deriven dels descriptors vinculats, no d’una nova assignació oficial.
- [Orientacions per a l’ús de la intel·ligència artificial als centres educatius (setembre de 2026)](https://repositori.educacio.gencat.cat/handle/20.500.12694/8382) i [condicions de Duck.ai](https://duckduckgo.com/duckai/privacy-terms).
- [Reglament europeu d’IA](https://eur-lex.europa.eu/eli/reg/2024/1689), [APDCAT](https://www.apdcat.cat/) i [XTEC](https://projectes.xtec.cat/ia/).

## Registre de revisió, versió estable i manteniment

- [Informe final i tancament de la fase 5 (V162)](INFORME_FINAL_FASE5_V162.md): consolidació de la cobertura documental, curricular, lingüística i tècnica (`15/15` lots), i declaració d’estat com a **versió estable condicionada** amb restriccions i dependències externes documentades.
- [Registre de manteniment (MANTENIMENT.md)](MANTENIMENT.md): calendari de revalidació (`2026`–`2028`), responsabilitats proposades per als `40` paquets residuals (`INC-001`–`INC-040`) i protocol mínim de regressió.
- [Registre de verificació (REVISIO.md)](REVISIO.md): registre cronològic amb les fonts consultades, les condicions localitzades i els recursos que encara necessiten comprovació específica.

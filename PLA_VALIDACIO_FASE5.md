# Fase 5 — Pla de validació final (V147)

Base de dades i interfície: `1e5d7cc0f8260b66f0dc7468bc19e24294461ceb`. Data: 10/12/2026. Pla operatiu de 15 lots V148–V162, dins la previsió anterior de 12–18 torns. Es pot reagrupar o ampliar si les proves ho requereixen; les versions són objectius orientatius, no garanties. Cap lot de prova es considera complet per haver-lo programat. Es prioritza l'execució de comprovacions i correccions verificables sobre l'acumulació de registres.

## Lots

| Versió | Bloc | Incidències vinculades | Execució prevista | Criteri d'acceptació |
| --- | --- | --- | --- | --- |
| V148 | Inventari vigent i fonts prioritàries I | INC-038, INC-005, INC-020, INC-028, INC-029 | Regenerar inventari per URL i fitxa; comprovar primer fonts oficials de salut, normativa i seguretat. Guardar resultat i destinació final; revisar discrepàncies. | Cada URL del lot té estat i evidència; cap error de xarxa es classifica com a trencat sense prova. |
| V149 | Enllaços II: serveis i recursos educatius | INC-038, INC-002, INC-003, INC-004, INC-007, INC-008, INC-009, INC-010, INC-011, INC-012, INC-013, INC-014, INC-015, INC-016, INC-017, INC-018, INC-019 | Comprovar rutes, avisos i redireccions d'eines, jocs i materials; separar pàgina informativa, aplicació i accés amb compte. | Cada URL del lot té estat; alternativa documentada quan manca accés; no confondre HTTP amb prova funcional. |
| V150 | Enllaços III: estudis, dades i fonts sectorials | INC-038, INC-021, INC-024, INC-025, INC-026, INC-027, INC-030, INC-031, INC-036, INC-037 | Comprovar fonts primàries, DOI, publicacions i sèries; corregir rutes i afirmacions no sustentades quan sigui viable. | Font i versió exactes; registre de cobertura i discrepàncies; no donar per llegit un article bloquejat. |
| V151 | Enllaços IV: resta i drets documentals | INC-038, INC-015, INC-016, INC-019, INC-020, INC-021, INC-022, INC-023, INC-035 | Completar les destinacions pendents, reintentar casos bloquejats quan sigui possible i resoldre rutes i drets documentals prioritaris. | 418 destinacions de base i totes les altes posteriors amb estat; cap destinació desapareguda sense decisió justificada. |
| V152 | Proves educatives I: Generation AI i Google TM | INC-001, INC-006, INC-007, INC-008, INC-009, INC-010, INC-039 | Proves de recorreguts autoritzats, modalitats, exportació i aparellament; revisar condicions i alternatives. | Evidència per modalitat; sense dades personals, comptes d'alumnat ni connexions no autoritzades. Si no hi ha entorn, blocatge concret. |
| V153 | Proves educatives II: jocs, programació i altres aplicacions | INC-011, INC-012, INC-013, INC-014, INC-017, INC-018, INC-019, INC-024, INC-039 | AI-to, Two Truths, CodeAI, Scratch, ML4Kids, CoCo, veu, AI Duet, C2PA i exemples de codi: proves viables i simulacions. | Distingir accés, funció, drets, rendiment i autorització; no executar codi desconegut ni fer accions externes. |
| V154 | Modalitats institucionals i drets de recursos | INC-001, INC-002, INC-003, INC-004, INC-005, INC-006, INC-015, INC-016, INC-019, INC-022, INC-023, INC-028, INC-029 | Repassar restriccions d'edat, contractes, permisos i drets de mostres; separar allò que exigeix centre, DPD, titular o professional. | Cada ús condicionat té requisits i alternativa; dependència externa amb rol, condició de represa i restricció efectiva. |
| V155 | Fidelitat I: descriptors i correspondències | INC-033, INC-035 | Contrastar descriptors pendents amb els originals; revisar codi, categoria, pregunta, AILit, etapa i fidelitat semàntica. | Cobertura per descriptor i pàgina amb evidència diferenciada; els dubtes finlandesos no es declaren resolts. |
| V156 | Fidelitat II: banc d'activitats i materials | INC-027, INC-034, INC-035 | Repassar mapa de 557 pàgines, materials amb taules/gràfics i les 48 pàgines sense entrada pendents de classificació visual nova; comparar hash binari si hi ha accés. | Cobertura per pàgina i tipus de prova; SHA-256 de les dues còpies només si es disposa dels bytes; mantenir els 767 IDs. |
| V157 | Fidelitat III: afirmacions, càlculs i context | INC-020, INC-021, INC-025, INC-026, INC-027, INC-028, INC-029, INC-030, INC-031, INC-034, INC-036, INC-037 | Reproduir càlculs prioritaris i contrastar estudis, versions documentals i matisos culturals pendents; retirar o matisar afirmacions no sustentades. | Fonts, denominadors i resultats reproduïbles; documentar què queda fora de cobertura o exigeix especialistes. |
| V158 | Coherència lingüística i editorial | INC-001, INC-032, INC-033, INC-035 | Cerca de variants, lectura contextual de les fitxes modificades i mostreig estratificat de la resta; coherència entre avisos, modalitat i alternativa. | Informe amb cobertura i correccions; no presentar el mostreig com a lectura humana íntegra. |
| V159 | Interfície I: navegació i funcionalitat | INC-038, INC-040 | Proves de càrrega, cerca, filtres, paginació, enllaços, fitxes, PDF i navegació directa; verificar desplegament si és accessible. | Casos reproduïbles i resultat real; distingir DOM simulat, navegador i GitHub Pages. |
| V160 | Interfície II: accessibilitat i dispositius | INC-040 | Teclat, focus, etiquetes, lector de pantalla, contrast i disseny adaptable; revisar WCAG amb criteris explícits. | Evidència per criteri i entorn; no declarar conformitat integral si hi ha proves pendents. |
| V161 | Regressions i porta de publicació | INC-001–040 | Verificar integritat, relacions, fonts noves, coherència de decisions, classificació i alternatives de cada incidència. | Cap error estructural; cada residu amb estat i evidència; P1 sense mitigació impedeix declarar la versió apta sense restriccions. |
| V162 | Informe final, versió estable i manteniment | INC-001–040 | Consolidar informe, límits i llista de manteniment; publicar versió estable només si es compleix la porta de publicació. | Commit verificat i acta final; si persisteix un impediment crític, publicar estat honest i no declarar la versió validada. |

## Seguiment per incidència

Cada ID manté el criteri original d'INCIDENCIES.md. La primera versió indicada és el lot específic inicial, no una promesa de resolució en aquell torn. Els lots V161–162 són transversals.

| ID | Lots específics de fase 5 | Estat inicial |
| --- | --- | --- |
| INC-001 | V152, V154, V158 | Parcial |
| INC-002 | V149, V154 | Parcial |
| INC-003 | V149, V154 | Parcial |
| INC-004 | V149, V154 | Parcial |
| INC-005 | V148, V154 | Parcial |
| INC-006 | V152, V154 | Parcial |
| INC-007 | V149, V152 | Parcial |
| INC-008 | V149, V152 | Parcial |
| INC-009 | V149, V152 | Parcial |
| INC-010 | V149, V152 | Parcial |
| INC-011 | V149, V153 | Parcial |
| INC-012 | V149, V153 | Parcial |
| INC-013 | V149, V153 | Parcial |
| INC-014 | V149, V153 | Parcial |
| INC-015 | V149, V151, V154 | Parcial |
| INC-016 | V149, V151, V154 | Parcial |
| INC-017 | V149, V153 | Parcial |
| INC-018 | V149, V153 | Parcial |
| INC-019 | V149, V151, V153, V154 | Parcial |
| INC-020 | V148, V151, V157 | Parcial |
| INC-021 | V150, V151, V157 | Parcial |
| INC-022 | V151, V154 | Parcial |
| INC-023 | V151, V154 | Parcial |
| INC-024 | V150, V153 | Parcial |
| INC-025 | V150, V157 | Parcial |
| INC-026 | V150, V157 | Parcial |
| INC-027 | V150, V156, V157 | Parcial |
| INC-028 | V148, V154, V157 | Parcial |
| INC-029 | V148, V154, V157 | Parcial |
| INC-030 | V150, V157 | Parcial |
| INC-031 | V150, V157 | Parcial |
| INC-032 | V158 | Parcial |
| INC-033 | V155, V158 | Parcial |
| INC-034 | V156, V157 | Parcial |
| INC-035 | V151, V155, V156, V158 | Parcial |
| INC-036 | V150, V157 | Parcial |
| INC-037 | V150, V157 | Parcial |
| INC-038 | V148, V149, V150, V151, V159 | Parcial |
| INC-039 | V152, V153 | Parcial |
| INC-040 | V159, V160 | Parcial |

## Registre mínim de proves

Per cada prova: ID, fitxa/URL o component, data, versió i entorn, operació realment efectuada, resultat observat, evidència, decisió i alternativa si escau. Estats de prova: superada, fallida, parcial, bloquejada, no aplicable (justificada), no executada. En HTTP separar resposta observada, redirecció final, autenticació, limitació, error temporal i verificació manual. No derivar un codi HTTP d'una pàgina indexada. Per a proves amb eines, no fer servir dades personals, comptes d'alumnat, credencials compartides ni accions amb conseqüències reals. No donar per autoritzada una modalitat pel fet de poder-hi accedir. En proves de PDF separar extracció textual, inspecció visual de pàgina i equivalència binària.

## Porta de publicació

- 767 IDs i codis catalans únics; ordre i relacions preservats, llevat de canvis expressament justificats i revisats. JSON i sintaxi vàlids; cap referència interna trencada.
- Inventari d'enllaços amb resultat i evidència o bloqueig individual documentat, incloses altes i canvis de fase 5. Fonts primàries i dates quan afectin una afirmació.
- Els 40 paquets tenen decisió de tancament o continuïtat explícita. Una dependència externa no és una prova superada. Un ús de risc P1 sense evidència suficient s'ha de restringir, substituir o deixar fora de les recomanacions; un risc crític no mitigat impedeix declarar la versió apta sense restriccions.
- Proves tècniques i d'accessibilitat amb cobertura real i límits publicats; no equiparar simulació de DOM a navegador ni auditoria parcial a conformitat WCAG.
- Informe final de cobertura lingüística, curricular, documental i tècnica amb pendents, responsables proposats i condicions de represa. Versió estable i registre de manteniment si se satisfan els criteris.

## Punt de partida

418 destinacions candidates (411 del catàleg, 24 de la interfície, deduplicades literalment; solapament de 17), comparades amb les 417 de V144. Alta única: https://educacio.gencat.cat/ca/departament/publicacions/monografies/violencies/guia-conducta-suicida-autolesions/ (V146, t314/t315/t419/t488). Cap baixa. Aquest recompte no implica cap prova HTTP. La regeneració completa de l'inventari amb estat per URL s'inicia a V148.

## V148 — Fase 5, enllaços i fonts prioritàries I (10/12/2026)

Base: `df8269136587f40e3c4478f3aa2f810f01040e6b` (inclou canvis intercalats AILit i pestanya nova, preservats). [INVENTARI_ENLLACOS_FASE5.md](INVENTARI_ENLLACOS_FASE5.md): 418 candidats de base, 56 consultats; inventari actiu 417, 55 amb resultat (1 Indexat; obertura bloquejada; 44 Text recuperat; 1 Bloquejat; 9 Bloquejat (JavaScript)), 362 sense consulta V148. No codis HTTP observats. 15 rutes Service Desk recuperades, 9 EUR-Lex bloquejades per JavaScript. Substituïdes dues rutes ACSA en t510/t511 per pàgines oficials amb text recuperat; 2 fitxes modificades, 765 intactes; 767 IDs i codis únics, JSON i sintaxi vàlids, 898 referències i 360 relacions recíproques. Cap canvi a la interfície. Els paquets INC-005/020/028/029/038 segueixen parcials; fonts prioritàries restants i àncores BOE passen a V150–151. Sense proves funcionals, de navegador ni revisió íntegra dels PDF. Lot V148 executat amb cobertura parcial del bloc d'enllaços; 1/15 lots. Següent V149: serveis i recursos educatius.

## V149 — Serveis i recursos educatius (10/12/2026)

Base: `a97a87abd44a9bd1918140cdfbc6e37fc8151e84`. [Inventari d’enllaços](INVENTARI_ENLLACOS_FASE5.md): 129 rutes de base consultades, 1 alta i 4 baixes. Inventari actiu: 414 rutes, 181 amb resultat acumulat, 233 pendents. Contrast HTTP, lector web i GitHub API per als fitxers fixats. Separats accés a les portades, documentació pública i descàrrega amb compte (Experience AI). Retirades les rutes històriques d’AI Duet (redirigeixen al portal general Google Labs) i l’avís redundant de Two Truths & AI. Actualitzat l’antic FAQ de Copilot a la destinació vigent i mantinguda la guia educativa com a font d’accés. 4 fitxes modificades (t260, t390, t416, t422), 763 intactes. Validats els 767 IDs i codis únics, les 898 referències a descriptors i les 360 relacions recíproques. Les condicions aplicables i els recorreguts funcionals continuen pendents. 2/15 lots executats. Següent V150: estudis, dades i fonts sectorials.

## V150 — Estudis, dades i fonts sectorials (10/12/2026)

Base: `55f42c0d99d3896dcf193080ef72651af4e498b8`. [Inventari d’enllaços](INVENTARI_ENLLACOS_FASE5.md): 101 destinacions de la base consultades, 4 altes i 7 baixes. 279/411 destinacions vigents amb resultat, 132 pendents. Substituïts dos resums d’arXiv pels PDF del mateix registre i dues rutes de DOI per les còpies editorials a PubMed Central. Unificada la ruta canònica d’IEA i la de l’EMBL-EBI. Confirmats el contingut de la correcció de Bastani i els percentatges relatius de la taula 1 de l’estudi. Confirmada la substitució de la taula 4 de Gerlich. Les pàgines IPCC del grup I han retornat HTTP 403 en aquest entorn i es conserven. Els registres judicials recuperats identifiquen els documents citats; les incidències jurídiques continuen parcials. 10 fitxes modificades (t213, t254, t376, t379, t415, t477, t533, t545, t546, t548), 757 intactes; 767 identificadors conservats i únics, amb 898 referències a descriptors i 360 relacions recíproques. 3/15 lots executats. Següent V151: adreces restants i drets documentals.

## V151 — Enllaços restants i drets documentals (10/12/2026)

Base: `ad74590e2d0c63029613553abc012aa78aafb0c1`. [Inventari d’enllaços](INVENTARI_ENLLACOS_FASE5.md): consultades les 132 adreces pendents i reconsultades cinc adreces de la base. Quatre altes i quatre baixes documentades. 411/411 destinacions vigents tenen resultat, inclosos els accessos limitats. Verificades set àncores en l’HTML oficial del BOE. El repositori del Departament confirma https://repositori.educacio.gencat.cat/handle/20.500.12694/8382 per a les orientacions generals (PDF de 70 p., setembre de 2026) i https://repositori.educacio.gencat.cat/handle/20.500.12694/8043 per al treball de recerca (octubre de 2026). Corregides 242 citacions de les orientacions generals en 207 fitxes, a la portada i a la documentació vigent. Afegit l’enllaç del treball de recerca a nou fitxes. Contrastat l’abast documental de les llicències de Day of AI, DAILy, AI Unplugged i Elements of AI. El fullet d’AI Unplugged confirma CC BY-NC 3.0 amb excepcions. L’avís de DAILy indica CC BY-NC sense número de versió. Elements of AI declara drets reservats. Drets de peces de tercers i condicions d’accés registrat encara pendents. t510 remet a la informació vigent de l’ACSA després d’observar HTTP 404 a l’índex antic, amb les mateixes limitacions per a l’ús de respostes generades. 209 fitxes modificades i 558 intactes. Validats 767 IDs únics, 898 referències a descriptors i 360 relacions recíproques. 4/15 lots executats. Següent V152: proves educatives de Generation AI i Google Teachable Machine.

## V152 — Proves educatives de Generation AI i Google Teachable Machine (10/12/2026)

Base: `1d24a9b90bac99c45eebb5ead8690baa9b5fa187`. [Registre de proves](PROVES_EINES_EDUCATIVES.md): Google Teachable Machine va obrir els editors d’imatge, àudio i postures sense compte. En imatge estàndard, entrenament complet amb 18 dibuixos sintètics en dues classes i descàrrega local del model TensorFlow.js verificada pel contingut i el CRC del ZIP. La càmera no ha rebut permís i es va poder seleccionar l’entrada de fitxer. La classificació de les mostres reservades queda pendent. Edició d’àudio: l’entrada local anuncia ZIP de mostres i no s’ha entrenat. Postures: selector de fitxers confirmat, entrenament pendent. Cinc aplicacions de Generation AI sense recorregut funcional per incidències de càrrega. Sense mostra de trànsit completa, proves de comptes, publicació o compartició. 11 fitxes modificades (t66, t67, t114, t124, t125, t156, t157, t218, t219, t267, t268), 756 intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 5/15 lots executats. Següent V153: jocs, programació i altres aplicacions.

## V153 — Jocs, programació i altres aplicacions (11/12/2026)

Base de publicació `25f4b30db21b67993e83d385bdebf82efbd3518d`. [Registre de proves](PROVES_EINES_EDUCATIVES.md): completada una ronda de Two Truths & AI sense compte ni cronòmetre. AI-to mostra un formulari de participant i nom d’usuari. Machine Learning for Kids permet obrir la llista temporal sense compte i ara enllaça a l’ajuda de privacitat. Documentats els límits d’accés de Scratch, CodeAI, CoCo i Blob Opera i el requisit de compte per descarregar Trusted Sources. En local, contrastades dues mostres C2PA, quatre càlculs WER i vuit casos de supervisió amb una regla didàctica. Les proves de drets, privacitat, rendiment i integració continuen parcials segons l’eina. 8 fitxes modificades, 759 intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 6/15 lots executats. Següent V154: modalitats institucionals i drets de recursos.

## V154 — Modalitats institucionals i drets de recursos (11/12/2026)

Base: `6807c7ceec5151878c9c9d8a484a7fe30c21e263` (lot 7 de 15 del pla de validació final). [Modalitats i drets](MODALITATS_I_DRETS_V154.md): verificada la cobertura d’edat, modalitat i alternativa en les 168 tasques d’ús condicionat del catàleg (87 d’ús directe per l’alumnat, 69 de demostració docent, 10 de simulador educatiu i 2 d’exercici digital), classificats els 12 grups complementaris de recursos `019-A`–`019-L` (incloses 171 entrades genèriques `019-H`), i delimitada la responsabilitat externa (centre, delegat de protecció de dades, titulars/proveïdors i professionals sectorials) per als 13 paquets d’incidències vinculats (`INC-001`–`006`, `INC-015`, `INC-016`, `INC-019`, `INC-022`, `INC-023`, `INC-028`, `INC-029`), que romanen en estat `Parcial` perquè la validació institucional o contractual correspon a cada centre. Revalidades per HTTP 13 fonts de condicions i drets (12 HTTP 200 i 1 bloqueig d’accés automatitzat HTTP 403 a Perplexity) i corregides tres referències documentals: identificador `8382` de les orientacions generals a `MATRIU_SERVEIS_IA.md` (en lloc de `8043`), ruta vigent `terms-of-use` de Day of AI a `DRETS_I_LLICENCIES.md` i enllaç vigent d’ACSA sobre aliments no envasats a `SEGURETAT_SECTORIAL.md`. 11 fitxes modificades (`t5`, `t25`, `t36`, `t59`, `t136`, `t170`, `t212`, `t254`, `t280`, `t281`, `t440`), 756 intactes; 410/410 destinacions actives amb resultat. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 7/15 lots executats. Següent V155: fidelitat de descriptors i correspondències.

## V155 — Fidelitat de descriptors i correspondències (11/12/2026)

Base: `d903d9c8ceafff4cddf33ca539410eedfd96948c` (preservant el complement V154 d’Aprenentatge guiat de Google Classroom) (lot 8 de 15 del pla de validació final). [Terminologia i descriptors](TERMINOLOGIA_I_DESCRIPTORS.md) · [Fidelitat i currículum](FIDELITAT_I_CURRICULUM.md): verificada la coincidència binària (`SHA-256`) del PDF oficial de descriptors (`assets/ai_literacy_competence_descriptions_3.0_en.pdf`, 696.787 bytes) amb la còpia pública de Faktabaari, i contrastats tots els 269 descriptors contra les 32 pàgines de taules amb 0 discrepàncies d’identificador, pàgina, etapa, pregunta, categoria, domini, codis del marc europeu i de l’OCDE `AILit` ni original anglès (118 amb contrast visual previ i 151 amb revisió textual i semàntica nova). Aplicades 4 correccions semàntiques en descriptors (`VA.1.4`, `VA.1.6`, `EO.3.2`, `79.1.12`) i 15 harmonitzacions de denominacions en `Competències transversals a Finlàndia` (`t12`, `t17`, `t33`, `t35`, `t37`, `t38`, `t42`, `t324`, `t325`, `t327`, `t330`, `t453`, `t477`, `t479`, `t504`). Confirmades 19/19 competències `AILit` a `app.js`, 0 encreuaments d’etapa a les 898 referències i 0 codis ambigus a `adaptacio.js`. `INC-033` i `INC-035` continuen en estat `Parcial` (dubtes en finlandès original i revisió exhaustiva de continguts pendents). 19 fitxes modificades, 748 intactes; 412/412 destinacions actives intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 8/15 lots executats (53 %). Següent V156: fidelitat del banc d’activitats i materials.

## V156 — Fidelitat II: banc d’activitats i materials (11/12/2026)

Base: `18aae19ab6210a0068b7c7ab2daa0f68972a3700` (lot 9 de 15 del pla de validació final). [Mapa de pàgines](MAPA_PAGINES.md) · [Fidelitat i currículum](FIDELITAT_I_CURRICULUM.md) · [Càlculs didàctics](CALCULS_DIDACTICS.md): verificat el `SHA-256` del PDF del banc (`assets/ai_literacy_task_bank_en_2026-12.pdf`, 4.133.848 bytes, idèntic a la còpia pública de Faktabaari), completant la identitat binària dels dos PDF oficials. Contrastades mitjançant capa de text les 557 pàgines (`498` fitxes amb `0` discrepàncies en codi `ref`, títol original anglès, llistes `codes` ni relacions `related`; `59` pàgines estructurals classificades en `3` introductòries, `7` separadors d’etapa, `48` separadors de matèria i `1` pàgina de tancament, amb `0` activitats o materials omesos i separant clarament l’extracció textual de les captures visuals de V142). Contrastats els 53 materials amb taules, xifres o gràfics i corregit l’error de transcripció de la fila 12 a `t366` (`12: 75 % I` → `12: 75 % C`), actualitzant `t364`, `t365` i `t366` (`9/14` encerts, `26/40 = 65 %`, `ECE = 18,75` punts percentuals). `INC-027`, `INC-034` i `INC-035` continuen en estat `Parcial`. 3 fitxes modificades, 764 intactes; 412/412 destinacions actives intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 9/15 lots executats (60 %). Següent V157: fidelitat d’afirmacions, càlculs i context.

## V157 — Fidelitat III: afirmacions, càlculs i context (11/12/2026)

Base: `4e0b55423be34c5a25ea2ee264cd85c58abbd0ec` (lot 10 de 15 del pla de validació final). [Fidelitat d’afirmacions V157](FIDELITAT_AFIRMACIONS_V157.md) · [Evidències ambientals](EVIDENCIES_AMBIENTALS.md) · [Estudis científics](ESTUDIS_CIENTIFICS.md) · [Cultura i integritat](CULTURA_I_INTEGRITAT.md): reproduïts programàticament els càlculs prioritaris (`INC-025`–`INC-031`), contrastada en origen la dada d’OpenAI (`0,34 Wh`, ≈ `0,3218 mL`, actualitzada `t213`), incorporats quatre estudis pendents (`Hilke et al., 2025` a `t342`; `NewsGuard` + *Harvard Kennedy School*, `Wen et al., 2022` i `Jones i Bergen, 2026`), resolta la quarta versió de les orientacions ERA (`420.225 bytes`, `24` pàgines, octubre 2026, p. impresa `8`, actualitzada `t528`), revalidades `ALLEA 2023` i `TENK 2023`, corregit `MAIG 1` → `MAY1` a `t361` i depurades `t320` i `t343`. Totes `12` incidències vinculades (`INC-020`, `INC-021`, `INC-025`–`INC-031`, `INC-034`, `INC-036`, `INC-037`) romanen `Parcial` amb delimitació explícita del que exigeix especialistes o resta fora d’abast. 6 fitxes modificades, 761 intactes; 412/412 destinacions actives intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 10/15 lots executats (67 %). Següent V158: coherència lingüística i editorial.

## V158 — Coherència lingüística i editorial (11/12/2026)

Base: `7cd4b83b5674fcf539c75c139a3e081064c9e0b3` (lot 11 de 15 del pla de validació final). [Coherència lingüística V158](COHERENCIA_LINGUISTICA_V158.md) · [Terminologia i descriptors](TERMINOLOGIA_I_DESCRIPTORS.md): cerca de variants sobre `767` entrades i `5` fitxers d’interfície (`0` variants no estàndard), coherència d’edat, modalitat i alternativa en `168/168` tasques condicionades (inclosa `t349`) i mostreig estratificat de `14` entrades no modificades en Fase 5 (`390` modificades / `377` intactes). Aplicades `26` correccions (`LU.3.3` *biaixos algorísmics*, `t475`/`t555`/`t556` *calibratge*, `t365`/`t366` *arrodonits*/*arrodoneix*, `t92`/`t224`/`t228`/`t233` eliminació de repetició, `t21`/`t23`/`t45` *Fitxa relacionada:* i `13` fitxes amb apòstrof tipogràfic `’`). El mostreig no equival a lectura íntegra frase per frase; `INC-001`, `INC-032`, `INC-033` i `INC-035` continuen `Parcial`. 26 fitxes modificades, 741 intactes; 412/412 destinacions actives intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 11/15 lots executats (73 %). Següent V159: interfície I (navegació i funcionalitat).

## V159 — Interfície I: navegació i funcionalitat (11/12/2026)

Base: `0ab1b327a05e03bf302116733960265175598c1d` (lot 12 de 15 del pla de validació final). [Proves d’interfície V159](PROVES_INTERFICIE_V159.md) · [Seguretat i interfície](SEGURETAT_I_INTERFICIE.md): executats `15` casos funcionals (`UI-01`–`UI-15`) en navegador real sobre servidor HTTP local (`127.0.0.1:8765`) i GitHub Pages (`https://miquelangelfuentes.github.io/cataleg-alfabetitzacio-ia/`), separant DOM simulat (V144), navegador local i desplegament en línia, amb `0` errors de consola i `0` fallades de xarxa. Confirmats recomptes (`351`/`269`/`147`), paginació, cerca, filtres combinats, estat buit, vistes, desplegament d’entrades, `#fitxa=t366`, `#fitxa=LU.3.3`, `#etapa-4` → `correspondencies.html#etapa-4`, cercador de correspondències, els dos PDF oficials i la publicació vigent de V158 a GitHub Pages. Verificats `12/12` actius locals i `23/23` URL HTTP(S) de la interfície dins `INVENTARI_ENLLACOS_FASE5.md`. `INC-038` i `INC-040` continuen `Parcial` (accessibilitat i dispositius passen a V160). 0 fitxes modificades, 767 intactes; 412/412 destinacions actives intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 12/15 lots executats (80 %). Següent V160: interfície II (accessibilitat i dispositius).

## V160 — Interfície II: accessibilitat i dispositius (11/12/2026)

Base: `be51921bd754efbbeaa5b85ed74ca7d86aebd5b0` (lot 13 de 15 del pla de validació final). [Accessibilitat i dispositius V160](ACCESSIBILITAT_I_DISPOSITIUS_V160.md) · [Seguretat i interfície](SEGURETAT_I_INTERFICIE.md): corregit `<nav class="paging" aria-label="Paginació">` a `index.html`, verificats en Chromium (`127.0.0.1:8766`) navegació exclusiva amb teclat sense trampes (`.skip`, fletxes de vista, `6` filtres, `#entry-t5` i retorn de focus a `#next`), jerarquia de regions i encapçalaments, etiquetes en `12/12` i `1/1` controls, mides de clic AA (`>= 24×24 px`) i `0` desbordament horitzontal en `320×568`, `375×812`, `768×1024` i `1280×800`, així com `37/37` parelles cromàtiques WCAG 2.1 AA. Sense proves amb lectors de pantalla ni dispositius físics; `INC-040` continua `Parcial`. 0 fitxes modificades, 767 intactes; 412/412 destinacions actives intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 13/15 lots executats (87 %). Següent V161: regressions i porta de publicació.

## V161 — Regressions i porta de publicació (11/12/2026)

Base: `22196052760f7db401167fca20d8139199c04403` (lot 14 de 15 del pla de validació final). [Porta de publicació V161](PORTA_PUBLICACIO_V161.md) · [Inventari d’enllaços de fase 5](INVENTARI_ENLLACOS_FASE5.md): comprovació integral de regressions (`INC-001`–`INC-040`) sense canvis al catàleg ni a la interfície (`767` IDs únics, `100 %` preservació estructural respecte de `1e5d7cc`, `399` entrades millorades en fase 5 / `368` intactes, `898` referències i `360` relacions recíproques, `0` referències `tN` trencades, `0` marques d’auditoria a `catalog.js`, `168/168` tasques condicionades amb edat i alternativa sense IA, `SHA-256` verificat dels dos PDF, `12/12` actius locals i `0` enllaços interns trencats en `34` fitxers `*.md`). Reconciliades les `411/411` destinacions actives + `1` vigent només a `README.md` (`412` amb resultat; `0` mancances) i verificat a GitHub Pages el desplegament de `V160` (`nav.paging[aria-label="Paginació"]`, `#fitxa=t366`, `#fitxa=LU.3.3` i `correspondencies.html#etapa-4` amb `0` errors). Els `40/40` paquets resten `Parcial` (`27` P1 mitigats editorialment, `13` P2 documentats): **apta per a publicació condicionada amb restriccions i dependències externes documentades**, no declarada «apta sense restriccions». 0 fitxes modificades, 767 intactes; 412/412 destinacions inventariades intactes. 14/15 lots executats (93 %). Següent V162: informe final, versió estable i manteniment.

## V162 — Informe final, versió estable condicionada i manteniment (11/12/2026)

Base: `61cc3bd6f78b56cb14831d8ad8ef92f152904c52` (lot 15 de 15, tancament de la fase 5). [Informe final de fase 5 (V162)](INFORME_FINAL_FASE5_V162.md) · [Manteniment](MANTENIMENT.md): formalitzada l’acta de tancament de la fase 5 amb la cobertura consolidada dels `15/15` lots (`V148`–`V162`), publicat el calendari de manteniment (`2026`–`2028`), responsabilitats per rol i protocol de regressió a `MANTENIMENT.md`, i enllaçats els documents finals a `README.md` sense afegir URL externes noves. Es declara **versió estable condicionada (`V162`)** per a consulta docent amb restriccions i dependències externes documentades (no declarada validada sense restriccions), mantenint tots `40/40` paquets en estat `Parcial`. 0 fitxes modificades, 767 intactes (`898` referències, `360` relacions recíproques); 412/412 destinacions inventariades intactes (`411` actives + `1` a `README.md`). 15/15 lots executats (100 %). Fase 5 tancada.

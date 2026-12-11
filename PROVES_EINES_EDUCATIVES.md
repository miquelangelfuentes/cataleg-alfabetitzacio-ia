# Proves de les eines educatives

## V132 — Contrast documental inicial

Base: `62c22589630ca88e495413e98902eef6948adc98`. Data 10/12/2026. Abast: 49 fitxes amb mencions literals o URLs; els recomptes per eina se solapen. Consulta de les pàgines oficials, no execució de JavaScript. Les sis aplicacions web GenAI TM, Google TM, Somekone, Profiling Game, Little Language Machine i Breakable Machine han retornat HTML sense text operatiu o avís de JavaScript; la pàgina informativa de Lens és llegible. Això acredita recuperació de pàgina, no disponibilitat funcional ni resultat HTTP mesurat. No s’han creat sessions, comptes ni recollit dades.

## Matriu de verificació i proves pendents

| Eina | Evidència documental reconsultada | Prova condicionada abans d’ús real | Alternativa |
| --- | --- | --- | --- |
| GenAI TM | https://www.gen-ai.fi/en/tools/tm ; https://new.gen-ai.fi/en/materials/classifier-lesson-1-2 ; ZIP de projecte complet, compartició entre dispositius | Dos conjunts d’objectes i proves reservades; inspeccionar ZIP i permisos, comprovar imatge/gestos/postures i Speech per separat; fluxos de compartició | Targetes i taula fictícia |
| Google TM | https://blog.google/innovation-and-ai/products/teachable-machine/ ; https://teachablemachine.withgoogle.com/ ; entrenament local i exportació diferenciada | Provar imatge/àudio/postures, descàrrega local sense compte; registrar destins de xarxa, no publicar ni desar a Drive si no autoritzat | Taula fictícia de classificació |
| Somekone | https://gen-ai.fi/en/materials/somekone-unit ; https://gen-ai.fi/en/materials/somekone-lesson-3-4 ; codi/QR i àlies | Sessió amb dos clients de prova ficticis, verificar registres, preferències, tancament i absència de registre de recerca activat | Targetes de perfils i recomanacions |
| Profiling Game | https://new.gen-ai.fi/en/tools/profiling-game ; https://gen-ai.fi/en/materials/somekone-lesson-1-2 ; noms de grup/jugador, beta estimada | Sessió amb grup i jugadors ficticis; verificar cicle de vida dels registres i drets sobre les pistes | Dossier de pistes fictícies |
| Little Language Machine | https://new.gen-ai.fi/en/tools/lm ; model petit, beta estimada | Dos corpus ficticis, entrenar i comparar continuacions; inspeccionar trànsit i registres, no activar compartició | Paperetes ponderades i textos preparats |
| Breakable Machine | https://www.gen-ai.fi/en/tools/bm ; publicació març 2026 | Objectes i fons, errors, confiança, mapa de calor; verificar permisos i flux de captures | Captures o taules preparades |
| Lens | https://support.google.com/websearch/answer/17028154?hl=en ; https://support.google.com/websearch/answer/17024959?hl=en ; desplegament gradual de controls | Compte docent autoritzat, controls d’historial, cerca amb imatge no identificable i drets; no usar generació; verificar retenció | Dossier de cerca inversa |

## Condicions comuns

Avís del portal https://new.gen-ai.fi/en/privacy: registre d’IP, interès legítim declarat, conservació habitual fins a set dies, possible transferència a Microsoft. Les declaracions de processament local no demostren absència de senyalització, TURN, registres ni trànsit. Es mantenen els enllaços a avisos individuals i protocols del codi font que es van recuperar a V116–V117; no se n’ha establert equivalència amb el desplegament. Les llicències de codi no cobreixen automàticament mostres, models, pesos, corpus o materials. Cal examinar drets per component. L’edat contractual no acreditada no és absència de límit.

Protocol d’acceptació: responsable TIC/docent comprova la funció en dispositius autoritzats i registra versió, data, modalitat, permisos i xarxa amb mostres no identificables; responsable del tractament i DPD quan pertoqui validen garanties; titular de drets o proveïdor resol permisos o documentació no pública. No s’ha fet prova real. Si no es compleixen els requisits, utilitzeu l’alternativa. L’OIA-23 i annex 5 exigeixen condicions específiques per a eines educatives: https://repositori.educacio.gencat.cat/handle/20.500.12694/8382. INC-003/006/007–010/019 es mantenen parcials; contrast documental de les fonts indicades completat, no validació funcional.

Fitxes modificades: t25, t28, t29, t40, t56, t59, t66, t67, t78, t79, t114, t115, t124, t125, t136, t137, t156, t157, t180, t185, t186, t187, t198, t199, t205, t211, t214, t215, t218, t219, t237, t242, t267, t268, t289, t290, t292, t325, t337, t342, t343, t345, t354, t362, t371, t405, t406, t413, t454. Recomptes solapats: GenAI TM: 22; Little Language Machine: 13; Google TM: 12; Somekone: 8; Breakable Machine: 5; Lens: 2; Profiling Game: 5.

## V152 — Generation AI i Google Teachable Machine (10/12/2026)

Base: `1d24a9b90bac99c45eebb5ead8690baa9b5fa187`. Entorn principal: Chrome al navegador de Work. Google Teachable Machine mostra `release-2-4-19 - 2.4.19#e1ad96`. S’han utilitzat dibuixos sintètics generats per a la prova. No s’han creat comptes, concedit accés a càmera o micròfon, ni allotjat models o vinculat dispositius.

| Eina i recorregut | Resultat observat | Límit o alternativa |
| --- | --- | --- |
| Google Teachable Machine, imatge estàndard | Sense compte: importació de 12 PNG de cercles i 6 PNG de quadrats en dues classes. L’editor ha mostrat «Model Trained». A «Export Model» s’ha seleccionat «Download», ja que l’opció inicial era «Upload (shareable link)». Descàrrega TensorFlow.js completada. ZIP amb CRC vàlid, `model.json`, `metadata.json` i `weights.bin`. Metadades: dues etiquetes de classe i mida d’imatge de 224 píxels | La previsualització seleccionava la càmera per defecte i ha mostrat un error d’obertura amb el permís denegat. S’ha pogut triar «file», però el selector no s’ha obert en el recorregut provat. Classificació de mostres reservades pendent |
| Google Teachable Machine, fitxer de projecte | En un projecte d’imatge buit, «Download project as file» ha iniciat una descàrrega sense compte. L’opció de Drive està separada al menú | Reobertura del projecte i descàrrega amb dades de pràctica pendents. S’ha descarregat el model entrenat mitjançant una altra opció |
| Google Teachable Machine, àudio | L’editor ha obert sense compte. La classe «Background Noise» demana 20 mostres i la segona en demana 8. El selector anuncia ZIP generat amb «download samples» | No s’ha executat l’entrenament amb àudio. Els WAV sintètics preparats no corresponien al format d’importació anunciat i el micròfon s’ha mantingut sense permís |
| Google Teachable Machine, postures | L’editor ha obert sense compte i mostra selecció d’imatges de fitxers separada de càmera i Drive | Entrenament, predicció i exportació d’aquesta modalitat pendents |
| GenAI Teachable Machine | Error de navegació `ERR_HTTP2_PROTOCOL_ERROR` a l’aplicació | Imatge, gestos, postures, Speech, ZIP i compartició pendents. Alternativa: targetes i resultats preparats |
| Somekone i Profiling Game | Error de navegació `ERR_HTTP2_PROTOCOL_ERROR` a les dues aplicacions | Sessió, vinculació i registres pendents. Alternatives: perfils i pistes ficticis en paper |
| Little Language Machine | Temps d’espera esgotat, sense controls disponibles | Entrenament amb corpus fictici i comparació de continuacions pendents. Alternativa: paperetes ponderades |
| Breakable Machine | Error de navegació `ERR_HTTP2_PROTOCOL_ERROR` a l’aplicació | Prova amb objectes, controls i resultats pendent. Alternativa: captures o taula preparada |

L’error de càrrega de Generation AI correspon a l’entorn de prova. Les fitxes informatives oficials del projecte s’han pogut consultar separadament. La prova d’imatge acredita l’entrenament i l’exportació observats en aquest recorregut. No hi ha una captura completa del trànsit ni una comprovació dels drets dels models, les condicions d’edat o les configuracions institucionals. La recuperació del ZIP s’ha verificat en local. SHA-256 `33b776651afcbf98c85bcd8e97b89f888a19499e6393d0f223abf3dc205f3a9f`.

S’han actualitzat els blocs sobre Google Teachable Machine de les fitxes t66, t67, t114, t124, t125, t156, t157, t218, t219, t267, t268. Queden obertes les incidències i les proves que requereixen dispositius o entorns autoritzats. Les proves de codi i agents continuen previstes a V153.

## V153 — Jocs, programació i altres aplicacions (11/12/2026)

Base de publicació `25f4b30db21b67993e83d385bdebf82efbd3518d`. Recorreguts al navegador de Work i comprovacions locals amb exemples ficticis. S’han mantingut els permisos de càmera i micròfon sense concedir. No s’han creat comptes permanents, desat projectes al núvol ni enviat puntuacions a cap classificació pública.

| Recurs o prova | Resultat observat | Què queda pendent |
| --- | --- | --- |
| Two Truths & AI | Ronda completa de deu preguntes, nivell fàcil, selector de cursos 7–12 dels EUA i repte cronometrat desactivat. Sense compte. Apareix la pantalla «Game Complete!» amb 5/10 encerts en aquest recorregut de comprovació. | La franja del selector discrepa de la del catàleg de cartells (8–12). Drets de reutilització, edat contractual i fluxos de dades pendents. La puntuació descriu la ronda de prova. |
| AI-to | «Start» i «Play» obren un formulari amb categoria de participant i nom d’usuari. «Start Game» queda desactivat amb el formulari buit. S’ha aturat la prova abans de completar-lo. | Ús del nom, destinació de la puntuació, drets de les imatges i partida completa pendents. Alternativa amb imatges documentades. |
| Machine Learning for Kids | «Try it now» obre la llista temporal de projectes sense registrar compte. L’antiga ruta de privacitat mostra «Page not found» a l’aplicació. L’ajuda publica un apartat de privacitat i retenció. | L’ajuda diu que la sessió temporal s’esborra després de quatre hores i l’entrada diu que els projectes es conserven almenys quatre hores. Amb compte l’ajuda indica que no hi ha eliminació automàtica. No s’ha creat cap projecte ni comprovat l’esborrament. |
| Scratch | L’editor web mostra «Your Browser Does Not Support WebGL». | Execució de blocs, aplicació descarregable i Face Sensing pendents. Alternativa amb blocs en paper o l’editor local validat. |
| CodeAI, AI for Oceans | Hi ha documentació pública. S’ha esgotat el temps d’espera del navegador durant l’accés i en el reintent. | Entrenar, classificar i avançar per la unitat continuen pendents. Alternativa en paper amb exemples reservats. |
| CoCo | La fitxa del projecte és consultable. La plataforma ha donat `ERR_HTTP2_PROTOCOL_ERROR` en la navegació del navegador de prova. | Funcions, edat contractual i tractament de dades pendents. Es manté la simulació de probabilitats en paper. |
| Experience AI, Trusted Sources | La lliçó es pot consultar. La secció de descàrrega exigeix compte Raspberry Pi Foundation per al pla, les diapositives i les activitats. | Fitxers exactes i llicències pròpies pendents. |
| Blob Opera | La fitxa informativa i el vídeo són visibles. L’experiment incrustat mostra que el navegador no admet les funcions necessàries. | Interacció i drets sobre les sortides pendents. Es pot fer el joc d’eco previst a t121–t122. |
| AI Duet | Mantinguda l’evidència V149: les rutes històriques redirigeixen al portal general Google Labs i el repositori és arxivat. | Cap prova nova del piano allotjat. La fitxa remet a una mostra documentada o una simulació. |
| Procedència C2PA | Lector CAI `c2pa-python 0.39.1`, amb recuperació remota de manifests i comprovació OCSP desactivades. El JPEG de prova `CA.jpg` del repositori `contentauth/c2pa-rs` (`30bef2011db0ffb313bb725d123d5ae2fd35c6dd`) té manifest incrustat. El lector retorna `Valid` i el registre indica `signingCredential.untrusted`. Un PNG sintètic de control retorna `ManifestNotFound`. | Cal distingir el resultat del lector de la confiança en el signant i de la veracitat del contingut. La prova cobreix només els dos fitxers. |
| Reconeixement de veu, càlcul WER | Distància mínima d’edició en quatre parells ficticis. Resultats: 0/3, 1/3 per substitució, 1/3 per omissió i 2/1 per insercions. | S’ha comprovat el càlcul. El rendiment de reconeixedors i el tractament de veus continuen pendents. |
| Codi i supervisió humana | Vuit casos sobre un model determinista de la simulació didàctica de t294, t295 i t543. Una lectura fictícia i una aprovació exacta avancen en la simulació. Una aprovació absent, modificada o assignada a una altra acció deixa el procés en espera. Pressupost excedit, permís insuficient o incertesa l’aturen. | Cap connexió a serveis ni execució d’un agent. Proves de comportament de sistemes connectats pendents. |

Referència de privacitat de Machine Learning for Kids: https://machinelearningforkids.co.uk/#!/help. La correcció es reflecteix al catàleg i a l’inventari. S’han modificat 8 fitxes (t121, t185, t186, t260, t311, t312, t386, t411).

# Inventari operatiu d’enllaços — fase 5, V149

Base V149: `a97a87abd44a9bd1918140cdfbc6e37fc8151e84`. Data de consulta: 10/12/2026. Lot de serveis d’IA, eines i materials educatius. Per cada ruta del lot s’ha fet un GET amb redireccions (màxim de 13 segons i 5 MB per petició) i una consulta web. Quan el lector web no recuperava un fitxer fixat a un commit de GitHub, s’ha provat l’API del repositori. L’HTTP indicat és l’observat des d’aquest entorn. Una limitació HTTP, un temps d’espera o un error de l’eina no acrediten que un recurs hagi desaparegut. «Portada o HTML» indica que s’ha identificat la pàgina o l’aplicació, amb el recorregut interactiu o l’avís carregat amb JavaScript encara per comprovar. Els fragments URL es resolen al navegador. No s’han provat recorreguts interactius, comptes, contractes o fluxos de dades. Els resultats V148 es conserven: provenen de consulta web i no inclouen codis HTTP.

Base: `df8269136587f40e3c4478f3aa2f810f01040e6b`. Data de consulta: 10/12/2026. Extracció regenerada sobre el HEAD vigent amb el patró de la interfície i URL literals d'index.html, correspondencies.html, app.js, adaptacio.js, correspondencies.js i style.css. S'han conservat els canvis intercalats sobre AILit i enllaços en pestanya nova. Resultats de l'eina de consulta web, no una captura de trànsit HTTP: no s'infereix cap codi de resposta, redirecció de servidor ni disponibilitat en navegador. «Text recuperat» significa que s'ha recuperat una pàgina de títol concordant, no lectura íntegra, validació jurídica, prova funcional ni garantia de disponibilitat actual. Els fragments del BOE no s'han comprovat al navegador. «Indexat» significa que hi ha resultat de cerca de la ruta concreta, però no accés directe. «Bloquejat» no equival a trencat.

## Recompte

- Base vigent: 418 destinacions candidates. 56 consultades en aquest lot: 2 Indexat; obertura bloquejada; 2 Bloquejat; 43 Text recuperat; 9 Bloquejat (JavaScript).
- Dues consultes alternatives fora de la base; una incorporada, l'altra descartada. Altes 1; baixes 2 (substitucions editorials documentades, no diagnòstic de 404).
- Inventari actiu després de correccions: 417; 55 amb resultat V148; 362 sense consulta V148. 1 Indexat; obertura bloquejada; 44 Text recuperat; 1 Bloquejat; 9 Bloquejat (JavaScript). No es declara cobertura HTTP exhaustiva.

- V149: 129 destinacions de la base consultades i 1 destinació final incorporada. 4 baixes: dues rutes històriques d’AI Duet, una redirecció de privacitat redundant i l’antic FAQ de Microsoft.
- Inventari actiu V149: 414 destinacions. 181 amb resultat acumulat (43,7 %), 233 pendents. Resultats vigents de V149: text web recuperat en 92 rutes, portada o HTML en 16, PDF recuperat en 3 i fitxer confirmat per API en 15.
- GET de les 129 rutes de base: 51 respostes finals 200 (dues transferències incompletes), 2 redireccions 302 amb temps d’espera a la destinació, 6 respostes 403, 4 respostes 429, 7 respostes 503 i 59 intents sense resposta HTTP del recurs. En diversos casos el lector web o GitHub han permès recuperar text o confirmar el fitxer.

## Inventari actiu

| URL | Fitxes | Fitxers | Estat de consulta | Evidència / decisió |
| --- | --- | --- | --- | --- |
| https://Code.org | t289, t499 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Free K–12 Curriculum for Digital Fluency &#124; CodeAI. Destinació final: https://code.org/en-US (consulta web) |
| https://aclanthology.org/2023.emnlp-main.330/ | t555 |  | No executada V148 | Assignar als lots V149–151 |
| https://acsa.gencat.cat/ca/Publicacions/guies-i-documents-de-bones-practiques/guies-practiques-correctes-higiene/gestio-dels-allergens-i-el-gluten/ | t510 |  | Indexat; obertura bloquejada | Índex oficial de dues guies, indústria i restauració; obertura directa no accessible. Conservar amb la ruta d'informació alimentària operativa; no s'ha llegit el PDF |
| https://acsa.gencat.cat/ca/detall/article/Que-es-la-contaminacio-encreuada-i-com-evitar-la | t324 |  | Text recuperat | Què és la contaminació creuada i com evitar-la?; còpia indexada antiga. Conservar; també hi ha ruta actual |
| https://acsa.gencat.cat/ca/seguretat-alimentaria/consells/generals/contaminacio-encreuada | t324, t511 |  | Text recuperat | Què és la contaminació creuada i com evitar-la?; text actual, inclou microorganismes i al·lèrgens. Conservar |
| https://acsa.gencat.cat/ca/seguretat-alimentaria/consells/generals/quatre-normes | t324 |  | Text recuperat | Quatre normes per garantir la seguretat dels aliments que preparem. Conservar |
| https://acsa.gencat.cat/ca/seguretat-alimentaria/temes/etiquetatge/aliments-no-envasats | t510, t511 |  | Text recuperat | ACSA: informació obligatòria en aliments no envasats o envasats al lloc de venda; text recuperat. Nova destinació substitutiva a t510 i t511 |
| https://aesia.digital.gob.es/es/actualidad/recursos/ria-sistemas-de-alto-riesgo | t236, t240, t241, t471, t551 |  | Text recuperat | AESIA, sistemes d'alt risc Conservar |
| https://afersreligiosos.gencat.cat/ca/diversitat-religiosa/calendari-i-festes/calendari-de-festes-religioses/ | t298, t299 |  | No executada V148 | Assignar als lots V149–151 |
| https://afersreligiosos.gencat.cat/ca/diversitat-religiosa/calendari-i-festes/calendari-de-festes-religioses/Nadal | t299 |  | No executada V148 | Assignar als lots V149–151 |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3 | t240, t241, t330, t353, t368, t373, t549, t550, t552 |  | Text recuperat | Annex III; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111 | t202, t240, t241, t352, t353, t368, t381, t384, t402, t499, t512, t513, t532 |  | Text recuperat | Article 111: sistemes i models ja comercialitzats; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113 | t240, t241, t353, t368, t512, t513, t549 |  | Text recuperat | Article 113: aplicació; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113?full=1 | t368, t550 |  | Text recuperat | Article 113: aplicació; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14 | t508, t509, t551, t552 |  | Text recuperat | Article 14: supervisió humana; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26 | t471, t508, t509, t513, t551, t552 |  | Text recuperat | Article 26: responsables del desplegament; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-27 | t373, t549, t550 |  | Text recuperat | Article 27: avaluació de drets fonamentals; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4 | t512, t513 |  | Text recuperat | Article 4: alfabetització; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5 | t156, t241, t353, t386, t481, t513 |  | Text recuperat | Article 5: pràctiques prohibides; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 | t191, t241, t256, t261, t276, t352, t368, t386, t401, t402, t403, t479, t480, t481, t501, t512, t513, t516, t549, t550 |  | Text recuperat | Article 50: transparència; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50?full=1 | t352, t353, t384, t402 |  | Text recuperat | Article 50: transparència; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-53 | t202, t381, t499, t532, t549 |  | Text recuperat | Article 53: models de propòsit general; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-6 | t240, t241, t353, t368, t373, t549, t550, t551 |  | Text recuperat | Article 6: classificació d'alt risc; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-85 | t236, t240, t241, t471, t551 |  | Text recuperat | Article 85: reclamacions; AI Act Service Desk. Conservar |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-86 | t236, t240, t241, t471, t551 |  | Text recuperat | Article 86: explicació; AI Act Service Desk. Conservar |
| https://ailiteracyframework.org/frameworks/ |  | index.html, correspondencies.html, app.js | No executada V148 | Assignar als lots V149–151 |
| https://allea.org/wp-content/uploads/2023/06/European-Code-of-Conduct-Revised-Edition-2023.pdf | t520, t528, t544, t546, t547, t548 |  | No executada V148 | Assignar als lots V149–151 |
| https://artsandculture.google.com/experiment/blob-opera/AAHWrq360NcGbw | t121, t122 |  | Text web recuperat (V149) | GET: 200. Consulta web: Blob Opera — Google Arts & Culture |
| https://arxiv.org/abs/2203.02155 | t415 |  | No executada V148 | Assignar als lots V149–151 |
| https://arxiv.org/abs/2304.03271 | t213, t376, t533 |  | No executada V148 | Assignar als lots V149–151 |
| https://arxiv.org/abs/2311.16863 | t213, t376, t533 |  | No executada V148 | Assignar als lots V149–151 |
| https://arxiv.org/abs/2508.15734 | t301 |  | No executada V148 | Assignar als lots V149–151 |
| https://arxiv.org/html/2508.15734 | t212, t301 |  | No executada V148 | Assignar als lots V149–151 |
| https://blog.google/company-news/outreach-and-initiatives/arts-culture/create-festive-song-blob-opera/ | t121, t122 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Create a festive song with Blob Opera |
| https://blog.google/innovation-and-ai/products/teachable-machine/ | t66, t67, t114, t124, t125, t156, t157, t218, t219, t267, t268, t406 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Teachable Machine 2.0 makes AI easier for everyone |
| https://c2pa.org/faqs/ | t386 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: C2PA FAQ |
| https://canalsalut.gencat.cat/ca/salut-a-z/s/son/consells-recomanacions/ | t439 |  | Text recuperat | Consells per gaudir d'un son saludable; Canal Salut. Conservar |
| https://canalsalut.gencat.cat/ca/salut-a-z/s/son/index.html | t439 |  | Text recuperat | Son; Canal Salut. Conservar |
| https://canalsalut.gencat.cat/ca/vida-saludable/activitat-fisica/com-ser-actiu/ | t319 |  | Text recuperat | Com moure's més segons edat i situació; Canal Salut. Conservar |
| https://canalsalut.gencat.cat/ca/vida-saludable/activitat-fisica/quanta-per-gaudir/index.html | t320 |  | Text recuperat | Quanta activitat física he de fer; Canal Salut. Conservar |
| https://canalsalut.gencat.cat/ca/vida-saludable/etapes-de-la-vida/infants-adolescencia/ | t439 |  | Text recuperat | Infància i adolescència; Canal Salut. Conservar |
| https://canalsalut.gencat.cat/ca/vida-saludable/salut-mental/quan-com-demanar-ajuda | t314, t315, t419 |  | Text recuperat | Quan i com demanar ajuda; Canal Salut. Conservar |
| https://canalsalut.gencat.cat/ca/vida-saludable/salut-mental/quan-com-demanar-ajuda/ | t419, t488 |  | Text recuperat | Quan i com demanar ajuda; Canal Salut. Conservar |
| https://caselaw.nationalarchives.gov.uk/ewca/civ/2026/1599 | t202, t385 |  | No executada V148 | Assignar als lots V149–151 |
| https://catnet-ip.icgc.cat/cadi/coordenades.html | t322 |  | No executada V148 | Assignar als lots V149–151 |
| https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html | t456 |  | No executada V148 | Assignar als lots V149–151 |
| https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html | t417 |  | No executada V148 | Assignar als lots V149–151 |
| https://classroom.gen-ai.fi/ | t199, t237, t292, t325, t371 | index.html, app.js | Portada o HTML (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). GenAI Research. Fitxa del projecte: https://www.gen-ai.fi/en/tools/profiling-game |
| https://clientebancario.bde.es/pcb/es/blog/te-pueden-enganar-con-una-voz-conocida-asi-funcionan-las-estafas-con-clonacion-de-voz.html | t348 |  | No executada V148 | Assignar als lots V149–151 |
| https://climate.copernicus.eu/ | t444 |  | No executada V148 | Assignar als lots V149–151 |
| https://climate.copernicus.eu/global-climate-highlights-2024 | t444 |  | No executada V148 | Assignar als lots V149–151 |
| https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference?hl=en | t212 |  | No executada V148 | Assignar als lots V149–151 |
| https://coco.build/ | t362 |  | No executada V148 | Assignar als lots V149–151 |
| https://coco.build/llm | t362 |  | No executada V148 | Assignar als lots V149–151 |
| https://coco.build/privacy-terms | t362 |  | No executada V148 | Assignar als lots V149–151 |
| https://coco.build/terms-of-use | t362 |  | No executada V148 | Assignar als lots V149–151 |
| https://code.org/en-US/artificial-intelligence | t289, t499 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Teach and Learn AI with CodeAI &#124; Explore AI Education &#124; CodeAI |
| https://code.org/en-US/privacy | t289, t499 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Privacy Policy &#124; CodeAI |
| https://code.org/en-US/terms-of-service | t289, t499 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Terms of Service &#124; CodeAI |
| https://collaborate.princeton.edu/en/publications/a-survey-on-uncertainty-quantification-of-large-language-models-t/ | t555 |  | No executada V148 | Assignar als lots V149–151 |
| https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/application-gdpr_en | t523, t524, t525, t526, t529, t535, t537, t538, t542, t545, t553, t555 |  | No executada V148 | Assignar als lots V149–151 |
| https://computingeducation.de/aiunplugged-en.pdf | t59, t136 |  | PDF recuperat (V149) | GET: 200 (límit de descàrrega). 24 pàg. accessibles al lector web (dossier en anglès d’AI Unplugged). Sense contrast íntegre |
| https://computingeducation.de/proj-ai-unplugged/ | t59, t136 |  | Text web recuperat (V149) | GET: 200. Consulta web: AI Unplugged |
| https://creativecommons.org/2026/09/03/guidance-on-using-cc-licenses-in-an-ai-ecosystem/ | t405, t406, t407 |  | No executada V148 | Assignar als lots V149–151 |
| https://creativecommons.org/cc-license-guidance/ | t405, t406, t407 |  | No executada V148 | Assignar als lots V149–151 |
| https://creativecommons.org/faq/ | t405, t406, t407, t409, t532, t535, t542 |  | No executada V148 | Assignar als lots V149–151 |
| https://creativecommons.org/licenses/by/4.0/ | t318, t365, t366 |  | No executada V148 | Assignar als lots V149–151 |
| https://creativecommons.org/licenses/by/4.0/deed.ca |  | index.html | No executada V148 | Assignar als lots V149–151 |
| https://creativecommons.org/share-your-work/cclicenses/ | t405 |  | No executada V148 | Assignar als lots V149–151 |
| https://creativecommons.org/using-cc-licensed-works-for-ai-training-2/ | t405, t406, t407, t532 |  | No executada V148 | Assignar als lots V149–151 |
| https://dayofai.org/about-us/about-us-2 | t409 |  | No executada V148 | Assignar als lots V149–151 |
| https://dayofai.org/about-us/faq | t409 |  | No executada V148 | Assignar als lots V149–151 |
| https://dev.coco.build/terms-of-use | t362 |  | No executada V148 | Assignar als lots V149–151 |
| https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall | t364 |  | No executada V148 | Assignar als lots V149–151 |
| https://digital-strategy.ec.europa.eu/en/faqs/navigating-ai-act | t241 |  | No executada V148 | Assignar als lots V149–151 |
| https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act | t384 |  | No executada V148 | Assignar als lots V149–151 |
| https://digital-strategy.ec.europa.eu/en/library/ai-continent-action-plan | t369 |  | No executada V148 | Assignar als lots V149–151 |
| https://digital-strategy.ec.europa.eu/en/library/explanatory-notice-and-template-public-summary-training-content-general-purpose-ai-models | t499 |  | No executada V148 | Assignar als lots V149–151 |
| https://digital-strategy.ec.europa.eu/en/news/commission-marks-one-year-ai-continent-action-plan-two-new-reports-ai-adoption-and-policymaking | t369 |  | No executada V148 | Assignar als lots V149–151 |
| https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content | t241, t384, t401, t402 |  | No executada V148 | Assignar als lots V149–151 |
| https://digital-strategy.ec.europa.eu/en/policies/eu-icons-labelling-ai-generated-content | t258 |  | No executada V148 | Assignar als lots V149–151 |
| https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations | t240, t241, t352, t353, t368, t384 |  | No executada V148 | Assignar als lots V149–151 |
| https://dlc.iec.cat/ | t205, t305, t306, t307 |  | No executada V148 | Assignar als lots V149–151 |
| https://docs.google.com/document/u/0/d/1e9wx9oBg7CR0s5O7YnYHVmX7H7pnITfoDxNdrSGkp60/mobilebasic | t345 |  | No executada V148 | Assignar als lots V149–151 |
| https://docs.justia.com/cases/federal/district-courts/new-york/nysdce/1%3A2023cv11195/612697/1449 | t192, t202 |  | No executada V148 | Assignar als lots V149–151 |
| https://docs.justia.com/cases/federal/district-courts/new-york/nysdce/1%3A2023cv11195/612697/1848 | t192, t202 |  | No executada V148 | Assignar als lots V149–151 |
| https://doi.org/ | t547, t548 |  | No executada V148 | Assignar als lots V149–151 |
| https://doi.org/10.1007/s40979-023-00146-z | t547, t548 |  | No executada V148 | Assignar als lots V149–151 |
| https://doi.org/10.1016/S2589-7500(21)00252-1 | t252, t253 |  | No executada V148 | Assignar als lots V149–151 |
| https://doi.org/10.1016/j.patter.2023.100779 | t548 |  | No executada V148 | Assignar als lots V149–151 |
| https://doi.org/10.1038/s41586-023-06735-9 | t379 |  | No executada V148 | Assignar als lots V149–151 |
| https://doi.org/10.1073/pnas.2422633122 | t546 |  | No executada V148 | Assignar als lots V149–151 |
| https://doi.org/10.1073/pnas.2518204122 | t545, t546 |  | No executada V148 | Assignar als lots V149–151 |
| https://doi.org/10.1126/science.aax2342 | t531 |  | No executada V148 | Assignar als lots V149–151 |
| https://doi.org/10.1145/3744238 | t555 |  | No executada V148 | Assignar als lots V149–151 |
| https://doi.org/10.3390/soc15010006 | t546 |  | No executada V148 | Assignar als lots V149–151 |
| https://doi.org/10.3390/soc15090252 | t546 |  | No executada V148 | Assignar als lots V149–151 |
| https://dsff.uab.cat/ | t305, t306, t307 |  | No executada V148 | Assignar als lots V149–151 |
| https://dsff.uab.cat/?frase=tenir+el+cap+a+tres+quarts+de+quinze&mode=Cont%C3%A9 | t305, t306, t307 |  | No executada V148 | Assignar als lots V149–151 |
| https://duck.ai/ | t6, t7, t8, t10, t15, t16, t18, t26, t27, t31, t32, t33, t39, t41, t42, t61, t62, t74, t75, t76, t77, t83, t90, t91, t92, t101, t144, t160, t161, t162, t163, t166, t169, t173, t179, t224, t226, t229, t248, t249, t356, t410, t430, t432, t439, t442, t444, t445, t448, t459, t460, t463, t464, t468, t469, t472, t475, t479, t483, t487, t494, t495, t496, t507 | app.js | Portada o HTML (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Duck.ai by DuckDuckGo. Private AI chat. Free.. Condicions del servei: https://duckduckgo.com/duckai/privacy-terms |
| https://duckduckgo.com/duckai/privacy-terms | t6, t7, t8, t10, t15, t16, t18, t26, t27, t31, t32, t33, t39, t41, t42, t61, t62, t74, t75, t76, t77, t83, t90, t91, t92, t101, t144, t160, t161, t162, t163, t166, t169, t173, t179, t224, t226, t229, t248, t249, t356, t410, t430, t432, t439, t442, t444, t445, t448, t459, t460, t463, t464, t468, t469, t472, t475, t479, t483, t487, t494, t495, t496, t507 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Duck.ai Privacy Policy and Terms of Use |
| https://educacio.gencat.cat/ca/departament/publicacions/monografies/violencies/guia-conducta-suicida-autolesions/ | t314, t315, t419, t488 |  | Text recuperat | Pàgina oficial de la guia de conducta suïcida i autolesions; no lectura del PDF. Conservar |
| https://en.tono.no/faq-items/Are-there-any-special-copyright-rules-for-traditional-yoik/ | t394, t395 |  | No executada V148 | Assignar als lots V149–151 |
| https://english.www.gov.cn/policies/latestreleases/202508/27/content_WS68ae7976c6d0868f4e8f51a0.html | t369 |  | No executada V148 | Assignar als lots V149–151 |
| https://esco.ec.europa.eu/ | t208, t327, t328 |  | No executada V148 | Assignar als lots V149–151 |
| https://esco.ec.europa.eu/en/classification/occupation_main | t327, t328 |  | No executada V148 | Assignar als lots V149–151 |
| https://esglesia.barcelona/actualitat/la-nit-de-nadal/ | t299 |  | No executada V148 | Assignar als lots V149–151 |
| https://eur-lex.europa.eu/eli/dir/2019/790/oj | t202, t381, t532 |  | Bloquejat (JavaScript) | Pàgina de verificació de robot; text legal no recuperat. Conservar identificador legal; prova manual posterior. |
| https://eur-lex.europa.eu/eli/reg/2011/1169/oj | t510 |  | Bloquejat (JavaScript) | Pàgina de verificació de robot; text legal no recuperat. Conservar identificador legal; prova manual posterior. |
| https://eur-lex.europa.eu/eli/reg/2016/679/ | t440 |  | Bloquejat (JavaScript) | Pàgina de verificació de robot; text legal no recuperat. Conservar identificador legal; prova manual posterior. |
| https://eur-lex.europa.eu/eli/reg/2016/679/oj | t236, t373, t471, t497, t549, t550, t551, t552 |  | Bloquejat (JavaScript) | Pàgina de verificació de robot; text legal no recuperat. Conservar identificador legal; prova manual posterior. |
| https://eur-lex.europa.eu/eli/reg/2024/1689 | t191, t202, t240, t241, t256, t261, t352, t381, t471, t479, t480, t498, t501, t508, t512, t513, t532, t542, t549, t551 | index.html | Bloquejat (JavaScript) | Pàgina de verificació de robot; text legal no recuperat. Conservar identificador legal; prova manual posterior. |
| https://eur-lex.europa.eu/eli/reg/2026/1744/oj | t512, t513 |  | Bloquejat (JavaScript) | Pàgina de verificació de robot; text legal no recuperat. Conservar identificador legal; prova manual posterior. |
| https://eur-lex.europa.eu/eli/reg_impl/2014/828/oj | t324 |  | Bloquejat (JavaScript) | Pàgina de verificació de robot; text legal no recuperat. Conservar identificador legal; prova manual posterior. |
| https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A62021CJ0634 | t236, t471, t551, t552 |  | Bloquejat (JavaScript) | Pàgina de verificació de robot; text legal no recuperat; l'eina informa de normalització del paràmetre CELEX. Conservar identificador legal; prova manual posterior. |
| https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:62017CJ0683 | t191, t202, t256, t352, t480 |  | Bloquejat (JavaScript) | Pàgina de verificació de robot; text legal no recuperat; l'eina informa de normalització del paràmetre CELEX. Conservar identificador legal; prova manual posterior. |
| https://european-research-area.ec.europa.eu/news/living-guidelines-responsible-use-generative-ai-research-published | t523, t524, t525, t526, t529, t535, t537, t538, t542, t545, t553, t555 |  | No executada V148 | Assignar als lots V149–151 |
| https://experience-ai.org/en/drive_resources/136.pdf | t249 |  | PDF recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). 21 pàg. accessibles al lector web (L0-EG_en_Experience AI - Educator Guide). Sense contrast íntegre |
| https://experience-ai.org/en/drive_resources/42.pdf | t249 |  | PDF recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). 8 pàg. accessibles al lector web (L0-INTRO_en_Overview - Experience AI foundations unit). Sense contrast íntegre |
| https://experience-ai.org/en/units/ai-safety-11-14/lessons/10 | t249 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Experience AI. Lliçó pública; els materials de la lliçó es descarreguen amb compte Raspberry Pi Foundation |
| https://experience-ai.org/es/units/ai-safety-11-14/lessons/10 | t249 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Experience AI. Lliçó pública; els materials de la lliçó es descarreguen amb compte Raspberry Pi Foundation |
| https://faktabaari.fi/edu/ai-competence-descriptions-3-0-and-351-task-cards-ai-literacy-from-early-childhood-to-higher-education/ |  | index.html | No executada V148 | Assignar als lots V149–151 |
| https://faktabaari.fi/edu/ai-to-peli-haastaa-parjaatko-tekoalylle-tunnistatko-aidon-kuvan/ | t185, t186, t260, t386 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: AI-to-peli haastaa: Pärjäätkö tekoälylle, tunnistatko aidon kuvan? - Faktabaari |
| https://faktabaari.fi/edu/oppaat/ | t349 |  | No executada V148 | Assignar als lots V149–151 |
| https://faktabaari.fi/edu/voiko-olla-totta-tehtavapaketti-faktantarkistuksesta-ja-lahdekritiikista/ | t193, t195, t224, t233, t234 |  | No executada V148 | Assignar als lots V149–151 |
| https://faktabaari.fi/images/ai_literacy_task_bank_en_2026-12.pdf | t318, t365, t366 |  | No executada V148 | Assignar als lots V149–151 |
| https://faktabaari.fi/images/ai_literacy_task_bank_en_2026-12.pdf#page=399 | t399 |  | No executada V148 | Assignar als lots V149–151 |
| https://finland.fi/han/article/ | t435 |  | No executada V148 | Assignar als lots V149–151 |
| https://gen-ai.fi/en/materials/somekone-lesson-1-2 | t199, t237, t292, t325, t371 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Generation AI |
| https://gen-ai.fi/en/materials/somekone-lesson-3-4 | t79, t187, t199, t237, t292, t325, t345, t371 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Generation AI |
| https://gen-ai.fi/en/materials/somekone-unit | t79, t187, t199, t237, t292, t325, t345, t371 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Generation AI. Descriu Somekone com una simulació al navegador sense algoritmes d’IA |
| https://genai.owasp.org/llmrisk/llm01-prompt-injection/ | t456 |  | No executada V148 | Assignar als lots V149–151 |
| https://generation-ai-stn.fi/en/current-affairs/first-application-developed-in-the-project-genai-teachable-machine/ | t406 |  | Text web recuperat (V149) | GET: 200. Consulta web: First application developed in the project: GenAI Teachable Machine &#124; Generation AI |
| https://github.com/IBM/taxinomitis | t411 |  | Text web recuperat (V149) | GET: 503. Consulta web: GitHub - IBM/taxinomitis: Source code for Machine Learning for Kids site · GitHub |
| https://github.com/IBM/taxinomitis-docs/blob/master/LICENSE | t411 |  | Text web recuperat (V149) | GET: 503. Consulta web: taxinomitis-docs/LICENSE at master · IBM/taxinomitis-docs · GitHub |
| https://github.com/IBM/taxinomitis/blob/4fdf168bf4303bb111ef9b917cd324cc42b6d65c/DEPLOYMENT.md | t411 |  | Fitxer confirmat per API (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Fitxer del commit fixat recuperat parcialment via GitHub API (blob `32412f1e3b32`). La consulta web directa ha fallat |
| https://github.com/IBM/taxinomitis/blob/4fdf168bf4303bb111ef9b917cd324cc42b6d65c/mlforkids-api/public/components/login/login.html | t411 |  | Fitxer confirmat per API (V149) | GET: 503. Fitxer del commit fixat recuperat parcialment via GitHub API (blob `f1292ba4a904`). La consulta web directa ha fallat |
| https://github.com/IBM/taxinomitis/blob/4fdf168bf4303bb111ef9b917cd324cc42b6d65c/mlforkids-api/public/components/newproject/newproject.html | t411 |  | Fitxer confirmat per API (V149) | GET: 503. Fitxer del commit fixat recuperat parcialment via GitHub API (blob `8b640ba29643`). La consulta web directa ha fallat |
| https://github.com/IBM/taxinomitis/blob/master/LICENSE | t411 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: taxinomitis/LICENSE at master · IBM/taxinomitis · GitHub |
| https://github.com/OH-BugHit/BM | t79, t180, t199, t342, t454 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: GitHub - OH-BugHit/BM · GitHub |
| https://github.com/OH-BugHit/BM/blob/5bf42dc4e6a26b3e087d972fdd469c67503a6ae0/public/locales/en-GB/translation.json | t79, t180, t199, t342, t454 |  | Fitxer confirmat per API (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Fitxer del commit fixat recuperat parcialment via GitHub API (blob `16bd68d6d7b7`). La consulta web directa ha fallat |
| https://github.com/OH-BugHit/BM/blob/5bf42dc4e6a26b3e087d972fdd469c67503a6ae0/src/services/ServerProtocol.tsx | t79, t180, t199, t342, t454 |  | Fitxer confirmat per API (V149) | GET: 503. Fitxer del commit fixat recuperat parcialment via GitHub API (blob `820e4031f85c`). La consulta web directa ha fallat |
| https://github.com/OH-BugHit/BM/blob/5bf42dc4e6a26b3e087d972fdd469c67503a6ae0/src/services/StudentProtocol.tsx | t79, t180, t199, t342, t454 |  | Fitxer confirmat per API (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Fitxer del commit fixat recuperat parcialment via GitHub API (blob `91beb450fe46`). La consulta web directa ha fallat |
| https://github.com/googlecreativelab/aiexperiments-ai-duet | t390, t391 |  | Text web recuperat (V149) | GET: 503. Consulta web: GitHub - googlecreativelab/aiexperiments-ai-duet: A piano that responds to you. · GitHub |
| https://github.com/googlecreativelab/teachablemachine-community | t66, t67, t114, t124, t125, t156, t157, t218, t219, t267, t268 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: GitHub - googlecreativelab/teachablemachine-community: Example code snippets and machine learning code for Teachable Machine · GitHub |
| https://github.com/knicos/genai-lm | t56, t198, t199, t205, t211, t214, t215, t242, t337, t343, t354, t362, t413 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: GitHub - knicos/genai-lm: Little Language Machine App · GitHub |
| https://github.com/knicos/genai-lm/blob/755cecec93895cf5e3bc25b4309c61c1819a4610/public/locales/en-GB/privacy.json | t56, t198, t199, t205, t211, t214, t215, t242, t337, t343, t354, t362, t413 |  | Fitxer confirmat per API (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Fitxer del commit fixat recuperat parcialment via GitHub API (blob `ee3d47bf7911`). La consulta web directa ha fallat |
| https://github.com/knicos/genai-lm/blob/755cecec93895cf5e3bc25b4309c61c1819a4610/src/components/PeerShare/ChatProtocol.tsx | t56, t198, t199, t205, t211, t214, t215, t242, t337, t343, t354, t362, t413 |  | Fitxer confirmat per API (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Fitxer del commit fixat recuperat parcialment via GitHub API (blob `ae5f7c4f2fc4`). La consulta web directa ha fallat |
| https://github.com/knicos/genai-profiling/blob/fc4c838788dcc8d20e765290cab3d5754e96c884/LICENSE | t199, t237, t292, t325, t371 |  | Fitxer confirmat per API (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Fitxer del commit fixat recuperat parcialment via GitHub API (blob `0d0b3ca87cac`). La consulta web directa ha fallat |
| https://github.com/knicos/genai-profiling/blob/fc4c838788dcc8d20e765290cab3d5754e96c884/public/locales/en-GB/translation.json | t199, t237, t292, t325, t371 |  | Fitxer confirmat per API (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Fitxer del commit fixat recuperat parcialment via GitHub API (blob `a2f97a30cad6`). La consulta web directa ha fallat |
| https://github.com/knicos/genai-profiling/blob/fc4c838788dcc8d20e765290cab3d5754e96c884/src/views/Student/StudentProtocol.tsx | t199, t237, t292, t325, t371 |  | Fitxer confirmat per API (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Fitxer del commit fixat recuperat parcialment via GitHub API (blob `e5c571f8bfd1`). La consulta web directa ha fallat |
| https://github.com/knicos/genai-somekone | t79, t187, t199, t237, t292, t325, t345, t371 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: GitHub - knicos/genai-somekone: Social Media Machine · GitHub |
| https://github.com/knicos/genai-somekone/blob/e60e0cc5b77df2cbb72ec620dc67e7353d9bd169/public/locales/en/common.json | t79, t187, t199, t237, t292, t325, t345, t371 |  | Fitxer confirmat per API (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Fitxer del commit fixat recuperat parcialment via GitHub API (blob `7d5a652a3f5d`). La consulta web directa ha fallat |
| https://github.com/knicos/genai-somekone/blob/e60e0cc5b77df2cbb72ec620dc67e7353d9bd169/src/protocol/ServerProtocol.tsx | t79, t187, t199, t237, t292, t325, t345, t371 |  | Fitxer confirmat per API (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Fitxer del commit fixat recuperat parcialment via GitHub API (blob `7241952d454b`). La consulta web directa ha fallat |
| https://github.com/knicos/genai-tm | t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t218, t219, t267, t268, t289, t290 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: GitHub - knicos/genai-tm: GenAI Teachable Machine · GitHub |
| https://github.com/knicos/genai-tm/blob/4ff2ce70cdc8c2313965765a50fb7a7b833fef3d/public/locales/en-GB/translation.json | t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t218, t219, t267, t268, t289, t290, t405, t406 |  | Fitxer confirmat per API (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Fitxer del commit fixat recuperat parcialment via GitHub API (blob `872a21499fc9`). La consulta web directa ha fallat |
| https://github.com/knicos/genai-tm/blob/4ff2ce70cdc8c2313965765a50fb7a7b833fef3d/src/components/PeerDeployer/ShareProtocol.tsx | t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t218, t219, t267, t268, t289, t290, t405, t406 |  | Fitxer confirmat per API (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Fitxer del commit fixat recuperat parcialment via GitHub API (blob `368450f1ea5d`). La consulta web directa ha fallat |
| https://github.com/miquelangelfuentes/cataleg-alfabetitzacio-ia/blob/main/REVISIO.md |  | index.html | No executada V148 | Assignar als lots V149–151 |
| https://huggingface.co/learn/audio-course/chapter5/evaluation | t311, t312 |  | No executada V148 | Assignar als lots V149–151 |
| https://humanists.uk/ceremonies/humanist-namings/faqs/ | t299 |  | No executada V148 | Assignar als lots V149–151 |
| https://ib3.org/ | t152 |  | No executada V148 | Assignar als lots V149–151 |
| https://images.google.com/ | t186 |  | No executada V148 | Assignar als lots V149–151 |
| https://intef.es/wp-content/uploads/2026/10/Guidelines_Digital_Tools_Data_Protection_v3_EN.pdf#page=131 | t66, t67, t114, t124, t125, t156, t157, t218, t219, t267, t268 |  | No executada V148 | Assignar als lots V149–151 |
| https://interactives.commonsense.org/two-truths-and-ai/out/database.html | t260 |  | Text web recuperat (V149) | GET: 200. Consulta web: AI Poster Challenge |
| https://islamic-relief.org/faith-based-giving/eid-al-fitr/ | t299 |  | No executada V148 | Assignar als lots V149–151 |
| https://joint-research-centre.ec.europa.eu/digcomp_en |  | index.html | No executada V148 | Assignar als lots V149–151 |
| https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/about-the-transition-to-skills | t416 |  | Text web recuperat (V149) | GET: 200. Consulta web: About the transition from Gems to skills  &#124;  Gemini App  &#124;  Google Workspace Help |
| https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/turn-the-gemini-app-on-or-off | t416 |  | Text web recuperat (V149) | GET: 200. Consulta web: Turn the Gemini App on or off  &#124;  Google Workspace Help |
| https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub | t416 |  | Text web recuperat (V149) | GET: 200. Consulta web: Generative AI in Google Workspace Privacy Hub  &#124;  Google Workspace Help |
| https://learn.microsoft.com/copilot/plan/enterprise-data-protection | t291, t416, t422 |  | Text web recuperat (V149) | GET: 302 → 200. Consulta web: Enterprise data protection in Microsoft Copilot and Microsoft Copilot Chat &#124; Microsoft Learn. Destinació final: https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection |
| https://learn.microsoft.com/en-us/bing-chat-enterprise/manage | t416, t422 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Manage Copilot Chat &#124; Microsoft Learn. Destinació final: https://learn.microsoft.com/en-us/copilot/manage/manage-copilot-chat (consulta web) |
| https://learn.microsoft.com/en-us/copilot/plan/copilot-overview | t416, t422 |  | Text web recuperat (V149) | GET: 200 final seguint la ruta anterior. Visió general de Microsoft Copilot recuperada també amb la consulta web. La guia educativa continua com a font per a les edats i l’activació |
| https://learn.microsoft.com/en-us/microsoft-365/education/guide/1-reference/enable-copilot-chat-for-learners | t416, t422 |  | Text web recuperat (V149) | GET: 200. Consulta web: Enable Copilot Chat for learners - M365 Education &#124; Microsoft Learn |
| https://lm.gen-ai.fi/ | t56, t198, t199, t205, t211, t214, t215, t242, t337, t343, t354, t362, t413 | index.html, app.js | Portada o HTML (V149) | GET: 200. Little Language Machine. Fitxa del projecte: https://www.gen-ai.fi/en/tools/lm; l’avís també consta al codi font fixat a l’inventari |
| https://lm.gen-ai.fi/about | t56, t198, t199, t205, t211, t214, t215, t242, t337, t343, t354, t362, t413 |  | Portada o HTML (V149) | GET: 200. Little Language Machine. Fitxa del projecte: https://www.gen-ai.fi/en/tools/lm; l’avís també consta al codi font fixat a l’inventari |
| https://machinelearningforkids.co.uk/ | t411 |  | Portada o HTML (V149) | GET: 200. Machine Learning for Kids. Codi i documentació: https://github.com/IBM/taxinomitis; la ruta amb fragment de privacitat necessita una comprovació al navegador |
| https://machinelearningforkids.co.uk/#!/privacy | t411 |  | Portada o HTML (V149) | GET: 200. Machine Learning for Kids. Codi i documentació: https://github.com/IBM/taxinomitis; la ruta amb fragment de privacitat necessita una comprovació al navegador |
| https://misinforeview.hks.harvard.edu/article/llms-grooming-or-data-voids-llm-powered-chatbot-references-to-kremlin-disinformation-reflect-information-gaps-not-manipulation/ | t229 |  | No executada V148 | Assignar als lots V149–151 |
| https://mitmedialab.github.io/aied/daily/index.html | t409 |  | No executada V148 | Assignar als lots V149–151 |
| https://mitscratch.freshdesk.com/en/support/solutions/articles/4000219182-scratch-terms-of-service | t288, t289, t411 |  | Text web recuperat (V149) | GET: 200. Consulta web: Scratch Terms of Service : Scratch Help Center |
| https://mitscratch.freshdesk.com/en/support/solutions/articles/4000219339-privacy-policy | t288, t289, t411 |  | Text web recuperat (V149) | GET: 200. Consulta web: Scratch Privacy Policy : Scratch Help Center |
| https://my.raspberrypi.org/terms-conditions/ | t249 |  | Text web recuperat (V149) | GET: 200. Consulta web: Raspberry Pi Accounts |
| https://new.gen-ai.fi/en/materials/classifier-lesson-1-2 | t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t218, t219, t267, t268, t289, t290, t405, t406 |  | Text web recuperat (V149) | GET: 200. Consulta web: Generation AI |
| https://new.gen-ai.fi/en/materials/classifier-lesson-3-4 | t114, t115, t124, t125, t267, t268, t405, t406 |  | Text web recuperat (V149) | GET: 200. Consulta web: Generation AI |
| https://new.gen-ai.fi/en/privacy | t25, t28, t29, t40, t56, t59, t78, t79, t114, t115, t124, t125, t136, t137, t180, t187, t198, t199, t205, t211, t214, t215, t218, t219, t237, t242, t267, t268, t289, t290, t292, t325, t337, t342, t343, t345, t354, t362, t371, t405, t406, t413, t454 |  | Text web recuperat (V149) | GET: 200. Consulta web: Generation AI |
| https://new.gen-ai.fi/en/tools/lm | t56, t198, t199, t205, t211, t214, t215, t242, t337, t343, t354, t362, t413 |  | Text web recuperat (V149) | GET: 200. Consulta web: Generation AI |
| https://new.gen-ai.fi/en/tools/profiling-game | t199, t237, t292, t325, t371 |  | Text web recuperat (V149) | GET: 200. Consulta web: Generation AI |
| https://newsroom-deezer.com/2025/06/deezer-launches-worlds-first-ai-tagging-system-for-music-streaming/ | t384 |  | No executada V148 | Assignar als lots V149–151 |
| https://newsroom-deezer.com/2026/01/deezer-confirms-demonetization-of-ai-music/ | t277, t384 |  | No executada V148 | Assignar als lots V149–151 |
| https://newsroom-deezer.com/2026/04/ai-generated-tracks-represent-44-of-new-uploaded-music/ | t277, t383, t384, t401, t402, t403 |  | No executada V148 | Assignar als lots V149–151 |
| https://newsroom-deezer.com/2026/06/check-ai-generated-music-in-playlists-with-deezer-detector/ | t384 |  | No executada V148 | Assignar als lots V149–151 |
| https://newsroom-deezer.com/2026/07/ai-music-exceeds-50-percent-daily-uploads-deezer/ | t277, t383, t384 |  | No executada V148 | Assignar als lots V149–151 |
| https://newsroom-deezer.com/2026/10/deezer-ai-music-toggle/ | t383, t384 |  | No executada V148 | Assignar als lots V149–151 |
| https://newsroom-deezer.com/2026/11/ai-music-labeling-deezer-ipsos-survey/ | t383, t384 |  | No executada V148 | Assignar als lots V149–151 |
| https://observatoritreball.gencat.cat/ | t472 |  | No executada V148 | Assignar als lots V149–151 |
| https://observatoritreball.gencat.cat/ca/ambits_tematics/treball/Treball-per-ocupacions/ | t327, t329 |  | No executada V148 | Assignar als lots V149–151 |
| https://old.capricemusic.se/svensktvisarkiv/artikel/samisk-jojkning/?lang=en | t395 |  | No executada V148 | Assignar als lots V149–151 |
| https://openai.com/enterprise-privacy/ | t291 |  | No executada V148 | Assignar als lots V149–151 |
| https://openai.com/policies/eu-terms-of-use/ | t291 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Europe Terms of Use &#124; OpenAI |
| https://opintopolku.fi/ | t422 |  | No executada V148 | Assignar als lots V149–151 |
| https://peli.faktabaari.fi/en | t185, t186, t260, t386 |  | Portada o HTML (V149) | GET: 200. Faktabaari - AI-to. Portada amb botó d’inici; la fitxa oficial del joc i l’alternativa amb imatges documentades es mantenen |
| https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/ | t548 |  | No executada V148 | Assignar als lots V149–151 |
| https://pmc.ncbi.nlm.nih.gov/articles/PMC12232635/#tab01 | t546 |  | No executada V148 | Assignar als lots V149–151 |
| https://pmc.ncbi.nlm.nih.gov/articles/PMC13214042/ | t344 |  | No executada V148 | Assignar als lots V149–151 |
| https://policies.google.com/privacy | t121, t122, t145, t146, t185, t186, t304, t305, t306, t307 |  | No executada V148 | Assignar als lots V149–151 |
| https://policies.google.com/terms | t121, t122, t145, t146, t185, t186, t304, t305, t306, t307, t416 |  | No executada V148 | Assignar als lots V149–151 |
| https://preinscripcio.gencat.cat/ca/estudis/fp-grau-mitja/informat/criteris-assignacio/ | t330, t331 |  | No executada V148 | Assignar als lots V149–151 |
| https://preinscripcio.gencat.cat/ca/estudis/fp-grau-mitja/preinscriute/sollicitud/ | t331 |  | No executada V148 | Assignar als lots V149–151 |
| https://preinscripcio.gencat.cat/ca/inici/ | t330, t331 |  | No executada V148 | Assignar als lots V149–151 |
| https://projectes.xtec.cat/ia/ | t212, t280, t291, t390 | index.html | No executada V148 | Assignar als lots V149–151 |
| https://projectes.xtec.cat/ia/orientacions-per-lus-de-la-ia-en-educacio/ | t254 |  | No executada V148 | Assignar als lots V149–151 |
| https://pubmed.ncbi.nlm.nih.gov/31649194/ | t377 |  | No executada V148 | Assignar als lots V149–151 |
| https://pubmed.ncbi.nlm.nih.gov/40560616/ | t545 |  | No executada V148 | Assignar als lots V149–151 |
| https://pubmed.ncbi.nlm.nih.gov/40833419/ | t546 |  | No executada V148 | Assignar als lots V149–151 |
| https://recordjacketcorp.com/artists/mamady-keita/ | t395 |  | No executada V148 | Assignar als lots V149–151 |
| https://repositori.educacio.gencat.cat/handle/20.500.12694/8043 | t6, t8, t10, t15, t16, t18, t22, t25, t26, t28, t31, t32, t33, t35, t38, t39, t40, t41, t42, t50, t51, t53, t54, t55, t56, t59, t61, t62, t66, t74, t75, t76, t77, t78, t83, t84, t90, t91, t92, t95, t98, t101, t102, t105, t108, t114, t121, t124, t136, t137, t144, t145, t148, t151, t156, t160, t162, t163, t166, t167, t169, t171, t173, t174, t175, t177, t178, t179, t180, t185, t187, t191, t193, t194, t195, t196, t197, t198, t200, t201, t205, t209, t210, t211, t214, t218, t223, t224, t225, t226, t227, t230, t231, t232, t235, t237, t239, t242, t248, t249, t250, t251, t254, t256, t259, t260, t261, t264, t267, t270, t279, t282, t287, t288, t289, t290, t291, t292, t293, t294, t295, t298, t300, t304, t308, t311, t315, t317, t319, t322, t324, t325, t330, t334, t336, t337, t338, t339, t340, t342, t343, t345, t354, t357, t358, t360, t361, t362, t363, t368, t369, t371, t376, t378, t381, t387, t390, t393, t405, t410, t411, t416, t419, t420, t422, t425, t430, t432, t434, t436, t439, t440, t442, t444, t445, t448, t451, t452, t454, t455, t456, t459, t460, t463, t464, t468, t469, t472, t475, t477, t479, t480, t483, t484, t487, t494, t495, t496, t497, t498, t500, t507, t508, t510, t512, t516, t547 | index.html | Bloquejat | Obertura directa no accessible amb l'eina. Conservar font oficial indicada per l'usuari i documents prèviament contrastats; tornar a provar amb navegador. |
| https://research-and-innovation.ec.europa.eu/document/download/2b6cf7e5-36ac-41cb-aab5-0d32050143dc_en?filename=ec_rtd_ai-guidelines.pdf | t528 |  | No executada V148 | Assignar als lots V149–151 |
| https://research-and-innovation.ec.europa.eu/news/all-research-and-innovation-news/era-living-guidelines-responsible-use-generative-ai-research-updated-2026-10-16_en | t528, t532, t542 |  | No executada V148 | Assignar als lots V149–151 |
| https://research.aalto.fi/en/clippings/ai-pictures-game/ | t185, t186, t260, t386 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: AI pictures game |
| https://samediggi.fi/en/areas-of-expertise/culture/procedure-for-seeking-consent-for-research-projects-dealing-with-sami-cultural-heritage-and-traditional-knowledge/?lang=en | t393, t394 |  | No executada V148 | Assignar als lots V149–151 |
| https://samediggi.fi/en/areas-of-expertise/livelihoods-justice-and-environment/ethical-guidelines-for-sami-tourism/ | t393, t394, t395 |  | No executada V148 | Assignar als lots V149–151 |
| https://samediggi.fi/en/areas-of-expertise/projects/arbb-a-shared-strategy-for-cultural-heritage-and-traditional-knowledge/ | t393 |  | No executada V148 | Assignar als lots V149–151 |
| https://scikit-learn.org/stable/modules/calibration.html | t365 |  | No executada V148 | Assignar als lots V149–151 |
| https://scratchfoundation.org/learn/learning-library/face-sensing | t288, t289, t411 |  | Text web recuperat (V149) | GET: 200. Consulta web: Face Sensing Extension &#124; Scratch Foundation |
| https://search.google/ways-to-search/lens/ | t185, t186 |  | No executada V148 | Assignar als lots V149–151 |
| https://serveiocupacio.gencat.cat/ | t208, t327, t328 |  | No executada V148 | Assignar als lots V149–151 |
| https://somekone.gen-ai.fi/ | t79, t187, t199, t237, t292, t325, t345, t371 | index.html, app.js | Portada o HTML (V149) | GET: 200. Somekone. Seqüència docent: https://gen-ai.fi/en/materials/somekone-unit |
| https://spec.c2pa.org/specifications/specifications/2.4/explainer/Explainer.html | t260, t481 |  | Text web recuperat (V149) | GET: 200. Consulta web: C2PA and Content Credentials Explainer :: C2PA Specifications |
| https://spoof.gen-ai.fi/ | t79, t180, t199, t342, t454 | index.html, app.js | Portada o HTML (V149) | GET: 503. Breakable Machine. Fitxa del projecte: https://www.gen-ai.fi/en/tools/bm; l’avís també consta al codi font fixat a l’inventari |
| https://spoof.gen-ai.fi/about | t79, t180, t199, t342, t454 |  | Portada o HTML (V149) | GET: 200. Breakable Machine. Fitxa del projecte: https://www.gen-ai.fi/en/tools/bm; l’avís també consta al codi font fixat a l’inventari |
| https://studio.code.org/courses/oceans/units/1 | t289, t499 |  | Text web recuperat (V149) | GET: 200. Consulta web: Unit: AI for Oceans - CodeAI |
| https://studyinfo.fi/ | t423 |  | No executada V148 | Assignar als lots V149–151 |
| https://support.code.org/hc/en-us/articles/37172111941389-CodeAI-Artificial-Intelligence-Privacy-Policy | t289, t499 |  | Text web recuperat (V149) | GET: 403. Consulta web: CodeAI Artificial Intelligence Privacy Policy – CodeAI |
| https://support.code.org/hc/en-us/articles/42550900593677-AI-Settings-Managing-Student-Access-to-AI-Tools | t289, t499 |  | Text web recuperat (V149) | GET: 403. Consulta web: AI Settings: Managing Student Access to AI Tools – CodeAI |
| https://support.google.com/accounts/answer/1350409 | t145, t146, t185, t186 |  | No executada V148 | Assignar als lots V149–151 |
| https://support.google.com/gemini/answer/13594961 | t291 |  | Text web recuperat (V149) | GET: 302 → 429. Consulta web: Gemini Apps Privacy Hub - Gemini Apps Help |
| https://support.google.com/gemini/answer/14620100?co=DASHER._Family%3DEducation&hl=en | t291, t416 |  | Text web recuperat (V149) | GET: 302 → 429. Consulta web: Use Gemini Apps with a work or school Google Account - Education - Gemini Apps Help |
| https://support.google.com/gemini/answer/15146780 | t416 |  | Text web recuperat (V149) | GET: 302 → 429. Consulta web: Use Gems in Gemini Apps - Computer - Gemini Apps Help |
| https://support.google.com/gemini/answer/18560919 | t416 |  | Text web recuperat (V149) | GET: 302 → 429. Consulta web: About the transition from Gems to skills - Gemini Apps Help |
| https://support.google.com/translate/answer/6142468 | t145, t146 |  | No executada V148 | Assignar als lots V149–151 |
| https://support.google.com/translate/answer/6142480 | t145, t146, t304, t305, t306, t307 |  | No executada V148 | Assignar als lots V149–151 |
| https://support.google.com/websearch/answer/17024959?hl=en | t185, t186 |  | No executada V148 | Assignar als lots V149–151 |
| https://support.google.com/websearch/answer/17028154?hl=en | t185, t186 |  | No executada V148 | Assignar als lots V149–151 |
| https://support.microsoft.com/es-es/privacy/microsoft-copilot/young-people | t422 |  | Text web recuperat (V149) | GET: 200. Consulta web: Microsoft Copilot para particulares: Copilot para gente joven &#124; Microsoft Support |
| https://support.spotify.com/uk/article/ai-credits/ | t384, t401, t402, t403 |  | No executada V148 | Assignar als lots V149–151 |
| https://support.thinglink.com/hc/en-us/articles/360051016714-ThingLink-privacy-security-and-compliance-FAQ | t5, t25 |  | No executada V148 | Assignar als lots V149–151 |
| https://teachablemachine.withgoogle.com/ | t66, t67, t114, t124, t125, t156, t157, t218, t219, t267, t268, t406 |  | Portada o HTML (V149) | GET: 200. Teachable Machine. Documentació del producte: https://blog.google/innovation-and-ai/products/teachable-machine/ |
| https://teachablemachine.withgoogle.com/faq | t66, t67, t114, t124, t125, t156, t157, t218, t219, t267, t268 |  | Portada o HTML (V149) | GET: 200. Teachable Machine. Documentació del producte: https://blog.google/innovation-and-ai/products/teachable-machine/ |
| https://tenk.fi/en/research-integrity-ri | t548 |  | No executada V148 | Assignar als lots V149–151 |
| https://tenk.fi/sites/default/files/2023-11/RI_Guidelines_2023.pdf | t547, t548 |  | No executada V148 | Assignar als lots V149–151 |
| https://tic.termcat.cat/ca/actualitat/noticies/catala-incorpora-nous-termes-la-ia | t413 |  | No executada V148 | Assignar als lots V149–151 |
| https://tm.gen-ai.fi/ | t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t218, t219, t267, t268, t289, t290, t405, t406 | index.html, app.js | Portada o HTML (V149) | GET: 200. GenAI Teachable Machine. Fitxa del projecte: https://www.gen-ai.fi/en/tools/tm; l’avís també consta al codi font fixat a l’inventari |
| https://tm.gen-ai.fi/about | t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t218, t219, t267, t268, t289, t290, t405, t406 |  | Portada o HTML (V149) | GET: 200. GenAI Teachable Machine. Fitxa del projecte: https://www.gen-ai.fi/en/tools/tm; l’avís també consta al codi font fixat a l’inventari |
| https://translate.google.com/ | t145, t146 |  | No executada V148 | Assignar als lots V149–151 |
| https://triaeducativa.gencat.cat/ca/ | t70, t151, t330, t331, t422 |  | No executada V148 | Assignar als lots V149–151 |
| https://triaeducativa.gencat.cat/ca/fp/grau-mitja/ | t330, t331 |  | No executada V148 | Assignar als lots V149–151 |
| https://tyomarkkinatori.fi/en/henkiloasiakkaat/ammattitieto | t328 |  | No executada V148 | Assignar als lots V149–151 |
| https://universitats.gencat.cat/ca/pau/que-qui/ | t422, t423 |  | No executada V148 | Assignar als lots V149–151 |
| https://universitats.gencat.cat/ca/preinscripcions/ | t422, t423 |  | No executada V148 | Assignar als lots V149–151 |
| https://universitats.gencat.cat/ca/preinscripcions/ponderacions/ | t422, t423 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.3cat.cat/ | t152 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.aepd.es/areas-de-actuacion/salud/tus-derechos-en-relacion-con-tus-datos-de-salud | t440 |  | Text recuperat | AEPD, dades de salut; modificació 06/11/2026 Conservar |
| https://www.aiunplugged.org/en/ | t59, t136 |  | Portada o HTML (V149) | GET: 200. AI Unplugged – Unplugging Artificial Intelligence. Dossier anglès del projecte recuperat a https://computingeducation.de/aiunplugged-en.pdf |
| https://www.apdcat.cat/ | t70, t151, t191, t202, t240, t256, t261, t291, t330, t352, t381, t471, t479, t480, t512, t532, t537, t542, t550, t551 | index.html | No executada V148 | Assignar als lots V149–151 |
| https://www.apdcat.cat/ca/actualitat/noticies/2026/DecalegEdu | t483, t484 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.apdcat.cat/ca/organitzacions/obligacions-quan-es-tracten-dades/elaborar-una-avaluacio-d-impacte-de-proteccio-de-dades | t549 |  | Text recuperat | APDCAT, AIPD Conservar |
| https://www.apdcat.cat/ca/organitzacions/obligacions-quan-es-tracten-dades/notificar-les-violacions-de-seguretat-de-les-dades-personals | t425, t426 |  | Text recuperat | APDCAT, notificació de violacions Conservar |
| https://www.apdcat.cat/ca/qui-som/sobre-nosaltres/ambit-competencial | t236, t240, t241, t471, t551 |  | Text recuperat | APDCAT, àmbit competencial Conservar |
| https://www.apdcat.cat/ca/recursos/guies-de-proteccio-de-dades/guies-de-l-apdcat | t484 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.apuntmedia.es/ | t152 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.ascd.org/blogs/3-unplugged-activities-for-teaching-about-ai | t344 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.bde.es/ | t225 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.bm-reims.fr/Default/doc/SYRACUSE/697769/wassolon-percussions-malinke-mamady-keita-sewa-kan | t395 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.boe.es/ | t472 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292 | t502 |  | Text recuperat | Llei 31/1995, prevenció de riscos laborals Conservar |
| https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930 | t191, t192, t202, t240, t256, t257, t261, t262, t311, t352, t381, t395, t401, t405, t406, t479, t480, t512, t516, t532, t542 |  | Text recuperat | Text refós LPI Conservar |
| https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a132 | t129, t261 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a133 | t532, t535, t542 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a21 | t432 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a32 | t129, t152, t186, t204, t261, t381 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a41 | t131, t261, t262 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a5 | t191, t202 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a7 | t131 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.boe.es/buscar/act.php?id=BOE-A-1997-17824 | t279, t282, t476, t502 |  | Text recuperat | RD 1215/1997, equips de treball Conservar |
| https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430#a64 | t471 |  | Text recuperat | Estatut dels treballadors; document recuperat, salt al fragment no comprovat Conservar |
| https://www.boe.es/buscar/act.php?id=BOE-A-2015-2293 | t510 |  | Text recuperat | RD 126/2015, aliments sense envasar Conservar |
| https://www.boe.es/buscar/act.php?id=BOE-A-2021-17910#a6-10 | t204, t261, t381 |  | Text recuperat | RDL 24/2021; document recuperat, salt al fragment no comprovat Conservar |
| https://www.boe.es/buscar/act.php?id=BOE-A-2021-17910#a6-9 | t202, t381, t397, t398, t401, t405, t407, t532, t542 |  | Text recuperat | RDL 24/2021; document recuperat, salt al fragment no comprovat Conservar |
| https://www.boe.es/buscar/act.php?id=BOE-A-2023-16889 | t473 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.boe.es/eli/es/l/2021/09/28/12 | t471, t513 |  | Text recuperat | Llei 12/2021, repartiment en plataformes Conservar |
| https://www.boe.es/eli/es/lo/1982/05/05/1/con | t261, t311, t401, t403 |  | Text recuperat | LO 1/1982, honor, intimitat i imatge Conservar |
| https://www.cac.cat/actualitat/vols-parlar-dia-laula-descobreix-aquests-recursos-descarregables | t386 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.cac.cat/avis-legal | t386 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.cac.cat/consell/transparencia/politica-privacitat | t386 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.cac.cat/educac | t386 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Què és l'eduCAC? &#124; CAC |
| https://www.cac.cat/educac/acces | t386 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Accés &#124; CAC |
| https://www.cac.cat/educac/ciutadania/desinformacio-i-fake-news/que-parlem-diem | t386 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: De què parlem si diem...? &#124; CAC |
| https://www.cambridge.org/elt/blog/2020/11/16/singular-they-teaching-a-changing-language/ | t435 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.cem.es/es/divulgacion/preguntas-frecuentes/es-posible-realizar-calibracion-sin-evaluar-incertidumbre | t475 |  | Text recuperat | CEM, incertesa de calibratge Conservar |
| https://www.commonsense.org/education/interactives/privacy | t260 |  | Text web recuperat (V149) | GET: 200. Consulta web: Interactives for Kids – Privacy Notice &#124; Common Sense Education |
| https://www.commonsense.org/education/terms-of-use | t260 |  | Text web recuperat (V149) | GET: 200. Consulta web: Terms of Use &#124; Common Sense Education |
| https://www.commonsense.org/games/two-truths-and-ai | t260 |  | Portada o HTML (V149) | GET: 200. Two Truths & AI Game &#124; Common Sense Education. Guia docent: https://www.commonsense.org/two-truths-and-ai; el proveïdor indica que el joc no demana sessió |
| https://www.commonsense.org/two-truths-and-ai | t260 |  | Text web recuperat (V149) | GET: 200. Consulta web: Two Truths & AI &#124; Common Sense Education |
| https://www.commonsensemedia.org/about-us/our-mission/site-terms-use | t260 |  | Text web recuperat (V149) | GET: 200. Consulta web: Site Terms of Use &#124; Common Sense Media |
| https://www.copyright.gov/ai/ | t192 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.cultura.gob.es/cultura/propiedadintelectual/la-propiedad-intelectual/preguntas-mas-frecuentes/gestion-colectiva.html | t129, t131, t261 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.doi.org/ | t547 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.ebi.ac.uk/about/news//alphafold-wins-nobel-prize-chemistry-2024/ | t379 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.elementsofai.com/ | t491, t519 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: A free online introduction to artificial intelligence for non-experts |
| https://www.elementsofai.com/es | t491 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Una introducción a la inteligencia artificial, en línea y gratis, para no expertos |
| https://www.elementsofai.com/es/ | t519 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Una introducción a la inteligencia artificial, en línea y gratis, para no expertos |
| https://www.elementsofai.com/faq/how-is-the-content-licensed | t491, t519 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: How is the content licensed? |
| https://www.elementsofai.com/faq/privacy-policy | t491, t519 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Privacy Policy |
| https://www.elementsofai.com/faq/terms-and-conditions | t491, t519 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Terms and Conditions |
| https://www.faktabaari.fi/edu/ | t186 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Faktabaari |
| https://www.faktabaari.fi/edu/ai-competence-descriptions-3-0-and-351-task-cards-ai-literacy-from-early-childhood-to-higher-education/ | t318, t365, t366 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: AI competence descriptions 3.0 and 351 task cards: AI literacy from early childhood to higher education - Faktabaari |
| https://www.faktabaari.fi/edu/faktabaarin-tarpit-peliviikolle-2-8-11-2026/ | t185, t186, t260, t386 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Faktabaarin tärpit Peliviikolle 2.-8.11.2026 - Faktabaari |
| https://www.faktabaari.fi/edu/oppimateriaalit/ | t185, t186, t260, t386 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Faktabaari |
| https://www.faktabaari.fi/tietosuoja/ | t185, t186, t260, t386 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Faktabaarista - Faktabaari |
| https://www.finna.fi/Record/gmc.16198?checkRoute=1 | t395 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.gema.de/de/w/grundsatzurteil-gema-gegen-openai | t383 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.gen-ai.fi/en | t25, t28, t29, t40, t56, t59, t66, t67, t78, t79, t114, t115, t124, t125, t136, t137, t156, t157, t180, t187, t198, t199, t205, t211, t214, t215, t218, t219, t237, t242, t267, t268, t289, t290, t292, t325, t337, t342, t343, t345, t354, t362, t371, t405, t406, t413, t454 | index.html, app.js | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Generation AI. Portal amb enllaços separats de fitxes informatives i d’aplicacions |
| https://www.gen-ai.fi/en/privacy | t25, t28, t29, t40, t56, t59, t78, t79, t114, t115, t124, t125, t136, t137, t180, t187, t198, t199, t205, t211, t214, t215, t218, t219, t237, t242, t267, t268, t289, t290, t292, t325, t337, t342, t343, t345, t354, t362, t371, t405, t406, t413, t454 | index.html | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Generation AI |
| https://www.gen-ai.fi/en/tools/bm | t79, t180, t199, t342, t454 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Generation AI |
| https://www.gen-ai.fi/en/tools/lm | t56, t198, t199, t205, t211, t214, t215, t242, t337, t343, t354, t362, t413 |  | Text web recuperat (V149) | GET: 200. Consulta web: Generation AI |
| https://www.gen-ai.fi/en/tools/profiling-game | t199, t237, t292, t325, t371 |  | Text web recuperat (V149) | GET: 200. Consulta web: Generation AI |
| https://www.gen-ai.fi/en/tools/somekone | t79, t187, t199, t237, t292, t325, t345, t371 |  | Text web recuperat (V149) | GET: 200. Consulta web: Generation AI |
| https://www.gen-ai.fi/en/tools/tm | t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t218, t219, t267, t268, t289, t290, t405, t406 |  | Text web recuperat (V149) | GET: 200. Consulta web: Generation AI |
| https://www.gesetze-bayern.de/Content/Document/Y-300-Z-BECKRS-B-2026-N-17961 | t381, t383, t384, t397, t398, t399 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2025-N-30204 | t381, t383, t384 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.hinduamerican.org/policy-center/diwali/ | t299 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.icgc.cat/ | t167, t322 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.icgc.cat/ca/Eines-i-visors/Visors/VISSIR | t445 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.idescat.cat/ | t225, t227, t322, t334, t335, t472 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.idescat.cat/dev/api/taules/ | t335 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.idescat.cat/emex/ | t445 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.idescat.cat/indicadors/?id=aec&n=15903&t=202400 | t322, t445 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.idescat.cat/pmhestrangera/?b=0&geo=mun%3A081136&nac=a | t335 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.iea.org/reports/energy-and-ai | t81, t85, t212, t254, t300, t376, t467, t477, t533 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.iea.org/reports/energy-and-ai/executive-summary | t213, t301 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.iea.org/reports/key-questions-on-energy-and-ai | t212, t213, t254, t376, t533 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary | t213, t254, t376, t477, t533 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.iea.org/reports/powering-artificial-intelligence | t376, t467 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.iea.org/reports/powering-artificial-intelligence/ | t254, t477, t533 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.iea.org/terms/creative-commons-cc-licenses | t477 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure | t473 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.ilo.org/publications/impact-genai-jobs-productivity-and-work-organization-review-empirical | t473 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.ilo.org/publications/workers%E2%80%99-exposure-ai-what-indicators-tell-us-%E2%80%93-and-what-they-don%E2%80%99t | t473 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.ine.es/ | t227 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.innokas.fi/en/materials/ai-in-education-10-questions-about-ai/ | t5, t25 |  | Text web recuperat (V149) | GET: 200. Consulta web: Artificial Intelligence in Education – 10 Questions About AI – Innokas |
| https://www.innokas.fi/materiaalit/tekoalya-vakaan-hyvat-kaytanteet/ | t5, t25 |  | Text web recuperat (V149) | GET: 200 (temps d’espera esgotat). Consulta web: Än, yy, tee nyt! Tekoälyä varhaiskasvatukseen, esi- ja alkuopetukseen – Innokas |
| https://www.insst.es/materias/riesgos/riesgos-quimicos | t468 |  | Text recuperat | Riscos laborals químics, INSST Conservar |
| https://www.investing.com/news/stock-market-news/universal-music-settles-copyright-dispute-with-ai-firm-udio-4317802 | t383 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-4/ | t444 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/ | t444 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.isof.se/utforska/kunskapsbanker/lar-dig-mer-om-arets-namn-och-handelser/handelser/internationella-kvinnodagen | t435 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.itu.int/itu-d/reports/statistics/2026/10/13/ff26-internet-use/ | t238 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.judiciary.uk/judgments/getty-images-v-stability-ai/ | t202 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.media.mit.edu/projects/ai-ethics-for-middle-school/overview/ | t345 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Overview ‹ AI + Ethics Curriculum for Middle School — MIT Media Lab |
| https://www.media.mit.edu/projects/little-language-models-coco/overview/ | t362 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: Overview ‹ 🎲 Little Language Models: Empowering Children to be Future AI Modelers — MIT Media Lab |
| https://www.meteo.cat/ | t322 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.meteo.cat/wpweb/climatologia/canvi-climatic-i-evolucio-futura-del-clima/la-temperatura-a-catalunya-lany-2050/ | t444 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.meteo.cat/wpweb/climatologia/canvi-climatic-i-evolucio-futura-del-clima/les-projeccions-de-canvi-climatic/ | t444 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.mgiep.unesco.org/en/articles/can-artificial-intelligence-augment-learning | t201 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.microsoft.com/en-us/copilot/termsofuse | t416, t422 |  | Text web recuperat (V149) | GET: 200. Consulta web: Copilot &#124; Terms of Use |
| https://www.microsoft.com/en/copilot/termsofuse | t291, t416, t422 |  | Text web recuperat (V149) | GET: 200. Consulta web: Copilot &#124; Terms of Use |
| https://www.nature.com/articles/s41586-023-06735-9 | t379 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.nature.com/articles/s41586-024-07566-y | t415 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.newsguardtech.com/special-reports/moscow-based-global-news-network-infected-western-artificial-intelligence-russian-propaganda/ | t229 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.nist.gov/publications/reducing-risks-posed-synthetic-content-overview-technical-approaches-digital-content | t260, t261 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.oecd.org/en/publications/measuring-the-environmental-impacts-of-artificial-intelligence-compute-and-applications_7babf571-en.html | t533 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.perplexity.ai/en-GB/hub/legal/dpa | t422 |  | Text web recuperat (V149) | GET: 403. Consulta web: Perplexity Data Processing Addendum |
| https://www.perplexity.ai/es/hub/legal/enterprise-terms-of-service | t422 |  | Text web recuperat (V149) | GET: 403. Consulta web: Términos y condiciones de Perplexity Enterprise |
| https://www.perplexity.ai/es/hub/legal/terms-of-service | t291, t422 |  | Text web recuperat (V149) | GET: 403. Consulta web: Condiciones del servicio de Perplexity |
| https://www.perplexity.ai/es/hub/legal/terms-of-service-prior-2026-01-23 | t422 |  | Text web recuperat (V149) | GET: 403. Consulta web: Términos del servicio de Perplexity |
| https://www.raspberrypi.org/privacy/ | t249 |  | Text web recuperat (V149) | GET: 200. Consulta web: Our privacy policy - Raspberry Pi Foundation |
| https://www.rte.ie/news/business/2018/1010/1002144-amazon-ai-bias/ | t236 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.scratchfoundation.org/ai | t288, t289, t411 |  | Text web recuperat (V149) | GET: 200. Consulta web: Scratch, AI, and Your Personal Data &#124; Scratch Foundation |
| https://www.sgae.es/ | t131 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.sgae.es/noticia/uso-del-repertorio-de-sgae-en-la-ia/ | t397, t398, t401, t403, t405, t407 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.studyinfinland.fi/admissions | t423 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.supremecourt.gov/docket/docketfiles/html/public/25-449.html | t192, t257 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.temps.fi/en/2021/02/18/teppana-janis-album-release-feb-28-2021/ | t395 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.temps.fi/en/arja-kastinen-2/ | t395 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.teosto.fi/en/ai-category-of-rights/ | t384, t403, t405, t406, t407 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.teosto.fi/en/licences/use-of-music-in-artificial-intelligence-and-reservation-of-text-and-data-mining-for-commercial-purposes/ | t403 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.termcat.cat/Thor/files/diccionaris/intelligenciaartificial.html | t195, t499, t515 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.termcat.cat/ca/diccionaris-en-linia/347 | t413, t494 | index.html | No executada V148 | Assignar als lots V149–151 |
| https://www.thinglink.com/scene/1923349915056997029 | t5, t25 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence | t297 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.unesco.org/en/memory-world/karl-tiren-collection-sami-joik | t395 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.unimelb.edu.au/accessibility/automatic-speech-recognition/accuracy | t311, t312 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.universalmusic.com/news/universal-music-group-and-udio-announce-udios-first-strategic-agreements-for-new-licensed-ai-music-creation-platform | t383, t384 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_ddf_doc_20250128_antiqua-et-nova_en.html | t297 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.verificat.cat/com-fer-una-cerca-inversa-dimatges/ | t386 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.verificat.cat/nosaltres/que-es-el-fact-checking/metodologia/ | t370 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.whitehouse.gov/releases/2025/07/white-house-unveils-americas-ai-action-plan/ | t369 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models | t439 |  | Text recuperat | OMS, comunicat de 18/01/2024 Conservar |
| https://www.wipo.int/wipolex/en/text/600716 | t384, t397, t399 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.wmg.com/news/warner-music-group-and-suno-forge-groundbreaking-partnership | t383, t384 |  | Text web recuperat (V149) | GET: sense resposta HTTP del recurs (temps d’espera esgotat). Consulta web: WARNER MUSIC GROUP AND SUNO FORGE GROUNDBREAKING PARTNERSHIP - Warner Music Group |
| https://www.wmg.com/news/warner-music-group-and-udio-collaborate-to-build-a-new-licensed-music-creation-service | t383, t384 |  | No executada V148 | Assignar als lots V149–151 |
| https://www.yvtltk.fi/en/decisions/multiple-discrimination-in-the-assessment-of-creditworthiness/ | t373, t374 |  | No executada V148 | Assignar als lots V149–151 |
| https://xtec.gencat.cat/ca/curriculum/batxillerat/curriculum-171-2022/ | t352 | adaptacio.js | No executada V148 | Assignar als lots V149–151 |
| https://xtec.gencat.cat/ca/curriculum/eso/curriculum-175-2022/ | t190 | adaptacio.js | No executada V148 | Assignar als lots V149–151 |
| https://xtec.gencat.cat/ca/curriculum/infantil/decret-21-2023/ | t5, t25 | adaptacio.js | No executada V148 | Assignar als lots V149–151 |
| https://xtec.gencat.cat/ca/curriculum/primaria/curriculum-175-2022/ | t25, t49 | adaptacio.js | No executada V148 | Assignar als lots V149–151 |
| https://xtec.gencat.cat/ca/curriculum/professionals/ |  | adaptacio.js | No executada V148 | Assignar als lots V149–151 |
| https://xtec.gencat.cat/web/.content/curriculum/CD_orientacions.pdf |  | correspondencies.html | No executada V148 | Assignar als lots V149–151 |
| https://yle.fi/a/20-10001426 | t49, t70, t386, t395 |  | No executada V148 | Assignar als lots V149–151 |
| https://yle.fi/a/20-10008405 | t395 |  | No executada V148 | Assignar als lots V149–151 |
| https://yle.fi/a/20-10009551 | t49, t70 |  | No executada V148 | Assignar als lots V149–151 |
| https://yle.fi/a/74-20062296 | t49, t70 |  | No executada V148 | Assignar als lots V149–151 |
| https://yle.fi/a/74-20068379 | t386 |  | No executada V148 | Assignar als lots V149–151 |
| https://yle.fi/a/74-20069158 | t49, t70 |  | No executada V148 | Assignar als lots V149–151 |

## Històric de les destinacions substituïdes i alternatives no incorporades

| URL | Estat | Evidència i decisió |
| --- | --- | --- |
| https://acsa.gencat.cat/ca/Publicacions/allergies-i-intoleracies/informacio-dallergens-en-els-establiments-de-restauracio/ | Indexat; obertura bloquejada | Cerca oficial: Informació d’al·lèrgens en els establiments de restauració. Obertura directa no accessible. Substituir a t510/t511 per https://acsa.gencat.cat/ca/seguretat-alimentaria/temes/etiquetatge/aliments-no-envasats |
| https://acsa.gencat.cat/ca/a-z/c/Contaminacio-encreuada | Bloquejat | Obertura directa no accessible. Substituir a t511 per https://acsa.gencat.cat/ca/seguretat-alimentaria/consells/generals/contaminacio-encreuada |
| https://acsa.gencat.cat/ca/detall/article/Informacio-sobre-allergies-i-intolerancies | Indexat; obertura bloquejada | Font candidata localitzada en cerca oficial, però obertura directa inaccessible. No incorporar; alternativa actual accessible. |
| https://aiexperiments.withgoogle.com/ai-duet | Retirada (V149) | Redirecció observada 302 a https://labs.google/; connexió final esgotada. Retirada de t390. Referència documental: repositori arxivat https://github.com/googlecreativelab/aiexperiments-ai-duet |
| https://aiexperiments.withgoogle.com/ai-duet/view/ | Retirada (V149) | Redirecció observada 302 a https://labs.google/; connexió final esgotada. Retirada de t390; activitat amb mostra documentada o simulació |
| https://learn.microsoft.com/copilot/edpfaq | Retirada (V149) | Redirecció amb HTTP 200 final a la visió general de Microsoft Copilot. Substituïda a t416 i t422 per https://learn.microsoft.com/en-us/copilot/plan/copilot-overview; els requisits d’accés continuen a la guia educativa |
| https://www.commonsense.org/education/two-truths/privacy | Retirada (V149) | Redirecció amb HTTP 200 final a https://www.commonsense.org/education/interactives/privacy. Retirada de t260 perquè ja hi consta l’avís de destí |

## Integritat i continuació

2 fitxes modificades (t510, t511), 765 intactes; JSON i sintaxi vàlids, 767 IDs i codis catalans únics, ordre, camps i metadades intactes, 898 referències de descriptors i 360 relacions recíproques. Les fitxes mantenen la simulació i la prohibició d'utilitzar respostes generades per informar clients reals. Sense prova de navegador, PDF o entorn sectorial. Resten fonts prioritàries no consultades en aquest lot (incloses àncores de la LPI) i s'han de recuperar a V150–151. INC-005, 020, 028, 029 i 038 segueixen parcials. Següent V149: recursos i eines educatives; continuar amb l'inventari actiu, sense reiniciar el recompte.

## Integritat i continuació de V149

4 fitxes modificades (t260, t390, t416 i t422), 763 intactes. 767 identificadors i codis catalans únics, ordre i metadades preservats, sintaxi i JSON vàlids, 898 referències a descriptors i 360 relacions recíproques. Les comprovacions d’enllaços pendents es reprenen en els lots V150–V151. Les proves interactives de les eines educatives continuen previstes a V152–V153.

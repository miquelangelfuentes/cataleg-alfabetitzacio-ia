# Auditoria transversal del catàleg

Base: e428a75af91ff9486f5387cd90d48d3be1ae49cf. Data: 10/12/2026. La revisió individual de les 767 entrades està completada, però no totes les verificacions. Es preserven els registres històrics de [VERIFICACIONS.md](VERIFICACIONS.md).

## Grups de treball

P1: riscos per a persones, dades, seguretat, permisos o compliment; P2: qualitat i verificació documental i tècnica. Cada registre V01–V77 té una assignació principal, sense excloure revisions creuades. Les prioritats són editorials, no jurídiques. Cap grup es considera tancat només per inventariar-lo.

| Grup | Prioritat | Àmbit | Registres principals |
| --- | --- | --- | --- |
| AT01 | P1 | Edats, privacitat, benestar i autorització | V04, V10, V11, V12, V27, V34, V49, V61, V64, V65, V66, V71 |
| AT02 | P1 | Eines i recursos educatius | V05, V06, V07, V08, V09, V13, V21, V23, V26, V33, V57 |
| AT03 | P1 | Normativa, autoria, música i transparència | V14, V15, V36, V37, V38, V43, V47, V48, V54, V55, V56, V63, V68, V69, V72, V74, V75, V76 |
| AT04 | P2 / P1 si risc físic | Evidències, càlculs i seguretat sectorial | V16, V17, V28, V29, V30, V31, V35, V39, V40, V44, V45, V46, V50, V51, V52, V53, V62, V73 |
| AT05 | P2 | Terminologia i fidelitat dels descriptors | V03, V32, V41, V42, V58, V59, V60, V70, V77 |
| AT06 | P2 | PDF, currículum i context cultural | V01, V02, V19, V22, V25 |
| AT07 | P1/P2 | Integritat tècnica, enllaços, agents i accessibilitat | V18, V20, V24, V67 |

## Primera passada

77 registres assignats una vegada. 198 URL HTTP(S) explícits diferents en camps de 268 fitxes: extracció per cadena, no prova d’accés ni resolució de redireccions. Exclou dominis sense protocol, HTML/JS d’interfície, registres i PDF; puntuació final retirada heurísticament. De 92 activitats d’ús directe inicials, t212, t254 i t291 reclassificades com a «Sense ús directe d’IA» perquè no requereixen una eina d’IA. Resten 89: ESO 32, BAT 29, FP 16, superior 12. La classificació no implica autorització.

XTEC consultat 10/12/2026: la nova guia encara figura com a disponible pròximament; recomanació d’autorització familiar entre 14 i 18 anys i exclusió d’ús directe autònom d’IA general per a menors de 14, amb el límit d’edat més restrictiu aplicable. Fonts: https://projectes.xtec.cat/ia/ i https://projectes.xtec.cat/digital/serveis-digitals/intelligencia-artificial/autoritzacio-us-ia/. Distingiu orientacions educatives, condicions contractuals i base jurídica. No s’ha revisat una guia nova encara no accessible.

## Activitats d’ús directe pendents de revalidació

| ID | Etapa | Títol | Format |
| --- | --- | --- | --- |
| t194 | ESO | Retroacció sobre l’estructura del text | L’alumne utilitza IA generativa |
| t196 | ESO | Transformació de gèneres textuals | L’alumne utilitza IA generativa |
| t197 | ESO | Simulació d’un debat amb IA | L’alumne utilitza IA generativa |
| t200 | ESO | Simulació de diàlegs en una llengua estrangera | L’alumne utilitza IA generativa |
| t201 | ESO | Expliqueu com heu fet servir la IA | L’alumne utilitza IA generativa |
| t209 | ESO | Comprendre el procés de resolució | L’alumne utilitza IA generativa |
| t210 | ESO | Detecció d’errors matemàtics | L’alumne utilitza IA generativa |
| t218 | ESO | Avaluem un classificador en diferents condicions | L’alumne utilitza serveis que ensenyen com funciona la IA |
| t225 | ESO | Explicacions de conceptes socials amb IA | L’alumne utilitza IA generativa |
| t227 | ESO | Els conceptes bàsics d’economia amb l’ajuda de la IA | L’alumne utilitza IA generativa |
| t230 | ESO | Una carta a través del temps | L’alumne utilitza IA generativa |
| t231 | ESO | Anàlisi d’una font històrica | L’alumne utilitza IA generativa |
| t232 | ESO | Un escenari històric contrafactual | L’alumne utilitza IA generativa |
| t235 | ESO | Un mateix esdeveniment des de diferents perspectives | L’alumne utilitza IA generativa |
| t239 | ESO | Projecte en grup: acord sobre el paper de la IA | L’alumne utilitza IA generativa |
| t250 | ESO | Idees per dissenyar un experiment | L’alumne utilitza IA generativa |
| t251 | ESO | Estratègies de resolució de problemes | L’alumne utilitza IA generativa |
| t259 | ESO | Anàlisi i aplicació d’estils artístics | L’alumne utilitza IA generativa |
| t279 | ESO | La IA com a suport a la ideació d’un producte artesanal | L’alumne utilitza IA generativa |
| t287 | ESO | Explicació i refactorització del codi | L’alumne utilitza IA generativa |
| t288 | ESO | Detecció i depuració d’errors de programació | L’alumne utilitza IA generativa |
| t304 | ESO | Traducció, consciència lingüística i veu pròpia | L’alumne utilitza IA generativa |
| t308 | ESO | El meu missatge i la retroacció de la IA | L’alumne utilitza IA generativa |
| t317 | ESO | Interpretació de dades d’activitat física | L’alumne utilitza IA generativa |
| t322 | ESO | Informació geoespacial i mapes amb l’ajuda de la IA | L’alumne utilitza IA generativa |
| t324 | ESO | Una recepta generada amb IA: com la podem comprovar? | L’alumne utilitza IA generativa |
| t330 | ESO | Resposta d’IA o informació oficial? Verificació dels requisits d’accés als estudis | L’alumne utilitza la resposta d’IA d’un motor de cerca |
| t334 | ESO | Dades, visualització i lectura crítica d’estadístiques | L’alumne utilitza IA generativa |
| t336 | ESO | Producció de continguts i paper de qui els avalua | L’alumne utilitza IA generativa |
| t338 | ESO | Indicacions, context i refinament iteratiu | L’alumne utilitza IA generativa |
| t339 | ESO | Dades, dades d’entrenament i estadístiques | L’alumne utilitza IA generativa |
| t340 | ESO | Projecte en grup i debat constructiu | L’alumne utilitza IA generativa |
| t354 | Batxillerat | Formulació multilingüe d’indicacions | L’estudiant utilitza IA generativa |
| t357 | Batxillerat | Posar a prova l’argumentació | L’estudiant utilitza IA generativa |
| t358 | Batxillerat | Anàlisi crítica dels gèneres textuals amb IA | L’estudiant utilitza IA generativa |
| t360 | Batxillerat | Visualització i interpretació de dades | L’estudiant utilitza IA generativa |
| t361 | Batxillerat | Anàlisi d’una resolució matemàtica generada amb IA | L’estudiant utilitza IA generativa |
| t363 | Batxillerat | Modelització matemàtica amb suport de la IA | L’estudiant utilitza IA generativa |
| t368 | Batxillerat | El Reglament europeu d’IA a la pràctica | L’estudiant utilitza IA generativa |
| t369 | Batxillerat | Geopolítica i competència internacional en IA | L’estudiant utilitza IA generativa |
| t371 | Batxillerat | Influència informativa i models de llenguatge | L’estudiant utilitza IA generativa |
| t376 | Batxillerat | Impactes ambientals dels centres de dades al llarg del cicle de vida | L’estudiant utilitza IA generativa |
| t378 | Batxillerat | Disseny experimental amb suport de la IA | L’estudiant utilitza IA generativa |
| t387 | Batxillerat | El procés creatiu i el paper de la IA | L’estudiant utilitza IA generativa |
| t390 | Batxillerat | Improvisació musical amb una persona i amb IA | L’estudiant utilitza IA generativa |
| t410 | Batxillerat | Introducció a les API dels models d’IA | L’estudiant utilitza IA generativa |
| t411 | Batxillerat | Programació assistida per IA | L’estudiant utilitza IA generativa |
| t416 | Batxillerat | Disseny i avaluació d’un assistent d’estudi | L’estudiant utilitza IA generativa |
| t420 | Batxillerat | Estratègies personals d’aprenentatge amb el suport de la IA | L’estudiant utilitza IA generativa |
| t422 | Batxillerat | Orientació acadèmica amb cercadors d’IA i verificació de fonts | L’estudiant utilitza IA generativa |
| t430 | Batxillerat | Visions del món i decisions de valor en els sistemes d’IA | L’estudiant utilitza IA generativa |
| t432 | Batxillerat | Traducció assistida per IA i desenvolupament de la competència lingüística | L’estudiant utilitza IA generativa |
| t434 | Batxillerat | Hän on lääkäri: el biaix de gènere en la traducció automàtica | L’estudiant utilitza IA generativa |
| t436 | Batxillerat | Una sol·licitud amb veu pròpia | L’estudiant utilitza IA generativa |
| t439 | Batxillerat | Avaluació crítica de les fonts d’informació sanitària | L’estudiant utilitza IA generativa |
| t442 | Batxillerat | Mesurament i interpretació de dades d’activitat física | L’estudiant utilitza IA generativa |
| t444 | Batxillerat | Dades climàtiques, models i incertesa | L’estudiant utilitza IA generativa |
| t445 | Batxillerat | Anàlisi de dades geoespacials amb suport d’IA | L’estudiant utilitza IA generativa |
| t448 | Batxillerat | Ètica de la IA i avaluació de l’argumentació | L’estudiant utilitza IA generativa |
| t452 | Batxillerat | Quan delego tasques cognitives a la IA? | L’estudiant utilitza IA generativa |
| t454 | Batxillerat | Posar a prova la fiabilitat d’un model generatiu de text | L’estudiant utilitza IA generativa |
| t459 | FP | La IA en les situacions comunicatives del sector professional | L’estudiant utilitza IA generativa |
| t460 | FP | Verificació de les fonts i de la informació generada per IA | L’estudiant utilitza IA generativa |
| t463 | FP | La IA en els càlculs del sector professional | L’estudiant utilitza IA generativa |
| t464 | FP | Tractament i presentació de dades en l’àmbit professional | L’estudiant utilitza IA generativa |
| t468 | FP | Cerca i verificació d’informació científica i tècnica amb IA | L’estudiant utilitza IA generativa |
| t469 | FP | Observació i mesurament amb el suport de la IA | L’estudiant utilitza IA generativa |
| t472 | FP | Avaluació de la informació i les fonts sobre qüestions socials | L’estudiant utilitza IA generativa |
| t475 | FP | IA en el mesurament i la investigació aplicada al sector professional | L’estudiant utilitza IA generativa |
| t479 | FP | IA en el treball creatiu i visual del sector professional | L’estudiant utilitza IA generativa |
| t483 | FP | Selecció d’eines d’IA en el flux de treball professional | L’estudiant utilitza IA generativa |
| t487 | FP | La IA com a suport a l’estudi i a l’aprenentatge professional | L’estudiant utilitza IA generativa |
| t494 | FP | L’eina i la indicació adequades per a cada tasca | L’estudiant utilitza IA generativa |
| t495 | FP | Verificar la informació abans d’utilitzar-la | L’estudiant utilitza IA generativa |
| t496 | FP | La IA com a suport a la ideació professional | L’estudiant utilitza IA generativa |
| t510 | FP | Disseny d’indicacions, proves i millora d’una eina d’IA del sector | L’estudiant utilitza IA generativa |
| t516 | FP | Primer un esborrany propi: la IA com a suport a la revisió | L’estudiant utilitza IA generativa |
| t523 | Superior | Cerca d’informació amb IA i límits del mètode | L’estudiant utilitza IA generativa |
| t524 | Superior | Formulació d’indicacions, context i elecció del mètode | L’estudiant utilitza IA generativa |
| t525 | Superior | La IA com a suport a l’argumentació crítica | L’estudiant utilitza IA generativa |
| t526 | Superior | La IA en un projecte de recerca | L’estudiant utilitza IA generativa |
| t529 | Superior | Anàlisi de dades i documentació del mètode | L’estudiant utilitza IA generativa |
| t535 | Superior | Aprenentatge automàtic i cicle de vida de les dades a la pràctica | L’estudiant utilitza IA generativa |
| t537 | Superior | Cerca d’informació i selecció d’eines en la recerca | L’estudiant utilitza IA generativa |
| t538 | Superior | La IA en un flux de treball o projecte | L’estudiant utilitza IA generativa |
| t542 | Superior | Anàlisi de dades, impacte ambiental i drets d’autor | L’estudiant utilitza IA generativa |
| t545 | Superior | De qui és el pensament? La IA i el desenvolupament de l’expertesa pròpia | L’estudiant utilitza IA generativa |
| t553 | Superior | Poseu a prova la vostra pregunta de recerca | L’estudiant utilitza IA generativa |
| t555 | Superior | Per què el model respon amb tanta seguretat? | L’estudiant utilitza IA generativa |

## Inventari inicial d’URL dels camps

Estat inicial: pendent de revalidació en aquesta fase. L’evidència prèvia es conserva als registres. Cal diferenciar accés, redirecció, lectura, prova funcional i condicions; bloqueig no equival a enllaç trencat.

| URL | Fitxes |
| --- | --- |
| https://aclanthology.org/2023.emnlp-main.330/ | t555 |
| https://acsa.gencat.cat/ca/a-z/c/Contaminacio-encreuada | t511 |
| https://acsa.gencat.cat/ca/detall/article/Contaminacio-creuada | t324 |
| https://acsa.gencat.cat/ca/Publicacions/allergies-i-intoleracies/informacio-dallergens-en-els-establiments-de-restauracio/ | t511 |
| https://acsa.gencat.cat/ca/Publicacions/guies-i-documents-de-bones-practiques/guies-practiques-correctes-higiene/gestio-dels-allergens-i-el-gluten/ | t510 |
| https://acsa.gencat.cat/ca/seguretat-alimentaria/consells/generals/quatre-normes | t324 |
| https://afersreligiosos.gencat.cat/ca/diversitat-religiosa/calendari-i-festes/calendari-de-festes-religioses/ | t298, t299 |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3 | t353, t368, t373, t550, t552 |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111 | t402 |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113 | t353, t513, t549 |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113?full=1 | t368, t550 |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26 | t513 |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4 | t512, t513 |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5 | t241, t353, t513 |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 | t241, t401, t512, t513, t550 |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50?full=1 | t352, t353, t384, t402 |
| https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-6 | t353, t368, t549, t550, t551 |
| https://artsandculture.google.com/experiment/blob-opera/AAHWrq360NcGbw | t121, t122 |
| https://arxiv.org/abs/2203.02155 | t415 |
| https://arxiv.org/abs/2508.15734 | t301 |
| https://blog.google/innovation-and-ai/products/teachable-machine/ | t66, t67, t156, t157, t218, t267, t268 |
| https://canalsalut.gencat.cat/ca/salut-a-z/s/son/consells-recomanacions/ | t439 |
| https://canalsalut.gencat.cat/ca/salut-a-z/s/son/index.html | t439 |
| https://canalsalut.gencat.cat/ca/vida-saludable/activitat-fisica/quanta-per-gaudir/index.html | t319, t320 |
| https://canalsalut.gencat.cat/ca/vida-saludable/salut-mental/quan-com-demanar-ajuda | t314, t315 |
| https://canalsalut.gencat.cat/ca/vida-saludable/salut-mental/quan-com-demanar-ajuda/ | t419, t488 |
| https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html | t456 |
| https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html | t417 |
| https://classroom.gen-ai.fi/ | t199, t237, t292, t325, t371 |
| https://clientebancario.bde.es/pcb/es/blog/te-pueden-enganar-con-una-voz-conocida-asi-funcionan-las-estafas-con-clonacion-de-voz.html | t348 |
| https://climate.copernicus.eu/ | t444 |
| https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference?hl=en | t212 |
| https://coco.build/ | t362 |
| https://coco.build/privacy-terms | t362 |
| https://coco.build/terms-of-use | t362 |
| https://code.org/en-US/artificial-intelligence | t289, t499 |
| https://code.org/en-US/privacy | t289, t499 |
| https://code.org/en-US/terms-of-service | t289, t499 |
| https://creativecommons.org/share-your-work/cclicenses/ | t405 |
| https://dayofai.org/terms-of-use | t409 |
| https://digital-strategy.ec.europa.eu/en/faqs/navigating-ai-act | t241 |
| https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act | t384 |
| https://digital-strategy.ec.europa.eu/en/library/ai-continent-action-plan | t369 |
| https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content | t384, t401, t402 |
| https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations | t352 |
| https://dlc.iec.cat/ | t205, t305, t306 |
| https://doi.org/ | t547, t548 |
| https://doi.org/10.1007/s40979-023-00146-z | t547, t548 |
| https://doi.org/10.1016/j.patter.2023.100779 | t548 |
| https://doi.org/10.1016/S2589-7500(21)00252-1 | t252, t253 |
| https://doi.org/10.1038/s41586-023-06735-9 | t379 |
| https://doi.org/10.1073/pnas.2422633122 | t546 |
| https://doi.org/10.1126/science.aax2342 | t531 |
| https://doi.org/10.1145/3744238 | t555 |
| https://doi.org/10.3390/soc15010006 | t546 |
| https://doi.org/10.3390/soc15090252 | t546 |
| https://duck.ai/ | t161 |
| https://duckduckgo.com/duckai/privacy-terms | t6, t7, t8, t10, t15, t16, t18, t26, t27, t31, t32, t33, t39, t41, t42, t61, t62, t74, t75, t76, t77, t83, t90, t91, t92, t101, t144, t160, t161, t162, t163, t166, t169, t173, t179, t224, t226, t229, t248, t249, t356, t410, t430, t432, t439, t442, t444, t445, t448, t459, t460, t463, t464, t468, t469, t472, t475, t479, t483, t487, t494, t495, t496, t507 |
| https://esco.ec.europa.eu/ | t208, t327, t328 |
| https://eur-lex.europa.eu/eli/reg/2011/1169/oj | t510 |
| https://eur-lex.europa.eu/eli/reg/2016/679/ | t440 |
| https://eur-lex.europa.eu/eli/reg/2016/679/oj | t373, t471, t497, t549, t550, t551, t552 |
| https://eur-lex.europa.eu/eli/reg/2024/1689 | t191, t202, t240, t241, t256, t261, t352, t381, t471, t479, t480, t498, t501, t508, t512, t513, t532, t542, t549, t551 |
| https://eur-lex.europa.eu/eli/reg/2026/1744/oj | t512, t513 |
| https://european-research-area.ec.europa.eu/node/19027 | t526, t528 |
| https://experience-ai.org/en/units/ai-safety-11-14/lessons/10 | t249 |
| https://faktabaari.fi/edu/oppaat/ | t349 |
| https://faktabaari.fi/edu/voiko-olla-totta-tehtavapaketti-faktantarkistuksesta-ja-lahdekritiikista/ | t193, t195, t224, t233, t234 |
| https://faktabaari.fi/images/ai_literacy_task_bank_en_2026-12.pdf | t366 |
| https://finland.fi/han/article/ | t435 |
| https://gen-ai.fi/en/materials/somekone-unit | t237, t292, t325, t345, t371 |
| https://gen-ai.fi/en/tools/bm | t342 |
| https://genai.owasp.org/llmrisk/llm01-prompt-injection/ | t456 |
| https://generation-ai-stn.fi/en/current-affairs/first-application-developed-in-the-project-genai-teachable-machine/ | t406 |
| https://ib3.org/ | t152 |
| https://images.google.com/ | t186 |
| https://lm.gen-ai.fi/ | t56, t198, t199, t205, t211, t214, t242, t337, t362, t413 |
| https://magenta.withgoogle.com/demos/web/ | t391 |
| https://misinforeview.hks.harvard.edu/article/llms-grooming-or-data-voids-llm-powered-chatbot-references-to-kremlin-disinformation-reflect-information-gaps-not-manipulation/ | t229 |
| https://mitscratch.freshdesk.com/en/support/solutions/articles/4000219182-scratch-terms-of-service | t288, t289, t411 |
| https://mitscratch.freshdesk.com/en/support/solutions/articles/4000219339-privacy-policy | t288, t289, t411 |
| https://new.gen-ai.fi/en/materials/classifier-lesson-3-4 | t115, t125, t267, t268 |
| https://new.gen-ai.fi/en/tools/lm | t242, t362 |
| https://new.gen-ai.fi/en/tools/somekone | t237 |
| https://new.gen-ai.fi/en/tools/tm | t289, t290 |
| https://newsroom-deezer.com/2026/04/ai-generated-tracks-represent-44-of-new-uploaded-music/ | t277, t383 |
| https://newsroom-deezer.com/2026/07/ai-music-exceeds-50-percent-daily-uploads-deezer/ | t383 |
| https://observatoritreball.gencat.cat/ | t472 |
| https://opintopolku.fi/ | t422 |
| https://peli.faktabaari.fi/en | t185, t186, t260, t386 |
| https://pmc.ncbi.nlm.nih.gov/articles/PMC13214042/ | t344 |
| https://policies.google.com/privacy | t121, t122, t145, t146, t185, t186 |
| https://policies.google.com/terms | t121, t122, t145, t146, t185, t186 |
| https://preinscripcio.gencat.cat/ca/inici/ | t330, t331 |
| https://projectes.xtec.cat/ia/ | t194, t196, t197, t200, t201, t205, t209, t210, t211, t212, t225, t227, t230, t231, t232, t235, t239, t279, t280, t287, t288, t291, t304, t308, t317, t340 |
| https://projectes.xtec.cat/ia/orientacions-per-lus-de-la-ia-en-educacio/ | t250, t251, t254 |
| https://pubmed.ncbi.nlm.nih.gov/31649194/ | t377 |
| https://pubmed.ncbi.nlm.nih.gov/40560616/ | t545 |
| https://pubmed.ncbi.nlm.nih.gov/40833419/ | t546 |
| https://search.google/ways-to-search/lens/ | t185, t186 |
| https://serveiocupacio.gencat.cat/ | t208, t327, t328 |
| https://somekone.gen-ai.fi/ | t79, t187, t199, t237, t292, t325, t371 |
| https://somekone.gen-ai.fi/about | t79, t187, t199, t237, t292, t325, t345 |
| https://spoof.gen-ai.fi/ | t79, t180, t199 |
| https://studio.code.org/courses/oceans/units/1 | t289 |
| https://studio.code.org/s/oceans/lessons/1/ | t499 |
| https://studyinfo.fi/ | t423 |
| https://support.google.com/accounts/answer/1350409 | t145, t146, t185, t186 |
| https://support.google.com/gemini/answer/15146780 | t416 |
| https://support.google.com/translate/answer/6142468 | t146 |
| https://teachablemachine.withgoogle.com/ | t66, t67, t114, t124, t125, t156, t157, t218, t267 |
| https://tenk.fi/en/research-integrity-ri | t548 |
| https://tic.termcat.cat/ca/actualitat/noticies/catala-incorpora-nous-termes-la-ia | t413 |
| https://tm.gen-ai.fi/ | t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t218, t267, t268, t289, t290, t406 |
| https://tm.gen-ai.fi/about | t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t267, t268, t289, t290, t405, t406 |
| https://translate.google.com/ | t145, t146 |
| https://triaeducativa.gencat.cat/ca/ | t5, t25, t49, t70, t151, t330, t331, t422 |
| https://universitats.gencat.cat/ca/preinscripcions/ | t423 |
| https://universitats.gencat.cat/ca/preinscripcions/ponderacions/ | t423 |
| https://www.3cat.cat/ | t152 |
| https://www.aepd.es/areas-de-actuacion/salud/tus-derechos-en-relacion-con-tus-datos-de-salud | t440 |
| https://www.aiunplugged.org/ | t59, t136 |
| https://www.apdcat.cat/ | t5, t25, t49, t70, t151, t191, t202, t240, t256, t261, t291, t330, t352, t381, t471, t479, t480, t512, t532, t537, t542, t550, t551 |
| https://www.apdcat.cat/ca/actualitat/noticies/2026/DecalegEdu | t484 |
| https://www.apdcat.cat/ca/organitzacions/obligacions-quan-es-tracten-dades/elaborar-una-avaluacio-d-impacte-de-proteccio-de-dades | t549 |
| https://www.apdcat.cat/ca/organitzacions/obligacions-quan-es-tracten-dades/notificar-les-violacions-de-seguretat-de-les-dades-personals | t425, t426 |
| https://www.apdcat.cat/ca/recursos/guies-de-proteccio-de-dades/guies-de-l-apdcat | t484 |
| https://www.apuntmedia.es/ | t152 |
| https://www.bde.es/ | t225 |
| https://www.bm-reims.fr/Default/doc/SYRACUSE/697769/wassolon-percussions-malinke-mamady-keita-sewa-kan | t395 |
| https://www.boe.es/ | t472 |
| https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292 | t502 |
| https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930 | t191, t192, t202, t240, t256, t257, t261, t262, t352, t381, t479, t480, t512, t516, t532, t542 |
| https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a5 | t191, t202 |
| https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430#a64 | t471 |
| https://www.cac.cat/educac | t386 |
| https://www.cambridge.org/elt/blog/2020/11/16/singular-they-teaching-a-changing-language/ | t435 |
| https://www.commonsense.org/education/interactives/privacy | t260 |
| https://www.commonsense.org/games/two-truths-and-ai | t260 |
| https://www.copyright.gov/ai/ | t192 |
| https://www.doi.org/ | t547 |
| https://www.ebi.ac.uk/about/news//alphafold-wins-nobel-prize-chemistry-2024/ | t379 |
| https://www.elementsofai.com/ | t491 |
| https://www.elementsofai.com/es | t491 |
| https://www.elementsofai.com/es/ | t519 |
| https://www.elementsofai.com/faq/privacy-policy | t491, t519 |
| https://www.elementsofai.com/faq/terms-and-conditions | t491, t519 |
| https://www.faktabaari.fi/edu/ | t186 |
| https://www.faktabaari.fi/edu/oppimateriaalit/ | t185, t260 |
| https://www.gema.de/de/w/grundsatzurteil-gema-gegen-openai | t383 |
| https://www.gen-ai.fi/en | t25, t28, t40, t56, t59, t78, t114, t124, t136, t137, t180, t187, t198, t199, t205, t211, t214, t237, t242, t267, t289, t290, t292, t325, t337, t342, t343, t345, t354, t362, t371, t405, t454 |
| https://www.gen-ai.fi/en/privacy | t79, t198, t199, t205, t211, t214, t289, t290 |
| https://www.gen-ai.fi/en/tools/bm | t79, t180, t199, t454 |
| https://www.gen-ai.fi/en/tools/lm | t56, t198, t199, t205, t211, t214, t215, t337, t343, t354, t413 |
| https://www.gen-ai.fi/en/tools/profiling-game | t199 |
| https://www.gen-ai.fi/en/tools/somekone | t79, t187, t199 |
| https://www.gen-ai.fi/en/tools/tm | t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t219, t267, t268, t405, t406 |
| https://www.gesetze-bayern.de/Content/Document/Y-300-Z-BECKRS-B-2026-N-17961 | t384, t397, t398, t399 |
| https://www.icgc.cat/ | t167, t322 |
| https://www.icgc.cat/ca/Eines-i-visors/Visors/VISSIR | t445 |
| https://www.idescat.cat/ | t225, t227, t322, t334, t335, t472 |
| https://www.idescat.cat/emex/ | t445 |
| https://www.iea.org/reports/energy-and-ai | t81, t85, t212, t254, t300, t376, t467, t477, t533 |
| https://www.iea.org/reports/energy-and-ai/executive-summary | t213, t301 |
| https://www.iea.org/reports/key-questions-on-energy-and-ai | t212, t213, t254, t376, t533 |
| https://www.iea.org/reports/powering-artificial-intelligence | t376, t467 |
| https://www.iea.org/reports/powering-artificial-intelligence/ | t254, t477, t533 |
| https://www.ilo.org/publications/impact-genai-jobs-productivity-and-work-organization-review-empirical | t473 |
| https://www.ilo.org/publications/workers%E2%80%99-exposure-ai-what-indicators-tell-us-%E2%80%93-and-what-they-don%E2%80%99t | t473 |
| https://www.ine.es/ | t227 |
| https://www.innokas.fi/ | t5, t25 |
| https://www.investing.com/news/stock-market-news/universal-music-settles-copyright-dispute-with-ai-firm-udio-4317802 | t383 |
| https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-4/ | t444 |
| https://www.isof.se/utforska/kunskapsbanker/lar-dig-mer-om-arets-namn-och-handelser/handelser/internationella-kvinnodagen | t435 |
| https://www.itu.int/itu-d/reports/statistics/2026/10/13/ff26-internet-use/ | t238 |
| https://www.meteo.cat/ | t322 |
| https://www.meteo.cat/wpweb/climatologia/canvi-climatic-i-evolucio-futura-del-clima/les-projeccions-de-canvi-climatic/ | t444 |
| https://www.microsoft.com/en-us/copilot/termsofuse | t416, t422 |
| https://www.nature.com/articles/s41586-024-07566-y | t415 |
| https://www.newsguardtech.com/special-reports/moscow-based-global-news-network-infected-western-artificial-intelligence-russian-propaganda/ | t229 |
| https://www.oecd.org/en/publications/measuring-the-environmental-impacts-of-artificial-intelligence-compute-and-applications_7babf571-en.html | t533 |
| https://www.perplexity.ai/en-GB/hub/legal/terms-of-service | t422 |
| https://www.perplexity.ai/es/hub/legal/terms-of-service-prior-2026-01-23 | t422 |
| https://www.rte.ie/news/business/2018/1010/1002144-amazon-ai-bias/ | t236 |
| https://www.sgae.es/ | t131 |
| https://www.studyinfinland.fi/admissions | t423 |
| https://www.temps.fi/en/2021/02/18/teppana-janis-album-release-feb-28-2021/ | t395 |
| https://www.teosto.fi/en/ai-category-of-rights/ | t384, t403, t405, t406 |
| https://www.teosto.fi/en/licences/use-of-music-in-artificial-intelligence-and-reservation-of-text-and-data-mining-for-commercial-purposes/ | t403 |
| https://www.termcat.cat/ca/diccionaris-en-linia/347 | t413, t494 |
| https://www.termcat.cat/Thor/files/diccionaris/intelligenciaartificial.html | t195, t499, t515 |
| https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence | t297 |
| https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_ddf_doc_20250128_antiqua-et-nova_en.html | t297 |
| https://www.wipo.int/wipolex/en/text/600716 | t384, t397, t399 |
| https://www.wmg.com/news/warner-music-group-and-suno-forge-groundbreaking-partnership | t383 |
| https://www.yvtltk.fi/en/decisions/multiple-discrimination-in-the-assessment-of-creditworthiness/ | t373, t374 |
| https://yle.fi/a/20-10008405 | t395 |
| https://yle.fi/oppiminen | t49, t70 |

## Punt de represa

AT01: 32 activitats ESO d’ús directe; revisar modalitat, edat, requisits d’accés, dades, supervisió, autorització i alternativa. Reobrir V04 quan la nova guia sigui accessible. Actualitzar els registres amb les evidències i els límits de cada verificació.

## AT01 — Seguiment, lot ESO 1 (V79)

Base inicial: 32 fitxes ESO. Revisades 8/32; resten 24. T201 passa a sense ús directe; el total actual etiquetat és 88 (ESO 31, BAT 29, FP 16, SUP 12). La taula anterior és l’inventari inicial, no una llista actualitzada dinàmicament. Els URL nous d’autoritzacions XTEC i de documentació GenAI s’incorporaran al recompte en la passada de regeneració d’inventari.

| ID | Resultat de la revisió | Estat |
| --- | --- | --- |
| t194 | Retroacció textual; textos no identificables i alternativa fictícia | Pauta revisada; servei concret pendent |
| t196 | Transformació de gèneres; textos ficticis o amb permisos | Pauta revisada; servei concret pendent |
| t197 | Debat; tema escolar i cap informació sensible | Pauta revisada; servei concret pendent |
| t200 | Diàleg; no cal veu ni enregistraments | Pauta revisada; servei concret pendent |
| t201 | Declaració d’ús; no requereix accés a IA | Reclassificada |
| t209 | Pistes matemàtiques; alternativa impresa | Pauta revisada; servei concret pendent |
| t210 | Errors matemàtics; docent opera l’eina al primer cicle | Pauta revisada; servei concret pendent |
| t218 | Classificador educatiu; Google i GenAI, modalitat local | Documentació parcial; edat i prova pendents |

Punt de represa actual: t225, següent activitat ESO d’ús directe. No es considera completada la validació contractual o funcional de cap servei.

## AT01 — Seguiment, lot ESO 2 (V80)

Revisades 16/32 fitxes inicials d’ESO; resten 16. Total actual etiquetat d’ús directe: 88. Cap reclassificació en aquest lot. Les vuit activitats permeten l’ús directe condicionat amb alternatives equivalents.

| ID | Resultat de la revisió | Estat |
| --- | --- | --- |
| t225 | Conceptes socials, sense opinions polítiques personals | Pauta revisada; servei concret pendent |
| t227 | Economia, dades agregades o fictícies | Pauta revisada; servei concret pendent |
| t230 | Recreacions històriques, sense cartes privades | Pauta revisada; servei concret pendent |
| t231 | Fonts i permisos de reutilització | Pauta revisada; servei i drets concrets pendents |
| t232 | Contrafactuals i alternatives entre iguals | Pauta revisada; servei concret pendent |
| t235 | Perspectives documentades, sense perfilatge ni dades sensibles | Pauta revisada; servei concret pendent |
| t239 | Permisos individuals, participació i avaluació equivalent | Pauta revisada; servei concret pendent |
| t250 | Disseny experimental sense execució obligatòria | Pauta revisada; servei i validació de seguretat pendents |

Punt de represa actual: t251. La guia XTEC nova segueix pendent de presentació en les pàgines consultades. Cap validació contractual o funcional de servei concret.

## AT01 — Seguiment, lot ESO 3 (V81)

Revisades 24/32 fitxes inicials d’ESO; resten 8. Total actual etiquetat d’ús directe: 88. Cap reclassificació en aquest lot. Les vuit activitats permeten l’ús directe condicionat amb alternatives equivalents.

| ID | Resultat de la revisió | Estat |
| --- | --- | --- |
| t251 | Enunciats no identificables i pistes equivalents | Pauta revisada; servei concret pendent |
| t259 | Permisos sobre obres, descripcions textuals, sense càrrega d’imatges necessària | Pauta revisada; drets i servei pendents |
| t279 | Materials genèrics, seguretat de fabricació | Pauta revisada; validació docent pendent |
| t287 | Codi didàctic, secrets exclosos, proves aïllades | Pauta revisada; entorn i servei pendents |
| t288 | Separació assistent/entorn, Scratch local i condicions pròpies | Documents oficials contrastats; prova pendent |
| t304 | Traducció de textos ficticis, permisos i matisos | Pauta revisada; servei concret pendent |
| t308 | Missatges ficticis i retroacció equivalent | Pauta revisada; servei concret pendent |
| t317 | Exclusivament dades inventades, sense registres de dispositius personals | Pauta revisada; servei concret pendent |

Punt de represa actual: t322. Nova guia XTEC encara anunciada com a disponible pròximament. No s’ha fet prova funcional ni autorització jurídica.

## AT01 — Seguiment, lot ESO 4 (V82)

Revisades 32/32 fitxes de l’inventari inicial ESO. Finalitzada la passada editorial AT01 d’ESO, no la verificació contractual o funcional. Es manté el total de 88 activitats etiquetades d’ús directe (31 ESO, 29 BAT, 16 FP, 12 superior). Cobertura global de l’inventari inicial: 32/89; resten 57.

| ID | Resultat de la revisió | Estat |
| --- | --- | --- |
| t322 | Dades territorials agregades, sense geolocalització personal | Portals oficials accessibles; servei pendent |
| t324 | Revisió documental, al·lèrgens i contacte encreuat; ruta ACSA alternativa | Fonts contrastades; seguretat de preparació no validada |
| t330 | Perfil fictici, cercador sense compte no equival a accés autoritzat | Portals oficials accessibles; cercador pendent |
| t334 | Dades agregades i risc d’identificació per combinació | Pauta revisada; servei pendent |
| t336 | Contingut fictici, reflexió a l’aula i publicació no necessària | Pauta revisada; servei pendent |
| t338 | Context inventat i comparació de respostes preparades | Pauta revisada; servei pendent |
| t339 | Distinció consulta/entrenament; dades no identificables | Pauta revisada; servei pendent |
| t340 | Permisos individuals, cap cessió de credencials, alternativa equivalent | Pauta revisada; servei pendent |

Punt de represa actual: AT01 batxillerat, t354. Resten 29 activitats BAT, 16 FP i 12 superior. Les incidències V04–V07 i altres verificacions específiques continuen obertes segons el registre.

## AT01 — Seguiment, lot BAT 1 (V83)

Revisades 8/29 fitxes de l’inventari inicial BAT; resten 21. AT01 global: 40/89; resten 49. Total actual etiquetat d’ús directe: 88. Cap reclassificació en aquest lot. Pauta diferenciada per edat, inclòs alumnat major d’edat.

| ID | Resultat de la revisió | Estat |
| --- | --- | --- |
| t354 | Corpus amb permisos, privacitat del portal i processament local diferenciats | Documentació general llegida; avís individual i prova pendents |
| t357 | Assaig no identificable, autoria i retroacció equivalent | Pauta revisada; servei pendent |
| t358 | Gèneres simulats sense publicació ni comptes socials | Pauta revisada; servei pendent |
| t360 | Dades agregades i codi revisat en entorn aïllat | Pauta revisada; servei i prova pendents |
| t361 | Resolució no identificable i avaluació humana | Pauta revisada; codi curricular MAIG 1 pendent |
| t363 | Costos ficticis, sense dades financeres familiars | Pauta revisada; servei pendent |
| t368 | Simulació jurídica, sense expedients ni desplegament | Calendari article 113 contrastat; validació jurídica pendent |
| t369 | Documents públics, sense perfilatge ideològic | Portal europeu accessible; documents internacionals particulars pendents |

Punt de represa actual: t371. No es considera completada la validació funcional o contractual de les eines.

## AT01 — Seguiment, lot BAT 2 (V84)

Revisades 16/29 fitxes de l’inventari inicial BAT; resten 13. AT01 global: 48/89; resten 41. T371 i t410 reclassificades com a sense ús directe d’IA perquè l’activitat principal ja es resol amb textos o peticions simulades. Total actual etiquetat d’ús directe: 86 (ESO 31, BAT 27, FP 16, superior 12). Inventari inicial conservat com a denominador.

| ID | Resultat de la revisió | Estat |
| --- | --- | --- |
| t371 | Simulacions, perfils ficticis; sense ús directe d’IA | Reclassificada; avisos individuals i prova pendents |
| t376 | Fonts i dades agregades, organització opcional | Pauta revisada; metodologia i bibliografia pendents |
| t378 | Disseny experimental sense execució obligatòria | Pauta revisada; validació de seguretat pendent |
| t387 | Autoria musical i protecció de veu i enregistraments | Pauta revisada; permisos i servei pendents |
| t390 | AI Duet, entrada per notes i alternativa equivalent | Documentació oficial accessible; aplicació no comprovada |
| t410 | API simulada, sense claus ni crides necessàries | Reclassificada; Duck.ai contrastat |
| t411 | Codi aïllat, condicions separades de Scratch i ML for Kids | Scratch contrastat parcialment; avís ML for Kids pendent |
| t416 | Assistents privats, calendari Gems/skills i modalitats Copilot | Documentació oficial contrastada; permisos institucionals i prova pendents |

Punt de represa actual: t420. No es considera completada la validació funcional, jurídica o contractual.

## AT01 — Seguiment, lot BAT 3 (V85)

Revisades 24/29 fitxes de l’inventari inicial BAT; resten 5. AT01 global: 56/89; resten 33. Total actual etiquetat d’ús directe: 86. Sense reclassificacions en aquest lot.

| ID | Resultat de la revisió | Estat |
| --- | --- | --- |
| t420 | Metacognició sense perfils ni diagnòstics; comparació no causal | Pauta revisada; servei pendent |
| t422 | Perplexity i Copilot, ponderacions oficials, sense tràmits automatitzats | Documentació contrastada; contractes institucionals pendents |
| t430 | Conviccions personals protegides i perspectives documentades | Duck.ai contrastat; servei concret pendent |
| t432 | Traducció de textos ficticis, autoria i transferència | Pauta revisada; servei pendent |
| t434 | Biaix de gènere amb frases inventades, no perfilatge | Pauta revisada; traductors i models pendents |
| t436 | Candidatures simulades, no càrrega ni enviament de currículums | Pauta revisada; servei pendent |
| t439 | Alfabetització sanitària sense dades de salut ni assessorament clínic | Duck.ai i Canal Salut contrastats parcialment; no es prescriu Duck.ai |
| t442 | Dades d’activitat física exclusivament fictícies | Pauta revisada; servei pendent |

Punt de represa actual: t444. Resten 5 BAT, 16 FP i 12 superior. No es considera completada la validació funcional, jurídica o contractual.

## AT01 — Seguiment, lot BAT 4 (V86)

Revisades 29/29 fitxes de l’inventari inicial BAT. Finalitzada la passada editorial AT01 de batxillerat, no la verificació contractual o funcional. AT01 global: 61/89; resten 28 (FP 16, superior 12). Total actual etiquetat d’ús directe: 86 (ESO 31, BAT 27, FP 16, superior 12). Sense reclassificacions en aquest lot.

| ID | Resultat de la revisió | Estat |
| --- | --- | --- |
| t444 | Fonts climàtiques, permisos i interpretació d’incertesa | Meteocat i Copernicus accessibles; IPCC no accessible a l’eina |
| t445 | Dades agregades i geolocalització no necessària | Idescat i documentació VISSIR 4 accessibles; visor no provat |
| t448 | Argumentació sense perfilatge ni conviccions identificables | Pauta revisada; servei pendent |
| t452 | Registre institucional i límits causals | Pauta revisada; servei pendent |
| t454 | Proves innòcues i documentació Breakable Machine | Fitxa oficial accessible; avís individual, càmera i prova pendents |

Punt de represa actual: AT01 formació professional, t459. Resten 16 activitats FP i 12 superior. Es mantenen obertes les verificacions específiques no resoltes.

## AT01 — Seguiment, lot FP 1 (V87)

Revisades 8/16 fitxes de l’inventari inicial FP; resten 8. AT01 global: 69/89; resten 20 (FP 8, superior 12). Total actual etiquetat d’ús directe: 86. Cap reclassificació en aquest lot. Pauta d’edat diferenciada i confidencialitat del context laboral.

| ID | Resultat de la revisió | Estat |
| --- | --- | --- |
| t459 | Comunicacions i candidatures simulades | Pauta revisada; servei pendent |
| t460 | Fonts tècniques i normativa, sense incidents identificables | Pauta revisada; servei pendent |
| t463 | Càlculs ficticis i comprovació independent | Pauta revisada; seguretat sectorial pendent |
| t464 | Dades sintètiques i codi revisat | Pauta revisada; servei pendent |
| t468 | Fitxes de dades de seguretat i documentació INSST | Font consultada; producte i procediment particulars pendents |
| t469 | Mesures fictícies, sense registres professionals | Pauta revisada; servei pendent |
| t472 | Dades agregades i no perfilatge laboral | Portals oficials accessibles; servei pendent |
| t475 | Mesures fictícies i decisions de qualitat simulades | Pauta revisada; servei pendent |

Punt de represa actual: t479. No es considera completada la validació funcional, jurídica, contractual o sectorial.

## AT01 — Seguiment, lot FP 2 (V88)

Revisades 16/16 fitxes de l’inventari inicial FP. Finalitzada la passada editorial AT01 de FP, no la verificació contractual o funcional. AT01 global: 77/89; resten 12 (superior). Total actual etiquetat d’ús directe: 86. Cap reclassificació en aquest lot.

| ID | Resultat de la revisió | Estat |
| --- | --- | --- |
| t479 | Drets contractuals i autoria, encàrrecs ficticis | Duck.ai i LPI contrastats; drets particulars pendents |
| t483 | Modalitat i permisos institucionals, sense connexions externes | Notícia del decàleg APDCAT consultada; contractes pendents |
| t487 | Registres d’aprenentatge protegits, límits causals | Pauta revisada; servei pendent |
| t494 | Selecció d’eines i condicions de la modalitat | Pauta revisada; servei pendent |
| t495 | Verificació independent de documentació i dades | Pauta revisada; servei pendent |
| t496 | Ideació sense secrets empresarials | Pauta revisada; servei pendent |
| t510 | Al·lèrgens, proves fictícies i ruta ACSA actualitzada | Fonts indexades; accés directe no verificat |
| t516 | Autoria, transparència i retroacció equivalent | LPI i article 50 contrastats; validació jurídica pendent |

Punt de represa actual: AT01 estudis superiors, t523. Resten 12 activitats. Les verificacions específiques continuen obertes segons el registre.

## AT01 — Seguiment, lot superior 1 (V89)

Revisades 6/12 fitxes de l’inventari inicial d’estudis superiors; resten 6. AT01 global: 83/89; resten 6. Total actual etiquetat d’ús directe: 86. Sense reclassificacions. Pauta específica d’estudis superiors, sense extrapolar el règim d’autoritzacions XTEC; edat, normes institucionals i garanties de recerca.

| ID | Resultat de la revisió | Estat |
| --- | --- | --- |
| t523 | Cerca científica sense dades identificables, límits metodològics | Pauta revisada; servei pendent |
| t524 | Context no confidencial, documentació de proves | Pauta revisada; servei pendent |
| t525 | Argumentació pròpia, protecció de manuscrits i revisió entre iguals | Pauta revisada; servei pendent |
| t526 | Orientacions ERA quarta edició, octubre 2026; permisos i agents | Recomanacions contrastades parcialment; validació institucional pendent |
| t529 | Dades anonimitzades/sintètiques, codi i originals | Distinció anonimització/pseudonimització contrastada; conjunt concret pendent |
| t535 | Entrenament, validació i prova; procedència i llicències | Pauta revisada; model i conjunt concrets pendents |

Punt de represa actual: t537. No es considera completada la validació funcional, jurídica, contractual ni ètica de projectes particulars.

## AT01 — Seguiment, lot superior 2 (V90)

Revisades 12/12 fitxes de l’inventari inicial d’estudis superiors. AT01 global: 89/89 (100 % de la passada editorial). Total actual etiquetat d’ús directe: 86. Sense reclassificacions en aquest lot. Pauta específica d’estudis superiors incorporada.

| ID | Resultat de la revisió | Estat |
| --- | --- | --- |
| t537 | Condicions de la modalitat i seguretat de la informació | Pauta revisada; servei pendent |
| t538 | Permisos per fase, agents i integracions | Orientacions ERA contrastades; flux concret pendent |
| t542 | Permisos de dades, difusió no necessària, verificació local | Fonts generals accessibles; llicències particulars pendents |
| t545 | Registres d’aprenentatge i límits causals; correcció Bastani | Resum i metadades verificats; text de l’errata pendent |
| t553 | Confidencialitat de propostes i revisió per parells | Pauta revisada; servei pendent |
| t555 | Confiança expressada, exactitud i calibratge | Resums i metadades contrastats; textos íntegres pendents |

## AT01 — Balanç de la passada editorial (V90)

| Etapa | Inventari inicial revisat | Ús directe actual |
| --- | ---: | ---: |
| ESO | 32/32 | 31 |
| Batxillerat | 29/29 | 27 |
| FP | 16/16 | 16 |
| Estudis superiors | 12/12 | 12 |
| Total | 89/89 | 86 |

Contrast automatitzat entre inventari inicial, taules de seguiment i catàleg: 89 IDs inventariats, 89 revisats una vegada, cap omissió ni duplicat; les 86 activitats actuals d’ús directe tenen camp «Edat i protecció de dades». Reclassificacions durant AT01: t201, t371 i t410. Les reclassificacions prèvies de t212, t254 i t291 romanen registrades. La cobertura només certifica la passada editorial de l’inventari, no la verificació exhaustiva de tot el catàleg, la licitud del tractament ni l’autorització d’ús de cap servei. Les incidències V04, V10, V11, V12, V27, V34, V49, V61, V64, V65, V66 i V71 no es tanquen automàticament: cal contrast individual de les proves pendents. Es manté pendent comprovar les condicions de totes les modalitats i eines, els avisos individuals de les aplicacions, les llicències, l’edat i els permisos institucionals, la funcionalitat i les garanties específiques. Revisar a AT02 la coherència de modalitat i format de t535 (examen de model documentat sense entrenament obligatori) i altres activitats amb ús opcional. Conservar les taules històriques com a traçabilitat.

Punt de represa actual: AT02, eines i recursos educatius, començant per l'inventari de serveis i les incidències V05, V06, V07, V08, V09, V13, V21, V23, V26, V33 i V57. AT01 passada editorial completada; verificacions documentals, funcionals i jurídiques específiques encara obertes.

## AT02 — Inventari inicial per recurs i primer lot (V91)

Base 4e2853f36111616077761f32ded9abaad26d92e3. Inventari orientatiu de 23 grups de cerca, 71 fitxes diferents i 101 coincidències fitxa/grup (amb solapaments). Extracció per expressions regulars de noms, variants i dominis de tots els camps i metadades de les 767 entrades, no només dels camps de condicions. No és un inventari exhaustiu d’eines ni de totes les URL: poden existir referències implícites, falsos positius o noms eliminats en revisions anteriors. No s’han comprovat totes les coincidències. Es mantenen les assignacions històriques V05, V06, V07, V08, V09, V13, V21, V23, V26, V33 i V57. Revisió per família: noms i rutes, documentació, edat/compte, privacitat, llicència, prova funcional i alternativa didàctica; incidències creuades V11/V12 quan pertoqui.

| Recurs o família | Registres | Coincidències | IDs |
| --- | --- | ---: | --- |
| GenAI Teachable Machine | V05 | 22 | t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t218, t219, t267, t268, t289, t290, t405, t406 |
| Google Teachable Machine | V06 | 12 | t66, t67, t114, t124, t125, t156, t157, t218, t219, t267, t268, t406 |
| Somekone | V07/V21 | 8 | t79, t187, t199, t237, t292, t325, t345, t371 |
| Profiling Game | V07/V21 | 5 | t199, t237, t292, t325, t371 |
| Little Language Machine | V07/V33 | 13 | t56, t198, t199, t205, t211, t214, t215, t242, t337, t343, t354, t362, t413 |
| Breakable Machine | V07/V33 | 5 | t79, t180, t199, t342, t454 |
| AI-to | V08 | 4 | t185, t186, t260, t386 |
| Two Truths & AI | V08 | 1 | t260 |
| Experience AI | V09 | 1 | t249 |
| CodeAI / Code.org | V13/V23 | 2 | t289, t499 |
| AI Unplugged | V13 | 2 | t59, t136 |
| Day of AI | V13 | 1 | t409 |
| Elements of AI | V13 | 2 | t491, t519 |
| Innokas | V13 | 2 | t5, t25 |
| Yle | V13 | 4 | t49, t70, t386, t395 |
| ISTE | V13/V33 | 0 | Cap coincidència; revisar registre històric |
| eduCAC | V13 | 1 | t386 |
| Common Sense | V13/V08 | 1 | t260 |
| Traducció / parla | V26/V57 | 8 | t25, t145, t146, t304, t307, t312, t515, EO.3.1 |
| CoCo | V07/V12 | 1 | t362 |
| Scratch | V12/V13 | 3 | t288, t289, t411 |
| Machine Learning for Kids | V13 | 1 | t411 |
| Gems / Copilot / Perplexity | V57/V11/V12 | 2 | t416, t422 |

### Primer lot: Somekone i Profiling Game (V21/V07)

Contrast de les 8 fitxes de Somekone (incloses 5 amb Profiling Game). T79 i t187 expliciten ara que Somekone no utilitza algoritmes d’IA; t237 ho explicita a les orientacions. Harmonitzades les notes de documentació, privacitat, estat d’accés i alternatives a les vuit fitxes. T237: retirada de l’afirmació anterior que no s’havia pogut obrir la fitxa oficial de Profiling Game: documentació recuperada en aquest torn. T79/t199: es conserven les notes de la resta d’eines. El recurs Profiling Game encara figura com a beta oberta des de 2023 i amb llançament públic estimat tardor 2026; estat real no verificat. La pàgina d’avís individual de Somekone i l’aplicació Profiling Game no retornen text llegible. V21: passada editorial de les 8 coincidències completada, mantenint obertes les proves funcionals i de permisos a V07; no es declara verificació exhaustiva. Es conserva mode i format, inclòs el format històric de t187; revisar la taxonomia de simuladors i formats a AT07. Següent: V05 GenAI Teachable Machine i V06 Google Teachable Machine, comprovació diferenciada de les 22 i 12 coincidències i dels materials vinculats.

### AT02 — Teachable Machine de Generation AI i de Google (V92, V05/V06)

V05: 22/22 coincidències editorials (t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t218, t219, t267, t268, t289, t290, t405, t406). V06: 12/12 coincidències (t66, t67, t114, t124, t125, t156, t157, t218, t219, t267, t268, t406), t406 és una menció diferenciadora, no una proposta d’ús de Google. Vuit solapaments; 26 fitxes úniques modificades. V92: harmonització de les notes, alternativa amb targetes o dades fictícies, precaució amb càmera/micròfon, no desament a Drive ni allotjament en línia per defecte, separació d’entrenament i prova. T67, t115, t125 i t156: ús condicionat a validació del centre; t156/t157: evitar captar alumnat identificable; t405: alternativa explícita amb resultats ficticis, sense canviar la modalitat. Conservades les notes d’altres recursos a t79, t199 i t289. En vuit fitxes musicals es distingeix Speech de la classificació d’instruments, ritmes i motius, pendent de prova. JSON vàlid, 767 IDs únics, ordre i metadades intactes; contrast de les notes publicades al commit ed77a505e71450057e3050724f673428ac38de99. No es tanquen integralment V05/V06 ni les incidències relatives a permisos i privacitat.

Punt de represa: AT02, V07/V33 Little Language Machine (13 coincidències) i Breakable Machine (5 coincidències), mantenint les incidències funcionals i documentals pendents.

### AT02 — Little Language Machine i Breakable Machine (V93, V07/V33)

V93 (AT02, V07/V33): Little Language Machine 13/13 coincidències (t56, t198, t199, t205, t211, t214, t215, t242, t337, t343, t354, t362, t413); Breakable Machine 5/5 (t79, t180, t199, t342, t454); 17 fitxes úniques amb un solapament. Notes harmonitzades, processament local declarat diferenciat de l’avís general del portal, estat de publicació no confós amb prova funcional. T56, t205 i t211: demostració opcional separada de les comparacions factuals o matemàtiques; t56: eliminada repetició «avaluació avaluació». T180/t342: classificador ja entrenat, una variable cada vegada, confiança no equivalent a encert, mapa de calor com a indici i no explicació causal completa; alternativa preparada. T343: dos entrenaments comparables i alternativa amb continuacions preparades. T413: precisió sobre dades del model. T79/t199: notes d’altres eines conservades; t362: CoCo conservat. Normalitzades les rutes de documentació verificades. 767 IDs únics, JSON vàlid, ordre i metadades intactes; fitxer publicat i rellegit a 2c2959fa9322c17a5bb4725d31b04e3636678155. Passada editorial 65/101 coincidències de l’inventari inicial (amb solapaments), no 65 fitxes úniques ni 65 verificacions completes.

Punt de represa: AT02, V08 AI-to (4 coincidències) i Two Truths & AI (1 coincidència, solapada); després V09 Experience AI.

### AT02 — AI-to, Two Truths & AI i Experience AI (V94, V08/V09)

V94 (AT02, V08/V09): AI-to 4/4 (t185, t186, t260, t386); Two Truths & AI 1/1 (t260); Experience AI 1/1 (t249). Sis coincidències, cinc fitxes úniques. AI-to: portada reoberta, documentació oficial 30/05/2024 i recomanació novembre 2026; joc d’imatges fixes, no verificador de vídeos, avís específic, llicències, edat i requisits de compte pendents. Two Truths & AI: FAQ confirma sense compte, cartells cinematogràfics, mode amb temps i sense; avís d’interactius confirma dades operatives, identificadors tècnics limitats, conservació fins a 60 dies, no publicitat ni perfils; declaracions no inspecció tècnica. Experience AI: lliçó pública, activitat Trusted Sources sense connexió, descàrrega amb compte gratuït i preguntes d’ús; afegida versió castellana verificada. T249: eliminada repetició «avaluació avaluació» i precisat que és complement mediàtic, no lliçó de química. T260: Multialfabetització harmonitzada. T186: afegit camp Verificació del recurs. Es conserven condicions de Google, Duck.ai i eduCAC. JSON vàlid, 767 IDs únics, ordre i metadades intactes; publicat i rellegit a f5b9667bc0a28b2994a8988c1a1e0e08db13988c. Cobertura editorial AT02 71/101 coincidències amb solapaments.

Incidència de versió de font (pendent de comparació separada): https://www.faktabaari.fi/edu/ai-competence-descriptions-3-0-and-351-task-cards-ai-literacy-from-early-childhood-to-higher-education/ anuncia el 08/12/2026 descriptors 3.0 i 351 fitxes CC BY 4.0, pilotatge en curs. Cal inventariar canvis respecte de la versió adaptada al catàleg, no migrar automàticament ni confondre l’auditoria de la versió actual amb l’actualització de la font.

Punt de represa: AT02, V13/V23 CodeAI/Code.org, AI Unplugged, Day of AI, Elements of AI, Innokas, Yle, ISTE, eduCAC i altres recursos de l’inventari; revisió per lots.

### AT02 — Confirmació de versió 3.0 i recursos complementaris (V95)

Rectificació de la nota V94 sobre una possible migració: README.md ja identifica la publicació de desembre de 2026 i enllaça l’anunci de Faktabaari del 08/12/2026. Recompte efectiu del catàleg: 351 tasques, 269 descriptors, 147 materials (767). Coincideix amb v3.0: 351 fitxes, 269 descriptors, 101 diapositives de materials i 46 de projecció. PDF oficial de descriptors https://faktabaari.fi/images/ai_literacy_competence_descriptions_3.0_en.pdf (55 pàgines) i banc https://faktabaari.fi/images/ai_literacy_task_bank_en_2026-12.pdf (557 pàgines), oberts i portades contrastades el 10/12/2026. No cal migració per canvi de versió; mantenim v3.0 com a referència. Queda pendent contrast binari dels PDF locals amb els actuals i verificació individual de fidelitat, no acreditada només pel recompte.

V95 (AT02, V13/V23): CodeAI 2/2 (t289, t499), AI Unplugged 2/2 (t59, t136), Day of AI 1/1 (t409), Elements of AI 2/2 (t491, t519). Set fitxes úniques i set coincidències. CodeAI: ruta AI for Oceans harmonitzada, condicions i privacitat de 02/06/2026, accés sense compte i IP, requisits de menors i autorització institucional, llicències diferenciades de currículum i vídeos. AI Unplugged: ruta anglesa directa i advertiment de llicència pendent. Day of AI: registre amb correu, CC BY-NC-SA 4.0, analítica declarada, material DAILy específic pendent. Elements of AI: condicions de 10/06/2022, accés gratuït no equival a drets de reproducció; llicència no oberta, possibles certificacions de pagament, edat i registre pendents. Notes de Generation AI i Scratch conservades. JSON rellegit vàlid, 767 IDs únics, ordre i metadades intactes, commit 0ad790ec788786a340b9f5bf3b4c0ef1652c7ce7. Cobertura AT02 78/101 coincidències heurístiques amb solapaments.

Punt de represa: AT02 V13/V33, Innokas (2), Yle (4), eduCAC (1), ISTE (0 coincidències heurístiques; contrast del registre històric), després recursos de traducció i parla i altres eines.

### AT02 — Innokas, Yle, eduCAC i ISTE (V96)

V96 (AT02, V13/V33): Innokas 2/2 (t5, t25), Yle 4/4 (t49, t70, t386, t395), eduCAC 1/1 (t386). Set coincidències, sis fitxes úniques. Innokas: substituïda la portada finesa per la fitxa anglesa específica de 09/10/2024, material digital ThingLink i pòster per a infantil i educació bàsica amb guiatge docent. Yle: enllaços específics a paquet docent 18/01/2024 i article/test d’imatges 20/01/2024; distingit context històric d’afirmacions actuals i contrastada llista de finalistes de joik del 07/03/2025, no drets d’enregistrament. T49: corregit «els coneixement del medi». EduCAC: distinció entre articles públics i accés complet amb registre; afegits enllaços temàtics. Conservades les notes GenAI i AI-to. ISTE: cap coincidència textual a l’inventari; V13/V33 i REVISIO.md remeten històricament a t344. Portal actual ISTE+ASCD localitzat en anglès i castellà; no es restitueix la referència concreta sense contrast amb la fitxa original, pendent AT06/V33. No compta com a coincidència nova. JSON rellegit vàlid, 767 IDs únics (351 activitats, 269 descriptors, 147 materials), ordre i metadades intactes, commit ab1cde6432fc35661c231bc880b6eadad21c22a3. Cobertura AT02 85/101 coincidències heurístiques amb solapaments.

Punt de represa: AT02 V26/V57, traducció i reconeixement de la parla (8 coincidències); després CoCo, Scratch, Machine Learning for Kids i Gems/Copilot/Perplexity; balanç de cobertura i incidències residuals.

### AT02 — Traducció i reconeixement de la parla (V97)

V97 (AT02, V26/V57): 8/8 coincidències de l’inventari inicial (t25, t145, t146, t304, t307, t312, t515, EO.3.1). Afegides a la revisió t305, t306 i t311 per vinculació didàctica; 11 entrades examinades, 10 modificades, descriptor EO.3.1 conservat sense canvis perquè l’exemple no requereix cap servei. T25: demostració de dictat sense captar veus dels infants. T145/t146: distinció entre transcripció en llengua d’origen, traducció i síntesi; requisits de micròfon, edat de compte i tractament de dades, sense extrapolar la política general al flux específic. T304/t305/t306/t307: condicions segons servei, fonts fraseològiques i exemples de traducció contextual; t307 precisa distracted/daydreaming com a alternatives hipotètiques. T311/t312: WER sobre transcripció en llengua original, alineament amb mínim d’edicions, normalització comuna, drets de les mostres i alternativa fictícia. T515: síntesi de veu diferenciada del reconeixement. T308–t310 examinades com a materials relacionats de retroacció, sense canvis: mantenen les pautes AT01 i no designen traductor concret. JSON rellegit vàlid, 767 IDs únics (351 activitats, 269 descriptors, 147 materials), ordre i metadades intactes, commit 49e1bbddb072e85bb34928a23bf7d56d13aa47f7. Cobertura AT02 93/101 coincidències heurístiques amb solapaments; les fitxes afegides no alteren el denominador històric.

Punt de represa: AT02, CoCo (1), Scratch (3), Machine Learning for Kids (1), Gems/Copilot/Perplexity (2), Common Sense (1, solapada amb Two Truths & AI); després balanç de cobertura, comprovació de l’inventari i incidències residuals.

### AT02 — Darrer lot i balanç de la passada editorial (V98)

V98 (AT02, V07/V11/V12/V13/V57): CoCo 1/1 (t362), Scratch 3/3 (t288,t289,t411), Machine Learning for Kids 1/1 (t411), Gems/Copilot/Perplexity 2/2 (t416,t422), Common Sense 1/1 (t260; mateixa fitxa que Two Truths & AI). Vuit coincidències, set fitxes diferents modificades. CoCo: correspondència amb MIT Little Language Models confirmada, 8–16 anys com a públic destinatari, no edat contractual; ruta /llm és article, no sessió. Scratch: acceptació i supervisió de tutor legal adult per a menors de 18, també condicions d’aplicacions locals; alternativa sense telemetria opcional ni publicació. ML4Kids: funcionalitat documentada en repositori de codi, no prova del servei allotjat; avís no llegible. Gems: termini Education no abans de 01/06/2027; Copilot Chat educatiu A1/A3/A5 elegibles, bloqueig <13, activació 13–17 a K-12, agents subjectes a configuració; Perplexity consum 13+ amb acceptació familiar fins al canvi anunciat 01/01/2027 a 18+. Common Sense: avís antic redirigeix a avís comú, sense gestor de consentiment; no acreditació de compliment europeu. Notes prèvies preservades. JSON rellegit vàlid, 767 IDs únics (351 activitats, 269 descriptors, 147 materials), ordre i metadades intactes; commit 07afec044bd1caa73b787f37b42ee1cba86ac4e7.

Balanç AT02: recompte automatitzat de les 23 files de l’inventari inicial, 101 coincidències fitxa/família, 71 IDs únics, tots presents al catàleg. ISTE té zero coincidències textuals i queda pendent de contrast original (t344). Les revisions V91–V98 cobreixen els 22 grups no buits segons els seus recomptes; 101/101 coincidències editorials, no 101 fitxes ni verificacions integrals. L’inventari és heurístic i no exhaustiu; la cobertura de tots els enllaços externs, condicions per modalitat, proves funcionals, llicències, dades i permisos es manté pendent, inclosos recursos no recollits a la taula. V05/V06/V07/V08/V09/V13/V21/V23/V26/V33/V57 i incidències creuades V11/V12 no es tanquen automàticament. Cal revalidar condicions datades (Perplexity a partir 01/01/2027 i Gems Education no abans 01/06/2027) i fonts no llegibles. El grup AT02 queda completat només en la passada editorial de l’inventari inicial.

Punt de represa: AT03, normativa, autoria, música i transparència (V14, V15, V36, V37, V38, V43, V47, V48, V54, V55, V56, V63, V68, V69, V72, V74, V75, V76). Començar per inventari de les fitxes i prioritzar normes, drets i obligacions; conservar les incidències residuals d’AT01/AT02.

### AT03 — Inici i primer lot normatiu (V99)

V99 (AT03, inici): inventari de les 18 incidències assignades al grup AT03 a AUDITORIA.md: V14, V15, V36, V37, V38, V43, V47, V48, V54, V55, V56, V63, V68, V69, V72, V74, V75 i V76. Es prioritza primer el calendari i les obligacions del Reglament d’IA, després les obligacions sectorials, drets d’autoria, música i transparència, amb solapaments i incidències creuades; aquest lot no representa el tancament de cap registre històric complet. Revisades i modificades 13 fitxes: t240, t241, t352, t353, t368, t373, t386, t481, t501, t512, t513, t549, t550. Articles 4, 5, 6, 50, 111 i 113 i annex III: calendari consolidat del 27/07/2026, noves prohibicions aplicables el 02/12/2026 (amb les condicions definides a l’article 5 modificat), termini transitori de marcatge de sistemes generatius anteriors al 02/08/2026; classificació per finalitat i excepcions, perfilatge, documentació i registre; obligacions de transparència, accessibilitat, primera interacció o exposició, distinció entre proveïdor i responsable del desplegament i revisió editorial. Articles 26.7 i 27: informació a persones treballadores, avaluació de drets fonamentals i distinció respecte de l’AIPD. T512: precisió que l’article 4 s’aplica des del 02/02/2025 i la redacció modificada és del 27/07/2026. T240/t241: harmonització de material vinculat. T386/t481: casos ficticis i descripció preventiva, sense mostrar ni crear contingut perjudicial. T373/t549/t550: abast de l’avaluació de drets fonamentals. JSON rellegit vàlid; 767 IDs únics (351 activitats, 269 descriptors, 147 materials); només les 13 fitxes indicades modificades i ordre i metadades intactes; commit 48a6f38f5c1d523c302db05590c5c7c889b932af.

Punt de represa: AT03, completar la revisió transversal del Reglament (incloses t236, t471, t498, t508, t516, t551–t552 i descriptors pertinents sense alterar-ne la fidelitat); contrastar normativa laboral i RGPD, autoritats i orientacions de transparència, i després els drets de propietat intel·lectual i casos musicals. Mantenir obertes les incidències residuals d’AT01/AT02. Cal establir un inventari de fitxes per subàmbit abans de calcular un percentatge global d’AT03.

### AT03 — Inventari per subàmbit i drets laborals (V100)

V100 (AT03): 11 fitxes modificades (t236, t240, t241, t471, t498, t508, t509, t513, t516, t551, t552), tres ja revisades a V99 (t240, t241, t513); 21 fitxes diferents modificades en els dos lots. Quatre descriptors normatius examinats i mantinguts sense canvis per no alterar-ne el significat. Article 64.4.d ET: dret col·lectiu d’informació no limitat a plataformes ni a sistemes d’alt risc; art. 26.7 RIA: informació prèvia a representants i afectats quan sigui aplicable. Art. 22 RGPD: decisions exclusivament automatitzades significatives, excepcions i garanties específiques; TJUE C-634/21 (SCHUFA) com a matís sobre puntuació determinant. Supervisió efectiva (arts. 14 i 26.2), AIPD independent de classificació, arts. 85 i 86 amb límits i calendari. Autoritats diferenciades segons competència, sector i tractament. T498/t516: declaracions pedagògiques i professionals diferenciades d’obligacions legals. S’ha rellegit el fitxer publicat i comparat amb el pare: JSON vàlid, 767 identificadors únics (351 activitats, 269 descriptors, 147 materials), metadades i ordre intactes, només 11 camps de fitxes afectades en el sentit de 11 entrades modificades; commit 5c12ee55af16dabb666533d5936d1ad451d9bc63.

Inventari orientatiu AT03, congelat al commit 5c12ee55af16dabb666533d5936d1ad451d9bc63 després de V100. Cerca heurística en tots els camps i metadades de les 767 entrades, amb termes i variants dels cinc subàmbits (Reglament/AI Act/2024/1689/articles; propietat intel·lectual/drets/llicències; transparència/hipertrucatges/procedència; drets laborals/Estatut/representació; litigis i drets musicals). 5 grups, 214 coincidències i 155 identificadors únics. Inclou notes d’AT02, falsos positius i solapaments; no substitueix la lectura dels 18 registres històrics ni és exhaustiu. Denominador fix només per a seguiment d’aquesta extracció; no s’infereix cobertura global de totes les qüestions jurídiques.

| Subàmbit | Coincidències | Identificadors |
| --- | ---: | --- |
| Reglament europeu d’IA, obligacions i classificació | 38 | t191, t202, t236, t240, t241, t256, t261, t352, t353, t368, t373, t381, t384, t386, t401, t402, t403, t471, t479, t480, t481, t498, t501, t508, t509, t512, t513, t516, t532, t542, t549, t550, t551, t552, 79.3.12, LU.3.7, AM.3.12, KA.3.10 |
| Propietat intel·lectual i llicències | 99 | t5, t25, t28, t29, t40, t49, t56, t59, t66, t67, t70, t78, t79, t114, t115, t124, t125, t131, t132, t136, t137, t156, t157, t175, t180, t185, t186, t187, t191, t192, t198, t199, t202, t204, t205, t211, t214, t215, t218, t219, t237, t240, t242, t249, t256, t257, t260, t261, t262, t267, t268, t276, t289, t290, t292, t318, t325, t337, t342, t343, t345, t352, t354, t362, t365, t366, t371, t381, t383, t385, t386, t391, t395, t397, t401, t405, t406, t407, t409, t411, t413, t416, t422, t454, t477, t479, t480, t483, t497, t499, t512, t516, t532, t535, t542, 79.1.2, LU.3.2, AM.3.2, KA.3.2 |
| Transparència i procedència | 54 | t140, t141, t201, t202, t239, t240, t241, t256, t258, t260, t261, t262, t263, t276, t278, t290, t308, t324, t335, t348, t352, t353, t368, t370, t384, t386, t401, t402, t403, t425, t427, t436, t480, t481, t498, t499, t500, t501, t512, t513, t516, t528, t549, t550, 79.1.4, 79.3.2, 79.3.12, LU.3.1, LU.3.2, LU.3.3, LU.4.1, KA.2.7, KA.3.2, KA.4.1 |
| Drets i normativa laboral | 2 | t471, t513 |
| Litigis i drets musicals | 21 | t129, t131, t152, t261, t277, t311, t312, t381, t383, t384, t394, t395, t397, t398, t399, t401, t403, t405, t406, t407, t432 |

Subgrup normatiu: 25/38 entrades examinades en V99–V100 (21 modificades i quatre descriptors revisats sense canvis: 79.3.12, LU.3.7, AM.3.12 i KA.3.10; no s’ha verificat la traducció contra el PDF). Resten 13: t191, t202, t256, t261, t381, t384, t401, t402, t403, t479, t480, t532, t542. No implica tancament integral de la normativa ni validació dels subàmbits solapats.

Punt de represa: AT03, completar les 13 entrades pendents del subgrup Reglament d’IA, començant per t191, t202, t256, t261, t352 (ja revisada en V99, només si cal contrast creuat), t381, t384, t401–t403, t479, t480, t532, t542. Enllaçar amb l’auditoria d’autoria, propietat intel·lectual, transparència i música. Mantenir obertes les incidències històriques i els altres subgrups.

### AT03 — Final de la passada normativa i transició a propietat intel·lectual (V101)

V101 (AT03): 13/13 entrades pendents del subgrup normatiu, modificades: t191, t202, t256, t261, t381, t384, t401, t402, t403, t479, t480, t532, t542. T191/t256/t479/t480: declaració pedagògica i contractual diferenciada del marcatge i divulgació de l’article 50. T202/t381/t532: mineria de textos i dades, accés legítim, reserva de drets quan pertoqui i règim de recerca; art. 53.1.c–d, política de drets d’autor i resum públic d’entrenament, inclosos models de codi obert; art. 111.3, termini 02/08/2027 per als models introduïts abans del 02/08/2025. T261/t401–t403: hipertrucatge sonor, divulgació adequada d’obres manifestament artístiques, accessibilitat i primera exposició; la transparència no concedeix permisos de veu ni d’obres. T384: termini de marcatge 02/12/2026 per a sistemes introduïts abans del 02/08/2026. T542: drets de bases de dades i distinció entre mineria i publicació. Rellegit el fitxer publicat i comparat amb el pare: JSON vàlid, 767 IDs únics (351 activitats, 147 materials, 269 descriptors), ordre i metadades intactes; exactament 13 entrades modificades. Commit 1cd889abc4491ffafffbf112d79a035c98e95155.

Fonts contrastades el 10/12/2026: BOE https://www.boe.es/buscar/act.php?id=BOE-A-2021-17910 (art. 67, text HTML llegit; article 68 localitzat per al lot següent); Directiva 2019/790 https://eur-lex.europa.eu/eli/dir/2019/790/oj (extractes indexats arts. 3–4); https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50?full=1, https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-53, https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111 i FAQ oficial (extractes indexats). No lectura íntegra de totes les normes, no verificació de llicències particulars ni validació jurídica vinculant. No s’ha contrastat el PDF original. Les addicions contextuals no modifiquen els descriptors competencials.

Balanç del subgrup normatiu: 38/38 entrades examinades editorialment (34 fitxes diferents modificades a V99–V101 i quatre descriptors sense canvis, pendents de fidelitat amb l’original). No tancament integral de les incidències històriques ni dels subgrups solapats. Punt de represa: AT03, propietat intel·lectual i llicències (99 coincidències de l’inventari V100); començar pels casos d’autoria, reutilització i drets d’explotació t131, t132, t191, t192, t202, t204, t256, t257, t261, t262, t276, t381, t385 i t480, discriminant les notes de llicència de recursos ja tractades a AT02. Revisar els límits d’il·lustració educativa i citació (LPI art. 32 i RDL 24/2021 art. 68), sense donar-los per aplicables automàticament a publicació oberta o càrrega en serveis externs. Mantenir obertes les verificacions residuals.

### AT03 — Autoria, citació i il·lustració educativa (V102)

V102 (AT03): 14/99 entrades de l’inventari de propietat intel·lectual examinades i modificades substantivament (t131, t132, t191, t192, t202, t204, t256, t257, t261, t262, t276, t381, t385, t480). T131/t132/t261/t262/t276: autoria, drets sobre composicions, arranjaments, interpretacions i enregistraments; domini públic i art. 41 LPI; acord didàctic sense cessió general; durada dels fragments no equivalent a llindar legal. T191/t202/t256/t480: criteri general d’originalitat del TJUE, Cofemel C-683/17, no sentència específica sobre IA; drets morals i d’explotació. T204/t261/t381: art. 32.1 i 32.3–5 LPI, límit del 10 % no generalitzable a primària o secundària; art. 68 RDL 24/2021, entorn electrònic segur, sense extrapolar a difusió oberta o càrrega en un servei d’IA. T257/t385: diferències d’usos i de jurisdiccions. T192/t257: certiorari denegat 02/03/2026, no resolució nova sobre el fons. T192/t202: NYT, procediment pendent; Getty, sentència 04/11/2025 i notícia Reuters 10/12/2026 de desestimació del recurs, pendent text oficial d’apel·lació. Correcció tècnica transversal: quatre enllaços a art. 67 RDL 24/2021 de V101, #a67 substituït per l’àncora oficial #a6-9 (t202,t381,t532,t542); art. 68 enllaçat a #a6-10. T532/t542 només correcció d’àncora, no compten com a passada substantiva de propietat intel·lectual. Total: 16 fitxes diferents modificades, 767 IDs únics (351 activitats,147 materials,269 descriptors), ordre i metadades intactes, JSON rellegit vàlid; commit 8a8ec24fe62267e311ffeb0a25dd6699ab7fc52c.

Fonts 10/12/2026: text consolidat HTML BOE https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930 (art. 32 i 41 llegits), https://www.boe.es/buscar/act.php?id=BOE-A-2021-17910#a6-10 (art. 67 i 68 i àncores llegits); TJUE Cofemel https://juris.curia.europa.eu/juris/document/document_print.jsf?docid=217668&doclang=EN (apartats 29–32); https://www.supremecourt.gov/docket/docketfiles/html/public/25-449.html (extracte indexat); https://www.copyright.gov/ai/ i extracte de la decisió Zarya of the Dawn; ordre judicial NYT reproduïda a https://docs.justia.com/cases/federal/district-courts/new-york/nysdce/1%3A2023cv11195/612697/1848 (extracte); https://www.judiciary.uk/judgments/getty-images-v-stability-ai/ (fitxa indexada); Reuters https://www.reuters.com/world/getty-images-loses-appeal-uk-lawsuit-over-ai-image-generator-2026-12-10/ (notícia indexada avui). No lectura íntegra de sentències, no comprovació de la resolució britànica d’apel·lació ni llicències particulars; no validació jurídica vinculant ni fidelitat amb el PDF original. Mantenir obertes les incidències històriques.

Punt de represa: AT03, propietat intel·lectual i llicències, 14/99 coincidències examinades en la passada específica, 85 pendents de discriminar. Continuar amb t383, t391, t395, t397, t401, t405, t406, t407 i les fitxes relacionades de música, comprovant separadament les decisions judicials, drets de veu i enregistrament i les condicions contractuals. No comptar automàticament revisions AT02 o normatives anteriors com a verificació completa de propietat intel·lectual.

### AT03 — Propietat intel·lectual i música (V103)

V103 (AT03): 8 coincidències noves de l’inventari de propietat intel·lectual (t383,t391,t395,t397,t401,t405,t406,t407) i 7 materials/fitxes vinculats (t382,t384,t393,t394,t398,t399,t403). 15 modificacions substantives. T383/t384: identificació del recurs GEMA contra OpenAI 6 U 3662/25 e; actualitzacions Deezer 13/10 i 17/11/2026, filtre anunciat i enquesta Ipsos; no extrapolació de dades de plataforma. T397–t399: distinció entre reproduccions d’entrenament, models i resultats, requisit d’accés legítim i valoració de la semblança musical; sentència Suno de primera instància i recurs. T393–t395: font del Parlament sami de Finlàndia sobre turisme ètic com a context cultural, no norma d’IA ni permís musical; drets diferenciats sobre gravacions històriques i interpretacions contemporànies. T391/t382: llicència de mostres i durada no equivalent a permís. T401/t403: LPI arts. 105–119 i LO 1/1982 art. 7.6, drets connexos i ús de la veu amb finalitats publicitàries, comercials o anàlogues, amb excepcions; T403/t407: categoria Teosto i consentiment separat per a gestió d’adaptacions. T405–t407: CC irrevocables mentre es compleixin les condicions, només drets que pot concedir el llicenciant; NC/ND no són prohibició universal d’IA; no llicenciar gravacions d’alumnat. JSON rellegit vàlid, 767 IDs únics, ordre i metadades intactes; exactament 15 fitxes modificades. Commit c9d6a5512c6772d68cae0c5f6939959243627a83.

Fonts consultades 10/12/2026: textos judicials HTML https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2025-N-30204 i https://www.gesetze-bayern.de/Content/Document/Y-300-Z-BECKRS-B-2026-N-17961 (metadades i extractes, no lectura íntegra); comunicats judicials https://www.justiz.bayern.de/gerichte-und-behoerden/landgericht/muenchen-1/presse/2025/11.php i https://www.justiz.bayern.de/gerichte-und-behoerden/landgericht/muenchen-1/presse/2026/16.php; https://newsroom-deezer.com/2026/10/deezer-ai-music-toggle/ i https://newsroom-deezer.com/2026/11/ai-music-labeling-deezer-ipsos-survey/ (HTML); https://www.teosto.fi/en/ai-category-of-rights/ (HTML); https://creativecommons.org/faq/ (extracte) i https://creativecommons.org/cc-license-guidance/ (HTML); https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930 i https://www.boe.es/eli/es/lo/1982/05/05/1/con (extractes); https://samediggi.fi/en/areas-of-expertise/livelihoods-justice-and-environment/ethical-guidelines-for-sami-tourism/ (extracte). Pendents resolucions d’apel·lació, llicències de pistes i models concrets, prova d’AI Duet/classificador i del filtre Deezer, verificació de l’original i validació jurídica vinculant.

Balanç propietat intel·lectual: 22/99 coincidències examinades en passada específica V102–V103, 77 pendents. No comptar les set fitxes vinculades fora del subinventari ni donar per tancat el subàmbit de litigis musicals. Punt de represa: AT03, llicències de recursos educatius, dades i models; començar per t5,t25,t28,t29,t40,t49,t56,t59,t66,t67,t70,t78,t79, discriminant els contrastos AT02 i comprovant les llicències específiques (material, codi, model, dades i resultats) sense inferir-les de l’accés gratuït. Mantenir obertes les incidències residuals.

### AT03 — Llicències de recursos educatius, dades i models (V104)

V104 (AT03): 14 coincidències noves de l’inventari de propietat intel·lectual: t5,t25,t28,t29,t40,t49,t56,t59,t66,t67,t70,t78,t79,t136. S’afegeix t136 al lot previst per harmonitzar les dues referències a AI Unplugged. GenAI Teachable Machine, Somekone i Little Language Machine: repositoris oficials enllaçats des del portal, amb MIT; distinció entre codi, dades, models, materials i servei allotjat. GenAI TM: README identifica MobileNet v2 preentrenat amb ImageNet; LLM: README documenta senyalització per a col·laboració i API de repositoris de dades/models, sense codi del servidor inclòs. Google Teachable Machine: Apache-2.0 al repositori de biblioteques i exemples, no a tot el servei. AI Unplugged: fullet anglès de 24 pàgines, p. 24 CC BY-NC 3.0 excepte logotip FAU i elements indicats; p. 20 CC BY-SA per al test de Turing; dret d’adaptació no comercial amb atribució i indicació de canvis, plantilles separades pendents. Ruta /en/ no accessible en aquesta consulta, afegida ruta directa al fullet. Innokas: permís explícit d’impressió del pòster, no llicència general de traducció o redistribució. Yle: permisos educatius del context finlandès no extrapolables a Catalunya. T28/t29/t40/t78: procedència i drets de les imatges. T66/t67: «prioritzem» harmonitzat a «prioritzeu». JSON rellegit vàlid, 767 IDs únics (351 activitats,147 materials,269 descriptors), ordre i metadades intactes; exactament 14 fitxes modificades. Commit 80cb25dad3585a8690d9384a09108278b3b12ef7.

Fonts consultades 10/12/2026: https://www.gen-ai.fi/en (FAQ HTML: gratuïtat i enllaç al compte de Nicolas Pope); https://github.com/knicos/genai-tm, https://github.com/knicos/genai-somekone, https://github.com/knicos/genai-lm (metadades de llicència i README, sense lectura íntegra dels fitxers LICENSE o auditories de dependències); https://github.com/googlecreativelab/teachablemachine-community (metadades i abast); https://computingeducation.de/aiunplugged-en.pdf (text p. 20 i 24 i captura visual p. 24); https://www.innokas.fi/en/materials/ai-in-education-10-questions-about-ai/ (HTML); https://yle.fi/a/20-10009551 (HTML). No llicència específica de Breakable Machine verificada; no s’han comprovat els corpus, pesos, dependències, plantilles externes, pòster individual, fluxos reals o condicions de totes les modalitats. Les notes d’altres fitxes amb els mateixos recursos s’harmonitzaran en els lots següents. No es tanquen les incidències funcionals i de dades de l’AT02.

Balanç propietat intel·lectual: 36/99 coincidències examinades en passada específica V102–V104, 63 pendents. Punt de represa: t114,t115,t124,t125,t137,t156,t157,t175,t180,t185,t186,t187,t198,t199,t205,t211,t214,t215,t218,t219; harmonitzar MIT i Apache-2.0 en fitxes restants, cercar llicències de Breakable Machine i AI-to i materials vinculats; no comptar com a verificació integral les llicències de codi. Conservar les incidències residuals.

### AT03 — Llicències de recursos educatius, segona part (V105)

V105 (AT03): 20 fitxes previstes i quatre coincidències addicionals noves de l’inventari (t260,t342,t386,t454), amb actualització de t79 ja comptabilitzada a V104. Total 25 fitxes modificades, 24 noves coincidències: t114, t115, t124, t125, t137, t156, t157, t175, t180, t185, t186, t187, t198, t199, t205, t211, t214, t215, t218, t219, t260, t342, t386, t454. Breakable Machine: repositori https://github.com/OH-BugHit/BM identificat mitjançant el README, que enllaça l’aplicació i el projecte Generation AI, declara MIT i documenta desplegament propi; no s’han verificat els pesos, les dependències ni el servei. Harmonitzades les cinc fitxes t79,t180,t199,t342,t454. AI-to: el creador recomana explícitament l’ús a classe (30/05/2024), l’avís genèric Creative Commons del web institucional no especifica variant ni abast sobre el joc, codi i imatges; nova versió de vídeo anunciada per al 2027, no funcionalitat actual verificada. Harmonitzades t185,t186,t260,t386, preservant notes de Google, Common Sense, eduCAC i Yle. Reconfirmades i harmonitzades MIT (GenAI TM, Somekone i Little Language Machine) i Apache-2.0 (Google Teachable Machine Community, README descriu experiment, no producte oficial). Es conserven els avisos sobre Speech, càmera, aparellament, corpus, compartició i validació. T175/t186: drets de reproducció, modificació i càrrega en servei extern; art. 32 LPI. T199: llicència Profiling Game encara pendent. JSON rellegit vàlid, 767 IDs únics (351 activitats,147 materials,269 descriptors), ordre i metadades intactes; exactament 25 entrades modificades. Commit f59926d0b371c1dca660e1bb4a705b30d889c5e0.

Fonts consultades 10/12/2026: https://github.com/OH-BugHit/BM (README i metadades MIT; no lectura íntegra de LICENSE ni auditoria de dependències); https://www.gen-ai.fi/en/tools/bm ; https://www.gen-ai.fi/en/tools/profiling-game (HTML); https://github.com/knicos/genai-tm ; https://github.com/knicos/genai-lm ; https://github.com/knicos/genai-somekone ; https://github.com/googlecreativelab/teachablemachine-community (README i metadades); https://peli.faktabaari.fi/en (portada Start); https://www.faktabaari.fi/edu/ai-to-peli-haastaa-parjaatko-tekoalylle-tunnistatko-aidon-kuvan/ ; https://www.faktabaari.fi/edu/faktabaarin-tarpit-peliviikolle-2-8-11-2026/ (HTML). No llicència específica del joc AI-to, de les imatges ni de Profiling Game localitzada. No s’han completat partides, verificat edat contractual, fluxos reals, corpus, models, llicències de tercers ni fidelitat amb l’original. No es tanquen incidències funcionals de l’AT02.

Balanç propietat intel·lectual: 60/99 coincidències examinades en passada específica V102–V105, 39 pendents. Inventari residual calculat a partir de la taula V100 i els IDs examinats: t237, t240, t242, t249, t267, t268, t289, t290, t292, t318, t325, t337, t343, t345, t352, t354, t362, t365, t366, t371, t409, t411, t413, t416, t422, t477, t479, t483, t497, t499, t512, t516, t532, t535, t542, 79.1.2, LU.3.2, AM.3.2, KA.3.2. Punt de represa: AT03, lot V106, començar pels recursos i llicències de les fitxes t237,t240,t242,t249,t267,t268,t289,t290,t292,t318,t325,t337,t343,t345,t352,t354,t362,t365,t366,t371, i actualitzar t260 si es localitza llicència de Two Truths & AI; discriminar segons l’inventari residual, sense duplicar recompte. Conservar les incidències residuals.

### AT03 — Llicències de recursos educatius, tercera part (V106)

V106 (AT03): 20 fitxes previstes i t499, més actualització de t260 ja comptabilitzada a V105. 22 modificacions, 21 coincidències noves: t237, t240, t242, t249, t267, t268, t289, t290, t292, t318, t325, t337, t343, t345, t352, t354, t362, t365, t366, t371, t499. Harmonitzades les notes MIT de GenAI Teachable Machine, Somekone i Little Language Machine, i Apache-2.0 de Google Teachable Machine Community, amb avisos de drets de dades, models i recursos i separació de gratuïtat i llicència. T289/t499: condicions CodeAI, codi Apache 2.0 subjecte a avís de materials propietaris; currículum CC BY-NC-SA 4.0, vídeos CC BY-NC-ND 4.0 amb condicions addicionals; recursos gràfics i drets d’imatge no reutilitzables separadament per defecte. T249: CC BY-NC-ND 4.0 identificada als documents de la unitat Foundations of AI; no extrapolada a la lliçó Trusted Sources, que requereix compte per descarregar. T345: localitzada font MIT AI + Ethics, Algorithms as Opinions i Ethical Matrix; CC BY-NC 4.0 amb atribució a Blakeley H. Payne i MIT Media Lab Personal Robots Group dirigit per Cynthia Breazeal; adaptacions no comercials diferenciades del catàleg CC BY. T260: CC BY-NC-SA de Common Sense només quan s’indica al material; no llicència específica de Two Truths & AI ni de cartells. T362: no llicència CoCo confirmada, web requereix JavaScript. T240/t352: drets, originalitat i límits de reutilització en casos escolars. T318/t365/t366: atribució i llicència CC BY 4.0 del banc Faktabaari, enllaços i identificació de canvis; no modificació de les dades numèriques. JSON rellegit vàlid, 767 IDs únics (351 activitats,147 materials,269 descriptors), ordre i metadades intactes; exactament 22 entrades modificades. Commit 1253185371a2d03db7029714081c7a6db85d4da9.

Fonts consultades 10/12/2026: https://code.org/en-US/terms-of-service (apartat Your License, taula i condicions HTML); https://www.media.mit.edu/projects/ai-ethics-for-middle-school/overview/ i https://docs.google.com/document/u/0/d/1e9wx9oBg7CR0s5O7YnYHVmX7H7pnITfoDxNdrSGkp60/mobilebasic (Usage i descripció d’activitats HTML); https://experience-ai.org/en/units/ai-safety-11-14/lessons/10 (HTML) i extractes indexats dels documents https://experience-ai.org/en/drive_resources/136.pdf i https://experience-ai.org/en/drive_resources/42.pdf (no lectura íntegra); https://www.commonsense.org/education/terms-of-use (apartat de llicència HTML); https://www.media.mit.edu/projects/little-language-models-coco/overview/ i https://coco.build/ (JavaScript); https://www.gen-ai.fi/en i https://gen-ai.fi/en/materials/somekone-unit (HTML); https://www.faktabaari.fi/edu/ai-competence-descriptions-3-0-and-351-task-cards-ai-literacy-from-early-childhood-to-higher-education/ (anunci 08/12/2026, CC BY 4.0). Les llicències de codi Generation AI es recuperen de V104–V105, no s’ha auditat cada dependència en aquest lot. No s’ha descarregat la lliçó Experience AI ni comprovat les llicències particulars de CoCo, Two Truths & AI, els models o els recursos de tercers. No s’ha contrastat el PDF original en aquest lot. Mantenir obertes les incidències funcionals i de permisos.

Balanç propietat intel·lectual: 81/99 coincidències examinades en passada específica V102–V106, 18 pendents: t409, t411, t413, t416, t422, t477, t479, t483, t497, t512, t516, t532, t535, t542, 79.1.2, LU.3.2, AM.3.2, KA.3.2. Punt de represa: AT03, V107, Day of AI, Scratch, Machine Learning for Kids, eines generatives, drets de dades i recerca i descriptors residuals. Distingir els quatre descriptors, que poden conservar-se sense canvis, de les fitxes d’activitat i material; no donar per tancada la fidelitat a l’original ni les incidències de llicències particulars.

### AT03 — Finalització de la passada de propietat intel·lectual i llicències (V107)

V107 (AT03): 18 coincidències residuals examinades: 14 fitxes modificades (t409, t411, t413, t416, t422, t477, t479, t483, t497, t512, t516, t532, t535, t542) i quatre descriptors conservats sense canvis (79.1.2, LU.3.2, AM.3.2, KA.3.2), més harmonització transversal de Scratch a t288 i t289, ja revisada o fora de l’inventari. Total 16 fitxes modificades. T409: distingits DAILy (CC BY-NC 4.0, atribució al MIT Media Lab Personal Robots Group i MIT STEP Lab) i Day of AI (CC BY-NC-SA 4.0); llicència de la fitxa concreta pendent. T411: Apache-2.0 als repositoris IBM/taxinomitis i IBM/taxinomitis-docs. Scratch t288/t289/t411: condicions de 22/01/2026, apartats 8.1–8.2 i 8.10; publicació concedeix llicència àmplia a Scratch que inclou entrenament de models, drets d’altres usuaris per a ús personal dins del servei; no extrapolar l’antiga CC BY-SA 2.0 a totes les publicacions actuals; no publicar creacions de l’alumnat. T413: MIT Little Language Machine. T416/t422: condicions de titularitat i permisos de Copilot de consum diferenciades de contractes institucionals, Google condicions generals, no llicència dels resultats ni garantia d’absència d’infraccions; modalitats Perplexity pendents. T477: Powering Artificial Intelligence (14/10/2026), CC BY 4.0, excepcions de fotografies i tercers AIE. T479/t483/t497/t512/t516: drets de materials d’entrada, resultats, codi i confidencialitat. T532/t535/t542: art. 12 i 133–137 LPI, drets sobre bases de dades, CC 4.0, documentació de dades i models; recomanacions de recerca ERA quarta versió (octubre 2026). Descriptors contrastats només amb el camp original anglès emmagatzemat, no amb PDF; no es modifica el text competencial. JSON rellegit vàlid, 767 IDs únics (351 activitats,147 materials,269 descriptors), ordre i metadades intactes; exactament 16 entrades modificades. Commit 6571e170c142eb95a3acab8d93fb3038aefa056e.

Fonts consultades 10/12/2026: https://mitmedialab.github.io/aied/daily/index.html (llicència i atribució HTML), https://raise.mit.edu/resources/curricula/daily/ i https://dayofai.org/about-us (extractes); https://github.com/IBM/taxinomitis i https://github.com/IBM/taxinomitis-docs (metadades Apache-2.0 i README, sense auditoria de fitxers); https://mitscratch.freshdesk.com/en/support/solutions/articles/4000219182-scratch-terms-of-service (HTML, apartats 8.1–8.2 i 8.10); https://www.microsoft.com/en/copilot/termsofuse (HTML Ownership of content, advertiments); https://policies.google.com/terms (extracte); https://www.iea.org/reports/energy-and-ai/ i https://www.iea.org/reports/powering-artificial-intelligence (metadades), https://www.iea.org/terms/creative-commons-cc-licenses (extracte); https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930 (extracte art. 133); https://creativecommons.org/faq/ (extracte bases de dades); https://research-and-innovation.ec.europa.eu/news/all-research-and-innovation-news/era-living-guidelines-responsible-use-generative-ai-research-updated-2026-10-16_en (extracte anunci actualització). No lectura íntegra de textos jurídics ni PDFs en aquest lot, no verificació de llicències particulars, contractes de centre, dependències, dades, models ni proves funcionals. No es tanquen les incidències residuals de les fases anteriors.

Balanç propietat intel·lectual: 99/99 coincidències examinades en passada específica V102–V107 (95 fitxes, 4 descriptors), no equival a validació integral. Punt de represa: AT03, V108, transparència i procedència, 54 coincidències a l’inventari V100. Començar per t140,t141,t201,t202,t239,t240,t241,t256,t258,t260,t261,t262,t263,t276,t278,t290; verificar marcatge, declaració d’ús, metadades, procedència i límits dels detectors, distingint els contrastos anteriors del nou subàmbit. Conservar les incidències residuals.

### AT03 — Transparència i procedència, primera part (V108)

V108 (AT03), base 0973805: 16 coincidències examinades i 16 fitxes modificades (t140, t141, t201, t202, t239, t240, t241, t256, t258, t260, t261, t262, t263, t276, t278, t290). T140/t141/t201/t202/t239: declaració d’ús, normes de tasca, evidències de procés i límits dels detectors en l’avaluació. T240/t241: article 50, obligacions diferenciades de proveïdors i responsables del desplegament, excepcions i accessibilitat; orientacions de la Comissió actualitzades l’01/12/2026 i codi voluntari. T256/t258: declaració, etiquetatge i icones europees voluntàries, sense presumir conformitat ni drets. T260: procedència signada C2PA, metadades incompletes o absents, contrast de fonts i detecció fal·lible. T261/t262/t263/t276/t278: hipòtesis auditives, crèdits, documentació de procedència i abast de l’article 50 en àudio. T290: documentació de fonts, transformacions i limitacions de les dades. JSON de sortida analitzat correctament; 767 IDs únics (351 activitats, 147 materials, 269 descriptors), ordre i metadades fora de fields intactes, 751 entrades no modificades.

Fonts consultades 10/12/2026: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 (HTML, art. 50); https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations (HTML, actualització 01/12/2026); https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content (extracte); https://digital-strategy.ec.europa.eu/en/policies/eu-icons-labelling-ai-generated-content (extracte); https://spec.c2pa.org/specifications/specifications/2.4/explainer/Explainer.html (HTML, apartats de principis i 7.2); https://www.nist.gov/publications/reducing-risks-posed-synthetic-content-overview-technical-approaches-digital-content (fitxa i extractes indexats); https://www.mgiep.unesco.org/en/articles/can-artificial-intelligence-augment-learning (extracte). No s’ha llegit íntegrament el document de directrius ni l’informe NIST, no s’han provat detectors, verificadors ni fluxos C2PA, no s’han validat polítiques musicals concretes ni contrastat el PDF original. Es mantenen obertes les incidències anteriors. No s’han reavaluat els litigis en aquest lot.

Balanç transparència i procedència: 16/54 coincidències examinades en passada específica V108, 38 pendents. Punt de represa V109: t308,t324,t335,t348,t352,t353,t368,t370,t384,t386,t401,t402,t403,t425,t427,t436; continuar amb la resta de l’inventari V100 sense duplicar recomptes. No equival a verificació integral.

### AT03 — Transparència i procedència, segona part (V109)

V109 (AT03), base 8157acf: 16 coincidències examinades i 16 fitxes modificades (t308, t324, t335, t348, t352, t353, t368, t370, t384, t386, t401, t402, t403, t425, t427, t436). T308/t436: documentació de retroacció, revisions i aportacions pròpies; t324: contrast de receptes i seguretat alimentària amb ACSA; t335: traçabilitat de dades i transformacions; t348: verificació independent de la identitat en estafes; t352/t353/t368: harmonització de l’article 50 i orientacions europees; t370/t386: verificació contextual, metodologia Verificat, límits de cerca inversa, C2PA i detectors; t384/t401/t402/t403: distinció entre detecció Deezer de música íntegrament generada i AI Credits de Spotify (declaració voluntària, beta mòbil, distribuïdors participants); filtre Deezer encara anunciat al comunicat de 17/11/2026, no desplegament verificat; no extrapolar baròmetre ni dades internes. T425/t427: rectificació de fonts i declaracions sense difondre informació privada. JSON de sortida analitzat correctament, 767 IDs únics (351 activitats, 147 materials, 269 descriptors), ordre i metadades fora de fields intactes, 751 entrades no modificades.

Fonts consultades 10/12/2026: https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations (HTML, actualització 01/12/2026); https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 (HTML, portal); https://newsroom-deezer.com/2026/04/ai-generated-tracks-represent-44-of-new-uploaded-music/ (extracte, abast detector); https://newsroom-deezer.com/2026/11/ai-music-labeling-deezer-ipsos-survey/ (HTML, metodologia i anunci); https://support.spotify.com/uk/article/ai-credits/ (HTML, funció beta i límits); https://newsroom.spotify.com/2026-10-20/prioritizing-human-artistry/ (extracte); https://acsa.gencat.cat/ca/detall/article/Contaminacio-creuada (extracte); https://www.idescat.cat/dev/api/taules/ (extracte); https://clientebancario.bde.es/pcb/es/blog/te-pueden-enganar-con-una-voz-conocida-asi-funcionan-las-estafas-con-clonacion-de-voz.html (HTML, 23/07/2026); https://www.verificat.cat/com-fer-una-cerca-inversa-dimatges/ ; https://www.verificat.cat/nosaltres/que-es-el-fact-checking/metodologia/ ; https://c2pa.org/faqs/ ; https://spec.c2pa.org/specifications/specifications/2.4/explainer/Explainer.html (extractes). No s’han provat les aplicacions musicals, detectors, cerques inverses, credencials ni API Idescat; no s’han verificat rendiment independent, disponibilitat per territori o desplegament del filtre Deezer, ni s’ha contrastat el PDF original. No es revisen de nou els litigis ni es tanquen incidències residuals.

Balanç transparència i procedència: 32/54 coincidències examinades en passada específica V108–V109, 22 pendents. Punt de represa V110: t480,t481,t498,t499,t500,t501,t512,t513,t516,t528,t549,t550; després descriptors 79.1.4,79.3.2,79.3.12,LU.3.1,LU.3.2,LU.3.3,LU.4.1,KA.2.7,KA.3.2,KA.4.1. No equival a verificació integral.

### AT03 — Transparència i procedència, tercera part (V110)

V110 (AT03), base d289271: 12 coincidències examinades i 12 fitxes modificades (t480, t481, t498, t499, t500, t501, t512, t513, t516, t528, t549, t550). T480/t481/t498/t500/t516: declaració professional proporcionada, documentació de decisions, drets, confidencialitat i límits de C2PA i detectors; t499: article 53.1(d), plantilla de resum públic de continguts d’entrenament GPAI, excepció limitada de l’article 53.2 i termini de l’article 111.3; t501/t512/t513: informació distingible i accessible, excepcions i actors de l’article 50, derivació humana com a mesura organitzativa segons el sector; t528: quarta versió de les orientacions ERA sobre ús substancial, suport editorial menor, responsabilitat, verificació, reproductibilitat, agents i revisió per parells; t549/t550: evidències, incerteses i destinataris de la declaració didàctica. JSON de sortida analitzat correctament; 767 IDs únics (351 activitats, 147 materials, 269 descriptors), ordre i metadades fora de fields intactes, 755 entrades no modificades.

Fonts consultades 10/12/2026: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 (extractes i portal); https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-53 (HTML, text consolidat 27/07/2026, apartats 1–2); https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111 (extracte, apartat 3); https://digital-strategy.ec.europa.eu/en/library/explanatory-notice-and-template-public-summary-training-content-general-purpose-ai-models i https://digital-strategy.ec.europa.eu/en/faqs/template-general-purpose-ai-model-providers-summarise-their-training-content (extractes); https://spec.c2pa.org/specifications/specifications/2.4/explainer/Explainer.html (extracte); https://research-and-innovation.ec.europa.eu/news/all-research-and-innovation-news/era-living-guidelines-responsible-use-generative-ai-research-updated-2026-10-16_en (HTML, anunci 16/10/2026); https://research-and-innovation.ec.europa.eu/document/download/2b6cf7e5-36ac-41cb-aab5-0d32050143dc_en?filename=ec_rtd_ai-guidelines.pdf (text extret: p. 5–8 impreses, captures visuals índexs 6–9). Incidència: algunes captures dels índexs 8–9 mostren una paginació i redacció discordants amb el text extret; la captura de l’índex 6 és concordant amb les recomanacions sobre ús substancial, agents i registres. S’ha prioritzat el text identificat com a quarta versió i el contrast amb l’anunci oficial; no es declara verificació visual íntegra del PDF. No s’han comprovat resums particulars de proveïdors, contractes, aplicacions o fluxos de credencials, ni s’ha contrastat el PDF original finlandès. Es mantenen obertes les incidències residuals.

Balanç transparència i procedència: 44/54 coincidències examinades en passada específica V108–V110, totes les 44 fitxes de l’inventari; resten 10 descriptors. Punt de represa V111: 79.1.4,79.3.2,79.3.12,LU.3.1,LU.3.2,LU.3.3,LU.4.1,KA.2.7,KA.3.2,KA.4.1; preservar la correspondència i contrastar amb el PDF original quan sigui possible. No equival a verificació integral.

### AT03 — Finalització de la passada de transparència i procedència (V111)

V111 (AT03), base 924de40: 10 descriptors residuals de l’inventari V100 contrastats amb el PDF oficial anglès de Faktabaari 3.0, pàgines impreses 37, 39, 44, 45, 53, 54 i 55, captures visuals corresponents: 79.1.4, 79.3.2, 79.3.12, LU.3.1, LU.3.2, LU.3.3, LU.4.1, KA.2.7, KA.3.2, KA.4.1. S’han verificat la redacció anglesa emmagatzemada, la traducció catalana, les pàgines, el tipus de competència, l’àmbit i els codis AILit. Títol de 79.3.2: precisió del referent de l’hipertrucatge (representa una altra persona) sense generalitzar la qualificació penal. LU.3.2: rastrejar la procedència en lloc de determinar l’origen amb certesa; harmonització de generat amb IA. 79.3.12: es manté el matís jurídic de les obligacions en els supòsits previstos i la inclusió de continguts manipulats com a adaptació contextual, no com a traducció literal. Els altres 8 descriptors de l’inventari es mantenen.

Comprovació complementària de 10 descriptors directament relacionats amb declaració, etiquetatge, procedència o documentació que no constaven al subinventari V100 de 54: 79.2.3, 79.3.10, LU.2.7, LU.3.10, AM.2.7, AM.3.2, AM.3.10, AM.4.5, KA.1.10, KA.3.9. Contrast visual del PDF a les pàgines 38,39,43,44,48,49,50,52,54. AM.3.10: recuperat el matís de declaració oberta; 9 descriptors conservats. No es compten com a part del denominador històric de 54. Aquesta ampliació no constitueix una nova cerca exhaustiva de totes les coincidències semàntiques; altres descriptors sobre honestedat, autoria, treball cooperatiu o verificació de fonts poden ser pertinents. No es modifiquen codis, pàgines, categories, tipus, camp original o correspondències. Validació: JSON rellegit vàlid, 767 IDs únics (351 activitats,147 materials,269 descriptors), ordre i tots els camps fora dels tres títols intactes; exactament 3 descriptors modificats, 17 conservats en el lot, 764 entrades sense modificacions.

Font consultada 10/12/2026: https://faktabaari.fi/images/ai_literacy_competence_descriptions_3.0_en.pdf (PDF oficial de 55 pàgines, captures visuals de les pàgines impreses 37–39,43–45,48–50,52–55; índexs de captura 36,37,38,42,43,44,47,48,49,51,52,53,54); https://www.faktabaari.fi/edu/ai-competence-descriptions-3-0-and-351-task-cards-ai-literacy-from-early-childhood-to-higher-education/ (anunci 08/12/2026). La còpia del PDF allotjada a GitHub Pages no ha estat accessible amb l’eina de consulta web; s’ha emprat la còpia oficial de Faktabaari. No es verifica la identitat binària entre les còpies ni l’original finlandès: la versió anglesa és una traducció revisada per persones segons la portada. No es reobre la verificació jurídica ni funcional de les activitats; les incidències residuals es mantenen.

Balanç transparència i procedència: 54/54 coincidències de l’inventari històric examinades en passada específica V108–V111 (44 fitxes i 10 descriptors), més 10 descriptors complementaris contrastats visualment. Total 64 coincidències examinades en aquesta passada ampliada; no equival a validació integral. Punt de represa V112: AT03, litigis i drets musicals, 21 coincidències V100: t129,t131,t152,t261,t277,t311,t312,t381,t383,t384,t394,t395,t397,t398,t399,t401,t403,t405,t406,t407,t432. Començar per t129,t131,t152,t261,t277,t311,t312,t381,t383,t384, comprovar fonts judicials i comunicats primaris, dates i estat processal, jurisdicció, drets musicals i dades de plataforma; no duplicar recomptes ni assimilar acords i resolucions judicials. Conservar les incidències residuals.

### AT03 — Litigis i drets musicals, primera part (V112)

V112 (AT03), base 152fb62: 10 coincidències examinades i 10 fitxes modificades (t129, t131, t152, t261, t277, t311, t312, t381, t383, t384). T129/t131/t261: drets de composició, interpretació i fonograma, entitats de gestió diferenciades, obra en col·laboració i límits aplicables (LPI arts. 7,32,132); t152/t311/t312: drets de les mostres de parla, distinció entre escolta, reproducció i càrrega externa, alternatives sense gravacions; t277: denominadors i períodes de Deezer; t381/t383/t384: contrast de part dispositiva, encapçalament i instància de recurs de GEMA/OpenAI i GEMA/Suno, fonts corporatives dels acords, nou acord Warner–Udio (19/11/2025). No s’ha localitzat resolució d’apel·lació en les fonts consultades; no és una certificació processal. T384: discrepància interna de l’any d’inici de l’etiquetatge Deezer al comunicat de juliol (2025/2026), no s’incorpora la data sense contrast. Els drets de veu de la LO 1/1982 art. 7.6 es refereixen a finalitats publicitàries, comercials o anàlogues, no a tots els usos indistintament. JSON de sortida analitzat correctament; 767 IDs únics (351 activitats,147 materials,269 descriptors), ordre i metadades fora de fields intactes, 757 entrades no modificades.

Fonts consultades 10/12/2026: https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930 (HTML, extractes arts. 7,32,132); https://www.boe.es/eli/es/lo/1982/05/05/1/con (HTML); https://www.cultura.gob.es/cultura/propiedadintelectual/la-propiedad-intelectual/preguntas-mas-frecuentes/gestion-colectiva.html i https://www.agedi-aie.es/preguntas-frecuentes/comunicacion-publica/195-agedi-y-aie-son-lo-mismo-que-sgae (extractes); https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2025-N-30204 i https://www.gesetze-bayern.de/Content/Document/Y-300-Z-BECKRS-B-2026-N-17961 (HTML, encapçalaments, part dispositiva i referències de recurs; no lectura íntegra); https://www.justiz.bayern.de/gerichte-und-behoerden/landgericht/muenchen-1/presse/2026/16.php (extracte); https://www.universalmusic.com/news/universal-music-group-and-udio-announce-udios-first-strategic-agreements-for-new-licensed-ai-music-creation-platform ; https://www.wmg.com/news/warner-music-group-and-udio-collaborate-to-build-a-new-licensed-music-creation-service ; https://www.wmg.com/news/warner-music-group-and-suno-forge-groundbreaking-partnership (comunicats corporatius, extractes); https://newsroom-deezer.com/2026/04/ai-generated-tracks-represent-44-of-new-uploaded-music/ ; https://newsroom-deezer.com/2026/07/ai-music-exceeds-50-percent-daily-uploads-deezer/ (HTML, notes i FAQ); https://newsroom-deezer.com/2026/11/ai-music-labeling-deezer-ipsos-survey/ (extracte). No s’han verificat expedients complets, contractes d’acord, drets dels enregistraments concrets, llicències de serveis, condicions de reconeixedors, rendiment independent de detecció ni PDF original. Es mantenen les incidències residuals.

Balanç litigis i drets musicals: 10/21 coincidències examinades en passada específica V112; 11 pendents. Punt de represa V113: t394,t395,t397,t398,t399,t401,t403,t405,t406,t407,t432. No equival a verificació integral.

### AT03 — Finalització de la passada de litigis i drets musicals (V113)

V113 (AT03), base a897528: 11 coincidències residuals examinades (t394,t395,t397,t398,t399,t401,t403,t405,t406,t407,t432), més harmonització de t277 i t384 ja comptabilitzades a V112. Total 13 fitxes modificades (t277, t384, t394, t395, t397, t398, t399, t401, t403, t405, t406, t407, t432). T394/t395: criteris de TONO per als joiks personals, context cultural i límits de l’abast. T397/t398/t399: contrast del registre judicial de Suno i reserva SGAE; comprovació visual de la p. 399 del PDF oficial anglès, notes, ritmes i escala concordants, resolta incidència de contrast de la notació textual (no partitura en pentagrama). T401/t403/t405/t407: reserva expressa SGAE, diferències amb Teosto; retirada de la categoria d’IA i consentiment separat per a l’adaptació. T405/t406/t407: distinció de recomanacions conservadores CC i obligacions jurídiques. T432: traducció com a transformació i drets de càrrega/difusió. T277/t384: resolució de la discrepància d’etiquetatge Deezer amb comunicat 20/06/2025, precisió del màxim mensual de frau de 2025. JSON analitzat correctament; 767 IDs únics (351 activitats,147 materials,269 descriptors), ordre i metadades fora de fields intactes; 754 entrades sense modificacions.

Fonts consultades 10/12/2026: https://en.tono.no/faq-items/Are-there-any-special-copyright-rules-for-traditional-yoik/ (HTML, condicions de registre); https://www.teosto.fi/en/ai-category-of-rights/ (HTML); https://www.sgae.es/noticia/uso-del-repertorio-de-sgae-en-la-ia/ (HTML); https://www.boe.es/buscar/act.php?id=BOE-A-2021-17910#a6-9 i https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930 (extractes arts. 67 i 21); https://creativecommons.org/using-cc-licensed-works-for-ai-training-2/ (HTML, distinció prudencial/jurídica), https://creativecommons.org/2026/09/03/guidance-on-using-cc-licenses-in-an-ai-ecosystem/ (extracte); https://www.gesetze-bayern.de/Content/Document/Y-300-Z-BECKRS-B-2026-N-17961 (extracte, referència de recurs); https://faktabaari.fi/images/ai_literacy_task_bank_en_2026-12.pdf#page=399 (captura visual índex 398); https://newsroom-deezer.com/2025/06/deezer-launches-worlds-first-ai-tagging-system-for-music-streaming/ (extracte original de 20/06/2025), https://newsroom-deezer.com/2026/06/check-ai-generated-music-in-playlists-with-deezer-detector/ i https://newsroom-deezer.com/2026/01/deezer-confirms-demonetization-of-ai-music/ (extractes). No verificació de llicències dels enregistraments concrets, expedients judicials íntegres, contractes o rendiment del classificador d’àudio; no s’han comprovat totes les pàgines del PDF anglès ni la versió finlandesa.

Balanç: litigis i drets musicals 21/21 coincidències examinades V112–V113. Inventaris inicials AT03: Reglament d’IA 38/38; propietat intel·lectual 99/99; drets laborals 2/2; transparència 54/54 (més 10 descriptors complementaris); litigis 21/21. Tancament de la passada editorial dels inventaris inicials, no validació integral. AT01 89/89 i AT02 101/101 segons registres anteriors. No sumar aquests denominadors com a entrades úniques (solapaments).

Punt de represa V114: consolidar un inventari deduplicat de les incidències residuals dels registres AUDITORIA, REVISIO i VERIFICACIONS, distingir incidències resoltes de les pendents i classificar per prioritat, font i prova necessària. Prioritzar protecció de dades/edat i fluxos de serveis, verificació funcional i enllaços, llicències particulars i estat processal, fidelitat a originals i correccions lingüístiques. No donar per tancades les incidències pel sol fet d’haver completat els inventaris inicials.

### V114 — Consolidació d’incidències residuals

Base 909ca40. Creat [INCIDENCIES.md](INCIDENCIES.md) a partir dels tres registres acumulats: 40 paquets actius (2 oberts, 38 parcials) i 10 resolucions concretes històriques recuperades. Agrupació editorial per objecte i criteri de tancament; abast orientatiu, no exhaustivitat atòmica ni nova verificació externa. Es distingeixen les passades dels inventaris AT01–AT03 (404 coincidències solapades) de les passades específiques AT04–AT07 encara pendents. Es mantenen intactes els 767 registres del catàleg i els tres historials previs. No s’han tancat incidències noves ni auditat contractes, funcionalitats o fonts externes. Punt de represa: V115, INC-001 i INC-006 (XTEC, modalitats i garanties), després recursos INC-007–INC-010; prioritzar també riscos físics INC-028/029. Actualitzar l’inventari únic amb evidència de cada resolució.


## V115 — INC-001 i INC-006: orientacions XTEC i criteris institucionals (10/12/2026)

Base: `05f0a02666b9d2ec4e6a2bc5faa9baa9c724b4c8`. XTEC ja presenta l’actualització de desembre de 2026 a https://projectes.xtec.cat/ia/ (consulta directa; la cerca indexada encara anunciava disponibilitat el 10/12). L’enllaç nou https://repositori.educacio.gencat.cat/handle/20.500.12694/8382 no ha estat accessible en aquesta consulta. No s’ha llegit la nova guia íntegra ni se n’infereixen excepcions. La pàgina https://projectes.xtec.cat/digital/serveis-digitals/intelligencia-artificial/autoritzacio-us-ia/ manté el criteri de no ús directe autònom de propòsit general a primària i primer cicle d’ESO, límit més restrictiu i revocació sense desavantatge.

Font complementària oficial: https://serveiseducatius.xtec.cat/pladurgell/wp-content/uploads/usu1141/2026/10/Tecnologies_educatives_al_servei_de_aprenentatge_def_acc.pdf, primera edició setembre 2026; contrast visual de les pàgines impreses 2 (CC BY 4.0, data) i 19 (iniciació a 4t d’ESO, mediació, finalitat didàctica i verificació). No és una prohibició legal general ni una regla extensible automàticament als classificadors educatius. Per prudència editorial, les 30 fitxes ESO directes de propòsit general o resposta generativa del cercador indiquen 4t com a via directa condicionada i demostració/alternativa als cursos anteriors. t218 conserva la distinció de classificador educatiu, pendent de prova i validació. Es mantenen els requisits d’edat i les alternatives existents. t535 passa a Sense ús directe d’IA / No digital / basat en la consulta: l’anàlisi del model documentat no requereix interactuar amb IA; suport generatiu opcional explícit. t239, t339 i t369 mantenen la modalitat directa com a via possible, amb aclariment explícit d’opcionalitat; queda pendent una revisió global de la taxonomia i la resta de modalitats, sense crear una categoria nova en aquest lot.

INC-006: contrast textual de la guia conjunta de les autoritats de protecció de dades de març 2026, https://www.apdcat.cat/content/dam/aem-apdcat/documentacio/guies_de_proteccio_de_dades/guies-apdcat/guia-pautes-centres-educatius/guia-pautes-centres-educatius_ca.pdf, pp. 4–8 (les captures de pp. 4 i 6 han fallat). Criteris operatius: distingir servei bàsic/addicional i rol del proveïdor per finalitat; licitud individual del tractament, necessitat pedagògica, minimització, dades automàtiques i telemetria, encàrrec i sotsencarregats, transferències, avaluació d’impacte quan correspongui i participació del DPD; informació i registre d’activitats de tractament. Un servei institucional o gratuït no acredita autorització de tota funció. Per a cada eina i modalitat cal registrar: finalitat, persones usuàries i edat, tipus de compte, dades introduïdes i automàtiques, destinataris i conservació, rol i condicions contractuals, controls d’administració, base jurídica, valoració de riscos, evidència i alternativa. La validació del responsable competent, documentació contractual concreta i fluxos tècnics continuen pendents; no es declara cap servei conforme. No s’han creat comptes ni introduït dades personals.

Comprovacions: 767 entrades úniques i ordre preservat, JSON vàlid, 32 fitxes modificades (t194, t196, t197, t200, t209, t210, t225, t227, t230, t231, t232, t235, t239, t250, t251, t259, t279, t287, t288, t304, t308, t317, t322, t324, t330, t334, t336, t338, t339, t340, t369, t535), 735 intactes. Recompte de modalitat directa 86 → 85 (ESO 31, BAT 27, FP 16, superior 11); no equival a tancament d’INC-001. INC-001 i INC-006 continuen parcials. Següent: recuperar text de desembre, contrastar modalitats i notes de la resta de fitxes; iniciar matriu per recurs i modalitat amb INC-007–010.


## V116 — INC-007 i INC-008: verificació documental i inspecció estàtica (10/12/2026)

Base: `9b9a21be0295f0c6e0f4286664ffb57ccad5ba9e`. GenAI Teachable Machine: el portal https://tm.gen-ai.fi/about continua sense text llegible en consulta directa, però s’ha recuperat el text íntegre de l’avís individual del repositori a `4ff2ce70cdc8c2313965765a50fb7a7b833fef3d`: https://github.com/knicos/genai-tm/blob/4ff2ce70cdc8c2313965765a50fb7a7b833fef3d/public/locales/en-GB/translation.json (bloc about.privacy); https://github.com/knicos/genai-tm/blob/4ff2ce70cdc8c2313965765a50fb7a7b833fef3d/src/views/About/About.tsx confirma que és el text que renderitza la pàgina. Declara registre d’IP, interès legítim per seguretat (art. 6.1.f RGPD), conservació habitual fins a set dies, possible transferència a Microsoft, accés de personal autoritzat, absència de galetes de seguiment/analítica i vies d’exercici de drets. No identifica edat contractual mínima ni concreta mecanisme/país de transferència. No es pot garantir la correspondència del desplegament amb aquesta revisió del codi. La consulta del fitxer JSON al domini allotjat ha fallat.

Inspecció estàtica de https://github.com/knicos/genai-tm/blob/4ff2ce70cdc8c2313965765a50fb7a7b833fef3d/src/workflow/ImageWorkspace/saver.ts (ZIP local amb opció de mostres), https://github.com/knicos/genai-tm/blob/4ff2ce70cdc8c2313965765a50fb7a7b833fef3d/src/components/PeerDeployer/SampleProtocol.tsx (recepció d’imatges/mostres i etiquetes), https://github.com/knicos/genai-tm/blob/4ff2ce70cdc8c2313965765a50fb7a7b833fef3d/src/components/PeerDeployer/ShareProtocol.tsx (transferència de metadades, model, pesos, ZIP i mostres opcionals), https://github.com/knicos/genai-tm/blob/4ff2ce70cdc8c2313965765a50fb7a7b833fef3d/package.json (MIT, dependències @genai-fi/classifier, @genai-fi/base, TensorFlow.js, PeerJS). La documentació https://new.gen-ai.fi/en/materials/classifier-lesson-1-2 confirma el desament i reobertura del ZIP; https://new.gen-ai.fi/en/materials/classifier-lesson-3-4 documenta Images, Poses, Gestures i Speech. No s’han executat les funcions ni inspeccionat el trànsit; la privacitat de les modalitats compartides i llicències de components/models resten pendents. No es confon processament local amb absència de connexions o transferències. Speech amb ritmes i riffs continua sense prova.

Google Teachable Machine: https://intef.es/wp-content/uploads/2026/10/Guidelines_Digital_Tools_Data_Protection_v3_EN.pdf#page=131, versió 3.0, p. 131, fitxa amb data 08/08/2025, qualificació verda condicionada a descàrrega directa al dispositiu, sense registre ni dades personals i amb recomanacions generals. La captura de la pàgina ha fallat: contrast textual únicament. No és una autorització institucional ni cobreix Drive o publicació. La FAQ oficial https://teachablemachine.withgoogle.com/faq segueix sense text llegible; la nota de Google https://blog.google/innovation-and-ai/products/teachable-machine/ diferencia entrenament local i desament a Drive. No s’han fet proves funcionals ni de xarxa, ni s’han comprovat contractes o edat mínima per modalitat. Reconsulta XTEC: https://projectes.xtec.cat/ia/ anuncia desembre 2026; https://repositori.educacio.gencat.cat/handle/20.500.12694/8382 continua inaccessible.

Inventari actual per camp de condicions: GenAI 22 (t25, t28, t29, t40, t59, t78, t79, t114, t115, t124, t125, t136, t137, t199, t218, t219, t267, t268, t289, t290, t405, t406); Google 11 (t66, t67, t114, t124, t125, t156, t157, t218, t219, t267, t268); 7 compartides; 26 fitxes úniques modificades (t25, t28, t29, t40, t59, t66, t67, t78, t79, t114, t115, t124, t125, t136, t137, t156, t157, t199, t218, t219, t267, t268, t289, t290, t405, t406); 741 intactes. El recompte Google de V91 (12) era orientatiu; ara 11 fitxes amb bloc explícit, cap altra coincidència en activitats/materials segons la cerca literal conjunta. 767 IDs únics, ordre, metadades i altres camps preservats, JSON vàlid. INC-007 i INC-008 parcials; resolució concreta de la recuperació documental de l’avís individual, no del desplegament. Següent: INC-009/010, lectura d’avisos i protocols d’aparellament de Somekone, Profiling Game, Little Language Machine i Breakable Machine.


## V117 — INC-009 i INC-010: avisos individuals i protocols (10/12/2026)

Base: `39059cdf7158df97d04e345fe0031db32d4f8fc2`. Rectificació V116: GenAI 22, Google 11, 7 compartides, 26 fitxes úniques. Es corregeix l’errada numèrica dels quatre registres sense modificar les dades de V116.

Avisos individuals recuperats dels fitxers anglesos de codi: Somekone https://github.com/knicos/genai-somekone/blob/e60e0cc5b77df2cbb72ec620dc67e7353d9bd169/public/locales/en/common.json; Profiling Game https://github.com/knicos/genai-profiling/blob/fc4c838788dcc8d20e765290cab3d5754e96c884/public/locales/en-GB/translation.json; Little Language Machine https://github.com/knicos/genai-lm/blob/755cecec93895cf5e3bc25b4309c61c1819a4610/public/locales/en-GB/privacy.json; Breakable Machine https://github.com/OH-BugHit/BM/blob/5bf42dc4e6a26b3e087d972fdd469c67503a6ae0/public/locales/en-GB/translation.json. Tots declaren registre d’IP per seguretat, interès legítim (art. 6.1.f RGPD), conservació habitual fins a set dies, possible transferència a Microsoft, absència de galetes de seguiment/analítica i vies d’exercici de drets. No especifiquen edat mínima contractual ni mecanismes de transferència concrets. Recuperació documental, no equivalència verificada amb el desplegament ni comprovació dels fluxos.

Somekone: https://github.com/knicos/genai-somekone/blob/e60e0cc5b77df2cbb72ec620dc67e7353d9bd169/src/protocol/ServerProtocol.tsx preveu intercanvi de noms d’usuari, IDs, perfils, publicacions, comentaris, registres d’interacció i una via de registre de recerca (activació no verificada). Llicència MIT del codi https://github.com/knicos/genai-somekone/blob/e60e0cc5b77df2cbb72ec620dc67e7353d9bd169/LICENSE. Es conserva el matís «segons el material docent» sobre l’absència d’algoritmes d’IA; no s’ha auditat exhaustivament el sistema de recomanació actual. Fonts didàctiques https://www.gen-ai.fi/en/tools/somekone i https://gen-ai.fi/en/materials/somekone-unit. Profiling Game: https://github.com/knicos/genai-profiling/blob/fc4c838788dcc8d20e765290cab3d5754e96c884/src/views/Student/StudentProtocol.tsx transmet respostes, IDs, noms d’usuari, timestamps i desa el nom d’usuari a sessionStorage. Confirmada llicència MIT https://github.com/knicos/genai-profiling/blob/fc4c838788dcc8d20e765290cab3d5754e96c884/LICENSE; no extrapolar als continguts. Font didàctica https://www.gen-ai.fi/en/tools/profiling-game. No introduir preferències o dades personals, només perfils ficticis.

Little Language Machine: https://github.com/knicos/genai-lm/blob/755cecec93895cf5e3bc25b4309c61c1819a4610/README.md descriu entrenament i inferència al navegador, servidor de senyalització, TURN i API de repositoris; https://github.com/knicos/genai-lm/blob/755cecec93895cf5e3bc25b4309c61c1819a4610/src/components/PeerShare/ChatProtocol.tsx permet intercanviar entrades i respostes i registrar converses si es permet. No s’ha verificat la configuració de producció ni les llicències de corpus i pesos. Breakable Machine: https://github.com/OH-BugHit/BM/blob/5bf42dc4e6a26b3e087d972fdd469c67503a6ae0/src/services/StudentProtocol.tsx i https://github.com/OH-BugHit/BM/blob/5bf42dc4e6a26b3e087d972fdd469c67503a6ae0/src/services/ServerProtocol.tsx preveuen enviament d’imatges, mapes de calor, noms d’usuari i imatges de perfil, i càrrega de models de diversos orígens. No capturar persones. No s’han comprovat els fluxos de xarxa, el desplegament, edats, permisos efectius, dret sobre continguts o funcionament amb dispositius aparellats. Les fitxes del projecte són https://www.gen-ai.fi/en/tools/lm i https://www.gen-ai.fi/en/tools/bm. No es confirma l’estat del llançament de les betes per la mera data prevista.

Inventari: Somekone: 8 (t79, t187, t199, t237, t292, t325, t345, t371); Profiling Game: 5 (t199, t237, t292, t325, t371); Little Language Machine (Generation AI): 13 (t56, t198, t199, t205, t211, t214, t215, t242, t337, t343, t354, t362, t413); Breakable Machine (Generation AI): 5 (t79, t180, t199, t342, t454). 31 coincidències amb solapaments, 23 fitxes úniques modificades (t56, t79, t180, t187, t198, t199, t205, t211, t214, t215, t237, t242, t292, t325, t337, t342, t343, t345, t354, t362, t371, t413, t454), 744 intactes. Només s’ha modificat el camp de condicions dels recursos. 767 IDs únics, ordre, metadades i altres camps preservats, JSON vàlid. INC-009/010 parcials: resolucions documentals concretes dels avisos i MIT de Profiling Game; no es tanquen les proves funcionals, de xarxa, drets i autorització institucional. Següent INC-011/012: AI-to, Two Truths & AI, Experience AI i Common Sense.


## V118 — INC-011/012: jocs i recursos d’alfabetització mediàtica (10/12/2026)

Base: `9a4db837de01cb881abd901760403dca737f707c`. AI-to: https://peli.faktabaari.fi/en accessible amb Start, no partida completa. https://research.aalto.fi/en/clippings/ai-pictures-game/ confirma primera versió gener 2024 i 2.0 febrer 2025 (registre 15/12/2025). https://www.faktabaari.fi/tietosuoja/ (19/05/2018) tracta col·laboració, formularis i contacte, no acredita privacitat individual del joc, edat ni drets d’imatges. Versió de vídeo 2027 anunciada, no actual.

Two Truths & AI: https://www.commonsense.org/two-truths-and-ai documenta K–12, mediació docent preferent, 10 preguntes, tres cartells (dos originals i un generat o alterat), pistes, opcions amb/sense temps i sense registre. https://interactives.commonsense.org/two-truths-and-ai/out/database.html: 120 títols, 60 per franja; etiqueta superior 8–12 en discrepància amb 7–12 de FAQ. https://www.commonsense.org/education/interactives/privacy confirma dades operatives fins a 60 dies, agregació posterior, identificadors tècnics limitats, sense perfils ni seguiment publicitari. No equival a inspecció del trànsit ni conformitat RGPD. El joc enllaça https://www.commonsensemedia.org/about-us/our-mission/site-terms-use (12/09/2023): adults, adolescents amb termes propis i menors de 13 representats per família; disposicions europees per a consumidors. No inferir permís universal de K–12. https://www.commonsense.org/education/terms-of-use secció 4 reserva CC BY-NC-SA a materials identificats expressament. Llicència específica del joc/cartells, guia docent en Google Docs i partida completa pendents.

Experience AI: https://experience-ai.org/en/units/ai-safety-11-14/lessons/10 confirma Trusted Sources i Action Plan desconnectats; materials requereixen compte i preguntes sobre ús previst. https://my.raspberrypi.org/terms-conditions/ v6 de 08/12/2026, seccions 1, 4 i 5: inclou Experience AI, edat dependent de jurisdicció, possible recollida de dades de contacte, edat i país, llicències obertes només quan marcades. No extrapolar el llindar de 13 anys de la versió anterior indexada. https://www.raspberrypi.org/privacy/ seccions 3, 6, 9: dades de compte, conservació durant activitat i període posterior, transferències internacionals amb garanties segons proveïdor. No s’ha iniciat sessió ni descarregat la lliçó: llicència particular i contingut íntegre pendents. Docent prepara l’activitat sense comptes d’alumnat.

INC-011/012 parcials. Fitxes modificades t185, t186, t249, t260, t386 (5); 762 intactes. 767 IDs únics, ordre, metadades i altres camps preservats, JSON vàlid. No proves funcionals, trànsit ni verificació de llicències específiques. Següent INC-013/014: CodeAI, Scratch, Machine Learning for Kids, CoCo.


## V119 — INC-013/014: programació i aprenentatge automàtic (10/12/2026)

Base: `cad5455def0c22f1df6ce750901b7c0f69f60681`. CodeAI: https://support.code.org/hc/en-us/articles/42550900593677-AI-Settings-Managing-Student-Access-to-AI-Tools, docents verificats i grups de secundària per eines conversacionals, no disponibles a menors d’11 anys; autorització escolar per a menors de 13, opcions essencials i opcionals, preval permís més permissiu entre grups i alguns models només disponibles als EUA. https://support.code.org/hc/en-us/articles/37172111941389-CodeAI-Artificial-Intelligence-Privacy-Policy declara processament i emmagatzematge als EUA, distingeix comptes escolars/personals i remet a l’avís infantil. No extrapolar a AI for Oceans ni considerar condicions d’edat del proveïdor una autorització institucional. No prova de comptes, funcions ni traducció.

Scratch: https://www.scratchfoundation.org/ai declara que actualment no entrena models amb dades dels usuaris; les condicions https://mitscratch.freshdesk.com/en/support/solutions/articles/4000219182-scratch-terms-of-service (apartat 8.1) mantenen la llicència contractual per a l’entrenament de models amb continguts publicats. Distinció pràctica declarada/permís contractual. https://scratchfoundation.org/learn/learning-library/face-sensing documenta model preentrenat, processament local de càmera segons proveïdor, no entrenament durant l’ús, compatibilitat variable i disponibilitat offline encara pendent a la FAQ; no és una garantia per a altres funcions. No s’han provat instal·lació, càmera, xarxa ni funcions noves d’entrenament de models. No publicar treballs ni captar rostres.

Machine Learning for Kids: repositori IBM/taxinomitis `4fdf168bf4303bb111ef9b917cd324cc42b6d65c`. https://github.com/IBM/taxinomitis/blob/4fdf168bf4303bb111ef9b917cd324cc42b6d65c/mlforkids-api/public/components/login/login.html identifica Try it now; https://github.com/IBM/taxinomitis/blob/4fdf168bf4303bb111ef9b917cd324cc42b6d65c/mlforkids-api/public/components/newproject/newproject.html diferencia local/núvol segons tipus de projecte; https://github.com/IBM/taxinomitis/blob/4fdf168bf4303bb111ef9b917cd324cc42b6d65c/DEPLOYMENT.md documenta Auth0, IBM Cloud PostgreSQL i Cloud Object Storage us-south, i Watson Assistant us-south per a projectes de text. No es verifica la configuració efectiva de producció, fluxos, llicències de dades i models, edat ni avís individual: no s’ha localitzat cap fitxer de privacitat en l’arbre del repositori. No equival a verificació funcional o contractual. No activar núvol ni comptes sense validació.

CoCo: https://coco.build/terms-of-use i https://coco.build/privacy-terms tornen només missatge JavaScript; https://dev.coco.build/terms-of-use tampoc text llegible. Fragments indexats indiquen habilitació parental per a infants i contacte en cas de detecció de dades de menors de 18 anys, però no s’ha llegit text íntegre; no s’infereix edat ni autorització aplicable. No s’ha localitzat llicència específica del projecte; no confondre amb repositoris homònims. Es manté alternativa en paper.

INC-013/014 parcials. Fitxes modificades t288, t289, t362, t411, t499 (5); 762 intactes. 767 IDs únics, ordre, metadades i altres camps preservats, JSON vàlid. Només s’actualitza el camp de condicions dels recursos. Següent INC-015/016: AI Unplugged, Day of AI, DAILy, Elements of AI, Innokas, Yle i eduCAC.


## V120 — INC-015/016: materials curriculars i drets (10/12/2026)

Base: `0c377f359bfc22457a2be61da819630c894f11b7`. AI Unplugged: https://www.aiunplugged.org/en/ accessible (sis activitats, inclosa Find the Treasure; enllaç a fullet castellà i contacte per a traduccions). https://computingeducation.de/proj-ai-unplugged/ documenta cinc activitats originals i plantilles; no extrapolar la llicència del fullet anterior a la sisena activitat o plantilles. No s’han descarregat ni revisat tots els fitxers.

DAILy https://mitmedialab.github.io/aied/daily/index.html confirma CC BY-NC 4.0 amb atribució MIT Media Lab Personal Robots Group i MIT STEP Lab, sense compartir igual les aportacions derivades; drets de l’original preservats. Day of AI https://dayofai.org/about-us/faq i https://dayofai.org/terms-of-use confirmen gratuïtat, accés amb correu i enllaç sense contrasenya, CC BY-NC-SA 4.0, personalització permesa; restricció NC en funció de l’ús, no entitat, i exemples de prohibició de comercialitzar cursos basats en materials i permís de formació interna no comercial. Avís manté Google Analytics demografia/interessos. No s’ha iniciat sessió ni verificat la llicència individual de la fitxa.

Elements of AI https://www.elementsofai.com/faq/privacy-policy (17/06/2025) identifica MinnaLearn i Universitat d’Hèlsinki com a responsables, dades de compte, exercicis i progrés, conservació del compte després de completar fins a sol·licitud de supressió, Circle opcional, MailChimp EUA amb clàusules tipus i possibles plataformes publicitàries amb consentiment de màrqueting. Edat, registre i certificació pendents; no exigir comptes.

Innokas https://www.innokas.fi/en/materials/ai-in-education-10-questions-about-ai/ confirma material docent i impressió de pòster; https://www.thinglink.com/scene/1923349915056997029 retorna la pàgina pública del recurs concret, no prova d’interaccions. El PDF enllaçat (https://www.innokas.fi/wp-content/uploads/2025/01/Tekoa%CC%88lykartta-eng-print-F-1.pdf) no s’ha pogut obrir; no analitzat. https://support.thinglink.com/hc/en-us/articles/360051016714-ThingLink-privacy-security-and-compliance-FAQ declara IP, agent, llengua, estadístiques de sessió de visitants, allotjament principal Irlanda, subprocessadors fora UE (EUA), tercers incrustats amb possibles dades addicionals. No s’ha provat trànsit ni drets del pòster/traducció.

Yle https://yle.fi/a/20-10001426: navegador sense compte, apps mòbil/TV amb compte, Yle ID mínim 13 anys, accés a tot Areena dins UE condicionat a residència finesa acreditada; no confondre amb disponibilitat dels vídeos concrets a Catalunya. https://yle.fi/a/20-10009551 delimita llicència educativa finesa. eduCAC https://www.cac.cat/educac/acces confirma registre per a tots els materials, https://www.cac.cat/avis-legal apartats 4–5 registra IP estadística i reserva drets, autorització expressa o excepció legal; https://www.cac.cat/consell/transparencia/politica-privacitat identifica responsable i DPD. No s’ha completat el registre ni verificat les llicències específiques o reproducció de vídeos i música.

INC-015/016 parcials. Fitxes modificades t5, t25, t49, t59, t70, t136, t386, t395, t409, t491, t519 (11); 756 intactes. 767 IDs únics, ordre, metadades i altres camps preservats, JSON vàlid. Següent INC-017/018: traductors, reconeixement de parla i AI Duet.


## V121 — INC-017: prova de traducció i límits de la veu (10/12/2026)

Base: `8b1794d4fd07c0226c922c8065c9f3bc8f0df572`. Prova de Google Translate web sense compte, amb personalització rebutjada i textos ficticis català→anglès. Resultats: «La Júlia està a la lluna i no ha sentit la pregunta» → «Julia is over the moon and hasn't heard the question»; «L'astronauta és a la Lluna» → «The astronaut is on the moon». El primer cas altera el sentit contextual i el segon preserva el literal. Prova puntual, no avaluació de qualitat ni validació institucional.

Fonts oficials: https://support.google.com/translate/answer/6142468 (micròfon, variació per llengua i navegador); https://support.google.com/translate/answer/6142480 (historial al núvol amb sessió i local sense sessió); https://policies.google.com/terms (30/07/2026); https://policies.google.com/privacy (30/11/2026). Es corregeix la data errònia 10/12/2026 que figurava a t145/t146. Les condicions generals cobreixen contingut d’interaccions, mitjans, dades tècniques i identificadors, però no documenten la retenció específica de les mostres de veu de Translate. El botó de veu era visible; no s’ha activat el micròfon ni transmès cap mostra. La prova funcional de veu, els drets de mostres, els accents i altres serveis continuen bloquejats fins a disposar d’una modalitat autoritzada i una mostra amb drets compatibles.

Modificades t145, t146, t304, t305, t306 i t307. INC-017 es manté parcial amb prova de text i documentació actualitzades. JSON vàlid; 767 IDs únics i ordre, tipus, codis, pàgines, relacions i entrades alienes preservats. Següent: INC-018.

## V122 — INC-018: AI Duet (10/12/2026)

Base: `7954377847c73cd1bb8a2368bbbecd6a2bd83dc0`. https://github.com/googlecreativelab/aiexperiments-ai-duet (README) confirma l’arxivament el 18/08/2025, la manca de manteniment, el flux de fitxers MIDI del navegador al servidor Flask i la resposta generada amb Magenta/TensorFlow. El codi s’identifica amb Apache 2.0; les mostres Salamander Grand Piano V3 i els sons de corda indicats, amb CC BY 3.0. No es dedueixen drets sobre pesos, corpus o sortides. La instal·lació original requereix Python 2.7 i es va provar amb Node 6; no es recomana en equips escolars sense revisió de seguretat. El suport MIDI i de teclat consta a la documentació històrica, no a una prova actual. https://github.com/magenta/magenta-demos manté una referència històrica; la pàgina https://magenta.withgoogle.com/demos/web/ consultada no conté la denominació exacta AI Duet. El catàleg https://experiments.withgoogle.com/search?q=AI encara l’indexa. Les dues rutes https://aiexperiments.withgoogle.com/ai-duet i https://aiexperiments.withgoogle.com/ai-duet/view/ no s’han pogut obrir amb l’eina de consulta; això no acredita el tancament del servei. No s’ha fet prova funcional, inspecció de trànsit, ni validació de l’avís individual, edat, retenció o desplegament. No s’ha enviat cap fitxer MIDI ni creat cap compte. INC-018 parcial.

Inventari literal: t390, t391 i t392; t387 és una activitat genèrica de composició sense menció explícita a AI Duet i es conserva intacta. t390 passa d’ús directe a demostració docent condicionada (mode i format coherents), amb alternativa documentada o simulada explícitament identificada. t391 i t392 incorporen les condicions i distincions corresponents. 767 identificadors únics, ordre, codis, pàgines, relacions i altres metadades preservats, llevat del mode i format de t390; 764 entrades intactes; JSON vàlid. Següent INC-019: inventari residual de serveis i recursos.

## V123 — INC-019: inventari complementari i Blob Opera (10/12/2026)

Base: `1ad0d213c07084653120320769647a92dcca7be3`. Inventari reproduïble publicat a [INVENTARI_RECURSOS.md](INVENTARI_RECURSOS.md): 338 URL literals diferents, 1617 ocurrències, 149 dominis sense www inicial, 306 fitxes amb URL; 12 grups de cerca complementaris amb subidentificadors 019-A–019-L i remissions a incidències existents. No és una prova d’accés ni una lectura exhaustiva dels recursos implícits; exclou interfície i PDF. Les 88 tasques candidates genèriques amb modalitat digital, simulador, demostració o ús directe requereixen revisió contextual. Els paquets es mantenen dins INC-019; no es dupliquen les incidències principals.

Blob Opera (019-A, t121,t122,t123): https://artsandculture.google.com/experiment/blob-opera/AAHWrq360NcGbw i https://blog.google/company-news/outreach-and-initiatives/arts-culture/create-festive-song-blob-opera/ descriuen un model entrenat amb quatre cantants, controls d’altura/vocal, harmonització i funció de gravació/compartició. La documentació confirma Web Audio i la funció de compartició, no processament íntegrament local ni els drets de les sortides. No s’ha fet prova interactiva, inspecció de trànsit ni verificació de l’avís individual, edat, retenció o llicència; no s’ha enregistrat ni compartit res. S’ha mantingut demostració docent condicionada i alternativa vocal. Les mencions a Claude (t272) i plataformes musicals són avaluables pel context i no s’han convertit automàticament en propostes d’ús. INC-019 passa a parcial; l’inventari d’enllaços serveix també a INC-038. 767 identificadors únics, ordre, codis, pàgines, relacions i metadades intactes; 3 fitxes modificades, 764 intactes. Següent: passada de tancament prioritzada segons risc i viabilitat, sense confondre revisió parcial amb resolució.

## V124 — Inici de la passada de tancament (INC-019/038/040, 10/12/2026)

Base: `69040e29780111ef1ba816f6ffce81943f381a57`. Es publica [TANCAMENT_FASE4.md](TANCAMENT_FASE4.md), amb una acció executable i dependències de cadascuna de les 40 incidències. No modifica els criteris de tancament ni els estats. Depuració de l’inventari: 019-E passa d’11 a 2 fitxes (t370, t386); 019-G passa de 25 a 10 perquè el límit de paraula ASCII de la cerca anterior confonia «àudio» amb Udio. S’hi afegeixen 24 URL literals diferents de la interfície, 12 addicionals respecte de la taula del catàleg. No s’ha fet prova HTTP ni extracció d’enllaços interiors dels PDF. A app.js, les etiquetes genèriques de BOE i EUR-Lex deixen d’atribuir erròniament tots els enllaços a una norma concreta (36 fitxes amb www.boe.es). No es modifiquen les adreces ni les dades del catàleg.

Validació del JSON: 767 IDs únics; 351 tasques, 147 materials, 269 descriptors. Cap referència codes/related absent; cap duplicat dins d’aquestes llistes ni autorelació. Modes: Sense ús directe d’IA: 182; Demostració docent: 69; Simulador educatiu: 13; Exercici digital: 3; Ús directe per l’alumnat: 84. No s’ha executat el navegador ni verificat l’accessibilitat o el desplegament. INC-019/038/040 continuen parcials. Següent acció: INC-001, contrast dels 84 usos directes i de la guia vigent, amb la distinció entre verificació editorial i autorització del centre.

## V125 — INC-001: orientacions oficials de setembre de 2026 (10/12/2026)

Base: `26bbee7d29fea2ca4dd1dae59c7282e0c59b027e`. El PDF de 70 pàgines facilitat per l’usuari (Generalitat de Catalunya, Departament d’Educació i Formació Professional, 1a edició setembre 2026, CC BY 4.0; referència al repositori oficial https://repositori.educacio.gencat.cat/handle/20.500.12694/8043) permet superar el bloqueig documental de V115/V124. La fitxa del repositori no ha estat accessible amb l’eina web; s’ha contrastat el PDF adjunt, no l’equivalència binària amb el repositori. OIA-01–02, p. 12–13: edat més restrictiva i inici pràctic de la interacció directa a partir del segon trimestre de 3r d’ESO amb autorització corresponent, excepció de flexibilització de la durada de l’educació bàsica; missió d’interès públic en ús ordinari educatiu i autorització familiar com a garantia recomanada, eventualment contractualment exigida. OIA-03 p. 13: evitar dades personals. OIA-16 p. 20–21: gestió i configuració del centre. OIA-22 p. 24–25: aprenentatge guiat per defecte quan sigui possible. OIA-23 p. 25: demostració docent i eines educatives específiques per a menors de 14 condicionades a requisits. Annex 5 p. 67–68: supervisió, modalitat sense entrenament, edat efectiva i alternatives. Es deixa sense efecte el criteri editorial provisional de 4t d’ESO; no es canvien límits més restrictius de serveis particulars. No s’assimila una autorització familiar a consentiment com a base jurídica general.

Actualització: 30 fitxes ESO (IA de propòsit general i cercador), 42 BAT/FP, t218 (classificador educatiu), t371/t410 (sense ús directe, demostració opcional); 75 fitxes, 692 intactes. 84 activitats d’ús directe: 31 ESO, 26 BAT, 16 FP, 11 superior; les 11 d’educació superior mantenen les seves condicions institucionals específiques. S’han conservat les notes particulars, les alternatives, els 767 IDs únics, ordre, codis, pàgines, relacions i altres metadades; només camp Edat i protecció de dades. Actualitzats index.html, README i inventari amb la nova font. Totes les activitats directes disposen d’avís i alternativa textual; no s’acredita una revisió contextual exhaustiva de les 767 ni la validació efectiva de modalitats, comptes o permisos.

El segon PDF facilitat, El Treball de Recerca en temps d’IA (octubre 2026, 22 pàgines, CC BY 4.0), queda identificat per a la revisió temàtica de batxillerat i recerca: p. 6, 7, 9–13, 14–15 documenten autoria, contrast, ús a posteriori i quadern de seguiment. L’enllaç compartit és el mateix per als dos documents; no s’inventa un URL propi del TR. La revisió integral d’OIA-04–37 i del TR resta pendent. INC-001 parcial: resolt el criteri editorial anterior i el bloqueig de lectura de les orientacions, no l’autorització del centre, la revisió de totes les modalitats i els usos opcionals. Següent: contrast temàtic de les noves OIA amb INC-006/020/024/037 i adaptació específica del TR.

## V126 — Treball de Recerca i avaluació (10/12/2026)

Base: `76ba8c9babba1010fc1875228f1f361a98122e53`. Contrast dels PDF facilitats: TR (octubre 2026), p. 6–21; OIA (setembre 2026), p. 24–25, 35–40. Publicat [ORIENTACIONS_2026.md](ORIENTACIONS_2026.md), mapa de les cinc fases del TR i criteris OIA-22/33/35–38. S’amplia la contextualització BAT d’adaptacio.js per a les activitats, sense reescriure descriptors originals. Correccions específiques: t194, t308, t309, t310, t352, t354, t357, t360, t378, t387, t388, t389, t416, t422, t436, t437, t442, t444, t445, t452, t454, t455, t516, t517, t547 (25 fitxes, 742 intactes). t455 utilitza resultats simulats; no es prescriu accés a un detector. Es distingeix l’autorevisió de l’alumnat de l’avaluació docent. No s’ha verificat un URL institucional diferenciat del TR ni l’equivalència binària dels PDF; la font és l’adjunt. INC-001/006/020/024/037 parcials; no es declaren resoltes les altres OIA. 767 IDs únics, ordre, codis, pàgines, relacions i metadades intactes; JSON vàlid. No s’ha executat el navegador. Següent: contrast de governança, protecció de dades, benestar i transparència.

## V127 — Governança, protecció de dades, benestar i transparència (10/12/2026)

Base: `ce1caf0992435be09dc48e84d985c3de629e5a2f`. Contrast amb el PDF de setembre 2026 recuperat de la biblioteca de l’usuari: OIA-07–08 (p. 15), OIA-10 (p. 16), OIA-12 (p. 17), OIA-13–19 (p. 18–22), OIA-21–22 (p. 23–25), OIA-31 (p. 33), OIA-39–45 (p. 41–46). Font: https://repositori.educacio.gencat.cat/handle/20.500.12694/8043. No s’ha recuperat una còpia del repositori per comprovar-ne l’equivalència binària. La guia recomana marc d’ús dins l’EDC, inventari per perfils, procediment d’incidències, revisió periòdica i escala comuna de declaració recíproca. OIA-08 recomana desactivar entrenament i memòria persistent; això no equival a absència de retenció. OIA-18 prioritza dades agregades i exclou inferències emocionals i puntuació individualitzada en l’anàlisi institucional. OIA-10 desaconsella l’adopció d’IA agentiva; no es confon amb assistents educatius acotats (OIA-35) ni xatbots informatius (OIA-19). Tutoria, acords familiars i derivació humana: OIA-21/44–45. OIA-39/41–43: cautela en informes psicopedagògics, coordinació PAE, alfabetització PAS i restriccions de dades administratives.

Correccions contextuals a t35, t166, t174, t178, t201, t239, t291, t293, t294, t295, t315, t317, t416, t419, t420, t425, t440, t451, t456, t484, t497, t498, t500, t508 (24 fitxes, 743 intactes). Només camps d’orientacions docents o de material; es mantenen les simulacions, alternatives i modes. JSON vàlid, 767 IDs únics, ordre, codis, pàgines, relacions, camps i metadades estructurals preservats. No s’ha fet prova de navegador, validació jurídica nova ni comprovació efectiva dels comptes, configuracions o protocols de centre. INC-001/005/006/020/024/039 continuen parcials. Següent: contrast OIA-04–06/09/11/20/25–30/32/34 i usos opcionals, i comprovació contextual de les fitxes restants, sense donar per tancada la fase 4.

## V128 — Pràctiques prohibides, sostenibilitat, drets i criteris pedagògics (10/12/2026)

Base: `761f7220f6528b6895ccc4c8790400507eb546e7`. Contrast temàtic amb el PDF departamental de setembre 2026 recuperat de la biblioteca de l’usuari: OIA-04–06 (p. 13–15), OIA-09/11 (p. 16–17), OIA-20 (p. 23), OIA-25–30 (p. 28–33), OIA-32/34 (p. 34–36). Fonts normatives contrastades: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5, https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3 i https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930 (articles 17 i 32). OIA-04–05: diferenciar classificació didàctica, pràctiques prohibides i usos d’alt risc, segons finalitat i excepcions legals. No assimilar tot tractament biomètric a la prohibició de categorització per inferir atributs sensibles. OIA-11: la il·lustració docent no autoritza indiscriminadament la càrrega, transformació o reutilització d’obres. OIA-09: justificació de l’ús i eficiència, sense inventar xifres. OIA-06/20/25–26: formació prèvia i contínua; OIA-27–30/32/34: criteri docent, verificació, pensament propi i ampliació de tasques amb evidències de comprensió. No es modifica el calendari normatiu ja registrat ni es declara una revisió jurídica íntegra.

29 fitxes modificades només en orientacions docents: t84, t95, t101, t156, t167, t179, t191, t195, t209, t218, t251, t254, t256, t259, t260, t267, t288, t300, t330, t340, t368, t376, t405, t411, t422, t477, t480, t495, t512. 738 intactes. JSON vàlid, 767 IDs únics, ordre, codis, pàgines, relacions i metadades preservats, cap referència interna absent. Les 45 orientacions disposen ara de cobertura temàtica en els lots V125–V128, no d’una comprovació individual de cada activitat ni de totes les fonts enllaçades. OIA-03/24 i altres orientacions transversals queden explicitades al mapa, amb comprovació contextual pendent quan correspongui. INC-001/006/020/022/023/025/026/032/039 continuen parcials. No s’ha fet prova funcional, de navegador o de configuració del centre. Següent V129: inventari i revisió contextual dels usos opcionals, amb prioritat als riscos i decisió de tancament documental o dependència explícita.

## V129 — Usos opcionals, modalitats i alternatives (10/12/2026)

Base: `39fb993b573b9a4ccac78935151abc1afffbeaa9`. Nou [USOS_OPCIONALS.md](USOS_OPCIONALS.md): 351 activitats cribrades per mode, format i expressions textuals; 101 candidats no directes en la primera cerca (heurística), 26 en la segona cerca de fitxes sense ús directe. 69 demostracions amb avís explícit d’operador docent i alternativa equivalent; revisats els 13 simuladors i 3 exercicis digitals inicials. t205/t211 passen a ús directe opcional amb criteri actualitzat de 3r ESO, t535 passa a ús directe opcional en superior, t337 i t455 passen a sense ús directe, t290 ajusta format educatiu. S’afegeixen avisos contextuals per usos opcionals, simuladors i cerca inversa. No es confonen simuladors sense algoritmes d’IA amb generació de propòsit general. Fonts OIA-01–03/16/22–23 i annex 5, i OIA-10/38 per als casos pertinents. 45/45 orientacions amb cobertura temàtica en V125–V128; aquesta passada no és una certificació de serveis ni autoritzacions. Es documenta el subobjectiu editorial d’INC-001 com a completat en aquest lot, mantenint INC-001 parcial fins a la consolidació i comprovació residual; les dependències de centre, proveïdor i DPD queden assignades amb alternativa. INC-006 i proves funcionals continuen parcials.

106 fitxes modificades, 661 intactes; 767 IDs únics, JSON vàlid, referències internes resoltes, ordre i metadades preservats excepte els 6 ajustos explícits de mode/format. Modes: Sense ús directe d’IA: 183; Demostració docent: 69; Simulador educatiu: 10; Exercici digital: 2; Ús directe per l’alumnat: 87. 87 activitats d’ús directe amb avís. No s’ha comprovat navegador, accessibilitat ni comptes. Següent V130: matriu de serveis de propòsit general i modalitats (INC-002–004/006), amb decisió de resolució documental o dependència externa específica.

## V131 — Complement de la matriu V130 (10/12/2026)

Base: `7961d9a3deeff90872fc36074f202987f0314efc`. El procés programat va publicar V130 mentre es feia el contrast; es preserva el commit i es publica el complement com a V131. [MATRIU_SERVEIS_IA.md](MATRIU_SERVEIS_IA.md): nou modalitats de cinc serveis, fonts i condicions de represa. Revalidats Duck.ai 16/11/2026, Gemini personal i Education, dates de transició Gems i Perplexity 23/01/2026 vigent / 01/01/2027 anunciat. ChatGPT personal i organització com a comparació documental a t291, no eina prescrita. 67 fitxes modificades, 700 intactes; 767 IDs únics, ordre, codis, pàgines, relacions, modes i formats preservats. INC-002/003/004/006 parcials: subobjectiu documental completat per als aspectes contrastats, Lens, contractes concrets, funcions específiques, fluxos reals i validació institucional pendents; alternatives i responsables documentats. No s’ha fet prova funcional ni creat comptes. Següent: contrast específic Lens i eines educatives, permisos i modalitats.

## V132 — Eines educatives específiques i permisos (10/12/2026)

Base: `62c22589630ca88e495413e98902eef6948adc98`. Publicat [PROVES_EINES_EDUCATIVES.md](PROVES_EINES_EDUCATIVES.md), matriu de set eines, evidències i proves d’acceptació amb alternatives i responsables. 49 fitxes amb mencions literals/URL revisades, 49 modificades i 718 intactes. Generation AI: reconsultat avís de portal (registre IP habitual fins a set dies, possible transferència Microsoft), documentació ZIP complet de GenAI TM, sessions Somekone i Profiling Game amb nom/codi, beta estimada de Profiling Game i Little Language Machine, publicació de Breakable Machine març 2026. Google TM: entrenament local vs Drive/host. Lens: desplegament gradual de Search Services History i Save Media; comptes educatius no entrenen models generatius amb l’historial segons Google, no equival a absència de tractament. Actualitzat avís d’ús opcional t325. Sis aplicacions retornen HTML sense text operatiu o avís de JavaScript; Lens pàgina informativa llegible. No es declara prova funcional, de trànsit, contractes o desplegament. INC-003/006/007–010/019 parcials; subobjectiu de contrast documental de les fonts del lot completat; residus assignats a responsable TIC/docent, responsable de tractament/DPD o proveïdor/titular. 767 IDs únics, ordre, codis, pàgines, relacions, modes i formats preservats, JSON vàlid, referències internes sense incidències. Següent V133: normativa, llicències i drets; prioritzar tancaments documentals i residus específics de les incidències P1.

## V133 — Normativa, llicències i propietat intel·lectual (10/12/2026)

Base: `a15487b477f157a8c64f8ba53b6d0fb9d6beadea`. Contrast focal de les incidències INC-020–023. [DRETS_I_LLICENCIES.md](DRETS_I_LLICENCIES.md) recull criteris, fonts primàries i dependències. Getty contra Stability AI: la Court of Appeal ha desestimat el recurs el 10/12/2026 ([2026] EWCA Civ 1599, CA-2026-000007; https://caselaw.nationalarchives.gov.uk/ewca/civ/2026/1599); s'ha resolt el subobjectiu pendent de localitzar i contrastar el text oficial de l'apel·lació, no tota la INC-021. Els fets i la pretensió d'infracció indirecta al Regne Unit no resolen la licitud general de l'entrenament. Revalidat el calendari de l'article 113 amb el text consolidat de 27/07/2026 (https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113?full=1), sense discrepància amb les dates del catàleg. Contrast focal de LPI (arts. 105 i 114) i orientacions CC; inventari per mostra i per component. 6 fitxes modificades (t202, t385, t405, t406, t407, t532), 761 intactes; JSON vàlid, 767 IDs únics, ordre, camps i metadades no textuals preservats; comprovació de referències literals tN sense noves absències. INC-020–023 continuen parcials: no revisió jurídica íntegra, expedients restants, drets individuals, corpus, pesos i contractes concrets pendents. No es declara validació institucional ni prova funcional. Següent: completar les dependències documentals de drets i llicències i revalidar casos restants abans de consolidar el bloc.

## V134 — Consolidació de drets, llicències i expedients (10/12/2026)

Base: `a94e26bf341091840bac932587f816c5989a2564`. INC-021: reconsulta dels textos oficials de primera instància GEMA/OpenAI (42 O 14139/24, https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2025-N-30204) i GEMA/Suno (42 O 763/25, https://www.gesetze-bayern.de/Content/Document/Y-300-Z-BECKRS-B-2026-N-17961). Els registres identifiquen els recursos 6 U 3662/25 e i 6 U 2314/26 e, sense data ni decisió d'apel·lació mostrada; no s'ha accedit als expedients íntegres. NYT: ordres del 06/08/2026 (https://docs.justia.com/cases/federal/district-courts/new-york/nysdce/1%3A2023cv11195/612697/1449) i 12/11/2026 (https://docs.justia.com/cases/federal/district-courts/new-york/nysdce/1%3A2023cv11195/612697/1848), reproduccions públiques de documents judicials: delimitació de pretensions contributives i calendari processal; no decisió general sobre el fons. Getty manté el contrast V133, sense nova comprovació de recurs ulterior. INC-023: revalidació de les llicències generals DAILy (CC BY-NC 4.0), Day of AI (CC BY-NC-SA 4.0) i els dos fitxers LICENSE de Machine Learning for Kids (Apache-2.0); corregides notes contradictòries o redundants a t409 i t411. Fonts i dependències ampliades a [DRETS_I_LLICENCIES.md](DRETS_I_LLICENCIES.md). Subobjectius documentals específics completats, no tancament global INC-021/023. INC-020/022 sense nova verificació de fons en aquest lot. 5 fitxes modificades (t192, t202, t381, t409, t411), 762 intactes; 767 IDs únics, JSON vàlid, ordre, camps i metadades no textuals preservats; sense noves referències literals tN absents. No s'ha accedit a PACER, currículum registrat, contractes o expedients complets, ni s'han validat pesos, corpus, mostres individuals o serveis allotjats. Següent V135: evidències, càlculs i seguretat sectorial (AT04), mantenint les dependències de drets i llicències obertes amb revalidació abans de l'ús.

## V135 — AT04: energia, aigua i límits dels càlculs (10/12/2026)

Base: `de09751cdbebda80f2a685613d8ff685932627ca`. INC-025: fonts AIE 2025 (https://www.iea.org/reports/energy-and-ai/energy-demand-from-aI) i 2026 (https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary): 415 TWh i 1,5 % el 2024, 17 % d'increment el 2025, 485 TWh el 2025; projecció central actualitzada de 945 a 950 TWh per a 2030 segons any de publicació. Elsworth et al. (2025), arXiv:2508.15734v1, apartats 3.1–3.4 i taula 2: 0,24 Wh, 0,03 g CO₂e i 0,26 mL per a la indicació textual mediana de Gemini Apps del maig 2025, amb límits de mesura i factors explícits. Es corregeix l'extrapolació de la mediana: escenaris fixos, no totals reals ni valors esperats. Luccioni et al. (https://arxiv.org/abs/2311.16863) i Li et al. (https://arxiv.org/abs/2304.03271): contrast bibliogràfic i metodològic focal; no reproducció de les mesures originals. [EVIDENCIES_AMBIENTALS.md](EVIDENCIES_AMBIENTALS.md): inventari focal i càlculs reproduïbles. 7 fitxes modificades (t212, t213, t254, t301, t376, t477, t533), 760 intactes; JSON vàlid, 767 IDs únics, ordre, camps i metadades no textuals preservats; sense noves referències literals tN absents. INC-025 parcial: falta inventari exhaustiu, contrast de la dada OpenAI, revisió de totes les taules i versions, dades locals i reproducció empírica. INC-026–031 no es tanquen; V136 prioritza riscos de salut i seguretat sectorial (INC-028–029) abans de continuar estudis i càlculs didàctics.

## V136 — AT04: salut i seguretat sectorial (10/12/2026)

Base: `44a864213ca1773ee4f80cc5984993657dbd9428`. INC-028/029: contrast focal Canal Salut (5–17 anys i adults 18–64), OMS (comunicat 18/01/2024), ACSA (higiene, contaminació encreuada, gestió d'al·lèrgens), Reglament 1169/2011 arts. 9/44 i annex II, RD 126/2015 art. 6, Reglament d'execució 828/2014 (llindar de declaració sense gluten), RD 1215/1997 arts. 3–5 i annex II, CEM (calibratge i incertesa). Corregit abast d'edat a t319; actualitzades adreces ACSA i criteris de simulació, validació i errors crítics. Recalculats exemples: 18 × 12 cm amb marge uniforme d'1 cm -> 20 × 14 cm; factor racions 15/4 = 3,75; medianes fictícies t318: 9.800 passos i 62 batecs/min. [SEGURETAT_SECTORIAL.md](SEGURETAT_SECTORIAL.md) documenta fonts, criteris d'acceptació i dependències. 15 fitxes modificades (t279, t282, t283, t284, t317, t318, t319, t324, t439, t440, t475, t476, t502, t510, t511), 752 intactes; 767 IDs únics, JSON vàlid, ordre, camps i metadades no textuals preservats; sense noves referències literals tN absents. No execució física, prova d'aliments, validació clínica, contrast visual nou dels PDF originals ni verificació de protocols o equips concrets. INC-028/029 parcials amb subobjectius de contrast documental i càlcul focal completats; revisió exhaustiva i validació sectorial pendents. Següent V137: estudis científics i correccions (INC-026), i després càlculs i dades (INC-027/030/031).

## V137 — AT04: estudis científics i correccions (10/12/2026)

Base: `05e3b73fb88a667320202c20862820820cdcbbe7`. INC-026: contrast focal de sis estudis. Bastani et al. (PNAS, 10.1073/pnas.2422633122), taula 1 i correcció 20/08/2025 (10.1073/pnas.2518204122: afiliació d'Osbert Bastani, no resultats); comprovació pendent de contingut de la correcció resolta mitjançant text del PDF, captura visual bloquejada per verificació de navegador. Recalculats efectes relatius 48.2, 127.1, -16.8, -1.2 %; darrer coeficient no significatiu. Gerlich (10.3390/soc15010006, correcció 10.3390/soc15090252 del 10/09/2025): taula 4 duplicava taula 3; autor declara conclusions inalterades; no inferir causalitat. Liang (10.1016/j.patter.2023.100779): 7 detectors, 91 TOEFL/88 redaccions EUA, 61,3 % falsos positius mitjans TOEFL; Weber-Wulff (10.1007/s40979-023-00146-z): 12 eines públiques i 2 comercials; no extrapolar. Obermeyer (10.1126/science.aax2342): estimació contrafactual 17,7 % a 46,5 %; Merchant (10.1038/s41586-023-06735-9): figura 1, predicció i verificació experimental no constitueixen una taxa de precisió. [ESTUDIS_CIENTIFICS.md](ESTUDIS_CIENTIFICS.md) documenta fonts, denominadors i límits. 7 fitxes modificades (t377, t379, t531, t545, t546, t547, t548), 760 intactes; 767 IDs únics, JSON vàlid, ordre, camps i metadades no textuals preservats; sense noves referències literals tN absents. INC-026 parcial: no reproducció de microdades, revisió sistemàtica íntegra ni verificació de totes les altres referències (Hilke, NewsGuard i estudis restants). Següent V138: càlculs didàctics, classificació i calibratge (INC-027), amb residus bibliogràfics documentats.

## V138 — AT04: càlculs didàctics, probabilitat i calibratge (10/12/2026)

Base: `6411ab835ae0c7d00ae2ceed99f8a45a3745241b`. INC-027: reproducció amb codi de les 20 frases t216 (6/3/3 després de jo; 4/2/2 després d'escola), les 40 observacions t366 (25 encerts, confiança mitjana 83 %, encerts 62,5 %, ECE de tres intervals 21,25 punts percentuals), i les puntuacions i mètriques dels cinc casos reservats t374 (1,0,0,-1,2; VP0/FP1/VN1/FN3). Es verifica la consistència amb el solucionari català existent; no es declara contrast visual nou dels PDF. S'incorporen exemples de denominadors, diferències entre taxa de falsos positius i proporció d'alertes falses, partició independent, eix truncat i criteris d'encert. Fonts metodològiques: https://scikit-learn.org/stable/modules/calibration.html ; https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall ; https://aclanthology.org/2023.emnlp-main.330/ (resum). [CALCULS_DIDACTICS.md](CALCULS_DIDACTICS.md) recull fórmules i comprovacions. 13 fitxes modificades (t204, t214, t215, t217, t360, t362, t364, t365, t366, t373, t374, t555, t556), 754 intactes; 767 IDs únics, JSON vàlid, ordre, camps i metadades no textuals preservats; sense noves referències literals tN absents. t192 no conté càlcul de probabilitat (àmbit jurídic); t213 ja contrastada a V135. INC-027 parcial: resta inventari exhaustiu de classificadors i taules, contrast visual dels originals i revisió de tots els exercicis quantitatius. No s'ha entrenat ni provat cap model real. Següent V139: cartografia, gràfics, clima i dades oficials (INC-030), amb INC-031 a continuació.

## V139 — AT04: cartografia, gràfics, estadística i clima (10/12/2026)

Base: `64d7bc577bc5eabb28c982550eb4e7a4059e31ae`. INC-030: contrast focal de dades oficials Idescat (padró Manresa 2013–2022 i Anuari 2024), ICGC (ETRS89 i UTM), Copernicus ERA5 (2024), IPCC AR6 WGI SPM.1 i Meteocat ESCAT-2020. Recalculats canvis anuals (+1.464 i −873 habitants), densitats de Manresa i Berga (1.914,9 i 761,9 hab./km²) i mediana fictícia de son (490 min). Diferenciades anomalies anuals, mitjanes projectades, escenaris, períodes de referència i escales territorials. [DADES_CARTOGRAFIA_CLIMA.md](DADES_CARTOGRAFIA_CLIMA.md) documenta extracció manual, fonts i fórmules. 6 fitxes modificades (t322, t334, t335, t442, t444, t445), 761 intactes; 767 IDs únics, JSON vàlid, ordre, camps i metadades no textuals preservats; sense noves referències literals tN absents. INC-030 parcial: no s'ha executat SIG ni generat gràfics, no hi ha contrast visual nou dels PDF ni reproducció de simulacions; resten fonts fineses, llicències de capes i inventari exhaustiu. Següent V140: INC-031.

## V140 — AT04: orientació acadèmica, ocupacions i currículum professional (10/12/2026)

Base: `8e4e32bff30117c7fab388ecdbaa07a23376db78`. INC-031: contrast focal de Tria educativa i Preinscripció CFGM 2026–2027 (vies, reserves 80/15/5 %, termini ordinari 26/05–01/06/2026), Canal Universitats (fórmula PAU, CFGS, ponderacions 2026–2028; exemple fictici reproduït 10,6/14), Study in Finland, ESCO, Observatori del Treball, Job Market Finland, OIT–NASK 2025 (exposició potencial, 3,3 % categoria màxima) i revisió empírica OIT 2026; RD 659/2023 annexos V–VII. Fonts institucionals datades UE/EUA/Xina a t369. [ORIENTACIO_I_OCUPACIONS.md](ORIENTACIO_I_OCUPACIONS.md) documenta enllaços i límits. 11 fitxes modificades (t327, t328, t329, t330, t331, t332, t369, t422, t423, t424, t473), 756 intactes; 767 IDs únics, JSON vàlid, ordre, camps i metadades no textuals preservats; sense noves referències literals tN absents. t320 és activitat física i es manté (INC-028). INC-031 parcial: resten comprovacions de centres, titulacions, perfils professionals, desplegament curricular català, documents estratègics íntegres i resultats independents, i contrast visual dels PDF originals. Següent V141: AT05, terminologia i fidelitat lingüística (INC-032/033).

## V141 — AT05: terminologia i fidelitat dels descriptors (10/12/2026)

Base: `3417674f1081afe3ff5f5de2ff4acf65b5e4ef92`. INC-032/033: cerca de variants a les 767 entrades; TERMCAT (segment textual, bot de conversa, indicació, afinament, model de llenguatge gran, model fonamental, hipertrucatge, biaix algorísmic i retroacció), privacitat/privadesa admeses, preferència algoritme preservada. Coherència L1/L4 segons currículum finlandès. Contrast visual nou del PDF oficial Faktabaari 3.0 p. 47–50: 39/39 descriptors FP, IDs, pàgines, dominis, categories i codis AILit concordants amb matriu transcrita; es preserven els salts AM.3.4/11. Es milloren AM.2.6 i AM.4.6; les precisions editorials existents es documenten. [TERMINOLOGIA_I_DESCRIPTORS.md](TERMINOLOGIA_I_DESCRIPTORS.md) recull recomptes, canvis i inventari dels 269 descriptors amb evidència diferenciada. 14 entrades modificades (t256, t258, t334, t336, t337, t338, t339, t362, t364, t412, t416, t555, AM.2.6, AM.4.6), 753 intactes; 767 IDs únics, JSON vàlid, ordre, camps, originals anglesos i metadades preservats; sense noves referències literals tN absents. INC-032/033 parcials: no lectura frase per frase de totes les entrades, ni contrast visual nou dels altres 230 descriptors, ni confrontació del text finlandès. Següent V142: AT06, fidelitat documental i coherència curricular (INC-034/035), amb residus INC-033 documentats.

## V142 — AT06: fidelitat documental i coherència curricular (10/12/2026)

Base: `b7d700dcff92013b4113c7560a1fbc742a42e115`. INC-034/035: banc oficial de 557 pàgines, índex concordant 351 activitats, 147 materials, 498 pàgines diferents; 269/269 descriptors vinculats, cap codi desconegut. Captures noves p. 2, 4, 5, 7, 24, 25, 47, 48, 49, 57, 188, 190, 344, 350, 352, 457, 459, 518, 519, 557 (9 fitxes i 11 pàgines sense fitxa); vuit activitats amb referències i codis concordants. Recuperació d'ISTE a t344 (original p. 344, redirecció a ISTE+ASCD 20/07/2022) i Innokas específic a t5/t25 (p. 5/25). Contrast marc EDUFI VASU/EOPS/OPS/LOPS/YTO i portals XTEC; adaptacions pedagògiques, no equivalències oficials. [MAPA_PAGINES.md](MAPA_PAGINES.md) inventaria les 557 pàgines; [FIDELITAT_I_CURRICULUM.md](FIDELITAT_I_CURRICULUM.md) documenta evidències i límits. 8 fitxes modificades (t5, t7, t25, t49, t190, t344, t352, t459), 759 intactes; 767 IDs únics, JSON vàlid, ordre, camps, originals i metadades preservats; sense noves referències literals tN absents. Subpendent ISTE resolt; INC-034/035 parcials: no contrast exhaustiu, 48 pàgines sense entrada pendents de classificació visual nova, descàrregues binàries bloquejades per DNS i SHA-256 pendent; es registren els blobs Git sense confondre'ls amb SHA-256. Següent V143: diversitat cultural i ètica de la recerca (INC-036/037).

## V143 — AT06: diversitat cultural i integritat científica (10/12/2026)

Base: `8a9a63877565084f2760f82c88e9fbc6e715c776`. INC-036/037: contrast focal de fonts comunitàries (Arquebisbat Barcelona, Islamic Relief, Hindu American Foundation, Humanists UK), Parlament sami (procediment de consentiment i Ä’rbb), arxiu Karl Tirén UNESCO, TONO (condicions específiques; ambigüitat en anglès), identificació discogràfica de kantele i djembé. ALLEA 2023 i TENK 2023: text i captures focals concordants; ERA: text indexat quarta edició 15/10/2026 i captures amb portada tercera edició maig 2026; discrepància reproduïda, no resolta; actualitzada referència principal t528 al comunicat d'octubre. [CULTURA_I_INTEGRITAT.md](CULTURA_I_INTEGRITAT.md) documenta fonts i abast. 11 fitxes modificades (t298, t299, t393, t394, t395, t520, t528, t544, t546, t547, t548), 756 intactes; 767 IDs únics, JSON vàlid, ordre, camps, originals i metadades preservats; sense noves referències literals tN absents. INC-036/037 parcials: drets de fitxers i fonts locals, lectura íntegra, versió finesa TENK, contrast visual ERA quarta edició i TR pendents. Següent V144: AT07, enllaços i seguretat tècnica.

## V144 — AT07: enllaços, seguretat tècnica i integritat de la interfície (10/12/2026)

Base: `d8a1243f9cc23aa143b7c34dc0a031569b861a1c`. INC-038: [INVENTARI_ENLLACOS_V144.md](INVENTARI_ENLLACOS_V144.md), 417 destinacions candidates deduplicades, 410 del catàleg i 24 literals de la interfície; 409 URL HTTP(S) explícits en 343 fitxes. Extracció no equivalent a accés. Es conserven els registres anteriors. El conversor d'enllaços preserva la ruta visible, evita enllaçar dominis dins d'adreces de correu o esquemes no admesos, conserva parèntesis equilibrats i rebutja URL amb credencials en la interpretació del navegador. La prova d'expressions regulars s'ha executat amb casos sintètics; no s'ha executat el constructor URL del navegador en aquesta passada.

INC-039: revisió focal t288, t293–295, t411, t417, t456, t508 i t543. t288/t411: aïllament, dependències i límits d'execució; t417: prova d'instrucció contradictòria i absència de connexions operatives; t543: proves en paper i nova aprovació quan canvia una acció. t293–295, t456 i t508 mantenen la simulació i OIA-10. Fonts reconsultades: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html i https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html. No s'ha executat codi generat ni connectat agents a serveis; resta contrastar els altres exemples i executar proves autoritzades amb aïllament real.

INC-040: JSON vàlid, 767 IDs i codis catalans únics, ordre i metadades intactes; 4 fitxes modificades i 763 intactes; 898 referències de descriptors i 360 relacions resoltes. Compilació sintàctica V8 de catalog.js, adaptacio.js, app.js i correspondencies.js. Proves de funcions amb DOM simulat: inicialització, recompte 351/269/147, primera pàgina de 20, cerca INF-A01, filtre d'etapa, filtre d'àmbit E, E1 i navegació directa a un material. Els IDs DOM consultats en aquestes proves existeixen a index.html. No és una prova de navegador; resten etiquetes/teclat, lector de pantalla, contrast, dispositius, render d'enllaços i desplegament. La consulta web a GitHub Pages ha retornat error de l'eina; no s'ha verificat la versió publicada. S'ha ajustat la nota de transparència d'index.html per no donar a entendre una validació funcional exhaustiva.

## Decisió de tancament del lot

17/17 lots executats segons el full de ruta provisional V125–V144 (incloses ampliacions intercalades), no 40/40 incidències resoltes. INC-038–040 continuen parcials. Responsable tècnic: passada HTTP per lots, proves en navegador local i GitHub Pages, teclat i lector de pantalla; docent i responsable TIC: entorn de proves de codi/agents sense credencials ni accions reals. Alternatives: consultar l'original, simulació en paper i accés local al catàleg. Següent V145: consolidació de la fase 4 i porta d'entrada a fase 5; classificar cada residu amb evidència, responsable i condició de represa abans de declarar cap tancament d'incidència.

## V145 — Consolidació de les 40 incidències (10/12/2026)

Base: `a8a5e91598a215a1b08aae39e0ed206cd098b213`. Publicada [MATRIU_TANCAMENT_V145.md](MATRIU_TANCAMENT_V145.md), amb evidència registrada, residu principal, responsable proposat i criteri de represa/tancament per a les 40 incidències. Via principal: D documental/editorial 18; F funcional/tècnica 14; E dependència externa predominant 8. Prioritats 27 P1 i 13 P2. 40 parcials, cap tancament de pare declarat. Actualitzat inventari actiu INC-001 (87 usos directes), INC-030–037 (evidències V139–143) i INC-038 (inventari V144 vigent). Nova comprovació: JSON vàlid, 767 IDs únics, 898 referències de descriptors i 360 relacions resoltes; 767 entrades intactes, cap canvi al catàleg ni a la interfície. Els dos documents OWASP són consultables com a text indexat; GitHub Pages continua inaccessible per l'eina de consulta, sense diagnòstic de caiguda. La matriu no acredita proves funcionals, revisió jurídica experta ni autorització institucional. Següent V146: residus documentals prioritaris i preparació de l'acta de tancament; fase 5 provisional de 12–18 torns, objectiu orientatiu V162.

## V146 — Contrast documental residual prioritari (10/12/2026)

Base: `e9ace99979f53eded15256ec629f070428dbf0f5`. [RESIDUS_PRIORITARIS_V146.md](RESIDUS_PRIORITARIS_V146.md): INC-001/005/015/019/020/023, 87/87 avisos d'edat presents; 171/171 candidats 019-H reclassificats per modalitat; vies d'ajuda catalanes i guia conjunta, alternativa AI Unplugged, condicions i drets Elements of AI, article 4 consolidat del Service Desk i FAQ Creative Commons contrastats focalment. Nota de llicències generals corregida a index.html i README.md. 11 fitxes modificades (t59, t136, t314, t315, t409, t419, t488, t491, t512, t513, t519), 756 intactes; 767 IDs únics, ordre, camps i metadades preservats, JSON i sintaxi vàlids; 898 referències i 360 relacions resoltes. Ruta anglesa AI Unplugged i EUR-Lex directe no accessibles amb text útil a l'eina; no prova de caiguda. No s'han comprovat tots els fitxers, corpus, evidències empíriques, comptes ni entorns. Sis paquets parcials, cap tancament de pare. Següent V147: acta de tancament de fase 4 i pla de validació de fase 5.

## V147 — Acta de tancament de fase 4 i entrada a fase 5 (10/12/2026)

Base: `1e5d7cc0f8260b66f0dc7468bc19e24294461ceb`. Publicades [ACTA_TANCAMENT_FASE4_V147.md](ACTA_TANCAMENT_FASE4_V147.md) i [PLA_VALIDACIO_FASE5.md](PLA_VALIDACIO_FASE5.md). Fase 4 tancada com a etapa, 40 incidències parcials transferides a fase 5 (27 P1, 13 P2; 18 D, 14 F, 8 E), cap paquet declarat resolt. Matriu i inventari actiu concordants; 767 IDs i codis catalans únics, 351 activitats, 269 descriptors, 147 materials; JSON i sintaxi vàlids; 898 referències de descriptors de tipus correcte, 360 relacions de recursos de tipus correcte i recíproques; 87 avisos d'edat presents. Inventari de destinacions candidates: 418 (una alta respecte de V144, cap baixa; no prova HTTP). 767 entrades intactes; no s'ha alterat la interfície. Actualitzades les evidències V146 i el recompte V147 de la matriu. No s'han executat noves proves de navegador, HTTP o PDF. Pla de 15 lots V148–V162, estimació revisable; criteris de prova i porta de publicació amb dependències externes explícites. Següent V148: inventari vigent i fonts prioritàries I.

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

Base: `18aae19ab6210a0068b7c7ab2daa0f68972a3700` (lot 9 de 15 del pla de validació final). [Mapa de pàgines](MAPA_PAGINES.md) · [Fidelitat i currículum](FIDELITAT_I_CURRICULUM.md) · [Càlculs didàctics](CALCULS_DIDACTICS.md): verificada la coincidència binària (`SHA-256 = d7dda8bd03d1c941cbb1fb5c2274a473dc2c11139723f1c1682f308f0ac4d12b`, 4.133.848 bytes) entre `assets/ai_literacy_task_bank_en_2026-12.pdf` i la còpia pública de Faktabaari, completant la verificació binària dels dos PDF oficials. Contrastades mitjançant capa de text les 557 pàgines del banc (`498` pàgines amb fitxa: `351` tasques, `101` materials docents i `46` materials per mostrar a l’alumnat; `59` pàgines estructurals sense fitxa: `3` introductòries, `7` separadors d’etapa, `48` separadors de matèria i `1` pàgina de crèdits; `0` omeses), amb `0` discrepàncies en codis `ref` (`351/351`), títols originals anglesos (`498/498`), llistes `codes` respecte de `Competence descriptions:` (`898/898`) i relacions `related` (`360` recíproques). Contrastats els 53 materials amb taules, xifres o gràfics i rectificada la fila 12 de `t366` (`12: 75 % I` → `12: 75 % C`), actualitzant el solucionari verificat a `t364`, `t365` i `t366` (`5/8`, `9/14`, `12/18`, total `26/40 = 65 %`, `ECE = 18,75` punts percentuals). `INC-027`, `INC-034` i `INC-035` continuen en estat `Parcial`. 3 fitxes modificades (`t364`, `t365`, `t366`), 764 intactes; 412/412 destinacions actives intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 9/15 lots executats (60 %). Següent V157: fidelitat d’afirmacions, càlculs i context.

## V157 — Fidelitat III: afirmacions, càlculs i context (11/12/2026)

Base: `4e0b55423be34c5a25ea2ee264cd85c58abbd0ec` (lot 10 de 15 del pla de validació final). [Fidelitat d’afirmacions V157](FIDELITAT_AFIRMACIONS_V157.md) · [Evidències ambientals](EVIDENCIES_AMBIENTALS.md) · [Estudis científics](ESTUDIS_CIENTIFICS.md) · [Cultura i integritat](CULTURA_I_INTEGRITAT.md): reproduïts programàticament els càlculs prioritaris (`INC-025`–`INC-031`), contrastada en origen la dada d’OpenAI (`0,34 Wh`, ≈ `0,3218 mL`, actualitzada `t213`), incorporats quatre estudis pendents (`Hilke et al., 2025` arXiv:2508.14201 a `t342`; `NewsGuard` + *Harvard Kennedy School*, `Wen et al., 2022` i `Jones i Bergen, 2026`), resolta la quarta versió de les orientacions ERA (`420.225 bytes`, `24` pàgines, octubre 2026, p. impresa `8`, actualitzada `t528`) i revalidades `ALLEA 2023` (p. `12`, `3.1`) i `TENK 2023`. Corregit el codi `MAIG 1` → `MAY1` a `t361` i depurades `t320` i `t343`. Totes `12` incidències vinculades (`INC-020`, `INC-021`, `INC-025`–`INC-031`, `INC-034`, `INC-036`, `INC-037`) romanen en estat `Parcial` amb delimitació explícita de l’abast d’especialistes. 6 fitxes modificades (`t213`, `t320`, `t342`, `t343`, `t361`, `t528`), 761 intactes; 412/412 destinacions actives intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 10/15 lots executats (67 %). Següent V158: coherència lingüística i editorial.

## V158 — Coherència lingüística i editorial (11/12/2026)

Base: `7cd4b83b5674fcf539c75c139a3e081064c9e0b3` (lot 11 de 15 del pla de validació final). [Coherència lingüística V158](COHERENCIA_LINGUISTICA_V158.md) · [Terminologia i descriptors](TERMINOLOGIA_I_DESCRIPTORS.md): cerca de variants sobre les `767` entrades i els `5` fitxers d’interfície (`0` variants no estàndard), verificació de coherència en `168/168` tasques condicionades (avís, modalitat, format i alternativa) i mostreig estratificat de `14` entrades no modificades en Fase 5 (`390` modificades / `377` no modificades). Aplicades `26` correccions editorials i lingüístiques (`LU.3.3` *biaixos algorísmics*; `t475`/`t555`/`t556` *calibratge*; `t365`/`t366` *arrodonits*/*arrodoneix*; `t92`/`t224`/`t228`/`t233` eliminació d’«avaluació avaluació»; `t21`/`t23`/`t45` *Fitxa relacionada:* en singular; i unificació d’apòstrof tipogràfic `’` en `13` entrades). El mostreig no equival a lectura humana íntegra frase per frase ni a contrast del finlandès; `INC-001`, `INC-032`, `INC-033` i `INC-035` continuen `Parcial`. 26 fitxes modificades, 741 intactes; 412/412 destinacions actives intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 11/15 lots executats (73 %). Següent V159: interfície I (navegació i funcionalitat).

## V159 — Interfície I: navegació i funcionalitat (11/12/2026)

Base: `0ab1b327a05e03bf302116733960265175598c1d` (lot 12 de 15 del pla de validació final). [Proves d’interfície V159](PROVES_INTERFICIE_V159.md) · [Seguretat i interfície](SEGURETAT_I_INTERFICIE.md): executats `15` casos funcionals (`UI-01`–`UI-15`) en navegador real sobre el servidor local (`127.0.0.1:8765`) i GitHub Pages (`https://miquelangelfuentes.github.io/cataleg-alfabetitzacio-ia/`), amb `0` errors de consola i `0` fallades de xarxa. Confirmats recomptes (`351`/`269`/`147`), paginació, cerca, filtres combinats, estat buit, vistes, desplegament d’entrades, `#fitxa=t366`, `#fitxa=LU.3.3`, redirecció `#etapa-4` → `correspondencies.html#etapa-4`, `correspondencies.html`, descàrrega HTTP `200` dels dos PDF oficials i desplegament vigent de V158 a GitHub Pages. Verificats `12/12` actius locals i `23/23` URL HTTP(S) de la interfície dins `INVENTARI_ENLLACOS_FASE5.md`. `INC-038` i `INC-040` resten `Parcial` (accessibilitat, teclat, lector de pantalla, contrast i dispositius mòbils corresponen a V160). 0 fitxes modificades, 767 intactes; 412/412 destinacions actives intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 12/15 lots executats (80 %). Següent V160: interfície II (accessibilitat i dispositius).

## V160 — Interfície II: accessibilitat i dispositius (11/12/2026)

Base: `be51921bd754efbbeaa5b85ed74ca7d86aebd5b0` (lot 13 de 15 del pla de validació final). [Accessibilitat i dispositius V160](ACCESSIBILITAT_I_DISPOSITIUS_V160.md) · [Seguretat i interfície](SEGURETAT_I_INTERFICIE.md): aplicada la correcció `<nav class="paging" aria-label="Paginació">` a `index.html`, comprovats en Chromium (`127.0.0.1:8766`) recorregut de teclat complet (`.skip` → `#contingut`, fletxes de vista, `6` filtres, `#entry-t5` i retorn de focus a `#next`), jerarquia d’encapçalaments i regions, mides de clic AA (`>= 24×24 px`) i `0` desbordament horitzontal en `320×568`, `375×812`, `768×1024` i `1280×800`, més `37/37` parelles cromàtiques WCAG 2.1 AA (`15,32:1` text base, `6,30:1`–`7,73:1` àmbits, `3,74:1`–`5,02:1` vores i contorn `#1e67d1`). No es declara conformitat WCAG integral fins a disposar de proves amb lectors de pantalla i dispositius físics; `INC-040` roman `Parcial`. 0 fitxes modificades, 767 intactes; 412/412 destinacions actives intactes. 767 identificadors únics, 898 referències a descriptors i 360 relacions recíproques validats. 13/15 lots executats (87 %). Següent V161: regressions i porta de publicació.

## V161 — Regressions i porta de publicació (11/12/2026)

Base: `22196052760f7db401167fca20d8139199c04403` (lot 14 de 15 del pla de validació final). [Porta de publicació V161](PORTA_PUBLICACIO_V161.md) · [Inventari d’enllaços de fase 5](INVENTARI_ENLLACOS_FASE5.md): executades les comprovacions de regressió sobre `INC-001`–`INC-040` (`0` modificacions al catàleg ni a la interfície). Verificats: `767/767` IDs i codis catalans únics, preservació íntegra d’ordre, pàgines, codis, relacions i modalitats respecte de `1e5d7cc` (`399` entrades actualitzades en fase 5, `368` intactes), `898/898` referències sense encreuaments d’etapa, `360/360` relacions recíproques, `0` referències `tN` trencades, `0` marques d’auditoria a `assets/catalog.js`, `168/168` tasques condicionades amb `Edat i protecció de dades` i alternativa sense IA, identitat binària `SHA-256` dels dos PDF oficials, `12/12` actius locals i `0` enllaços interns trencats en `34` fitxers `*.md`. Reconciliades les `411/411` destinacions actives + `1` vigent només a `README.md` (`412` amb resultat; `0` mancances) i comprovat en línia a GitHub Pages el desplegament de `V160` (`nav.paging[aria-label="Paginació"]`, `#fitxa=t366`, `#fitxa=LU.3.3` i `correspondencies.html#etapa-4` amb `0` errors). Avaluats els `40/40` paquets (`27` P1 mitigats editorialment, `13` P2 documentats, cap risc P1 sense mitigació; tots `Parcial`): versió declarada **apta per a publicació condicionada amb restriccions i dependències externes documentades**, no declarada «apta sense restriccions». `0` fitxes modificades (`767` intactes); `412/412` destinacions inventariades intactes. `14/15` lots executats (`93 %`). Següent `V162`: informe final, versió estable i manteniment.

## V162 — Informe final, versió estable condicionada i manteniment (11/12/2026)

Base: `61cc3bd6f78b56cb14831d8ad8ef92f152904c52` (lot 15 de 15, tancament de la fase 5). [Informe final de fase 5 (V162)](INFORME_FINAL_FASE5_V162.md) · [Manteniment](MANTENIMENT.md) · [Porta de publicació V161](PORTA_PUBLICACIO_V161.md): emesa l’acta de tancament de la fase 5 i l’informe final de cobertura documental (`412/412` destinacions, `168/168` tasques condicionades amb edat i alternativa), curricular (`SHA-256` dels dos PDF, `269/269` descriptors, `557/557` pàgines, `53` taules, `INC-025`–`031`), lingüística (`767` entrades + `14` mostres estratificades + `26` correccions) i tècnica (`UI-01`–`UI-15`, teclat, `37/37` WCAG AA, desplegament Pages `V160`). Publicat el registre de manteniment amb fites `2026`–`2028` (`17/12/2026`, `01/01/2027`, `01/06/2027`, `02/12/2027`, `02/08/2028`), rols responsables i protocol de regressió, i actualitzat l’accés documental a `README.md`. Declaració honesta: **versió estable condicionada (`V162`)** per a consulta docent amb restriccions i dependències externes documentades (no declarada validada sense restriccions; `40/40` paquets en estat `Parcial`). `0` fitxes modificades (`767` intactes; `898` referències, `360` relacions recíproques); `412/412` destinacions inventariades intactes (`411` actives + `1` a `README.md`). `15/15` lots executats (`100 %`). Fase 5 tancada.

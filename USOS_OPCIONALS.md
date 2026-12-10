# Usos opcionals i indirectes — V129

Base: `39fb993b573b9a4ccac78935151abc1afffbeaa9`. Cribratge de les 351 activitats, a partir de mode, format, Activitat i Orientacions per al docent. La cerca textual és heurística, no certifica que no hi hagi altres usos implícits. 267 activitats no classificades com a ús directe al punt de partida; 101 coincidències amb indicadors amplis d’opcionalitat (incloent falsos positius). S’han ampliat les comprovacions amb una segona cerca contextual de 26 activitats sense ús directe i la revisió dels 13 simuladors i 3 exercicis digitals. Els 69 registres de demostració docent tenen ara un avís explícit d’operador, permisos i alternativa. Els avisos no substitueixen una comprovació de la modalitat o l’autorització institucional.

## Canvis de mode o format

| ID | Mode anterior | Mode nou | Format nou |
| --- | --- | --- | --- |
| t205 | Simulador educatiu | Ús directe per l’alumnat | L’alumne utilitza IA generativa |
| t211 | Simulador educatiu | Ús directe per l’alumnat | L’alumne utilitza IA generativa |
| t290 | Simulador educatiu | Simulador educatiu | L’alumne utilitza serveis que ensenyen com funciona la IA |
| t337 | Simulador educatiu | Sense ús directe d’IA | No digital / basat en la consulta |
| t455 | Exercici digital | Sense ús directe d’IA | No digital |
| t535 | Sense ús directe d’IA | Ús directe per l’alumnat | L’estudiant utilitza IA generativa |

## Cribratge reproduïble

Cerca principal sobre Activitat i Orientacions per al docent: `\b(?:opcional|opcionalment|si (?:escau|es vol|es compleixen|s’ha validat|el centre|l’accés|disposeu|ho permet|es fa|empreu|utilitzeu)|podeu (?:utilitzar|emprar|fer servir|demanar|provar|consultar|comparar|generar|configurar)|amb una eina autoritzada|amb un servei autoritzat|demostració|simulador)\b` (flags iu). Candidats: t6, t8, t10, t15, t16, t18, t25, t26, t28, t31, t32, t33, t37, t39, t40, t41, t42, t50, t51, t53, t54, t55, t56, t59, t61, t62, t66, t71, t74, t75, t76, t77, t78, t83, t84, t90, t91, t92, t95, t98, t101, t102, t105, t108, t114, t121, t131, t136, t137, t144, t148, t155, t156, t160, t162, t163, t166, t167, t169, t171, t173, t175, t177, t178, t179, t180, t184, t185, t187, t193, t202, t205, t211, t224, t226, t237, t242, t246, t248, t249, t270, t276, t291, t292, t298, t311, t342, t343, t345, t348, t362, t386, t390, t453, t456, t484, t519, t528, t535, t539, t549.

Cerca complementària sobre les fitxes sense ús directe: `demostració|opcional|el docent (?:mostra|gestiona|presenta|pot)|eina autoritzada|simulador|somekone|teachable machine`. Candidats: t25, t28, t38, t40, t50, t59, t83, t84, t136, t166, t178, t193, t201, t214, t223, t237, t325, t345, t348, t362, t371, t405, t410, t456, t507, t535. Falsos positius evidents: t84 (demostració d’un dispositiu elèctric), t201 (reflexió posterior), t325 (missatges simulats), t348 (prevenció sense clonar veu). No es modifiquen per aquest motiu.

## Dependències i decisions

- INC-001, part editorial: criteris d’edat/curs i avisos, simuladors específics, demostracions i alternatives; comprovació del mode i del format en el lot. Es documenta com a completada aquesta passada, no l’exhaustivitat de tots els usos implícits. Residus: centre/equip directiu (configuració i autorització), proveïdor (condicions concretes), DPD quan pertoqui (tractament); abans d’ús real cal verificar modalitat, edat, permisos i alternativa. INC-001 es manté parcial fins a la consolidació final de dependències i la revisió residual.
- INC-006: la modalitat autoritzada no acredita la licitud de cada tractament, ni l’absència de fluxos externs; es manté parcial.
- INC-007–010/011/013/018/019: les proves funcionals i contractes concrets continuen pendents; no es fan comptes ni proves amb dades personals.

Modes finals: Sense ús directe d’IA: 183; Demostració docent: 69; Simulador educatiu: 10; Exercici digital: 2; Ús directe per l’alumnat: 87. 767 IDs únics, 106 fitxes modificades, 661 intactes; ordre, codis, pàgines, relacions i altres metadades intactes. No s’ha executat el navegador.

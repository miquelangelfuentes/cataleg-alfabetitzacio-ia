# Registre de manteniment i calendari de revalidació (V162)

Base: `61cc3bd6f78b56cb14831d8ad8ef92f152904c52`. Data: 11/12/2026. Document vinculat a l’[Acta de tancament de la fase 5 (V162)](INFORME_FINAL_FASE5_V162.md) i a la [Porta de publicació V161](PORTA_PUBLICACIO_V161.md). Aquest registre fixa el calendari de revisió periòdica, les responsabilitats externes per als `40` paquets oberts (`INC-001`–`INC-040`) i el protocol mínim de regressió abans de modificar el catàleg o la interfície.

## 1. Fites de revalidació amb data fixa (`2026`–`2028`)

| Data límit / fita | Incidències vinculades | Objecte de la revalidació | Rol proposat | Document de referència |
| --- | --- | --- | --- | --- |
| `17/12/2026` | `INC-003` (`t416`, `t417`) | Transició programada de *Gems* a *skills* a Google Gemini / Classroom i revisió de controls del compte personal vs. educatiu | Administrador Google / Centre / DPD | [Modalitats i drets V154](MODALITATS_I_DRETS_V154.md) · [Matriu de serveis d’IA](MATRIU_SERVEIS_IA.md) |
| `01/01/2027` | `INC-004` (`t416`, `t422`) | Entrada en vigor de les noves condicions de Perplexity (`18+` i majoria d’edat a la secció `1.1`) i revalidació obligatòria abans de cap ús escolar | Centre / DPD / Proveïdor | [Modalitats i drets V154](MODALITATS_I_DRETS_V154.md) · [Matriu de serveis d’IA](MATRIU_SERVEIS_IA.md) |
| `01/06/2027` | `INC-003` | Revalidació obligatòria de *Gems* / *skills* a Google Workspace for Education i continuïtat de permisos d’administració | Administrador Google / DPD | [Matriu de serveis d’IA](MATRIU_SERVEIS_IA.md) · [Incidències residuals](INCIDENCIES.md) |
| `02/12/2027` i `02/08/2028` | `INC-020` | Fites del calendari consolidat d’aplicació de l’article `113` del Reglament europeu d’IA (`(UE) 2024/1689`) | Assessor jurídic / DPD / Editor | [Drets i llicències](DRETS_I_LLICENCIES.md) |

## 2. Responsabilitats proposades i condicions de represa (`INC-001`–`INC-040`)

Cap paquet `INC-001`–`INC-040` no queda tancat en finalitzar la fase 5; la represa o resolució de cada grup correspon als rols següents (no a persones individuals assignades):

| Rol proposat | Paquets vinculats | Condició mínima de represa i criteri d’acceptació |
| --- | --- | --- |
| **Centre educatiu, equip directiu i DPD** | `INC-001`–`INC-006`, `INC-019`, `INC-020`, `INC-022`, `INC-023` | Validar base jurídica, contracte o acord d’encàrrec, configuració del tenant (`Workspace`, `M365`, serveis d’IA), permisos familiars i registre d’activitats de tractament per cada modalitat; si manca autorització, aplicar l’alternativa sense dades o fora de línia. |
| **Equip TIC i docents en dispositius autoritzats** | `INC-007`–`INC-014`, `INC-016`–`INC-018`, `INC-024`, `INC-038`, `INC-039`, `INC-040` | Executar proves funcionals amb dades sintètiques/fictícies sense comptes d’alumnat (`Generation AI`, `Google TM` àudio/postures, `AI-to`, `Experience AI`, `Scratch` WebGL, `CodeAI`, `CoCo`, `Blob Opera`, reconeixedors de veu, entorns agentius aïllats), revisar les `30` destinacions amb bloqueig o JavaScript i completar proves manuals amb lectors de pantalla i dispositius mòbils físics. |
| **Professionals sectorials, orientadors, juristes i comunitats** | `INC-021`, `INC-028`, `INC-029`, `INC-031`, `INC-036`, `INC-037` | Validar protocols reals de salut, al·lèrgens i taller abans de cap pràctica física; contrastar expedients judicials complets i criteris vigents de preinscripció/PAU; obtenir aclariments directes amb comunitats locals, TONO i tribunals/comitès d’ètica (`TENK` en finlandès i reglaments de centre). |
| **Equip editorial, lingüístic i curricular** | `INC-015`, `INC-025`–`INC-027`, `INC-030`, `INC-032`–`INC-035` | Resoldre llicències individuals de plantilles i peces de tercers; seguir nous estudis i microdades científiques/ambientals (`PMC13214042`, `SPM.1` de l’IPCC); completar la lectura humana frase per frase de les `767` entrades; efectuar la revisió comparada amb el finlandès original, la inspecció visual de les `557` pàgines i la revisió curricular exhaustiva per matèries. |

## 3. Protocol mínim de regressió abans de qualsevol canvi futur

Abans de publicar modificacions a `assets/catalog.js` o als fitxers web (`index.html`, `correspondencies.html`, `app.js`, `adaptacio.js`, `correspondencies.js`, `style.css`), cal comprovar tots els punts següents:

1. **Identificadors i estructura**: mantenir els `767` identificadors i codis catalans estables (afegint noves entrades només al final), `898` referències de tasca a descriptor sense encreuaments d’etapa, `360` relacions `related` recíproques i `0` referències literals `tN` trencades o etiquetes internes d’auditoria (`V1xx`, `INC-xxx`, `RES-xxx`) dins `assets/catalog.js`.
2. **Protecció en tasques condicionades**: garantir que tota tasca amb `mode != Sense ús directe d’IA` mantingui el camp `Edat i protecció de dades` i una alternativa didàctica explícita sense IA.
3. **Inventari d’enllaços i documentació**: actualitzar [INVENTARI_ENLLACOS_FASE5.md](INVENTARI_ENLLACOS_FASE5.md) davant qualsevol alta, baixa o substitució d’URL al catàleg o a la interfície i verificar `0` enllaços Markdown interns trencats arreu del repositori.
4. **Interfície, accessibilitat i desplegament**: validar sense errors de consola ni fallades de xarxa en navegador real, revisar navegació amb teclat, regions i contrast WCAG 2.1 AA si s’edita HTML/CSS/JS, i verificar la versió publicada a GitHub Pages.
5. **Traçabilitat**: no tancar cap incidència pare d’[Incidències residuals](INCIDENCIES.md) per una simple correcció editorial o una resposta HTTP `200`, i registrar data, base, operació real i límits observats als registres de seguiment.

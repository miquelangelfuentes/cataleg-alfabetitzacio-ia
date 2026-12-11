# Acta de tancament de la fase 5 i informe final de cobertura — V162

Data: 11/12/2026. Base verificada: `61cc3bd6f78b56cb14831d8ad8ef92f152904c52` (`main`). Lot `15/15` (`100 %`) del [Pla de validació final](PLA_VALIDACIO_FASE5.md). Aquest document formalitza el tancament de la fase 5 i consolida la cobertura documental, curricular, lingüística i tècnica assolida entre `V148` i `V162`.

> [!IMPORTANT]
> **Abast del tancament de fase**: es tanca la fase 5 com a etapa de validació final, **no** els `40` paquets d’incidències residuals (`INC-001`–`INC-040`), que continuen en estat `Parcial`. Aquesta acta no certifica compliment legal, autorització de centre o de delegat de protecció de dades (DPD), lectura humana íntegra frase per frase ni conformitat WCAG integral.

## 1. Resum d’execució dels 15 lots de la fase 5 (`V148`–`V162`)

També s’han preservat íntegrament les tres actualitzacions intercalades a `main` (`df82691`, `f563e2b`, `25f4b30`), juntament amb el complement de `V154` (`d903d9c`).

| Lot | Commit a `main` | Bloc i execució principal | Documents de suport |
| --- | --- | --- | --- |
| `V148` | `a97a87a` | Inventari vigent d’enllaços (`417`) i fonts prioritàries I (salut, Service Desk, EUR-Lex JavaScript, ACSA) | [Inventari d’enllaços de fase 5](INVENTARI_ENLLACOS_FASE5.md) |
| `V149` | `55f42c0` | Enllaços II: serveis d’IA i eines educatives (`129` rutes consultades; `181/414` acumulades) | [Inventari d’enllaços de fase 5](INVENTARI_ENLLACOS_FASE5.md) |
| `V150` | `ad74590` | Enllaços III: estudis, dades i fonts sectorials (`101` rutes consultades; `279/411` acumulades) | [Inventari d’enllaços de fase 5](INVENTARI_ENLLACOS_FASE5.md) |
| `V151` | `1d24a9b` | Enllaços IV: `411/411` destinacions amb resultat, `7` àncores BOE i orientacions `8382` / TR `8043` (`209` fitxes actualitzades) | [Inventari d’enllaços de fase 5](INVENTARI_ENLLACOS_FASE5.md) |
| `V152` | `15f9b86` | Proves educatives I: Google Teachable Machine (imatge + ZIP TensorFlow.js local verificat per `SHA-256`) i bloquejos Generation AI | [Proves de les eines educatives](PROVES_EINES_EDUCATIVES.md) |
| `V153` | `6807c7c` | Proves educatives II: Two Truths & AI (ronda completa sense compte), ML4Kids temporal, C2PA, `4` WER, `8` casos de supervisió i bloquejos (`8` fitxes) | [Proves de les eines educatives](PROVES_EINES_EDUCATIVES.md) |
| `V154` | `dfe6eea`, `db44f3e`, `d903d9c` | Modalitats institucionals i drets (`168/168` tasques condicionades, `171` entrades `019-H`, rols centre/DPD/titulars, Aprenentatge guiat Classroom) | [Modalitats i drets V154](MODALITATS_I_DRETS_V154.md) · [Matriu de serveis d’IA](MATRIU_SERVEIS_IA.md) · [Drets i llicències](DRETS_I_LLICENCIES.md) |
| `V155` | `18aae19` | Fidelitat I: `SHA-256` del PDF oficial de descriptors (`696.787 bytes`), `269/269` descriptors verificats, `4` correccions i `15` harmonitzacions OPS | [Terminologia i descriptors](TERMINOLOGIA_I_DESCRIPTORS.md) · [Fidelitat i currículum](FIDELITAT_I_CURRICULUM.md) |
| `V156` | `4e0b554` | Fidelitat II: `SHA-256` del banc (`4.133.848 bytes`, `557` pàgines mapejades, `0` omeses), `53` taules i correcció `t364`–`t366` (`75 % C`, `ECE = 18,75 pp`) | [Mapa de pàgines](MAPA_PAGINES.md) · [Càlculs didàctics](CALCULS_DIDACTICS.md) · [Fidelitat i currículum](FIDELITAT_I_CURRICULUM.md) |
| `V157` | `7cd4b83` | Fidelitat III: càlculs `INC-025`–`INC-031`, OpenAI (`0,34 Wh`), `4` estudis nous, ERA 4a ed. (oct. 2026, p. 8), `t361` (`MAY1`) i `t528` (`6` fitxes) | [Fidelitat d’afirmacions V157](FIDELITAT_AFIRMACIONS_V157.md) · [Evidències ambientals](EVIDENCIES_AMBIENTALS.md) · [Estudis científics](ESTUDIS_CIENTIFICS.md) · [Cultura i integritat](CULTURA_I_INTEGRITAT.md) |
| `V158` | `0ab1b32` | Coherència lingüística i editorial: cerca sobre `767` entrades + `5` fitxers UI, `168/168` tasques, mostreig (`14`) i `26` correccions (`LU.3.3`, apòstrofs) | [Coherència lingüística V158](COHERENCIA_LINGUISTICA_V158.md) · [Terminologia i descriptors](TERMINOLOGIA_I_DESCRIPTORS.md) |
| `V159` | `e473d94`, `be51921` | Interfície I: `15` casos funcionals (`UI-01`–`UI-15`) en Chromium local i GitHub Pages (`0` errors), PDF `200`, `12/12` actius i `23/23` URL UI | [Proves d’interfície V159](PROVES_INTERFICIE_V159.md) · [Seguretat i interfície](SEGURETAT_I_INTERFICIE.md) |
| `V160` | `2219605` | Interfície II: correcció `<nav class="paging">` a `index.html`, teclat sense trampes, `0` desbordament en `320`–`1280 px` i `37/37` contrast WCAG 2.1 AA | [Accessibilitat i dispositius V160](ACCESSIBILITAT_I_DISPOSITIUS_V160.md) · [Seguretat i interfície](SEGURETAT_I_INTERFICIE.md) |
| `V161` | `61cc3bd` | Regressions i porta de publicació: integritat estructural (`0` regressions), reconciliació `411+1=412`, Pages `V160` en línia i matriu `INC-001`–`040` | [Porta de publicació V161](PORTA_PUBLICACIO_V161.md) |
| `V162` | Lot actual | Consolidació final: acta de tancament de fase 5, informe final de cobertura, declaració de versió estable condicionada i registre de manteniment | [Informe final de fase 5](INFORME_FINAL_FASE5_V162.md) · [Manteniment](MANTENIMENT.md) |

## 2. Informe final de cobertura i límits publicats

### 2.1 Cobertura documental i d’enllaços (`V148`–`V151`, `V154`, `V157`, `V161`)
- **Enllaços**: `411/411` destinacions actives al catàleg i la interfície (`404` literals a `assets/catalog.js`, `23` als `6` fitxers d’interfície amb `17` compartides, més `https://Code.org` expandida per `app.js`) i `1` ruta vigent només a `README.md` (`REVISIO.md`, retirada d’`index.html` a `25f4b30`) = **`412/412` destinacions inventariades amb resultat** (`0` adreces sense inventariar; `30` limitacions d’accés automatitzat, JavaScript o compte documentades individualment i `20` baixes històriques registrades).
- **Modalitats i mitigació de risc `P1`**: de les `351` tasques, `183` no requereixen ús directe d’IA i `168` són d’ús condicionat (`87` ús directe per l’alumnat, `69` demostració docent, `10` simulador educatiu i `2` exercici digital); totes `168/168` inclouen `Edat i protecció de dades` i alternativa explícita sense IA. Totes `27/27` incidències `P1` queden mitigades editorialment amb restricció d’ús, avís o alternativa.
- **Fonts primàries datades**: orientacions generals del Departament (`8382`, setembre de 2026) i treball de recerca (`8043`, octubre de 2026), *ERA Living Guidelines* (4a edició, octubre de 2026, `24` p., p. impresa `8`), `ALLEA 2023`, `TENK 2023`, dada d’OpenAI/Altman (juny de 2025, `0,34 Wh`, sense metodologia publicada) i els estudis científics incorporats a `V157`.
- **Límits**: l’evidència pública no equival a autorització institucional de centre, contracte de tractament de dades, inspecció jurídica íntegra ni permís de reutilització d’elements de tercers.

### 2.2 Cobertura curricular i de fidelitat als originals (`V155`–`V157`)
- **Equivalència binària**: verificada per `SHA-256` la coincidència exacta dels dos PDF locals (`assets/ai_literacy_competence_descriptions_3.0_en.pdf`, `696.787 bytes`; `assets/ai_literacy_task_bank_en_2026-12.pdf`, `4.133.848 bytes`) amb les còpies públiques de Faktabaari.
- **Exhaustivitat estructural i de dades**: `269/269` descriptors verificats contra les `32` pàgines de taules; `557/557` pàgines del banc classificades (`498` fitxes + `59` pàgines estructurals, `0` omeses); `898/898` referències de tasca a descriptor sense encreuaments d’etapa; `360/360` relacions `related` recíproques; `19/19` competències AILit; `53` materials numèrics/taules contrastats (corregit `t364`–`t366`, `ECE = 18,75 pp`); i reproducció programàtica dels càlculs `INC-025`–`INC-031`.
- **Límits**: no s’ha fet inspecció visual pàgina per pàgina de maquetació de les `557` pàgines ni contrast comparat amb l’original en finlandès (`INC-033`, `INC-034`), ni s’estableix equivalència curricular oficial vinculant (`INC-035`).

### 2.3 Cobertura lingüística i editorial (`V158`)
- **Abast executat**: cerca sistemàtica de variants sobre totes `767` entrades i `5` fitxers d’interfície (`0` variants no estàndard a la interfície), revisió contextual de les fitxes modificades en fase 5 (`399` modificades acumulades i `368` intactes entre `1e5d7cc` i `2219605`), mostreig estratificat de `14` entrades no modificades (`1` material i `1` descriptor per etapa) i `26` correccions aplicades (`LU.3.3` *biaixos algorísmics*, *calibratge*, *arrodonits*/*arrodoneix*, supressió de duplicació, *Fitxa relacionada:* i apòstrofs tipogràfics `’`).
- **Límits**: el mostreig estratificat i la cerca de variants no equivalen a una lectura humana íntegra frase per frase de les `767` entrades (`INC-032`).

### 2.4 Cobertura tècnica, funcional i d’accessibilitat (`V152`–`V153`, `V159`–`V161`)
- **Eines educatives**: provats sense compte ni dades personals Google Teachable Machine (imatge sintètica i exportació local TensorFlow.js `ZIP`), Two Truths & AI (ronda completa), Machine Learning for Kids (llista temporal i privacitat vigent) i comprovacions locals (`2` mostres C2PA, `4` càlculs WER, `8` casos de supervisió); documentats els bloquejos o requisits de compte de Generation AI, AI-to, Experience AI, Scratch WebGL, CodeAI, CoCo i Blob Opera (`PROVES_EINES_EDUCATIVES.md`).
- **Interfície i accessibilitat**: `15` casos funcionals (`UI-01`–`UI-15`) superats en Chromium local i GitHub Pages; correcció semàntica `<nav class="paging" aria-label="Paginació">` a `index.html` verificada en línia a GitHub Pages (`V161`); recorregut exclusiu amb teclat sense trampes, mides d’àrea de clic AA (`>= 24×24 px`), `0` desbordament horitzontal en `320`–`1280 px` i `37/37` parelles cromàtiques WCAG 2.1 AA, tot amb `0` errors de consola i `0` fallades de xarxa.
- **Límits**: queden pendents les proves manuals amb lectors de pantalla i en dispositius físics (`INC-040`), així com les proves en entorns autoritzats de centre de les eines bloquejades.

## 3. Avaluació final de la porta de publicació i declaració d’estat (`V162`)

| Criteri de la porta de publicació (`PLA_VALIDACIO_FASE5.md`) | Estat final a `V162` |
| --- | --- |
| 1. `767` IDs/codis únics; ordre i relacions preservats; JSON/sintaxi vàlids; `0` referències internes trencades | Complert (`0` regressions a `V161`–`V162`) |
| 2. Inventari d’enllaços amb resultat i fonts primàries datades | Complert (`412/412` destinacions amb resultat; `0` mancances) |
| 3. `40` paquets amb decisió explícita; cap `P1` sense mitigació ni alternativa | Complert per a publicació condicionada (`27/27` `P1` mitigats; `40/40` `Parcial`) |
| 4. Proves tècniques i d’accessibilitat amb cobertura real i límits publicats | Complert amb límits publicats (navegador real + Pages + contrast `37/37` AA) |
| 5. Informe final de cobertura, versió estable i registre de manteniment | Complert ([INFORME_FINAL_FASE5_V162.md](INFORME_FINAL_FASE5_V162.md) i [MANTENIMENT.md](MANTENIMENT.md)) |

### Declaració formal de versió estable condicionada (`V162`)
1. **Versió publicada a `main`**: **Versió estable condicionada (`V162`) — apta per a consulta i ús docent amb restriccions i dependències externes documentades**. Compleix els cinc criteris de la porta de publicació com a catàleg condicionat, sense errors estructurals ni riscos `P1` recomanats sense mitigació.
2. **Reserva explícita**: **No es declara «versió validada sense restriccions»** perquè tots `40` paquets d’incidències romanen en estat `Parcial` a l’espera d’autoritzacions de centre/DPD, contractes, proves funcionals en dispositius d’aula, permisos de tercers, validacions sectorials/jurídiques i proves amb lectors de pantalla.

Per reprendre cada paquet pendent i seguir les fites amb data fixa (`2026`–`2028`), consulteu [Manteniment](MANTENIMENT.md), [Porta de publicació V161](PORTA_PUBLICACIO_V161.md) i [Incidències residuals](INCIDENCIES.md).

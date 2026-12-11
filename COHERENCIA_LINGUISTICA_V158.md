# Coherència lingüística i editorial — V158

Base: `7cd4b83b5674fcf539c75c139a3e081064c9e0b3`. Data: 11/12/2026 (lot 11 de 15 del pla de validació final; incidències vinculades: `INC-001`, `INC-032`, `INC-033`, `INC-035`, totes en estat `Parcial`). Aquest informe documenta la cerca sistemàtica de variants sobre totes les `767` entrades del catàleg i els `5` fitxers d’interfície, la lectura contextual de les fitxes modificades i d’un mostreig estratificat de la resta, i la coherència entre avisos, modalitat i alternativa.

## 1. Cerca de variants sobre `767` entrades i `5` fitxers d’interfície

Comprovació automatitzada sobre els camps textuals en català de `assets/catalog.js` (excloent adreces web i títols originals en anglès) i sobre `index.html`, `correspondencies.html`, `app.js`, `adaptacio.js` i `correspondencies.js` (`0` variants no estàndard als cinc fitxers d’interfície).

| Variant o element comprovat | Criteri editorial i font | Abans (V157) | Després (V158) | Decisió i fitxes afectades |
| --- | --- | ---: | ---: | --- |
| `algorisme` / `algoritme` | Preferència editorial `algoritme`; TERMCAT admet ambdues | `0` / `38` | `0` / `38` | Conservar `algoritme` (`0` usos d’`algorisme`) |
| `biaix(os) algorítmic(s)` / `biaix(os) algorísmic(s)` | Denominació TERMCAT `biaix algorísmic` | `1` / `5` | `0` / `6` | Harmonitzat descriptor `LU.3.3`; altres usos de `pensament/sistemes algorítmics` conservats |
| `prompt` / `indicació` | TERMCAT i criteri editorial: `indicació` | `0` / `413` | `0` / `413` | Sense aparicions de `prompt` en català |
| `chatbot` / `xatbot` | Criteri editorial: `bot de conversa` | `0` / `0` | `0` / `0` | Sense aparicions residuals |
| `feedback` / `retroalimentació` / `retroacció` | TERMCAT: `retroacció` | `0` / `0` / `77` | `0` / `0` / `77` | Sense calcs ni anglicismes |
| `calibració` / `calibratge` | Coherència interna amb el terme `calibratge` | `3` / `14` | `0` / `17` | Harmonitzades `t475`, `t555` i `t556` a `calibratge` |
| `arredon*` / `arrodon*` | Forma estàndard del Diccionari de l’Institut d’Estudis Catalans (DIEC): `arrodonir` | `2` / `1` | `0` / `3` | Corregides `t365` i `t366` a `arrodonits` / `arrodoneix` |
| `l'IA` / `l’IA` vs. `la IA` | Concordança normativa catalana: `la IA` | `0` / `629` | `0` / `629` | Correcte a tot el catàleg |
| `avaluació avaluació` (mot duplicat) | Neteja tipogràfica | `4` | `0` | Eliminada la repetició a `t92`, `t224`, `t228` i `t233` |
| `Fitxes relacionades:` amb 1 fitxa vinculada | Concordança de nombre | `3` | `0` | Corregides `t21`, `t23` i `t45` a `Fitxa relacionada:` (`t318` manté `LI Y1 i LI L1`) |
| Apòstrof recte `'` en text català | Ortotipografia uniforme (`’`) | `27` (`13` entrades) | `0` | Unificat en `t298`–`t299`, `t305`–`t307`, `t393`–`t395`, `t520`, `t528`, `t546`–`t548`; preservada la cita anglesa `hasn't` |

## 2. Cobertura de lectura contextual i mostreig estratificat

- **Entrades revisades i modificades en la Fase 5 (`1e5d7cc..7cd4b83`)**: `390` de `767` entrades (`50,8 %`: `351` activitats, `35` materials i `4` descriptors) han estat objecte de revisió i edició contextual en els lots `V148`–`V157`.
- **Resta no modificada en la Fase 5 (`377` de `767`, `49,2 %`: `112` materials i `265` descriptors)**: s’ha realitzat un **mostreig estratificat** de `14` entrades no modificades (`1` material i `1` descriptor per cadascuna de les `7` etapes educatives: `t21`, `VA.2.6`, `t45`, `EO.2.6`, `t119`, `36.1.3`, `t275`, `79.2.10`, `t399`, `LU.2.9`, `t515`, `AM.2.11`, `t552`, `KA.2.11`), el qual ha permès detectar la discordança singular/plural a `t21` i `t45` (estesa tot seguit a `t23`).
- **Coherència d’etiquetes transversals (`INC-035`)**: mantingudes les denominacions oficials per etapa harmonitzades a V155 (`VASU`, `EOPS`, `OPS`, `LOPS`, `YTO`) i depurats els quatre errors de còpia en `Currículum finlandès (OPS)` (`t92`, `t224`, `t228`, `t233`).

## 3. Coherència entre avisos, modalitat, format i alternativa (`INC-001`)

| Modalitat (`351` tasques) | Recompte | Format associat | Avís `Edat i protecció de dades` | Alternativa sense IA / fora de línia |
| --- | ---: | --- | --- | --- |
| `Sense ús directe d’IA` | `183` | `154` sense dispositius, `9` consulta, `18` jocs/debat, `2` digital | No requereix ús directe | Basades en materials impresos, debat o consulta |
| `Demostració docent` | `69` | `55` docent, `14` personal educatiu | `69 / 69` presents | `69 / 69` amb alternativa explícita |
| `Ús directe per l’alumnat` | `87` | `85` IA generativa, `1` cercador, `1` simulador | `87 / 87` presents | `87 / 87` amb alternativa explícita |
| `Simulador educatiu` | `10` | `8` simulador / Generation AI, `2` activitat digital | `10 / 10` presents | `10 / 10` amb alternativa explícita |
| `Exercici digital` | `2` | `2` activitat digital | `2 / 2` presents | `2 / 2` amb alternativa explícita (inclosa `t349` amb dossier fora de línia) |

## 4. Límits i estat

Aquesta cerca automatitzada de variants, la revisió contextual de les `26` fitxes afectades (`t21`, `t23`, `t45`, `t92`, `t224`, `t228`, `t233`, `t298`, `t299`, `t305`, `t306`, `t307`, `t365`, `t366`, `t393`, `t394`, `t395`, `t475`, `t520`, `t528`, `t546`, `t547`, `t548`, `t555`, `t556`, `LU.3.3`) i el mostreig estratificat de `14` entrades no modificades **no equivalen a una lectura humana íntegra frase per frase de totes les `767` entrades** ni substitueixen el contrast amb el text finès original ni l’autorització institucional dels centres. Les quatre incidències vinculades (`INC-001`, `INC-032`, `INC-033`, `INC-035`) romanen en estat `Parcial`.

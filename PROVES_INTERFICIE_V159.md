# Proves funcionals d’interfície i desplegament — V159

Base: `0ab1b327a05e03bf302116733960265175598c1d`. Data: 11/12/2026 (lot 12 de 15 del pla de validació final; incidències vinculades: `INC-038` i `INC-040`, ambdues en estat `Parcial`). Aquest registre documenta les proves funcionals reproduïbles en navegador real (local i GitHub Pages) i en separa estrictament l’abast respecte de la simulació prèvia del Document Object Model (DOM) de V144 i de l’auditoria d’accessibilitat i dispositius mòbils prevista per a V160.

## 1. Separació d’entorns de verificació

| Entorn | Lot | Abast executat i evidència | Límits |
| --- | --- | --- | --- |
| DOM simulat (`V8`) | V144 | Compilació sintàctica, inicialització i recomptes simulats sobre Node/V8 (`SEGURETAT_I_INTERFICIE.md`) | No prova motor de renderització, xarxa ni interacció real en navegador |
| Navegador real local (`http://127.0.0.1:8765/`) | V159 | `12` casos funcionals (`UI-01`–`UI-12`) sobre servidor HTTP local en Chromium (`py -m http.server 8765`) sense errors de consola (`0`) ni fallades de xarxa (`0` codis HTTP ≥ 400) | Servidor local de desenvolupament; no inclou navegació només per teclat, lector de pantalla ni contrast WCAG (reservats a V160) |
| Desplegament públic a GitHub Pages (`https://miquelangelfuentes.github.io/cataleg-alfabetitzacio-ia/`) | V159 | `3` casos de càrrega real (`UI-13`–`UI-15`: catàleg principal, correspondències, enllaços directes `#fitxa=t366` i `#fitxa=LU.3.3` i PDF del banc) amb HTTP `200`, `0` errors de consola i `0` fallades de xarxa | Confirma publicació vigent de `0ab1b32` (V158, previ al commit V159); no inclou auditoria d’accessibilitat ni proves en dispositius mòbils (V160) |

## 2. Casos de prova reproduïbles (`UI-01`–`UI-15`)

| ID | Entorn | Operació executada | Resultat esperat i observat | Errors consola / xarxa | Veredicte |
| --- | --- | --- | --- | --- | --- |
| `UI-01` | Local (`127.0.0.1:8765/index.html`) | Càrrega inicial del catàleg | HTTP `200`; recomptes `351` activitats, `269` descriptors, `147` materials; estat `351 activitats - 1–20`; pàgina `1 de 18` (`#prev` desactivat, `#next` actiu) | `0` / `0` | Superada |
| `UI-02` | Local | Clic a `#next` i després a `#prev` | Avança a `351 activitats - 21–40` (`2 de 18`, `#prev` actiu) i retorna a `1 de 18` (`#prev` desactivat) | `0` / `0` | Superada |
| `UI-03` | Local | Cerca `#query = "INF-A01"` i botó `Esborreu els filtres` | Filtra a `1 activitat - 1–1` (*Quin dispositiu pot parlar?*); en reiniciar restaura `351 activitats - 1–20` | `0` / `0` | Superada |
| `UI-04` | Local | Filtres combinats (`Batxillerat`, àmbit `E`, competència `E6`, `Ús directe per l’alumnat`) | Mostra `2 activitats - 1–2`: `BAT-A43` i `BAT-A56` | `0` / `0` | Superada |
| `UI-05` | Local | Cerca sense coincidències (`"zzzzznoexisteix"`) i reinici | Estat `Cap resultat. Proveu una altra cerca o esborreu els filtres.`; paginació oculta (`hidden`); el reinici restaura `351` | `0` / `0` | Superada |
| `UI-06` | Local | Canvi de vista als selectors `Descriptors` i `Materials` | `Descriptors`: `269 descriptors - 1–20` i etiqueta `Tipus de descriptor`; `Materials`: `147 materials - 1–20` i `#field-mode` ocult | `0` / `0` | Superada |
| `UI-07` | Local | Desplegament de la fitxa `INF-A01` (`#entry-t5`) i bloc `Referència original de Faktabaari` | Crea `.entry-body`, mostra `Codi original: VK 1`, enllaç PDF `assets/ai_literacy_task_bank_en_2026-12.pdf#page=5` i `13/13` enllaços interns amb `target="_blank"` i `rel="noopener noreferrer"` | `0` / `0` | Superada |
| `UI-08` | Local | Navegació directa a `index.html#fitxa=t366` | Selecciona `Materials 147`, obre `#entry-t366` (`BAT-M04`) amb `12: 75 % C`, `9/14`, `arrodoneix` i PDF `#page=366` | `0` / `0` | Superada |
| `UI-09` | Local | Navegació directa a `index.html#fitxa=LU.3.3` | Selecciona `Descriptors 269`, obre `#entry-LU.3.3` (`BAT-D28`) amb «biaixos algorísmics» i PDF `ai_literacy_competence_descriptions_3.0_en.pdf#page=44` | `0` / `0` | Superada |
| `UI-10` | Local | Navegació directa a `index.html#etapa-4` | Redirecció automàtica a `correspondencies.html#etapa-4` | `0` / `0` | Superada |
| `UI-11` | Local (`correspondencies.html`) | Seccions d’etapa i cerques a `#cerca` (`VK 1`, `VA.1.1`, `biaixos`, `zzzzznoexisteix`) | `7` seccions (`etapa-0`..`etapa-6`); `VK 1` → `1 coincidència` (`INF-A01`); `VA.1.1` → `1 coincidència`; `biaixos` → `14 coincidències`; `zzzzznoexisteix` → `Cap coincidència.` | `0` / `0` | Superada |
| `UI-12` | Local (PDF oficials) | Obertura de `assets/ai_literacy_task_bank_en_2026-12.pdf#page=5` i `assets/ai_literacy_competence_descriptions_3.0_en.pdf#page=17` | Ambdós PDF retornen HTTP `200` (`4.133.848` i `696.787` bytes, tipus `application/pdf`) | `0` / `0` | Superada |
| `UI-13` | GitHub Pages (`/`) | Càrrega del portal i navegació directa a `#fitxa=t366` i `#fitxa=LU.3.3` | HTTP `200`; recomptes `351` / `269` / `147`; `#entry-t366` mostra `12: 75 % C`, `9/14` i `arrodoneix`; `#entry-LU.3.3` mostra «biaixos algorísmics» (confirma publicació vigent de V158) | `0` / `0` | Superada |
| `UI-14` | GitHub Pages (`/correspondencies.html`) | Càrrega i cerca de `VK 1` | HTTP `200`; `7` etapes; `VK 1` → `1 coincidència` (`INF-A01: Quin dispositiu pot parlar?`) | `0` / `0` | Superada |
| `UI-15` | GitHub Pages (`/assets/ai_literacy_task_bank_en_2026-12.pdf`) | Sol·licitud directa del PDF oficial del banc d’activitats | HTTP `200` (`4.133.848` bytes, `application/pdf`) | `0` / `0` | Superada |

## 3. Auditoria estàtica d’enllaços i estructura d’interfície (`INC-038`, `INC-040`)

- **Actius relatius locals (`12/12`)**: confirmada al disc l’existència de `style.css`, `favicon.ico`, `assets/catalog.js`, `adaptacio.js`, `app.js`, `correspondencies.js`, `correspondencies.html`, `index.html`, `LICENSE.txt`, `fonts/OFL.txt` i els dos PDF oficials dins `assets/`.
- **Adreces literals HTTP(S) de la interfície**: totes les `23` adreces úniques (deduplicades amb solapaments entre `index.html` `16`, `correspondencies.html` `2`, `app.js` `8` i `adaptacio.js` `5`) consten registrades dins l’inventari actiu de `INVENTARI_ENLLACOS_FASE5.md` (`0` adreces absents).
- **Coherència codi–DOM i mapeig català**: tots els identificadors consultats per `app.js` i `correspondencies.js` existeixen a les plantilles HTML; les `767` entrades del catàleg generen `767` codis catalans únics amb `accent` vàlid, `level` dins `0`–`6` i `question` dins `1`–`4` en tasques i descriptors.

## 4. Límits i continuïtat

- **`INC-040` (`Parcial`)**: superades les proves funcionals de navegació, cerca, filtres, paginació, fitxes, PDF i publicació vigent a GitHub Pages; queden pendents per al lot **V160** les comprovacions de navegació exclusiva amb teclat, gestió de focus, lector de pantalla, contrast WCAG i visualització en dispositius mòbils.
- **`INC-038` (`Parcial`)**: les destinacions internes i la interfície funcionen sense errors `4xx`/`5xx`; resten oberts en el registre d’enllaços externs (`INVENTARI_ENLLACOS_FASE5.md`, `412/412` destinacions actives) els bloquejos de tercers (`HTTP 403`, requisits de JavaScript o inici de sessió), pendents de revalidació externa o alternativa.

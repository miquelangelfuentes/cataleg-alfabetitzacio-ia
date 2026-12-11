# Auditoria d’accessibilitat i disseny adaptable — V160

Base: `be51921bd754efbbeaa5b85ed74ca7d86aebd5b0`. Data: 11/12/2026 (lot 13 de 15 del pla de validació final; incidència vinculada: `INC-040`, en estat `Parcial`). Aquest document recull les comprovacions d’accessibilitat web (*Web Content Accessibility Guidelines*, WCAG 2.1/2.2 nivell AA), navegació per teclat, arbre d’accessibilitat, contrast cromàtic i adaptació en quatre resolucions sobre `index.html`, `correspondencies.html`, `style.css` i `app.js`, separant estrictament allò verificat en navegador real i càlcul cromàtic d’allò que resta pendent amb tecnologies de suport reals.

## 1. Correcció aplicada a V160

- **`index.html` (línies 74–78, paginació)**: substituït `<div class="paging" aria-label="Paginació">` per `<nav class="paging" aria-label="Paginació">` perquè l’atribut `aria-label` recaigui sobre una regió semàntica vàlida (`navigation`) d’acord amb WCAG 4.1.2 (Nom, funció i valor) i les regles d’ARIA en HTML, sense alterar el disseny visual ni la lògica de `app.js`.

## 2. Matriu de criteris WCAG 2.1 / 2.2 AA revisats

| Criteri | Entorn i mètode | Evidència observada | Estat |
| --- | --- | --- | --- |
| `1.3.1` Informació i relacions | Chromium local (`127.0.0.1:8766`) i inspecció d’HTML | Regions semàntiques completes (`header`, `nav`, `main#contingut`, `aside`, `form[role="search"]`, `nav.paging`, `footer`), jerarquia `h1`→`h2`→`h3` sense salts a ambdues pàgines i tots els controls visibles etiquetats (`12/12` a `index.html`, `1/1` a `correspondencies.html`) | Superat en navegador |
| `1.4.3` Contrast mínim | Càlcul sobre tots els tokens de `style.css` i `app.js` | `100 %` de les parelles de text revisades ≥ `4,5:1` (`15,32:1` text principal sobre fons clar, `7,61:1` text secundari, `8,66:1`/`7,58:1` enllaços i pestanyes actives, `6,30:1`–`7,73:1` als `7` colors d’àrea temàtica) | Superat per càlcul |
| `1.4.10` Reajustament (`320 px`) | Chromium local en `320×568` (`index.html` i `correspondencies.html`) | Amplada màxima d’elements `305 px ≤ 320 px` (`0` desbordament horitzontal amb roda horitzontal; `0` errors de consola) | Superat en navegador |
| `1.4.11` Contrast no textual | Càlcul sobre vores `--control` i anell de focus `:focus-visible` | Vores `#6674a4`: `4,57:1` sobre blanc i `3,74:1` sobre `--tint` (≥ `3,0:1`); anell de focus `#1e67d1`: `5,02:1` sobre fons base, `4,40:1` sobre `--tint` i `4,59:1` sobre capçalera | Superat per càlcul |
| `2.1.1` i `2.1.2` Teclat i absència de trampes | Chromium local (`1280×800`), seqüència exclusiva amb `Tab`, `Enter` i fletxes | Enllaç per saltar al contingut (`.skip`), grup de ràdio de vistes (`ArrowRight`/`ArrowLeft`), tots `6` filtres + reinici + desplegable `#entry-t5` (`13` enllaços) i paginació `#next` recorreguts sense cap trampa de focus | Superat en navegador |
| `2.4.1` i `2.4.2` Omissió de blocs i títol | Chromium local (`index.html` i `correspondencies.html`) | Primer `Tab` enfoca `.skip` (`Aneu al contingut`, `147 × 42 px` visibles) i `Enter` mou el focus a `#contingut`; títols descriptius únics en ambdues pàgines | Superat en navegador |
| `2.4.3` i `2.4.7` Ordre i visibilitat del focus | Chromium local i regles `:focus-visible` de `style.css` | Ordre lògic dalt-baix; `#next` en avançar a `2 de 18` mou el focus al primer `<summary>` de la pàgina (`render(true)`); contorn `3px solid #1e67d1` visible en tots els controls i pestanyes | Superat en navegador |
| `2.5.8` Mida de l’objectiu (mínim AA) | Mesura `boundingBox()` en `1280×800` i `375×812` | Tots `7` tipus de controls superen amb escreix `24×24` píxels CSS (vegeu secció 4); en mòbil `.views span` mesura `81 × 42 px` (dins AA ≥ `24×24`, lleugerament per sota dels `44 px` recomanats dels botons) | Superat en navegador (AA) |
| `3.1.1` Llengua de la pàgina | Chromium local (`index.html` i `correspondencies.html`) | Atribut `lang="ca"` verificat a `<html>`; cites puntuals en anglès marcades (`lang="en"` / `hreflang="en"`) | Superat en navegador |
| `4.1.2` Nom, funció i valor | Chromium local i correcció `<nav class="paging">` | Controls natius (`input`, `select`, `button`, `details`/`summary`, `a`) i `<nav aria-label="Paginació">`; sense lector de pantalla real executat | Parcial (pendent de lector real) |
| `4.1.3` Missatges d’estat | Chromium local (`index.html` i `correspondencies.html`) | `#status[role="status"]` i `#estat-cerca[role="status"]` actualitzen recomptes dinàmicament (`269 descriptors - 1–20`, `1 coincidència`); falta verificació sonora amb lector real | Parcial (pendent de lector real) |

## 3. Resum de contrastos WCAG 2.1 AA (`37/37` parelles)

Totes les combinacions definides a `style.css` i a l’objecte `accents` de `app.js` compleixen el mínim WCAG 2.1 AA (`≥ 4,5:1` per a text normal; `≥ 3,0:1` per a vores d’interfície i indicadors de focus):

- **Text principal (`--ink #151d41`)**: `15,32:1` sobre `--paper` (`#f6f7ff`), `14,53:1` sobre files senars (`#eef1ff`), `13,41:1` sobre `--tint` (`#e2e8ff`), `14,01:1` sobre capçalera/peu (`#e8edff`) i `16,36:1` sobre blanc.
- **Text secundari (`--muted #454e72`)**: `7,61:1` sobre `--paper`.
- **Enllaços, botó de reinici i pestanya activa (`--forest #243ea0`)**: `8,66:1` sobre `--paper`, `7,92:1` sobre `#e8edff`, `7,58:1` sobre `--tint` i `9,24:1` sobre blanc.
- **Colors d’àrea temàtica (`llengues`, `stem`, `social`, `arts`, `benestar`, `transversal`, `fp`)**: entre `6,30:1` (`#8a4528` sobre `#eef1ff`) i `7,73:1` (`#175089` sobre `#f6f7ff`), superant sempre `4,5:1` tant en repòs com en estat desplegat (`color-mix` al `6 %`).
- **Controls i focus (`≥ 3,0:1`)**: vores `--control` (`#6674a4`) `4,57:1` sobre blanc i `3,74:1` sobre `--tint`; contorn `:focus-visible` (`#1e67d1`) `5,02:1` sobre `--paper`, `4,40:1` sobre `--tint` i `4,59:1` sobre `#e8edff`.

## 4. Proves adaptatives per resolució i mides de clic (`A11Y-04` i `A11Y-05`)

Provades totes dues pàgines (estat inicial, fitxa `#fitxa=t366` oberta i cerca `"biaixos"` amb `14` resultats) sense errors de consola (`0`) ni desbordament horitzontal (`0` en totes `16` combinacions):

| Resolució (`W×H`) | Amplada màxima observada (`html`/`body`) | Desbordament horitzontal | `.views small` visible | Observació de disseny adaptable |
| --- | ---: | --- | --- | --- |
| `320 × 568` (WCAG 1.4.10) | `305 px` | Cap (`false`) | Ocult (`display: none`) | Columnes apilades, cercador a tota l’amplada i filtres en `2` columnes |
| `375 × 812` (mòbil) | `360 px` | Cap (`false`) | Ocult (`display: none`) | Controls de clic `44–67 px` d’alçada excepte `.views span` (`81 × 42 px`) |
| `768 × 1024` (tauleta) | `753,57 px` | Cap (`false`) | Visible (`true`) | Disposició de biblioteca a dues columnes estable |
| `1280 × 800` (escriptori) | `1265 px` | Cap (`false`) | Visible (`true`) | Tots els controls mesurats entre `44 px` i `86 px` d’alçada |

## 5. Límits explícits i estat de `INC-040`

- **Fora d’abast en aquesta passada**: no s’han executat lectors de pantalla reals (`NVDA`, `JAWS`, `VoiceOver`, `TalkBack`), proves en dispositius mòbils físics (`iOS`/`Android`), mode de colors forçats (`forced-colors`) ni ampliació de text pur al `200 %` en múltiples navegadors.
- **Avís d’obertura en pestanya nova**: els enllaços de fitxes i capçalera utilitzen `target="_blank"` sense etiqueta textual addicional en cada enllaç (criteri editorial vigent, registrat com a observació d’usabilitat).
- **Decisió**: per honestedat metodològica **no es declara conformitat WCAG integral**; `INC-040` roman en estat `Parcial` pendents de les proves amb tecnologia de suport real i verificació del desplegament de la darrera versió a GitHub Pages dins `V161`–`V162`.

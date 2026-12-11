# Càlculs didàctics i probabilitat (V138)

Data: 10/12/2026. Abast focal d'INC-027. Reproducció a partir del catàleg, no comprovació visual nova dels originals ni experiment empíric.

## Corpus t216

| Context | Continuacions | Total | Freqüències relatives |
| --- | --- | ---: | --- |
| jo | vaig 6, menjo 3, estic 3 | 12 | 50 %, 25 %, 25 % |
| escola | comença 4, acaba 2, és 2 | 8 | 50 %, 25 %, 25 % |

S'han extret les 20 frases numerades. Amb llançaments independents d'una moneda equilibrada, P(cara)=1/2, P(creu-cara)=P(creu-creu)=1/4. Les freqüències són condicionals al context, no al total de frases.

## Calibratge t366

| Interval | n | Confiança mitjana (%) | Encerts | Encerts (%) |
| --- | ---: | ---: | ---: | ---: |
| 50–69 | 8 | 60.62500 | 5 | 62.50000 |
| 70–89 | 14 | 79.85714 | 9 | 64.28571 |
| 90–100 | 18 | 95.38889 | 12 | 66.66667 |
| Total | 40 | 83 | 26 | 65 |

Diferència global = 83 − 65 = 18 punts percentuals; error de calibratge esperat (ECE, *expected calibration error*) = suma de `n_interval / 40 × abs(confiança mitjana − proporció d'encerts)` = 18,75 punts percentuals. L’ECE depèn de l’agrupació i de la mostra. A V156, el contrast directe de les 40 files amb el PDF oficial (`assets/ai_literacy_task_bank_en_2026-12.pdf`, p. 365–366) ha detectat que la fila 12 (`12: 75% R` al PDF original, on `R` correspon a resposta correcta `C`) s’havia transcrit erròniament com a `I` a V53; un cop restaurada a `12: 75 % C`, totes 40 observacions i els recomptes originals de Faktabaari (`5/8 = 63 %`, `9/14 = 64 %`, `12/18 = 67 %` arredonits) coincideixen plenament. Font: [scikit-learn, Probability calibration](https://scikit-learn.org/stable/modules/calibration.html).

## Regla fictícia de préstecs t374

| Cas | Puntuació | Predicció | Resultat fictici |
| --- | ---: | --- | --- |
| 21 | 1 | N | S |
| 22 | 0 | N | S |
| 23 | 0 | N | N |
| 24 | -1 | N | S |
| 25 | 2 | S | N |

Classe positiva: S (devolució). VP=0, FP=1, VN=1, FN=3. Proporció d'encerts 1/5=20 %; sensibilitat 0/3=0 %; precisió positiva 0/1=0 %; taxa de falsos positius 1/2=50 %. No modificar la regla a partir dels cinc casos i reutilitzar-los com a prova independent. No extrapolar a solvència ni equitat real.

## Altres exemples

Detector: 300 textos humans × 0,01 = 3 falsos positius esperats. Exemple nou: 50 textos generats de 1.000, sensibilitat 0,8 i taxa de falsos positius 0,01: 40 VP esperats, 9,5 FP esperats, precisió positiva 40/49,5 = 80,81 %. La proporció d'alertes falses és 9,5/49,5 = 19,19 %, no 1 %. Són hipòtesis, no rendiment d'un detector real. Font: [Google, mètriques](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall).

Barres: 100 i 110, augment relatiu del 10 %; eix truncat a 90, longituds visibles 10 i 20. Tian et al. (2023), [EMNLP](https://aclanthology.org/2023.emnlp-main.330/), resum: els resultats de confiança verbalitzada depenen de models i proves concretes. Definir encerts i exclusions abans de calcular.

Pendents: altres taules i classificadors, contrast visual dels originals, revisió íntegra dels estudis de calibratge i validació amb dades no fictícies si fos pertinent. No s'han executat detectors ni sistemes de solvència.

## V156 — Contrast de materials amb taules, xifres i gràfics (11/12/2026)

Contrast sistemàtic mitjançant extracció de la capa de text del PDF oficial (`assets/ai_literacy_task_bank_en_2026-12.pdf`, `SHA-256` verificat) de les 147 diapositives de materials (inclosos els 53 materials amb taules, gràfics, escales o densitat numèrica) i revisió creuada de percentatges sobre les 498 entrades vinculades del banc per a la incidència `INC-027`:

- **`t365` i `t366` (calibratge de 40 respostes)**: detectat i corregit l’error de transcripció de la fila 12 (`12: 75 % I` → `12: 75 % C`), fet que restaura el solucionari verificat (`5/8`, `9/14`, `12/18`, total `26/40 = 65 %`, diferència global `18` punts percentuals i `ECE = 18,75` punts percentuals) i elimina l’antiga discrepància atribuïda al PDF original (p. 365–366). Actualitzada també la remissió de `t364`.
- **Altres taules, corpus i materials numèrics contrastats contra el PDF**:
  - `t67` i `t68` (p. 67–68, primària): taula de registre d’imatges i exemple fictici (`72 %` i llindar del `70 %`) fidels a l’original.
  - `t204` (p. 204), `t215`–`t217` (p. 215–217): mostres de text i corpus adaptat al català conservant les 20 frases i les freqüències exactes (`jo` 6/3/3 de 12; `escola` 4/2/2 de 8; `50 %, 25 %, 25 %`).
  - `t213` (p. 213) i `t301`–`t302` (p. 301–302): quadres d’energia i aigua contextualitzats amb les fonts de l’Agència Internacional de l’Energia (IEA, 2025/2026) i la mediana declarada de Gemini Apps, mantenint les reserves sobre la dada d’OpenAI.
  - `t219` i `t220` (p. 219–220): taula de proves per condició (`20/25 = 80 %`, `1/5 = 20 %`) fidel a l’original.
  - `t238` (p. 238): actualització explícita dels percentatges d’accés a Internet de la Unió Internacional de Telecomunicacions (UIT) del marc 2025 (`74 %` mundial, `36 %` Àfrica, `94 %` ingressos alts) als de *Facts and Figures 2026* (`76 %`, `42 %`, `93 %`, `32 %`).
  - `t283` (p. 283) i `t318` (p. 318): instruccions defectuoses (`18 × 12 cm` → `20 × 14 cm`) i taula de 7 dies d’activitat física fidels al PDF (medianes fictícies `9.800` passos i `62` batecs/min).
  - `t335` (p. 335): gràfics comparables d’eix zero vs. eix truncat adaptats legítimament de `StatFin` a dades oficials de l’Institut d’Estadística de Catalunya (Idescat, Manresa 2013–2022).
  - `t374` (p. 374): cas de discriminació creditícia; la regla original (`+2` ingressos > 2.000 €, `−3` impagaments, `+1` zona urbana, aprovació `≥ 2`) coincideix amb el PDF i l’ampliació de 25 files fictícies consta explícitament identificada com a recurs propi de l’adaptació (puntuacions dels cinc casos reservats: `1, 0, 0, −1, 2`).
  - `t384` (p. 384), `t403` (p. 403), `t552` (p. 552) i `t556` (p. 556): dades de seguiment musical, tauler simulat de risc d’abandonament (`72 %`) i plantilla de registre de confiança fidels a les diapositives originals.
- **Límits**: aquesta verificació s’ha realitzat sobre la capa de text del PDF (sense inspecció visual de tots els diagrames ni contrast amb el text finès original); la reproducció i contrast de la resta d’afirmacions, càlculs sectorials i estudis externs de `INC-027` i `INC-025`–`INC-037` continua al lot V157 (`INC-027` es manté en estat `Parcial`).

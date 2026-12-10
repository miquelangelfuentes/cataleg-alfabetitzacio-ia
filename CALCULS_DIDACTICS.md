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
| 70–89 | 14 | 79.85714 | 8 | 57.14286 |
| 90–100 | 18 | 95.38889 | 12 | 66.66667 |
| Total | 40 | 83 | 25 | 62,5 |

Diferència global = 83−62,5 = 20,5 punts percentuals; ECE = suma de n_interval/40 × abs(confiança mitjana − proporció d'encerts) = 21,25 punts percentuals. ECE depèn de l'agrupació i de la mostra. El segon interval té 8 encerts; es confirma el solucionari català, sense revalidar visualment la discrepància amb el PDF original. Font: [scikit-learn, Probability calibration](https://scikit-learn.org/stable/modules/calibration.html).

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

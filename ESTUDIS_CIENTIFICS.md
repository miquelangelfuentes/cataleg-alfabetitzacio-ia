# Contrast d'estudis científics (V137)

Data: 10/12/2026. Abast focal d'INC-026; no revisió sistemàtica ni reproducció empírica.

| Estudi i DOI | Localització / evidència | Límit i decisió |
| --- | --- | --- |
| Bastani et al. (2025), [10.1073/pnas.2422633122](https://doi.org/10.1073/pnas.2422633122) | [Text i taula 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC12232635/); experiment de matemàtiques de secundària, assignació per classe, 2.848 observacions de la regressió (no participants). Correcció [10.1073/pnas.2518204122](https://doi.org/10.1073/pnas.2518204122), 20/08/2025: afiliació institucional. | No extrapolar a tots els tutors ni matèries. GPT Tutor no presenta diferència significativa en examen sense IA. Text de correcció recuperat del PDF; captura visual bloquejada. |
| Gerlich (2025), [10.3390/soc15010006](https://doi.org/10.3390/soc15010006) | 666 participants, mètode mixt; [correcció 10.3390/soc15090252](https://www.mdpi.com/2075-4698/15/9/252), 10/09/2025: taula 4 substituïda. | Segons autor conclusions inalterades; associació i mediació no demostren causalitat. |
| Liang et al. (2023), [10.1016/j.patter.2023.100779](https://doi.org/10.1016/j.patter.2023.100779) | [Text, figura 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/): 7 detectors; 91 TOEFL, 88 redaccions EUA; mitjana de falsos positius TOEFL 61,3 %. | Corpus de contextos diferents; no taxa universal ni inferència causal neta sobre llengua inicial. |
| Weber-Wulff et al. (2023), [10.1007/s40979-023-00146-z](https://link.springer.com/article/10.1007/s40979-023-00146-z) | 12 eines públiques i 2 comercials, proves de textos generats i humans. | Versions i mostres de 2023; no prova de frau ni mesura actual de totes les eines. |
| Obermeyer et al. (2019), [10.1126/science.aax2342](https://pubmed.ncbi.nlm.nih.gov/31649194/) | Resum de l'article: correcció de disparitat augmentaria la proporció de pacients negres seleccionats per ajuda addicional de 17,7 % a 46,5 %. | Contrafactual, no resultat clínic observat. No generalitzar a tots els sistemes sanitaris. |
| Merchant et al. (2023), [10.1038/s41586-023-06735-9](https://www.nature.com/articles/s41586-023-06735-9) | Figura 1: 381.000 estructures noves amb estabilitat calculada, 736 verificades experimentalment de manera independent. | No és un mostreig sistemàtic per mesurar la precisió global. |
| Hilke et al. (2025), [arXiv:2508.14201](https://arxiv.org/abs/2508.14201) | Prepublicació (19/08/2025): joc d’aula *Breakable Machine* (10–15 anys) amb mapes d’activació de classe i enganys visuals (*spoofing*) dins Generation AI / SHIELD (`t342`). | Prepublicació sense avaluació per parells ni mesura universal de tots els classificadors. |
| NewsGuard (06/03/2025) i *HKS Misinformation Review* | NewsGuard: `33 %` de repeticions de narratives falses de la xarxa Pravda en 10 bots; *Harvard Kennedy School Misinformation Review* contrasta *data voids* vs. manipulació d’entrenament (`t229`). | No és una taxa general d’error ni prova per si sola manipulació deliberada de pesos. |
| Wen et al. (2022/2021), [10.1016/S2589-7500(21)00252-1](https://doi.org/10.1016/S2589-7500(21)00252-1) | Revisió sistemàtica (*The Lancet Digital Health*, gener 2022, en línia 2021): fototip de Fitzpatrick informat en `2.236 / 106.950` imatges (`2,1 %`) de `21` conjunts oberts; `1,3 %` ètnia; `11/14` (`79 %`) d’Europa, Amèrica del Nord o Oceania (`t252`, `t253`). | Infrarepresentació històrica de fototips foscos (`10` imatges tipus V, `1` tipus VI); no descriu tots els conjunts ni models clínics actuals. |
| Jones i Bergen (2026), [PMC13214042](https://pmc.ncbi.nlm.nih.gov/articles/PMC13214042/) | Article a *Proceedings of the National Academy of Sciences* (PNAS): prova de Turing tripartida de 5 minuts; GPT-4.5 jutjat humà en el `73 %` dels casos amb indicació de personatge (`t344`). | Rendiment substancialment menor sense indicació de personatge; no mesura consciència ni generalització fora del disseny experimental. |

## Reproducció aritmètica, Bastani, taula 1

| Grup | Pràctica: coeficient / mitjana control | Examen: coeficient / mitjana control |
| --- | --- | --- |
| GPT Base | 0,137 / 0,284 = 48.2 % | −0,054 / 0,321 = -16.8 % |
| GPT Tutor | 0,361 / 0,284 = 127.1 % | −0,004 / 0,321 = -1.2 % (no significatiu) |

Percentatges relatius, no punts percentuals. Reproducció dels càlculs de la taula publicada, no de la regressió amb les microdades. No s'ha reproduït l'ANOVA de Gerlich ni les altres mesures.

## V157 — Ampliació de contrast bibliogràfic (11/12/2026)

- **Nous estudis contrastats**: incorporats al quadre `Hilke et al. (2025)` (`arXiv:2508.14201`, HTTP 200, incorporat com a referència prepublicada a `t342`), `NewsGuard` + *Harvard Kennedy School Misinformation Review* (`t229`, resposta HTTP 200 confirmada a l’article de Harvard), `Wen et al. (2022/2021)` (`t252`–`t253`, amb denominadors exactes `2.236 / 106.950 = 2,1 %` i `11/14 = 79 %`) i `Jones i Bergen (2026)` (`t344`, article PNAS sobre GPT-4.5 amb indicació de personatge).
- **Reproducció aritmètica**: reconfirmats els quatre quocients relatius de Bastani (`+48,2 %`, `+127,1 %`, `−16,8 %`, `−1,2 %`).
- **Límits i estat**: l’accés web directe a `PMC13214042` va quedar blocat per *reCAPTCHA* en aquest entorn i es manté la traça bibliogràfica sense atribuir lectura íntegra del PDF des d’aquella ruta; no s’han reproduït microdades ni regressió original; `INC-026` roman en estat `Parcial`.

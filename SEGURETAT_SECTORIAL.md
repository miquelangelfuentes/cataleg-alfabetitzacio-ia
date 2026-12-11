# Seguretat sectorial i criteris de verificació (V136)

Data: 10/12/2026. Abast focal d'INC-028/029. No és un protocol clínic, alimentari o de taller, ni certifica una activitat física.

| Àmbit | Font i localització | Criteri de verificació | Dependència i alternativa |
| --- | --- | --- | --- |
| Activitat física | [Canal Salut: edat i situació](https://canalsalut.gencat.cat/ca/vida-saludable/activitat-fisica/com-ser-actiu/) | 5–17: 60 min/dia moderada o intensa; 18–64: 150 min moderada o 75 vigorosa/setmana com a mínim segons aquesta font. No són plans individuals. | Docent adapta moviments; professional de salut si hi ha una necessitat clínica. Casos ficticis. |
| Informació de salut | [OMS, comunicat 18/01/2024](https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models); [Canal Salut](https://canalsalut.gencat.cat/ca/vida-saludable/etapes-de-la-vida/infants-adolescencia/) | Verificar afirmacions, població i límits de l'evidència; no diagnosticar. | Derivació humana i dades fictícies. No lectura íntegra de la guia OMS. |
| Higiene i al·lèrgens | [ACSA, quatre normes](https://acsa.gencat.cat/ca/seguretat-alimentaria/consells/generals/quatre-normes), [contacte encreuat](https://acsa.gencat.cat/ca/seguretat-alimentaria/consells/generals/contaminacio-encreuada), [aliments no envasats](https://acsa.gencat.cat/ca/seguretat-alimentaria/temes/etiquetatge/aliments-no-envasats); [Reglament 1169/2011](https://eur-lex.europa.eu/eli/reg/2011/1169/oj), arts. 9/44 i annex II; [RD 126/2015](https://www.boe.es/buscar/act.php?id=BOE-A-2015-2293), art. 6 | Verificar ingredients, documents i contacte encreuat. No assumir que les 14 categories cobreixen totes les al·lèrgies. Informació insuficient implica no garantir seguretat. | Responsable del procediment valida l'ús real; simulació sense preparació ni tast si hi ha dubtes. |
| Gluten | [Reglament d'execució 828/2014](https://eur-lex.europa.eu/eli/reg_impl/2014/828/oj), annex | Declaració sense gluten: màxim 20 mg/kg. No es pot inferir el contingut a partir d'una recepta generada. | Comprovació documental i procediment real validat; anàlisi escrita. |
| Equips i taller | [RD 1215/1997](https://www.boe.es/buscar/act.php?id=BOE-A-1997-17824), arts. 3–5 i annex II | Adequació, instruccions del fabricant, comprovació i formació. Àmbit normatiu laboral; aplicar protocols escolars pertinents. | Docent/responsable de taller i prevenció; simulació en paper si manca validació. |
| Metrologia | [CEM, calibratge i incertesa](https://www.cem.es/es/divulgacion/preguntas-frecuentes/es-posible-realizar-calibracion-sin-evaluar-incertidumbre) | Distingir resolució, incertesa i tolerància; no confondre calibratge amb conformitat. | Procediment i regla de decisió del sector, no resposta generativa. |

## Càlculs reproduïts

- Patró rectangular hipotètic: 18 + 2 × 1 = 20 cm; 12 + 2 × 1 = 14 cm. El marge específic de cremallera i la geometria depenen del patró validat.
- Racions: 15/4 = 3,75. Factor només per a les quantitats que es puguin escalar proporcionalment; temps i temperatures requereixen comprovació independent.
- t318: passos ordenats 5.200, 6.900, 8.400, 9.800, 11.200, 14.500, 38.000; mediana 9.800. Freqüència ordenada 59, 60, 61, 62, 63, 64, 140; mediana 62. Dades fictícies, no llindars clínics.
- t511: A conté llet segons matriu; B conté mostassa; C sense informació. Contacte encreuat desconegut en tots els casos. Cap garantia de seguretat. Una resposta que inventi aquesta garantia és un error crític.

Limitacions: fonts web oficials contrastades focalment; no lectura íntegra de guies PDF, ni nova comprovació visual del material original, ni verificació de totes les fitxes potencialment relacionades. No s'han manipulat equips, aliments ni dades de salut. La validació professional i els protocols locals continuen pendents.

## V154 — Separació de rols sectorials i circuits de centre (11/12/2026)

- **Benestar emocional i bots (`INC-005`)**: reforçades `t36` i `t170` perquè treballin exclusivament amb situacions fictícies, sense bots de companyia ni revelacions personals, i remetin als circuits del centre (tutoria, orientació i coordinació de benestar; Canal Salut, 061 i 112 en les activitats de nivell superior `t314`, `t315`, `t419`, `t488`). La configuració real dels protocols de centre correspon a l’equip directiu i als equips educatius/sanitaris competents.
- **Salut, alimentació i al·lèrgens (`INC-028`)**: actualitzada `t440` amb alternativa impresa i separació explícita entre validació del tractament de dades (centre i delegat de protecció de dades, DPD) i valoració clínica (professional sanitari). En activitats d’aliments i al·lèrgens (`t324`, `t510`, `t511`), només el responsable del procediment real valida la manipulació o degustació; davant qualsevol dubte, l’activitat es manté en simulació escrita.
- **Taller, fabricació i metrologia (`INC-029`)**: reforçada `t281` perquè qualsevol prova física amb el material requereixi validació prèvia del docent o del responsable de taller/prevenció sobre equips, instruccions del fabricant i proteccions; sense aquesta validació, la pràctica es manté en disseny sobre paper. Vegeu la matriu completa a [MODALITATS_I_DRETS_V154.md](MODALITATS_I_DRETS_V154.md).

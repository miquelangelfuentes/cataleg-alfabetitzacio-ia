# Evidències ambientals i càlculs (V135)

Data: 10/12/2026. Abast focal d'INC-025; no anàlisi integral de cicle de vida.

| Font | Localització | Dada o mètode | Límit |
| --- | --- | --- | --- |
| AIE 2025, Energy and AI | [Energy demand from AI](https://www.iea.org/reports/energy-and-ai/energy-demand-from-aI) | 415 TWh, 1,5 % el 2024; 945 TWh projectats per a 2030 | Tots els centres de dades; projecció de 2025 |
| AIE 2026, Key Questions on Energy and AI | [Executive summary](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary) | 485 TWh el 2025, +17 %; 950 TWh projectats per a 2030 | Escenari central actualitzat; no confondre amb els centres especialitzats en IA |
| Elsworth et al. 2025 | [arXiv:2508.15734v1, §3.1–3.4 i taula 2](https://arxiv.org/html/2508.15734) | 0,24 Wh; 0,03 g CO₂e; 0,26 mL, indicació mediana Gemini Apps, maig 2025 | Telemetria del proveïdor, inferència; aigua de refrigeració, emissions basades en mercat amb contribucions d'abasts 1 i 3; exclou entrenament, xarxa externa i dispositiu usuari |
| Luccioni, Jernite i Strubell (2024) | [arXiv:2311.16863](https://arxiv.org/abs/2311.16863) | Comparació per 1.000 inferències en tasques de referència | Maquinari i models concrets; no extrapolar al servei comercial actual |
| Li et al. | [arXiv:2304.03271](https://arxiv.org/abs/2304.03271) | Estimacions i variabilitat de petjada hídrica | Captació ≠ consum; no equiparar aigua directa i indirecta ni projeccions amb observacions |

## Càlcul reproduïble: supòsit fix, no estimació del total real

E = N × 0,24 Wh; kWh = Wh / 1.000; temps LED = Wh / 10 W; aigua = N × 0,26 mL; emissions elèctriques hipotètiques = kWh × 200 g CO₂e/kWh (factor fictici). El factor no és el de Google.

| Consultes hipotètiques | Wh | kWh | Hores LED 10 W | mL | g CO₂e elèctrics ficticis |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 100 | 24 | 0.024 | 2.4 | 26 | 4.8 |
| 1000 | 240 | 0.24 | 24 | 260 | 48 |

Multiplicar una mediana per N no permet recuperar un total observat ni una esperança matemàtica. No es disposa de telemetria individual, distribució completa, dades locals comparables o factors d'emissió específics de cada ús. El contrast de la xifra d'OpenAI i l'inventari exhaustiu resten pendents.

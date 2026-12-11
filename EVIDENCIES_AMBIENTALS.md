# Evidències ambientals i càlculs (V135)

Data: 10/12/2026. Abast focal d'INC-025; no anàlisi integral de cicle de vida.

| Font | Localització | Dada o mètode | Límit |
| --- | --- | --- | --- |
| AIE 2025, Energy and AI | [Energy demand from AI](https://www.iea.org/reports/energy-and-ai/energy-demand-from-aI) | 415 TWh, 1,5 % el 2024; 945 TWh projectats per a 2030 | Tots els centres de dades; projecció de 2025 |
| AIE 2026, Key Questions on Energy and AI | [Executive summary](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary) | 485 TWh el 2025, +17 %; 950 TWh projectats per a 2030 | Escenari central actualitzat; no confondre amb els centres especialitzats en IA |
| Elsworth et al. 2025 | [arXiv:2508.15734v1, §3.1–3.4 i taula 2](https://arxiv.org/html/2508.15734) | 0,24 Wh; 0,03 g CO₂e; 0,26 mL, indicació mediana Gemini Apps, maig 2025 | Telemetria del proveïdor, inferència; aigua de refrigeració, emissions basades en mercat amb contribucions d'abasts 1 i 3; exclou entrenament, xarxa externa i dispositiu usuari |
| Luccioni, Jernite i Strubell (2024) | [arXiv:2311.16863](https://arxiv.org/abs/2311.16863) | Comparació per 1.000 inferències en tasques de referència | Maquinari i models concrets; no extrapolar al servei comercial actual |
| Li et al. | [arXiv:2304.03271](https://arxiv.org/abs/2304.03271) | Estimacions i variabilitat de petjada hídrica | Captació ≠ consum; no equiparar aigua directa i indirecta ni projeccions amb observacions |
| Sam Altman / OpenAI (juny 2025) | [The Gentle Singularity](https://blog.samaltman.com/the-gentle-singularity) | 0,34 Wh i 0,000085 galons nord-americans (≈ 0,3218 mL) per consulta mitjana | Assaig personal sense metodologia publicada, límits del sistema ni telemetria verificable; no comparable directament amb la mediana de Google |

## Càlcul reproduïble: supòsit fix, no estimació del total real

E = N × 0,24 Wh; kWh = Wh / 1.000; temps LED = Wh / 10 W; aigua = N × 0,26 mL; emissions elèctriques hipotètiques = kWh × 200 g CO₂e/kWh (factor fictici). El factor no és el de Google.

| Consultes hipotètiques | Wh | kWh | Hores LED 10 W | mL | g CO₂e elèctrics ficticis |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 100 | 24 | 0.024 | 2.4 | 26 | 4.8 |
| 1000 | 240 | 0.24 | 24 | 260 | 48 |

Multiplicar una mediana per N no permet recuperar un total observat ni una esperança matemàtica. No es disposa de telemetria individual, distribució completa, dades locals comparables o factors d'emissió específics de cada ús.

## V157 — Reproducció de càlculs i contrast d’OpenAI (11/12/2026)

- **Contrast d’OpenAI (`t213`)**: verificat en origen el text públic de Sam Altman (*The Gentle Singularity*, juny de 2025, resposta HTTP 200), on indica «0.34 watt-hours» i «0.000085 gallons» (`0,000085 × 3.785,411784 = 0,3218 mL`) per «consulta mitjana», sense detall metodològic ni límits del sistema; per això s’ha precisat a `t213` que no és comparable directament amb la mediana documentada per Google (`Elsworth et al., 2025`, `0,24 Wh`).
- **Reproducció programàtica**: verificats tots els escenaris de la taula superior (`100` consultes = `24 Wh` / `0,024 kWh` / `2,4 h` LED 10 W / `26 mL` / `4,8 g CO₂e` amb factor fictici `200 g/kWh`; `1.000` consultes = `240 Wh` / `0,24 kWh` / `24 h` / `260 mL` / `48 g CO₂e`) i els valors vigents de l’Agència Internacional de l’Energia (AIE, `415 TWh` el 2024, `485 TWh` el 2025, `+17 %` i projecció `945`/`950 TWh` per a 2030).
- **Límits i estat**: manca de telemetria independent per consulta i d’anàlisi íntegra del cicle de vida dels centres de dades; `INC-025` continua en estat `Parcial`.

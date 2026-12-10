# Cartografia, estadística i clima — V139

Consulta documental: 10/12/2026. Base: `64d7bc577bc5eabb28c982550eb4e7a4059e31ae`. INC-030 parcial.

## Fonts i extracció focal

- [Idescat, padró municipal](https://www.idescat.cat/pmhestrangera/?b=0&geo=mun%3A081136&nac=a): taula 2000–2022, Manresa, codi 081136, columna de població total a 1 de gener. Extracció manual de la taula HTML, 2013–2022: 76170, 75297, 74655, 74752, 75152, 76250, 77714, 78245, 78192, 77452 habitants. Diferències anuals (2014–2022): -873, -642, 97, 400, 1098, 1464, 531, -53, -740 habitants. Màxim absolut +1.464 (2019 respecte de 2018). Mínim −873 (2014 respecte de 2013). No utilitzar les columnes de variació de població estrangera per al total. Gràfics de barres comparatius: eix 0–80.000 i 74.000–80.000, mateixa resta de paràmetres, escala explícita.
- [Idescat, Anuari estadístic, 2024](https://www.idescat.cat/indicadors/?id=aec&n=15903&t=202400): Manresa 79.737 habitants / 41,64 km² = 1914.9135 hab./km²; Berga 17.195 / 22,57 = 761.8520 hab./km². Arrodoniment a un decimal; superfícies publicades arrodonides. No es barregen padró històric i cens actual en una sèrie contínua.
- [ICGC, coordenades](https://catnet-ip.icgc.cat/cadi/coordenades.html): ETRS89, coordenades UTM en metres i coordenades geogràfiques sexagesimals. Verificar CRS, unitats, escala, llegenda, font i any de cada capa. No s'ha executat el visor ni una operació SIG.
- [Copernicus, Global Climate Highlights 2024](https://climate.copernicus.eu/global-climate-highlights-2024): ERA5, anomalia anual mundial +0,72 °C (1991–2020), +1,60 °C (1850–1900 estimat); desplaçament de referència 0,88 °C. És reanàlisi, no mesurament directe únic; un any no equival al llindar a llarg termini.
- [IPCC AR6 WGI, SPM.1](https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/): 2081–2100 respecte 1850–1900, SSP1-2.6, 1,8 [1,3–2,4] °C; SSP2-4.5, 2,7 [2,1–3,5] °C; intervals molt probables, no probabilitats dels escenaris. No restar l'anomalia d'un any d'una mitjana futura com a tendència.
- [Meteocat, temperatura 2050](https://www.meteo.cat/wpweb/climatologia/canvi-climatic-i-evolucio-futura-del-clima/la-temperatura-a-catalunya-lany-2050/): ESCAT-2020, regionalització estadística 1 km, 2021–2050 respecte 1971–2000; diferent abast i referència de l'IPCC. Les dades detallades poden requerir petició al SMC.
- t318/t442: durades fictícies de son en minuts: 490, 460, 510, 475, 380, 545, 580; mediana 490 min. No són dades observades de persones ni llindars de salut.

## Validació i límits

t322, t334, t335, t442, t444, t445: 6 fitxes modificades, 761 intactes. 767 identificadors únics, ordre, camps i metadades no textuals preservats; JSON vàlid; cap nova referència literal tN absent. Càlculs reproduïts amb codi. Contrast focal de fonts HTML, no extracció massiva de sèries, verificació visual nova dels PDF, generació de gràfics ni execució SIG. No s'ha verificat individualment la llicència de cada capa ni reproduït simulacions climàtiques. INC-030 resta parcial; cal completar l'inventari de fitxes, la comprovació de fonts fineses i les proves de representació i reutilització. Següent: V140, INC-031.

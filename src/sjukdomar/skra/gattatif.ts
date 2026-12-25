import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffd24a', 'Rafboð'], ['#c4605a', 'Gáttir'], ['#c0453f', 'Sleglar'], ['#6a1420', 'Blóðtappi']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.8, 0.8, 14], a: [0.4, 0, 0] }
export const gattatif: Sjukdomur = {
  id: 'gattatif', n: 'Gáttatif', flokkur: 'hjarta', lina: 'Gáttirnar titra og takturinn er út og suður', litur: '#ffd24a', leit: 'atrial fibrillation hjartsláttartruflun óreglulegur púls', iBlodi: true,
  hvar: {
    h: 'Óregla sem byrjar í gáttunum', x: 'Þetta er meðal algengustu takttruflana og leggst mest á eldra fólk. Smelltu á stað.', b: '366; RD 273',
    stadir: [
      { id: 'hjarta', n: 'Gáttir', p: [0.2, 3.95, 0.8], hl: 100, lif: ['hjarta'], m: 'Titra í stað þess að slá', an: { h: 'Slá á undan sleglunum', x: 'Sínushnúturinn gefur taktinn. Gáttirnar fylla á sleglana rétt áður en þeir slá.', b: '359, 360' }, med: { h: '300 til 600 boð á mínútu', x: 'Boðin eru óreglubundin og gáttirnar hætta að dæla.', b: '366' } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Hætta á slagi', med: { h: 'Tappi getur borist hingað', x: 'Blóð stendur kyrrt í gáttunum og getur storknað. Losni tappinn getur hann stíflað slagæð í heila.', b: 'Ro 86, 816' } },
      { id: 'pulsinn', n: 'Úlnliður', p: [2.65, -0.55, 0.4], hl: 80, sv: 'blettur', d: 9, m: 'Ójafn púls', an: { h: 'Jafnt bil á milli slaga', x: 'Um 75 slög á mínútu í hvíld.', b: '362' }, med: { h: 'Engin regla', x: 'Bilið á milli slaga er sífellt að breytast.', b: 'Gu 152' } },
    ],
  },
  bilun: {
    sena: 'Tif', horn: HORN, lykill: LYKILL,
    heil: { h: 'Ein bylgja í hverju slagi', x: 'Boðið fer frá sínushnút yfir gáttirnar og bíður örstutt í skiptahnút. Svo slá sleglarnir.', b: '359, 360' },
    sjuk: { h: 'Margar bylgjur í einu', x: 'Þær elta hver aðra um gáttavegginn. Skiptahnúturinn hleypir sumum í gegn og sleglarnir slá óreglulega.', b: 'Gu 152; 366' },
  },
  framvinda: {
    sena: 'Tif', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Jafn taktur', x: 'Gáttir og sleglar slá til skiptis.', b: '362' },
      { n: 'Þandar gáttir', h: 'Lengri leið fyrir boðin', x: 'Lokugalli eða hjartabilun þenur gáttirnar. Þá berast boðin lengri leið og hægar.', b: 'Gu 152' },
      { n: 'Tif', h: 'Boðin ganga í hringi', x: 'Gáttirnar titra. Sleglarnir slá oft 125 til 150 sinnum á mínútu.', b: 'Gu 152' },
      { n: 'Minni dæling', h: 'Fyllingin versnar', x: 'Hjartað dælir 20 til 30% verr þegar gáttirnar hjálpa ekki til. Flestir finna mest fyrir því við áreynslu.', b: 'Gu 152' },
      { n: 'Blóðtappi', h: 'Blóðið stendur kyrrt', x: 'Tappi getur myndast í vinstri gátt. Losni hann fer hann út í ósæð og jafnvel upp í heila.', b: 'Ro 86, 816' },
    ],
    smatt: 'Rafboðin eru sýnd hægari en þau eru. Fólk getur lifað lengi með gáttatif. Hættan felst mest í hröðum púlsi og blóðtöppum.',
  },
  einkenni: [
    { id: 'slattur', n: 'Óreglulegur hjartsláttur', p: [0.2, 3.95, 0.8], x: 'Hjartað virðist hoppa eða hamast.', kedja: ['Sleglarnir slá með misjöfnu bili.', 'Skiptahnúturinn hleypir boðum í gegn af handahófi.', 'Gáttirnar senda hundruð boða á mínútu.'], b: 'Gu 152; 366' },
    { id: 'maedi', n: 'Mæði og úthaldsleysi', p: [-0.95, 3.95, 0.45], x: 'Kemur helst við áreynslu.', kedja: ['Hjartað dælir minna blóði.', 'Sleglarnir ná ekki að fyllast á milli slaga.', 'Gáttirnar fylla ekki lengur á þá.'], b: 'Gu 152; RD 283' },
    { id: 'ekkert', n: 'Engin einkenni', p: [2.65, -0.55, 0.4], x: 'Sumir vita ekki af þessu fyrr en púlsinn er mældur.', kedja: ['Blóðið rennur sjálfkrafa úr gáttunum niður í sleglana.', 'Sleglarnir slá áfram af krafti.'], b: 'Gu 152' },
    { id: 'slag', n: 'Skyndileg lömun', p: [0.4, 7.2, 0.4], x: 'Merki um heilablóðfall. Hringið í 112.', kedja: ['Slagæð í heila er stífluð.', 'Tappinn kom úr vinstri gátt.', 'Blóðið stóð þar kyrrt.'], b: 'Ro 86, 816' },
  ],
  maeling: {
    h: 'Hvernig sést það?', x: 'Hjartalínuritið sýnir bæði hvað vantar og hvað er óreglulegt.', b: 'Gu 152',
    lidir: [
      { id: 'pbylgja', n: 'P-bylgjan', heil: 'Lítill hóll á undan hverju slagi sýnir boðin fara um gáttirnar.', x: 'Hóllinn er horfinn. Í staðinn er fíngerður skjálfti á línunni.', b: 'Gu 152; 360', s: 1 },
      { id: 'bil', n: 'Bilið', heil: 'Jafnt bil á milli slaga.', x: 'Bilið er óreglulegt, frá um 0,35 upp í 0,95 sekúndur.', b: 'Gu 152', s: 1 },
      { id: 'puls', n: 'Púlsinn', heil: 'Um 75 slög á mínútu.', x: 'Hraður og ójafn, oft 125 til 150 slög á mínútu án meðferðar.', b: 'Gu 152; 362', s: 0.5 },
    ],
  },
  kedja: ['Gáttirnar þenjast og boðin ganga í hringi', 'Skiptahnúturinn hleypir of mörgum boðum í gegn', 'Sleglarnir slá of hratt', 'Blóð storknar í gáttinni'],
  lyf: [{ id: 'metoprolol', skref: 'Hjartað', hlekkur: 1 }, { id: 'digoxin', skref: 'Takturinn', hlekkur: 1 }, { id: 'apixaban', skref: 'Blóðtappinn', hlekkur: 3 }, { id: 'warfarin', skref: 'Blóðtappinn', hlekkur: 3 }, { id: 'verapamil', skref: 'Hringurinn', hlekkur: 1 }],
  spurn: [
    { q: 'Hvað vantar á hjartalínurit í gáttatifi?', o: ['P-bylgjuna', 'QRS-bylgjuna', 'T-bylgjuna', 'Allar bylgjur'], x: 'Gáttirnar senda svo mörg veik boð að þau vega hvert annað upp.', b: 'Gu 152' },
    { q: 'Hvers vegna slá sleglarnir ekki 500 sinnum á mínútu?', o: ['Skiptahnúturinn stöðvar flest boðin', 'Gáttirnar gefa engin boð', 'Blóðið er of þykkt', 'Sleglarnir hafa engar frumur'], x: 'Hnúturinn þarf um 0,35 sekúndur til að jafna sig á milli boða.', b: 'Gu 152' },
    { q: 'Hvers vegna eykst hætta á heilablóðfalli?', o: ['Blóð stendur kyrrt í gátt og storknar', 'Heilinn fær of mikið blóð', 'Sleglarnir stöðvast', 'Blóðsykur hækkar'], x: 'Tappinn getur borist með blóðinu í slagæð í heila.', b: 'Ro 86, 816' },
    { q: 'Hve mikið minnkar dæling hjartans um það bil?', o: ['20 til 30%', '80 til 90%', 'Ekki neitt', '50 til 60%'], x: 'Mest af blóðinu rennur sjálfkrafa niður í sleglana.', b: 'Gu 152' },
  ],
  visb: ['Eldri manneskja er óvenju þreklaus í göngutúrnum.', 'Hjartað hamast og sleppir úr slögum.', 'Púlsinn er algjörlega óreglulegur.', 'P-bylgjan sést ekki á hjartalínuriti.'],
}

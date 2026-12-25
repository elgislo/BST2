import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#6e78b8', 'Bláæð'], ['#ecc0c0', 'Loka'], ['#ac4240', 'Kálfavöðvi'], ['#dcb060', 'Fita undir húð'], ['#7ac0e0', 'Vökvi']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const aedahnutar: Sjukdomur = {
  id: 'aedahnutar', n: 'Æðahnútar', flokkur: 'hjarta', lina: 'Lokur í bláæðum hætta að halda', litur: '#7a86d0', leit: 'varicose veins æðaslit bláæð loka bólgnir fætur ökklar þrýstisokkar kálfi bjúgur',
  hvar: {
    h: 'Í grunnum bláæðum fótanna', x: 'Allt að fimmti hver karl og þriðja hver kona fá æðahnúta á fætur. Smelltu á stað.', b: 'Ro 356',
    stadir: [
      { id: 'fotur', n: 'Fótleggur', p: [0.95, -4.9, 0.25], hl: 90, sv: 'blettur', d: 9, m: 'Víðar og hlykkjóttar æðar', an: { h: 'Lokur og vöðvar', x: 'Vöðvarnir kreista blóðið upp á við og lokurnar koma í veg fyrir að það falli til baka.', b: 'Gu 173' }, med: { h: 'Blóðið safnast fyrir', x: 'Æðarnar undir húðinni þenjast út og verða hlykkjóttar.', b: 'Ro 356; Gr 28' } },
      { id: 'nari', n: 'Nári', p: [0.75, -1.1, 0.3], hl: 90, sv: 'blettur', d: 9, m: 'Efsta lokan', med: { h: 'Hér mætast grunna og djúpa kerfið', x: 'Oft er það lokan á þessum mótum sem lekur.', b: 'Gr 569' } },
      { id: 'hjarta', n: 'Hjarta', p: [0.2, 3.95, 0.8], hl: 90, lif: ['hjarta'], m: 'Blóðið er lengur á leiðinni', an: { h: 'Tekur við blóðinu', x: 'Blóðið úr fótunum þarf að komast alla leið hingað upp á móti þyngdaraflinu.', b: 'Gu 173' }, med: { h: 'Hjartað sjálft er heilt', x: 'Vandinn er í lokunum í fótunum, ekki í hjartanu.', b: 'Gu 174' } },
    ],
  },
  bilun: {
    sena: 'Fotaedar', horn: HORN, lykill: LYKILL,
    heil: { h: 'Vöðvadælan', x: 'Kálfinn þrýstir á djúpu bláæðina í hverju skrefi. Lokurnar hleypa blóðinu aðeins upp og grunna æðin tæmist inn í þá djúpu.', b: 'Gu 173; Gr 28' },
    sjuk: { h: 'Lokurnar leka', x: 'Æðin er orðin svo víð að blöðkurnar ná ekki saman. Blóðið fellur niður aftur og þenur hana enn meira.', b: 'Gu 174' },
  },
  framvinda: {
    sena: 'Fotaedar', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Lágur þrýstingur á göngu', x: 'Þegar þú gengur er þrýstingurinn við ökkla undir 20 mmHg. Standir þú alveg kyrr fer hann í 90 mmHg á um hálfri mínútu.', b: 'Gu 173' },
      { n: 'Veggurinn slaknar', h: 'Langvarandi þrýstingur', x: 'Ættarsaga, meðganga og offita auka líkurnar.', b: 'Ro 356; Gr 569' },
      { n: 'Lokurnar gefa sig', h: 'Bil á milli blaðkanna', x: 'Æðin víkkar en blöðkurnar stækka ekki. Álagið færist á næstu loku fyrir neðan.', b: 'Gu 174; Gr 569' },
      { n: 'Æðahnútar', h: 'Vítahringur', x: 'Meira blóð í æðinni víkkar hana enn frekar. Hún verður hlykkjótt og sést undir húðinni.', b: 'Gu 174; Ro 356' },
      { n: 'Bjúgur og sár', h: 'Húðin fær ekki næga næringu', x: 'Vökvi síast út í vefinn. Húðin verður brúnleit og sár gróa illa.', b: 'Gu 174; Ro 356; Gr 569' },
    ],
    smatt: 'Æðahnútar og blóðtappi í djúpri bláæð eru ekki það sama. Blóðrek úr grunnum æðahnútum er mjög sjaldgæft.',
  },
  einkenni: [
    { id: 'aedar', n: 'Hlykkjóttar æðar', p: [1, -4.6, 0.3], x: 'Bláleitar æðar sem standa út og sjást best þegar staðið er.', kedja: ['Æðin er víð og full af blóði.', 'Blóðið fellur niður aftur.', 'Lokurnar leka.'], b: 'Ro 356; Gu 174' },
    { id: 'thyngsli', n: 'Þungir fætur', p: [0.95, -3.4, 0.25], x: 'Verkur og þyngsli eftir langa stöðu.', kedja: ['Þrýstingurinn í æðunum er hár.', 'Blóðið situr eftir í fætinum.', 'Lokurnar leka.'], b: 'Ro 356; Gu 174' },
    { id: 'bjugur', n: 'Bjúgur á ökkla', p: [0.95, -6.3, 0.25], x: 'Far eftir sokkinn að kvöldi.', kedja: ['Vökvi síast úr háræðunum.', 'Þrýstingurinn í þeim er of hár.', 'Bláæðarnar tæmast illa.'], b: 'Gu 174; Ro 356' },
    { id: 'hud', n: 'Brún húð og sár', p: [0.85, -6, 0.3], x: 'Oftast rétt fyrir ofan ökklann.', kedja: ['Blóð og vökvi leka út í húðina.', 'Háræðarnar skemmast.', 'Þrýstingurinn hefur verið hár lengi.'], b: 'Gr 569; Ro 356' },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Æðarnar sjást oft vel þegar staðið er. Ómun sýnir hvaða lokur leka.', r: ['aed_jav'],
    lidir: [
      { id: 'skodun', n: 'Skoðun í standandi stöðu', heil: 'Engar útstæðar æðar.', x: 'Æðarnar fyllast og standa út. Ef fætinum er lyft tæmast þær.', b: 'Gu 174; Ro 356', s: 0.8 },
      { id: 'omun', n: 'Ómun', heil: 'Blóðið fer aðeins upp.', x: 'Blóðið streymir niður þegar losað er um kálfann. Læknirinn sér hvaða lokur leka.', r: ['aed_jav'], s: 1 },
      { id: 'thryst', n: 'Þrýstingur við ökkla á göngu', heil: 'Undir 20 mmHg.', x: 'Lækkar lítið þótt gengið sé því blóðið fellur alltaf niður aftur.', b: 'Gu 173, 174', s: 0.8 },
    ],
  },
  kedja: ['Hár þrýstingur þenur æðina', 'Lokublöðkurnar ná ekki saman', 'Blóðið fellur niður aftur', 'Vökvi síast út og húðin skemmist'],
  lyf: [],
  inngrip: [
    { id: 'sokkar', n: 'Þrýstisokkar', hlekkur: 2, an: 3, med: 5, h: 'Þrýstingur utan frá', x: 'Sokkurinn styður við æðina svo hún þenst minna og vökvi síast síður út. Lokurnar lagast ekki og áhrifin hætta þegar farið er úr sokknum.', b: 'Gu 174; 373', r: ['aed_jav'] },
    { id: 'lokun', n: 'Lokun með hita', hlekkur: 1, an: 3, med: 6, h: 'Æðinni er lokað innan frá', x: 'Mjór leggur hitar vegginn með leysi eða útvarpsbylgjum svo æðin fellur saman. Blóðið finnur sér leið um djúpu æðarnar. Líka má sprauta efni í æðina eða draga hana út.', b: '373', r: ['aed_jav'] },
  ],
  spurn: [
    { q: 'Af hverju leka lokurnar?', o: ['Æðin víkkar en blöðkurnar ekki', 'Blóðið er of þunnt', 'Blöðkurnar vaxa saman', 'Hjartað slær of hratt'], x: 'Bil myndast á milli blaðkanna og blóðið fellur þar niður.', b: 'Gu 174' },
    { q: 'Hvað lækkar þrýstinginn í fótunum á göngu?', o: ['Kálfavöðvinn dælir blóðinu upp', 'Slagæðarnar lokast', 'Blóðið þynnist', 'Lokurnar hverfa'], x: 'Hann fer úr 90 mmHg niður fyrir 20 mmHg.', b: 'Gu 173' },
    { q: 'Hvert fer blóðið úr grunnu æðunum í heilbrigðum fæti?', o: ['Í djúpu bláæðarnar', 'Beint út í húðina', 'Í slagæðarnar', 'Niður í tær'], x: 'Tengiæðar flytja það í gegnum vöðvafelluna.', b: 'Gr 28, 569' },
    { q: 'Hvað verður um blóðið þegar æðahnút er lokað?', o: ['Það fer um djúpu æðarnar', 'Það safnast upp í hnútnum', 'Fóturinn fær minna blóð', 'Það fer aftur í slagæðina'], x: 'Djúpu æðarnar flytja hvort eð er mestan hluta blóðsins.', r: ['aed_jav'] },
  ],
  visb: ['Sokkarnir skilja eftir djúp för að kvöldi.', 'Fæturnir eru þungir eftir langan dag í standandi vinnu.', 'Bláar æðar hlykkjast upp kálfann.', 'Það léttir þegar fæturnir eru settir upp á stól.'],
}

import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#c8a040', 'Miðtaug'], ['#b4b8b0', 'Sinar'], ['#8fd8ff', 'Taugaboð'], ['#ff5a3a', 'Þrýstingur á taugina']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const karpal: Sjukdomur = {
  id: 'karpal', n: 'Karpalgangaheilkenni', flokkur: 'gigt', lina: 'Miðtaugin klemmist í úlnliðnum', litur: '#d8b060', leit: 'carpal tunnel syndrome úlnliðsgöng miðtaug dofi fingur náladofi sinaskeiðabólga hönd',
  hvar: {
    h: 'Þröng göng í úlnliðnum', x: 'Botninn er úr beinum og þakið er sterkt band. Þar í gegn fara níu sinar og ein taug. Smelltu á stað.', b: 'Gr 798',
    stadir: [
      { id: 'ulnlidur', n: 'Úlnliður', p: [2.62, -0.85, 0.35], hl: 70, sv: 'blettur', m: 'Taugin klemmist', an: { h: 'Allt kemst fyrir', x: 'Þrýstingurinn í göngunum er lítill, um 2–10 mmHg.', b: 'Gr 798', r: ['ulnl_gen'] }, med: { h: 'Þrýstingurinn hækkar', x: 'Bein og band gefa ekki eftir. Taugin er mýkst og lætur undan.', b: 'Gr 798; 206', r: ['ulnl_gen'] } },
      { id: 'fingur', n: 'Fingur', p: [2.95, -1.75, 0.5], hl: -90, sv: 'blettur', m: 'Dofi í þumli og næstu fingrum', an: { h: 'Fingurgómarnir finna vel', x: 'Miðtaugin sér um skyn í þumli, vísifingri, löngutöng og hálfum baugfingri.', b: '206' }, med: { h: 'Litli fingur sleppur', x: 'Hann fær skyn frá annarri taug sem liggur utan við göngin.', b: '206; Gr 798' } },
    ],
  },
  bilun: {
    sena: 'Ulnlidsgong', horn: HORN, lykill: LYKILL,
    heil: { h: 'Taugin liggur efst í göngunum', x: 'Horft er inn í úlnliðinn frá fingrunum. Sinarnar renna fram og til baka þegar fingurnir hreyfast.', b: 'Gr 798' },
    sjuk: { h: 'Sinaslíðrin þrútna og taugin klemmist', x: 'Göngin geta ekki stækkað. Taugin flest út við bandið og blóðflæðið til hennar minnkar.', b: '206', r: ['ulnl_gen'] },
  },
  framvinda: {
    sena: 'Ulnlidsgong', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Nóg pláss', x: 'Boð frá fingrunum komast hindrunarlaust í gegn.', b: 'Gr 798' },
      { n: 'Fyrstu merki', h: 'Náladofi á nóttunni', x: 'Margir sofa með boginn úlnlið. Þá margfaldast þrýstingurinn í göngunum.', r: ['ulnl_gen', 'ulnl_dil'] },
      { n: 'Klemmd taug', h: 'Fingurnir dofna líka á daginn', x: 'Taugin fær minna blóð og boðin truflast.', b: '206', r: ['ulnl_gen'] },
      { n: 'Skemmt mýli', h: 'Einangrunin eyðist', x: 'Mýlið utan um taugaþræðina skemmist. Þá fara boðin hægar.', r: ['ulnl_gen'] },
      { n: 'Langvinnt', h: 'Þumalvöðvinn rýrnar', x: 'Vöðvinn við þumalrótina fær of fá boð. Gripið verður máttlaust.', b: 'Gr 763; 206' },
    ],
    smatt: 'Oft finnst engin ein orsök. Meðganga, sykursýki, liðagigt og vanvirkur skjaldkirtill auka líkurnar.',
  },
  einkenni: [
    { id: 'dofi', n: 'Dofi í fingrum', p: [2.95, -1.75, 0.5], x: 'Í þumli, vísifingri, löngutöng og hálfum baugfingri.', kedja: ['Snertiboð komast illa áfram.', 'Miðtaugin fær of lítið blóð.', 'Þrýstingurinn í göngunum er hár.'], b: '206', r: ['ulnl_gen'] },
    { id: 'nott', n: 'Vaknar á nóttunni', p: [0.4, 7.2, 0.4], x: 'Margir hrista höndina til að losna við náladofann.', kedja: ['Náladofinn vekur.', 'Taugin klemmist í svefni.', 'Úlnliðurinn er boginn í langan tíma.'], r: ['ulnl_gen', 'ulnl_dil'] },
    { id: 'grip', n: 'Máttlaust grip', p: [2.8, -1.2, 0.5], x: 'Hlutir detta úr hendi og erfitt er að opna krukku.', kedja: ['Þumalvöðvarnir fá fá boð.', 'Hreyfiþræðir í miðtauginni eru klemmdir.'], b: '206; Gr 763' },
    { id: 'verkur', n: 'Verkur', p: [2.4, 0.2, 0.35], x: 'Hann er í úlnliðnum og hendinni.', kedja: ['Ertir taugaþræðir senda verkjaboð.', 'Taugin er klemmd undir bandinu.'], b: '206' },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Hvaða fingur dofna segir mest.', b: '206; Gr 763',
    lidir: [
      { id: 'skyn', n: 'Skyn og kraftur', heil: 'Eins í öllum fingrum.', x: 'Dofi þar sem miðtaugin sér um skyn. Litli fingur er í lagi.', b: '206', s: 1 },
      { id: 'leidni', n: 'Taugaleiðnipróf', heil: 'Boðin fara hratt um úlnliðinn.', x: 'Boðin tefjast einmitt þar sem taugin fer um göngin.', b: 'Gr 763', s: 1 },
    ],
  },
  kedja: ['Sinaslíðrin þrútna', 'Þrýstingurinn hækkar', 'Miðtaugin klemmist', 'Fingurnir dofna'],
  lyf: [],
  inngrip: [
    { id: 'spelka', n: 'Spelka', hlekkur: 1, an: 2, med: 5, h: 'Úlnliðurinn helst beinn', x: 'Þrýstingurinn er lægstur þegar úlnliðurinn er beinn. Spelka á nóttunni kemur í veg fyrir að hann bogni í svefni.', b: '206', r: ['ulnl_gen', 'ulnl_dil'] },
    { id: 'adgerd', n: 'Aðgerð', hlekkur: 1, an: 3, med: 6, h: 'Bandið er klippt', x: 'Þá opnast göngin að ofan og taugin fær pláss. Batinn tekur frá nokkrum vikum upp í marga mánuði eftir því hve lengi taugin var klemmd.', b: '206', r: ['ulnl_gen'] },
  ],
  spurn: [
    { q: 'Hvaða taug klemmist?', o: ['Miðtaugin', 'Ölnartaugin', 'Sveifartaugin', 'Settaugin'], x: 'Hún er eina taugin sem fer um göngin.', b: 'Gr 798' },
    { q: 'Hvaða fingur dofnar yfirleitt ekki?', o: ['Litli fingur', 'Þumall', 'Vísifingur', 'Langatöng'], x: 'Hann fær skyn frá ölnartauginni, sem fer ekki um göngin.', b: '206; Gr 798' },
    { q: 'Hvað fer um göngin með tauginni?', o: ['Níu sinar', 'Tvær slagæðar', 'Vöðvar þumalsins', 'Eitlar'], x: 'Þær beygja fingurna.', b: 'Gr 798' },
    { q: 'Af hverju versnar dofinn oft á nóttunni?', o: ['Úlnliðurinn bognar í svefni', 'Hjartað hættir að dæla út í hönd', 'Sinarnar styttast', 'Beinin stækka'], x: 'Þrýstingurinn hækkar mikið þegar úlnliðurinn er boginn.', r: ['ulnl_gen', 'ulnl_dil'] },
  ],
  visb: ['Fimmtug manneskja vaknar á nóttunni og hristir höndina.', 'Þumall, vísifingur og langatöng eru dofin.', 'Litli fingur er í lagi.', 'Boð um úlnliðinn mælast hægari en eðlilegt er.'],
}

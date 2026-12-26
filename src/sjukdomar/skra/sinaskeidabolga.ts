import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d8d0b4', 'Sin'], ['#7ea8c4', 'Sinaslíður'], ['#8c9aa4', 'Þverband'], ['#58c8e8', 'Vökvi'], ['#c8b48e', 'Bein']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const sinaskeidabolga: Sjukdomur = {
  id: 'sinaskeidabolga', n: 'Sinaskeiðabólga', flokkur: 'gigt', iBlodi: false, lina: 'Slíðrið um sinina bólgnar svo hún rennur illa', litur: '#6fa0c0', leit: 'sinaslíður sinaslíðursbólga sinabólga úlnliður þumall de quervain gikkfingur trigger finger tenosynovitis tendovaginitis tendinitis álagsmein',
  hvar: {
    h: 'Þar sem sinar liggja í slíðri', x: 'Slíðrin eru við úlnliði, fingur, axlir og ökkla. Smelltu á stað.', b: '190, 206; TG 111',
    stadir: [
      { id: 'thumall', n: 'Úlnliður við þumal', p: [2.72, -0.75, 0.4], hl: 80, sv: 'blettur', d: 9, m: 'Algengur staður', an: { h: 'Tvær sinar í sama slíðri', x: 'Þær færa þumalinn frá hendinni og rétta hann.', b: 'Gr 802' }, med: { h: 'Kennt við de Quervain', x: 'Slíðrið þrengist og það verður sárt að nota þumalinn. Myndin hér á eftir sýnir þennan stað.', b: 'Gr 802' } },
      { id: 'fingur', n: 'Fingur', p: [2.75, -1.75, 0.55], hl: 80, sv: 'blettur', d: 9, m: 'Gikkfingur', an: { h: 'Bönd halda sinunum að beinunum', x: 'Þess vegna standa þær ekki út þegar þú kreppir hnefann.', b: 'Gr 802; TG 111' }, med: { h: 'Sinin festist og smellur', x: 'Slíðrið er þröngt við hnúann. Um 2% fólks fá þetta en allt að 20% fullorðinna með sykursýki.', b: 'Gr 802', r: ['jcond'] } },
      { id: 'fotur', n: 'Ökkli og rist', p: [0.75, -9.35, 1], hl: 90, sv: 'blettur', d: 9, m: 'Líka á fótum', med: { h: 'Þröngar reimar geta dugað', x: 'Þær þrýsta á sinarnar ofan á ristinni.', b: '190' } },
    ],
  },
  bilun: {
    sena: 'Slidrid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Sinin rennur mjúklega', x: 'Slíðrið er tvöföld himna. Þunnur vökvi á milli laganna minnkar núninginn.', b: 'TG 111; Gr 798' },
    sjuk: { h: 'Slíðrið er bólgið og þröngt', x: 'Vökvi safnast fyrir og sinin nuddast við þverbandið í hverri hreyfingu.', b: '190; Gr 802; TG 111' },
  },
  framvinda: {
    sena: 'Slidrid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Nóg pláss undir bandinu', x: 'Þverbandið heldur sinunum að beininu svo þær lyftist ekki upp þegar þú hreyfir höndina.', b: '206' },
      { n: 'Álag', h: 'Sama hreyfingin aftur og aftur', x: 'Til dæmis við innslátt, hárskurð, smíðar eða þegar barni er lyft oft á dag.', b: '190; Gr 802' },
      { n: 'Bólga', h: 'Slíðrið fyllist af vökva', x: 'Stundum sést bungan utan frá. Það verður sárt að hreyfa.', b: '190; TG 111' },
      { n: 'Þykknun', h: 'Örvefur þrengir göngin', x: 'Eftir mikla bólgu getur slíðrið þykknað. Þá rennur sinin ekki lengur jafnt.', b: 'Gr 802' },
      { n: 'Festist', h: 'Sinin hrekkur í gegn', x: 'Hún situr föst við þrengslin og losnar með smelli. Þetta er algengast í fingrum og kallast þá gikkfingur.', b: 'Gr 802' },
    ],
    smatt: 'Ekki fara allir í gegnum öll stigin. Iktsýki og aðrir bandvefssjúkdómar geta líka valdið bólgu í sinaslíðrum.',
  },
  einkenni: [
    { id: 'verkur', n: 'Verkur við þumalrótina', p: [2.72, -0.75, 0.4], x: 'Hann versnar þegar þumallinn er notaður, til dæmis við að lyfta barni.', kedja: ['Sinarnar nuddast við slíðrið.', 'Slíðrið er bólgið og þröngt.'], b: 'Gr 802' },
    { id: 'bolga', n: 'Bunga yfir sininni', p: [2.62, -0.55, 0.5], x: 'Hún er aum þegar þrýst er á hana.', kedja: ['Húðin lyftist.', 'Vökvi hefur safnast í slíðrið.'], b: '190; TG 111' },
    { id: 'marr', n: 'Marr þegar þumallinn hreyfist', p: [2.75, -1.2, 0.5], x: 'Það finnst stundum þegar fingur er lagður yfir sinina.', kedja: ['Yfirborðin renna ekki mjúklega saman.', 'Slíðrið er bólgið.'], r: ['dqsteri'] },
    { id: 'gikkur', n: 'Fingur festist boginn', p: [2.75, -1.75, 0.55], x: 'Hann réttist svo skyndilega með smelli.', kedja: ['Sinin hrekkur í gegnum þrengslin.', 'Slíðrið er þröngt við hnúann.', 'Örvefur hefur myndast.'], b: 'Gr 802' },
  ],
  maeling: {
    h: 'Hvernig finnst hún?', x: 'Skoðun og saga um álag segja mest.', r: ['dqsteri'],
    lidir: [
      { id: 'finkelstein', n: 'Próf Finkelsteins', heil: 'Teygir á en er ekki sárt.', x: 'Tekið er um þumalinn og höndinni sveigt í átt að litla fingri. Þá teygist á sinunum tveimur og verkur kemur við þumalrótina.', r: ['dqsteri'], s: 0.5 },
      { id: 'thrysta', n: 'Þreifað á slíðrinu', heil: 'Hvorki aumt né þykkt.', x: 'Aumur blettur og bunga eru yfir beininu þumalmegin við úlnliðinn.', r: ['dqsteri'], s: 0.75 },
      { id: 'smellur', n: 'Fingur krepptur og réttur', heil: 'Hreyfingin er jöfn.', x: 'Í gikkfingri finnst smellur eða fingurinn festist.', b: 'Gr 802', s: 1 },
    ],
  },
  kedja: ['Endurtekið álag eða bólgusjúkdómur', 'Slíðrið bólgnar', 'Örvefur þrengir göngin', 'Sinin rennur illa og er sár'],
  lyf: [{ id: 'ibufen', skref: 'Verkurinn', hlekkur: 1 }, { id: 'parasetamol', skref: 'Áhrifin', hlekkur: 3 }],
  inngrip: [
    { id: 'spelka', n: 'Hvíld og spelka', hlekkur: 0, an: 2, med: 5, h: 'Sinin fær að vera kyrr', x: 'Spelkan heldur þumlinum og úlnliðnum föstum. Þá er minni núningur í slíðrinu.', r: ['jcond'] },
    { id: 'steri', n: 'Barksterasprauta', hlekkur: 1, an: 3, med: 6, h: 'Bólgan í slíðrinu minnkar', x: 'Í lítilli rannsókn á 21 manni leið 78% betur eftir stera en 25% eftir lyfleysu. Í stærra yfirliti lagaðist verkurinn hjá um 72%.', r: ['dqsteri', 'jcond'] },
    { id: 'adgerd', n: 'Aðgerð', hlekkur: 2, an: 4, med: 7, h: 'Þrengslin opnuð', x: 'Þverbandið yfir sininni er klippt. Þetta er gert ef verkurinn kemur aftur eða lagast ekki.', r: ['jcond'] },
  ],
  spurn: [
    { q: 'Hvert er hlutverk sinaslíðurs?', o: ['Að minnka núning þegar sinin rennur', 'Að festa vöðva við bein', 'Að búa til kollagen', 'Að flytja taugaboð'], x: 'Þunnur vökvi er á milli laganna í slíðrinu.', b: 'TG 111; Gr 798' },
    { q: 'Hvaða fingur er sárt að hreyfa í de Quervain?', o: ['Þumalinn', 'Löngutöng', 'Baugfingur', 'Litla fingur'], x: 'Sinarnar tvær sem bólgna færa og rétta þumalinn.', b: 'Gr 802' },
    { q: 'Af hverju smellur í gikkfingri?', o: ['Sinin hrekkur í gegnum þrengsli', 'Beinin nuddast saman', 'Taugin er klemmd', 'Liðurinn fer úr lið'], x: 'Slíðrið er þröngt við hnúann.', b: 'Gr 802' },
    { q: 'Hvaða sjúkdómur eykur líkur á gikkfingri mikið?', o: ['Sykursýki', 'Astmi', 'Gláka', 'Sóri'], x: 'Allt að 20% fullorðinna með sykursýki fá hann en um 2% allra.', r: ['jcond'] },
  ],
  visb: ['Ég kem oft af sömu hreyfingunni aftur og aftur.', 'Nýbakaðir foreldrar og hárgreiðslufólk þekkja mig vel.', 'Þumallinn er sár þegar honum er sveigt í átt að lófanum.', 'Hál himna utan um sin er bólgin.'],
}

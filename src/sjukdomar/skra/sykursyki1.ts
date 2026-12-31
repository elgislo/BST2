import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#f0a45a', 'Betafruma'], ['#7a8fe0', 'Alfafruma'], ['#c58cff', 'T-fruma'], ['#7df09a', 'Insúlín'], ['#f4f7ff', 'Glúkósi']]
export const sykursyki1: Sjukdomur = {
  id: 'sykursyki1', n: 'Sykursýki 1', flokkur: 'efnaskipti', lina: 'Ónæmiskerfið eyðir betafrumunum', litur: '#fff6b0', leit: 'diabetes blóðsykur ketónar sjálfsofnæmi', iBlodi: true,
  hvar: {
    h: 'Allt byrjar í brisinu', x: 'T-frumur eyða frumunum sem búa til insúlín. Án insúlíns raskast efnaskiptin í öllum líkamanum. Smelltu á stað.', b: 'Ro 741, 748',
    stadir: [
      { id: 'bris', n: 'Bris', p: [0.35, 2.05, 0.45], hl: 90, lif: ['bris'], m: 'Betafrumur hverfa', an: { h: 'Betafrumur búa til insúlín', x: 'Þær eru í briseyjunum, litlum frumuhópum sem eru dreifðir um brisið.', b: 'Ro 739' }, med: { h: 'Sjálfsofnæmi', x: 'T-frumur þola ekki lengur eigin betafrumur og eyða þeim. Oftast byrjar það mörgum árum á undan einkennum.', b: 'Ro 741' } },
      { id: 'fita', n: 'Fituvefur', p: [0.95, 0.75, 0.95], hl: 80, sv: 'blettur', m: 'Fitan brotnar niður', an: { h: 'Orkuforði', x: 'Insúlín segir fitufrumum að geyma fitu og hindrar niðurbrot hennar.', b: 'Ro 740' }, med: { h: 'Forðinn tæmist', x: 'Án insúlíns brotnar fitan niður og fitusýrur streyma út í blóðið.', b: 'Ro 748, 749' } },
      { id: 'lifur', n: 'Lifur', p: [-1, 2.75, 0.6], hl: -80, lif: ['lifur'], m: 'Býr til ketóna', an: { h: 'Geymir sykur', x: 'Með insúlíni geymir lifrin glúkósa sem glýkógen.', b: 'Ro 740' }, med: { h: 'Fitusýrur verða að ketónum', x: 'Lifrin breytir fitusýrunum í ketóna. Þeir eru sýrur og geta safnast hraðar upp en vefirnir nota þá.', b: 'Ro 748; Gu 951' } },
      { id: 'vodvar', n: 'Vöðvar', p: [-1.55, 3.7, 0.3], hl: -60, sv: 'blettur', d: 9, m: 'Rýrna', an: { h: 'Taka upp sykur og amínósýrur', x: 'Insúlín hjálpar vöðvum að nota sykur og byggja upp prótein.', b: 'Ro 740' }, med: { h: 'Prótein brotna niður', x: 'Lifrin smíðar sykur úr amínósýrum vöðvanna. Vöðvarnir rýrna og blóðsykurinn hækkar enn meira.', b: 'Ro 748' } },
      { id: 'nyru', n: 'Nýru', p: [-0.75, 1.75, 0.1], hl: -80, lif: ['nyru'], m: 'Sykur og vatn tapast', an: { h: 'Nær ekkert fer til spillis', x: 'Nýrun sækja sykurinn úr þvagvökvanum aftur þegar blóðsykur er eðlilegur.', b: 'Gu 950, 952' }, med: { h: 'Sykur dregur vatn með sér', x: 'Sykurinn er meiri en nýrun ráða við. Hann fer í þvagið og vatn og sölt fylgja.', b: 'Ro 748; Gu 950' } },
    ],
  },
  bilun: {
    sena: 'Aras', horn: { fra: [1, 0.9, 13], a: [0.45, 0, 0] }, lykill: LYKILL,
    heil: { h: 'Ónæmiskerfið lætur eyjuna í friði', x: 'T-frumur sem gætu ráðist á eigin vefi eru venjulega fjarlægðar eða haldið niðri. Betafrumurnar losa insúlín þegar sykur hækkar.', b: 'Ro 740, 741' },
    sjuk: { h: 'T-frumur ráðast á betafrumurnar', x: 'Þolið gagnvart eigin vef hefur brostið. T-frumur eyða betafrumunum en alfafrumurnar við hliðina lifa. Erfðir ráða miklu. Veirusýkingar gætu átt þátt í þessu en það er ósannað.', b: 'Ro 740, 741' },
  },
  framvinda: {
    sena: 'Aras', horn: { fra: [1, 0.9, 13], a: [0.45, 0, 0] }, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Nóg af betafrumum', x: 'Sumir eru með gen sem auka hættuna. Flestir þeirra fá samt aldrei sykursýki 1.', b: 'Ro 741' },
      { n: 'Árásin hefst', h: 'Ekkert finnst enn', x: 'T-frumur eru komnar í eyjuna. Mótefni gegn eigin betafrumum geta mælst í blóði en insúlínið dugar.', b: 'Ro 741' },
      { n: 'Þögul ár', h: 'Betafrumum fækkar', x: 'Insúlínlosunin minnkar smám saman en blóðsykurinn er enn eðlilegur.', b: 'Ro 741' },
      { n: 'Einkenni', h: 'Of fáar eru eftir', x: 'Sjúkdómurinn kemur oft skyndilega í ljós. Hjá ungum börnum eru þá flestar betafrumurnar horfnar. Hjá þeim sem veikjast eftir 13 ára aldur eru þær enn í um 40% briseyjanna. Sýking getur komið honum af stað því þá þarf líkaminn meira insúlín.', b: 'Ro 741, 748', r: ['klinke08', 'leete16'] },
      { n: 'Án insúlíns', h: 'Forðinn er búinn', x: 'Lítil eigin framleiðsla getur enst fyrsta árið eða tvö. Eftir það þarf líkaminn insúlín utan frá til að lifa.', b: 'Ro 741, 748' },
    ],
  },
  einkenni: [
    { id: 'thvag', n: 'Mikil þvaglát', p: [0.1, -0.35, 0.5], x: 'Mikið þvag og oft.', kedja: ['Sykur í þvagvökvanum heldur vatni hjá sér.', 'Nýrun ná ekki að sækja allan sykurinn til baka.', 'Blóðsykurinn er mjög hár.', 'Nær ekkert insúlín er til því betafrumurnar eru horfnar.'], b: 'Ro 748' },
    { id: 'thorsti', n: 'Mikill þorsti', p: [0.05, 6, 0.75], x: 'Þorstinn getur verið gífurlegur.', kedja: ['Þorstastöð heilans skynjar að frumur missa vatn.', 'Vatn tapast með þvagi og sykurríkt blóð dregur vatn úr frumum.', 'Blóðsykurinn er mjög hár.', 'Nær ekkert insúlín er til því betafrumurnar eru horfnar.'], b: 'Ro 748' },
    { id: 'thyngd', n: 'Þyngdartap', p: [0.5, 2.4, 0.8], x: 'Fólk léttist þótt það borði mikið. Þetta tvennt saman á alltaf að vekja grun um sykursýki.', kedja: ['Líkaminn brýtur niður eigin fitu og vöðva.', 'Frumurnar fá ekki sykur þótt nóg sé af honum í blóðinu.', 'Insúlín vantar, og það er hormónið sem byggir upp.'], b: 'Ro 748' },
    { id: 'ondun', n: 'Djúp og hröð öndun', p: [-0.9, 3.9, 0.5], x: 'Merki um ketónblóðsýringu, sem er lífshættuleg.', kedja: ['Líkaminn andar út koltvísýringi til að minnka sýruna.', 'Blóðið er orðið súrt af ketónum.', 'Lifrin breytir miklu af fitusýrum í ketóna.', 'Fitan brotnar niður því ekkert insúlín heldur aftur af því.'], b: 'Gu 951; Ro 748' },
  ],
  maeling: {
    h: 'Sýrustig blóðsins', x: 'Án insúlíns safnast ketónar upp og sýrustigið, pH, fellur. Dragðu sleðann til vinstri.', b: 'Gu 951', heiti: 'Sýrustig blóðs', eining: 'pH', min: 6.8, max: 7.5, skref: 0.1, byrjun: 7.4,
    bil: [
      { til: 7.05, n: 'Lífshætta', litur: '#ff5a4a', x: 'Undir um 7,0 getur fólk misst meðvitund og dáið á fáeinum klukkustundum.', s: 1 },
      { til: 7.35, n: 'Blóðsýring', litur: '#ffc45a', x: 'Ketónarnir eru fleiri en líkaminn ræður við. Öndunin dýpkar til að losa koltvísýring.', s: 0.75 },
      { til: 9, n: 'Eðlilegt', litur: '#7fe0b0', x: 'Venjulega er blóðið á bilinu 7,35 til 7,45.', s: 0 },
    ],
  },
  kedja: ['T-frumur eyða betafrumum', 'Insúlín vantar', 'Sykurinn kemst illa inn í frumur', 'Blóðsykur hækkar og fita brotnar niður'],
  lyf: [{ id: 'insulin', skref: 'Vöðvafruman', hlekkur: 1 }],
  spurn: [
    { q: 'Hvaða frumur eiga mestan þátt í að eyða betafrumunum í sykursýki 1?', o: ['T-frumur', 'Rauð blóðkorn', 'Alfafrumur', 'Blóðflögur'], x: 'Þol T-frumna gagnvart eigin vef hefur brostið.', b: 'Ro 741' },
    { q: 'Hversu stór hluti betafrumna er horfinn þegar sykursýki 1 kemur í ljós?', o: ['Það fer eftir aldri, mest hjá þeim yngstu', 'Alltaf um 10%', 'Allar hjá öllum', 'Engar, þær hætta bara að starfa'], x: 'Hjá unglingum og fullorðnum eru enn betafrumur í um 40% briseyjanna. Árásin hefst oftast mörgum árum á undan einkennum.', b: 'Ro 741', r: ['klinke08', 'leete16'] },
    { q: 'Hvaðan koma ketónar?', o: ['Úr fitusýrum í lifur', 'Úr sykri í vöðvum', 'Úr próteinum í nýrum', 'Úr glýkógeni í heila'], x: 'Insúlínskortur lætur fitu brotna niður og lifrin breytir fitusýrunum í ketóna.', b: 'Ro 748; Gu 951' },
    { q: 'Af hverju andar fólk djúpt og hratt í ketónblóðsýringu?', o: ['Til að losa koltvísýring og minnka sýruna', 'Til að kæla líkamann', 'Því berkjurnar þrengjast', 'Því súrefni vantar í loftið'], x: 'Koltvísýringur myndar sýru í blóði. Með því að anda honum út dregur líkaminn úr sýringunni.', b: 'Gu 951' },
  ],
  tenglar: [['Fitan án insúlíns', '#/fitan/bilun/insulin']],
  visb: ['Unglingur hefur lést þótt matarlystin sé mikil.', 'Hann er sífellt þyrstur og pissar mikið. Þetta kom á fáeinum vikum.', 'Ketónar mælast í þvagi.', 'Mótefni gegn eigin betafrumum finnast og insúlín er nær ekkert.'],
}

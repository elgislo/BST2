import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e0484a', 'Æðahnoðri'], ['#a89c90', 'Ör'], ['#6fc8ff', 'Síuvökvi'], ['#c8e060', 'Úrgangur í blóði'], ['#f0dcb0', 'Prótein']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.9, 14], a: [0.45, 0, 0] }
export const nyrnabilun: Sjukdomur = {
  id: 'nyrnabilun', n: 'Langvinnur nýrnasjúkdómur', flokkur: 'nyru', lina: 'Síunum í nýrunum fækkar hægt og hljótt', litur: '#e0605a', iBlodi: true, leit: 'nýrnabilun skilun kreatínín gfr síunarhraði þvageitrun nýru',
  hvar: {
    h: 'Byrjar í milljón litlum síum', x: 'Í hvoru nýra er um milljón síueininga. Þegar þær hverfa finnur allur líkaminn fyrir því. Smelltu á stað.', b: 'Gu 405, 406',
    stadir: [
      { id: 'nyru', n: 'Nýru', p: [0.75, 1.8, 0.1], hl: 90, lif: ['nyru'], d: 9, m: 'Síurnar breytast í ör', an: { h: 'Hreinsa blóðið', x: 'Æðahnoðrar sía vökva úr blóðinu. Næstum allt nema úrgangurinn fer til baka.', b: '511' }, med: { h: 'Færri síur, meira álag', x: 'Hnoðrarnir sem eftir eru vinna fyrir hina. Álagið skemmir þá líka með tímanum.', b: 'Gu 402; Ro 541' } },
      { id: 'mergur', n: 'Beinmergur', p: [0.82, -3, 0.2], hl: 90, lif: ['beinmergur'], d: 9, m: 'Rauðkornum fækkar', an: { h: 'Fær boð frá nýrum', x: 'Nýrun senda hormónið EPO sem lætur merginn búa til rauð blóðkorn.', b: '338' }, med: { h: 'Boðið dofnar', x: 'Skemmd nýru mynda minna EPO. Þá kemur blóðleysi og þreyta.', b: 'Gu 407' } },
      { id: 'hjarta', n: 'Hjarta og æðar', p: [0.2, 3.95, 0.8], hl: 90, lif: ['hjarta'], d: 9, m: 'Þrýstingurinn hækkar', an: { h: 'Nýrun stilla þrýstinginn', x: 'Þau losa salt og vatn eftir þörfum.', b: 'Gu 407' }, med: { h: 'Vítahringur', x: 'Salt og vatn safnast upp og þrýstingurinn hækkar. Hár þrýstingur skemmir síurnar enn meira.', b: 'Gu 406, 407' } },
      { id: 'bein', n: 'Bein', p: [0.02, 0.9, -0.2], hl: -90, sv: 'blettur', d: 8, m: 'Beinin missa kalk', an: { h: 'Þurfa D-vítamín', x: 'Nýrun breyta D-vítamíni í virkt form svo þarmarnir geti tekið upp kalk.', b: 'Gu 407' }, med: { h: 'Kalk fer úr beinum', x: 'Lítið er af virku D-vítamíni og fosfat safnast upp. Kalkkirtlarnir sækja þá kalk í beinin.', b: 'Gu 407' } },
    ],
  },
  bilun: {
    sena: 'Nyrungar', horn: HORN, lykill: LYKILL,
    heil: { h: 'Margir deila með sér verkinu', x: 'Bæði nýrun sía um 105 til 125 ml á mínútu. Kreatínín úr vöðvum fer jafnóðum út með þvagi.', b: '511; Gu 404' },
    sjuk: { h: 'Fáir vinna fyrir marga', x: 'Hluti hnoðranna er orðinn að örum. Hinir stækka og sía meira hver, en úrgangur safnast samt í blóðið.', b: 'Gu 402, 404, 405' },
  },
  framvinda: {
    sena: 'Nyrungar', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Mikið til vara', x: 'Nýrun geta misst stóran hluta af síunum áður en nokkur finnur fyrir því.', b: 'Ro 517; Gu 401' },
      { n: 'Fyrstu síurnar', h: 'Prótein lekur í þvagið', x: 'Sykursýki og hár blóðþrýstingur valda flestum tilfellum. Skemmdar síur hleypa próteini í gegn.', b: 'Gu 403, 404; Ro 542' },
      { n: 'Álagið', h: 'Hinar stækka', x: 'Hnoðrarnir sem eftir eru víkka og sía meira. Hár þrýstingur teygir á þeim og ör myndast.', b: 'Gu 402' },
      { n: 'Einkennin', h: 'Um fjórðungur eftir', x: 'Þegar um 70 til 75% síanna eru horfin fer fólk oft að finna fyrir því. Salt og vatn safnast upp.', b: 'Gu 401, 406' },
      { n: 'Lokastig', h: 'Um tíundi hluti eftir', x: 'Nýrun eru lítil og hörð. Þá þarf blóðskilun eða nýtt nýra.', b: '520; Ro 541' },
    ],
    smatt: 'Hver kúla stendur fyrir mjög margar síur. Hraðinn er afar misjafn milli fólks og meðferð getur hægt á.',
  },
  einkenni: [
    { id: 'threyta', n: 'Þreyta og fölvi', p: [0.05, 6.05, 0.75], x: 'Líkaminn fær minna súrefni.', kedja: ['Rauðum blóðkornum fækkar.', 'Beinmergurinn fær lítið EPO.', 'Skemmd nýru mynda minna af hormóninu.'], b: 'Gu 407' },
    { id: 'bjugur', n: 'Bjúgur á fótum', p: [1.1, -7.9, 0.4], x: 'Skórnir þrengja að á kvöldin.', kedja: ['Vökvi síast út í vefina.', 'Salt og vatn safnast í líkamann.', 'Of fáar síur eru eftir til að losa það.'], b: 'Gu 406' },
    { id: 'thrystingur', n: 'Hár blóðþrýstingur', p: [0.2, 3.95, 0.8], x: 'Oftast finnst hann ekki.', kedja: ['Meiri vökvi er í æðunum og þær eru þrengri.', 'Nýrun halda salti og senda út renín.', 'Síunum hefur fækkað.'], b: 'Gu 406, 407' },
    { id: 'naeturthvag', n: 'Þunnt og mikið þvag', p: [0.1, -0.35, 0.5], x: 'Nýrun geta ekki lengur gert þvagið sterkt.', kedja: ['Vökvinn þýtur of hratt um píplurnar.', 'Hver sía sem er eftir síar margfalt meira.', 'Hinar eru horfnar.'], b: 'Gu 405, 406' },
  ],
  maeling: {
    h: 'Gaukulsíunarhraði', x: 'Hann er metinn út frá kreatíníni í blóði. Því hærra sem kreatínínið er, því minna sía nýrun.', b: '511, 520; Gu 401, 404, 405', heiti: 'Síun miðað við heilbrigð nýru', eining: '%', min: 5, max: 100, skref: 1, byrjun: 100,
    bil: [
      { til: 15.5, n: 'Lokastig', litur: '#ff6a5a', x: 'Um 10 til 15% eftir. Skilun eða ígræðsla kemur í stað nýrnanna.', s: 1 },
      { til: 25.5, n: 'Einkenni algeng', litur: '#ffae5a', x: 'Salt, vatn og sýra fara að safnast upp.', s: 0.75 },
      { til: 60, n: 'Oft án einkenna', litur: '#ffe27a', x: 'Kreatínín og úrefni hækka þótt fólki líði vel. Vökvi og sölt haldast nær eðlileg.', s: 0.5 },
      { til: 999, n: 'Mikil varageta', litur: '#7fe0b0', x: 'Karlar sía um 125 ml á mínútu og konur um 105. Síunin minnkar hægt með aldri.', s: 0 },
    ],
  },
  kedja: ['Sykursýki, háþrýstingur eða bólga', 'Hár þrýstingur í hnoðrunum', 'Ör í stað síunnar', 'Úrgangur, salt og vatn safnast upp'],
  lyf: [{ id: 'lisinopril', skref: 'Ensímið', hlekkur: 1 }, { id: 'losartan', skref: 'Æðin', hlekkur: 1 }, { id: 'empagliflozin', skref: 'Æðahnoðrinn', hlekkur: 1 }, { id: 'furosemid', skref: 'Saltferjan', hlekkur: 3 }],
  spurn: [
    { q: 'Hvers vegna finnur fólk oft ekki fyrir sjúkdómnum fyrr en seint?', o: ['Síurnar sem eftir eru vinna meira', 'Nýrun hafa engar æðar', 'Kreatínín lækkar', 'Þvagið hættir strax'], x: 'Einkenni koma oft ekki fyrr en 70 til 75% síanna eru horfin.', b: 'Gu 401, 402' },
    { q: 'Hvaða tveir sjúkdómar valda flestum tilfellum af nýrnabilun á lokastigi?', o: ['Sykursýki og háþrýstingur', 'Nýrnasteinar og kvef', 'Astmi og mígreni', 'Liðagigt og þvagsýrugigt'], x: 'Saman valda þeir yfir 70% tilfella.', b: 'Gu 403' },
    { q: 'Hvers vegna veldur nýrnabilun blóðleysi?', o: ['Nýrun mynda minna EPO', 'Nýrun geyma járn', 'Miltað stækkar alltaf', 'Lifrin hættir að starfa'], x: 'EPO örvar beinmerginn til að búa til rauð blóðkorn.', b: '338; Gu 407' },
    { q: 'Hvers vegna hækkar kreatínín í blóði?', o: ['Það fer nær eingöngu út með síun', 'Vöðvarnir stækka', 'Það er endurupptekið í píplunum', 'Lifrin myndar meira'], x: 'Kreatínín er ekki tekið aftur upp. Þegar síunin minnkar hleðst það upp.', b: 'Gu 404, 405' },
  ],
  visb: ['Sextugur maður með sykursýki fer í reglubundna blóðprufu og líður vel.', 'Hann pissar oftar á nóttunni en áður og þvagið er ljóst.', 'Prótein er í þvaginu og blóðþrýstingurinn er hár.', 'Kreatínínið hefur hækkað hægt í mörg ár og nýrun eru lítil á ómskoðun.'],
}

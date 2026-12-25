import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ff8ab8', 'Asetýlkólín'], ['#4f8fe8', 'Viðtaki'], ['#8ff0c0', 'Mótefni'], ['#ffb347', 'Natríum'], ['#d0606a', 'Vöðvi']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.8, 14], a: [0.45, 0, 0] }
export const vodvaslensfar: Sjukdomur = {
  id: 'vodvaslensfar', n: 'Vöðvaslensfár', flokkur: 'gigt', lina: 'Mótefni trufla boð frá taug í vöðva', litur: '#6fa0f0', leit: 'myasthenia gravis mg vöðvaslappleiki tvísýni taugamót asetýlkólín hóstarkirtill',
  hvar: {
    h: 'Augu og andlit fyrst', x: 'Vöðvarnir eru heilir en boðin komast illa til þeirra. Einkennin versna við áreynslu. Smelltu á stað.', b: '217; Ro 800, 801',
    stadir: [
      { id: 'augu', n: 'Augnvöðvar', p: [0.25, 6.65, 0.85], hl: 90, lif: ['augu'], d: 7, m: 'Augnlok sígur', an: { h: 'Alltaf að', x: 'Vöðvarnir halda augnlokunum uppi og stilla augun saman.', b: '217' }, med: { h: 'Þreytast fyrst', x: 'Augnlok sígur eða fólk sér tvöfalt. Það er oft fyrsta merkið.', b: '217; Ro 800' } },
      { id: 'andlit', n: 'Andlit og kok', p: [0.05, 6, 0.75], hl: -90, sv: 'blettur', d: 8, m: 'Erfitt að kyngja', an: { h: 'Tal, tygging og kynging', x: 'Margir litlir vöðvar vinna hratt saman.', b: '217' }, med: { h: 'Röddin dofnar', x: 'Erfitt getur verið að kyngja og síðar að tyggja og tala.', b: '217' } },
      { id: 'hostarkirtill', n: 'Hóstarkirtill', p: [0.05, 4.6, 0.65], hl: 90, sv: 'blettur', d: 9, m: 'Oft stækkaður', an: { h: 'Skóli T-frumna', x: 'Hér læra T-frumur að láta eigin vefi í friði.', b: '425' }, med: { h: 'Kennslan bregst', x: 'Hjá um 75% er ofvöxtur eða æxli í kirtlinum. Hann gæti átt þátt í að kveikja sjúkdóminn.', b: '217; Ro 800' } },
      { id: 'thind', n: 'Öndunarvöðvar', p: [-0.6, 2.95, 0.4], hl: -90, sv: 'blettur', d: 9, m: 'Sjaldan en alvarlegt', med: { h: 'Öndunin getur bilað', x: 'Þetta gerist oftast ekki. Mæði hjá fólki með sjúkdóminn þarf hjálp strax.', b: '217' } },
    ],
  },
  bilun: {
    sena: 'Taugamot', horn: HORN, lykill: LYKILL,
    heil: { h: 'Boðið er sterkara en þarf', x: 'Taugin losar asetýlkólín sem opnar viðtaka á vöðvanum. Boðið er um þrefalt sterkara en þarf svo það bregst nánast aldrei.', b: 'Gu 85' },
    sjuk: { h: 'Of fáir viðtakar svara', x: 'Mótefni loka viðtökum og láta þeim fækka. Fyrstu boðin duga en svo hættir vöðvinn að svara.', b: '217; Gu 86; RD 195' },
  },
  framvinda: {
    sena: 'Taugamot', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Mikið í varasjóði', x: 'Minna losnar af asetýlkólíni við endurtekin boð en það dugar samt.', b: 'Gu 85' },
      { n: 'Fyrstu mótefnin', h: 'Varasjóðurinn minnkar', x: 'Sumir viðtakar eru lokaðir. Lítið finnst enn nema við mikla áreynslu.', b: '217; RD 195' },
      { n: 'Augun þreytast', h: 'Verra á kvöldin', x: 'Augnlokið sígur þegar horft er lengi upp. Eftir hvíld lyftist það aftur.', b: '217; RD 195; Ro 801' },
      { n: 'Fleiri vöðvar', h: 'Viðtökum hefur fækkað', x: 'Um 70% viðtakanna geta verið horfin. Slappleikinn getur þá náð til útlima.', b: 'RD 195; 217' },
      { n: 'Meðferð', h: 'Færri mótefni', x: 'Ónæmisbælandi lyf fækka mótefnunum og boðin ná aftur í gegn. Yfir 95% eru á lífi eftir fimm ár.', b: 'RD 196; Ro 801' },
    ],
    smatt: 'Sjúkdómurinn er sjaldgæfur, um 1 af hverjum 10.000. Hann byrjar oft hjá konum á aldrinum 20 til 40 ára og körlum á aldrinum 50 til 60 ára. Öndunarerfiðleikar: 112.',
  },
  einkenni: [
    { id: 'augnlok', n: 'Augnlok sígur', p: [0.25, 6.7, 0.85], x: 'Oft bara öðrum megin.', kedja: ['Vöðvinn sem lyftir lokinu hættir að svara.', 'Boðið yfir taugamótin nær ekki þröskuldi.', 'Mótefni sitja á viðtökunum.'], b: '217; RD 195' },
    { id: 'tvisyni', n: 'Tvísýni', p: [-0.2, 6.65, 0.85], x: 'Lagast ef öðru auganu er lokað.', kedja: ['Augun vísa ekki alveg í sömu átt.', 'Einn augnvöðvi er slappari en hinn.', 'Boðin til hans bregðast þegar hann þreytist.'], b: '217; Ro 800; RD 195' },
    { id: 'kynging', n: 'Erfið kynging', p: [0.05, 5.7, 0.55], x: 'Versnar þegar líður á máltíðina.', kedja: ['Vöðvar í koki þreytast.', 'Minna asetýlkólín losnar í hverju boði.', 'Of fáir viðtakar eru eftir til að bæta það upp.'], b: '217; Gu 85' },
    { id: 'kvold', n: 'Betra eftir hvíld', p: [2.4, 0.4, 0.3], x: 'Morgnarnir eru oft bestir.', kedja: ['Taugin nær að fylla á asetýlkólínið.', 'Þá verða fyrstu boðin nógu sterk.', 'Viðtakarnir eru samt jafn fáir.'], b: 'Gu 85; Ro 801' },
  ],
  maeling: {
    h: 'Hvernig er þetta staðfest?', x: 'Leitað er að mótefnunum og kannað hvort vöðvinn þreytist óeðlilega.', b: 'RD 195; Ro 801',
    lidir: [
      { id: 'motefni', n: 'Mótefni í blóði', heil: 'Engin mótefni gegn viðtakanum.', x: 'Mótefni gegn asetýlkólínviðtaka finnast hjá flestum.', b: 'Gu 86; RD 195', s: 0.5 },
      { id: 'rafprof', n: 'Endurtekin örvun', heil: 'Vöðvinn svarar jafnt í hvert sinn.', x: 'Svarið minnkar með hverju boði.', b: 'Ro 801', s: 0.5 },
      { id: 'kolin', n: 'Svar við kólínesterasahemli', heil: 'Engin breyting.', x: 'Lyf sem hægir á niðurbroti asetýlkólíns eykur kraftinn um stund.', b: 'RD 195; Ro 801', s: 0.75 },
      { id: 'kirtill', n: 'Mynd af hóstarkirtli', heil: 'Lítill kirtill.', x: 'Leitað er að stækkun eða æxli.', b: '217; Ro 800', s: 0.75 },
    ],
  },
  kedja: ['Ónæmiskerfið villist á eigin viðtaka', 'Mótefni loka viðtökum og fækka þeim', 'Boðið nær ekki þröskuldi', 'Vöðvinn þreytist'],
  lyf: [{ id: 'prednisolon', skref: 'Viðtakinn', hlekkur: 0 }],
  spurn: [
    { q: 'Hvert beinast mótefnin í vöðvaslensfári?', o: ['Að asetýlkólínviðtökum á vöðvanum', 'Að mýelíni', 'Að insúlíni', 'Að kollageni í liðum'], x: 'Færri viðtakar svara þá boðinu.', b: '217; Gu 86' },
    { q: 'Af hverju versnar slappleikinn við áreynslu?', o: ['Minna asetýlkólín losnar við endurtekin boð', 'Vöðvinn rifnar', 'Taugin deyr', 'Blóðsykurinn hækkar'], x: 'Heilbrigður vöðvi finnur ekki fyrir því vegna þess að boðið er þrefalt sterkara en þarf.', b: 'Gu 85; Ro 801' },
    { q: 'Hvaða líffæri er oft stækkað?', o: ['Hóstarkirtillinn', 'Miltað', 'Skjaldkirtillinn', 'Brisið'], x: 'Hjá um 75% finnst ofvöxtur eða æxli.', b: '217' },
    { q: 'Hvaða vöðvar verða oftast fyrst fyrir þessu?', o: ['Vöðvar við augun', 'Kálfavöðvar', 'Hjartavöðvinn', 'Vöðvar í maga'], x: 'Augnlok sígur eða fólk sér tvöfalt.', b: '217; Ro 800' },
  ],
  visb: ['29 ára kona sér tvöfalt þegar hún keyrir á kvöldin.', 'Á morgnana er allt í lagi.', 'Annað augnlokið sígur þegar hún horfir lengi upp en lyftist eftir hvíld.', 'Í blóðinu eru mótefni gegn asetýlkólínviðtaka.'],
}

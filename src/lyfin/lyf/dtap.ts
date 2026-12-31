import type { Lyfjagogn } from '../gerd'

const LYF = '#c0d890', HEILI: [number, number, number] = [0.1, 7.6, 0.6]

export const dtap: Lyfjagogn = {
  id: 'dtap', n: 'Bóluefni gegn barnaveiki, stífkrampa og kíghósta', efni: 'Óvirk eitur barnaveiki- og stífkrampabakteríunnar og hreinsaðir hlutar kíghóstabakteríunnar', serheiti: ['Infanrix', 'Boostrix'], flokkur: 'syking', lina: 'Barnaveiki, stífkrampi og kíghósti', litur: LYF,
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Óvirk eitur, ekki bakteríur', x: 'Barnaveiki og stífkrampi stafa af eitri sem bakteríurnar losa. Í sprautunni eru eitrin sjálf, gerð óvirk svo þau skaða ekki. Hlutinn gegn kíghósta er úr hreinsuðum próteinum bakteríunnar, ekki heilum bakteríum.', b: 'Ja 428, 730, 737', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni gegn eitrinu', x: 'Óvirka eitrið hefur enn þann hluta sem festist á frumur. B-frumur læra að búa til mótefni gegn honum. Mótefnin hlutleysa svo raunverulega eitrið.', b: 'Ja 426, 428', vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
    { id: 'minni', n: 'Tilbúin fyrir fram', h: 'Mótefnin verða að vera til áður', x: 'Stífkrampaeitur er svo öflugt að magnið sem veldur sjúkdómi dugar ekki til að vekja vörn. Þess vegna þarf jafnvel fólk sem hefur fengið stífkrampa bólusetningu. Mótefnin þurfa að vera til staðar áður en eitrið kemur.', b: 'Ja 731', vegur: 'frumur', merki: 'Minnisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Mótefnið', g: 'mark', h: 'Mótefni á stífkrampaeitri', x: 'Eitrið hefur einn hluta sem festist á taugafrumur og annan sem skaðar. Mótefnið á myndinni sest á bindihlutann. Þá kemst eitrið ekki að tauginni.', b: 'Ja 426, 428', r: ['dtapbygg'], an: ['Ekkert mótefni', 'Eitrið festist á taugafrumur og stöðvar hamlandi taugar. Þá slakna vöðvarnir ekki og haldast í krampa.', 'Ja 427, 428'], smatt: [['Raunveruleg bygging bindihluta stífkrampaeitursins með Fab-hluta hlutleysandi mótefnis úr manni.', ['dtapbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'dtap', teg: 'kyrr', mot: LYF, skali: 0.5, y: -0.3, litir: ['#d89a70', '#5a2a1a', '#f2dccc'], n: ['Stífkrampaeitur', [1.1, -0.9, 0.4], 60], inn: ['#d89a70', 'Eitur'], lyf: ['Mótefni', -120] },
  ahrif: [
    { id: 'stifkrampi', n: 'Stífkrampi', p: [0.1, 6.5, 0.7], hl: 90, d: 9, m: 'Eitrið hlutleyst', an: { h: 'Vöðvarnir slakna ekki', x: 'Stífkrampaeitur stöðvar taugar sem eiga að hemja vöðvana. Þá haldast vöðvarnir samdregnir.', b: 'Ja 427' }, med: { h: 'Mótefnin taka eitrið', x: 'Mótefnin festast á eitrið áður en það nær til tauganna.', b: 'Ja 428, 731' } },
    { id: 'barnaveiki', n: 'Barnaveiki', p: [0, 5.9, 0.7], hl: -90, d: 8, m: 'Orðin fátíð', an: { h: 'Eitur drepur slímhúð', x: 'Bakterían sest í efri öndunarveg og losar eitur. Ein sameind þess getur drepið frumu. Slímhúðin deyr og þykk skán myndast í hálsinum.', b: 'Ja 426; Ro 513' }, med: { h: 'Orðin sjaldgæf', x: 'Barnaveiki í barkakýli er orðin fátíð eftir að farið var að bólusetja ung börn.', b: 'Ro 513' } },
    { id: 'kighosti', n: 'Kíghósti', p: [0.3, 4.6, 0.6], hl: -90, lif: ['lungu'], d: 9, m: '84 til 85% vörn', an: { h: 'Lést 1 af 200 börnum', x: 'Í upphafi 20. aldar lést um 0,5% bandarískra barna undir 5 ára aldri úr kíghósta.', b: 'Ja 736' }, med: { h: '84 til 85% vörn', x: 'Bóluefni með þremur eða fleiri hlutum kíghóstabakteríunnar komu í veg fyrir 84 til 85% dæmigerðra kíghóstatilfella. Gögnin koma úr 6 rannsóknum á yfir 46.000 börnum.', r: ['dtapcoch'] } },
    { id: 'tilfelli', n: 'Tilfelli', p: [0, 3.5, 0.6], hl: 90, d: 7, m: '200 í færri en 2', med: { h: 'Kíghósta fækkaði hundraðfalt', x: 'Í Bandaríkjunum fækkaði tilfellum kíghósta úr 200 í færri en 2 á hverja 100.000 íbúa eftir að farið var að bólusetja á fimmta áratugnum.', b: 'Ja 736' } },
  ],
  auka: [
    { id: 'stunga', n: 'Roði og bólga', p: [0.85, -2.6, 0.5], tala: 'Fátíðara en áður', h: 'Roði, verkur og bólga', x: 'Eldra bóluefnið úr heilum kíghóstabakteríum olli oft roða, verk og bólgu á stungustað og stundum hita. Nýju bóluefnin valda færri aukaverkunum.', b: 'Ja 736', r: ['dtapcoch'] },
    { id: 'heili', n: 'Heilaskaði', p: HEILI, tala: 'Engin orsök', h: 'Ekki orsök heilaskaða', x: 'Á 8. áratugnum óttuðust margir að bóluefnið ylli heilaskaða. Í Japan var hætt að bólusetja um tíma og 1979 urðu þar um 13.000 kíghóstatilfelli og 41 dauðsfall. Sérfræðingar eru sammála um að bóluefnið sé ekki meginorsök heilaskaða.', b: 'Ja 736, 737' },
  ],
  spurn: [
    { q: 'Hvað er í bóluefninu gegn stífkrampa?', o: ['Eitur bakteríunnar, gert óvirkt', 'Lifandi bakteríur', 'Sýklalyf', 'Tilbúin mótefni'], x: 'Það hefur enn hlutann sem festist á frumur, svo líkaminn lærir að þekkja hann.', b: 'Ja 428' },
    { q: 'Af hverju þarf jafnvel fólk sem hefur fengið stífkrampa bólusetningu?', o: ['Svo lítið eitur dugar ekki til að vekja vörn', 'Bakterían breytist á hverju ári', 'Mótefnin skemma taugarnar', 'Sýkingin eyðir B-frumum'], x: 'Eitrið er svo öflugt að örlítið magn veldur sjúkdómi.', b: 'Ja 731' },
    { q: 'Hvað gerir stífkrampaeitur í taugakerfinu?', o: ['Stöðvar hamlandi taugar', 'Örvar svefn', 'Lokar fyrir sársauka', 'Eyðir mýelíni'], x: 'Vöðvarnir haldast þá samdregnir.', b: 'Ja 427' },
  ],
}

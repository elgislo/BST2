import type { Lyfjagogn } from '../gerd'

export const kolerubolu: Lyfjagogn = {
  id: 'kolerubolu', n: 'Bóluefni gegn kóleru', efni: 'Dauðar kólerubakteríur til inntöku', flokkur: 'syking', lina: 'Kólera', litur: '#a8c8e0',
  ferd: [
    { id: 'munnur', n: 'Munnur', h: 'Drukkið', x: 'Bóluefnið er drukkið. Það vekur mótefni í slímhúð þarmanna, þar sem kólerubakterían sýkir.', b: 'Ja 736', r: ['kolbang'], vegur: 'munnur', fra: 'tafla', til: 'tafla', lif: ['tunga'] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'Slímhúð þarmanna bregst við bakteríunni og býr til mótefni þar.', b: 'Ja 736', vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'tharmar', n: 'Þarmarnir', p: [0.2, 1.9, 0.9], hl: 90, lif: ['dausgorn'], d: 9, m: '37% færri alvarleg tilfelli', an: { h: 'Kólera tæmir líkamann', x: 'Kólerueitrið lætur þarmana seyta miklu vatni og salti. Fólk getur þornað hættulega hratt.', b: 'RD 405' }, med: { h: 'Vernd í borginni', x: 'Í Dhaka í Bangladess fækkaði kóleru með alvarlegu vökvatapi um 37% þar sem bólusett var, og um 45% þegar líka var hvatt til handþvottar og hreins vatns. Í yfirliti Cochrane yfir 5 rannsóknir á yfir 460.000 manns fækkuðu tveir skammtar kóleru um 37% fyrsta árið og um 80% á fimm árum.', r: ['kolbang', 'kolcoch'] } },
  ],
  auka: [
    { id: 'engar', n: 'Aukaverkanir', p: [0.2, 1.9, 0.9], tala: 'Engar alvarlegar', h: 'Þoldist vel', x: 'Engar alvarlegar aukaverkanir tengdust bóluefninu í rannsókninni.', r: ['kolbang'] },
  ],
  spurn: [
    { q: 'Hvar verndar kólerubóluefnið?', o: ['Í slímhúð þarmanna', 'Í lungunum', 'Í húðinni', 'Í lifrinni'], x: 'Þess vegna er það drukkið.', b: 'Ja 736' },
    { q: 'Hvað bætti við verndina í Dhaka?', o: ['Handþvottur og hreint vatn', 'Sýklalyf', 'Bætiefni', 'Meiri svefn'], x: '45% í stað 37%.', r: ['kolbang'] },
  ],
}

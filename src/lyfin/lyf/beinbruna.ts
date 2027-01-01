import type { Lyfjagogn } from '../gerd'

export const beinbruna: Lyfjagogn = {
  id: 'beinbruna', n: 'Bóluefni gegn beinbrunasótt', efni: 'Lifandi veikluð beinbrunasóttarveira, fjórar gerðir (TAK-003)', serheiti: ['Qdenga'], flokkur: 'syking', lina: 'Beinbrunasótt (dengue)', litur: '#d0a8d8',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Lifandi veikluð veira', x: 'Bóluefnið inniheldur veiklaðar veirur af öllum fjórum gerðum beinbrunasóttar. Gefnir eru tveir skammtar.', b: 'Ja 733', r: ['dengtak'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'Ónæmiskerfið lærir að þekkja gerðirnar. Verndin var mismikil eftir gerð.', r: ['dengtak'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóðið', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], d: 9, m: 'Um 80% færri tilfelli', an: { h: 'Veira úr moskítóbiti', x: 'Beinbrunasótt berst með moskítóflugum. WHO setti hana á lista yfir tíu helstu ógnir við heilsu árið 2019.', r: ['dengtak'] }, med: { h: 'Færri á sjúkrahús', x: 'Hjá 20.071 barni í Asíu og Rómönsku Ameríku fækkaði tilfellum um 81% og sjúkrahúsinnlögnum um 95%. Eftir 4,5 ár var verndin 61% gegn beinbrunasótt og 84% gegn innlögn. Hjá börnum sem höfðu aldrei smitast varði bóluefnið gegn gerðum 1 og 2 en ekki gerð 3.', r: ['dengtak', 'dengtak45'] } },
  ],
  auka: [
    { id: 'alv', n: 'Alvarleg atvik', p: [0.25, 3.8, 0.6], tala: 'Jafn oft og með lyfleysu', h: '3,1% á móti 3,8%', x: 'Alvarleg atvik voru jafn algeng í báðum hópum.', r: ['dengtak'] },
  ],
  spurn: [
    { q: 'Hve margar gerðir beinbrunasóttarveiru eru í bóluefninu?', o: ['Fjórar', 'Ein', 'Tvær', 'Tíu'], x: 'Þær eru allar veiklaðar.', r: ['dengtak'] },
    { q: 'Hverju fækkaði mest?', o: ['Sjúkrahúsinnlögnum', 'Moskítóflugum', 'Kvefi', 'Ofnæmi'], x: 'Um 95%.', r: ['dengtak'] },
  ],
}

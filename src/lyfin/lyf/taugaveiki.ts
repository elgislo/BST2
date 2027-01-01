import type { Lyfjagogn } from '../gerd'

export const taugaveiki: Lyfjagogn = {
  id: 'taugaveiki', n: 'Bóluefni gegn taugaveiki', efni: 'Vi-sykur úr Salmonella Typhi tengdur próteini', serheiti: ['Typbar-TCV'], flokkur: 'syking', lina: 'Taugaveiki', litur: '#c8a8d8',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Sykur tengdur próteini', x: 'Vi-sykurinn úr hylki bakteríunnar er tengdur próteini, eins og í Hib-bóluefni, svo T-hjálparfrumur hjálpi til.', b: 'Ja 737', r: ['tcvnep'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'Nær öll bólusett börn, 99%, fengu mótefni gegn Vi-sykrinum.', r: ['tcvnep'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóðið', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], d: 9, m: 'Um 82% færri tilfelli', an: { h: 'Hiti hjá börnum', x: 'Salmonella Typhi er algeng orsök hita hjá börnum í fátækum löndum. Bakterían fer í blóðið.', r: ['tcvnep'] }, med: { h: 'Einn skammtur', x: 'Í Nepal fengu 7 af 10.005 bólusettum börnum taugaveiki en 38 af 10.014 í samanburðarhópnum. Í Malaví fengu 12 af 14.069 bólusettum börnum taugaveiki en 62 af 14.061 í samanburðarhópnum.', r: ['tcvnep', 'tcvmal'] } },
  ],
  auka: [
    { id: 'hiti', n: 'Hiti', p: [0.05, 7.4, 0.6], tala: '5 af 100', h: 'Jafn oft og með samanburðarbóluefni', x: 'Hiti fyrstu vikuna kom hjá 5% og var jafn algengur í báðum hópum. Í Malaví var ekkert alvarlegt atvik rakið til bóluefnisins.', r: ['tcvnep', 'tcvmal'] },
  ],
  spurn: [
    { q: 'Hvað er í taugaveikibóluefninu?', o: ['Sykur úr bakteríunni tengdur próteini', 'Lifandi baktería', 'Óvirk veira', 'Mótefni'], x: 'Eins og í Hib-bóluefninu.', r: ['tcvnep'] },
    { q: 'Hve mikið fækkaði tilfellum í Nepal?', o: ['Um 82%', 'Um 10%', 'Ekkert', 'Um 50%'], x: '7 á móti 38.', r: ['tcvnep'] },
  ],
}

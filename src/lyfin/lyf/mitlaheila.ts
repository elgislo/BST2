import type { Lyfjagogn } from '../gerd'

export const mitlaheila: Lyfjagogn = {
  id: 'mitlaheila', n: 'Bóluefni gegn blóðmítlaborinni heilabólgu', efni: 'Bóluefni gegn veiru blóðmítlaborinnar heilabólgu', serheiti: ['FSME-IMMUN', 'Encepur'], flokkur: 'syking', lina: 'Blóðmítlaborin heilabólga', litur: '#c0b0e8',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Þrír skammtar', x: 'Fullbólusettur telst sá sem hefur fengið að minnsta kosti þrjá skammta. Í Slóveníu er mælt með bólusetningu fyrir alla frá 1 árs aldri.', r: ['tbeslo'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'Ónæmiskerfið lærir að þekkja veiruna áður en blóðmítill ber hana í líkamann. Í 11 rannsóknum á yfir 8.000 manns mynduðu yfir 87% mótefni.', r: ['tbeslo', 'tbecoch'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heilinn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], d: 9, m: '93% vernd', an: { h: 'Algeng í Slóveníu', x: 'Þar greindust 637 tilfelli á árunum 2019 til 2024.', r: ['tbeslo'] }, med: { h: 'Mikil vernd', x: 'Af 332 sjúklingum með þekkta bólusetningarsögu voru 97% óbólusettir. Fullbólusettir fengu 93% síður sjúkdóminn. Samt eru 58% Slóvena óbólusettir.', r: ['tbeslo'] } },
  ],
  auka: [
    { id: 'stunga', n: 'Verkur og hiti', p: [0.85, -2.6, 0.5], tala: 'Algengt, vægt', h: 'Algengt en ekki alvarlegt', x: 'Verkur á stungustað og almenn einkenni eins og hiti voru algeng. Í 11 rannsóknum var engin aukaverkun alvarleg eða lífshættuleg.', r: ['tbecoch'] },
  ],
  spurn: [
    { q: 'Hve stór hluti sjúklinga í Slóveníu var óbólusettur?', o: ['97%', '50%', '10%', '3%'], x: 'Af þeim sem höfðu þekkta sögu.', r: ['tbeslo'] },
    { q: 'Hve mikla vernd veitti full bólusetning?', o: ['Um 93%', 'Um 20%', 'Enga', 'Um 50%'], x: 'Þrír skammtar eða fleiri.', r: ['tbeslo'] },
  ],
}

import type { Lyfjagogn } from '../gerd'

export const apabolubolu: Lyfjagogn = {
  id: 'apabolubolu', n: 'Bóluefni gegn apabólu', efni: 'Veikluð veira af bólusóttarætt (MVA-BN)', serheiti: ['JYNNEOS', 'Imvanex'], flokkur: 'syking', lina: 'Apabóla (mpox)', litur: '#b8a8d0',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Skyld veira', x: 'Bóluefni gegn bólusótt hafa lengi verið gerð úr skyldum veirum sem vekja ónæmi gegn bólusótt.', b: 'Ja 730', r: ['mpoxve'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'Ónæmiskerfið lærir að þekkja veirur af bólusóttarætt.', b: 'Ja 730', vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Húðin', p: [0.6, 1.1, 0.9], hl: 90, lif: [], d: 9, m: '66% vernd eftir tvo skammta', an: { h: 'Apabóla', x: 'Fram í mars 2023 greindust yfir 30.000 tilfelli í Bandaríkjunum.', r: ['mpoxve'] }, med: { h: 'Tveir skammtar betri en einn', x: 'Tveir skammtar veittu um 66% vernd og einn skammtur um 36%.', r: ['mpoxve'] } },
  ],
  auka: [
    { id: 'engin', n: 'Aukaverkanir', p: [0.85, -2.6, 0.5], tala: 'Ekki lýst í heimildinni', h: 'Rannsóknin mældi vernd', x: 'Rannsóknin bar saman sjúkraskrár og mældi aðeins hve vel bóluefnið verndaði.', r: ['mpoxve'] },
  ],
  spurn: [
    { q: 'Hve mikla vernd gáfu tveir skammtar?', o: ['Um 66%', 'Um 10%', '100%', 'Enga'], x: 'Einn skammtur gaf um 36%.', r: ['mpoxve'] },
    { q: 'Af hvaða ætt er bóluefnisveiran?', o: ['Bólusóttarætt', 'Inflúensuætt', 'Herpesætt', 'Kransæðaveiruætt'], x: 'Hún vekur ónæmi gegn skyldum veirum.', b: 'Ja 730' },
  ],
}

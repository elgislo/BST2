import type { Lyfjagogn } from '../gerd'

export const rsvbolu: Lyfjagogn = {
  id: 'rsvbolu', n: 'Bóluefni gegn RS-veiru', efni: 'F-prótein RS-veirunnar í formi fyrir samruna', serheiti: ['Abrysvo', 'Arexvy'], flokkur: 'syking', lina: 'RS-veira', litur: '#a8b8e8',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Prótein veirunnar', x: 'Í bóluefninu er F-prótein veirunnar í þeirri lögun sem það hefur áður en veiran sameinast frumunni. Það er gefið barnshafandi konum eða fólki 60 ára og eldra.', r: ['rsvmat', 'rsvold'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'Ónæmiskerfið býr til mótefni gegn próteininu. Hjá börnum bólusettra mæðra fækkaði alvarlegum sýkingum.', r: ['rsvmat'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lungu', n: 'Lungun', p: [0.35, 5.3, 0.6], hl: 90, lif: ['lungu'], d: 9, m: '82% færri alvarleg tilfelli', an: { h: 'Sýking í neðri öndunarvegi', x: 'RS-veira veldur sýkingum í lungum, einkum hjá ungbörnum og eldra fólki.', r: ['rsvold', 'rsvmat'] }, med: { h: 'Vernd fyrir nýbura og eldra fólk', x: 'Bólusetning á meðgöngu fækkaði alvarlegum sýkingum hjá börnunum um 82% fyrstu 3 mánuðina. Hjá fólki 60 ára og eldra fækkaði lungnasýkingum um 83%.', r: ['rsvmat', 'rsvold'] } },
  ],
  auka: [
    { id: 'stunga', n: 'Verkur og þreyta', p: [0.85, -2.6, 0.5], tala: 'Algengt', h: 'Skammvinnt', x: 'Bóluefnið olli oftar aukaverkunum en lyfleysa, en þær voru vægar og gengu yfir.', r: ['rsvold'] },
  ],
  spurn: [
    { q: 'Hverjir fá RS-bóluefnið í rannsóknunum?', o: ['Barnshafandi konur og fólk 60 ára og eldra', 'Aðeins unglingar', 'Aðeins íþróttafólk', 'Nýburar strax eftir fæðingu'], x: 'Bólusetning móður verndar barnið.', r: ['rsvmat', 'rsvold'] },
    { q: 'Hvaða prótein er í bóluefninu?', o: ['F-prótein veirunnar', 'Hjúpprótein inflúensu', 'Eitur baktería', 'Sykur'], x: 'Í lögun fyrir samruna.', r: ['rsvold'] },
  ],
}

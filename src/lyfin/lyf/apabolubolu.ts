import type { Lyfjagogn } from '../gerd'

export const apabolubolu: Lyfjagogn = {
  id: 'apabolubolu', n: 'Bóluefni gegn apabólu', efni: 'Veikluð veira af bólusóttarætt (MVA-BN)', serheiti: ['JYNNEOS', 'Imvanex'], flokkur: 'syking', lina: 'Apabóla (mpox)', litur: '#b8a8d0',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Skyld veira', x: 'Bóluefni gegn bólusótt hafa lengi verið gerð úr skyldum veirum sem vekja ónæmi gegn bólusótt. Eldri bóluefnin fjölguðu sér í líkamanum og ollu miklum aukaverkunum. Nýja bóluefnið, MVA, er veiklað afbrigði.', b: 'Ja 730', r: ['mpoxve', 'mvaph3'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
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
    { id: 'faerri', n: 'Aukaverkanir', p: [0.85, -2.6, 0.5], tala: 'Færri en eftir eldra bóluefni', h: 'Mun mildara en eldra bóluefnið', x: 'Í rannsókn á 440 fullorðnum fengu 17 alvarlegri aukaverkanir eftir MVA en 64 eftir eldra bóluefnið. Stóra sárið sem eldra bóluefnið skilur eftir í húðinni kom varla fram.', r: ['mvaph3'] },
  ],
  spurn: [
    { q: 'Hve mikla vernd gáfu tveir skammtar?', o: ['Um 66%', 'Um 10%', '100%', 'Enga'], x: 'Einn skammtur gaf um 36%.', r: ['mpoxve'] },
    { q: 'Af hverju er MVA mildara en eldri bóluefni?', o: ['Veiran er veikluð', 'Það er gefið í töflu', 'Það inniheldur mótefni', 'Það er gefið aðeins einu sinni'], x: 'Eldri bóluefnin fjölguðu sér og ollu miklum aukaverkunum.', r: ['mvaph3'] },
    { q: 'Af hvaða ætt er bóluefnisveiran?', o: ['Bólusóttarætt', 'Inflúensuætt', 'Herpesætt', 'Kransæðaveiruætt'], x: 'Hún vekur ónæmi gegn skyldum veirum.', b: 'Ja 730' },
  ],
}

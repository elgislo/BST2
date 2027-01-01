import type { Lyfjagogn } from '../gerd'

export const malariubolu: Lyfjagogn = {
  id: 'malariubolu', n: 'Bóluefni gegn malaríu', efni: 'Prótein af yfirborði malaríusníkjudýrsins (R21 eða RTS,S)', serheiti: ['R21/Matrix-M', 'Mosquirix'], flokkur: 'syking', lina: 'Malaría', litur: '#c8a0c8',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Prótein sníkjudýrsins', x: 'Bóluefnin innihalda hluta af yfirborðspróteini sníkjudýrsins. Gefnir eru þrír skammtar og örvunarskammtur.', r: ['r21', 'rtss'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'Mótefni gegn endurtekinni röð í próteininu, NANP, fylgdu verndinni.', r: ['r21'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'vernd', n: 'Verndin', p: [-0.6, 3, 0.7], hl: -80, lif: ['lifur'], d: 9, m: 'R21: 68 til 75% vernd', an: { h: 'Mótefni duga illa ein', x: 'Malaría er meðal sjúkdóma þar sem sterkt mótefnasvar ver ekki að fullu.', b: 'Ja 730' }, med: { h: 'Nýrra bóluefnið verndar betur', x: 'R21 fækkaði malaríu hjá afrískum börnum um 75% þar sem malaría er árstíðabundin og 68% þar sem hún er allt árið. Eldra bóluefnið, RTS,S, fækkaði tilfellum um 36% á fjórum árum með örvunarskammti.', r: ['r21', 'rtss'] } },
  ],
  auka: [
    { id: 'hiti', n: 'Hiti og verkur', p: [0.05, 7.4, 0.6], tala: 'Algengt', h: 'Algengustu aukaverkanir R21', x: 'Hiti kom hjá 47% og verkur á stungustað hjá 19%.', r: ['r21'] },
    { id: 'krampar', n: 'Krampar', p: [0.05, 7.4, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Eftir örvunarskammt RTS,S', x: 'Um 2 af hverjum 1.000 skömmtum, innan viku.', r: ['rtss'] },
  ],
  spurn: [
    { q: 'Hvort bóluefnið verndaði betur í rannsóknunum?', o: ['R21', 'RTS,S', 'Jafnt', 'Hvorugt'], x: '68 til 75% á móti 36%.', r: ['r21', 'rtss'] },
    { q: 'Hvað fylgdi verndinni?', o: ['Mótefni gegn NANP-röðinni', 'Fjöldi moskítóflugna', 'Blóðflokkur', 'Þyngd barnsins'], x: 'NANP er endurtekin röð í próteininu.', r: ['r21'] },
  ],
}

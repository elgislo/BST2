import type { Lyfjagogn } from '../gerd'
import { munnur } from '../gogn'

const LYF = '#ffe0a0'

export const dokusat: Lyfjagogn = {
  id: 'dokusat', n: 'Dókúsat', efni: 'Dókúsatnatríum', serheiti: ['Colace'], flokkur: 'melting', lina: 'Hægðatregða', litur: LYF,
  ferd: [
    { ...munnur('Hylki eða mixtúra', 'Dókúsat er tekið inn.'), b: 'GG 1333' },
    { id: 'tharmar', n: 'Ristill', h: 'Verkar inni í görninni', x: 'Lyfið verkar á hægðirnar sjálfar.', b: 'GG 1330; RD 404', vegur: 'ristill', fra: 'tafla', til: 'virkt', lif: ['ristill'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'ristill', n: 'Ristill', p: [0.6, 1.1, 0.9], hl: 90, lif: ['ristill'], d: 8, m: 'Mýkri hægðir', an: { h: 'Harðar hægðir', x: 'Þegar hægðir eru harðar og þurrar er erfitt að losa þær.', b: 'GG 1333' }, med: { h: 'Eins og sápa', x: 'Lyfið lækkar yfirborðsspennu svo vatn og fita blandast í hægðirnar. Þær mýkjast. Það lætur þarmana líka seyta smá vökva.', b: 'GG 1333; RD 404' } },
    { id: 'gagn', n: 'Gagnið', p: [-0.6, 1.1, 0.9], hl: -90, lif: ['ristill'], m: 'Lítið sannað', med: { h: 'Mikið notað en lítið gagn', x: 'Þótt lyfið sé mikið notað gerir það lítið eða ekkert gagn við flestri hægðatregðu.', b: 'GG 1333' } },
  ],
  auka: [
    { id: 'kvid', n: 'Kviðverkir', p: [0, 1, 0.9], tala: 'Stundum', h: 'Vægt örvandi', x: 'Lyfið örvar þarmana líka örlítið.', b: 'RD 404' },
  ],
  spurn: [
    { q: 'Hvernig mýkir dókúsat hægðir?', o: ['Það lækkar yfirborðsspennu eins og sápa', 'Það dregur vatn með osmósu', 'Það eykur rúmmál með trefjum', 'Það örvar taugar ristilsins mikið'], x: 'Vatn og fita blandast í hægðirnar.', b: 'GG 1333' },
  ],
}

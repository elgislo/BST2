import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#a0d8ff'

export const syklisin: Lyfjagogn = {
  id: 'syklisin', n: 'Sýklisín', efni: 'Sýklisín', serheiti: ['Marzine', 'Valoid'], flokkur: 'melting', lina: 'Ferðaveiki og ógleði', litur: LYF,
  systur: [['Meklisín', 'Sinnarisín', 'Prómetasín'], 'RD 401; GG 924'],
  ferd: [
    { ...munnur('Tafla', 'Sýklisín er gamalt andhistamín. Það má líka sprauta því.'), b: 'GG 921, 924' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast', x: 'Lyfið kemst úr þörmunum í blóðið.', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    hjarta(' Lyfið kemst inn í heilann, ólíkt nýrri andhistamínum.'),
    { id: 'heili', n: 'Heili og innra eyra', h: 'Histamínviðtakar', x: 'Lyfið lokar H1-viðtökum í heilanum og hefur líklega andkólínvirk áhrif á jafnvægisskynið í innra eyra.', b: 'RD 402', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'eyra', n: 'Jafnvægið', p: [0.45, 6.75, 0.2], hl: 80, lif: [], d: 8, m: 'Ver gegn ferðaveiki', an: { h: 'Boð úr jafnvægisskyninu', x: 'Hreyfing í bíl eða á sjó sendir boð frá innra eyranu til uppsölustöðvanna í heilastofni.', b: 'RD 401' }, med: { h: 'Boðin dofna', x: 'Lyfið dregur úr ógleði af ferðaveiki og af ertingu í maga. Það gagnast illa gegn efnum sem verka beint á uppsölustöðina. Lyfið virkar síður ef ógleðin er þegar byrjuð.', b: 'RD 401; GG 923' } },
  ],
  auka: [
    { id: 'syfja', n: 'Syfja', p: [0.05, 7.4, 0.6], tala: 'Algengt', h: 'H1-viðtakar í heilanum', x: 'Gömul andhistamín komast inn í heilann og valda syfju.', b: 'RD 402; GG 925' },
    { id: 'munn', n: 'Munnþurrkur', p: [0.05, 6, 0.75], tala: 'Kemur fyrir', h: 'Andkólínvirk áhrif', x: 'Gömul andhistamín geta líka lokað múskarínviðtökum og valdið munnþurrki.', b: 'GG 925' },
  ],
  spurn: [
    { q: 'Við hvaða ógleði gagnast sýklisín best?', o: ['Ferðaveiki', 'Ógleði af krabbameinslyfjum', 'Síðbúnum uppköstum', 'Ógleði af morfíni'], x: 'Það verkar illa á uppsölustöðina sjálfa.', b: 'RD 401; GG 1342' },
    { q: 'Hvers vegna veldur lyfið syfju?', o: ['Það lokar H1-viðtökum í heilanum', 'Það lækkar blóðsykur', 'Það hægir á hjartanu', 'Það eykur GABA'], x: 'Nýrri andhistamín komast ekki inn í heilann.', b: 'RD 402' },
  ],
}

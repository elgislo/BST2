import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, THVAG } from '../gogn'

const LYF = '#e0f0ff'

export const mannitol: Lyfjagogn = {
  id: 'mannitol', n: 'Mannitól', efni: 'Mannitól', flokkur: 'hud', lina: 'Heilabjúgur og hár augnþrýstingur', litur: LYF,
  systur: [['Glýseról', 'Þvagefni'], 'GG 681'],
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Aðeins í æð', x: 'Mannitól er sykuralkóhól. Það er gefið í æð.', b: 'GG 682', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það helst utan frumna og dregur vatn til sín.'), b: '367; GG 682' },
    { id: 'nyru', n: 'Nýru', h: 'Síast en fer ekki til baka', x: 'Lyfið síast óhindrað í nýrunum en er lítið tekið aftur upp. Það heldur vatni í píplunum.', b: 'GG 681', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heili', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Vatn dregið úr heilanum', an: { h: 'Heilabjúgur', x: 'Þegar heilinn bólgnar eykst þrýstingur inni í höfuðkúpunni.', b: 'GG 682' }, med: { h: 'Osmósa', x: 'Lyfið gerir blóðið þykkara af uppleystum efnum. Vatn flyst úr heilavefnum yfir í blóðið og heilinn minnkar. Það er notað fyrir og eftir heilaaðgerðir.', b: 'GG 682' } },
    { id: 'augu', n: 'Augu', p: [0.33, 6.75, 0.65], hl: 90, lif: [], m: 'Augnþrýstingur lækkar', an: { h: 'Bráð gláka', x: 'Augnþrýstingur getur hækkað skyndilega.', b: 'GG 682' }, med: { h: 'Vatn úr auganu', x: 'Á sama hátt dregst vatn úr auganu og þrýstingurinn lækkar í skamman tíma, til dæmis fyrir augnaðgerð.', b: 'GG 682' } },
    { id: 'nyru', n: 'Nýru', p: [0.55, 2.35, 0.1], hl: 90, lif: ['nyru'], m: 'Meira þvag', an: { h: 'Vatn fylgir salti', x: 'Nýrun taka mest af vatninu aftur upp.', b: 'GG 681' }, med: { h: 'Vatn situr eftir', x: 'Lyfið helst í píplunum og vatn fylgir því. Það verkar mest í lykkju Henles. Nær öll sölt fara út í meira mæli.', b: 'GG 681, 682' } },
  ],
  auka: [
    { id: 'lungu', n: 'Lungnabjúgur', p: [0.75, 3.9, 0.4], alv: true, tala: 'Hjá fólki með hjartabilun', h: 'Of mikill vökvi í blóðrásinni', x: 'Vatn úr frumunum eykur blóðmagnið. Veikt hjarta ræður ekki við það og vökvi safnast í lungun.', b: 'GG 682' },
    { id: 'hofud', n: 'Höfuðverkur og ógleði', p: HOFUD, tala: 'Algengt', h: 'Natríum þynnist', x: 'Vatn úr frumunum þynnir natríum í blóðinu. Það skýrir líklega höfuðverk, ógleði og uppköst.', b: 'GG 682' },
  ],
  spurn: [
    { q: 'Hvernig dregur mannitól úr heilabjúg?', o: ['Það dregur vatn úr heilavefnum með osmósu', 'Það hemur bólgu', 'Það lokar natríumgöngum', 'Það lækkar blóðþrýsting'], x: 'Vatn flyst yfir í blóðið.', b: 'GG 682' },
  ],
}

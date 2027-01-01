import type { Lyfjagogn } from '../gerd'

export const kvidskilun: Lyfjagogn = {
  id: 'kvidskilun', n: 'Kviðskilunarvökvi', efni: 'Sölt og glúkósi í vatni', flokkur: 'thvag', lina: 'Nýrnabilun', litur: '#c0e8f0', stadbundid: 'Vökvinn verkar í kviðarholinu', ekkiBlod: true,
  systur: [['Icodextrin'], '', ['ikodextrin']],
  ferd: [
    { id: 'kvidur', n: 'Kviðarholið', h: 'Rennur inn í kviðinn', x: 'Vökvinn rennur um slöngu inn í kviðarholið og er þar í nokkrar klukkustundir. Síðan er honum tappað af.', r: ['pdglukosi'], vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Kviðarholshimnan', h: 'Efni flytjast yfir himnuna', x: 'Úrgangsefni fara úr blóðinu yfir í vökvann þar sem styrkur þeirra er lægri. Því meiri munur á styrk, því hraðar fara þau. Glúkósinn dregur líka vatn úr blóðinu.', b: 'Gu 410', r: ['pdglukosi'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'nyru', n: 'Nýrun', p: [0.55, 2.35, 0.1], hl: 90, d: 9, m: 'Úrgangur og vatn fara út', an: { h: 'Nýrun bila', x: 'Án starfandi nýrna safnast vatn, sölt og úrgangsefni fyrir í líkamanum.', b: 'Gu 401' }, med: { h: 'Kviðurinn sem sía', x: 'Þvagefni, kalíum og önnur smá efni fara yfir í vökvann. Meiri glúkósi dregur meira vatn.', r: ['pdglukosi'] }, lif: ['nyru'] },
    { id: 'ico', n: 'Icodextrin', p: [0.35, 2.2, 0.9], hl: -70, m: 'Minni vökvasöfnun', med: { h: 'Færri köst', x: 'Í fjórum rannsóknum fækkaði köstum þar sem vökvi safnaðist fyrir stjórnlaust um 69% með icodextrini í stað glúkósa. Lifun breyttist ekki marktækt.', r: ['ikodextrin'] }, lif: [] },
  ],
  auka: [
    { id: 'aukav', n: 'Aukaverkanir', p: [0.35, 2.2, 0.9], tala: 'Jafn oft', h: 'Sama og með glúkósa', x: 'Aukaverkanir voru jafn algengar með icodextrini og glúkósa.', r: ['ikodextrin'] },
  ],
  spurn: [
    { q: 'Hvað ræður hve hratt efni fara yfir himnuna?', o: ['Munur á styrk beggja vegna', 'Litur vökvans', 'Hjartslátturinn', 'Ekkert'], x: 'Hraðinn minnkar eftir því sem styrkurinn jafnast.', b: 'Gu 410' },
    { q: 'Hvað gerir glúkósinn í vökvanum?', o: ['Dregur vatn úr blóðinu', 'Nærir nýrun', 'Drepur bakteríur', 'Storknar blóðið'], x: 'Meiri glúkósi dregur meira vatn.', r: ['pdglukosi'] },
  ],
}

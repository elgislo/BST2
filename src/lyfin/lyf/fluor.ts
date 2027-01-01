import type { Lyfjagogn } from '../gerd'
import { munnur, THVAG } from '../gogn'

const LYF = '#9ad0e0'

export const fluor: Lyfjagogn = {
  id: 'fluor', n: 'Flúor', efni: 'Natríumflúoríð', flokkur: 'melting', lina: 'Tannskemmdir', litur: LYF,
  ferd: [
    { ...munnur('Tafla, tannkrem eða vatn', 'Flúor kemur mest úr vatni og plöntum. Natríumflúoríð leysist vel og frásogast nær allt.'), b: 'GG 1301' },
    { id: 'tennur', n: 'Tennur og bein', h: 'Sest í tennur og bein', x: 'Flúor dreifist víða en safnast mest í bein og tennur. Vaxandi bein taka meira til sín.', b: 'GG 1301', vegur: 'laeri', merki: 'Bein', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Nýrun', h: 'Rest fer með þvagi', x: 'Nýrun skila mestu af flúori út.', b: 'GG 1301', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'tennur', n: 'Tennurnar', p: [0.05, 6.4, 0.75], hl: 90, lif: ['tunga'], d: 8, m: 'Færri skemmdir', an: { h: 'Ensím baktería valda skemmdum', x: 'Ensím baktería í munninum valda tannskemmdum. Þau þurfa ákveðna málma til að virka.', b: 'Gu 857' }, med: { h: 'Flúor gerir ensímin óvirk', x: 'Talið er að flúor setjist í kristalla glerungsins og bindi málmana sem bakteríuensímin þurfa. Flúor herðir ekki tennurnar en dregur úr skemmdum, einkum ef það er til staðar meðan tennurnar myndast.', b: 'Gu 856, 857' } },
  ],
  auka: [
    { id: 'flekk', n: 'Flekkóttar tennur', p: [0.05, 6.4, 0.75], tala: 'Kemur fyrir', h: 'Af of miklu flúori', x: 'Of mikið flúor veldur flúoreitrun. Væg mynd eru flekkóttar tennur sem skemmast síður en geta verið veikari.', b: 'Gu 857' },
    { id: 'bein', n: 'Þykk bein', p: [0.5, -2.3, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Af miklu magni lengi', x: 'Í alvarlegri mynd stækka beinin. Talið er að flúor trufli ensím í beinfrumum.', b: 'Gu 857; Go 122' },
  ],
  spurn: [
    { q: 'Hvernig verndar flúor tennurnar samkvæmt kenningunni?', o: ['Bindur málma sem bakteríuensímin þurfa', 'Gerir glerunginn harðari', 'Drepur allar bakteríur', 'Eykur munnvatn'], x: 'Flúor herðir tennurnar ekki.', b: 'Gu 856, 857' },
    { q: 'Hvað gerist ef of mikið flúor er tekið?', o: ['Tennur verða flekkóttar', 'Tennur detta úr', 'Tannholdið blæðir', 'Bragðskyn hverfur'], x: 'Það kallast flúoreitrun.', b: 'Gu 857' },
  ],
}

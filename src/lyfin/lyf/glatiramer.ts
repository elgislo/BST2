import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ffe0a0'

export const glatiramer: Lyfjagogn = {
  id: 'glatiramer', n: 'Glatíramer', efni: 'Glatíramerasetat', flokkur: 'heili', lina: 'MS', litur: LYF,
  ferd: [
    { id: 'handleggur', n: 'Undir húð', h: 'Sprauta undir húð', x: 'Lyfið er keðja úr fjórum amínósýrum í tilviljanakenndri röð. Því er sprautað undir húð.', b: 'GG 1025; RD 529', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það hittir ónæmisfrumur í eitlum og blóði.'), b: '367; GG 1025' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'onaemi', n: 'T-frumur', p: [0.95, 2.75, 0.2], hl: 90, lif: ['milta'], m: 'T-frumur verða bólguhamlandi', an: { h: 'Ónæmiskerfið ræðst á mýlín', x: 'Í MS ráðast T-frumur á mýlínið utan um taugaþræði í heila og mænu.', b: 'GG 1025; RD 529' }, med: { h: 'Truflar ónæmissvar gegn mýlíni', x: 'Lyfið sest í MHC-sameindir sem sýna T-frumum prótín. Til verða T-frumur sem fara inn í miðtaugakerfið og draga úr bólgu þar.', b: 'GG 1025' } },
    { id: 'heili', n: 'Heili og mæna', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Um 30 af 100 færri köst', an: { h: 'Köst og bati', x: 'Í algengustu gerð MS koma köst sem ganga yfir að hluta.', b: 'GG 1025' }, med: { h: 'Færri köst og nýjar skemmdir', x: 'Köstum fækkaði um nærri þriðjung og færri nýjar skemmdir sáust á segulómun.', b: 'GG 1025; RD 529' } },
  ],
  auka: [
    { id: 'hud', n: 'Stungustaður', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Kemur fyrir', h: 'Daglegar sprautur', x: 'Lyfinu er oftast sprautað daglega undir húð, svo stungurnar verða margar.', b: 'RD 529' },
  ],
  spurn: [
    { q: 'Úr hverju er glatíramer?', o: ['Keðju fjögurra amínósýra í tilviljanakenndri röð', 'Mótefni', 'Interferóni', 'Sterum'], x: 'Hún truflar ónæmissvarið gegn mýlíni.', b: 'GG 1025' },
  ],
}

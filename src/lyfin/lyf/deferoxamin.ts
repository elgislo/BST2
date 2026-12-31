import type { Lyfjagogn } from '../gerd'
import { hjarta, THVAG } from '../gogn'

const LYF = '#ffa080'

export const deferoxamin: Lyfjagogn = {
  id: 'deferoxamin', n: 'Deferoxamín', efni: 'Deferoxamín', flokkur: 'hjarta', lina: 'Of mikið járn í líkamanum', litur: LYF,
  systur: [['Deferasírox', 'Deferípron'], 'GG 1876; Go 673'],
  ferd: [
    { id: 'handleggur', n: 'Æð eða undir húð', h: 'Ekki í töflum', x: 'Lyfið frásogast illa úr þörmum. Það er gefið í æð, vöðva eða undir húð. Það kemur úr bakteríunni Streptomyces pilosus.', b: 'GG 1875, 1876; RD 336', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Í blóði og vefjum grípur það járn.'), b: '367; GG 1875' },
    { id: 'nyru', n: 'Nýru', h: 'Járnið út með þvagi', x: 'Lyfið með járninu fer auðveldlega út með þvagi.', b: 'GG 1876; RD 336', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'Járn losnar úr forðanum', an: { h: 'Járn safnast fyrir', x: 'Líkaminn getur ekki losað sig við járn. Fólk með þalassemíu fær oft blóð og safnar því járni. Það sest í lifur, bris og fleiri líffæri og skaðar þau.', b: 'RD 336' }, med: { h: 'Lyfið grípur járnið', x: 'Lyfið binst járni mjög fast en kalsíum varla. Það tekur járn úr ferritíni og hemósideríni, en ekki úr blóðrauða.', b: 'GG 1875' } },
    { id: 'eitrun', n: 'Járneitrun', p: [0.6, 1.1, 0.9], hl: 90, lif: [], m: 'Við bráða eitrun', an: { h: 'Of mikið járn í einu', x: 'Ef mikið af járntöflum er gleypt í einu verður alvarleg eitrun.', b: 'RD 337' }, med: { h: 'Bindur frítt járn', x: 'Lyfið bindur járnið svo það getur farið út með þvagi.', b: 'GG 1876; RD 337' } },
  ],
  auka: [
    { id: 'ofnaemi', n: 'Ofnæmi', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Kemur fyrir', h: 'Kláði og útbrot', x: 'Kláði, ofsakláði, útbrot og stöku sinnum bráðaofnæmi.', b: 'GG 1876' },
    { id: 'thryst', n: 'Lágur blóðþrýstingur', p: [0.25, 3.8, 0.6], alv: true, tala: 'Ef gefið hratt', h: 'Þrýstingur fellur', x: 'Ef lyfinu er sprautað hratt getur blóðþrýstingur fallið.', b: 'GG 1876' },
    { id: 'skyn', n: 'Sjón og heyrn', p: [0.33, 6.75, 0.65], alv: true, tala: 'Við langa meðferð', h: 'Taugaskaði', x: 'Við langa meðferð í stórum skömmtum getur sjón og heyrn skerst.', b: 'GG 1876' },
  ],
  spurn: [
    { q: 'Úr hverju tekur deferoxamín EKKI járn?', o: ['Blóðrauða', 'Ferritíni', 'Hemósideríni', 'Frítt járn í blóði'], x: 'Járn í blóðrauða og cýtókrómum er ekki snert.', b: 'GG 1875' },
  ],
}

import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { munnur, SMA } from '../gogn'

const LYF = '#c8e6a0'

export const diloxanid: Lyfjagogn = {
  id: 'diloxanid', n: 'Dílóxaníð', efni: 'Dílóxaníð', flokkur: 'syking', lina: 'Amöbur í þörmum', litur: LYF,
  ferd: [
    { ...munnur('Töflur', 'Oftast er gefin óleysanleg útgáfa af lyfinu.'), b: '462; RD 707' },
    { id: 'tharmar', n: 'Þarmar', h: 'Verkar í þörmunum', x: 'Lyfið verkar án þess að frásogast. Það drepur amöbur í þarmaholinu.', b: 'RD 707; GG 1424', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'thermar', n: 'Þarmar', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], m: 'Amöburnar deyja', an: { h: 'Amöbur í ristli', x: 'Entamoeba histolytica getur lifað í ristlinum án einkenna.', b: 'RD 706, 707' }, med: { h: 'Drepur amöbur áður en þær mynda hylki', x: 'Lyfið drepur amöburnar beint. Það er notað handa fólki án einkenna og á eftir metrónídazóli, sem drepur ekki hylkin.', b: 'RD 706, 707' } },
  ],
  auka: [
    { id: 'magi', n: 'Óþægindi í maga', p: KVID, tala: 'Stundum', h: 'Lyfið er mjög öruggt', x: 'Óþægindi í meltingarvegi geta komið, en lyfið þykir mjög öruggt.', b: 'RD 707' },
  ],
  spurn: [
    { q: 'Hvers vegna er dílóxaníð gefið á eftir metrónídazóli?', o: ['Metrónídazól drepur ekki hylkin í þörmunum', 'Til að verja lifrina', 'Til að lækka hitann', 'Metrónídazól frásogast ekki'], x: 'Dílóxaníð hreinsar þarmana.', b: 'RD 706, 707' },
  ],
}

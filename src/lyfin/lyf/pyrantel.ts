import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { munnur, SMA } from '../gogn'

const LYF = '#ffd27a'

export const pyrantel: Lyfjagogn = {
  id: 'pyrantel', n: 'Pýrantel', efni: 'Pýrantel', flokkur: 'syking', lina: 'Ormar í þörmum', litur: LYF,
  systur: [['Levamísól'], 'RD 655'],
  ferd: [
    { ...munnur('Tafla eða mixtúra', 'Lyfið var fyrst notað á dýr. Það reyndist áhrifaríkt og lítið eitrað og var þá prófað á fólki.'), b: '462; GG 1458' },
    { id: 'tharmar', n: 'Þarmar', h: 'Verður eftir í þörmunum', x: 'Lyfið frásogast illa. Þess vegna verkar það aðeins á orma inni í þörmunum. Mest af því fer út með hægðum, minna en 15 af hundraði með þvagi.', b: 'GG 1458', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'thermar', n: 'Þarmar', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], m: 'Ormarnir lamast og fara út', an: { h: 'Ormar í þörmum', x: 'Njálgur, spóluormar og krókormar lifa í þörmunum og halda sér þar föstum með vöðvum sínum.', b: 'GG 1446, 1458' }, med: { h: 'Vöðvar ormsins herpast', x: 'Lyfið kveikir á asetýlkólín-viðtökum á vöðvum ormsins og slekkur ekki á þeim. Vöðvarnir herpast og ormurinn lamast. Þá skolast hann út með hægðum.', b: 'GG 1458; RD 655' } },
    { id: 'njalgur', n: 'Njálgur', p: [-0.6, 0.4, 0.85], hl: -90, lif: ['ristill'], m: 'Endurtekið eftir tvær vikur', an: { h: 'Smitast auðveldlega', x: 'Njálgur berst auðveldlega á milli fólks sem býr saman.', b: 'GG 1446' }, med: { h: 'Ný egg geta klakist', x: 'Lyfið drepur fullorðna orma. Meðferðin er endurtekin eftir tvær vikur til að ná þeim sem klekjast síðar.', b: 'GG 1446, 1459' } },
  ],
  auka: [
    { id: 'magi', n: 'Óþægindi í maga', p: KVID, tala: 'Stundum, væg', h: 'Ganga fljótt yfir', x: 'Væg óþægindi í maga og þörmum koma stundum fram.', b: 'GG 1459' },
    { id: 'hofud', n: 'Höfuðverkur og svimi', p: HOFUD, tala: 'Stundum', h: 'Ganga yfir', x: 'Höfuðverkur, svimi, útbrot og hiti hafa sést.', b: 'GG 1459' },
  ],
  spurn: [
    { q: 'Hvernig verkar pýrantel á orma?', o: ['Kveikir á asetýlkólín-viðtökum svo vöðvar þeirra herpast', 'Brýtur niður örpíplur þeirra', 'Opnar klóríðgöng svo vöðvarnir slakna', 'Sveltir þá á sykri'], x: 'Ormurinn lamast og skolast út.', b: 'GG 1458; RD 655' },
    { q: 'Hvers vegna verkar pýrantel aðeins á orma í þörmum?', o: ['Það frásogast illa úr þörmunum', 'Lifrin eyðir því strax', 'Ormar annars staðar eru ónæmir', 'Það kemst ekki í blóðið vegna sýrunnar'], x: 'Mest af því fer út með hægðum.', b: 'GG 1458' },
  ],
}

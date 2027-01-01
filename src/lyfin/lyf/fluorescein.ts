import type { Lyfjagogn } from '../gerd'

export const fluorescein: Lyfjagogn = {
  id: 'fluorescein', n: 'Fluorescein', efni: 'Fluorescein (litarefni)', flokkur: 'hud', lina: 'Augnskoðun og myndir af augnbotni', litur: '#f0e020',
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Sprautað í æð', x: 'Fluorescein er litarefni. Því er sprautað í æð til að taka myndir af æðum augnbotnsins.', r: ['falions'], vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'hjarta', n: 'Hjartað', h: 'Dreifist um líkamann', x: 'Litarefnið berst með blóðinu um allan líkamann.', b: '367', vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
    { id: 'vefir', n: 'Augnbotninn', h: 'Æðarnar lýsa á mynd', x: 'Í æðum augnbotnsins sést litarefnið á myndum, og þá sést hvort æðarnar leka eða eru lokaðar.', r: ['falions'], vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'auga', n: 'Augað', p: [0.15, 7.05, 0.85], hl: 90, d: 9, m: 'Sár og æðar sjást', med: { h: 'Dropar og æð', x: 'Dropar með fluorescein sýna sár á hornhimnu og táru og leka eftir slys eða aðgerð. Í æð sýnir það æðar augnbotnsins.', b: 'GG 1793', r: ['falions'] }, lif: [] },
  ],
  auka: [
    { id: 'ogledi', n: 'Ógleði', p: [0.1, 3.5, 0.8], tala: '46 af 1000', h: 'Ógleði og uppköst', x: 'Í 9909 myndatökum fengu 4,6% ógleði og 1,3% uppköst. 48 fengu útbrot eða annað ofnæmi í húð.', r: ['fa1987'] },
    { id: 'ofn', n: 'Bráðaofnæmi', p: [0.25, 3.8, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Bráðaofnæmi', x: 'Stöku sinnum verður bráðaofnæmi, og dauðsföll hafa orðið. Í 11.898 myndatökum í Ástralíu urðu þó engin alvarleg viðbrögð.', r: ['faana', 'falions'] },
  ],
  spurn: [
    { q: 'Hvaða aukaverkun er algengust?', o: ['Ógleði', 'Hárlos', 'Hiti', 'Blæðing'], x: '4,6% fengu ógleði.', r: ['fa1987'] },
    { q: 'Hvað sýna dropar með fluorescein á auganu?', o: ['Sár á hornhimnu og táru', 'Sjónskerpu', 'Augnþrýsting', 'Lit augans'], x: 'Í æð sýnir það æðar augnbotnsins.', b: 'GG 1793' },
  ],
}

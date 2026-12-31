import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ffe080'

export const rasburikasi: Lyfjagogn = {
  id: 'rasburikasi', n: 'Rasbúríkasi', efni: 'Rasbúríkasi', flokkur: 'krabbi', lina: 'Hátt þvagsýrumagn við krabbameinsmeðferð', litur: LYF,
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Innrennsli', x: 'Lyfið er ensím sem gersveppur er látinn framleiða. Það er gefið í æð.', b: 'GG 998; RD 357', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það vinnur á þvagsýru í blóðinu sjálfu.'), b: '367; RD 358' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: [0.25, 3.8, 0.6], hl: -90, lif: ['hjarta'], m: 'Þvagsýra verður að allantóíni', an: { h: 'Krabbameinsfrumur springa', x: 'Þegar krabbameinsmeðferð drepur margar frumur í einu getur þvagsýra í blóðinu hækkað mikið.', b: 'GG 998; RD 357' }, med: { h: 'Ensímið brýtur hana niður', x: 'Lyfið er ensímið úrat-oxíðasi. Það breytir þvagsýru í allantóín, sem leysist vel upp og er óvirkt.', b: 'GG 998; RD 358' } },
    { id: 'nyru', n: 'Nýru', p: [0.55, 2.35, 0.1], hl: 90, lif: ['nyru'], m: 'Fer út með þvagi', an: { h: 'Kristallar í nýrum', x: 'Þvagsýra getur myndað kristalla sem valda bólgu.', b: 'RD 356' }, med: { h: 'Allantóín fer auðveldlega út', x: 'Allantóín skilst auðveldlega út með þvagi. Lyfið lækkar þvagsýru meira en allópúrínól.', b: 'GG 998; RD 358' } },
  ],
  auka: [
    { id: 'g6pd', n: 'Rauðkornarof', p: [0.15, 2.2, 0.5], alv: true, tala: 'Hjá fólki með G6PD-skort', h: 'Rauðu blóðkornin springa', x: 'Rauð blóðkorn fólks með G6PD-skort geta sprungið. Methemóglóbín getur líka myndast.', b: 'GG 161, 998' },
    { id: 'ofnaemi', n: 'Ofnæmi', p: [2.1, 0.2, 0.5], kort: 'hud', alv: true, tala: 'Kemur fyrir', h: 'Framandi prótín', x: 'Líkaminn getur myndað mótefni gegn ensíminu. Bráðaofnæmi getur komið fram.', b: 'GG 998' },
    { id: 'magi', n: 'Meltingarvegur', p: [0, 1, 0.9], tala: 'Algengt', h: 'Uppköst og hiti', x: 'Uppköst, ógleði, hiti, höfuðverkur og kviðverkir eru algeng.', b: 'GG 998' },
  ],
  spurn: [
    { q: 'Í hvað breytir rasbúríkasi þvagsýru?', o: ['Allantóín', 'Xanþín', 'Hýpóxanþín', 'Þvagefni'], x: 'Allantóín leysist vel upp.', b: 'GG 998' },
    { q: 'Hvaða hópi er rasbúríkasi hættulegur?', o: ['Fólki með G6PD-skort', 'Fólki með sykursýki', 'Börnum', 'Fólki með astma'], x: 'Rauðkornin springa.', b: 'GG 161, 998' },
  ],
}

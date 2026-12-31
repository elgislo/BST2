import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#c0e8a0'

export const akamprosat: Lyfjagogn = {
  id: 'akamprosat', n: 'Akamprósat', efni: 'Akamprósat', flokkur: 'heili', lina: 'Áfengisfíkn', litur: LYF,
  ferd: [
    { ...munnur('Töflur', 'Lyfið er tekið inn eftir að fólk er hætt að drekka.'), b: '462; RD 647' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast', x: 'Lyfið frásogast úr þörmunum.', b: 'GG 643', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Það helmingast á um 18 tímum.'), b: '367; GG 643' },
    { id: 'heili', n: 'Heili', h: 'Verkar í heilanum', x: 'Lyfið líkist GABA að byggingu og verkar á boðefnakerfi heilans.', b: 'GG 643', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Nýru', h: 'Óbreytt út', x: 'Lifrin breytir lyfinu lítið. Það fer mest út með þvagi.', b: 'GG 643', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heili', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Boðefnin í jafnvægi', an: { h: 'Heilinn lagar sig að áfengi', x: 'Við langvarandi drykkju breytast boðefnakerfi heilans, einkum glútamat og GABA. Þegar drykkju er hætt helst þetta ójafnvægi um tíma. Það ýtir undir að fólk byrji aftur.', b: 'GG 656' }, med: { h: 'NMDA-viðtakar', x: 'Lyfið hamlar NMDA-viðtökum fyrir glútamat og eflir GABA-A-viðtaka. Það virðist jafna ójafnvægið og draga úr þörf fyrir áfengi.', b: 'GG 643, 656; RD 645' } },
    { id: 'drykkja', n: 'Drykkja', p: [0.5, 2.6, 0.8], hl: 90, lif: ['magi'], m: 'Minni líkur á að byrja aftur', an: { h: 'Bakslag', x: 'Margir sem hætta að drekka byrja aftur.', b: 'GG 643' }, med: { h: 'Álíka og naltrexón', x: 'Í tvíblindum rannsóknum drukku þeir sjaldnar og byrjuðu síður aftur sem fengu lyfið. Það hefur ekki reynst ávanabindandi.', b: 'GG 643; RD 647' } },
  ],
  auka: [
    { id: 'nidurgangur', n: 'Niðurgangur', p: [0, 1, 0.9], tala: 'Helsta aukaverkunin', h: 'Þolist annars vel', x: 'Flestir þola lyfið vel. Niðurgangur er algengastur.', b: 'GG 643' },
  ],
  spurn: [
    { q: 'Á hvaða viðtaka verkar akamprósat einkum?', o: ['NMDA-viðtaka fyrir glútamat', 'Ópíóíðviðtaka', 'Dópamínviðtaka', 'Nikótínviðtaka'], x: 'Það hamlar NMDA-viðtökum veikt.', b: 'GG 643, 656' },
  ],
}

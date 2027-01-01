import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#c0f0a0'

export const aprepitant: Lyfjagogn = {
  id: 'aprepitant', n: 'Aprepitant', efni: 'Aprepitant', serheiti: ['Emend'], flokkur: 'melting', lina: 'Ógleði eftir krabbameinslyf', litur: LYF,
  systur: [['Fosaprepitant'], 'RD 403; GG 1344'],
  ferd: [
    { ...munnur('Hylki', 'Aprepitant er tekið inn. Fosaprepitant er forlyf sem er gefið í æð og verður að aprepitant.'), b: 'RD 403' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast', x: 'Um 60% af lyfinu komast í blóðið.', b: 'GG 1904', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Yfir 95% af lyfinu binst próteinum í blóðinu.'), b: '367; GG 1344' },
    { id: 'heili', n: 'Heilastofn', h: 'Uppsölustöðvarnar', x: 'Lyfið nær til stöðvanna í heilastofni sem stýra uppköstum.', b: 'RD 403', vegur: 'heili', merki: 'Heilastofn', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'CYP3A4 brýtur það niður', x: 'Lifrin brýtur lyfið niður og leifarnar fara út með hægðum. Magnið helmingast á 9 til 13 tímum.', b: 'GG 1344', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heilastofn', p: [0.05, 6.5, 0.2], hl: 80, lif: ['heili'], d: 8, m: 'Síðbúin uppköst minnka', an: { h: 'P-efni kveikir á uppköstum', x: 'Krabbameinslyf eins og cisplatín valda uppköstum fyrsta sólarhringinn og hjá sumum líka næstu daga. P-efni losnar úr taugum frá þörmunum og í uppsölustöðinni sjálfri.', b: 'RD 403; GG 1344' }, med: { h: 'NK1-viðtakinn lokast', x: 'Lyfið lokar NK1-viðtökunum sem P-efni sest á. Það gagnast einkum gegn síðbúnu uppköstunum, sem ondansetrón ræður illa við. Það er gefið með öðrum ógleðilyfjum.', b: 'RD 402, 403; GG 1344' } },
  ],
  auka: [
    { id: 'cyp', n: 'Önnur lyf', p: [-0.6, 2.7, 0.75], alv: true, tala: 'Skiptir máli', h: 'Hamlar CYP3A4', x: 'Lyfið hægir á niðurbroti annarra lyfja sem fara um sama ensím, til dæmis sumra stera og warfaríns.', b: 'GG 1344' },
    { id: 'faar', n: 'Fáar aukaverkanir', p: [0.6, 1.1, 0.9], tala: 'Almennt', h: 'Þolist vel', x: 'Lyfið hefur fáar alvarlegar aukaverkanir.', b: 'RD 403' },
  ],
  spurn: [
    { q: 'Á hvaða viðtaka verkar aprepitant?', o: ['NK1-viðtaka P-efnis', '5-HT3-viðtaka', 'D2-viðtaka', 'H1-viðtaka'], x: 'P-efni kveikir á uppköstum.', b: 'RD 403' },
    { q: 'Gegn hvaða uppköstum gagnast lyfið helst?', o: ['Síðbúnum uppköstum eftir krabbameinslyf', 'Bílveiki', 'Morgunógleði', 'Uppköstum af matareitrun'], x: 'Ondansetrón ræður illa við þau.', b: 'GG 1344' },
  ],
}

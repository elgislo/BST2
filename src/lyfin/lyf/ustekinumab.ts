import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ffa0b8'

export const ustekinumab: Lyfjagogn = {
  id: 'ustekinumab', n: 'Ústekínúmab', efni: 'Ústekínúmab', serheiti: ['Stelara'], flokkur: 'hud', lina: 'Sóri og Crohns-sjúkdómur', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húðina', x: 'Lyfið er mótefni úr mönnum, stórt prótein sem meltingin myndi brjóta niður. Því er það gefið með sprautu. Við Crohns-sjúkdómi er fyrsti skammturinn gefinn í æð.', r: ['ustphx', 'ustuni'], vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Mótefnið berst með blóðinu um líkamann og grípur boðefnin þar sem þau myndast.'),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Húð', p: [2.1, 0.2, 0.5], hl: -70, sv: 'blettur', d: 9, m: 'Skellurnar hverfa að mestu', an: { h: 'Boðefni halda bólgunni gangandi', x: 'Í sóra skipta húðfrumur sér of hratt og bólga er í húðinni. Boðefnin IL-12 og IL-23 eiga stóran þátt í því.', r: ['ustphx'] }, med: { h: '67 af 100 á móti 3 af 100', x: 'Lyfið grípur p40, prótein sem IL-12 og IL-23 eiga sameiginlegt. Þá komast þau ekki á viðtaka sína á ónæmisfrumum. Eftir 12 vikur höfðu 67 af 100 á lyfinu minnst 75% betri húð, en 3 af 100 á lyfleysu.', b: 'RD 355, 406', r: ['ustphx'] } },
    { id: 'tharmar', n: 'Þarmar', p: [0.6, 1.1, 0.9], hl: 90, lif: ['dausgorn', 'ristill'], m: 'Crohns-sjúkdómur róast', an: { h: 'Bólga í görninni', x: 'Crohns-sjúkdómur er sjálfsofnæmisbólga í meltingarveginum, oftast í neðsta hluta smáþarma.', b: 'RD 406' }, med: { h: 'Líka þegar önnur lyf brugðust', x: 'Lyfið er notað þegar önnur lyf duga ekki. Eftir eitt ár voru um 50 af 100 á lyfinu án einkenna, en 36 af 100 á lyfleysu.', b: 'RD 406', r: ['ustuni'] } },
  ],
  auka: [
    { id: 'syk', n: 'Sýkingar', p: [0.05, 6, 0.75], tala: 'Svipað og lyfleysa', h: 'Ónæmiskerfið er dempað', x: 'Aukaverkanir voru álíka algengar og á lyfleysu. Alvarlegar aukaverkanir fengu um 1 af 100 á lyfinu fyrstu 12 vikurnar.', r: ['ustphx', 'ustuni'] },
  ],
  spurn: [
    { q: 'Hvað grípur ústekínúmab?', o: ['p40, sameiginlegan hluta IL-12 og IL-23', 'TNF-alfa', 'IL-17A', 'CD20'], x: 'Bæði boðefnin hætta að virka.', b: 'RD 406' },
    { q: 'Hvers vegna er lyfið gefið með sprautu?', o: ['Það er prótein sem meltingin brýtur niður', 'Það er of beiskt', 'Það fer ekki í blóðið', 'Það skemmir magann'], x: 'Mótefni eru stór prótein.', r: ['ustphx'] },
  ],
}

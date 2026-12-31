import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#a0d0ff'

export const etosuximid: Lyfjagogn = {
  id: 'etosuximid', n: 'Etósúxímíð', efni: 'Etósúxímíð', flokkur: 'heili', lina: 'Störuflog', litur: LYF,
  ferd: [
    { ...munnur('Hylki eða mixtúra', 'Lyfið er tekið inn.'), b: '462; GG 596' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast allt', x: 'Allt lyfið frásogast og mest er í blóði eftir um 3 tíma.', b: 'GG 596', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { id: 'heili', n: 'Heili', h: 'Jafnmikið og í blóði', x: 'Lyfið binst ekki prótínum. Í mænuvökva verður styrkurinn svipaður og í blóði.', b: 'GG 596', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { ...hjarta(' Það helmingast á 40 til 50 tímum hjá fullorðnum.'), b: '367; GG 596' },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: 'Fjórðungur fer óbreyttur út með þvagi. Lifrin breytir mestu af hinu í óvirkt efni.', b: 'GG 596', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'stuka', n: 'Stúka', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Taktur stúkunnar rofnar', an: { h: 'Störuflog', x: 'Í störuflogi senda taugafrumur í stúkunni boð í takti, þrisvar á sekúndu. Þær nota til þess kalsíumgöng af T-gerð.', b: 'GG 596' }, med: { h: 'T-gerð kalsíumganga', x: 'Lyfið dregur úr straumi um T-göngin. Takturinn sem veldur flogunum rofnar.', b: 'GG 596; RD 584' } },
  ],
  auka: [
    { id: 'magi', n: 'Ógleði', p: [0, 1, 0.9], tala: 'Algengast', h: 'Ógleði og lystarleysi', x: 'Ógleði, uppköst og lystarleysi. Líkaminn venst þeim að hluta.', b: 'GG 596' },
    { id: 'syfja', n: 'Syfja', p: HOFUD, tala: 'Algengt', h: 'Syfja og svimi', x: 'Syfja, slen, svimi, höfuðverkur og hiksti.', b: 'GG 596' },
    { id: 'blod', n: 'Blóð', p: [0.15, 2.2, 0.5], alv: true, tala: 'Mjög sjaldgæft', h: 'Mergbæling', x: 'Mjög sjaldan bælist beinmergurinn og fáein dauðsföll hafa orðið.', b: 'GG 596' },
  ],
  spurn: [
    { q: 'Hvaða göng lokar etósúxímíð?', o: ['Kalsíumgöng af T-gerð í stúkunni', 'Natríumgöng', 'GABA-A-göng', 'Kalíumgöng'], x: 'Takturinn í stúkunni rofnar.', b: 'GG 596' },
    { q: 'Á hvaða flog verkar etósúxímíð?', o: ['Störuflog', 'Krampaflog', 'Staðflog', 'Öll flog'], x: 'Það dugar ekki á krampaflog.', b: 'GG 596' },
  ],
}

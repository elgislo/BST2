import { HOFUD, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA } from '../gogn'

const LYF = '#ffc08a'

export const takrolimus: Lyfjagogn = {
  id: 'takrolimus', n: 'Takrólímus', efni: 'Takrólímus', serheiti: ['Prograf', 'Advagraf', 'Envarsus', 'Protopic'], flokkur: 'gigt', lina: 'Líffæraígræðsla', litur: LYF,
  ferd: [
    { ...munnur('Hylki, sprauta eða smyrsl', 'Takrólímus er stór hringlaga sameind sem baktería í jarðvegi framleiðir. Það er gefið sem hylki eða í æð, og sem smyrsl á húð við exemi.'), b: 'GG 1008; RD 354' },
    { id: 'tharmar', n: 'Þarmar', h: 'Misjafnt hve mikið kemst inn', x: 'Þarmarnir taka lyfið ófullkomið og misjafnlega upp, og minna ef það er tekið með mat. P-glýkóprótein í þarmaveggnum dælir hluta þess aftur út. Því þarf að mæla magnið í blóðinu.', b: 'GG 107, 1008', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    hjarta(' Lyfið berst að T-frumum um allan líkamann.'),
    { id: 'lifur', n: 'Lifur', h: 'CYP3A brýtur það niður', x: 'Lifrin brýtur nær allt lyfið niður með CYP3A og það fer að mestu út með hægðum. Lyf sem hamla eða örva CYP3A breyta því magninu í blóðinu, eins og hjá cíklósporíni. Mest af lyfinu í blóðinu situr í rauðum blóðkornum, svo magnið er mælt í heilblóði.', b: 'GG 29, 1008, 1009; RD 354', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Sama lokun, annað hjálparprótein', x: 'Í T-frumunni sest takrólímus á prótein sem heitir FKBP12. Saman setjast þau á kalsíneurín og loka því. Kalsíneurín getur þá ekki tekið fosfat af NFAT, svo NFAT kemst ekki inn í kjarnann. Fruman býr ekki til IL-2 og T-frumurnar fjölga sér ekki.', b: 'GG 1008; RD 354', r: ['takbygg'], an: ['T-fruman kveikir á sér', 'Þegar T-fruma þekkir framandi vef hækkar kalsíum í henni. Kalsíneurín tekur þá fosfat af NFAT, sem fer inn í kjarnann og kveikir á genum fyrir IL-2 og önnur boðefni.', 'GG 1008, 1010'], smatt: [['Raunveruleg bygging kalsíneuríns úr nautgripum með FKBP12 og takrólímusi, skorin í tvennt. FKBP12 er sýnt sem hluti próteinsins. Cíklósporín lokar sama ensími en notar annað hjálparprótein, cýklófílín.', ['takbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'takrolimus', teg: 'ensim', skali: 0.9, y: 0, litir: ['#c0a0d8', '#4a2e66', '#e8dcf4'], n: ['Kalsíneurín', [-1.3, 1.6, 0.4], -60], inn: ['#ffd24a', 'NFAT með fosfati'], ut: ['#7fe3c0', 'NFAT án fosfats'], lyf: ['Takrólímus', 40], fra: [-3, -1.3, 1.4], til: [3, -1.2, 1.4] },
  ahrif: [
    { id: 'nyru', n: 'Ígrætt líffæri', p: [0.55, 2.35, 0.1], hl: 70, lif: ['nyru'], d: 8, m: 'Minni höfnun', an: { h: 'Höfnun', x: 'T-frumur þekkja ígrætt líffæri sem framandi og ráðast á það.', b: 'GG 1006' }, med: { h: '12 færri höfnunarköst af hverjum 100', x: 'Í 30 rannsóknum á fólki með ígrætt nýra var takrólímus borið saman við cíklósporín. Fyrir hverja 100 sem fengu takrólímus urðu 12 færri höfnunarköst og 2 færri nýru töpuðust.', r: ['takcoch'] } },
    { id: 'hud', n: 'Húð', p: [0.5, 4.2, 0.6], hl: -80, lif: [], m: 'Minni bólga í exemi', med: { h: 'Smyrsl á exem', x: 'Takrólímus er líka borið á húð við slæmu exemi, þegar sterakrem duga ekki.', b: 'RD 354, 367' } },
  ],
  auka: [
    { id: 'nyru', n: 'Nýrun', p: [0.55, 2.35, 0.1], tala: 'Algengt', h: 'Nýrnaskemmd', x: 'Eins og hjá cíklósporíni er skemmd á nýrum það sem helst takmarkar notkunina.', b: 'GG 1008; RD 354' },
    { id: 'sykur', n: 'Sykursýki', p: MAGI, tala: '5 fleiri af 100', hopur: 'Fólk með ígrætt nýra, borið saman við cíklósporín. Sykursýki sem þurfti insúlín.', rh: ['takcoch'], h: 'Betafrumur í brisi skemmast', x: 'Lyfið skaðar frumurnar í brisi sem búa til insúlín. Þá getur blóðsykur hækkað og sykursýki komið fram.', b: 'GG 1008' },
    { id: 'taugar', n: 'Taugar', p: HOFUD, tala: 'Algengara en með cíklósporíni', h: 'Skjálfti og höfuðverkur', x: 'Lyfið getur valdið skjálfta, höfuðverk og í verstu tilvikum krömpum. Aukinn hárvöxtur er hins vegar sjaldgæfari en með cíklósporíni.', b: 'GG 1008; RD 354', r: ['takcoch'] },
    { id: 'thrystingur', n: 'Blóðþrýstingur', p: HJ, tala: 'Algengt', h: 'Hár blóðþrýstingur og kalíum', x: 'Blóðþrýstingur og kalíum í blóði geta hækkað.', b: 'GG 1008' },
    { id: 'syking', n: 'Sýkingar', p: [0.1, 3.4, 0.6], alv: true, tala: 'Aukin hætta', h: 'Ónæmiskerfið er bælt', x: 'Þegar T-frumur eru bældar verða sýkingar og sum krabbamein algengari.', b: 'GG 1009' },
  ],
  spurn: [
    { q: 'Á hvaða prótein sest takrólímus fyrst í T-frumunni?', o: ['FKBP12', 'Cýklófílín', 'NFAT', 'IL-2'], x: 'Saman setjast þau svo á kalsíneurín.', b: 'GG 1008' },
    { q: 'Hvað eiga takrólímus og cíklósporín sameiginlegt?', o: ['Bæði loka kalsíneuríni', 'Bæði eru peptíð', 'Bæði setjast á cýklófílín', 'Bæði skiljast út um nýru'], x: 'Hjálparpróteinin eru ólík en markið það sama.', b: 'GG 1008' },
    { q: 'Hvaða aukaverkun er algengari með takrólímusi en cíklósporíni?', o: ['Sykursýki', 'Aukinn hárvöxtur', 'Ofvöxtur í tannholdi', 'Hærra LDL-kólesteról'], x: 'Lyfið skaðar insúlínfrumur í brisi.', b: 'GG 1008, 1012' },
  ],
}

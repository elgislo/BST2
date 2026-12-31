import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA } from '../gogn'

const LYF = '#ffb0d0'

export const ciklosporin: Lyfjagogn = {
  id: 'ciklosporin', n: 'Cíklósporín', efni: 'Cíklósporín', serheiti: ['Sandimmun Neoral'], flokkur: 'gigt', lina: 'Líffæraígræðsla', litur: LYF,
  ferd: [
    { ...munnur('Hylki eða mixtúra', 'Cíklósporín er hringlaga peptíð úr sveppi. Það leysist illa í vatni, svo nýrri gerð lyfsins er blönduð í örfleyti sem frásogast jafnar.'), b: '462; GG 1009, 1010' },
    { id: 'tharmar', n: 'Þarmar', h: 'Dælan í þarmaveggnum ræður miklu', x: 'P-glýkóprótein í þarmaveggnum dælir hluta lyfsins aftur út. Lyf sem hamla dælunni breyta því hve mikið kemst inn í blóðið.', b: 'GG 107', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'CYP3A brýtur það niður', x: 'Lifrin brýtur lyfið niður með CYP3A og það fer út með gallinu. Lyf sem hamla CYP3A hækka magnið í blóðinu og lyf sem örva það lækka magnið. Því hefur cíklósporín margar milliverkanir.', b: 'GG 1011, 1012', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Lyfið berst að T-frumum um allan líkamann.'),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Boðin ná ekki inn í kjarnann', x: 'Í T-frumunni sest cíklósporín fyrst á prótein sem heitir cýklófílín. Saman setjast þau á kalsíneurín og loka því. Kalsíneurín getur þá ekki tekið fosfat af NFAT, svo NFAT kemst ekki inn í kjarnann. Fruman býr ekki til IL-2 og T-frumurnar fjölga sér ekki.', b: 'GG 1010', r: ['cikbygg'], an: ['T-fruman kveikir á sér', 'Þegar T-fruma þekkir framandi vef hækkar kalsíum í henni. Kalsíneurín tekur þá fosfat af NFAT, sem fer inn í kjarnann og kveikir á genum fyrir IL-2 og önnur boðefni.', 'GG 1010'], smatt: [['Raunveruleg bygging kalsíneuríns úr mönnum með cýklófílíni og cíklósporíni, skorin í tvennt. Cýklófílínið er sýnt sem hluti próteinsins.', ['cikbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'ciklosporin', teg: 'ensim', skali: 0.9, y: 0, litir: ['#c0a0d8', '#4a2e66', '#e8dcf4'], n: ['Kalsíneurín', [-1.3, 1.6, 0.4], -60], inn: ['#ffd24a', 'NFAT með fosfati'], ut: ['#7fe3c0', 'NFAT án fosfats'], lyf: ['Cíklósporín', 40], fra: [-3, -1.3, 1.4], til: [3, -1.2, 1.4] },
  ahrif: [
    { id: 'nyru', n: 'Ígrætt líffæri', p: [0.55, 2.35, 0.1], hl: 70, lif: ['nyru'], d: 8, m: 'Minni höfnun', an: { h: 'Höfnun', x: 'T-frumur þekkja ígrætt líffæri sem framandi og ráðast á það.', b: 'GG 1006' }, med: { h: 'Opnaði leiðina fyrir ígræðslur', x: 'Með cíklósporíni lifðu fleiri ígrædd nýru lengur, og ígræðsla hjarta og lifrar varð möguleg. Það er oftast gefið með öðrum lyfjum, til dæmis sterum og mýkófenólati.', b: 'GG 1011' } },
    { id: 'hud', n: 'Húð og liðir', p: [0.5, 4.2, 0.6], hl: -80, lif: [], m: 'Minni bólga', med: { h: 'Psoriasis og liðagigt', x: 'Lyfið er líka notað við psoriasis og iktsýki, þar sem T-frumur kynda undir bólgunni.', b: 'GG 1011' } },
  ],
  auka: [
    { id: 'nyru', n: 'Nýrun', p: [0.55, 2.35, 0.1], tala: 'Flestir', h: 'Nýrnaskemmd', x: 'Flestir fá einhver áhrif á nýrun. Það er helsta ástæða þess að meðferð er breytt eða hætt.', b: 'GG 1011, 1012' },
    { id: 'thrystingur', n: 'Blóðþrýstingur', p: HJ, tala: 'Um helmingur', h: 'Hár blóðþrýstingur', x: 'Hann kemur hjá um helmingi þeirra sem fá ígrætt nýra og nær öllum sem fá ígrætt hjarta.', b: 'GG 1011' },
    { id: 'annad', n: 'Höfuð', p: HOFUD, tala: 'Algengt', h: 'Skjálfti, hárvöxtur og tannhold', x: 'Algengt er líka að fá skjálfta, aukinn hárvöxt, ofvöxt í tannholdi og of mikla blóðfitu. Sýkingar og krabbamein verða algengari, því ónæmiskerfið er bælt.', b: 'GG 1006, 1011' },
  ],
  spurn: [
    { q: 'Á hvaða prótein sest cíklósporín fyrst í T-frumunni?', o: ['Cýklófílín', 'Kalsíneurín', 'NFAT', 'IL-2'], x: 'Saman setjast þau svo á kalsíneurín.', b: 'GG 1010' },
    { q: 'Hvað gerist þegar kalsíneurín er lokað?', o: ['NFAT kemst ekki inn í kjarnann', 'T-fruman deyr strax', 'Kalsíum lækkar', 'Fruman býr til meira IL-2'], x: 'Genin fyrir IL-2 kveikja ekki á sér.', b: 'GG 1010' },
    { q: 'Hvers vegna hefur cíklósporín margar milliverkanir?', o: ['CYP3A brýtur það niður', 'Nýrun skila því', 'Það binst albúmíni', 'Það fer ekki í blóðið'], x: 'Lyf sem hafa áhrif á CYP3A breyta magninu.', b: 'GG 1012' },
  ],
}

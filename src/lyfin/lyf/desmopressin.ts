import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA, THVAG } from '../gogn'

const LYF = '#8fd4ff'

export const desmopressin: Lyfjagogn = {
  id: 'desmopressin', n: 'Desmópressín', efni: 'Desmópressín', serheiti: ['Minirin'], flokkur: 'hormon', lina: 'Flóðmiga og blæðingar', litur: LYF,
  ferd: [
    { ...munnur('Tafla, nefúði eða sprauta', 'Desmópressín er breytt vasópressín, hormónið sem heldur vatni í líkamanum. Tvær breytingar láta það endast lengur og verka nær eingöngu á nýrun.'), b: '462; GG 710; RD 438' },
    { id: 'tharmar', n: 'Þarmar', h: 'Nær allt meltist', x: 'Ensím í þörmunum kljúfa peptíð. Aðeins um 0,15% af töflunni komast inn í blóðið, en úr nefúða um 3%.', b: 'GG 713, 714', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    hjarta(),
    { id: 'nyru', n: 'Nýru', h: 'Sest á V2-viðtaka', x: 'Viðtakarnir sitja á frumum safnrásanna í nýrunum. Þar á lyfið að verka.', b: 'RD 438', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: ['nyru'] },
    { id: 'ut', n: 'Út aftur', h: 'Endist lengur en vasópressín', x: 'Desmópressín endist lengur í blóðinu en vasópressín. Magnið helmingast á um 75 mínútum.', b: 'RD 438', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Hormónið kveikir á V2', x: 'Desmópressín sest í vasa V2-viðtakans eins og vasópressín. Viðtakinn virkjar Gs-prótein og cAMP hækkar í frumunni. Þá setur fruman vatnsgöng í himnuna sem snýr inn í safnrásina og vatn fer aftur út í blóðið.', b: 'RD 437, 438', r: ['desbygg'], an: ['Vasópressín heldur í vatn', 'Heiladingullinn losar vasópressín þegar blóðið verður of þykkt eða blóðmagnið minnkar. Ef það vantar kemur mikið af þunnu þvagi.', 'RD 437'], smatt: [['Myndin sýnir vasópressín, ekki desmópressín. Engin bygging er til með desmópressíni, svo hér er raunveruleg bygging V2-viðtaka úr mönnum með vasópressíni, efninu sem lyfið líkir eftir, og G-próteini, skorin í tvennt.', ['desbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'desmopressin', teg: 'orvi', skali: 0.72, x: 0.3, y: 0.8, himna: 1.5, litir: ['#8fb8e8', '#2f4a7a', '#d0e0f8'], n: ['V2-viðtaki', [1.3, -0.2, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Vasópressín, ekki desmópressín', 130], uti: 'Utan frumu', inni: 'Inni í frumu í nýra' },
  ahrif: [
    { id: 'thvag', n: 'Nýrun', p: [0.5, 1.6, -0.2], hl: 90, lif: ['nyru'], d: 8, m: 'Minna og þéttara þvag', an: { h: 'Of mikið þvag', x: 'Ef vasópressín vantar kemur mikið af þunnu þvagi. Þetta kallast flóðmiga, diabetes insipidus.', b: 'RD 437' }, med: { h: 'Nýrun halda í vatn', x: 'Lyfið er notað við flóðmigu og við næturvætu hjá börnum sem eru orðin nógu gömul.', b: 'RD 393, 438' } },
    { id: 'blod', n: 'Blóðstorka', p: HJ, hl: -90, lif: ['hjarta'], m: 'Fleiri storkuþættir', med: { h: 'Von Willebrand og storkuþáttur VIII', x: 'Þegar V2-viðtakar virkjast hækkar magn von Willebrand-þáttar og storkuþáttar VIII í blóðinu. Lyfið er notað við vægri dreyrasýki A og algengustu gerð von Willebrand-sjúkdóms.', b: 'GG 708, 714' } },
  ],
  auka: [
    { id: 'natrium', n: 'Natríum', p: HOFUD, tala: 'Hættulegast', h: 'Of lítið natríum í blóði', x: 'Ef fólk drekkur mikið á lyfinu heldur líkaminn í vatnið og blóðið þynnist.', b: 'GG 713' },
    { id: 'roi', n: 'Andlit', p: [0.1, 7.1, 0.75], tala: 'Algengast', h: 'Roði og höfuðverkur', x: 'Vægur roði í andliti og höfuðverkur eru algengustu aukaverkanirnar.', b: 'GG 714' },
    { id: 'nef', n: 'Nefið', p: [0, 7.05, 0.85], tala: 'Með nefúða', h: 'Erting í nefi', x: 'Nefúðinn getur valdið bólgu, nefrennsli og stíflu.', b: 'GG 714' },
  ],
  spurn: [
    { q: 'Hvers vegna veldur desmópressín minni blóðþrýstingshækkun en vasópressín?', o: ['Það verkar nær eingöngu á V2-viðtaka', 'Það fer ekki í blóðið', 'Það brotnar strax niður', 'Það lækkar púlsinn'], x: 'V1-viðtakar herpa æðar. Desmópressín snertir þá varla.', b: 'GG 710; RD 438' },
    { q: 'Hvað gerist í nýrunum þegar V2-viðtakinn virkjast?', o: ['Vatnsgöng fara í himnuna og vatn fer aftur í blóðið', 'Natríum fer út með þvagi', 'Nýrun hætta að sía', 'Meira þvag myndast'], x: 'Þvagið verður minna og þéttara.', b: 'RD 438' },
    { q: 'Hvers vegna er mikil drykkja hættuleg á lyfinu?', o: ['Blóðið þynnist og natríum lækkar', 'Lyfið skolast út', 'Nýrun bila', 'Blóðsykur fellur'], x: 'Líkaminn heldur í vatnið.', b: 'GG 713' },
  ],
}

import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA } from '../gogn'

const LYF = '#f4e3a1'

export const kinin: Lyfjagogn = {
  id: 'kinin', n: 'Kínín', efni: 'Kínín', flokkur: 'syking', lina: 'Malaría', litur: LYF,
  systur: [['Meflókín'], 'RD 700, 705; GG 1408'],
  ferd: [
    { ...munnur('Töflur eða í æð', 'Kínín kemur úr kínaberki. Við alvarlega malaríu er það gefið í æð.'), b: '462; GG 1405, 1406' },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer vel inn', x: 'Yfir 80 af hundraði frásogast úr efri hluta smáþarma, líka þótt fólk hafi niðurgang.', b: 'GG 1406', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Mest er af lyfinu í blóði þremur til átta tímum eftir töflu.'), b: '367; GG 1406' },
    { id: 'lifur', n: 'Lifur', h: 'Ensím brjóta það niður', x: 'Ensímið CYP3A4 brýtur mest af lyfinu niður. Um fimmtungur fer óbreyttur út með þvagi.', b: 'GG 1406', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: HJ, hl: 90, lif: ['hjarta'], m: 'Sníkjudýrin í blóðinu drepast', an: { h: 'Sníkjudýrið étur blóðrauðann', x: 'Í rauðu blóðkornunum losnar hem, sem er eitrað sníkjudýrinu. Það gerir hemið óskaðlegt með því að stafla því í kristalla.', b: 'RD 698' }, med: { h: 'Hemið verður eitrað', x: 'Talið er að lyfið bindist hemi og hindri að sníkjudýrið geri það óskaðlegt, eins og klórókín. Kínín verkar þó verr en klórókín á sníkjudýr sem eru næm fyrir báðum.', b: 'GG 1406' } },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'Engin áhrif í lifrinni', an: { h: 'Sníkjudýr í lifrinni', x: 'Fyrst fjölgar sníkjudýrið sér í lifrarfrumum áður en það fer í blóðið.', b: 'RD 698' }, med: { h: 'Verkar ekki þar', x: 'Lyfið hefur engin teljandi áhrif á lifrarstigin. Það endist líka stutt, svo það er ekki notað til að fyrirbyggja malaríu.', b: 'GG 1406' } },
    { id: 'born', n: 'Alvarleg malaría', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Artesúnat bjargar fleirum', an: { h: 'Lengi aðallyfið', x: 'Kínín var lengi aðallyfið við alvarlegri malaríu af völdum P. falciparum.', b: 'GG 1406' }, med: { h: '109 af 1000 börnum dóu, ekki 85', x: 'Mjög veik börn í Afríku fengu kínín eða artesúnat. Fleiri dóu á kíníni. Því hafa lyf af ætt artemisíníns tekið við.', b: 'GG 1406', r: ['artaqua'] } },
  ],
  auka: [
    { id: 'eyru', n: 'Eyrnasuð og sjóntruflanir', p: [0.33, 6.75, 0.65], tala: 'Algengt', h: 'Heyrn og sjón breytast', x: 'Eyrnasuð, minni heyrn á háum tónum, höfuðverkur, ógleði og þokusjón eru algeng. Þau hverfa fljótt þegar lyfinu er hætt.', b: 'GG 1407' },
    { id: 'sykur', n: 'Of lágur blóðsykur', p: [0.2, 2.2, 0.8], alv: true, tala: 'Algengt við alvarlega malaríu', h: 'Brisið losar of mikið insúlín', x: 'Lyfið örvar beta-frumur í brisinu. Þá fellur blóðsykurinn, og það getur verið lífshættulegt. Hættan er mest á meðgöngu.', b: 'GG 1407' },
    { id: 'thrystingur', n: 'Blóðþrýstingur fellur', p: HJ, alv: true, tala: 'Sjaldgæfara', h: 'Ef gefið of hratt í æð', x: 'Of hröð gjöf í æð getur fellt blóðþrýstinginn. Of mikið af lyfinu getur líka truflað hjartsláttinn.', b: 'GG 1407' },
    { id: 'magi', n: 'Ógleði og magaverkir', p: KVID, tala: 'Algengt', h: 'Lyfið ertir', x: 'Lyfið ertir maga og þarma. Ógleðin kemur líka frá heilanum.', b: 'GG 1407' },
    { id: 'blodflogur', n: 'Blóðkorn og blóðflögur', p: [2.1, 0.2, 0.5], alv: true, tala: 'Sjaldgæft', h: 'Ofnæmisviðbrögð', x: 'Sjaldan veldur ofnæmi því að rauð blóðkorn springa eða blóðflögum fækkar. Þá er lyfinu hætt strax.', b: 'GG 1407' },
  ],
  spurn: [
    { q: 'Hvaðan kemur kínín upphaflega?', o: ['Úr kínaberki', 'Úr myglusvepp', 'Úr malurt', 'Úr lifur hákarls'], x: 'Börkurinn var notaður við hita öldum saman.', b: 'GG 1405' },
    { q: 'Hvers vegna þarf að fylgjast með blóðsykri á kíníni?', o: ['Lyfið örvar brisið til að losa insúlín', 'Lyfið eyðir sykri í lifrinni', 'Sníkjudýrið étur sykurinn', 'Nýrun skila sykri'], x: 'Beta-frumur losa of mikið insúlín.', b: 'GG 1407' },
    { q: 'Hvers vegna er kínín ekki notað til að fyrirbyggja malaríu?', o: ['Það endist stutt og er eitraðra', 'Það frásogast ekki', 'Það verkar aðeins í lifrinni', 'Það er bannað'], x: 'Það endist stutt og hefur margar aukaverkanir.', b: 'GG 1406' },
  ],
}

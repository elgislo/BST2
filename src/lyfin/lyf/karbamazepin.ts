import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ffb38f'

export const karbamazepin: Lyfjagogn = {
  id: 'karbamazepin', n: 'Karbamazepín', efni: 'Karbamazepín', serheiti: ['Tegretol'], flokkur: 'heili', lina: 'Flogaveiki og þrenndartaugarverkur', litur: LYF,
  systur: [['Oxkarbazepín', 'Fenýtóín'], 'RD 560, 583'],
  ferd: [
    { ...munnur('Tafla', 'Karbamazepín er skylt þríhringlaga þunglyndislyfjum að byggingu. Það leysist illa í vatni.'), b: '462; GG 594, 595' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast hægt og ójafnt', x: 'Mest er af lyfinu í blóðinu 4 til 8 tímum eftir töfluna, stundum ekki fyrr en eftir sólarhring.', b: 'GG 595', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lyfið hraðar eigin niðurbroti', x: 'CYP3A4 breytir lyfinu í epoxíð sem virkar líka. Karbamazepín örvar CYP3A og fleiri ensím, svo það brýtur bæði sjálft sig og önnur lyf hraðar niður, til dæmis getnaðarvarnapilluna og lamótrigín.', b: 'GG 595, 596', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { ...hjarta(' Um 75% eru bundin próteinum í blóðinu.'), b: '367; GG 595' },
    { id: 'heili', n: 'Heili', h: 'Kemst inn í heilann', x: 'Í mænuvökvanum verður styrkurinn álíka og frjálsa lyfsins í blóðinu.', b: 'GG 595', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Fer út með þvagi', x: 'Óvirku niðurbrotsefnin fara að mestu í þvagið með sykursýru á sér.', b: 'GG 595', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Natríumgöngin', g: 'mark', h: 'Göngin eru lengur að jafna sig', x: 'Karbamazepín sest rétt undir innra hliði natríumganganna, á sama stað og önnur sameind lamótrigíns. Eftir hvert boð eru göngin lengur að verða tilbúin aftur. Stök boð komast í gegn, en löng hrina af boðum stöðvast.', b: 'GG 594, 595', r: ['karbygg'], an: ['Natríum kveikir taugaboðið', 'Þegar göngin opnast streymir natríum inn og boðið fer af stað. Í flogi skjóta taugafrumur aftur og aftur.', 'GG 594'], smatt: [['Raunveruleg bygging natríumganga (NaV1.7) úr mönnum með karbamazepíni undir innra hliðinu. Aðeins alfa-einingin, skorin í tvennt.', ['karbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'karbamazepin', teg: 'gong', skali: 0.92, himna: 3.1, litir: ['#7f86d0', '#363c86', '#ccd0f4'], n: ['Natríumgöng', [2.4, 0.9, 0.3], 60], inn: ['#6fb7ff', 'Natríum'], lyf: ['Karbamazepín', 130], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'flog', n: 'Flog', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Færri flog', an: { h: 'Hlutaflog og alflog', x: 'Taugafrumur á einum stað eða um allan heila fara að skjóta í takt.', b: 'GG 594' }, med: { h: 'Eitt helsta flogalyfið', x: 'Það er notað við hlutaflogum og alflogum með krampa.', b: 'GG 594' } },
    { id: 'andlit', n: 'Andlit', p: [0.3, 6.5, 0.8], hl: 90, lif: [], m: 'Minni verkir', med: { h: 'Þrenndartaugarverkur', x: 'Lyfið hefur verið notað síðan á sjöunda áratugnum við snörpum verkjaköstum frá þrenndartauginni.', b: 'GG 594' } },
    { id: 'skap', n: 'Geðhvörf', p: HOFUD, hl: -90, lif: ['heili'], m: 'Jafnara geð', med: { h: 'Stundum þegar litíum dugar ekki', x: 'Hvernig það virkar á geðhvörf er ekki vitað.', b: 'GG 594' } },
  ],
  auka: [
    { id: 'svimi', n: 'Heili', p: HOFUD, tala: 'Algengt', h: 'Syfja, svimi og tvísýni', x: 'Sömu natríumgöng eru í heilbrigðum taugum. Óstöðugar hreyfingar og þokusýn eru líka algeng.', b: 'GG 595' },
    { id: 'blod', n: 'Beinmergur', p: [0, 3.4, 0.8], tala: '10 af 100', h: 'Færri hvít blóðkorn í byrjun', x: 'Þetta gengur oftast yfir á fyrstu fjórum mánuðunum. Hjá um 2 af 100 heldur það áfram. Mergbilun er mjög sjaldgæf, um 1 af 200.000.', b: 'GG 595' },
    { id: 'natrium', n: 'Blóð', p: [0.25, 3.8, 0.6], tala: 'Seint', h: 'Of lítið natríum', x: 'Líkaminn heldur í vatn og natríum í blóðinu þynnist, helst hjá eldra fólki með hjartasjúkdóm.', b: 'GG 594, 595' },
  ],
  spurn: [
    { q: 'Hvaða göngum lokar karbamazepín?', o: ['Natríumgöngum', 'Kalsíumgöngum', 'Klóríðgöngum', 'Kalíumgöngum'], x: 'Göngin eru lengur að jafna sig eftir hvert boð.', b: 'GG 594' },
    { q: 'Hvers vegna lækkar magn annarra lyfja?', o: ['Það örvar CYP3A í lifrinni', 'Það hindrar frásog þeirra', 'Það eykur útskilnað um nýru', 'Það bindst þeim í blóði'], x: 'Lifrin brýtur þau hraðar niður.', b: 'GG 595' },
    { q: 'Hvað gerist við stök taugaboð?', o: ['Þau komast í gegn', 'Þau stöðvast öll', 'Þau verða sterkari', 'Þau snúast við'], x: 'Það eru langar hrinur sem stöðvast.', b: 'GG 594' },
  ],
}

import { hjarta, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#ffe15a'

export const vankomycin: Lyfjagogn = {
  id: 'vankomycin', n: 'Vankómýcín', efni: 'Vankómýcín', serheiti: ['Vancocin'], flokkur: 'syking', lina: 'Ónæmir klasakokkar (MÓSA) og C. difficile', litur: LYF,
  systur: [['Teikóplanín'], 'RD 665'],
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Gefið hægt í æð', x: 'Lyfið frásogast varla úr þörmunum. Við sýkingu í blóði eða vefjum er það því gefið í æð. Sé það gleypt verður það eftir í þörmunum, og þannig er það notað gegn C. difficile.', b: 'GG 1541; RD 126, 666', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Það berst í flesta líkamsvökva, en lítið í lungun.'),
    { id: 'heili', n: 'Heili', h: 'Kemst inn ef heilahimnurnar eru bólgnar', x: 'Venjulega kemst lítið inn fyrir. Í heilahimnubólgu fer meira yfir, en samt svo lítið að það þarf mikið af lyfinu.', b: 'GG 1541, 1542', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Nýru', h: 'Nýrun sía það út óbreytt', x: 'Um 90% fara út með síun í nýrunum. Magnið í blóði helmingast á um 6 tímum, en lyfið safnast upp ef nýrun eru veik.', b: 'GG 1541', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Veggurinn', g: 'vefur', sena: 'Veggur', horn: { fra: [1.4, 1.2, 13], a: [0.4, -0.15, 0] }, h: 'Byggingareiningarnar læsast', x: 'Vankómýcín sest þétt á endann á nýjum byggingareiningum veggjarins, tvær D-alanín amínósýrur. Þá er ekki hægt að tengja þær inn í vegginn og bakterían springur.', b: 'GG 1540; RD 652, 665', an: ['Bakterían vex og skiptir sér', 'Hver ný eining í veggnum endar á tveimur D-alanínum. Ensím tengja hana við vegginn sem fyrir er og krosstengja þræðina.', 'GG 1479; RD 652'], lykill: [['#f09a62', 'Sykurþræðir'], ['#8ff0c4', 'Nýr veggur'], ['#4fd0e0', 'Krosstengi'], ['#8fcfff', 'Vatn'], [LYF, 'Lyfið']], smatt: 'Myndin er fengin að láni frá amoxicillíni. Þar situr lyfið á ensímunum sem byggja vegginn. Vankómýcín sest í staðinn á enda byggingareininganna, en útkoman er sú sama: krosstengin vantar og bakterían springur.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð og hjartaþel', p: [0.3, 3.65, 0.75], hl: 110, lif: ['hjarta'], d: 10, m: 'Drepur Gram-jákvæðar bakteríur', an: { h: 'Klasakokkar sem þola penisillín', x: 'MÓSA eru klasakokkar sem flest beta-laktam lyf vinna ekki á. Þeir geta valdið sýkingu í blóði, beinum og hjartalokum.', b: 'RD 666; GG 1542' }, med: { h: 'Oft síðasta úrræðið', x: 'Vankómýcín er eitt fárra lyfja sem vinna á þeim. Það kemst þó ekki gegnum ytri himnu Gram-neikvæðra baktería, því sameindin er of stór.', b: 'GG 1540; RD 666' } },
    { id: 'ristill', n: 'Ristill', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], d: 9, m: 'Gleypt verkar það í þörmunum', an: { h: 'C. difficile', x: 'Þegar önnur sýklalyf fækka góðu bakteríunum getur C. difficile tekið yfir. Eitrið sem hún myndar veldur slæmum niðurgangi og bólgu í ristlinum.', b: 'RD 126' }, med: { h: 'Betra en metrónídazól', x: 'Í tveimur stórum rannsóknum læknuðust fleiri á vankómýcíni en á metrónídazóli.', b: 'GG 1542', r: ['vanmetro'] } },
    { id: 'onaemi', n: 'Ónæmi', p: [0, 0.6, 0.85], hl: -90, d: 8, m: 'Garnakokkar geta orðið ónæmir', an: { h: 'Bakteríur breyta endanum', x: 'Sumir garnakokkar skipta út síðasta D-alaníninu fyrir annað efni. Þá nær lyfið ekki taki og bakterían lifir.', b: 'GG 1541' }, med: { h: 'Genin flytjast milli baktería', x: 'Ónæmisgenin eru á færanlegum DNA-bút. Þannig hafa þau borist frá garnakokkum yfir í klasakokka.', b: 'GG 1541' } },
  ],
  auka: [
    { id: 'rodi', n: 'Roði í andliti og hálsi', p: [0.05, 5.4, 0.6], tala: 'Tíðni ekki gefin upp', h: 'Ef lyfið rennur of hratt inn', x: 'Þetta er ekki ofnæmi. Lyfið lætur mastfrumur losa histamín, svo húðin roðnar og blóðþrýstingur getur fallið.', b: 'GG 914, 1542' },
    { id: 'nyru', n: 'Nýrnaskaði', p: [-0.55, 1.8, -0.4], alv: true, tala: '30 af 100', hopur: '288 manns með MÓSA, þar sem mikið var af lyfinu í blóði. Þegar minna var í blóði var talan 9 af 100.', rh: ['vannyru'], h: 'Fer eftir magninu í blóði', x: 'Hættan eykst þegar meira er af lyfinu í blóði og þegar önnur lyf sem skaða nýrun eru gefin með.', b: 'GG 1542', r: ['vannyru'] },
    { id: 'heyrn', n: 'Heyrnarskerðing', p: [0.6, 6.65, 0.1], alv: true, tala: 'Tíðni ekki gefin upp', h: 'Getur orðið varanleg', x: 'Hún tengist mjög miklu magni í blóði.', b: 'GG 1542; RD 667' },
    { id: 'utbrot', n: 'Útbrot og hiti', p: [-1.45, 2.1, 0.5], tala: 'Tíðni ekki gefin upp', h: 'Ofnæmisviðbrögð', x: 'Útbrot, hrollur og hiti geta komið fram, og örsjaldan ofnæmislost.', b: 'GG 1542' },
  ],
  spurn: [
    { q: 'Á hvað sest vankómýcín?', o: ['Enda byggingareininga frumuveggjarins', 'PBP-ensímin', 'Ríbósóm bakteríunnar', 'DNA-gýrasa'], x: 'Endinn er tvö D-alanín. Penisillín sest hins vegar á ensímin.', b: 'GG 1540' },
    { q: 'Af hverju vinnur vankómýcín ekki á Gram-neikvæðum bakteríum?', o: ['Sameindin kemst ekki gegnum ytri himnuna', 'Þær hafa engan frumuvegg', 'Þær brjóta lyfið niður', 'Lyfið binst ekki próteinum'], x: 'Gram-neikvæðar bakteríur hafa ytri himnu utan um vegginn.', b: 'GG 1540; RD 661' },
    { q: 'Af hverju er vankómýcín gleypt við C. difficile en gefið í æð við öðrum sýkingum?', o: ['Það frásogast ekki úr þörmunum', 'Maginn eyðir því', 'Það virkar aðeins í sýru', 'Lifrin breytir því'], x: 'Gleypt verður það eftir í þörmunum, þar sem bakterían er.', b: 'RD 126, 666' },
  ],
}

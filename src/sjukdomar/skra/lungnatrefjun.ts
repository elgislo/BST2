import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ff5a4a', 'Súrefni'], ['#ecdcb4', 'Kollagen'], ['#e08a3c', 'Bandvefsfruma'], ['#a080f0', 'TGF-β']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const lungnatrefjun: Sjukdomur = {
  id: 'lungnatrefjun', n: 'Lungnatrefjun', flokkur: 'ondun', lina: 'Örvefur þykkir veggi lungnablaðranna og lungun stífna', litur: '#c8a884', leit: 'lungnatrefjun örvefur í lungum bandvefur ipf idiopathic pulmonary fibrosis mæði þurr hósti nintedanib pirfenidon',
  hvar: {
    h: 'Örvefurinn byrjar yst í lungunum', x: 'Hér er sýnd algengasta gerðin þar sem orsökin er óþekkt. Smelltu á stað.', b: 'Ro 472–473',
    stadir: [
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.5, 0.7], hl: -90, lif: ['lungu'], d: 9, m: 'Stífna og minnka', an: { h: 'Teygjanleg lungu', x: 'Veggur lungnablöðrunnar er örþunnur svo súrefni kemst hratt í gegn.', b: '435–437' }, med: { h: 'Mest undir fleiðrunni neðst', x: 'Yfirborðið verður hnúðótt því örin toga í vefinn.', b: 'Ro 473' } },
      { id: 'hjarta', n: 'Hjarta', p: [0.15, 3.6, 0.8], hl: 90, lif: ['hjarta'], d: 8, m: 'Hægri hlið undir álagi', med: { h: 'Þrýstingur hækkar í lungnaslagæðum', x: 'Á seinni stigum getur hægri helmingur hjartans gefið sig.', b: 'Ro 473' } },
      { id: 'varir', n: 'Varir', p: [0.05, 5.95, 0.75], hl: 90, sv: 'blettur', d: 6, m: 'Geta blánað', med: { h: 'Lítið súrefni í blóðinu', x: 'Bláminn kemur fram seint í sjúkdómnum.', b: 'Ro 473' } },
    ],
  },
  bilun: {
    sena: 'Trefjalungu', horn: HORN, lykill: LYKILL,
    heil: { h: 'Örþunnur veggur', x: 'Súrefni á stutta leið úr lungnablöðrunni út í blóðið.', b: '435–437' },
    sjuk: { h: 'Örvefur þykkir vegginn', x: 'Bandvefsfrumur hlaða upp kollageni. Leið súrefnisins lengist og minna kemst í blóðið.', b: 'Ro 473; Gu 491' },
  },
  framvinda: {
    sena: 'Trefjalungu', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Mjúk og teygjanleg lungu', x: 'Frumur af gerð II mynda surfaktant sem heldur lungnablöðrunum opnum.', b: '435' },
      { n: 'Smásár', h: 'Þekjan skemmist aftur og aftur', x: 'Orsökin er óþekkt. Reykingar, málmryk og ákveðin gen auka hættuna.', b: 'Ro 472', r: ['tre_yfir'] },
      { n: 'Örvefur', h: 'Viðgerðin fer úr böndunum', x: 'Skemmdar frumur losa TGF-β. Það breytir bandvefsfrumum svo þær mynda kollagen í sífellu.', b: 'Ro 473', r: ['tre_yfir'] },
      { n: 'Mæði', h: 'Þurr hósti og vaxandi mæði', x: 'Einkennin koma hægt. Tveir af hverjum þremur eru eldri en sextugir við greiningu.', b: 'Ro 472–473', r: ['tre_skra'] },
      { n: 'Hol í lungum', h: 'Lungnablöðrur falla saman', x: 'Eftir verða hol með þykkum veggjum sem minna á vaxköku. Meðallifun er 3–5 ár frá greiningu en gangurinn er mjög misjafn.', b: 'Ro 473', r: ['tre_skra'] },
    ],
    smatt: 'Mæði á sér margar orsakir. Versni hún skyndilega eða blánar fólk á að hringja í 112.',
  },
  einkenni: [
    { id: 'maedi', n: 'Mæði', p: [-0.95, 3.9, 0.8], x: 'Fyrst við áreynslu en síðar líka í hvíld.', kedja: ['Hver andardráttur er grynnri og erfiðari.', 'Lungun eru stíf.', 'Kollagen hleðst í veggina.'], b: 'Ro 473', r: ['tre_skra'] },
    { id: 'hosti', n: 'Þurr hósti', p: [0.02, 5.2, 0.45], x: 'Hann fylgir allt að 80% og truflar daglegt líf.', kedja: ['Hóstinn skilar engu slími.', 'Örvefurinn er í veggjum lungnablaðra en ekki í berkjunum.'], b: 'Ro 473', r: ['tre_yfir'] },
    { id: 'brak', n: 'Brak við innöndun', p: [-0.95, 2.95, 0.7], x: 'Það heyrist í hlustunarpípu og minnir á franskan rennilás.', kedja: ['Hljóðið kemur neðst úr lungunum.', 'Þar er örvefurinn mestur.'], b: 'Ro 473' },
    { id: 'threyta', n: 'Þreyta', p: [0.9, -2.2, 0.4], x: 'Um 70% nefna hana þegar sjúkdómurinn greinist.', kedja: ['Vöðvar fá minna súrefni.', 'Minna súrefni kemst í blóðið.', 'Veggur lungnablöðrunnar er þykkur.'], b: 'Gu 491', r: ['tre_skra'] },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Sneiðmynd sýnir mynstrið í lungunum og blástur sýnir hve stíf þau eru.', b: 'Ro 473', r: ['tre_yfir'],
    lidir: [
      { id: 'ct', n: 'Sneiðmynd', heil: 'Lungun eru dökk og jöfn.', x: 'Net af örvef og lítil hol sjást yst og neðst í lungunum.', b: 'Ro 473', r: ['tre_yfir'], s: 0.75 },
      { id: 'blastur', n: 'Öndunarmæling', heil: 'Lungun taka mikið loft.', x: 'Heildarloftið (FVC) er minna en venjulega. Loftið kemst samt greiðlega út því berkjurnar eru opnar.', b: 'Gu 516', r: ['tre_nint'], s: 0.75 },
      { id: 'mettun', n: 'Súrefnismettun', heil: 'Há bæði í hvíld og áreynslu.', x: 'Hún fellur þegar minna súrefni kemst í gegnum þykka veggina.', b: 'Gu 491', r: ['tre_yfir'], s: 1 },
    ],
  },
  kedja: ['Þekjan skemmist aftur og aftur', 'TGF-β kveikir á bandvefsfrumum', 'Kollagen þykkir veggina', 'Minna súrefni kemst í blóðið'],
  lyf: [],
  inngrip: [
    { id: 'trefjalyf', n: 'Nintedanib', hlekkur: 1, an: 4, med: 5, h: 'Örvefurinn vex hægar', x: 'Lyfið lokar viðtökum sem örva bandvefsfrumur. Lungun misstu 115 ml á ári í stað 240 ml. Pirfenidon hægir líka á. Hvorugt læknar sjúkdóminn.', r: ['tre_nint', 'tre_pirf', 'tre_yfir'] },
    { id: 'surefni', n: 'Súrefni', hlekkur: 3, an: 4, med: 6, h: 'Meira súrefni í hverjum andardrætti', x: 'Þá þrýstist meira í gegnum þykka veggina. Örvefurinn breytist ekki.', b: 'Gu 491', r: ['tre_yfir'] },
    { id: 'igraedsla', n: 'Lungnaígræðsla', hlekkur: 2, an: 4, med: 7, h: 'Heilt lunga í stað þess stífa', x: 'Þetta er eina meðferðin sem fjarlægir örvefinn. Hún hentar aðeins sumum.', b: 'Ro 473' },
  ],
  spurn: [
    { q: 'Hvers vegna kemst minna súrefni í blóðið?', o: ['Veggur lungnablöðrunnar er orðinn þykkur', 'Berkjurnar eru fullar af slími', 'Blóðið rennur of hægt', 'Rauðkornin eru of fá'], x: 'Súrefni flæðir hægar í gegnum þykkan vegg.', b: 'Gu 491; Ro 473' },
    { q: 'Hvaða boðefni kveikir á bandvefsfrumunum?', o: ['TGF-β', 'Insúlín', 'Histamín', 'Adrenalín'], x: 'Skemmdar þekjufrumur losa það.', b: 'Ro 473' },
    { q: 'Hvar byrjar örvefurinn oftast?', o: ['Yst og neðst í lungunum', 'Í barkanum', 'Í miðju lunganu', 'Í lungnatoppunum'], x: 'Hann liggur undir fleiðrunni, mest í neðri blöðunum.', b: 'Ro 473' },
    { q: 'Hvað gerir nintedanib?', o: ['Hægir á nýjum örvef', 'Leysir upp gömul ör', 'Víkkar berkjurnar', 'Drepur bakteríur'], x: 'Það lokar viðtökum fyrir vaxtarþætti á bandvefsfrumum.', r: ['tre_nint', 'tre_yfir'] },
  ],
  visb: ['Ég kem hægt og oftast eftir sextugt.', 'Hóstinn minn er þurr.', 'Í hlustunarpípu heyrist eins og franskur rennilás.', 'Örvefur gerir lungun stíf.'],
}

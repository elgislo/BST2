import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#f6cf62', 'Fitufruma'], ['#ff9a3c', 'Orka úr mat'], ['#5fd0ff', 'Leptín'], ['#7df0a0', 'Boð um að nóg sé komið'], ['#d0508a', 'Átfruma'], ['#ff5a5a', 'Bólguboð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.8, 14], a: [0.45, 0, 0] }
export const offita: Sjukdomur = {
  id: 'offita', n: 'Offita', flokkur: 'efnaskipti', lina: 'Stillir orkuforðans færist til', litur: '#f6cf62', leit: 'obesity bmi líkamsþyngdarstuðull leptín fituvefur þyngd', iBlodi: true,
  hvar: {
    h: 'Heili, magi og fituvefur tala saman', x: 'Líkaminn ver orkuforðann sinn. Erfðir, umhverfi og hormón hafa áhrif á hvar jafnvægið liggur. Smelltu á stað.', b: 'Ro 303, 304; Gu 850, 851',
    stadir: [
      { id: 'heili', n: 'Undirstúka', p: [0.05, 6.92, 0.2], hl: 90, lif: ['undirstuka'], d: 8, m: 'Svarar leptíni illa', an: { h: 'Vegur og metur', x: 'Einn hópur taugafrumna dregur úr svengd og annar eykur hana. Þær lesa boð frá fitu, maga og þörmum.', b: 'Gu 846, 847; Ro 303, 304' }, med: { h: 'Ónæm fyrir leptíni', x: 'Margir með offitu hafa mikið leptín í blóði. Það bendir til þess að boðið komist illa til skila.', b: 'Ro 304; 500' } },
      { id: 'fita', n: 'Fituvefur', p: [0.3, 1, 0.95], hl: 90, sv: 'blettur', d: 9, m: 'Meira en geymsla', an: { h: 'Geymir orku', x: 'Umframorka verður að þríglýseríðum. Frumurnar losa líka hormónið leptín.', b: '500; Ro 303' }, med: { h: 'Fita í kviðarholi', x: 'Fita innan um líffærin tengist meiri hættu á sjúkdómum en fita undir húð.', b: 'Ro 303; 500' } },
      { id: 'magi', n: 'Magi', p: [0.6, 2.5, 0.8], hl: 90, lif: ['magi'], m: 'Svengdarhormón', an: { h: 'Ghrelín segir „svangur“', x: 'Það hækkar fyrir máltíð og lækkar á eftir. Þaninn magi sendir líka taugaboð um seddu.', b: 'Gu 846; Ro 305' }, med: { h: 'Lækkar minna eftir mat', x: 'Hjá fólki með offitu fellur ghrelín minna eftir máltíð en hjá öðrum.', b: 'Ro 305' } },
      { id: 'lifur', n: 'Lifur', p: [-0.7, 2.7, 0.8], hl: -90, lif: ['lifur'], m: 'Fita safnast fyrir', med: { h: 'Fitulifur', x: 'Hún getur þróast í bólgu og örvef. Insúlínviðnám fylgir oft.', b: 'Ro 305; Gu 850' } },
    ],
  },
  bilun: {
    sena: 'Orkujafnvaegi', horn: HORN, lykill: LYKILL,
    heil: { h: 'Fitan lætur vita af sér', x: 'Fitufrumur losa leptín í hlutfalli við forðann. Undirstúkan dregur þá úr svengd og eykur brennslu.', b: 'Ro 304; Gu 846, 847' },
    sjuk: { h: 'Mikið leptín, lítið svar', x: 'Forðinn er stór og boðin mörg, en undirstúkan svarar þeim illa. Líkaminn ver þá hærri þyngd en áður.', b: 'Ro 304; Gu 851' },
  },
  framvinda: {
    sena: 'Orkujafnvaegi', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Jafnvægi', h: 'Jafn mikið inn og út', x: 'Taugar og hormón halda þyngdinni innan þröngra marka árum saman.', b: 'Ro 303' },
      { n: 'Umframorka', h: 'Meira inn en út', x: 'Um eitt gramm af fitu geymist fyrir hverjar 9,3 hitaeiningar umfram þörf. Erfðir, orkuríkur matur, kyrrseta og streita geta öll átt þátt.', b: 'Gu 850' },
      { n: 'Stækkun', h: 'Frumurnar fyllast', x: 'Hver fitufruma geymir meira og stækkar. Þannig vex fitan á kviðnum helst þegar fullorðnir þyngjast.', b: 'Gu 850; 500', r: ['tchoukalova10'] },
      { n: 'Fjölgun', h: 'Nýjar frumur bætast við', x: 'Fjöldinn mótast mest á uppvaxtarárunum og er nokkuð stöðugur eftir það. Hann getur þó aukist við mikla þyngdaraukningu. Þegar fólk léttist minnka frumurnar en þeim fækkar ekki.', b: 'Gu 850', r: ['spalding08', 'tchoukalova10'] },
      { n: 'Fylgikvillar', h: 'Boðefni berast um allt', x: 'Bólgumerki hækka oft í blóði. Hætta á sykursýki 2, háþrýstingi, hjartasjúkdómum og sumum krabbameinum eykst.', b: 'Ro 305; 500' },
    ],
    smatt: 'Offita er ekki merki um lítinn viljastyrk. Þegar fólk léttist lækkar leptín, svengd eykst og líkaminn brennir minna. Þess vegna er erfitt að halda þyngdinni niðri.',
  },
  einkenni: [
    { id: 'maedi', n: 'Mæði', p: [-0.95, 3.7, 0.45], x: 'Hún kemur fyrr við áreynslu. Mikil offita getur líka truflað öndun í svefni.', kedja: ['Líkaminn þarf meira súrefni við hreyfingu.', 'Brjóst og kviður eru þyngri að lyfta.', 'Fituvefurinn hefur vaxið.'], b: 'Ro 305' },
    { id: 'lidir', n: 'Verkir í hnjám', p: [0.82, -4.5, 0.2], x: 'Slitgigt er algengari hjá fólki með offitu.', kedja: ['Brjóskið slitnar hraðar.', 'Liðurinn ber meira álag í hverju skrefi.', 'Líkamsþyngdin er meiri.'], b: 'Ro 305' },
    { id: 'svengd', n: 'Sterk svengd eftir megrun', p: [0.6, 2.5, 0.8], x: 'Líkaminn reynir að ná fyrri þyngd.', kedja: ['Undirstúkan eykur svengd og sparar orku.', 'Leptín lækkar þegar fitufrumur minnka.', 'Heilinn túlkar það sem skort.'], b: 'Ro 305; Gu 851' },
    { id: 'ekkert', n: 'Oft engin bein einkenni', p: [0, 1.2, 0.8], x: 'Háþrýstingur, blóðfita og blóðsykur geta breyst án þess að það finnist.', kedja: ['Frumur svara insúlíni verr.', 'Fituvefurinn sendir frá sér fitusýrur og boðefni.', 'Hann hefur stækkað.'], b: 'Ro 305; 500' },
  ],
  maeling: {
    h: 'Líkamsþyngdarstuðull', x: 'BMI er þyngd í kílóum deilt með hæð í metrum í öðru veldi. Hann mælir ekki fitu, svo vöðvastæltir geta fengið háa tölu.', b: 'Gu 850; Ro 303', heiti: 'Líkamsþyngdarstuðull', eining: 'kg/m²', min: 16, max: 42, skref: 0.5, byrjun: 22,
    bil: [
      { til: 18.5, n: 'Undir viðmiði', litur: '#9ab8ff', x: 'Undir 18,5.', s: 0 },
      { til: 25, n: 'Viðmiðunarbil', litur: '#7fe0b0', x: 'Frá 18,5 upp að 25.', s: 0 },
      { til: 30, n: 'Ofþyngd', litur: '#ffe27a', x: 'Frá 25 upp að 30. Dreifing fitunnar skiptir líka máli.', s: 0.5 },
      { til: 999, n: 'Offita', litur: '#ffae5a', x: 'Hætta á fylgikvillum eykst með hækkandi tölu en hún er misjöfn milli fólks.', s: 0.75 },
    ],
  },
  kedja: ['Meiri orka inn en út', 'Fitufrumur stækka', 'Boð um seddu komast illa til skila', 'Fylgikvillar'],
  lyf: [{ id: 'semaglutid', skref: 'Viðtakinn', hlekkur: 2 }],
  spurn: [
    { q: 'Hvaðan kemur leptín?', o: ['Úr fitufrumum', 'Úr maga', 'Úr brisi', 'Úr skjaldkirtli'], x: 'Því meiri fituforði, því meira leptín.', b: 'Ro 304; Gu 846' },
    { q: 'Hvað er líklegast um leptín hjá flestum með offitu?', o: ['Það er hátt en svarið er lítið', 'Það vantar alveg', 'Það breytist í insúlín', 'Það finnst aðeins í maga'], x: 'Meðfæddur leptínskortur er til en mjög sjaldgæfur.', b: 'Ro 304; Gu 851; 500' },
    { q: 'Hvaða hormón eykur svengd?', o: ['Ghrelín', 'Leptín', 'Peptíð YY', 'Kólesýstókínín'], x: 'Ghrelín kemur úr maganum og hækkar fyrir máltíð. Hin draga úr áti.', b: 'Gu 846, 847' },
    { q: 'Hvað segir BMI ekki?', o: ['Hve mikið af þyngdinni er fita', 'Hlutfall þyngdar og hæðar', 'Hvort talan er yfir 30', 'Hvernig hópar eru bornir saman'], x: 'Stuðullinn gerir ekki greinarmun á vöðvum og fitu.', b: 'Gu 850' },
  ],
  tenglar: [['Fitan', '#/fitan'], ['Leptín í Hormónunum', '#/kirtlar/fita'], ['Fitulifur', '#/sjukdomar/fitulifur']],
  visb: ['Líkaminn hans ver orkuforðann af hörku.', 'Hann er með verk í hnjám og blóðþrýstingurinn er að hækka.', 'Leptín í blóði er hátt en svengdin er samt mikil.', 'Líkamsþyngdarstuðullinn er 34.'],
}

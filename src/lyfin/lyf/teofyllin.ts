import { HOFUD, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA, THVAG } from '../gogn'

const LYF = '#c8a27a'

export const teofyllin: Lyfjagogn = {
  id: 'teofyllin', n: 'Þeófýllín', efni: 'Þeófýllín', serheiti: [], flokkur: 'ondun', lina: 'Astmi og langvinn lungnateppa', litur: LYF,
  ferd: [
    { ...munnur('Forðatafla', 'Þeófýllín er skylt koffíni. Það virkar ekki úr innöndunartæki og er því tekið inn. Forðataflan losar það hægt.'), b: '462; GG 1035, 1040; RD 377' },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer vel inn', x: 'Lyfið frásogast vel úr meltingarveginum.', b: 'RD 377', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Brotið niður, misjafnlega hratt', x: 'CYP1A2 og fleiri ensím í lifrinni brjóta lyfið niður. Magnið helmingast á um 8 tímum, en það er mjög misjafnt. Reykingar flýta niðurbrotinu. Lifrarsjúkdómar, hjartabilun og lyf eins og erýtrómýcín og cíprófloxacín hægja á því, og þá hækkar magnið í blóðinu.', b: 'RD 134, 138, 377', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { ...hjarta(' Bilið á milli þess sem virkar og þess sem veldur eitrun er lítið. Þess vegna er magnið í blóðinu oft mælt.'), b: '367; RD 144, 376' },
    { id: 'lungu', n: 'Lungu', h: 'Berkjurnar slakna', x: 'Lyfið slakar á sléttum vöðva í berkjunum og getur dregið úr bólgu.', b: 'RD 376; GG 1042', vegur: 'lungu', fra: 'virkt', til: 'ovirkt', lif: ['lungu'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Adenósín kemst ekki að', x: 'Þeófýllín sest í adenósínviðtaka og stíflar hann. Í lungum fólks með astma lætur adenósín frumur losa histamín og boðefni sem herpa berkjurnar. Lyfið hamlar líka ensímum sem brjóta niður cAMP. Enn er ekki vitað hvort skiptir meira máli.', b: 'RD 376; GG 1041', r: ['teobygg'], an: ['Adenósín herpir berkjurnar', 'Frumur losa adenósín, meðal annars þegar vefur er í hættu. Í lungum fólks með astma herpir það berkjurnar.', 'RD 230; GG 1041'], smatt: [['Raunveruleg bygging A2A-adenósínviðtaka úr mönnum með þeófýllíni, skorin í tvennt. Viðtakanum var breytt lítillega svo hann héldist stöðugur. Þeófýllín stíflar líka A1-viðtakann.', ['teobygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'teofyllin', teg: 'blokki', skali: 0.8, y: 0, himna: 1.5, litir: ['#9ab0d8', '#3a4a7a', '#d8e0f4'], n: ['A2A-viðtaki', [1.3, 0.8, 0.3], 60], inn: ['#ffe27a', 'Adenósín'], ut: ['#ff9a6a', 'Boð'], lyf: ['Þeófýllín', -120], uti: 'Utan frumu', inni: 'Inni í frumu' },
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], d: 8, m: 'Berkjurnar víkka', an: { h: 'Berkjurnar herpast', x: 'Í astma og langvinnri lungnateppu þrengjast berkjurnar og loftið kemst illa út.', b: 'RD 376' }, med: { h: 'Viðbót við aðra meðferð', x: 'Lyfið er notað með sterum og öðrum berkjuvíkkandi lyfjum þegar þau duga ekki ein. Það virkar þó verr en beta-2-örvar og sterar til innöndunar.', b: 'RD 377; GG 1040, 1043' } },
    { id: 'heili', n: 'Heilinn', p: HOFUD, hl: 80, lif: ['heili'], m: 'Örvar öndun', med: { h: 'Örvar heilann', x: 'Eins og koffín örvar lyfið miðtaugakerfið. Það getur hjálpað fólki með lungnateppu sem andar of grunnt.', b: 'RD 376' } },
  ],
  auka: [
    { id: 'hjarta', n: 'Hjartað', p: HJ, tala: 'Ef of mikið', h: 'Hjartsláttartruflanir', x: 'Alvarlegasta aukaverkunin. Hún getur verið banvæn, einkum þegar lyfið er gefið í æð. Hún stafar líklega af því að lyfið stíflar A1-viðtaka.', b: 'RD 376; GG 1041' },
    { id: 'krampar', n: 'Heilinn', p: HOFUD, tala: 'Ef of mikið', h: 'Krampar', x: 'Krampar geta komið þegar magnið í blóðinu er rétt yfir efri mörkum, og þeir geta verið banvænir hjá fólki með alvarlegan astma.', b: 'RD 376, 377; GG 1041' },
    { id: 'magi', n: 'Maginn', p: MAGI, tala: 'Algengt', h: 'Ógleði og óróleiki', x: 'Óþægindi í maga, svefnleysi og taugaóstyrkur eru algeng. Nýrun losa líka meira vatn.', b: 'RD 376' },
  ],
  spurn: [
    { q: 'Hvers vegna þarf oft að mæla þeófýllín í blóði?', o: ['Bilið milli virkni og eitrunar er lítið', 'Það fer ekki í blóðið', 'Það veldur blóðleysi', 'Það skemmir nýrun'], x: 'Lítið umfram getur valdið eitrun.', b: 'RD 144, 376' },
    { q: 'Hvað gerist við þeófýllín í blóði ef fólk byrjar á erýtrómýcíni?', o: ['Það hækkar', 'Það lækkar', 'Ekkert', 'Það hverfur'], x: 'Erýtrómýcín hægir á niðurbrotinu í lifrinni.', b: 'RD 138, 377' },
    { q: 'Hvaða viðtaka stíflar þeófýllín?', o: ['Adenósínviðtaka', 'Beta-2-viðtaka', 'Histamínviðtaka', 'Múskarínviðtaka'], x: 'Það keppir við adenósín um viðtakann.', b: 'RD 229, 376' },
  ],
}

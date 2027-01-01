import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#9fe0c8'

export const prasikvantel: Lyfjagogn = {
  id: 'prasikvantel', n: 'Prasíkvantel', efni: 'Prasíkvantel', flokkur: 'syking', lina: 'Ormar í blóði og bandormar', litur: LYF,
  systur: [['Níklósamíð', 'Oxamníkín', 'Arprasíkvantel'], 'RD 712; GG 1448', ['arpzq']],
  ferd: [
    { ...munnur('Töflur', 'Töflurnar eru gleyptar heilar með vatni því lyfið er beiskt.'), b: '462; GG 1457' },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer hratt inn', x: 'Lyfið frásogast vel og nær hámarki í blóði eftir eina til tvær klukkustundir.', b: 'GG 1457; RD 712', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin brýtur mest niður strax', x: 'Mikið af lyfinu brotnar niður í óvirk efni í fyrstu ferð um lifrina. Því nær aðeins hluti þess út í blóðið.', b: 'GG 1457; RD 712', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { ...hjarta(' Lyfið helmingast á einni til þremur klukkustundum.'), b: '367; GG 1457' },
    { id: 'nyru', n: 'Nýru', h: 'Niðurbrotsefnin fara með þvagi', x: 'Um 70 af hundraði koma út með þvagi innan sólarhrings. Hitt fer út með galli.', b: 'GG 1457', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'thvag', n: 'Þvagblaðra', p: [0, -0.45, 0.6], hl: -90, lif: ['thvagbladra'], m: 'Færri egg í þvagi', an: { h: 'Ormar í bláæðum blöðrunnar', x: 'Schistosoma haematobium býr í bláæðum við þvagblöðruna. Eggin festast í vefnum og valda bólgu og örvef til lengdar.', r: ['prazhaem'] }, med: { h: 'Eggjum fækkaði um yfir 95%', x: 'Þeim sem enn skiluðu eggjum í þvagi fækkaði um 60 af hundraði miðað við lyfleysu, einum til tveimur mánuðum eftir töflu. Þetta voru sjö rannsóknir á 864 manns.', r: ['prazhaem'] } },
    { id: 'thermar', n: 'Þarmar', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], m: 'Ormarnir lamast og losna', an: { h: 'Ormar í æðum við þarmana', x: 'Schistosoma mansoni lifir í bláæðum sem liggja frá þörmunum. Langvinn sýking veldur kviðverkjum, blóði í hægðum og skemmdum á lifur.', r: ['prazmans'] }, med: { h: 'Kalk streymir inn í orminn', x: 'Vöðvar ormsins dragast saman og hann lamast. Hann losnar af æðaveggnum og berst til lifrarinnar. Húð ormsins skemmist líka og ónæmiskerfið kemst að honum. Á ungum ormum verkar lyfið illa.', b: 'GG 1457; RD 711' } },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'Misjafnt eftir löndum', an: { h: 'Rannsóknir víða', x: 'Í 52 rannsóknum á yfir 10.000 manns var borið saman hvaða lyf losuðu fólk við S. mansoni.', r: ['prazmans'] }, med: { h: '52 til 92 af 100 læknuðust', x: 'Mánuði síðar voru 52 af 100 lausir við orminn í Senegal en 92 af 100 í Brasilíu.', r: ['prazmans'] } },
    { id: 'bandormur', n: 'Bandormar', p: [-0.6, 0.4, 0.85], hl: -90, lif: ['dausgorn'], m: 'Bandormurinn fer út', an: { h: 'Bandormar í þörmum', x: 'Fólk smitast af hráu eða illa elduðu kjöti eða fiski. Fiskbandormurinn tekur til sín B12-vítamín svo blóðleysi getur komið.', b: 'GG 1447, 1448' }, med: { h: 'Lítið þarf af lyfinu', x: 'Lyfið losar fólk við fullorðna bandorma í þörmum. Á hringorma verkar það ekki.', b: 'GG 1456, 1457' } },
  ],
  auka: [
    { id: 'magi', n: 'Kviðverkir og ógleði', p: KVID, tala: 'Skömmu eftir töflu', h: 'Ganga fljótt yfir', x: 'Kviðverkir, ógleði, niðurgangur, höfuðverkur, svimi og syfja geta komið skömmu eftir töflu. Þau ganga yfir.', b: 'GG 1457' },
    { id: 'dauir', n: 'Hiti og kláði', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Fer eftir fjölda orma', h: 'Ormarnir deyja og losa efni', x: 'Hiti, kláði, útbrot og liðverkir koma helst hjá þeim sem hafa marga orma. Þau koma af efnum sem dauðir ormar losa.', b: 'GG 1457; RD 712' },
    { id: 'heili', n: 'Krampar', p: HOFUD, alv: true, tala: 'Ef lirfur eru í heila', h: 'Bólga í kringum dauðar lirfur', x: 'Séu lirfur svínabandorms í heilanum getur bólga komið þegar þær deyja. Þá geta komið krampar og höfuðverkur í nokkra daga.', b: 'GG 1457' },
    { id: 'lyf', n: 'Önnur lyf', p: [-0.6, 2.7, 0.75], tala: 'Milliverkun', h: 'Ensím í lifrinni', x: 'Lyf sem auka ensím lifrarinnar, eins og karbamasepín, lækka magn lyfsins í blóði.', b: 'GG 1457' },
  ],
  spurn: [
    { q: 'Hvað gerist í ormi sem fær prasíkvantel?', o: ['Kalk streymir inn og hann lamast', 'Örpíplur hans hrynja', 'Hann missir frumuvegginn', 'Hann getur ekki notað sykur'], x: 'Vöðvarnir dragast saman og hann losnar af æðaveggnum.', b: 'GG 1457; RD 711' },
    { q: 'Hvers vegna nær aðeins hluti lyfsins út í blóðið?', o: ['Lifrin brýtur mest niður í fyrstu ferð', 'Það frásogast illa', 'Nýrun skila því strax', 'Magasýra eyðir því'], x: 'Niðurbrotsefnin eru óvirk.', b: 'GG 1457' },
    { q: 'Hvers vegna koma hiti og kláði helst hjá þeim sem hafa marga orma?', o: ['Dauðir ormar losa efni', 'Lyfið veldur ofnæmi', 'Lyfið safnast í húð', 'Ormarnir flytja sig í húðina'], x: 'Aukaverkanirnar fara eftir fjölda orma.', b: 'GG 1457' },
  ],
}

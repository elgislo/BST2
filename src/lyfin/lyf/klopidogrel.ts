import { KVID, MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#6be0a0', ADP = '#ff8fb0', FLAGA = '#e0b050', OVIRKT = '#8a93a8'
const HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }
const CURE = '12.562 með bráðan kransæðasjúkdóm. Allir tóku líka magnýl. Þeir voru á lyfinu í 3 til 12 mánuði.'

export const klopidogrel: Lyfjagogn = {
  id: 'klopidogrel', n: 'Klópídógrel', efni: 'Klópídógrel', serheiti: ['Plavix'], flokkur: 'hjarta', lina: 'Varnar blóðtappa í slagæðum', litur: LYF,
  systur: [['Prasúgrel'], 'RD 229'],
  form: { forlyf: 'Klópídógrel', virkt: 'Virka umbrotsefnið' },
  ferd: [
    munnur('Tafla einu sinni á dag', 'Taflan geymir forlyf. Það gerir ekkert fyrr en lifrin hefur breytt því.', ['klokes']),
    { id: 'tharmar', n: 'Þarmar', h: 'Fer hratt í blóðið', x: 'Forlyfið frásogast vel úr þörmunum.', b: 'GG 870', r: ['klokes'], vegur: 'tharmar', fra: 'forlyf', til: 'forlyf', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Aðeins lítill hluti verður virkur', x: 'Esterasinn CES1 brýtur um 90% af sameindunum niður í óvirka sýru. Hinar fara tvær umferðir um CYP-ensím, einkum CYP2C19, og úr verður stutt­líft efni með þíólhóp.', b: 'GG 870', r: ['klokaz', 'klotvo'], vegur: 'lifur', fra: 'forlyf', til: 'virkt', hlut: 0.85, lif: ['lifur'] },
    hjarta(' Virka efnið endist stutt í blóðinu en áhrifin á flöguna eru varanleg.', ['klokes']),
    { id: 'flogur', n: 'Blóðflögur', h: 'Á áfangastað', x: 'Virka efnið festist á P2Y12-viðtaka á blóðflögum. Flagan nær sér aldrei aftur.', b: 'GG 868, 870', r: ['klocys'], vegur: 'frumur', merki: 'Blóðflögur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Lifrin', g: 'vefur', sena: 'Lifrin', ked: 'lifur', horn: HORN, rofi: ['Venjulegt CYP2C19', 'Hægvirkt afbrigði'], h: 'Hægvirkt afbrigði myndar minna', x: 'Sumir erfa afbrigði af CYP2C19 sem vinnur lítið sem ekkert. Þeir fá minni hemlun á flögurnar og fleiri áföll á lyfinu. Erfðapróf getur sagt til um það.', r: ['klocpic', 'klogen'], an: ['Tvær leiðir úr lifrinni', 'Esterasinn CES1 tekur stærstan hlutann og skilar óvirkri sýru. Afgangurinn fer tvær umferðir um CYP-ensím og verður að virka efninu.', 'GG 870', ['klokaz', 'klotvo']], lykill: [[FLAGA, 'Klópídógrel'], ['#ffb45a', 'Milliefni'], [LYF, 'Virka efnið'], [OVIRKT, 'Óvirk sýra']], smatt: [['Raunverulegar byggingar CES1 og CYP2C19 úr mönnum, skornar í tvennt. Sameindin er klópídógrel; enginn kristall er til af virka efninu, svo litur hennar segir hvað hún er orðin.', ['klobygg', 'klocyp']]] },
    { t: 'Viðtakinn', g: 'vefur', sena: 'Vidtakinn', horn: HORN, h: 'Festist og fer ekki af', x: 'Þíólhópurinn myndar brennisteinsbrú við cystein utan á viðtakanum. Tengið er varanlegt, svo ADP nær ekki að kveikja á honum það sem eftir er ævi flögunnar.', b: 'GG 868', r: ['klocys'], an: ['ADP kveikir á P2Y12', 'ADP kemur úr kornum í öðrum flögum. Viðtakinn lækkar þá hringrásar-AMP inni í flögunni og hún virkjast.', 'RD 231; GG 869'], lykill: [[ADP, 'ADP'], ['#ffd84a', 'Boð inn í flöguna'], [LYF, 'Virka efnið', { medLyfi: true }], ['#ffb03a', 'Cystein', { medLyfi: true }]], smatt: [['Raunveruleg bygging P2Y12-viðtakans úr mönnum, skorin í tvennt. Í vasanum situr 2MeSADP, nákominn frændi ADP. Virka efnið er sýnt sem ögn, því engin bygging er til af því á viðtakanum. Cysteinin tvö eru merkt eftir tilraunum á stökkbreyttum viðtökum.', ['klobygg2', 'klocys']]] },
    { t: 'Kallið', g: 'vefur', sena: 'Kallid', ked: 'kall', horn: { fra: [1, 1.2, 14], a: [0.45, 0, 0] }, h: 'Fáar flögur bætast við', x: 'Fyrstu flögurnar festast enn við sárið, því þær nota annan lím­búnað. Hrúgan verður bara miklu minni.', b: 'RD 328', an: ['Hver flaga kallar á fleiri', 'Flaga sem festist losar ADP úr kornum sínum. Það virkjar flögurnar í kring, þær verða gaddóttar og fíbrínógen tengir þær saman.', 'RD 328; GG 868'], lykill: [[FLAGA, 'Blóðflaga'], [ADP, 'ADP'], ['#f0e0b0', 'Fíbrínógen'], [LYF, 'Virka efnið', { medLyfi: true }]], smatt: 'Flögurnar eru stækkaðar og tíminn styttur.' },
    { t: 'Dagarnir', g: 'vefur', sena: 'Dagarnir', horn: { fra: [1.2, 1.4, 14], a: [0.4, 0, 0] }, rofi: ['Á lyfinu', 'Eftir síðustu töflu'], h: 'Nýjar flögur þarf til', x: 'Blóðflaga lifir 7 til 10 daga. Af því að tengið er varanlegt hverfa áhrifin ekki fyrr en mergurinn hefur skipt flögunum út. Þess vegna er lyfið oft stöðvað nokkrum dögum fyrir aðgerð.', b: 'Gu 451; GG 870', r: ['kloskurd'], an: ['Nýjar flögur hitta næstu töflu', 'Mergurinn sendir sífellt nýjar flögur út. Meðan tafla er tekin daglega lendir virka efnið líka á þeim.', 'Gu 451'], lykill: [[FLAGA, 'Ný flaga'], ['#7d7a96', 'Flaga með lyfi']] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    lifur: [['Taflan losar forlyfið.', 'CES1 tekur stærstan hlutann.', 'Afgangurinn fer um CYP2C19.', 'Virka efnið fer út í blóðið.'], ['Taflan losar forlyfið.', 'CES1 tekur jafn mikið og áður.', 'Hægvirka ensímið kemst skemmra.', 'Minna af virka efninu verður til.']],
    kall: [['Flaga festist við rifu í æðinni.', 'Hún losar ADP úr kornum sínum.', 'ADP sest á P2Y12 á næstu flögum.', 'Þær virkjast og hrúgan stækkar.'], ['Flaga festist við rifuna eins og áður.', 'Hún losar ADP.', 'Viðtakarnir eru uppteknir.', 'Fáar flögur bætast við.']],
  },
  ahrif: [
    { id: 'flogur', n: 'Blóðflögur', p: [0.5, 3.2, 0.6], hl: 90, sv: 'flogur', d: 9, m: 'Virkjast síður', an: { h: 'Flögur eru fyrsta viðbragðið', x: 'Þær loka sárum á æðum á nokkrum mínútum.', b: 'Gu 451' }, med: { h: 'Hemlunin er varanleg á hverri flögu', x: 'Hún eykst fyrstu dagana þar til flestar flögur í umferð hafa hitt lyfið.', b: 'GG 870' } },
    { id: 'kransaed', n: 'Kransæðar', p: [0.25, 4.3, 0.6], hl: 90, lif: ['hjarta'], m: 'Færri hjartaáföll', an: { h: 'Skella getur rifnað', x: 'Þá safnast flögur á sárið og æðin getur lokast.', b: 'GG 754' }, med: { h: '93 af 1000 í stað 114', x: 'Það voru dauðsföll af hjartaástæðum, hjartadrep eða heilablóðfall á allt að ári hjá fólki með bráðan kransæðasjúkdóm, þegar lyfinu var bætt við magnýl.', r: ['klocure'] } },
    { id: 'stod', n: 'Stoðnet', p: [0.25, 4.3, 0.4], hl: -90, sv: 'blettur', d: 7, m: 'Ver nýtt stoðnet', an: { h: 'Málmur í æð kallar á flögur', x: 'Þær setjast á netið þangað til þekjan hefur vaxið yfir það.', b: 'GG 765' }, med: { h: 'Gefið með magnýli um tíma', x: 'Tvö flögulyf saman eru notuð eftir kransæðavíkkun og hættan á blæðingu ræður því hve lengi.', b: 'GG 765' } },
    { id: 'heili', n: 'Heili', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Færri heilablóðföll', an: { h: 'Tappi getur lokað heilaæð', x: 'Flögur safnast á skellu í hálsslagæð eða í heilanum sjálfum.', b: 'GG 868' }, med: { h: 'Svipað og magnýl', x: 'Í 19.185 manna rannsókn fengu 5,3 af 100 áfall á ári á klópídógreli og 5,8 á magnýli. Munurinn var lítill en tölfræðilega marktækur.', r: ['klocaprie'] } },
    { id: 'magi', n: 'Magi', p: MAGI, hl: 80, lif: ['magi'], d: 8, m: 'Blæðingarhætta', med: { h: 'Sár blæða lengur', x: 'Lyfið býr ekki til sár eins og magnýl, en þegar sár er til staðar stöðvast blæðingin verr. Magasýrulyf með því fækkaði blæðingum og hafði ekki áhrif á hjartatölurnar í rannsókn.', b: 'RD 329', r: ['klocogent'] } },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.7, 0.75], hl: -80, lif: ['lifur'], m: 'Genin ráða miklu', an: { h: 'CYP2C19 er misvirkt', x: 'Afbrigði af geninu eru mishröð og misalgeng eftir ættum.', b: 'GG 159' }, med: { h: 'Hægvirkt ensím, minni vörn', x: 'Þeir sem mynda lítið af virka efninu fá fleiri áföll á lyfinu. Önnur flögulyf þurfa ekki þetta ensím.', r: ['klocpic', 'klogen', 'kloannad'] } },
  ],
  auka: [
    { id: 'blaeding', n: 'Blæðing', p: KVID, af: 1000, ley: 27, lyf: 37, hopur: CURE, rh: ['klocure'], h: 'Flögurnar loka síður sárum', x: 'Þetta var mikil blæðing. Blóðnasir, mar og lengri blæðing úr skurðum eru algengari og vægari.', b: 'RD 329', r: ['klocure'] },
    { id: 'magabl', n: 'Blæðing í maga', p: MAGI, alv: true, af: 1000, ley: 11, lyf: 29, hopur: '3.761 á klópídógreli og magnýli í hálft ár. Lyfleysuhópurinn fékk ekki magasýrulyf, hinn fékk ómeprazól.', rh: ['klocogent'], h: 'Magasýrulyf fækkaði þeim', x: 'Talan á við blæðingu, sár eða fleiður í maga eða skeifugörn. Svartar hægðir eða blóð í uppköstum þarf að skoða strax.', r: ['klocogent'] },
    { id: 'ttp', n: 'TTP', p: [0.5, 2, 0.9], alv: true, tala: 'Mjög sjaldgæft', h: 'Flögur hlaðast í smáæðar', x: 'Tilkynnt hefur verið um blóðflagnafæð með örsegum á fyrstu vikunum. Mar, fölvi og rugl eru merki um hana. Yfirlit yfir tilfellin telur orsakasambandið óvisst.', r: ['klottp'] },
  ],
  spurn: [
    { q: 'Hvers vegna þarf lifrin að koma að klópídógreli?', o: ['Taflan geymir forlyf sem ensím þarf að breyta', 'Lifrin geymir blóðflögur', 'Lyfið er of stórt fyrir þarmana', 'Lifrin býr til ADP'], x: 'Aðeins lítill hluti skammtsins verður að virka efninu.', b: 'GG 870' },
    { q: 'Hvað gerir virka efnið við P2Y12?', o: ['Myndar varanlegt tengi við cystein utan á honum', 'Sest laust í vasann og fer aftur', 'Brýtur viðtakann niður', 'Breytir honum í ADP'], x: 'Flagan nær sér því aldrei aftur.', r: ['klocys'] },
    { q: 'Hvers vegna vara áhrifin í marga daga eftir síðustu töflu?', o: ['Nýjar flögur þarf til að leysa þær gömlu af', 'Lyfið situr lengi í fitu', 'Nýrun skila því hægt', 'Lifrin geymir það'], x: 'Blóðflaga lifir 7 til 10 daga.', b: 'Gu 451' },
    { q: 'Hvað segir hægvirkt afbrigði af CYP2C19?', o: ['Minna verður til af virka efninu', 'Lyfið verður hættulegra', 'Lyfið verkar lengur', 'Ekkert, ensímið kemur ekki við sögu'], x: 'Þeir sem bera það fá fleiri áföll á lyfinu.', r: ['klocpic'] },
  ],
}

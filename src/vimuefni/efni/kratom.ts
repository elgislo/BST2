/** Kratom og 7-OH. Engir skammtar og engar notkunaraðferðir. */
import { hjarta, SMA, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Skref, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], HJ: P3 = [0.25, 3.8, 0.6], LI: P3 = [-0.8, 2.75, 0.6]

const FERD: Stod[] = [
  { id: 'tharmar', n: 'Smáþarmar', h: 'Út í blóðið', x: 'Virku efnin fara úr meltingarveginum út í blóðið. Áhrifin geta byrjað eftir 5 til 10 mínútur og varað í 4 til 6 tíma.', b: '470', r: ['bkragf'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
  { ...hjarta(), x: 'Efnin berast með blóðinu í öll líffæri.' },
  { id: 'heili', n: 'Heili', h: 'Á ópíóíðviðtaka og fleiri', x: 'Mítragynín og 7-OH setjast á ópíóíðviðtaka. Mítragynín hefur líka áhrif á noradrenalín og serótónín. Þess vegna getur kratom bæði örvað og róað.', b: '245', r: ['bkragf', 'bkrahb'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'lifur', n: 'Lifur', h: 'Lifrin brýtur efnin niður', x: 'Magn virkra efna er mjög misjafnt eftir vöru, uppruna laufanna og árstíð. Það er því aldrei vitað fyrir fram hve mikið berst til lifrarinnar.', b: '488', r: ['bkragf'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] },
  { id: 'nyru', n: 'Út aftur', h: 'Sést ekki á venjulegu prófi', x: 'Leifarnar fara út með þvagi. Venjuleg þvagpróf fyrir vímuefnum finna ekki mítragynín.', r: ['bkragf'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
]
const vidtaki = (lykill: string, vima: string): Skref => ({ t: 'Viðtakinn', g: 'mark', lykill: [['#ffc23d', lykill], ['#ffe27a', 'cAMP']], smatt: 'Raunveruleg bygging μ-ópíóíðviðtaka úr mönnum með morfíni og G-próteini, skorin í tvennt. Engin mæld bygging er til með mítragyníni eða 7-OH í viðtakanum, svo myndin sýnir morfín.', st: [
  { n: AN, h: 'Viðtaki fyrir endorfín', x: 'Líkaminn býr til eigin verkjastillandi efni, endorfín. Þau setjast á þennan viðtaka og draga úr sársauka.', b: '235' },
  { n: VIMA, h: 'Sami viðtaki og morfín notar', x: vima, r: ['bkragf', 'bkrahb'] }] })
const LOK: Skref[] = [{ t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' }]

const AHRIF: Ahrif[] = [
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Örvun eða ró', an: { h: 'Boðefnin í jafnvægi', x: 'Endorfín, noradrenalín og serótónín stilla verki, vöku og skap.', b: '234, 235' }, med: { h: 'Fer eftir magninu', x: 'Við lítið magn er kratom örvandi. Við meira magn verður fólk sljótt og syfjað. Ofskynjanir eru sjaldgæfar en hafa sést eftir mikla notkun.', r: ['bkrahb'] } },
  { id: 'verkir', n: 'Verkir', p: [-0.27, 6.95, 0.3], hl: -90, lif: ['heili'], m: 'Minni verkir', med: { h: 'Verkjastillandi eins og ópíóíði', x: 'Virkni á μ-viðtakann dregur úr verkjum. Þess vegna nota sumir kratom við langvinnum verkjum eða til að slá á fráhvörf af ópíóíðum. Það hefur ekki verið rannsakað sem lyf.', r: ['bkrahb', 'bkragf'] } },
  { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Taktur getur truflast', an: { h: 'Rólegur taktur', x: 'Hjartað slær á eigin takti.', b: '359, 360' }, med: { h: 'Kalíumgöng í hjartanu', x: 'Mítragynín virðist trufla kalíumgöng sem hjartað þarf til að endurstilla sig eftir hvert slag. Það getur valdið skyndidauða.', r: ['bkragf'] } },
]
const LANGTIMA: Ahrif[] = [
  { id: 'frahvorf', n: 'Fráhvörf', p: HOFUD, hl: 90, lif: ['heili'], m: 'Fráhvörf eins og af ópíóíðum', med: { h: 'Líkaminn venst efninu', x: 'Þeir sem nota kratom lengi geta orðið háðir því og fengið fráhvörf þegar þeir hætta.', r: ['bkragf'] } },
  { id: 'megrun', n: 'Matarlyst', p: [0.45, 2.6, 0.6], hl: 90, lif: ['magi'], m: 'Lystarleysi og svefnleysi', med: { h: 'Léttast og sofa illa', x: 'Lystarleysi, þyngdartap og svefnleysi hafa sést hjá þeim sem eru háðir kratom.', r: ['bkrahb'] } },
  { id: 'lifur', n: 'Lifur', p: LI, hl: -90, lif: ['lifur'], m: 'Gallið stíflast', med: { h: 'Lifrarskaði', x: 'Kratom hefur valdið lifrarskaða þar sem gall kemst ekki út úr lifrinni. Þá getur fólk orðið gult.', r: ['bkragf'] } },
  { id: 'gedrof', n: 'Geðrof', p: [-0.27, 6.95, 0.3], hl: -90, lif: ['heili'], m: 'Geðrof', med: { h: 'Tengt geðrofi', x: 'Geðrof hefur sést eftir notkun á kratom.', r: ['bkragf'] } },
]
const BRAD: Ahrif[] = [
  { id: 'krampi', n: 'Krampar', p: HOFUD, hl: 90, lif: ['heili'], sv: 'flogur', m: 'Krampi eða meðvitundarleysi', med: { h: 'Hringdu strax í 112', x: 'Kratom hefur verið tengt krömpum, dái og dauða. Ekki er vitað hve mikið þarf til, því magnið er svo misjafnt eftir vörum.', r: ['bkragf'] } },
  { id: 'hjarta', n: 'Hjartsláttur', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hjartsláttartruflun eða yfirlið', med: { h: 'Hjartað getur farið úr takti', x: 'Yfirlið, mikill hjartsláttur eða brjóstverkur þola enga bið. Hringdu í 112.', r: ['bkragf'] } },
  { id: 'gula', n: 'Gula', p: LI, hl: -90, lif: ['lifur'], m: 'Gul húð eða augu, dökkt þvag', med: { h: 'Merki um lifrarskaða', x: 'Leitaðu strax til læknis ef húð eða augnhvíta verður gul.', r: ['bkragf'] } },
]

const lauf: Vara = {
  id: 'kratom', n: 'Kratom', tolur: [],
  ferd: [{ id: 'munnur', n: 'Munnur', h: 'Laufin eru tuggin eða drukkin', x: 'Kratom er unnið úr laufum trés sem vex í Suðaustur-Asíu. Þau eru seld sem duft, hylki eða te. Mest er af mítragyníni í laufunum.', b: '462', r: ['bkrahb'], vegur: 'munnur', fra: 'tafla', til: 'virkt', lif: ['tunga', 'velinda'] }, ...FERD],
  skref: [{ t: 'Ferðin', g: 'ferd' }, vidtaki('Mítragynín', 'Mítragynín sest á μ-viðtakann og fleiri ópíóíðviðtaka. G-prótein losnar og fruman sendir síður boð. Það dregur úr verkjum og getur valdið vímu. Þrátt fyrir þetta hefur kratom eitt og sér ekki verið tengt öndunarbælingu.'), ...LOK],
  ahrif: AHRIF, langt: LANGTIMA, brad: BRAD,
}
const sjo: Vara = {
  id: '7oh', n: '7-OH', virkt: '7-OH', tolur: [],
  ferd: [{ id: 'munnur', n: 'Munnur', h: 'Efni úr kratom', x: '7-OH er eitt af virku efnunum í kratom. Í náttúrunni er lítið af því. Í sumum vörum hefur fundist miklu meira af því en laufin geta innihaldið, svo því hefur verið bætt út í.', b: '462', r: ['bkrahb'], vegur: 'munnur', fra: 'tafla', til: 'virkt', lif: ['tunga', 'velinda'] }, ...FERD],
  skref: [{ t: 'Ferðin', g: 'ferd' }, vidtaki('7-OH', '7-OH binst ópíóíðviðtökum mun fastar en mítragynín. Í dýratilraunum var það sterkara verkjalyf en morfín, líka þegar það var gefið um munn.'), ...LOK],
  ahrif: AHRIF, langt: LANGTIMA, brad: BRAD,
}

export const kratom: Efni = {
  id: 'kratom', n: 'Kratom', virkt: 'Mítragynín', flokkur: 'opioidar', lina: 'Lauf sem virka á ópíóíðviðtaka', leit: 'mitragyna speciosa mítragynín mitragynine 7-hydroxymitragynine 7-oh ketum', litur: '#9fc86a', stadir: [AN, VIMA, LANGT], vorur: [lauf, sjo],
  mark: { skra: 'morfin', teg: 'orvi', deyfir: true, skali: 0.72, y: 0.8, himna: 1.6, litir: ['#7fae5a', '#2f4a22', '#d6ecc4'], n: ['μ-viðtaki', [1.1, 1.3, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Morfín, ekki mítragynín', -120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  spurn: [
    { q: 'Á hvaða viðtaka verka mítragynín og 7-OH úr kratom?', o: ['Ópíóíðviðtaka', 'Nikótínviðtaka', 'GABA-B', 'CB1'], x: 'Þau setjast á sama viðtaka og morfín. Mítragynín hefur líka áhrif á noradrenalín og serótónín.', r: ['bkragf', 'bkrahb'] },
    { q: 'Hvers vegna getur kratom bæði örvað og róað?', o: ['Það virkar á fleiri en eitt boðefnakerfi', 'Það breytist í koffín í lifrinni', 'Laufin innihalda áfengi', 'Það örvar aðeins hjartað'], x: 'Við lítið magn ríkir örvun en sljóleiki við meira.', r: ['bkrahb'] },
    { q: 'Hvers vegna er erfitt að vita hve sterk kratomvara er?', o: ['Magn virkra efna er mjög misjafnt og 7-OH er stundum bætt út í', 'Kratom er alltaf hreint', 'Efnið eyðist í maganum', 'Allar vörur eru eins'], x: 'Uppruni, árstíð og vinnsla breyta magninu.', r: ['bkragf', 'bkrahb'] },
    { q: 'Hvaða líffæri hefur kratom skaðað þannig að fólk verður gult?', o: ['Lifrina', 'Nýrun', 'Lungun', 'Brisið'], x: 'Gall kemst ekki út úr lifrinni.', r: ['bkragf'] },
  ],
}

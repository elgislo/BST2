import { ENNI, MAGI, MUNN, type Aukaverkun } from '../aukaverkanir'
import type { Afbrigdi, Lyfjagogn } from '../gerd'
import { GONG, HJ, hjarta, SMA, THVAG, type Ahrif, type Stod } from '../gogn'

/** Ferðin er eins hjá lyfjunum þremur nema síðasta stöðin. */
const ferd = (sidast: Stod): Stod[] => [
  { id: 'aed', n: 'Bláæð', h: 'Beint í blóðið', x: 'Lyfið rennur í bláæð. Þannig sleppur það við meltingarveginn og fer ekki fyrst um portæð til lifrar eins og efni sem frásogast úr þörmum.', b: '396', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
  hjarta(),
  { id: 'vefir', n: 'Vefirnir', h: 'Það hittir allar frumur sem skipta sér', x: 'Krabbameinsfrumur skipta sér hratt og eru því viðkvæmar fyrir lyfinu. En frumur í rauðum beinmerg, hársekkjum og klæðningu meltingarvegar skipta sér líka hratt. Lyfið þekkir þær ekki í sundur.', b: '61, 63', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: ['beinmergur', 'magi', 'asgorn', 'dausgorn'] },
  sidast,
]
const ahrif = (serstakt: Ahrif, r: string[]): Ahrif[] => [
  { id: 'mergur', n: 'Beinmergur', p: [-0.9, 0.6, 0], hl: -90, lif: ['beinmergur'], m: 'Færri hvít blóðkorn', an: { h: 'Verksmiðja blóðsins', x: 'Rauður beinmergur býr til blóðkornin. Frumurnar þar skipta sér hratt.', b: '63, 338' }, med: { h: 'Blóðkornum fækkar', x: 'Lyfið drepur líka frumur í beinmergnum. Þá verða til færri hvít blóðkorn og hætta á sýkingum eykst.', b: 'RD 720', r } },
  { id: 'har', n: 'Hár', p: [0, 7.9, 0], hl: 90, sv: 'har', m: 'Hárlos', an: { h: 'Hárið vex', x: 'Frumur í hársekkjum skipta sér hratt.', b: 'GG 1672' }, med: { h: 'Hárið dettur af', x: 'Lyfið drepur frumurnar í hársekkjunum og hárið losnar.', b: '63' } },
  { id: 'tharmar', n: 'Meltingarvegur', p: GONG, hl: 100, lif: ['magi', ...SMA], m: 'Klæðningin skaddast', an: { h: 'Klæðning sem endurnýjast', x: 'Frumurnar sem klæða meltingarveginn skipta sér hratt.', b: 'RD 717' }, med: { h: 'Frumur í klæðningunni deyja', x: 'Lyfið drepur frumur sem klæða maga og þarma. Það veldur ógleði og uppköstum.', b: '63' } },
  { id: 'ogledi', n: 'Ógleði', p: [0.05, 6.35, -0.25], hl: 100, lif: ['heili'], sv: 'heilastofn', m: 'Uppkastaviðbragð örvast', an: { h: 'Uppkastaviðbragðið', x: 'Kjarnar í mænukylfu stýra uppköstum.', b: '248' }, med: { h: 'Fleiri en eitt boðefni', x: 'Fyrstu klukkutímana skiptir mestu serótónín sem losnar úr frumum í þörmum. Ógleði sem kemur seinna tengist frekar efninu P í heilastofni. Fleiri boðefni koma líka við sögu.', r: ['darmani'] } },
  serstakt,
]
const KRABB = '302 sjúklingar á ýmsum krabbameinslyfjum sögðu sjálfir frá. Enginn lyfleysuhópur var í rannsókninni.'
const auka = (sidast: Aukaverkun): Aukaverkun[] => [
  { id: 'har', n: 'Hárlos', p: [0, 7.8, 0.2], lyf: 68, hopur: KRABB, rh: ['vardy'], h: 'Hársekkirnir stöðvast', x: 'Frumur í hársekkjum skipta sér hratt. Lyfin hitta allar slíkar frumur.', b: 'RD 720' },
  { id: 'bragd', n: 'Breytt bragð', p: MUNN, lyf: 58, hopur: KRABB, rh: ['vardy'], h: 'Matur bragðast öðruvísi', x: 'Meira en helmingur sagði bragðskynið hafa dofnað eða breyst.', r: ['vardy'] },
  { id: 'ogledi', n: 'Ógleði', p: MAGI, lyf: 58, hopur: KRABB, rh: ['vardy'], h: 'Þarmar og heilastofn senda boð', x: 'Frumur í þörmum losa serótónín sem kveikir á uppkastaviðbragðinu. Síðar tekur efnið P í heilastofni við. Uppköst eru þó mun sjaldgæfari en áður.', b: '248', r: ['darmani', 'vardy'] },
  { id: 'threyta', n: 'Þreyta', p: [0, 3.8, 0.9], lyf: 56, hopur: KRABB, rh: ['vardy'], h: 'Oft tengd blóðleysi', x: 'Beinmergurinn myndar færri rauð blóðkorn. Þá berst minna súrefni til vefjanna.', b: '63, 338', r: ['carelle'] },
  { id: 'svefn', n: 'Svefnvandi', p: ENNI, lyf: 52, hopur: KRABB, rh: ['vardy'], h: 'Annar hver sefur illa', x: 'Áhyggjur af framtíðinni og fjölskyldunni voru líka meðal þess sem fólki fannst erfiðast.', r: ['vardy'] },
  { id: 'syking', n: 'Hiti og sýking', p: [-0.6, 0.6, 0.6], lyf: 13, alv: true, hopur: '7.449 með brjóstakrabbamein í Singapúr. Enginn lyfleysuhópur.', rh: ['lim23'], h: 'Hiti í lyfjameðferð er neyðartilvik', x: 'Lyfin fækka hvítum blóðkornum. Líkaminn ræður þá illa við sýkingu og hiti er stundum eina merkið.', b: 'RD 720', r: ['gwak', 'zimmer'] },
  sidast,
]
interface Serstakt { ut: Stod; arasin: { x: string; r: string[]; an: string }; ahrif: Ahrif; rsyking: string[]; auka: Aukaverkun }
/** Sérstaða hvers lyfs: síðasta stöðin, árásin á frumuna og það líffæri sem er viðkvæmast. */
const afbrigdi = (id: string, n: string, litur: string, s: Serstakt): Afbrigdi => ({
  id, n, efni: n, litur, ferd: ferd(s.ut), ahrif: ahrif(s.ahrif, s.rsyking), auka: auka(s.auka),
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Árásin', g: 'vefur', sena: 'Aras', horn: { fra: [0.8, 0.6, 14.5], a: [0.7, -0.35, 0] }, h: n, x: s.arasin.x, r: s.arasin.r, an: ['Áður en lyfið kemur', s.arasin.an, '58, 59'] },
    { t: 'Áhrifin', g: 'ahrif' },
    { t: 'Meðferðin', g: 'vefur', sena: 'Medferd', horn: { fra: [1.4, 0.4, 16], a: [1.6, -0.5, 0] }, hluti: 'Stjorn', leikur: true },
  ],
})
const AFBRIGDI: Afbrigdi[] = [
  afbrigdi('paklitaxel', 'Paklítaxel', '#5ff0e0', {
    ut: { id: 'ut', n: 'Lifur', h: 'Lifrin brýtur það niður', x: 'Ensímin CYP2C8 og CYP3A4 breyta paklítaxeli. Virkni þeirra er mjög misjöfn milli fólks. Því meira sem er af lyfinu í blóði, því meira fækkar hvítu blóðkornunum.', r: ['nakajima'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] },
    arasin: { x: 'Spólan fær aukaskaut. Litningarnir dreifast ójafnt og dótturfrumurnar deyja.', r: ['zasadil'], an: 'Frumuspólan er með tvö skaut. Hvor dótturfruma fær eitt eintak af hverjum litningi.' },
    ahrif: { id: 'taugar', n: 'Taugar', p: [2.9, -1.3, 0.5], hl: 40, sv: 'taugar', d: 26, m: 'Dofi í höndum og fótum', an: { h: 'Lengstu taugarnar', x: 'Símar skyntaugafrumna ná alla leið út í fingur og tær. Efni eru flutt eftir þeim á örpíplum.', r: ['klein21'] }, med: { h: 'Dofi í höndum og fótum', x: 'Paklítaxel festir örpíplurnar og truflar flutninginn eftir símunum. Lengstu símarnir verða verst úti. Þess vegna koma dofi og verkir í hendur og fætur.', r: ['klein21'] } }, rsyking: ['nakajima'],
    auka: { id: 'serstakt', n: 'Dofi', kort: 'taugar', alv: true },
  }),
  afbrigdi('cisplatin', 'Cisplatín', '#cfe2ff', {
    ut: { id: 'ut', n: 'Nýru', h: 'Nýrun safna því í sig', x: 'Cisplatín fer út um nýrun. Frumur í nærpíplunum taka það upp á leiðinni og þar verður styrkurinn um fimmfalt hærri en í blóðinu. Þess vegna geta nýrun skaðast.', r: ['miller10'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
    arasin: { x: 'Platína tengir saman púrínbasa í DNA. Viðgerð truflast og fruman fer í stýrðan frumudauða.', r: ['dasari'], an: 'DNA er heilt og fruman getur afritað það fyrir næstu skiptingu.' },
    ahrif: { id: 'nyru', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Píplur geta skaddast', an: { h: 'Nýrun sía blóðið', x: 'Píplurnar taka nýtileg efni aftur upp í blóðið og seyta öðrum út í þvagið.', b: '509' }, med: { h: 'Lyfið safnast í nærpíplum', x: 'Frumurnar þar taka lyfið upp og geta dáið. Nýrnaskaði takmarkar hve mikið er hægt að gefa.', r: ['miller10'] } }, rsyking: [],
    auka: { id: 'serstakt', n: 'Nýrnaskaði', kort: 'nyru', alv: true },
  }),
  afbrigdi('doxorubisin', 'Doxórúbisín', '#ff6a3a', {
    ut: { id: 'ut', n: 'Lifur', h: 'Lifrin breytir því', x: 'Doxórúbisín umbrotnar að mestu í lifrinni. Helsta efnið sem verður til heitir doxórúbisínól.', r: ['hilmer'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.7, lif: ['lifur'] },
    arasin: { x: 'Lyfið skemmir DNA og ýtir undir hvarfgjarnt súrefni sem skemmir frumuna enn meira.', r: ['kciuk'], an: 'DNA er heilt og fruman getur afritað það fyrir næstu skiptingu.' },
    ahrif: { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Hjartavöðvi getur skaddast', an: { h: 'Orkufrekur vöðvi', x: 'Hjartavöðvafrumur eru með stærri og fleiri hvatbera en beinagrindarvöðvi.', b: '187' }, med: { h: 'Hjartavöðvinn er viðkvæmur', x: 'Lyfið myndar hvarfgjarnt súrefni sem skemmir hvatberana. Hjartavöðvafrumur eru fullar af þeim og verða því illa úti. Hættan eykst með heildarskammtinum.', r: ['syahputra'] } }, rsyking: [],
    auka: { id: 'serstakt', n: 'Hjartaskaði', kort: 'hjarta', alv: true },
  }),
]
AFBRIGDI[0].systur = [['Dócetaxel'], 'RD 721']
AFBRIGDI[1].systur = [['Karbóplatín', 'Oxalíplatín'], 'RD 120']
AFBRIGDI[2].systur = [['Daunórúbisín', 'Pegylated liposomal doxorubicin'], 'RD 721, 131']

export const krabbalyf: Lyfjagogn = {
  ...AFBRIGDI[0], id: 'krabbalyf', n: 'Krabbameinslyf', efni: 'Paklítaxel, cisplatín, doxórúbisín', flokkur: 'krabbi', lina: 'Frumur sem skipta sér hratt', heiti: 'Krabbalyf',
  systur: [['Karbóplatín', 'Oxalíplatín', 'Dócetaxel', 'Daunórúbisín', 'Pegylated liposomal doxorubicin'], 'RD 120, 131, 721'],
  afbrigdi: AFBRIGDI,
  spurn: [
    { q: 'Af hverju missa margir hárið í krabbameinslyfjameðferð?', o: ['Frumur í hársekkjum skipta sér hratt', 'Lyfin leysa upp hárið', 'Blóðþrýstingur lækkar', 'Æxlið tekur næringu hársins'], x: 'Lyfin hitta allar frumur sem skipta sér hratt.', b: '63, 99' },
    { q: 'Af hverju eykst sýkingarhætta í krabbameinslyfjameðferð?', o: ['Beinmergurinn myndar færri hvít blóðkorn', 'Húðin þynnist', 'Lyfin innihalda bakteríur', 'Eitlarnir eru fjarlægðir'], x: 'Frumur í rauðum beinmerg skipta sér hratt.', b: '63' },
    { q: 'Af hverju eru oft notuð tvö eða fleiri krabbameinslyf saman?', o: ['Sumar æxlisfrumur þola eitt lyf en ekki annað', 'Þá þarf ekki skurðaðgerð', 'Annað lyfið er alltaf lyfleysa', 'Til að forðast allar aukaverkanir'], x: 'Eitt lyf drepur næmu frumurnar en þær þolnu fjölga sér áfram.', b: '63', r: ['dasari'] },
    { q: 'Hvar safnast cisplatín fyrir í nýrunum?', o: ['Í frumum nærpíplunnar', 'Í nýrnaskjóðunni', 'Í þvagleiðaranum', 'Í nýrnahettunum'], x: 'Styrkurinn þar verður um fimmfalt hærri en í blóðinu.', r: ['miller10'] },
    { q: 'Af hverju veldur paklítaxel dofa í höndum og fótum?', o: ['Það truflar flutning eftir lengstu taugasímunum', 'Það lokar slagæðum í fingrum', 'Það þykkir húðina', 'Það leysir upp mýelín í heila'], x: 'Efni eru flutt eftir örpíplum í símunum og lyfið festir píplurnar.', r: ['klein21'] },
    { q: 'Af hverju er hiti neyðartilvik í krabbameinslyfjameðferð?', o: ['Hvít blóðkorn eru fá og sýking getur breiðst hratt út', 'Hiti eyðir lyfinu úr blóðinu', 'Hiti sýnir að æxlið er að stækka', 'Hárið dettur þá af'], x: 'Stundum er hitinn eina merkið um sýkingu.', b: '63', r: ['gwak', 'zimmer'] },
  ],
}

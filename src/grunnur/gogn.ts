import type { Hlutur } from '../svid/Nafnaleikur'
import type { Spurn } from '../svid/Prof'
import type { Plan } from './Snid'

type P3 = [number, number, number]
/* ---------- Skipulagsstigin ---------- */
export const STIG: { n: string; h: string; x: string; b: string; l: string }[] = [
  { n: 'Efni', h: 'Frumeindir og sameindir', x: 'Frumeindir á borð við kolefni, vetni, súrefni og köfnunarefni mynda um 96% líkamsþyngdar og tengjast í lífsameindir eins og vatn, glúkósa og DNA.', b: 'Al 44; 2', l: 'DNA og vatn' },
  { n: 'Fruma', h: 'Minnsta lifandi einingin', x: 'Fruman er grunneining lífs, byggingar og starfsemi. Hér er slétt vöðvafruma sem dregst hægt og seigt saman.', b: 'Gu 3, 91; Al 16', l: 'Slétt vöðvafruma' },
  { n: 'Vefur', h: 'Frumur sem vinna saman', x: 'Frumur og millifrumuefni raðast í fjóra meginvefi: þekjuvef, stoðvef, vöðvavef og taugavef.', b: 'Al 688', l: 'Sléttur vöðvavefur' },
  { n: 'Líffæri', h: 'Tveir eða fleiri vefir', x: 'Ólíkir vefir mynda saman líffæri með ákveðið hlutverk. Maginn sameinar þekju, bandvef, slétta vöðva og taugar.', b: 'Al 704; Gr 311', l: 'Magi' },
  { n: 'Líffærakerfi', h: 'Líffæri með sama verkefni', x: 'Líffæri sem sinna sameiginlegu hlutverki mynda kerfi, svo sem meltingarkerfið sem tekur upp næringu handa utanfrumuvökvanum.', b: 'Gu 5, 6; Gr 12', l: 'Meltingarkerfið' },
  { n: 'Lífvera', h: 'Öll kerfin saman', x: 'Öll kerfin vinna saman að samvægi svo frumurnar fái súrefni, næringu og rétt hitastig. Bregðist eitt finna hin fyrir því.', b: 'Gu 3–6', l: 'Maður' },
]
/** Kynningin: líffærin sem halda utanfrumuvökvanum stöðugum og það sem hvert þeirra leggur til. */
export const HEILD: { id: string; net: string[]; n: string; la: string; x: string; b: string }[] = [
  { id: 'heili', net: ['heili'], n: 'Heilinn', la: 'Encephalon', x: 'Fær boð frá nemum um ástand líkamans og umhverfið, ákveður viðbrögðin og sendir skipun til baka. Án hans vissu líffærin ekki hvenær þau ættu að bregðast við.', b: 'Gu 5' },
  { id: 'lungu', net: ['lungu'], n: 'Lungun', la: 'Pulmones', x: 'Hver umferð blóðsins fer um lungun. Þar tekur það upp súrefnið sem frumurnar brenna og losar sig við koltvísýringinn sem verður til við brunann.', b: 'Gu 5' },
  { id: 'hjarta', net: ['hjarta'], n: 'Hjartað', la: 'Cor', x: 'Dælir öllu blóðinu einn hring á um það bil mínútu í hvíld og hraðar við áreynslu. Þannig fá allar frumur sama vökvann, líka þær sem eru langt frá lungum og þörmum.', b: 'Gu 4, 5' },
  { id: 'lifur', net: ['lifur'], n: 'Lifrin', la: 'Hepar', x: 'Frumurnar geta ekki notað alla næringu eins og hún kemur úr þörmunum. Lifrin breytir henni í nothæft form og eyðir um leið úrgangi og eiturefnum.', b: 'Gu 5' },
  { id: 'magi', net: ['velinda', 'magi', 'skeifugorn', 'asgorn', 'dausgorn', 'botnristill', 'risristill', 'thverristill', 'fallristill', 'bugaristill', 'endatharmur'], n: 'Meltingarvegurinn', la: 'Canalis alimentarius', x: 'Hér fara sykrur, fitusýrur og amínósýrur úr matnum yfir í blóðið, svo frumurnar fái orku og byggingarefni. Það sem meltist ekki fer út með hægðum.', b: 'Gu 5' },
  { id: 'nyru', net: ['nyru'], n: 'Nýrun', la: 'Renes', x: 'Sía blóðið og skila út með þvagi úrgangi frumnanna og því vatni og þeim jónum sem eru umfram. Annars safnaðist þetta fyrir í vökvanum í kringum frumurnar.', b: 'Gu 5' },
  { id: 'hud', net: [], n: 'Húðin', la: 'Cutis', x: 'Mörkin á milli líkamans og umheimsins. Hún hlífir því sem er undir, tekur þátt í að stilla hitann og finnur fyrir snertingu.', b: 'Gu 5, 6' },
]
export const LIFMERKI: [string, string][] = [['Efnaskipti', 'Öll efnahvörf líkamans, bæði niðurbrot og nýmyndun.'], ['Viðbragðshæfni', 'Að skynja breytingu og bregðast við henni.'], ['Hreyfing', 'Allt frá hlaupum niður í flutning innan frumu.'], ['Vöxtur', 'Frumur stækka eða þeim fjölgar.'], ['Sérhæfing', 'Ósérhæfð fruma fær ákveðið hlutverk.'], ['Æxlun', 'Nýjar frumur eða nýr einstaklingur.']]

/* ---------- Áttir ---------- */
export interface Dami { a: string; b: string; x: string }
export interface Par { id: string; n: string; a: string; b: string; ax: P3; horn: 'framan' | 'hlid' | 'hond' | 'brjost'; x: string; bb: string; d: Dami[] }
export const PUNKTAR: Record<string, { n: string; p: P3 }> = { bringubein: { n: 'Bringubein', p: [0, 3.9, 1.18] }, olnbogi: { n: 'Olnbogi', p: [-2.2, 2.35, -0.25] }, ulnlidur: { n: 'Úlnliður', p: [-2.62, -0.2, 0.15] }, hne: { n: 'Hné', p: [-0.95, -4.6, 0.05] }, okkli: { n: 'Ökkli', p: [-0.88, -8.45, -0.45] }, oxl: { n: 'Öxl', p: [-1.85, 4.55, -0.2] }, hryggur: { n: 'Hryggsúla', p: [0, 2.6, -0.5] }, rif: { n: 'Rif', p: [-1.28, 3.5, 0.3] }, enni: { n: 'Enni', p: [0, 7.25, 0.85] }, munnur: { n: 'Munnur', p: [0, 6.02, 0.95] }, hud: { n: 'Húð', p: [-1.0, 3.6, 1.2] } }
export const POR: Par[] = [
  { id: 'si', n: 'Upp, niður', a: 'Superior', b: 'Inferior', ax: [0, 1, 0], horn: 'framan', x: 'Superior er ofar, nær höfðinu, en inferior er neðar. Cranial þýðir nær höfði og caudal nær rófubeini.', bb: 'Gr 3, 4', d: [{ a: 'hjarta', b: 'lifur', x: 'Hjartað er superiort við lifrina.' }, { a: 'augu', b: 'munnur', x: 'Augun eru superiort við munninn.' }, { a: 'magi', b: 'lungu', x: 'Maginn er inferiort við lungun.' }] },
  { id: 'ap', n: 'Fram, aftur', a: 'Anterior', b: 'Posterior', ax: [0, 0, 1], horn: 'hlid', x: 'Anterior (ventral) er framar og posterior (dorsal) aftar, miðað við fram- og bakhlið líkamans.', bb: 'Gr 3, 4', d: [{ a: 'bringubein', b: 'hjarta', x: 'Bringubeinið er anteriort við hjartað.' }, { a: 'velinda', b: 'barki', x: 'Vélindað er posteriort við barkann.' }, { a: 'heili', b: 'enni', x: 'Heilinn er posteriort við ennið.' }, { a: 'hryggur', b: 'hjarta', x: 'Hryggsúlan er dorsalt við hjartað.' }] },
  { id: 'ml', n: 'Miðja, hlið', a: 'Medial', b: 'Lateral', ax: [1, 0, 0], horn: 'brjost', x: 'Medial er nær miðlínu líkamans en lateral fjær henni.', bb: 'Gr 3, 4', d: [{ a: 'hjarta', b: 'lungu', x: 'Hjartað er medialt við lungun og lungun lateralt við hjartað.' }, { a: 'nyru', b: 'hryggur', x: 'Nýrun eru lateralt við hryggsúluna.' }] },
  { id: 'pd', n: 'Nær, fjær', a: 'Proximal', b: 'Distal', ax: [0.12, 1, 0], horn: 'hond', x: 'Notað einkum um útlimi: proximal er nær upptökum eða bolnum en distal fjær þeim.', bb: 'Gr 3, 4', d: [{ a: 'olnbogi', b: 'ulnlidur', x: 'Olnboginn er proximalt við úlnliðinn.' }, { a: 'ulnlidur', b: 'olnbogi', x: 'Úlnliðurinn er distalt við olnbogann.' }, { a: 'hne', b: 'okkli', x: 'Hnéð er proximalt við ökklann.' }] },
  { id: 'sd', n: 'Grunnt, djúpt', a: 'Superficial', b: 'Deep', ax: [0, 0, 1], horn: 'hlid', x: 'Superficial er nær yfirborði líkamans (utan djúpfellu), en deep (profundus) er dýpra inni.', bb: 'Gr 4', d: [{ a: 'rif', b: 'lungu', x: 'Rifin eru superficialt við lungun.' }, { a: 'hjarta', b: 'bringubein', x: 'Hjartað er dýpra en bringubeinið.' }] },
  { id: 'ic', n: 'Sömu megin', a: 'Ipsilateral', b: 'Contralateral', ax: [1, 0, 0], horn: 'framan', x: 'Ipsilateral er sömu megin í líkamanum, contralateral hinum megin. Intermedius er mitt á milli.', bb: '12', d: [{ a: 'gallbladra', b: 'risristill', x: 'Gallblaðra og risristill eru ipsilateral, bæði hægra megin.' }, { a: 'risristill', b: 'fallristill', x: 'Risristill og fallristill eru contralateral.' }, { a: 'thverristill', b: 'fallristill', x: 'Þverristillinn liggur mitt á milli risristils og fallristils.' }] },
  { id: 'ds', n: 'Hægri, vinstri', a: 'Dexter', b: 'Sinister', ax: [-1, 0, 0], horn: 'framan', x: 'Dexter er hægri og sinister vinstri, alltaf miðað við sjúklinginn í anatómískri stöðu (hægri hlið hans er því vinstra megin á mynd).', bb: 'Gr 3, 4', d: [{ a: 'lifur', b: 'milta', x: 'Lifrin er að mestu hægra megin, miltað er vinstra megin.' }] },
]
export const STODUR: { id: 'stand' | 'supine' | 'prone'; n: string; h: string; x: string }[] = [
  { id: 'stand', n: 'Anatómísk', h: 'Viðmið allra staðarheita', x: 'Upprétt staða, andlit og augu beint fram, fætur flatir og samsíða. Handleggir niður með hliðum og lófarnir snúa fram.' },
  { id: 'supine', n: 'Supine', h: 'Liggur á baki', x: 'Andlitið snýr upp.' }, { id: 'prone', n: 'Prone', h: 'Liggur á grúfu', x: 'Andlitið snýr niður.' },
]
/** Áttaleikur: a er ___ við b. */
export const ATTASPURN: { par: number; a: string; b: string; q: string; o: string[]; x: string }[] = [
  { par: 3, a: 'ulnlidur', b: 'olnbogi', q: 'Úlnliðurinn er ___ við olnbogann', o: ['distalt', 'proximalt', 'medialt', 'superficialt'], x: 'Á leiðinni frá bolnum kemur olnboginn á undan úlnliðnum.' },
  { par: 3, a: 'hne', b: 'okkli', q: 'Hnéð er ___ við ökklann', o: ['proximalt', 'distalt', 'inferiort', 'ventralt'], x: 'Á leiðinni frá bolnum kemur hnéð á undan ökklanum.' },
  { par: 0, a: 'augu', b: 'munnur', q: 'Augun eru ___ við munninn', o: ['superiort', 'inferiort', 'posteriort', 'distalt'], x: 'Augun eru ofar en munnurinn.' },
  { par: 2, a: 'hjarta', b: 'lungu', q: 'Hjartað er ___ við lungun', o: ['medialt', 'lateralt', 'distalt', 'superficialt'], x: 'Miðað við lungun er hjartað nær miðlínu.' },
  { par: 1, a: 'bringubein', b: 'hjarta', q: 'Bringubeinið er ___ við hjartað', o: ['anteriort', 'posteriort', 'dorsalt', 'inferiort'], x: 'Bringubeinið er framan við hjartað.' },
  { par: 1, a: 'heili', b: 'enni', q: 'Heilinn er ___ við ennið', o: ['posteriort', 'anteriort', 'ventralt', 'lateralt'], x: 'Heilinn er aftan við ennið.' },
  { par: 1, a: 'velinda', b: 'barki', q: 'Vélindað er ___ við barkann', o: ['posteriort', 'anteriort', 'lateralt', 'superiort'], x: 'Vélindað liggur aftan við barkann.' },
  { par: 1, a: 'hryggur', b: 'hjarta', q: 'Hryggsúlan er ___ við hjartað', o: ['dorsalt', 'ventralt', 'lateralt', 'superficialt'], x: 'Dorsal þýðir nær bakinu.' },
  { par: 4, a: 'rif', b: 'lungu', q: 'Rifin eru ___ við lungun', o: ['superficialt', 'dýpra', 'inferiort', 'distalt'], x: 'Rifin eru nær yfirborðinu en lungun.' },
  { par: 5, a: 'risristill', b: 'fallristill', q: 'Risristill og fallristill eru', o: ['contralateral', 'ipsilateral', 'proximal', 'anterior'], x: 'Þeir eru hvor sínum megin í kviðnum.' },
  { par: 5, a: 'gallbladra', b: 'risristill', q: 'Gallblaðra og risristill eru', o: ['ipsilateral', 'contralateral', 'distal', 'posterior'], x: 'Hvort tveggja er hægra megin.' },
  { par: 2, a: 'nyru', b: 'hryggur', q: 'Nýrun eru ___ við hryggsúluna', o: ['lateralt', 'medialt', 'superiort', 'proximalt'], x: 'Nýrun eru sitt hvorum megin við hrygginn, fjær miðlínu.' },
]

/* ---------- Svæði ---------- */
export const SVAEDI: Hlutur[] = [
  { id: 'caput', n: 'Caput', x: 'Höfuðið. Skiptist í höfuðkúpu og andlit.', b: '10, 11' }, { id: 'cervix', n: 'Cervix', x: 'Hálsinn. Heldur höfðinu uppi og tengir það við bolinn.', b: '10, 11' }, { id: 'thorax', n: 'Thorax', x: 'Brjóstkassinn, efsti hluti bolsins.', b: '10, 11' }, { id: 'abdomen', n: 'Abdomen', x: 'Kviðurinn, miðhluti bolsins.', b: '10, 11' }, { id: 'pelvis', n: 'Pelvis', x: 'Grindin, neðsti hluti bolsins.', b: '10, 11' }, { id: 'dorsum', n: 'Dorsum', x: 'Bakið.', b: '10, 11' },
  { id: 'axilla', n: 'Axilla', x: 'Holhöndin, þar sem handleggurinn mætir bolnum.', b: '10, 11' }, { id: 'brachium', n: 'Brachium', x: 'Upphandleggurinn, frá öxl að olnboga.', b: '10, 11' }, { id: 'antebrachium', n: 'Antebrachium', x: 'Framhandleggurinn, frá olnboga að úlnlið.', b: '10, 11' }, { id: 'manus', n: 'Manus', x: 'Höndin.', b: '10, 11' },
  { id: 'femur', n: 'Femur', x: 'Lærið, frá mjöðm að hné. Lærleggurinn ber sama nafn.', b: '10, 11' }, { id: 'crus', n: 'Crus', x: 'Leggurinn, frá hné að ökkla.', b: '10, 11' }, { id: 'pes', n: 'Pes', x: 'Fóturinn, neðan við ökkla.', b: '10, 11' },
]
export const ISL: Record<string, string> = { caput: 'Höfuð', cervix: 'Háls', thorax: 'Brjóst', abdomen: 'Kviður', pelvis: 'Grind', dorsum: 'Bak', axilla: 'Holhönd', brachium: 'Upphandleggur', antebrachium: 'Framhandleggur', manus: 'Hönd', femur: 'Læri', crus: 'Leggur', pes: 'Fótur' }

/* ---------- Snið ---------- */
export const SNID: { id: Plan; n: string; h: string; x: string; st: [string, number][] }[] = [
  { id: 'sag', n: 'Sagittal', h: 'Hægri og vinstri hluti', x: 'Lóðrétt snið fram og aftur. Í miðlínu heitir það midsagittal og helmingarnir verða jafnir. Utan við miðlínu heitir það parasagittal.', st: [['Midsagittal', 0], ['Parasagittal', 0.6]] },
  { id: 'fro', n: 'Frontal', h: 'Framhluti og afturhluti', x: 'Lóðrétt snið þvert á líkamann. Það heitir líka coronal.', st: [['Þarmar', 0.62], ['Hjarta', 0.25], ['Nýru', -0.05]] },
  { id: 'tra', n: 'Transverse', h: 'Efri og neðri hluti', x: 'Lárétt snið, eins og brauðsneið, líka kallað þversnið. Séð neðan frá snýr framhliðin upp og vinstri hlið sjúklings er hægra megin.', st: [['Heili', 7.15], ['Hjarta', 3.75], ['Lifur', 2.75], ['Nýru', 1.75]] },
  { id: 'obl', n: 'Oblique', h: 'Á ská', x: 'Skásnið. Planið hallar og fylgir hvorki láréttum né lóðréttum línum.', st: [] },
]
export const SNIDLEIKUR: { p: Plan; c: number; hvar: string }[] = [{ p: 'tra', c: 3.75, hvar: 'í gegnum brjósthol' }, { p: 'sag', c: 0, hvar: 'í miðlínu' }, { p: 'fro', c: 0.25, hvar: 'í gegnum hjartað' }, { p: 'tra', c: 7.1, hvar: 'í gegnum höfuð' }, { p: 'tra', c: -3, hvar: 'í gegnum læri' }, { p: 'sag', c: 0.62, hvar: 'vinstra megin við miðlínu' }, { p: 'tra', c: 2.0, hvar: 'í gegnum efri hluta kviðar' }, { p: 'fro', c: -0.1, hvar: 'í gegnum nýrun' }]

/* ---------- Hol ---------- */
export type Hol = 'kupuhol' | 'maenugong' | 'brjosthol' | 'fleidruhol' | 'gollurshus' | 'midmaeti' | 'thind' | 'kvidarhol' | 'grindarhol'
export const HOL: { id: Hol; n: string; h: string; x: string; b: string; c: string; l: string[] }[] = [
  { id: 'kupuhol', n: 'Kúpuhol', h: 'Cavitas cranii', x: 'Höfuðkúpubeinin mynda verndandi hol um heilann og upptök heilatauganna.', b: 'Gr 12, 866', c: '#8fb0ff', l: ['heili'] },
  { id: 'maenugong', n: 'Mænugöng', h: 'Canalis vertebralis', x: 'Göng gegnum hryggjarliðina sem hýsa og vernda mænuna.', b: 'Gr 32, 106', c: '#ffd45a', l: ['maena'] },
  { id: 'brjosthol', n: 'Brjósthol', h: 'Cavitas thoracis', x: 'Nær frá efra brjóstkassaopi að þind. Skiptist í tvö fleiðruhol utan um lungun og miðmæti á milli þeirra.', b: 'Gr 127, 128', c: '#ff9a7a', l: ['lungu', 'hjarta', 'hostarkirtill', 'barki', 'velinda'] },
  { id: 'fleidruhol', n: 'Fleiðruhol', h: 'Eitt utan um hvort lunga', x: 'Tvöföld fleiðra klæðir brjóstvegginn (veggfleiðra) og lungað (innri fleiðra) með þunnu vökvalagi á milli.', b: 'Gr 128, 163', c: '#ffa8b4', l: ['lungu'] },
  { id: 'gollurshus', n: 'Gollurshús', h: 'Utan um hjartað', x: 'Liggur í miðju miðmætinu. Tvöföld háluhimna og trefjahylki umlykja hjartað svo það hreyfist án núnings.', b: 'Gr 128, 182', c: '#ff5a5a', l: ['hjarta'] },
  { id: 'midmaeti', n: 'Miðmæti', h: 'Mediastinum', x: 'Miðsvæðið milli fleiðruholanna tveggja, frá bringubeini að hrygg. Þar eru hjarta, hóstarkirtill, barki, vélinda og stóru æðarnar.', b: 'Gr 128, 182', c: '#ffb45a', l: ['hjarta', 'velinda', 'barki', 'osaed', 'holaedar', 'hostarkirtill'] },
  { id: 'thind', n: 'Þind', h: 'Skilur holin að', x: 'Hvelfdur vöðvi og sinaplatta sem lokar neðra opi brjóstholsins, skilur það frá kviðarholi og er aðalvöðvi öndunar.', b: 'Gr 127, 258; Gu 465', c: '#e0484a', l: ['thind'] },
  { id: 'kvidarhol', n: 'Kviðarhol', h: 'Cavitas abdominis', x: 'Nær frá þind niður að grindaropi og hýsir megnið af meltingarfærum, milta og nýrum. Lífhimna klæðir veggina og mörg líffæranna.', b: 'Gr 256, 277, 303', c: '#7fe0a0', l: ['magi', 'milta', 'lifur', 'gallbladra', 'asgorn', 'dausgorn', 'skeifugorn', 'risristill', 'thverristill', 'fallristill', 'botnristill'] },
  { id: 'grindarhol', n: 'Grindarhol', h: 'Cavitas pelvis', x: 'Framhald kviðarholsins niður að grindarbotnsvöðvunum. Þar eru endaþarmur, þvagblaðra og innri æxlunarfæri.', b: 'Gr 277, 424, 429', c: '#c79aff', l: ['thvagbladra', 'endatharmur', 'bugaristill'] },
]
export const HOLLEIKUR: { l: string; n: string; r: Hol[]; x: string }[] = [
  { l: 'thvagbladra', n: 'Þvagblaðran', r: ['grindarhol'], x: 'Þvagblaðran er í grindarholi.' }, { l: 'magi', n: 'Maginn', r: ['kvidarhol'], x: 'Maginn er í kviðarholi, neðan við þind.' }, { l: 'hjarta', n: 'Hjartað', r: ['brjosthol', 'gollurshus', 'midmaeti'], x: 'Hjartað er í brjóstholi. Nánar tiltekið í gollurshúsinu í miðmætinu.' }, { l: 'heili', n: 'Heilinn', r: ['kupuhol'], x: 'Heilinn er í kúpuholi.' }, { l: 'maena', n: 'Mænan', r: ['maenugong'], x: 'Mænan er í mænugöngum.' },
  { l: 'lungu', n: 'Lungun', r: ['brjosthol', 'fleidruhol'], x: 'Lungun eru í brjóstholi, hvort í sínu fleiðruholi.' }, { l: 'milta', n: 'Miltað', r: ['kvidarhol'], x: 'Miltað er í kviðarholi, vinstra megin.' }, { l: 'lifur', n: 'Lifrin', r: ['kvidarhol'], x: 'Lifrin er í kviðarholi, að mestu hægra megin.' }, { l: 'hostarkirtill', n: 'Hóstarkirtillinn', r: ['brjosthol', 'midmaeti'], x: 'Hóstarkirtillinn er í brjóstholi, í miðmætinu.' }, { l: 'endatharmur', n: 'Endaþarmurinn', r: ['grindarhol'], x: 'Síðasti hluti digurgirnis er í grindarholi.' },
]
/** Níu kviðarsvæði. Lína og dálkur í rúðuneti. */
export const NIU: { n: string; h: string }[] = [{ n: 'Right hypochondriac', h: 'Undir rifjum hægra megin' }, { n: 'Epigastric', h: 'Ofan við nafla' }, { n: 'Left hypochondriac', h: 'Undir rifjum vinstra megin' }, { n: 'Right lumbar', h: 'Hægri síða' }, { n: 'Naflasvæði', h: 'Umbilical' }, { n: 'Left lumbar', h: 'Vinstri síða' }, { n: 'Nárasvæði, hægra', h: 'Right inguinal' }, { n: 'Hypogastric', h: 'Neðan við nafla' }, { n: 'Nárasvæði, vinstra', h: 'Left inguinal' }]
export const FJORIR: { n: string; h: string }[] = [{ n: 'RUQ', h: 'Hægri efri fjórðungur' }, { n: 'LUQ', h: 'Vinstri efri fjórðungur' }, { n: 'RLQ', h: 'Hægri neðri fjórðungur' }, { n: 'LLQ', h: 'Vinstri neðri fjórðungur' }]

/* ---------- Öldrun ---------- */
export const ALDUR: { a: number; n: string; h: string; x: string; b: string; r?: string[]; l: string[] }[] = [
  { a: 10, n: 'Kynþroski', h: 'Hormónin fara af stað', x: 'Kynþroski byrjar oft um tíu ára aldur. Hóstarkirtillinn er stærstur í barnæsku og rýrnar eftir það.', b: '327, 557', l: ['hostarkirtill', 'eistu'] },
  { a: 30, n: 'Vöðvar', h: 'Rýrnun byrjar', x: 'Vöðvar verða smám saman minni hluti af líkamsþyngdinni eftir þrítugt, en vöðvamassinn sjálfur minnkar ekki að ráði fyrr en undir fimmtugt. Tortora segir að um 10% tapist frá þrítugu til fimmtugs. Bandvefur og fita koma í staðinn. Hreyfing hægir á þessu.', b: '189', r: ['janssen00'], l: ['vodvar'] },
  { a: 40, n: 'Húð og nýru', h: 'Flestar breytingar í húð byrja', x: 'Kollageni fækkar og það stífnar, teygjuþræðir slappast og hrukkur myndast. Blóðflæði um nýrun byrjar að minnka.', b: '104, 518', l: ['hud', 'nyru'] },
  { a: 50, n: 'Tíðahvörf', h: 'Eggbúin klárast', x: 'Blæðingar hætta að meðaltali um 51 árs, oftast á milli 45 og 55 ára. Þá eru eggbúin að klárast, estrógen lækkar og beintap verður hraðara. Tortora segir að eggbúin klárist á milli 40 og 50 ára.', b: '149, 557', r: ['zhu18'], l: ['bein'] },
  { a: 55, n: 'Testósterón', h: 'Hægfara breyting hjá körlum', x: 'Testósterón er mest um tvítugt og hefur lækkað dálítið um fertugt. Eftir það helst heildarmagnið nokkuð jafnt hjá hraustum körlum, en meira af því binst próteini í blóði svo minna er laust. Tortora segir að það fari að minnka um 55 ára. Vöðvastyrkur dvínar og lífvænlegum sáðfrumum fækkar. Karlar eru samt oft frjóir fram á níræðisaldur.', b: '558', r: ['kelsey14', 'marriott21'], l: ['eistu', 'vodvar'] },
  { a: 70, n: 'Hjarta og lungu', h: 'Allt verður stífara', x: 'Ósæðin stífnar, útfall hjartans minnkar og slagbilsþrýstingur hækkar. Lungu og brjóstveggur stífna líka og lífsrýmd getur minnkað um allt að 35%.', b: '400, 449', l: ['hjarta', 'osaed', 'lungu'] },
  { a: 80, n: 'Efri ár', h: 'Minni varasjóður', x: 'Heilinn vegur um 7% minna og taugamótum hefur fækkað. Ónæmiskerfið svarar bóluefnum verr og sýkingar verða tíðari.', b: '261, 422', l: ['heili', 'hostarkirtill', 'nyru'] },
]
const bil = (p: [number, number][], a: number) => { if (a <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (a <= p[i][0]) return p[i - 1][1] + ((p[i][1] - p[i - 1][1]) * (a - p[i - 1][0])) / (p[i][0] - p[i - 1][0]); return p[p.length - 1][1] }
/** Tölurnar eru úr bókinni á hnútunum en bein lína á milli. */
export const GILDI = { vodvar: (a: number) => bil([[30, 1], [50, 0.9], [80, 0.5]], a), nyrnaflaedi: (a: number) => bil([[40, 1], [70, 0.5]], a), nyrnathyngd: (a: number) => bil([[20, 260], [80, 200]], a), lifsrymd: (a: number) => bil([[25, 1], [70, 0.65]], a), heili: (a: number) => bil([[20, 1], [80, 0.93]], a), hostarkirtill: (a: number) => bil([[10, 1], [80, 0.35]], a) }

/* ---------- Prófið ---------- */
export const SPURN: Spurn[] = [
  { q: 'Þú byrjar á atómum og þysjar út. Í hvaða röð birtast skipulagsstigin?', o: ['Efni, fruma, vefur, líffæri, líffærakerfi, lífvera', 'Fruma, efni, vefur, líffæri, lífvera, líffærakerfi', 'Vefur, fruma, efni, líffæri, líffærakerfi, lífvera', 'Efni, vefur, fruma, líffærakerfi, líffæri, lífvera'], x: 'Hvert stig byggir ofan á því sem er fyrir neðan, frá sameindum upp í alla lífveruna.', b: 'Gu 3; Al 688; 2, 3' },
  { q: 'Þér er heitt og svitakirtlar fara í gang. Hvaða hlutverk hafa þeir í afturvirka kerfinu?', o: ['Svarinn', 'Neminn', 'Stjórnstöðin', 'Utanfrumuvökvinn'], x: 'Undirstúkan skynjar hækkaðan hita og sendir boð til svitakirtlanna (svaranna) sem kæla líkamann.', b: 'Gu 870, 872; 7, 8' },
  { q: 'Hvað af þessu er jákvæð afturvirkni?', o: ['Fæðing', 'Stjórn líkamshita', 'Stjórn blóðsykurs', 'Stjórn blóðþrýstings'], x: 'Samdrættir legsins toga í leghálsinn og auka oxýtósínlosun sem eykur samdrættina enn frekar þar til barnið fæðist.', b: 'Gu 8, 9, 905' },
  { q: 'Hvað er innra umhverfi líkamans?', o: ['Utanfrumuvökvinn sem umlykur frumurnar', 'Vökvinn inni í frumunum', 'Innihald meltingarvegarins', 'Loftið í lungunum'], x: 'Samvægi (homeostasis) snýst um að halda utanfrumuvökvanum nær stöðugum.', b: 'Gu 4, 5' },
  { q: 'Lóðréttur skurður skilur hægra eyrað frá því vinstra. Hvaða snið er það?', o: ['Sagittal', 'Frontal', 'Transverse', 'Oblique'], x: 'Miðlínu-sagittalsnið skiptir líkamanum í jafnan hægri og vinstri helming.', b: 'Gr 4' },
  { q: 'Skurður skilur höfuðið frá bolnum hjá standandi manni. Hvaða snið er það?', o: ['Transverse', 'Sagittal', 'Frontal', 'Midsagittal'], x: 'Lárétt (transverse/axial) snið skiptir í efri og neðri hluta.', b: 'Gr 4' },
  { q: 'Hvar er miðmætið?', o: ['Á milli lungnanna, frá bringubeini að hrygg', 'Í grindarholinu', 'Utan um heilann', 'Neðan við þind'], x: 'Þar eru hjarta, gollurshús, vélinda, barki, hóstarkirtill og stórar æðar.', b: 'Gr 128, 182' },
  { q: 'Hvað þýðir supine?', o: ['Liggur á baki', 'Liggur á grúfu', 'Stendur upprétt', 'Liggur á hlið'], x: 'Supine er baklega (t.d. í röntgenmyndatöku) en prone er magalega.', b: 'Gr 10; 10' },
  { q: 'Í hvaða holi er mænan?', o: ['Mænugöngum', 'Kúpuholi', 'Brjóstholi', 'Grindarholi'], x: 'Heilinn er í kúpuholi og mænan í mænugöngum hryggsúlunnar.', b: 'Gr 32, 106' },
  { q: 'Hvað skilur brjósthol frá kviðarholi?', o: ['Þindin', 'Miðmætið', 'Lífhimnan', 'Fleiðran'], x: 'Þindin lokar neðra opi brjóstholsins og dregst niður við innöndun.', b: 'Gr 127, 258' },
  { q: 'Hvaða himna klæðir kviðarholið?', o: ['Lífhimna', 'Fleiðra', 'Gollurshús', 'Slímhúð'], x: 'Fleiðran klæðir fleiðruholin og gollurshús umlykur hjartað.', b: 'Gr 163, 260, 303' },
  { q: 'Í hvaða fjórðungi er verkur vegna botnlangabólgu?', o: ['RLQ, hægri neðri', 'LUQ, vinstri efri', 'RUQ, hægri efri', 'LLQ, vinstri neðri'], x: 'Botnlanginn hangir á botnristlinum, neðst hægra megin í kviðnum.', b: 'Gr 277; 18, 477' },
  { q: 'Á hvaða aldri fer húðin að eldast að ráði?', o: ['Um fertugt', 'Um tvítugt', 'Um sextugt', 'Við kynþroska'], x: 'Mest breytast prótein leðurhúðarinnar.', b: '104' },
  { q: 'Af hverju mælist slagbilsþrýstingur oft hærri hjá eldra fólki?', o: ['Ósæðin er orðin stífari', 'Útfall hjartans eykst', 'Hámarkspúls hækkar', 'Æðarnar verða teygjanlegri'], x: 'Stífari ósæð tekur verr við þrýstibylgjunni og slagbilsþrýstingurinn hækkar.', b: 'Gu 168; 400' },
  { q: 'Hvað er antebrachium?', o: ['Framhandleggur', 'Upphandleggur', 'Holhönd', 'Hönd'], x: 'Brachium er upphandleggurinn og ante þýðir fyrir framan.', b: '10, 11' },
  { q: 'Hver er munurinn á líffærafræði og lífeðlisfræði?', o: ['Líffærafræði fjallar um byggingu, lífeðlisfræði um starfsemi', 'Líffærafræði fjallar um starfsemi, lífeðlisfræði um byggingu', 'Líffærafræði fjallar um sjúkdóma, lífeðlisfræði um lyf', 'Þetta er sama fræðigreinin'], x: 'Líffærafræði lýsir byggingu líkamans en lífeðlisfræði skýrir eðlis- og efnafræðilega starfsemi hans.', b: 'Gr 2; Gu 3' },
]

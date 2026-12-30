import type { Sjonarhorn } from './HjartaSena'
export type Ham = 'flaedi' | 'rafbod' | 'hringur' | 'hlutar' | 'prof'

export const NOFN: Record<string, { nafn: string; latina?: string; x: string; b: string }> = {
  sleglaveggur: { nafn: 'Veggur hvolfanna', latina: 'myocardium ventriculorum', x: 'Vinstra hvolf þarf yfir 80 mmHg til að koma blóði út í ósæð. Hægra hvolf þarf aðeins um 8 mmHg til að senda það til lungna. Þess vegna er vöðvinn vinstra megin miklu þykkari.', b: 'Gu 106; Gr 190' },
  hgattveggur: { nafn: 'Veggur hægri gáttar', latina: 'atrium dextrum', x: 'Gáttirnar eru aðeins hjálpardælur. Mest af blóðinu rennur sjálft niður í hvolfin, svo þunnur veggur dugar.', b: 'Gu 105; Gr 190' },
  vgattveggur: { nafn: 'Veggur vinstri gáttar', latina: 'atrium sinistrum', x: 'Þunnur veggur eins og hægra megin, því gáttin ýtir blóðinu stutta leið. Framan á henni er útbungun sem heitir gáttareyra.', b: 'Gu 105; Gr 190, 194' },
  hgatt: { nafn: 'Hægri gátt', latina: 'atrium dextrum', x: 'Hér endar ferð blóðsins um líkamann. Efri og neðri holæð skila súrefnissnauðu blóði hingað og kransstokkurinn skilar blóði úr hjartavöðvanum sjálfum.', b: 'Gr 191' },
  vgatt: { nafn: 'Vinstri gátt', latina: 'atrium sinistrum', x: 'Hér lendir blóðið þegar það kemur úr lungunum, súrefnisríkt, um fjórar lungnabláæðar. Gáttin er aftast í hjartanu.', b: 'Gr 190, 193, 194' },
  hslegill: { nafn: 'Hægra hvolf', latina: 'ventriculus dexter', x: 'Tekur við blóði úr hægri gátt og dælir því í lungnastofnæð. Leiðin til lungna er stutt og viðnámið lítið, svo þrýstingurinn þarf ekki að vera hár.', b: 'Gu 101, 106; Gr 192' },
  vslegill: { nafn: 'Vinstra hvolf', latina: 'ventriculus sinister', x: 'Kraftmesta hólfið með þykkasta vöðvann. Það myndar hjartabroddinn og dælir blóði í ósæð og þaðan um allan líkamann.', b: 'Gu 101; Gr 194' },
  thriblodka: { nafn: 'Þríblöðkuloka', latina: 'valva atrioventricularis dextra', x: 'Hliðið á milli hægri gáttar og hægra hvolfs, með þrjú blöð. Þegar hvolfið dregst saman ýtir blóðið lokunni aftur, svo það kemst ekki til baka upp í gáttina.', b: 'Gu 106; Gr 191, 193' },
  miturloka: { nafn: 'Míturloka (tvíblöðkuloka)', latina: 'valva mitralis', x: 'Hliðið á milli vinstri gáttar og vinstra hvolfs, með tvö blöð. Hún lokast þegar hvolfið dregst saman og þarf að þola mesta þrýstinginn í hjartanu.', b: 'Gu 106; Gr 194' },
  lungnaloka: { nafn: 'Lungnastofnæðarloka', latina: 'valva trunci pulmonalis', x: 'Þrjú vasalaga blöð í útganginum úr hægra hvolfi. Eftir slagið fellur blóðið til baka, fyllir vasana og lokar þannig á eftir sér.', b: 'Gr 193' },
  osaedarloka: { nafn: 'Ósæðarloka', latina: 'valva aortae', x: 'Eins að gerð og lungnastofnæðarlokan, en í útganginum úr vinstra hvolfi. Fyrir ofan tvö af blöðunum þremur eru upptök kransæðanna.', b: 'Gr 196' },
  nabbavodvar: { nafn: 'Nabbavöðvar', latina: 'musculi papillares', x: 'Þeir loka ekki lokunum heldur halda í þær. Þeir toga í blöðin með sinastrengjum þegar hvolfin dragast saman, svo þau svigni ekki upp í gáttirnar. Slitni strengur getur lokan farið að leka.', b: 'Gu 107; Gr 193' },
  osaed: { nafn: 'Ósæð', latina: 'aorta', x: 'Tekur við blóðinu úr vinstra hvolfi. Veggurinn er teygjanlegur. Hann þenst í slaginu og heldur svo þrýstingnum uppi á meðan hjartað hvílist. Fyrstu greinarnar eru kransæðarnar.', b: 'Gu 107; Gr 196, 198' },
  efriholaed: { nafn: 'Efri holæð', latina: 'vena cava superior', x: 'Skilar súrefnissnauðu blóði efst í hægri gátt. SA-hnúturinn er í gáttarveggnum rétt við opið.', b: 'Gu 115; Gr 191' },
  nedriholaed: { nafn: 'Neðri holæð', latina: 'vena cava inferior', x: 'Skilar súrefnissnauðu blóði neðst í hægri gátt, við hliðina á opi kransstokksins.', b: 'Gr 191, 192' },
  lungnastofn: { nafn: 'Lungnastofnæð', latina: 'truncus pulmonalis', x: 'Greinist strax í tvennt, eina grein að hvoru lunga.', b: '355' },
  lungnaslagaedar: { nafn: 'Lungnaslagæðar', latina: 'arteriae pulmonales', x: 'Hér er blóðið súrefnissnautt og á leið í lungun. Þær eru slagæðar því þær bera blóð frá hjartanu.', b: '355' },
  lungnablaaedar: { nafn: 'Lungnabláæðar', latina: 'venae pulmonales', x: 'Skila blóðinu í vinstri gátt eftir að það sótti súrefni í lungun. Aðalstofnarnir eru fjórir.', b: '355' },
  vkransaed: { nafn: 'Vinstri kransæð', latina: 'arteria coronaria sinistra', x: 'Greinist í tvennt og nærir mest af vinstra hvolfi að framan og til hliðar. Hólfin eru full af blóði en vöðvinn getur nánast ekkert nýtt sér það beint. Hann er háður kransæðunum.', b: 'Gu 246; Gr 198' },
  hkransaed: { nafn: 'Hægri kransæð', latina: 'arteria coronaria dextra', x: 'Liggur í skorunni á milli hægri gáttar og hægra hvolfs. Hún nærir mest af hægri helmingi hjartans og oftast SA-hnútinn og AV-hnútinn líka.', b: 'Gu 246; Gr 198, 201' },
  kransstokkur: { nafn: 'Kransstokkur', latina: 'sinus coronarius', x: 'Bláæð aftan á hjartanu, á milli vinstri gáttar og vinstra hvolfs. Um 75% af blóðinu sem hjartavöðvinn notar safnast hingað og tæmast í hægri gátt.', b: 'Gu 246; Gr 198' },
  hjartablaaedar: { nafn: 'Hjartabláæðar', latina: 'venae cordis', x: 'Safna blóðinu þegar vöðvinn hefur tekið úr því súrefnið. Flestar tæmast í kransstokkinn en nokkrar litlar beint í hægri gátt.', b: 'Gu 246; Gr 198' },
  sa: { nafn: 'SA-hnútur', x: '', b: '359' }, av: { nafn: 'AV-hnútur', x: '', b: '360' }, his: { nafn: 'His-knippi', x: '', b: '360' }, greinar: { nafn: 'Hægri og vinstri grein', x: '', b: '360' }, purkinje: { nafn: 'Purkinje-þræðir', x: '', b: '360' },
}

type V3 = [number, number, number]
const horn = (a: V3, f: number, d: V3 = [0.62, -0.02, 0.78]): Sjonarhorn => ({ a, fra: [a[0] + d[0] * f, a[1] + d[1] * f, a[2] + d[2] * f] })
export const YFIRLIT = horn([0, 0.02, 0], 3.9)
export const FRAMAN = horn([0, 0.02, 0], 3.9, [0.12, 0.06, 1])

export interface Skref { k?: string; t: string; x: string; b: string; valid: string | null; /** Hólfið sem skrefið á við ef valið er annað. */ holf?: string; horn: Sjonarhorn; i?: keyof import('./blod').Leid['hlid'] | 'upphaf' | 'ut' }
export const FLAEDI: Skref[] = [
  { k: 'Hægri gátt', t: 'Inn í hægri gátt', x: 'Blóðið hefur skilað súrefninu til vefjanna og kemur heim um efri og neðri holæð. Þriðja leiðin inn er kransstokkurinn, sem tæmir hjartavöðvann sjálfan.', b: 'Gr 191', valid: 'hgatt', horn: horn([-0.1, 0.1, 0], 3, [-0.35, 0.08, 0.93]), i: 'gatt' },
  { k: 'Þríblöðkuloka', t: 'Gegnum þríblöðkuloku', x: 'Blóð hefur safnast í gáttina á meðan lokan var lokuð. Um leið og þrýstingurinn í hvolfinu fellur ýtir blóðið lokunni opinni og streymir niður.', b: 'Gu 106', valid: 'thriblodka', horn: horn([-0.08, -0.05, 0], 2.7, [-0.1, 0.02, 1]), i: 'thri' },
  { k: 'Hægra hvolf', t: 'Hægra hvolf dælir', x: 'Fullt hvolfið dregst nú saman. Blóðið skellir þríblöðkulokunni aftur, svo eina leiðin er áfram. Við um 8 mmHg opnast lungnastofnæðarlokan.', b: 'Gu 106', valid: 'lungnaloka', holf: 'hslegill', horn: horn([-0.02, 0.02, 0], 2.9), i: 'lungna' },
  { k: 'Lungun', t: 'Um lungun', x: 'Lungnaslagæðarnar flytja súrefnissnautt blóð til lungnanna. Í háræðunum þar fer koltvísýringur úr blóðinu og súrefni kemur í staðinn.', b: 'Gr 190; 355', valid: 'lungnaslagaedar', horn: horn([0, 0.12, -0.1], 5.6), i: 'lunga' },
  { k: 'Vinstri gátt', t: 'Inn í vinstri gátt', x: 'Blóðið er nú súrefnisríkt og kemur aftur til hjartans um fjórar lungnabláæðar. Það er hálfnað með hringinn.', b: 'Gr 190, 194', valid: 'vgatt', horn: horn([0.06, 0.08, -0.1], 3.2, [0.72, 0.16, -0.68]), i: 'vgatt' },
  { k: 'Míturloka', t: 'Gegnum míturloku', x: 'Sama og hægra megin: blóðið í gáttinni ýtir lokunni opinni þegar hvolfið slaknar. Þessi loka hefur tvö blöð í stað þriggja.', b: 'Gu 106; Gr 194', valid: 'miturloka', horn: horn([0.06, -0.02, -0.1], 2.7, [0.95, 0.1, 0.3]), i: 'mitur' },
  { k: 'Vinstra hvolf', t: 'Vinstra hvolf dælir', x: 'Míturlokan lokast og þrýstingurinn hækkar þar til hann fer yfir 80 mmHg. Þá opnast ósæðarlokan. Þetta er tíu sinnum meira en hægra megin og þess vegna er veggurinn svona þykkur.', b: 'Gu 106; Gr 190', valid: 'osaedarloka', holf: 'vslegill', horn: horn([0.05, 0, 0], 2.9), i: 'osaed' },
  { k: 'Ósæð', t: 'Út um ósæð', x: 'Blóðið þenur teygjanlegan ósæðarvegginn. Hann dregst rólega saman aftur á milli slaga og heldur blóðinu á ferð út í líkamann. Þaðan kemur það aftur í hægri gátt.', b: 'Gu 101, 107', valid: 'osaed', horn: horn([0, 0.2, -0.1], 3.8), i: 'ut' },
]
export const RAFBOD: Skref[] = [
  { t: 'SA-hnútur', x: 'Frumurnar hér leka natríum og kalsíum inn, svo spennan í þeim rís af sjálfu sér þar til boð kviknar. Þetta gerist 70 til 80 sinnum á mínútu, oftar en annars staðar í hjartanu. Þess vegna ræður hnúturinn taktinum.', b: 'Gu 115, 116, 119', valid: 'sa', horn: horn([-0.1, 0.1, 0], 2.9, [0.05, 0.2, 1]) },
  { t: 'Gáttirnar', x: 'SA-hnúturinn tengist vöðvanum í kring beint. Boðið fer frá frumu til frumu um gatatengi og báðar gáttir dragast saman. Það er komið að AV-hnútnum eftir 0,03 sekúndur.', b: 'Gu 101, 115, 117', valid: null, horn: horn([-0.1, 0.12, -0.1], 2.9, [-0.15, 0.55, 0.9]) },
  { t: 'AV-hnútur', x: 'Hér eru fá gatatengi á milli frumnanna, svo boðið tefst um rúmlega 0,1 sekúndu. Biðin er nauðsynleg. Gáttirnar þurfa tíma til að tæma sig áður en hvolfin dragast saman.', b: 'Gu 117', valid: 'av', horn: horn([-0.05, 0, 0], 2.5, [0.2, 0.1, 1]) },
  { t: 'His-knippi og greinar', x: 'Bandvefur einangrar gáttirnar frá hvolfunum og His-knippið er eina leiðin í gegn. Það klofnar svo í hægri og vinstri grein sem liggja niður hvolfaskilin í átt að hjartabroddi.', b: 'Gu 118; Gr 197, 198', valid: 'greinar', horn: horn([0.15, -0.15, 0.1], 2.5, [0.35, 0.05, 1]) },
  { t: 'Purkinje-þræðir', x: 'Nú liggur á. Þræðirnir leiða boðið um sex sinnum hraðar en vöðvinn sjálfur og ná um öll hvolfin á 0,03 sekúndum. Þess vegna dragast hvolfin saman nánast í einu og kreista af fullum krafti.', b: 'Gu 115, 117, 118', valid: 'purkinje', horn: horn([0.15, -0.15, 0.1], 2.9, [0.6, -0.35, 0.8]) },
]
export const FASAR: Record<'slokun' | 'gattir' | 'hvolf', { t: string; x: string; b: string; r?: string[] }> = {
  slokun: { t: 'Slökun', x: 'Hvolfin slakna og þrýstingurinn í þeim fellur. Blóðið sem beið í gáttunum ýtir AV-lokunum opnum og rennur niður. Um 80% af fyllingunni koma svona, án þess að gáttirnar hjálpi til.', b: 'Gu 105, 106' },
  gattir: { t: 'Gáttaslag', x: 'Gáttirnar dragast saman og bæta við síðustu 20 prósentunum. Hlutur þeirra vex með aldri, úr um 10 í 40%. Nú er hvolfið fullt, með um 130 mL, og tilbúið í slagið.', b: 'Gu 105, 106; 362', r: ['alhogbani12'] },
  hvolf: { t: 'Hvolfaslag', x: 'Þrýstingurinn rýkur upp og AV-lokurnar skellast aftur. Örstutta stund eru allar lokur lokaðar. Svo opnast hálfmánalokurnar og um 70 mL fara út. Afgangurinn verður eftir í hvolfinu.', b: 'Gu 106' },
}
export const PROFHLUTAR = ['hgatt', 'vgatt', 'hslegill', 'vslegill', 'thriblodka', 'miturloka', 'lungnaloka', 'osaedarloka', 'osaed', 'efriholaed', 'nedriholaed', 'lungnastofn']

/** Öll leiðin í réttri röð, notuð í spurningunum „hvert næst“. */
export const LEID = ['hgatt', 'thriblodka', 'hslegill', 'lungnaloka', 'lungnastofn', 'lungnaslagaedar', 'lungnablaaedar', 'vgatt', 'miturloka', 'vslegill', 'osaedarloka', 'osaed']

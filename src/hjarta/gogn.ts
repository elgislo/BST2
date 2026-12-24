import type { Sjonarhorn } from './HjartaSena'
export type Ham = 'flaedi' | 'rafbod' | 'hringur' | 'hlutar' | 'prof'

export const NOFN: Record<string, { nafn: string; latina?: string; x: string; b: string }> = {
  sleglaveggur: { nafn: 'Veggur hvolfanna', latina: 'myocardium ventriculorum', x: 'Vinstra hvolf dælir blóði um allan líkamann en það hægra aðeins til lungna. Þess vegna er veggur vinstra hvolfs mun þykkari.', b: '355' },
  hgattveggur: { nafn: 'Veggur hægri gáttar', latina: 'atrium dextrum', x: 'Gáttirnar þurfa aðeins að koma blóði niður í hvolfin. Veggir þeirra eru því þunnir miðað við veggi hvolfanna.', b: '355' },
  vgattveggur: { nafn: 'Veggur vinstri gáttar', latina: 'atrium sinistrum', x: 'Þunnur veggur, því gáttin dælir aðeins niður í hvolfið. Framan á gáttinni er útbungun sem heitir gáttareyra. Þar fær blóðið svolítið meira rými.', b: '355' },
  hgatt: { nafn: 'Hægri gátt', latina: 'atrium dextrum', x: 'Tekur við súrefnissnauðu blóði úr efri holæð, neðri holæð og kransstokki.', b: '355' },
  vgatt: { nafn: 'Vinstri gátt', latina: 'atrium sinistrum', x: 'Fjórar lungnabláæðar tæmast hingað með súrefnisríkt blóð.', b: '355' },
  hslegill: { nafn: 'Hægra hvolf', latina: 'ventriculus dexter', x: 'Dælir súrefnissnauðu blóði í lungnastofnæð og þaðan til lungna.', b: '355' },
  vslegill: { nafn: 'Vinstra hvolf', latina: 'ventriculus sinister', x: 'Kraftmesta hólfið. Héðan fer blóðið í ósæð og um allan líkamann.', b: '355' },
  thriblodka: { nafn: 'Þríblöðkuloka', latina: 'valva atrioventricularis dextra', x: 'AV-loka með þrjú blöð. Hún hindrar að blóð fari úr hægra hvolfi aftur upp í gáttina.', b: '356' },
  miturloka: { nafn: 'Míturloka (tvíblöðkuloka)', latina: 'valva mitralis', x: 'AV-loka með tvö blöð. Hún hindrar að blóð fari úr vinstra hvolfi aftur upp í gáttina.', b: '356' },
  lungnaloka: { nafn: 'Lungnastofnæðarloka', latina: 'valva trunci pulmonalis', x: 'Hálfmánaloka með þremur blöðkum þar sem lungnastofnæð fer úr hægra hvolfi.', b: '356' },
  osaedarloka: { nafn: 'Ósæðarloka', latina: 'valva aortae', x: 'Hálfmánaloka í útganginum úr vinstra hvolfi. Blöðin eru þrjú.', b: '356' },
  nabbavodvar: { nafn: 'Nabbavöðvar', latina: 'musculi papillares', x: 'Tengjast blöðkum AV-lokanna með sinastrengjum. Þeir hindra að blöðkurnar þrýstist upp í gáttirnar þegar hvolfin dragast saman.', b: '356' },
  osaed: { nafn: 'Ósæð', latina: 'aorta', x: 'Flytur súrefnisríkt blóð úr vinstra hvolfi. Kransæðarnar eru greinar af rishluta hennar.', b: '355, 358–359' },
  efriholaed: { nafn: 'Efri holæð', latina: 'vena cava superior', x: 'Skilar blóði aðallega frá líkamshlutum ofan við hjartað.', b: '355' },
  nedriholaed: { nafn: 'Neðri holæð', latina: 'vena cava inferior', x: 'Skilar blóði að mestu frá líkamshlutum neðan við hjartað.', b: '355' },
  lungnastofn: { nafn: 'Lungnastofnæð', latina: 'truncus pulmonalis', x: 'Greinist strax í tvennt, eina grein að hvoru lunga.', b: '355' },
  lungnaslagaedar: { nafn: 'Lungnaslagæðar', latina: 'arteriae pulmonales', x: 'Hér er blóðið súrefnissnautt og á leið í lungun. Þær eru slagæðar því þær bera blóð frá hjartanu.', b: '355' },
  lungnablaaedar: { nafn: 'Lungnabláæðar', latina: 'venae pulmonales', x: 'Skila blóðinu í vinstri gátt eftir að það sótti súrefni í lungun. Aðalstofnarnir eru fjórir.', b: '355' },
  vkransaed: { nafn: 'Vinstri kransæð', latina: 'arteria coronaria sinistra', x: 'Grein af rishluta ósæðar. Færir hjartavöðvanum súrefni og næringu.', b: '358–359' },
  hkransaed: { nafn: 'Hægri kransæð', latina: 'arteria coronaria dextra', x: 'Grein af rishluta ósæðar. Færir hjartavöðvanum súrefni og næringu.', b: '358–359' },
  kransstokkur: { nafn: 'Kransstokkur', latina: 'sinus coronarius', x: 'Stór bláæð aftan á hjartanu. Safnar mestu af súrefnissnauðu blóði hjartavöðvans og tæmist í hægri gátt.', b: '355, 387' },
  hjartablaaedar: { nafn: 'Hjartabláæðar', latina: 'venae cordis', x: 'Tæma blóð úr hjartavöðvanum í kransstokk.', b: '358–359' },
  sa: { nafn: 'SA-hnútur', x: '', b: '359' }, av: { nafn: 'AV-hnútur', x: '', b: '360' }, his: { nafn: 'His-knippi', x: '', b: '360' }, greinar: { nafn: 'Hægri og vinstri grein', x: '', b: '360' }, purkinje: { nafn: 'Purkinje-þræðir', x: '', b: '360' },
}

type V3 = [number, number, number]
const horn = (a: V3, f: number, d: V3 = [0.62, -0.02, 0.78]): Sjonarhorn => ({ a, fra: [a[0] + d[0] * f, a[1] + d[1] * f, a[2] + d[2] * f] })
export const YFIRLIT = horn([0, 0.02, 0], 3.9)
export const FRAMAN = horn([0, 0.02, 0], 3.9, [0.12, 0.06, 1])

export interface Skref { k?: string; t: string; x: string; b: string; valid: string | null; /** Hólfið sem skrefið á við ef valið er annað. */ holf?: string; horn: Sjonarhorn; i?: keyof import('./blod').Leid['hlid'] | 'upphaf' | 'ut' }
export const FLAEDI: Skref[] = [
  { k: 'Hægri gátt', t: 'Inn í hægri gátt', x: 'Súrefnissnautt blóð kemur um efri og neðri holæð og um kransstokk, sem tæmir hjartavöðvann sjálfan.', b: '355', valid: 'hgatt', horn: horn([-0.1, 0.1, 0], 3, [-0.35, 0.08, 0.93]), i: 'gatt' },
  { k: 'Þríblöðkuloka', t: 'Gegnum þríblöðkuloku', x: 'Þegar þrýstingur í gáttinni er hærri en í hvolfinu opnast lokan og blóðið rennur niður.', b: '356, 358', valid: 'thriblodka', horn: horn([-0.08, -0.05, 0], 2.7, [-0.1, 0.02, 1]), i: 'thri' },
  { k: 'Hægra hvolf', t: 'Hægra hvolf dælir', x: 'Hvolfið dregst saman. Þríblöðkulokan lokast, lungnastofnæðarlokan opnast og blóðið fer í lungnastofnæð.', b: '356, 358', valid: 'lungnaloka', holf: 'hslegill', horn: horn([-0.02, 0.02, 0], 2.9), i: 'lungna' },
  { k: 'Lungun', t: 'Um lungun', x: 'Lungnaháræðarnar eru skiptistöðin: koltvísýringur fer og súrefni kemur í staðinn.', b: '355', valid: 'lungnaslagaedar', horn: horn([0, 0.12, -0.1], 5.6), i: 'lunga' },
  { k: 'Vinstri gátt', t: 'Inn í vinstri gátt', x: 'Súrefnisríkt blóð kemur úr lungum um fjórar lungnabláæðar.', b: '355', valid: 'vgatt', horn: horn([0.06, 0.08, -0.1], 3.2, [0.72, 0.16, -0.68]), i: 'vgatt' },
  { k: 'Míturloka', t: 'Gegnum míturloku', x: 'Míturlokan hefur tvær blöðkur. Hún opnast þegar þrýstingur í gáttinni er hærri en í hvolfinu.', b: '356, 358', valid: 'miturloka', horn: horn([0.06, -0.02, -0.1], 2.7, [0.95, 0.1, 0.3]), i: 'mitur' },
  { k: 'Vinstra hvolf', t: 'Vinstra hvolf dælir', x: 'Veggur þess er mun þykkari en þess hægra, því það dælir blóði um allan líkamann.', b: '355', valid: 'osaedarloka', holf: 'vslegill', horn: horn([0.05, 0, 0], 2.9), i: 'osaed' },
  { k: 'Ósæð', t: 'Út um ósæð', x: 'Blóðið fer upp rishluta ósæðar, um ósæðarboga og til allra hluta líkamans.', b: '355', valid: 'osaed', horn: horn([0, 0.2, -0.1], 3.8), i: 'ut' },
]
export const RAFBOD: Skref[] = [
  { t: 'SA-hnútur', x: 'Hér kviknar boðið, í vegg hægri gáttar rétt neðan við op efri holæðar. Hnúturinn er náttúrulegur gangráður hjartans.', b: '359–360', valid: 'sa', horn: horn([-0.1, 0.1, 0], 2.9, [0.05, 0.2, 1]) },
  { t: 'Gáttirnar', x: 'Boðið berst um báðar gáttir gegnum gatatengi milli vöðvafrumna. Báðar dragast saman.', b: '359', valid: null, horn: horn([-0.1, 0.12, -0.1], 2.9, [-0.15, 0.55, 0.9]) },
  { t: 'AV-hnútur', x: 'Hér hægir verulega á boðinu. Gáttirnar fá þá tíma til að tæma sig niður í hvolfin.', b: '360', valid: 'av', horn: horn([-0.05, 0, 0], 2.5, [0.2, 0.1, 1]) },
  { t: 'His-knippi og greinar', x: 'His-knippið er eina leið boðsins frá gáttum til hvolfa. Þaðan liggja hægri og vinstri grein niður hvolfaskilin að hjartabroddi.', b: '360', valid: 'greinar', horn: horn([0.15, -0.15, 0.1], 2.5, [0.35, 0.05, 1]) },
  { t: 'Purkinje-þræðir', x: 'Bera boðið hratt, fyrst að broddi hjartans og síðan upp eftir hvolfunum, sem dragast þá saman.', b: '360', valid: 'purkinje', horn: horn([0.15, -0.15, 0.1], 2.9, [0.6, -0.35, 0.8]) },
]
export const FASAR = {
  slokun: { t: 'Slökun', x: 'Hjartað hvílist milli slaga. Nú er þrýstingurinn hærri í gáttunum, svo blóðið ýtir AV-lokunum opnum og rennur sjálfkrafa niður. Hvolfin fyllast að þremur fjórðu án þess að gáttirnar hjálpi til.', b: '361–362' },
  gattir: { t: 'Gáttaslag', x: 'Gáttirnar bæta við fjórðungnum sem upp á vantar. Þegar þær eru búnar eru um 130 mL í hvoru hvolfi.', b: '362' },
  hvolf: { t: 'Hvolfaslag', x: 'Hvolfin kreista blóðið. Það skellir AV-lokunum aftur og ryður sér svo leið um hálfmánalokurnar þegar þrýstingurinn er orðinn meiri en í slagæðunum. Um 70 mL fara úr hvoru hvolfi.', b: '362' },
} as const
export const PROFHLUTAR = ['hgatt', 'vgatt', 'hslegill', 'vslegill', 'thriblodka', 'miturloka', 'lungnaloka', 'osaedarloka', 'osaed', 'efriholaed', 'nedriholaed', 'lungnastofn']

/** Öll leiðin í réttri röð, notuð í spurningunum „hvert næst“. */
export const LEID = ['hgatt', 'thriblodka', 'hslegill', 'lungnaloka', 'lungnastofn', 'lungnaslagaedar', 'lungnablaaedar', 'vgatt', 'miturloka', 'vslegill', 'osaedarloka', 'osaed']

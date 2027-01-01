import { useEffect } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO } from '../liffaerin/Kynning'
import { Kort } from '../sogaedar/Kort'
import { bida } from '../svid/hradi'
import type { Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Eitilsena, EITILL, Hudvefur, Klonsena, LOGUN, MI, Minnissena, Motefnasena, nullaMinni, Ondunarvefur, type KlonStig, type Skrefid } from '../vornir/Senur'
import { FLOKKAR, KYN, LEIDIR, Minnisrit, stokka } from '../vornir/Varnir'
import type { Grunnur, Spjald as Sp, Syn } from './Kaflasimi'
import * as A from './varnastraumar'

/** Spjöldin í Ónæmiskerfinu fyrir síma. Hvert skref byrjar á stöðunni á undan og lesandinn setur það næsta af stað. */
export interface Stada extends Grunnur { v: number; vaki: number; rod: number[]; stig: KlonStig; rangt: number | null; p: number; m: number; g: number; man: boolean; veik: boolean; boluefni: boolean; hratt: boolean; /** Sýklar sem búið er að finna frumu gegn. */ fundin: number }
export const TOMT: Stada = { a: '', n: 0, l: [], snert: false, v: 0, vaki: 0, rod: [], stig: 'leita', rangt: null, p: 0, m: 0, g: 0, man: false, veik: false, boluefni: false, hratt: false, fundin: 0 }
type Spjald = Sp<Stada>
type Leid = keyof typeof LEIDIR
type Set = (b: Partial<Stada>) => void
export const HLUTAR = ['Fyrsta vörnin', 'Svarið í eitlinum', 'Minnið', 'Veira í öndunarvegi', 'Mótefnin']

const HH: Horn = { fra: [0.5, 0.5, 15], a: [0, 0, 0] }, HE: Horn = { fra: [EITILL + 0.5, 0.7, 18], a: [EITILL, 0.1, 0] }, HV: Horn = { fra: [0.5, 1.3, 14.8], a: [0, 0.5, 0] }, HM: Horn = { fra: [0.6, 0.6, 17], a: [0, 0.9, 0] }, HK: Horn = { fra: [0.2, 0.5, 16.5], a: [0, 0.3, 0] }, HA: Horn = { fra: [1.9, 0.3, 19.5], a: [1.1, -0.3, 0] }
const KYNH: Horn = { fra: [0.8, 2.6, 30], a: [0, 1.5, 0] }
type Mynd = Omit<Syn, 't' | 'x' | 'meira'>
const hud = (id: Skrefid): Mynd => ({ sena: 'hud', horn: HH, max: 50, straumar: A.hud(id), mynd: <Hudvefur id={id} /> })
const eitill = (id: Skrefid, veira = false, inn?: number): Mynd => ({ sena: veira ? 'eitill-veira' : 'eitill', horn: HE, max: 50, straumar: A.eitill(id, veira), mynd: <Eitilsena id={id} veira={veira} inn={inn} /> })
const vegur = (id: Skrefid): Mynd => ({ sena: 'vegur', horn: HV, max: 50, straumar: A.vegur(id), mynd: <Ondunarvefur id={id} /> })
/** Fulli textinn um skref með heimildum. */
const Um = ({ leid, id }: { leid: Leid; id: string }) => { const s = LEIDIR[leid].s.find((x) => x.id === id)!; return <Mal><b>{s.t}.</b> {s.x} <H b={s.b} /></Mal> }
/** Spjald með stöðu á undan og eftir. */
const tvo = (id: string, h: number, n: string, takki: string, fyrir: [string, string, Mynd], eftir: [string, string, Mynd], um: [Leid, string][]): Spjald => ({ id, h, n, f: (s, set) => {
  const gert = s.a === 'gert', [t, x, syn] = gert ? eftir : fyrir
  return { t, x, ...syn, takki: gert ? ['Byrja skrefið aftur', () => set({ a: '' })] : [takki, () => set({ a: 'gert' })], meira: <>{um.map(([l, k]) => <Um key={l + k} leid={l} id={k} />)}</> }
} })

function Tof({ virkt, f }: { virkt: boolean; f: () => void }) { useEffect(() => { if (virkt) return bida(f, 4200) }, [virkt]); return null }
/** Sex frumur í síma svo hver þeirra sé nógu stór til að hitta á. */
const nyrVaki = (v?: number): Partial<Stada> => { const vaki = v === undefined ? Math.floor(Math.random() * 9) : (v + 1 + Math.floor(Math.random() * 8)) % 9, adrir = stokka([0, 1, 2, 3, 4, 5, 6, 7, 8].filter((x) => x !== vaki)).slice(0, 5); return { vaki, rod: stokka([vaki, ...adrir]), stig: 'leita', rangt: null } }
const klon = (s: Stada, set: Set): Mynd => ({ sena: 'klon', horn: HK, max: 50, straumar: A.klon(s.stig), mynd: <><Klonsena lodrett vaki={s.vaki} rod={s.rod} stig={s.stig} rangt={s.rangt} onVelja={(i) => set(s.rod[i] === s.vaki ? { stig: 'bundin', rangt: null } : { rangt: i })} /><Tof virkt={s.stig === 'fjolgun'} f={() => set({ stig: 'motefni' })} /></> })

/** Reiknar svarið og lætur spjaldið vita. Nýtt spjald byrjar á líkama sem man ekkert. */
function Minnisstjorn({ a, n, set }: { a: string; n: number; set: Set }) {
  useEffect(() => { nullaMinni(); const id = setInterval(() => set({ p: MI.p, m: MI.m, g: MI.g, man: MI.minni > 0.3, veik: MI.veik > 0, boluefni: MI.v > 0, hratt: MI.hratt && MI.r >= 0 }), 200); return () => clearInterval(id) }, [])
  useEffect(() => { if (!n) return; if (a === 'sykill') MI.p = Math.max(MI.p, 0.05); if (a === 'sprauta') MI.v = 1; if (a === 'motefni') MI.g += 0.7 }, [n])
  return null
}
const minnid = (s: Stada, set: Set, k: string): Mynd => ({ sena: 'minni', horn: HM, max: 50, straumar: A.minnid(s.p, s.m, s.g), mynd: <><Minnissena /><Minnisstjorn key={k} a={s.a} n={s.n} set={set} /></>, inn: <div className="n-rit"><Minnisrit /></div> })
/** Það sem er að gerast í æðinni núna. */
const stadan = (s: Stada): [string, string] | null => s.veik ? ['Veikindi', 'Sýklarnir fjölga sér hraðar en mótefnin myndast. Fyrst þurfa örfáar frumur 4 til 6 daga til að skipta sér.'] : s.p > 0 ? (s.hratt ? ['Engin einkenni', 'Minnisfrumurnar vakna á fáeinum klukkustundum og skila miklu af sterkum IgG-mótefnum.'] : ['Sýkillinn er kominn inn', 'Aðeins fáar óreyndar frumur bera rétta viðtakann. Þær þurfa fyrst að fjölga sér.']) : null
const MINNIUM = <><Mal>Í fyrsta svari koma IgM-mótefni á undan IgG. Seinna svarið er hraðara og mest af því er IgG. <H b="Gu 437; Ja 19, 23, 474" /></Mal><Mal className="smatt">Einfaldað líkan. Lögun ferlanna fylgir mynd bókarinnar.</Mal></>

const PDB = <Mal className="smatt">Mæld lögun mótefnis úr mús, Protein Data Bank. <H r={['pdb']} /></Mal>
const UM: Record<string, [string, string]> = {
  IgG: ['algengast í blóði', 'Merkir sýkla fyrir átfrumur og ræsir þáttakerfið. Eini flokkurinn sem fer yfir fylgjuna og ver nýburann.'],
  IgA: ['ver slímhimnurnar', 'Er í seyti öndunar- og meltingarvegar og í brjóstamjólk. Þar gerir það sýkla óvirka.'],
  IgM: ['kemur fyrst', 'Fimm mótefni tengd saman með tíu bindistöðum. Þess vegna kekkir það sýkla afar vel.'],
  IgD: ['situr á B-frumum', 'Það er viðtaki á óvirkum B-frumum ásamt IgM. Lítið af því er laust í blóðinu.'],
  IgE: ['bundið við mastfrumur', 'Það vekur losun histamíns í ofnæmi og hjálpar til við að hrekja sníkjudýr á brott.'],
}
const FUNDIN: Record<KlonStig, [string, string]> = {
  leita: ['Hvaða B-fruma passar?', 'Gulu hlutarnir á sýklinum eru mótefnavakinn. Ýttu á frumuna sem ber viðtaka með sömu lögun.'],
  bundin: ['Rétt fruma fundin', 'Hún þarf nú hjálp frá T-hjálparfrumu til að mynda öflugt svar.'], bilud: ['', ''],
  fjolgun: ['Ein verður að þúsund', 'Hún skiptir sér aftur og aftur. Allar nýju frumurnar þekkja sama vaka.'],
  motefni: ['Mótefnin eru komin', 'Þau bindast nákvæmlega því sama og viðtakinn á frumunni sem þú fannst.'],
}
const VANTAR: Record<KlonStig, [string, string]> = {
  leita: ['', ''], bundin: ['Fruman er fundin en gerir ekkert', 'Hún bíður eftir boðum frá T-hjálparfrumu. Prófaðu að taka þær allar í burtu.'],
  bilud: ['Ekkert gerist', 'Án T-hjálparfrumna fær B-fruman ekki boðin sem hún þarf. HIV ræðst einmitt á T-hjálparfrumur.'],
  fjolgun: ['Hjálpin er komin', 'Nú fær B-fruman boðin og skiptir sér.'], motefni: ['Mótefnin eru komin', 'Sama fruma og sami sýkill. Hjálpin ein réð úrslitum.'],
}

export const SPJOLD: Spjald[] = [
  { id: 'liffaerin', h: 0, n: 'Ónæmiskerfið', f: (s, set) => { const k = KYN.find((x) => x.id === s.a), velja = (a: string) => set({ a: a === s.a ? '' : a }); return {
    t: k ? k.n : 'Hvað á ekki heima hér?', x: k ? k.x : 'Hvítu blóðkornin þekkja eigin frumur frá bakteríum, veirum og öðru framandi. Þau gleypa það eða mynda mótefni gegn því.',
    sena: 'likami', svif: 1, straumar: A.likaminn, horn: KYNH, max: 60, mynd: <><Kort straumur={false} lysa={k?.net ?? null} onVelja={(id) => { const x = KYN.find((q) => q.net!.includes(id)); if (x) velja(x.id) }} />{KYN.map((x) => <Merki key={x.id} position={x.p!} hlid={x.hl! * (MJO ? 0.5 : 1)} texti={x.n} flokkur={s.a === x.id ? 'lina fremst' : 'lina'} onSmell={() => velja(x.id)} />)}</>,
    visa: 'Snúðu líkamanum. Ýttu á líffæri.', takki: k ? ['Sýna allt kerfið', () => set({ a: '' })] : ['Horfa á teiknimyndina', () => { location.hash = '/onaemissaga' }],
    meira: <>{k && <Mal><b>{k.n}:</b> {k.x} <H b={k.b} r={k.r} /></Mal>}<Mal>Hvítu blóðkornin þekkja eigin frumur líkamans frá bakteríum, veirum og öðru framandi. Þau gleypa það eða mynda mótefni sem gera það óvirkt. <H b="Gu 6" /></Mal><Mal>Húðin og átfrumurnar taka á öllum sýklum eins. Eitilfrumurnar læra aftur á móti að þekkja hvern sýkil, og það tekur tíma. Barn sem fæðist án þeirra deyr úr sýkingu á fyrstu dögunum nema það fái mikla meðferð. <H b="Gu 433, 434" /></Mal>{!k && <dl>{KYN.map((q) => <div key={q.id}><dt>{q.n}</dt><dd><Mal>{q.x} <H b={q.b} r={q.r} /></Mal></dd></div>)}</dl>}</> } } },
  tvo('hud', 0, 'Húðin', 'Rjúfa húðina', ['Húðin er fyrsta varnarlínan', 'Á meðan hún er heil komast sýklar ekki inn í vefinn. Hvað gerist ef hún rofnar?', hud('vidgerd')], ['Bakteríurnar komast inn', 'Meðfædda ónæmiskerfið fer strax af stað. Það þarf ekki að þekkja sýkilinn til þess.', hud('rof')], [['hud', 'rof']]),
  tvo('bolga', 0, 'Bólga', 'Losa histamín', ['Hver kallar á hjálp?', 'Bakteríurnar fjölga sér í vefnum en varnirnar eru enn í blóðinu. Mastfrumurnar geta opnað þeim leið.', hud('rof')], ['Æðin víkkar og lekur', 'Meira blóð og vökvi fer út í vefinn. Þess vegna roðnar svæðið, hitnar, bólgnar og verkjar.', hud('bolga')], [['hud', 'bolga']]),
  tvo('daufkyrningar', 0, 'Daufkyrningar', 'Kalla á daufkyrninga', ['Leiðin úr blóðinu er opin', 'Efni frá sárinu, kemókín, vísa hvítu blóðkornunum leiðina.', hud('bolga')], ['Daufkyrningarnir koma fyrstir', 'Þeir festast við æðavegginn, smjúga út í vefinn og gleypa bakteríurnar. Sjálfir deyja þeir skömmu síðar.', hud('dauf')], [['hud', 'dauf']]),
  tvo('storaetur', 0, 'Stórætur', 'Senda stórætur', ['Daufkyrningarnir duga ekki einir', 'Einkirningar fylgja fast á eftir úr blóðinu og breytast í stórætur í vefnum.', hud('dauf')], ['Stóræturnar taka við', 'Prótein úr blóðinu, þáttaprótein, merkja bakteríurnar svo stóræturnar finni þær. Önnur gera göt á himnu þeirra.', hud('stor')], [['hud', 'stor']]),
  tvo('hiti', 0, 'Sótthiti', 'Losa boðefnin', ['Stóræturnar geta látið heilann vita', 'Þær losa boðefni sem berast með blóðinu til undirstúkunnar. Þar er hitastillir líkamans.', hud('stor')], ['Hitinn hækkar', 'Hærri hiti hægir á fjölgun margra sýkla og eflir sérhæfða svarið sem kemur á eftir.', hud('hiti')], [['hud', 'hiti']]),
  { id: 'synifruma', h: 1, n: 'Sýnifruman', f: (s, set) => { const inni = s.v > 0.93; return {
    t: inni ? 'T-fruman fær bútinn sýndan' : 'Fréttin berst í eitilinn', x: inni ? 'T-fruma þekkir sýkilinn aðeins ef bútur af honum situr á sameind sem heitir MHC. Ekki ef hann er laus.' : 'Angafruma gleypti bakteríu í sárinu. Nú ber hún bút af henni með vessanum í næsta eitil.',
    ...eitill('syna', false, s.v), draga: { ord: 'Dragðu sýnifrumuna inn', v: s.v, set: (v) => set({ v }), gildi: inni ? 'Bundin við T-frumu' : 'Á leiðinni', endar: ['Sárið', 'Eitill'] }, meira: <><Um leid="hud" id="syna" /><Um leid="veira" id="syna" /></> } } },
  tvo('hjalp', 1, 'T-hjálparfruman', 'Virkja T-frumuna', ['Viðtakinn þarf að passa', 'Af öllum T-frumunum binst aðeins sú sem ber réttan viðtaka. Sýnifruman þarf líka að örva hana.', eitill('syna', false, 1)], ['Ein fruma verður að mörgum', 'Hún skiptir sér og losar boðefni, til dæmis interleukin-2, sem vekja aðrar ónæmisfrumur.', eitill('hjalp', false, 1)], [['hud', 'hjalp'], ['veira', 'hjalp']]),
  tvo('plasma', 1, 'Plasmafrumurnar', 'Vekja B-frumuna', ['B-fruman bíður eftir hjálp', 'Hún þekkir sama sýkil en þarf boð frá T-hjálparfrumunni til að fara af stað.', eitill('hjalp', false, 1)], ['Mótefnin streyma út', 'B-fruman skiptir sér í stóran hóp. Plasmafrumurnar sem verða til losa um 2000 mótefni á sekúndu hver.', eitill('plasma')], [['hud', 'plasma']]),
  tvo('motefnin', 1, 'Mótefnin að verki', 'Senda mótefnin á staðinn', ['Aftur í sárið', 'Bakteríurnar eru enn dreifðar um vefinn og átfrumurnar þurfa að elta hverja fyrir sig.', hud('hiti')], ['Bakteríurnar kekkjast saman', 'Mótefnin binda þær saman, merkja þær fyrir átfrumurnar og gera eiturefni þeirra óvirk.', hud('motefni')], [['hud', 'motefni']]),
  tvo('minnisfrumur', 2, 'Minnisfrumurnar', 'Ljúka sýkingunni', ['Hvað verður um allar frumurnar?', 'Sýkingin er að klárast og líkaminn þarf ekki lengur svona margar.', eitill('plasma')], ['Minnið verður eftir', 'Flestar virku frumurnar deyja. Minnisfrumur lifa áfram árum og áratugum saman.', eitill('minni')], [['hud', 'minni'], ['veira', 'minni']]),
  tvo('aftur', 2, 'Sami sýkill aftur', 'Rjúfa húðina aftur', ['Sárið er gróið', 'Löngu síðar rofnar húðin á ný og sama baktería bíður fyrir utan. Hvað er breytt?', hud('vidgerd')], ['Nú er ekki byrjað á byrjunarreit', 'Í fyrra skiptið þekktu örfáar frumur sýkilinn. Nú bíða margar.', hud('aftur')], [['aftur', 'aftur']]),
  tvo('muna', 2, 'Minnið vaknar', 'Vekja minnisfrumurnar', ['Þær hafa beðið eftir þessum sýkli', 'Þær eru miklu fleiri en óreyndu frumurnar voru og þurfa minna til að fara af stað.', eitill('minni')], ['Svarið tekur klukkustundir, ekki daga', 'Ný mótefni eru komin af stað áður en sýkillinn nær að fjölga sér mikið.', eitill('muna')], [['aftur', 'muna']]),
  tvo('hratt', 2, 'Seinna svarið', 'Hleypa mótefnunum að', ['Sama sár, annað svar', 'Fylgstu með hve fljótt bakteríurnar hverfa núna.', hud('aftur')], ['Hratt og sterkt svar', 'Mótefnin eru miklu fleiri og bindast betur. Sýklinum er oft eytt áður en veikindin byrja.', hud('hratt')], [['aftur', 'hratt']]),
  { id: 'svorin', h: 2, n: 'Fyrra og seinna svarið', f: (s, set) => { const q = stadan(s); return { t: q?.[0] ?? (s.man ? 'Nú man líkaminn' : 'Hvernig man líkaminn?'), x: q?.[1] ?? (s.man ? 'Hleyptu sama sýklinum aftur inn og berðu ferlana saman.' : 'Hleyptu sýkli inn í blóðið og fylgstu með ferlunum efst.'),
    ...minnid(s, set, 'svorin'), rofar: [[s.man ? 'Sami sýkill aftur' : 'Hleypa sýkli inn', false, () => set({ a: 'sykill', n: s.n + 1 })], ['Byrja upp á nýtt', false, () => { nullaMinni(); set({ a: '', n: 0 }) }]], meira: MINNIUM } } },
  { id: 'bolusetning', h: 2, n: 'Bólusetning', f: (s, set) => { const q = stadan(s), b = s.boluefni ? ['Bóluefnið þjálfar varnirnar', 'Veiklaður eða óvirkur sýkill vekur minnisfrumur án þess að valda sjúkdómi.'] : s.man ? ['Ónæmi án veikinda', 'Minnisfrumurnar eru tilbúnar. Hleyptu sýklinum inn.'] : s.a === 'motefni' ? ['Lánuð mótefni', 'Þau vernda strax en brotna niður og skilja ekkert minni eftir.'] : ['Að undirbúa líkamann', 'Bólusettu eða gefðu tilbúin mótefni og hleyptu svo sýklinum inn. Hvort man líkaminn?']; return { t: q?.[0] ?? b[0], x: q?.[1] ?? b[1],
    ...minnid(s, set, 'bolusetning'), val: [['sprauta', 'Bólusetja'], ['motefni', 'Gefa mótefni'], ['sykill', 'Sýkill inn']], takki: ['Byrja upp á nýtt', () => { nullaMinni(); set({ a: '', n: 0 }) }], meira: <><Mal>Veiklaður eða óvirkur sýkill (eða hlutar hans) vekur bæði B- og T-minnisfrumur án þess að valda sjúkdómi. <H b="Gu 442; Ja 732" /></Mal><Mal>Tilbúin mótefni vernda strax en brotna niður og skilja ekkert minni eftir. Þetta er óvirkt ónæmi, rétt eins og IgG og IgA frá móður. <H b="Ja 422, 426" /></Mal>{MINNIUM}</> } } },
  tvo('veira', 3, 'Veiran kemst inn', 'Hleypa veiru inn í frumu', ['Slímið fangar veirur og ryk', 'Bifhárin slá stöðugt upp á við og færa slímið í kok, svo það gleypist.', vegur('slim')], ['Inni í frumunni er veiran í skjóli', 'Þar fjölgar hún sér og mótefnin ná ekki til hennar. Önnur vörn þarf að taka við.', vegur('veira')], [['veira', 'slim'], ['veira', 'veira']]),
  tvo('interferon', 3, 'Interferón', 'Losa interferón', ['Sýkta fruman getur varað hinar við', 'Nágrannarnir eru enn ósýktir. Hvað ef þeir fengju að vita af veirunni?', vegur('veira')], ['Nágrannarnir verjast', 'Þeir hindra að veiran geti fjölgað sér í þeim og sýna fleiri MHC-sameindir, svo varnirnar finni sýktar frumur.', vegur('ifn')], [['veira', 'ifn']]),
  tvo('nk', 3, 'NK-fruman', 'Kalla á NK-frumu', ['Fyrsta hjálpin þekkir ekki veiruna', 'NK-frumur eru meðfæddar drápsfrumur. Þær þurfa ekki að læra á sýkilinn fyrst.', vegur('ifn')], ['Sýktu frumunni eytt strax', 'NK-fruman er fljót á staðinn. T-frumurnar þurfa enn tíma til að fjölga sér.', vegur('nk')], [['veira', 'nk']]),
  { id: 'veirubutur', h: 3, n: 'Veirubútur í eitilinn', f: (s, set) => { const inni = s.v > 0.93; return {
    t: inni ? 'T-fruman fær bútinn sýndan' : 'Angafruma ber bútinn í eitilinn', x: inni ? 'Bútur af veirunni situr á MHC-sameind. Þannig þekkir T-fruman hana.' : 'Hún tekur upp leifar af veirunni í vefnum og fer með þær um sogæð í eitilinn.',
    ...eitill('syna', true, s.v), draga: { ord: 'Dragðu sýnifrumuna inn', v: s.v, set: (v) => set({ v }), gildi: inni ? 'Bundin við T-frumu' : 'Á leiðinni', endar: ['Vefur', 'Eitill'] }, meira: <Um leid="veira" id="syna" /> } } },
  tvo('veira-hjalp', 3, 'Hjálp gegn veirunni', 'Virkja T-hjálparfrumuna', ['T-hjálparfruman þekkir bútinn', 'Hún sér hann á MHC II-sameind sýnifrumunnar. Hvað gerir hún næst?', eitill('syna', true, 1)], ['Hún losar interleukin-2', 'Það hjálpar T-drápsfrumum að virkjast og fjölga sér. Hún eflir líka sýnifrumuna.', eitill('hjalp', true, 1)], [['veira', 'hjalp']]),
  tvo('tdrap', 3, 'T-drápsfrumurnar', 'Fjölga T-drápsfrumum', ['Í eitlinum er annað svar í smíðum', 'T-hjálparfruman hefur þekkt veirubútinn og losar boðefni.', eitill('hjalp', true, 1)], ['Þær leggja af stað', 'T-drápsfrumur sem passa við veiruna skipta sér á 4 til 5 dögum og fara svo með blóðinu í vefinn.', eitill('tdrap', true)], [['veira', 'tdrap']]),
  tvo('drap', 3, 'Sýktri frumu eytt', 'Senda T-drápsfrumuna', ['Sýkta fruman kemur upp um sig', 'Hún sýnir veirubút á yfirborðinu. Réttur viðtaki þekkir hann.', vegur('veira')], ['Sýkta fruman deyr', 'T-drápsfruman gerir göng í himnuna og sendir inn efni sem láta frumuna eyða sjálfri sér.', vegur('drap')], [['veira', 'drap']]),
  tvo('veira-minni', 3, 'Minnið um veiruna', 'Ljúka sýkingunni', ['Hvað verður um T-frumurnar?', 'Sýktu frumunum hefur verið eytt og líkaminn þarf ekki lengur svona margar.', eitill('tdrap', true)], ['Minnis-T-frumur verða eftir', 'Komi sama veira aftur geta þær svarað á mun styttri tíma.', eitill('minni', true)], [['veira', 'minni']]),
  { id: 'finna', h: 4, n: 'Finndu frumuna', fra: () => nyrVaki(), f: (s, set) => ({ t: s.rangt === null ? FUNDIN[s.stig][0] : 'Þessi passar ekki', x: s.rangt === null ? `${FUNDIN[s.stig][1]}${s.stig === 'motefni' ? ` ${s.fundin} ${s.fundin === 1 ? 'sýkli' : 'sýklum'} eytt.` : ''}` : `Viðtaki hennar er ${LOGUN[s.rod[s.rangt]][0]}. Leitaðu að sömu lögun og er á sýklinum.`,
    ...klon(s, set), visa: s.stig === 'leita' ? 'Ýttu á eina frumu' : ' ', takki: s.stig === 'bundin' ? ['Kalla á T-hjálparfrumu', () => set({ stig: 'fjolgun', fundin: s.fundin + 1 })] : s.stig === 'motefni' ? ['Næsti sýkill', () => set(nyrVaki(s.vaki))] : undefined,
    meira: <><Mal>Milljónir ólíkra B-frumna eru til, hver með eina gerð viðtaka, og aðeins fáar passa við hvern sýkil. <H b="Gu 435, 436; Ja 16" /></Mal><Mal><b>Klónval:</b> Virkjaða B-fruman skiptir sér í um 1000 eins afkomendur sem þekkja allir sama vakann. Þeir verða plasmafrumur eða minnisfrumur. <H b="Gu 435, 437; Ja 16, 23" /></Mal><Mal>Mótefnin hafa sömu bindisérhæfni og viðtakinn hafði. Minnisfrumurnar bíða næstu heimsóknar. <H b="Gu 437; Ja 23, 419" /></Mal></> }) },
  { id: 'vantar', h: 4, n: 'Hvað ef hjálpina vantar?', fra: () => ({ ...nyrVaki(), stig: 'bundin' as const }), f: (s, set) => ({ t: VANTAR[s.stig][0], x: VANTAR[s.stig][1],
    ...klon(s, set), visa: ' ', takki: s.stig === 'bundin' ? ['Taka T-hjálparfrumurnar í burtu', () => set({ stig: 'bilud' })] : s.stig === 'bilud' ? ['Fá þær aftur', () => set({ stig: 'fjolgun' })] : s.stig === 'motefni' ? ['Byrja aftur', () => set({ stig: 'bundin' })] : undefined,
    meira: <Mal>Án CD4 T-hjálparfrumna vantar örvunarboðin sem B-fruman þarf. HIV lamar þess vegna bæði frumubundið og mótefnabundið ónæmi. <H b="Gu 440, 441; Ja 576" /></Mal> }) },
  { id: 'bygging', h: 4, n: 'Mótefnið', fra: { a: 'endar' }, f: (s) => { const h = s.a === 'stofn' ? 'stofn' : 'endar'; return { t: h === 'stofn' ? 'Stofninn ræður verkefninu' : 'Armarnir binda vakann', x: h === 'stofn' ? 'Hann ræður flokknum og til dæmis hvort átfruma tekur við mótefninu.' : 'Endar armanna eru breytilegir. Þess vegna passar hvert mótefni aðeins við sinn vaka.',
    sena: 'motefni', horn: HA, max: 50, straumar: A.motefni(h), mynd: <Motefnasena hluti={h} />, val: [['endar', 'Bindistaðir'], ['stofn', 'Stofninn']],
    meira: <><Mal>Dæmigert IgG-mótefni er úr fjórum keðjum: tveimur þungum og tveimur léttum. Breytilegir endar armanna mynda tvo eins bindistaði fyrir mótefnavaka. <H b="Gu 437; Ja 141" /></Mal><Mal>Fasti hlutinn í stofninum (Fc) ræður flokknum og hvaða verkefni mótefnið sinnir, til dæmis hvort átfruma tekur við því eða hvort það ræsir þáttakerfið. <H b="Gu 438; Ja 27, 141" /></Mal>{PDB}</> } } },
  { id: 'bundid', h: 4, n: 'Tveir sýklar í einu', f: (s, set) => { const b = s.a === 'gert'; return { t: b ? 'Eitt mótefni, tveir sýklar' : 'Hvers vegna tveir armar?', x: b ? 'Þegar mörg mótefni gera þetta í einu kekkjast sýklarnir saman.' : 'Liðamót gera örmunum kleift að hreyfast. Bættu sýklum við og sjáðu hvað þeir geta.',
    sena: 'motefni', horn: HA, max: 50, straumar: A.motefni(b ? 'bundid' : 'heild'), mynd: <Motefnasena hluti={b ? 'bundid' : 'heild'} />, takki: [b ? 'Losa sýklana' : 'Bæta við sýklum', () => set({ a: b ? '' : 'gert' })],
    meira: <><Mal>Liðamótin leyfa örmunum að hreyfast, svo eitt mótefni getur bundist tveimur sýklum samtímis og kekkt þá saman. <H b="Gu 438; Ja 141" /></Mal>{PDB}</> } } },
  { id: 'flokkar', h: 4, n: 'Flokkarnir fimm', fra: { a: 'IgG' }, f: (s) => { const f = UM[s.a] ? s.a : 'IgG'; return { t: `${f}: ${UM[f][0]}`, x: UM[f][1], sena: 'motefni', horn: HA, max: 50, straumar: A.motefni('stofn'), mynd: <Motefnasena hluti="stofn" />, val: FLOKKAR.map((x): [string, string] => [x[0], x[0]]),
    meira: <>{FLOKKAR.map((x) => <Mal key={x[0]}><b>{x[0]}, {x[1]} mótefna í blóði.</b> {x[2]} <H b="Gu 438; Ja 423, 424, 426" /></Mal>)}<p className="smatt"><a href="#/ofnaemi">Sjá hvernig IgE veldur ofnæmi</a></p>{PDB}</> } } },
]

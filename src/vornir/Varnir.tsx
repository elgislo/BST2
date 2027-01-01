import { bida } from '../svid/hradi'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn, type V3 } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { SPURN } from './spurn'
import { Kort } from '../sogaedar/Kort'
import { MJO, useKynning, type Hluti } from '../liffaerin/Kynning'
import { Merki } from '../svid/Merki'
import { EITILL, Eitilsena, FL, Hudvefur, Klonsena, LOGUN, MI, Minnissena, Motefnasena, nullaMinni, Ondunarvefur, type KlonStig, type Skrefid } from './Senur'

const Saga = lazy(() => import('./saga/Saga'))
const HAMIR: [Ham, string][] = [['heild', 'Ónæmiskerfið'], ['syking', 'Sýking kemur'], ['saga', 'Teiknimyndin'], ['klon', 'Finndu frumuna'], ['minni', 'Minnið'], ['motefni', 'Mótefnið'], ['prof', 'Prófa mig']]
type Ham = 'heild' | 'saga' | 'syking' | 'klon' | 'minni' | 'motefni' | 'prof'
type Leid = 'hud' | 'veira' | 'aftur'
interface Skref { id: Skrefid; t: string; x: string; b: string }
const VEFUR: Horn = { fra: [0.8, 0.6, 16.5], a: [0, -0.2, 0] }, NODE: Horn = { fra: [EITILL + 0.8, 0.8, 14.5], a: [EITILL, 0.1, 0] as V3 }
const MIDJA: Horn = { fra: [1.4, 0.5, 15.5], a: [0.6, 0, 0] }, LEITA: Horn = { fra: [0.4, 0.4, 16], a: [0, 0.1, 0] }, MIN: Horn = { fra: [0.4, -0.2, 21], a: [0, -0.9, 0] }
/** Kynningin fremst: hvar varnirnar verða til og hvar þær bíða. net eru heitin í Kort. */
const KYN: Hluti[] = [
  { id: 'kok', n: 'Hálskirtlar', x: 'Eitilvefur í kokinu, einmitt þar sem sýklar koma inn með lofti og mat. Þeir mæta honum því snemma.', b: 'Gu 434', net: ['halskirtlar'], p: [-0.15, 5.98, 0.25], hl: -130 },
  { id: 'host', n: 'Hóstarkirtill', x: 'Hér þroskast T-frumurnar. Þær sem ráðast á eigin vefi líkamans eru látnar deyja, annars gætu þær eytt þeim. Hinar fara út í eitlana og bíða þar.', b: 'Gu 435, 442', net: ['hostarkirtill'], p: [0.05, 4.44, 0.6], hl: -150 },
  { id: 'eitlar', n: 'Eitlar', x: 'Vessinn úr vefjunum rennur í gegnum þá áður en hann fer í blóðið. Þannig stoppa sýklar hér og hitta eitilfrumur sem þekkja þá, áður en þeir ná að dreifa sér.', b: 'Gu 434', net: ['eitlar_kjalki', 'eitlar_hals', 'eitlar_holhond', 'eitlar_nari', 'eitlar_mjodm', 'eitlar_gorn'], p: [1.4, 4.08, 0.1], hl: 110 },
  { id: 'milta', n: 'Milta', x: 'Gerir við blóðið það sama og eitlarnir við vessann. Það grípur sýkla sem eru þegar komnir út í blóðrásina.', b: 'Gu 434; Ja 20', net: ['milta'], p: [0.95, 2.4, 0.1], hl: 110 },
  { id: 'mergur', n: 'Beinmergur', x: 'Hér verða hvítu blóðkornin til. Hætti hann að mynda þau komast bakteríur sem eru alltaf í munni og ristli inn í vefina, og án meðferðar deyr fólk oft á innan við viku.', b: 'Gu 424, 431', net: ['beinmergur'], p: [-1, 0.6, 0.2], hl: -110 },
]
const KYNH: Horn = MJO ? { fra: [0.8, 3.4, 23], a: [0, 2.7, 0] } : { fra: [1.4, 3.8, 17], a: [0.1, 3, 0] }
const LEIDIR: Record<Leid, { n: string; s: Skref[] }> = {
  hud: { n: 'Skurður í húð', s: [
    { id: 'rof', t: 'Húðin rofnar', x: 'Húð og slímhimnur eru fyrsta varnarlínan og halda sýklum utan við vefina. Þegar húðin rofnar komast bakteríur inn og ræsa meðfædda ónæmiskerfið strax.', b: 'Ja 5' },
    { id: 'bolga', t: 'Bólga', x: 'Stórætur og mastfrumur losa boðefni og histamín sem víkka æðar og gera þær lekari. Meira blóð og vökvi streyma í vefinn, svo svæðið roðnar, hitnar, bólgnar og verkjar.', b: 'Gu 443; Ja 10' },
    { id: 'dauf', t: 'Daufkyrningar koma fyrstir', x: 'Efnaáttaviti (kemókín) kallar daufkyrninga úr blóðinu. Þeir festast við æðavegginn, smjúga út í vefinn og gleypa bakteríurnar en deyja sjálfir skömmu síðar.', b: 'Gu 425, 430; Ja 10' },
    { id: 'stor', t: 'Stórætur og þáttakerfi', x: 'Einkirningar fylgja fast á eftir og breytast í stórætur. Um leið merkja þáttaprótein (C3b) bakteríurnar fyrir átfrumur og mynda göng (C5b6789) sem rjúfa himnu þeirra.', b: 'Gu 425, 439; Ja 10' },
    { id: 'hiti', t: 'Sótthiti', x: 'Boðefnin IL-1β, IL-6 og TNF-α frá stórætum stilla hitastilli undirstúkunnar hærra. Hærri líkamshiti hægir á fjölgun margra sýkla en eflir sérhæfða ónæmissvarið.', b: 'Ja 120' },
    { id: 'syna', t: 'Sýnifruma kemur í eitilinn', x: 'Angafruma gleypir bakteríu í sárinu, flyst um sogæð til næsta eitils og sýnir próteinbút af henni á MHC-sameind. T-frumur þekkja mótefnavaka aðeins þannig bundna.', b: 'Gu 440; Ja 14, 18' },
    { id: 'hjalp', t: 'T-hjálparfruma virkjast', x: 'Aðeins sú T-fruma sem ber réttan viðtaka binst. Hún fær samhliða örvunarboð frá sýnifrumunni, fjölgar sér og losar boðefni á borð við IL-2 sem vekja aðrar ónæmisfrumur.', b: 'Gu 440, 441; Ja 18, 372' },
    { id: 'plasma', t: 'B-fruma verður að plasmafrumum', x: 'B-fruma sem þekkir sama sýkil fær hjálp frá T-hjálparfrumu og skiptir sér í stóran klón. Úr verða plasmafrumur sem framleiða um 2000 mótefni á sekúndu hver.', b: 'Gu 437, 441; Ja 20, 23' },
    { id: 'motefni', t: 'Mótefnin að verki', x: 'Mótefnin berast á sýkingarstaðinn þar sem þau gera eiturefni óvirk, kekkja bakteríur saman, merkja þær fyrir átfrumur og ræsa þáttakerfið af fullum krafti.', b: 'Gu 438, 439; Ja 27' },
    { id: 'minni', t: 'Minnið verður eftir', x: 'Þegar sýkingunni er hrundið deyja flestar virku frumurnar. Minnis-B- og T-frumur lifa þó áfram árum og áratugum saman tilbúnar næst.', b: 'Ja 23, 474' },
  ] },
  veira: { n: 'Veira í öndunarvegi', s: [
    { id: 'slim', t: 'Slím og bifhár', x: 'Slímlag á þekju öndunarvegarins fangar veirur og ryk. Bifhárin slá stöðugt upp á við og færa slímið í kok svo það gleypist.', b: 'Gu 473; Ja 5' },
    { id: 'veira', t: 'Veira inni í frumu', x: 'Veirur þurfa að brjótast inn í frumu til að fjölga sér. Inni í frumunni ná mótefni ekki lengur til þeirra, svo frumubundið ónæmi þarf að taka við.', b: 'Ja 3, 26' },
    { id: 'ifn', t: 'Interferón', x: 'Sýkta fruman losar gerð I-interferón (IFN-α og IFN-β). Nágrannafrumurnar búa sig undir vörn sem hindrar fjölgun veirunnar og sýna fleiri MHC I-sameindir.', b: 'Ja 121, 124' },
    { id: 'nk', t: 'NK-fruma drepur', x: 'Interferón virkja náttúrulegar drápsfrumur (NK-frumur), sem eru meðfæddar eitilfrumur án sértækra viðtaka. Þær eyða veirusýktum frumum strax áður en T-frumur ná að fjölga sér.', b: 'Ja 26, 124' },
    { id: 'syna', t: 'Sýnifruma kemur í eitilinn', x: 'Angafruma tekur upp veiruleifar í vefnum, ferðast um sogæðar í eitilinn og sýnir T-frumum veirubúta á MHC-sameindum.', b: 'Ja 14, 18, 19' },
    { id: 'hjalp', t: 'T-hjálparfruma virkjast', x: 'CD4 T-hjálparfruma þekkir veirubútinn á MHC II, eflir sýnifrumuna og losar IL-2 sem hjálpar dráps-T-frumum að virkjast og fjölga sér.', b: 'Gu 441; Ja 372' },
    { id: 'tdrap', t: 'T-drápsfrumur leggja af stað', x: 'CD8 T-drápsfrumur sem passa við veiruna á MHC I skipta sér í stóran her á 4 til 5 dögum og berast svo með blóðinu til sýkta vefjarins.', b: 'Ja 19, 23, 372' },
    { id: 'drap', t: 'Sýktri frumu eytt', x: 'T-drápsfruman þekkir veirubútinn á yfirborði sýktu frumunnar. Hún losar perforín sem myndar göng í himnuna og gransým sem ræsa stýrðan frumudauða.', b: 'Gu 441; Ja 390' },
    { id: 'minni', t: 'Minnið verður eftir', x: 'Eftir að sýktu frumunum er eytt verða minnis-T-frumur eftir í líkamanum og geta svarað á mun styttri tíma komi sama veira aftur.', b: 'Gu 440; Ja 23, 474' },
  ] },
  aftur: { n: 'Sami sýkill aftur', s: [
    { id: 'aftur', t: 'Sýkillinn snýr aftur síðar', x: 'Sömu bakteríur brjótast inn á ný. Nú þarf líkaminn ekki að byrja á byrjunarreit með örfáum óreyndum frumum.', b: 'Gu 437; Ja 23' },
    { id: 'muna', t: 'Minnisfrumur þekkja hann', x: 'Langlífar minnisfrumur úr fyrri sýkingunni eru miklu fleiri og þurfa minna til að fara af stað. Þær ræsa svarið á fáeinum klukkustundum.', b: 'Gu 437; Ja 474' },
    { id: 'hratt', t: 'Hratt og sterkt svar', x: 'Mótefnin streyma út í miklu meira magni, með sterkari bindingu, og haldast há mánuðum saman. Sýklinum er oft eytt áður en þú verður veik.', b: 'Gu 437; Ja 419, 474' },
  ] },
}
const FLOKKAR: [string, string, string, string][] = [
  ['IgG', 'um 75–80%', 'Eini flokkurinn sem berst yfir fylgju (um FcRn-viðtaka) og ver nýbura. Algengast í blóði og vefjavökva, merkir sýkla fyrir átfrumur og ræsir þáttakerfið.', 'blóð, vessi, vefir'], ['IgA', 'um 10–15%', 'Aðalvarnarmótefni slímhimna. Er í seyti öndunar- og meltingarvegar og í brjóstamjólk þar sem það gerir sýkla óvirka.', 'seyti'],
  ['IgM', 'um 5–10%', 'Kemur fyrst í fyrsta svari. Myndar fimmstæðu með tíu bindistöðum sem kekkir sýkla og ræsir þáttakerfið afar vel.', 'blóð, vessi'], ['IgD', 'um 0,2%', 'Situr ásamt IgM á yfirborði óvirkra B-frumna sem mótefnavakaviðtaki en lítið finnst af því lausu í blóði.', 'yfirborð B-frumna'], ['IgE', 'innan við 0,1%', 'Bindst þétt við mastfrumur og basófíla undir húð og slímhimnum. Vekur losun histamíns í ofnæmi og hjálpar til við að hrekja sníkjudýr á brott.', 'mastfrumur'],
]
const stokka = (a: number[]) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1])

function Minnisrit() {
  const c = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f)
      const e = c.current, x = e?.getContext('2d'); if (!e || !x) return
      const d = Math.min(2, devicePixelRatio), b = e.clientWidth, h = e.clientHeight
      if (e.width !== Math.round(b * d) || e.height !== Math.round(h * d)) { e.width = Math.round(b * d); e.height = Math.round(h * d) }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, b, h); x.font = '14px "Schibsted Grotesk Variable", sans-serif'
      const W = b - 96, s = MI.saga, LI: [string, string, number][] = [['Sýklar', FL.bakt, 2], ['IgM', '#ff9ac8', 0], ['IgG', FL.mot, 1]], K = [2.6, 2.6, 1.5]
      x.strokeStyle = 'rgba(255,225,215,.25)'; x.beginPath(); x.moveTo(0, h - 4); x.lineTo(W, h - 4); x.stroke()
      const y = (v: number, k: number) => h - 4 - Math.min(1, v / K[k]) * (h - 12), en = LI.map((l, i) => ({ i, y: y(s.at(-1)?.[l[2]] ?? 0, l[2]) })).sort((p, q) => q.y - p.y)
      en.forEach((p, i) => { if (i) p.y = Math.min(p.y, en[i - 1].y - 16) })
      LI.forEach(([n, l, k], i) => { x.strokeStyle = l; x.lineWidth = k === 2 ? 2 : 3; x.beginPath(); s.forEach((p, j) => x.lineTo((j / 300) * W, y(p[k], k))); x.stroke(); x.fillStyle = l; x.fillText(n, (Math.max(0, s.length - 1) / 300) * W + 8, en.find((p) => p.i === i)!.y + 2) })
    }
    f(); return () => cancelAnimationFrame(id)
  }, [])
  return <canvas ref={c} className="rit ha" role="img" aria-label="Styrkur IgM og IgG mótefna og fjöldi sýkla yfir tíma" />
}
function MinniBlad() {
  const [s, setS] = useState({ p: 0, man: false, veik: false, v: 0, hratt: false }), [sidast, setSidast] = useState<'' | 'sykill' | 'sprauta' | 'motefni'>('')
  useEffect(() => { nullaMinni(); const id = setInterval(() => setS({ p: MI.p, man: MI.minni > 0.3, veik: MI.veik > 0, v: MI.v, hratt: MI.hratt && MI.r >= 0 }), 200); return () => clearInterval(id) }, [])
  const g = (x: typeof sidast) => { setSidast(x); if (x === 'sykill') MI.p = Math.max(MI.p, 0.05); if (x === 'sprauta') MI.v = 1; if (x === 'motefni') MI.g += 0.7 }
  const ord = s.veik ? ['Veikindi', 'Sýklarnir fjölga sér hraðar en mótefnin myndast. Í fyrsta svari þurfa örfáar frumur 4 til 6 daga til að skipta sér og hefja vörnina.', 'Gu 437; Ja 19, 23'] : s.p > 0 ? (s.hratt ? ['Engin einkenni', 'Minnisfrumurnar vakna á fáeinum klukkustundum og skila miklu af sterkum IgG-mótefnum. Þetta er seinna svarið.', 'Gu 437; Ja 23, 474'] : ['Sýkillinn er kominn inn', 'Aðeins fáar óreyndar frumur bera rétta viðtakann. Þær þurfa fyrst að fjölga sér í klón.', 'Gu 435; Ja 23'])
    : s.v > 0 ? ['Bólusetning', 'Veiklaður eða óvirkur sýkill (eða hlutar hans) vekur bæði B- og T-minnisfrumur án þess að valda sjúkdómi.', 'Gu 442; Ja 732'] : sidast === 'motefni' && !s.man ? ['Lánuð mótefni', 'Tilbúin mótefni vernda strax en brotna niður og skilja ekkert minni eftir. Þetta er óvirkt ónæmi, rétt eins og IgG og IgA frá móður.', 'Ja 426; 422'] : s.man ? ['Ónæmi', 'Hleyptu sama sýklinum aftur inn og berðu fyrra og seinna svarið saman.', 'Gu 437; Ja 474'] : ['Hvernig man líkaminn?', 'Hleyptu sýkli inn. Endurtaktu svo og sjáðu muninn á fyrra og seinna svari. Prófaðu líka að bólusetja fyrst.', 'Gu 437; Ja 23']
  return <><h2>{ord[0]}</h2><Mal>{ord[1]} <H b={ord[2]} /></Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => g('sykill')}>Hleypa sýkli inn</button><button type="button" onClick={() => g('sprauta')}>Bólusetja</button><button type="button" onClick={() => g('motefni')}>Gefa mótefni</button><button type="button" onClick={() => { nullaMinni(); setSidast('') }}>Byrja upp á nýtt</button></div>
    <Mal className="smatt">Einfaldað líkan. Lögun ferlanna fylgir mynd bókarinnar.</Mal></>
}

export { FLOKKAR, KYN, LEIDIR, Minnisrit, stokka, type Skref }
export default function Varnir({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('heild'), [leid, setLeid] = useState<Leid>('hud'), [k, setK] = useState(0)
  const [kl, setKl] = useState(() => ({ vaki: 3, rod: stokka([0, 1, 2, 3, 4, 5, 6, 7, 8]), stig: 'leita' as KlonStig, rangt: null as number | null, fundin: 0 }))
  const [fl, setFl] = useState(0), [hl, setHl] = useState<'heild' | 'endar' | 'stofn' | 'bundid'>('endar')
  const kyn = useKynning(KYN, { n: 'Varnirnar finna það sem á ekki heima hér', texti: <><Mal>Hvítu blóðkornin þekkja eigin frumur líkamans frá bakteríum, veirum og öðru framandi. Þau gleypa það eða mynda mótefni sem gera það óvirkt. <H b="Gu 6" /></Mal><Mal>Húðin og átfrumurnar taka á öllum sýklum eins. Eitilfrumurnar læra aftur á móti að þekkja hvern sýkil, og það tekur tíma. Barn sem fæðist án þeirra deyr úr sýkingu á fyrstu dögunum nema það fái mikla meðferð. <H b="Gu 433, 434" /></Mal></> })
  const L = LEIDIR[leid], s = L.s[k], node = ['syna', 'hjalp', 'plasma', 'tdrap', 'minni', 'muna'].includes(s.id)
  useEffect(() => { if (kl.stig !== 'fjolgun') return; return bida(() => setKl((x) => ({ ...x, stig: 'motefni' })), 4200) }, [kl.stig])
  const nyrVaki = () => setKl({ vaki: (kl.vaki + 1 + Math.floor(Math.random() * 8)) % 9, rod: stokka([0, 1, 2, 3, 4, 5, 6, 7, 8]), stig: 'leita', rangt: null, fundin: kl.fundin })
  const KT: Record<KlonStig, [string, string, string]> = {
    leita: [kl.rangt === null ? 'Finndu réttu B-frumuna' : 'Þessi passar ekki', kl.rangt === null ? 'Sýkillinn ber gulan mótefnavaka. Milljónir ólíkra B-frumna eru til, hver með eina gerð viðtaka, og aðeins fáar passa. Smelltu á eina.' : `Viðtaki hennar er ${LOGUN[kl.rod[kl.rangt]][0]}. Leitaðu að sömu lögun og er á sýklinum.`, 'Gu 435, 436; Ja 16'],
    bundin: ['Rétt fruma fundin', 'Mótefnavakinn er bundinn við viðtakann. Til að mynda öflugt mótefnasvar þarf B-fruman nú hjálp frá T-hjálparfrumu.', 'Gu 436, 441; Ja 18, 20'],
    fjolgun: ['Klónval', 'Virkjaða B-fruman skiptir sér aftur og aftur í um 1000 eins afkomendur sem þekkja allir sama vakann. Þeir verða plasmafrumur eða minnisfrumur.', 'Gu 435, 437; Ja 16, 23'],
    motefni: ['Mótefnin eru komin', 'Plasmafrumurnar losa mótefni með sömu bindisérhæfni og viðtakinn hafði. Minnisfrumurnar bíða næstu heimsóknar.', 'Gu 437; Ja 23, 419'],
    bilud: ['Hvað ef T-hjálparfrumurnar vantar?', 'Þá gerist ekkert. Án CD4 T-hjálparfrumna vantar örvunarboðin sem B-fruman þarf. HIV ræðst einmitt á T-hjálparfrumur og lamar bæði frumubundið og mótefnabundið ónæmi.', 'Gu 440, 441; Ja 576'],
  }
  const f = FLOKKAR[fl]
  const blad = ham === 'heild' ? kyn.blad : ham === 'syking' ? (
    <><div className="valkostir i-rod" role="group" aria-label="Leið sýkilsins">{(Object.keys(LEIDIR) as Leid[]).map((x) => <button key={x} type="button" aria-pressed={x === leid} onClick={() => { setLeid(x); setK(0) }}>{LEIDIR[x].n}</button>)}</div>
      <p className="talning">{k + 1} / {L.s.length}, {node ? 'í eitli' : 'í vefnum'}</p><h2>{s.t}</h2><Mal>{s.x} <H b={s.b} /></Mal>
      <div className="takkar"><button type="button" disabled={!k} onClick={() => setK(k - 1)}>Til baka</button><button type="button" className="adal" onClick={() => { if (k < L.s.length - 1) setK(k + 1); else { setLeid(leid === 'hud' ? 'aftur' : leid === 'aftur' ? 'veira' : 'hud'); setK(0) } }}>{k < L.s.length - 1 ? 'Áfram' : leid === 'hud' ? 'Sami sýkill aftur' : leid === 'aftur' ? 'Prófa veiru' : 'Byrja aftur'}</button></div></>
  ) : ham === 'klon' ? (
    <><p className="talning">{kl.fundin} {kl.fundin === 1 ? 'sýkli' : 'sýklum'} eytt</p><h2>{KT[kl.stig][0]}</h2><Mal>{KT[kl.stig][1]} <H b={KT[kl.stig][2]} /></Mal>
      <div className="takkar">{kl.stig === 'bundin' && <button type="button" className="adal" onClick={() => setKl({ ...kl, stig: 'fjolgun', fundin: kl.fundin + 1 })}>Kalla á T-hjálparfrumu</button>}{(kl.stig === 'motefni' || kl.stig === 'bilud') && <button type="button" className="adal" onClick={nyrVaki}>Næsti sýkill</button>}
        {(kl.stig === 'bundin' || kl.stig === 'bilud') && <button type="button" onClick={() => setKl({ ...kl, stig: kl.stig === 'bilud' ? 'bundin' : 'bilud' })}>{kl.stig === 'bilud' ? 'Fá T-hjálparfrumurnar aftur' : 'Hvað ef T-hjálparfrumurnar vantar?'}</button>}</div></>
  ) : ham === 'minni' ? <MinniBlad /> : ham === 'motefni' ? (
    <><h2>Mótefni</h2><Mal>{hl === 'stofn' ? 'Fasti hlutinn í stofninum (Fc) ræður flokknum og hvaða verkefni mótefnið sinnir, til dæmis hvort átfruma tekur við því eða hvort það ræsir þáttakerfið.' : hl === 'bundid' ? 'Liðamótin leyfa örmunum að hreyfast, svo eitt mótefni getur bundist tveimur sýklum samtímis og kekkt þá saman.' : 'Dæmigert IgG-mótefni er úr fjórum keðjum: tveimur þungum og tveimur léttum. Breytilegir endar armanna mynda tvo eins bindistaði fyrir mótefnavaka.'} <H b={hl === 'bundid' ? 'Gu 438; Ja 141' : hl === 'stofn' ? 'Gu 438; Ja 27, 141' : 'Gu 437; Ja 141'} /></Mal>
      <div className="valkostir i-rod"><button type="button" aria-pressed={hl === 'endar'} onClick={() => setHl('endar')}>Bindistaðir</button><button type="button" aria-pressed={hl === 'bundid'} onClick={() => setHl('bundid')}>Tveir sýklar í einu</button></div>
      <h3 className="lidan">Flokkarnir fimm</h3><div className="valkostir i-rod">{FLOKKAR.map((x, i) => <button key={x[0]} type="button" aria-pressed={i === fl} onClick={() => setFl(i)}>{x[0]}</button>)}</div>
      <Mal><strong>{f[0]}, {f[1]} mótefna í blóði.</strong> {f[2]} <H b="Gu 438; Ja 423, 424, 426" /></Mal>{f[0] === 'IgE' && <p className="smatt"><a href="#/ofnaemi">Sjá hvernig IgE veldur ofnæmi</a></p>}</>
  ) : <Prof spurningar={SPURN} />
  if (ham === 'saga') return <Suspense fallback={null}><Saga heim={heim} flipar={{ titill: 'Ónæmiskerfið', ham, hamir: HAMIR, onHam: (x) => { setHam(x as Ham); setK(0) } }} /></Suspense>
  return (
    <Leiksvid titill="Ónæmiskerfið" heim={heim} ham={ham} hamir={HAMIR} onHam={(x) => { setHam(x); kyn.nulla(); setK(0) }} lykill={ham === 'heild' ? kyn.lykill : ham === 'minni' || ham === 'prof' ? ham : `${ham}${leid}${k}${kl.stig}${kl.rangt}${fl}${hl}`} blad={blad} nidri={ham === 'minni' && <Minnisrit />}>
      {ham === 'heild' ? <Strigi key="o" horn={KYNH} hlidrun={0.1} ljomi={0.3} lysing="Beinmergur, hóstarkirtill, eitlar, milta og hálskirtlar á sínum stað í líkamanum"><Suspense fallback={null}><Kort lysa={kyn.valid ? KYN.find((x) => x.id === kyn.valid)!.net! : null} onVelja={(id) => { const x = KYN.find((q) => q.net!.includes(id)); if (x) kyn.smella(x.id) }} />{KYN.filter((x) => kyn.sest(x.id)).map((x) => <Merki key={x.id} position={x.p!} hlid={x.hl! * (MJO ? 0.5 : 1)} texti={x.n} flokkur={kyn.valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => kyn.smella(x.id)} />)}</Suspense></Strigi>
        : ham === 'klon' ? <Strigi key="k" horn={LEITA} hlidrun={0.12} ljomi={0.25} min={5} lysing="B-frumur með ólíka viðtaka og sýkill með mótefnavaka"><Suspense fallback={null}><Klonsena vaki={kl.vaki} rod={kl.rod} stig={kl.stig} rangt={kl.rangt} onVelja={(i) => setKl(kl.rod[i] === kl.vaki ? { ...kl, stig: 'bundin', rangt: null } : { ...kl, rangt: i })} /></Suspense></Strigi>
        : ham === 'minni' ? <Strigi key="m" horn={MIN} hlidrun={0.12} ljomi={0.3} min={5} lysing="Æð með sýklum og mótefnum"><Suspense fallback={null}><Minnissena /></Suspense></Strigi>
          : ham === 'motefni' || ham === 'prof' ? <Strigi key="a" horn={MIDJA} hlidrun={0.12} ljomi={0.3} min={5} lysing="Mótefni í þrívídd"><Suspense fallback={null}><Motefnasena hluti={ham === 'prof' ? 'heild' : hl} /></Suspense></Strigi>
            : <Strigi key="s" horn={node ? NODE : VEFUR} hlidrun={0.12} ljomi={0.3} min={5} max={60} lysing={`${s.t}. ${s.x}`}><Suspense fallback={null}>{leid === 'veira' ? <Ondunarvefur id={s.id} /> : <Hudvefur id={s.id} />}<Eitilsena id={s.id} veira={leid === 'veira'} /></Suspense></Strigi>}
      {(ham === 'motefni') && <p className="heimildarlina">Mæld lögun mótefnis úr mús, Protein Data Bank <H r={['pdb']} /></p>}
    </Leiksvid>
  )
}

import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import { LinaGraf } from '../sameiginlegt/LinaGraf'
import { Sagarit } from '../sameiginlegt/Sagarit'
import { useTif } from '../sameiginlegt/tif'
import { AR, armarVodva, Armur, armurLods, kraftur, LITIR, togkraftur } from './Armur'
import { Einingar, HE, nullHE, STAERD, virkar } from './Einingar'
import { G3, Gerdir, nullG3, type Gerd } from './Gerdir'
import { kippa, Nemar, NLIT, nullSK, SK } from './Nemar'
import { Treflar, TR } from './Treflar'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { SPURN } from '../spurn/kraftur'
import { MJO, useKynning, type Hluti } from '../../liffaerin/Kynning'
import { Merki } from '../../svid/Merki'
import '../stod.css'

type Ham = 'heild' | 'stong' | 'hradi' | 'einingar' | 'nemar' | 'gerdir'
const simi = matchMedia('(max-width: 760px)').matches
const ARM: Horn = simi ? { fra: [-19, 0.9, 11.4], a: [0, -0.7, 1.5] } : { fra: [-13.6, 0.9, 7.7], a: [0, -0.75, 0.7] }
const EIN: Horn = simi ? { fra: [0.2, 0.3, 22.5], a: [0.15, -0.1, 0] } : { fra: [0.6, 0.6, 15], a: [0.5, 0.2, 0] }
const TREFL: Horn = simi ? { fra: [1, 0.8, 13.5], a: [0.3, -1, 0] } : { fra: [1.6, 1.8, 12.4], a: [0.3, 0, 0] }, NEM: Horn = simi ? { fra: [0.4, 0.2, 24.5], a: [0.3, -1.1, 0] } : { fra: [0.8, 0.9, 17], a: [0.3, -0.45, 0] }
const GER: Horn = simi ? { fra: [0.4, -0.5, 25], a: [0.1, -1.5, 0] } : { fra: [0.8, 0.3, 17.4], a: [0.1, -0.75, 0] }
const tala = (x: number, n = 1) => x.toFixed(n).replace('.', ',')
const FERILL = Array.from({ length: 121 }, (_, i) => { const v = -0.4 + (i / 120) * 1.4; return [v, kraftur(v)] as [number, number] })
const BYRDI: [number, string][] = [[0.02, 'Egg'], [0.12, 'Kaffibolli'], [0.4, 'Innkaupapoki'], [0.95, 'Þung lyfta']]
const GERDIR: Record<Exclude<Gerd, 'allar'>, { h: string; t: string; b: string }[]> = {
  beina: [
    { h: 'Hver þráður fyrir sig', t: 'Langar, þverrákóttar frumur. Þráðurinn hlýðir bara sinni eigin taug og smitar ekki nágrannann.', b: 'Gr 25; Gu 71, 80' },
    { h: 'Hraður og stiglaus', t: 'Kippurinn er stuttur, svo boð sem koma þétt leggjast saman í stífkrampa. Þannig heldurðu stöðugu taki.', b: 'Gu 80' },
  ],
  hjarta: [
    { h: 'Frumur í neti', t: 'Greinóttar, þverrákóttar frumur tengjast með millidiskum. Jónir renna á milli þeirra og boðið berst um allan vöðvann.', b: 'Gu 101, 102' },
    { h: 'Aldrei stífkrampi', t: 'Boðspennan helst uppi í 0,2 til 0,3 sekúndur og nýtt boð kemst ekki að á meðan. Hjartað nær því alltaf að slaka og fyllast.', b: 'Gu 102, 103' },
    { h: 'Ca²⁺ að utan', t: 'Ca²⁺ kemur líka inn um T-píplurnar. Án þess yrði samdrátturinn mun veikari.', b: 'Gu 103' },
  ],
  slettur: [
    { h: 'Engar rendur', t: 'Aktínið festist í þéttikorn sem eru dreifð um frumuna, svo engar rendur sjást. Fruman getur styst um allt að 80%.', b: 'Gu 92' },
    { h: 'Annar rofi', t: 'Hér er ekkert trópónín. Ca²⁺ binst kalmódúlíni sem ræsir ensím, og það kveikir á mýósínhausnum.', b: 'Gu 93, 94' },
    { h: 'Hægur og sparneytinn', t: 'Samdráttur tekur 1 til 3 sekúndur. Vöðvinn getur haldið spennu í marga tíma með örlitlu af orku.', b: 'Gu 93' },
  ],
}

const KYN: Hluti[] = [
  { id: 'tvi', n: 'Tvíhöfði', la: 'Biceps brachii', x: 'Beygir olnbogann. Því þykkari sem vöðvinn er, því fleiri þræðir toga hlið við hlið. Hver fersentimetri af þverskurðinum getur togað með 3 til 4 kílóa krafti. Ef hann er ekkert notaður í margar vikur rýrnar hann.', b: 'Gu 80–82', p: [-0.35, 1.45, 0.55], hl: 90 },
  { id: 'thri', n: 'Þríhöfði', la: 'Triceps brachii', x: 'Togar á móti og réttir úr olnboganum. Þegar vöðvarnir tveir toga jafn mikið stendur handleggurinn kyrr. Þannig stýrirðu hvar höndin stoppar.', b: 'Gu 81', p: [-0.25, 1.5, -0.55], hl: -90 },
  { id: 'festa', n: 'Festan', x: 'Sin tvíhöfðans festist um 5 cm framan við olnbogann en höndin er margfalt lengra í burtu. Þess vegna þarf vöðvinn að toga margfalt fastar en lóðið er þungt.', b: 'Gu 81; Gr 731', p: [-0.35, 0.2, 0.42], hl: -90 },
  { id: 'lod', n: 'Lóðið', x: 'Þyngdin togar á móti. Því þyngra sem lóðið er, því hægar styttist vöðvinn. Ef það verður of þungt fyrir hann lengist hann og lóðið sígur.', b: 'Gu 78–79', r: ['katz39'], p: [0.05, -1.75, 3.06], hl: -90 },
]

export default function Kraftur({ heim }: { heim: () => void }) {
  const PS = useProfa<Ham>('heild', SPURN), { ham, setHam } = PS, [phi, setPhi] = useState(90), [lod, setLod] = useState(5), [upp, setUpp] = useState(false)
  const [P, setP] = useState(0.5), [a, setA] = useState(1), [inn, setInn] = useState(false), [rep, setRep] = useState(0), [aftur, setAftur] = useState(false)
  const [drif, setDrif] = useState(0.12), [takt, setTakt] = useState(false), [teyg, setTeyg] = useState(0), [alfa, setAlfa] = useState(0), [gamma, setGamma] = useState(true), [gerd, setGerd] = useState<Gerd>('allar'), [hz, setHz] = useState(1)
  const kynning = useKynning(KYN, { n: 'Hvað ræður því hve sterkur vöðvi er?', allt: 'Allur handleggurinn', texti: <>
    <Mal>Þrennt skiptir mestu: hve þykkur vöðvinn er, hve marga þræði taugarnar virkja og hvar sinin festist á beinið. <H b="Gu 80–81" /></Mal>
    <Mal>Heilinn virkjar aðeins eins marga þræði og þarf. Þess vegna geturðu bæði haldið laust á eggi og lyft þungri byrði með sömu vöðvum. <H b="Gu 80" /></Mal>
  </> })
  useTif(ham === 'hradi' || ham === 'nemar' || ham === 'einingar' ? 120 : 0)
  useEffect(() => { AR.sjalf = ham === 'hradi'; AR.bid = 0; if (ham === 'stong') AR.mPhi = phi; if (ham === 'heild') { setPhi(90); setLod(5); setUpp(false); AR.mPhi = 90 } if (ham === 'einingar') nullHE(); if (ham === 'nemar') { nullSK(); setTeyg(0); setAlfa(0) } if (ham === 'gerdir') nullG3() }, [ham, PS.T])
  useEffect(() => { AR.mPhi = phi; AR.lod = lod; AR.upp = upp }, [phi, lod, upp])
  useEffect(() => { AR.P = P; AR.a = a }, [P, a])
  useEffect(() => { TR.m = (rep / 70) * (aftur ? 0.3 : 1) }, [rep, aftur])
  useEffect(() => { HE.drif = drif; HE.takt = takt }, [drif, takt])
  useEffect(() => { SK.mTeyg = teyg; SK.mAlfa = alfa; SK.gamma = gamma }, [teyg, alfa, gamma])
  useEffect(() => { G3.hz = hz }, [hz])
  // Atriðin sem birtast þegar spurningu er svarað í „Prófa mig“.
  useSvarsena(PS, (h, x) => {
    if (h === 'stong') { setPhi(90); setLod(5); setUpp(x === 'upp') }
    if (h === 'hradi') { setInn(x === 'spe'); setAftur(false); setA(1); if (x === 'spe') setRep(70); else setP(+x) }
    if (h === 'einingar') { setTakt(false); setDrif(+x) }
    if (h === 'nemar') { setGamma(x !== 'gamma'); setAlfa(x === 'alfa' ? 1 : x === 'gamma' ? 0.7 : 0); if (x === 'kipp') { const id = setTimeout(kippa, 900); return () => clearTimeout(id) } }
    if (h === 'gerdir') { setGerd(x as Gerd); setHz(x === 'hjarta' ? 20 : 1) }
  })
  const ferill = useMemo(() => FERILL.map(([x, y]) => [x, y * a] as [number, number]), [a])
  const F = togkraftur(phi, lod, upp), rV = armarVodva(phi, upp), rL = armurLods(phi)

  const stong = <>
    <Mal className="smatt">Sinin festist miklu nær olnboganum en lóðið. Breyttu horninu og þyngdinni og sjáðu hve fast vöðvinn þarf að toga. <H b="Gu 81" /></Mal>
    <h2>{upp ? 'Þríhöfðinn réttir' : phi < 40 ? 'Næstum útréttur' : phi > 115 ? 'Kreppt að öxl' : 'Stuttur armur, mikið tog'}</h2>
    <Mal className="meginmal lagmark">{upp ? <>Nú togar trissan höndina upp og þríhöfðinn þarf að halda á móti. Vöðvar geta bara togað, aldrei ýtt. Þess vegna vinna þeir í pörum. <H b="190; Gu 81" /></>
      : phi < 40 ? <>Lóðið hangir nærri beint undir olnboganum. Þá þarf lítið til að halda því, en vöðvinn togar líka næstum eftir beininu og lyftir illa. <H b="Gu 81" /></>
        : <>Sinin festist rétt framan við olnbogann en lóðið hangir úti í hendi. Vöðvinn þarf því að toga margfalt fastar en þyngdin segir. <H b="Gu 81; Gr 731" /></>}</Mal>
    <div className="styrkur"><label>Olnbogi: {phi}°<input type="range" min={5} max={135} value={phi} onChange={(x) => setPhi(+x.target.value)} /></label></div>
    <div className="styrkur"><label>Lóð: {lod} kg<input type="range" min={1} max={15} value={lod} onChange={(x) => setLod(+x.target.value)} /></label></div>
    <div className="valkostir i-rod"><button type="button" aria-pressed={!upp} onClick={() => setUpp(false)}>Lóð í hendi</button><button type="button" aria-pressed={upp} onClick={() => setUpp(true)}>Trissa að ofan</button></div>
    <div className="maelar thett"><div><span style={{ color: LITIR.vodvi }}>{upp ? 'Þríhöfði' : 'Tvíhöfði'} togar</span><b>{Math.round(F)} kg</b></div><div><span>Miðað við lóðið</span><b>{tala(rL / rV)}-falt</b></div></div>
    <Mal className="smatt">Á móti kemur hraði: höndin færist {tala(Math.max(1, 31 / rV), 0)} sinnum lengra en festan. Reiknað út frá þessu líkani, eins og einn vöðvi héldi öllu og handleggurinn sjálfur væri þyngdarlaus. Þar sem vöðvinn togar á milli áss og byrðar er þetta vogarstöng af þriðju gerð. <H r={['cox17']} /></Mal>
  </>
  const p = P / a, stada = p < 0.975 ? 0 : p <= 1.025 ? 1 : p < 1.146 ? 2 : 3
  const LYSING: [string, string, string, string[]][] = [
    ['Lyfta', 'Vöðvinn togar fastar en lóðið og styttist. Því þyngra sem lóðið er, því hægar gengur það.', 'Gu 78, 79', []],
    ['Halda', 'Krafturinn er jafn þunganum. Vöðvinn erfiðar en lengdin breytist ekki. Þetta er kyrrstöðusamdráttur (ísómetrískur).', 'Gu 79', []],
    ['Síga', 'Lóðið er þyngra en vöðvinn ræður við að lyfta. Hann lengist á meðan hann bremsar og þolir þá meira en í kyrrstöðu, um 15% í olnbogabeygjum.', '', ['katz39', 'chapman05']],
    ['Gefur eftir', 'Lóðið er of þungt til að bremsa. Handleggurinn réttist hratt.', '', ['katz39']],
  ]
  const innval = <div className="valkostir i-rod"><button type="button" aria-pressed={!inn} onClick={() => setInn(false)}>Handleggurinn</button><button type="button" aria-pressed={inn} onClick={() => setInn(true)}>Harðsperrur</button></div>
  const hradiBlad = <>
    <Mal className="smatt">Vöðvi getur lyft, haldið á móti eða látið síga. Hér sérðu hvað ræður því og hvers vegna harðsperrur koma helst af því að síga.</Mal>
    {!inn ? <><h2>{LYSING[stada][0]}</h2><Mal className="meginmal lagmark">{LYSING[stada][1]} <H b={LYSING[stada][2] || undefined} r={LYSING[stada][3]} /></Mal>
      {innval}
      <LinaGraf x={[-0.4, 1]} y={[0, 1.25]} linur={[...(a < 1 ? [{ p: FERILL, litur: '#7d5a63', brot: true }] : []), { p: ferill, litur: '#ff9ac8' }]} nu={() => [AR.bid > 0 ? 0 : AR.v, P]} asar={['Hraði', 'Kraftur']} merki={[{ x: -0.24, t: 'Lengist' }, { x: 0, t: '0' }, { x: 0.45, t: 'Styttist' }]} lysing="Kraftur vöðva eftir hraða samdráttar" h={148} />
      <div className="styrkur"><label>Lóð: {Math.round(P * 100)}% af mesta krafti<input type="range" min={0.05} max={1.25} step={0.01} value={P} onChange={(x) => setP(+x.target.value)} /></label></div>
      <div className="styrkur"><label>Áreynsla: {Math.round(a * 100)}%<input type="range" min={0.2} max={1} step={0.01} value={a} onChange={(x) => setA(+x.target.value)} /></label></div>
      <Mal className="smatt">Vöðvinn nýtir orkuna mest við um 30% af mesta hraða. <H b="Gu 78" /></Mal></>
      : <><h2>{rep === 0 ? 'Heilir vöðvatreflar' : aftur ? 'Vöðvinn hefur aðlagast' : 'Z-línurnar rofna'}</h2>
        <Mal className="meginmal lagmark">{aftur ? <>Viku síðar veldur sama æfing miklu minni skemmdum. Ein skýringin er að sarkómerum fjölgi í þráðunum. <H r={['proske01']} /></> : <>Þegar vöðvi lengist undir miklu álagi geta sarkómerar ofteygst og rofnað. Eymslin koma daginn eftir. Það gerist miklu frekar þegar þú sígur en þegar þú lyftir. <H r={['proske01']} /></>}</Mal>
        {innval}
        <div className="styrkur"><label>Sigið rólega með mestu þyngd: {rep} sinnum<input type="range" min={0} max={70} value={rep} onChange={(x) => setRep(+x.target.value)} /></label></div>
        <div className="valkostir i-rod"><button type="button" aria-pressed={!aftur} onClick={() => setAftur(false)}>Fyrsta skipti</button><button type="button" aria-pressed={aftur} onClick={() => setAftur(true)}>Viku síðar</button></div>
        <div className="maelar thett"><div><span style={{ color: '#ffb03a' }}>Raskaðar</span><b>{Math.round(TR.m * 13)}%</b></div><div><span style={{ color: '#ff7a4a' }}>Eyðilagðar</span><b>{Math.round(TR.m * 15)}%</b></div></div>
        <Mal className="smatt">Mælt var eftir 70 endurtekningar hjá fimm óþjálfuðum sem misstu mikinn kraft. Þá voru 13% Z-lína raskaðar og 15% eyðilagðar. Talan á milli og seinna skiptið eru einföldun. <H r={['lauritzen09']} /></Mal></>}
  </>
  const nv = virkar(HE.d), v = HE.val
  const einBlad = <>
    <Mal className="smatt">Sömu vöðvar geta haldið á eggi og lyft þungu. Breyttu kraftinum og sjáðu hvernig mænan skammtar hann. <H b="Gu 80" /></Mal>
    <h2>{v >= 0 ? `Eining með ${STAERD[v]} þræði` : takt ? 'Allar í takt' : nv < 7 ? 'Litlu einingarnar byrja' : nv < STAERD.length ? 'Stærri bætast við' : 'Allar með'}</h2>
    <Mal className="meginmal lagmark">{v >= 0 ? <>Ein taugafruma og allir þræðirnir sem hún stjórnar heita hreyfieining. Þræðirnir liggja dreifðir innan um aðra. <H b="Gu 80" /></>
      : takt ? <>Ef allar einingar kipptust við í einu myndi höndin titra. Mænan dreifir boðunum svo ein tekur við af annarri. <H b="Gu 80" /></>
        : nv < 7 ? <>Minnstu taugafrumurnar eru næmastar og fara fyrst af stað. Hver þeirra stjórnar fáum þráðum, svo krafturinn vex í örsmáum þrepum. <H b="Gu 80" r={['henneman65']} /></>
          : <>Þegar þarf meiri kraft svara stærri taugafrumur og hinar senda örar. Stærstu einingarnar geta verið 50 sinnum sterkari en þær minnstu. <H b="Gu 80" r={['milner73']} /></>}</Mal>
    <div className="styrkur"><label>Kraftur sem þarf: {Math.round(drif * 100)}%<input type="range" min={0} max={1} step={0.01} value={drif} onChange={(x) => setDrif(+x.target.value)} /></label></div>
    <div className="valkostir i-rod">{BYRDI.map(([k, t]) => <button key={t} type="button" aria-pressed={Math.abs(drif - k) < 0.005} onClick={() => setDrif(k)}>{t}</button>)}</div>
    <div className="maelar thett"><div><span>Virkar einingar</span><b>{nv} af {STAERD.length}</b></div><div><span>Þræðir með</span><b>{STAERD.slice(0, nv).reduce((s, x) => s + x, 0)} af 331</b></div></div>
    <div className="valkostir i-rod"><button type="button" aria-pressed={takt} onClick={() => setTakt(!takt)}>{takt ? 'Dreifa boðunum aftur' : 'Hvað ef allar slá í takt?'}</button></div>
    <Mal className="smatt">Smelltu á taugafrumu til að sjá þræðina hennar. Raunverulegur vöðvi hefur miklu fleiri einingar. Í barkakýli eru 2 eða 3 þræðir í hverri en nokkur hundruð í sólavöðva. Sýnt hægt. <H b="Gu 80" /></Mal>
  </>
  const thogn = SK.alfa > 0.25 && !SK.gamma && SK.hz[0] < 3
  const nemBlad = <>
    <Mal className="smatt">Mænan þarf að vita hve langur og spenntur vöðvinn er til að geta stýrt honum. Tveir nemar segja henni það. <H b="Gu 657" /></Mal>
    <h2>{SK.refl > 0.15 ? 'Teygjuviðbragð' : thogn ? 'Spólan þagnar' : SK.hemja > 0.28 ? 'Sinin hemur' : SK.alfa > 0.25 ? 'Báðar taugar með' : SK.teyg > 0.25 ? 'Vöðvinn er teygður' : 'Tveir nemar'}</h2>
    <Mal className="meginmal lagmark">{SK.refl > 0.15 ? <>Snöggur kippur ærir Ia-taugina. Hún tengist hreyfitaugafrumunni beint, svo vöðvinn togar strax á móti. <H b="Gu 658" /></>
      : thogn ? <>Þegar γ vantar slaknar á vöðvaspólunni um leið og vöðvinn styttist. Mænan fréttir þá ekkert af lengdinni. <H b="Gu 659" /></>
        : SK.hemja > 0.28 ? <>Mikil spenna í sininni ertir Ib-taugina. Millifruma hemur þá hreyfitaugafrumuna, líklega til að vernda vöðva og sin. <H b="Gu 661" /></>
          : SK.alfa > 0.25 ? <>α- og γ-taugar fara oftast af stað saman. γ togar í enda vöðvaspólunnar svo miðjan helst strekkt þótt vöðvinn styttist. <H b="Gu 659" /></>
            : SK.teyg > 0.25 ? <>Miðja vöðvaspólunnar teygist og Ia og II senda örar. Sinin finnur lítið fyrr en vöðvinn spennist. <H b="Gu 657, 658" /></>
              : <>Vöðvaspólan mælir lengd vöðvans og hve hratt hún breytist. Golgi-neminn í sininni mælir spennuna. <H b="Gu 657, 661" /></>}</Mal>
    <div className="styrkur"><label>Teygja á vöðvanum<input type="range" min={0} max={1} step={0.01} value={teyg} onChange={(x) => setTeyg(+x.target.value)} /></label></div>
    <div className="styrkur"><label>Spenna vöðvann<input type="range" min={0} max={1} step={0.01} value={alfa} onChange={(x) => setAlfa(+x.target.value)} /></label></div>
    <div className="takkar"><button type="button" className="adal" onClick={kippa}>Kippa snöggt í</button><button type="button" aria-pressed={!gamma} onClick={() => { setGamma(!gamma); if (gamma) setAlfa(Math.max(alfa, 0.7)) }}>{gamma ? 'Hvað ef γ-taugin þagnar?' : 'Tengja γ aftur'}</button></div>
    <ul className="lykill i-rod"><li><i style={{ background: NLIT.ia }} />Ia</li><li><i style={{ background: NLIT.ii }} />II</li><li><i style={{ background: NLIT.ib }} />Ib</li><li><i style={{ background: NLIT.alfa }} />α</li><li><i style={{ background: NLIT.gamma }} />γ</li></ul>
    <Mal className="smatt">Nýrri rannsóknir sýna að boð frá Golgi-nemum geta líka örvað vöðvann, til dæmis þegar þú stendur eða gengur. Hemjunin er því bara hluti af myndinni. <H r={['nichols18']} /></Mal>
  </>
  const gerval = <div className="valkostir i-rod">{([['allar', 'Allar'], ['beina', 'Beinagrindar'], ['hjarta', 'Hjarta'], ['slettur', 'Sléttur']] as [Gerd, string][]).map(([k, t]) => <button key={k} type="button" aria-pressed={gerd === k} onClick={() => setGerd(k)}>{t}</button>)}</div>
  const gerBlad = <>
    <Mal className="smatt">Allir vöðvar toga, en ekki eins. Hjartað má aldrei festast í samdrætti og sléttur vöðvi þarf að geta haldið spennu lengi. Hér sérðu hvað er ólíkt í þeim. <H b="Gu 93, 103" /></Mal>
    {gerd === 'allar' ? <><h2>{hz <= 2 ? 'Sama boð, þrjú svör' : hz < 12 ? 'Hjartað sleppir boðum' : 'Tveir halda, hjartað slær'}</h2><Mal className="meginmal lagmark">{hz <= 2 ? <>Beinagrindarvöðvinn kippist við og er strax búinn. Hjartað er þrefalt lengur. Slétti vöðvinn er varla byrjaður þegar hinir slaka. <H b="Gu 93, 104" /></> : <>Hjartavöðvinn tekur ekki við nýju boði á meðan sá fyrri stendur yfir. Hann slakar því alltaf á milli slaga, en hinir tveir festast í samdrætti. <H b="Gu 80, 103" /></>}</Mal></>
      : <><h2>{{ beina: 'Beinagrindarvöðvi', hjarta: 'Hjartavöðvi', slettur: 'Sléttur vöðvi' }[gerd]}</h2><Mal sem="div" className=""><dl className="stadreyndir">{GERDIR[gerd].map((x) => <div key={x.h}><dt>{x.h}</dt><dd>{x.t} <H b={x.b} /></dd></div>)}</dl></Mal></>}
    {gerval}
    <div className="styrkur"><label>Boð: {hz} á sekúndu<input type="range" min={1} max={40} value={hz} onChange={(x) => setHz(+x.target.value)} /></label></div>
    {gerd === 'allar' && <Mal className="smatt">Rauntími. Hjartað og slétti vöðvinn eru ert með rafskauti hér, en í líkamanum stjórna þau sér að miklu leyti sjálf.</Mal>}
  </>
  return (
    <Leiksvid titill="Kraftur" heim={heim} ham={PS.flipi} hamir={[['heild', 'Handleggurinn'], ['stong', 'Vogarstöngin'], ['hradi', 'Lyfta og síga'], ['einingar', 'Hreyfieiningar'], ['nemar', 'Nemar í vöðva og sin'], ['gerdir', 'Þrjár vöðvagerðir'], ['profa', 'Prófa mig']]} onHam={(x) => { kynning.nulla(); setHam(x) }} lykill={PS.profa ? 'profa' : ham === 'heild' ? kynning.lykill : ham} blad={PS.blad ?? { heild: kynning.blad, stong, hradi: hradiBlad, einingar: einBlad, nemar: nemBlad, gerdir: gerBlad }[ham]}
      nidri={ham === 'einingar' ? <Sagarit key="e" nafn="Kraftur vöðvans yfir tíma" bil={[-0.04, 1]} rodir={[{ saga: () => HE.saga, litur: '#ff9ac8' }]} linur={[{ v: 0, t: 'Slakur', litur: '#a98e8a' }]} eining={(x) => `${Math.round(x * 100)}%`} />
        : ham === 'nemar' ? <Sagarit key="n" nafn="Taugaboð frá Ia, II og Ib" bil={[-0.1, 3.8]} rodir={[{ saga: () => SK.saga[0], litur: NLIT.ia }, { saga: () => SK.saga[1], litur: NLIT.ii }, { saga: () => SK.saga[2], litur: NLIT.ib }]} linur={[{ v: 2.7, t: 'Ia: lengd, hraði', litur: NLIT.ia }, { v: 1.35, t: 'II: lengd', litur: NLIT.ii }, { v: 0, t: 'Ib: spenna', litur: NLIT.ib }]} eining={() => ''} />
          : ham === 'gerdir' ? <Sagarit key="g" nafn="Samdráttur vöðvagerðanna þriggja" bil={[-0.05, 1.05]} rodir={[...(gerd === 'allar' || gerd === 'beina' ? [{ saga: () => G3.sB, litur: '#ff9ac8' }] : []), ...(gerd === 'allar' || gerd === 'hjarta' ? [{ saga: () => G3.sH, litur: '#ffc45a' }] : []), ...(gerd === 'allar' || gerd === 'slettur' ? [{ saga: () => G3.sS, litur: '#8fd0ff' }] : [])]} linur={gerd === 'allar' ? [{ v: 0.95, t: 'Beinagrindar', litur: '#ff9ac8' }, { v: 0.5, t: 'Hjarta', litur: '#ffc45a' }, { v: 0.05, t: 'Sléttur', litur: '#8fd0ff' }] : []} eining={gerd === 'allar' ? () => '' : (x) => `${Math.round(Math.max(0, x) * 100)}%`} /> : undefined}>
      {ham === 'heild' || ham === 'stong' || (ham === 'hradi' && !inn) ? <Strigi key="a" horn={ARM} hlidrun={0.12} ljomi={0.3} lysing="Handleggur með vöðvum sem halda á lóði"><Suspense fallback={null}>{ham === 'heild' ? <Armur orvar={false}>{KYN.filter((x) => kynning.sest(x.id)).map((x) => <Merki key={x.id} position={x.p!} hlid={x.hl! * (MJO ? 0.5 : 1)} texti={x.n} flokkur={kynning.valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => kynning.smella(x.id)} />)}</Armur> : <Armur orvar={ham === 'stong'} />}</Suspense></Strigi>
        : ham === 'hradi' ? <Strigi key="t" horn={TREFL} hlidrun={0.12} ljomi={0.3} lysing="Vöðvatreflar með Z-línum sem rofna"><Treflar /></Strigi>
          : ham === 'einingar' ? <Strigi key="e" horn={EIN} hlidrun={0.13} ljomi={0.35} lysing="Hreyfitaugafrumur í mænu og þverskurður af vöðva"><Einingar /></Strigi>
            : ham === 'nemar' ? <Strigi key="n" horn={NEM} hlidrun={0.13} ljomi={0.3} lysing="Vöðvaspóla, sin og taugabrautir í mænu"><Nemar /></Strigi>
              : <Strigi key="g" horn={GER} hlidrun={0.13} ljomi={0.3} lysing="Beinagrindarvöðvi, hjartavöðvi og sléttur vöðvi"><Gerdir val={gerd} /></Strigi>}
    </Leiksvid>
  )
}

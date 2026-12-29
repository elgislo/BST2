import { useEffect, useMemo, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import { LinaGraf } from '../sameiginlegt/LinaGraf'
import { Sagarit } from '../sameiginlegt/Sagarit'
import { useTif } from '../sameiginlegt/tif'
import { aflAf, HL, hlutar, klukka, nyttHlaup, VEGIR } from './hlaup'
import { IDKUN, MOS, Mosaik, nullTH, TH, Tveir } from './Thraedir'
import { OLIT, STADIR, Vel } from './Vel'
import { Voxtur, VX, type Saga } from './Voxtur'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { SPURN } from '../spurn/orka'
import { useKynning, type Hluti } from '../../liffaerin/Kynning'
import { Merki } from '../../svid/Merki'
import '../stod.css'

type Ham = 'heild' | 'hlaup' | 'gerdir' | 'threyta' | 'voxtur'
type Thr = 'sprettur' | 'lang' | 'halda'
const simi = matchMedia('(max-width: 760px)').matches
const VEL: Horn = simi ? { fra: [0.2, 0.4, 25], a: [0.1, -1.6, 0] } : { fra: [0.67, 0.7, 17], a: [0.45, -0.1, 0] }
const TVE: Horn = simi ? { fra: [0.3, 0.3, 23], a: [0.2, -1.7, 0] } : { fra: [0.3, 0.4, 14.8], a: [-0.05, -0.15, 0] }
const KNI: Horn = simi ? { fra: [0.2, -0.3, 28.5], a: [0.1, -2.5, 0] } : { fra: [0.4, 0.3, 14], a: [0.1, -0.2, 0] }
const tala = (x: number, n = 0) => x.toFixed(n).replace('.', ',')
const milli = (P: [number, number][], x: number) => { for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, b] = P[i - 1], [c, d] = P[i]; return b + ((x - a) / (c - a)) * (d - b) } return P[P.length - 1][1] }
const ferill = (f: (x: number) => number, a: number, b: number, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return [x, f(x)] as [number, number] })
// Bogdanis 1995: kreatínfosfat 19,7% strax eftir sprettinn, 65,0% eftir 1,5 mín og 85,5% eftir 6 mín.
const pcrEftir = (m: number) => milli([[0, 0.197], [0.3, 0.33], [0.6, 0.45], [0.95, 0.55], [1.5, 0.65], [2.5, 0.735], [4, 0.805], [6, 0.855]], m)
const MATUR = [{ n: 'Kolvetnaríkt', m: 240, g: 40 }, { n: 'Blandað', m: 120, g: 20 }, { n: 'Fituríkt', m: 85, g: 6 }]
const styrkur = (v: number) => 30 * (1 - Math.exp(-Math.pow(v / 3, 1.3)))
const stofn = (v: number) => milli([[0, 0], [4.3, 19.3], [12.9, 31.4]], v)
const flatarmal = (d: number) => milli([[0, 0], [5, 3.5], [14, 8.4]], d), aflgifs = (d: number) => milli([[0, 0], [5, 9], [14, 23]], d)
const skilar = (m: number) => (m <= 3 ? 1 : Math.pow(Math.max(0, 1 - (m - 3) / 17), 1.5))
const haldkr = (s: number) => 1 / (1 + Math.exp((s - 55) / 13))
const Fordi = ({ nafn, v, litur }: { nafn: string; v: number; litur: string }) => <div className="fordi"><span>{nafn}</span><i><b style={{ width: `${Math.round(v * 100)}%`, background: litur }} /></i></div>

const KYN: Hluti[] = [
  { id: 'pcr', n: 'Kreatínfosfat', x: 'Gefur orkuna í stökk og spretti. Það lætur ADP fá fosfatið sitt og úr verður nýtt ATP á broti úr sekúndu. Af fullum krafti klárast birgðirnar á 8 til 10 sekúndum og þá heldurðu ekki sama hraða.', b: 'Gu 1032–1033', p: STADIR.pcr },
  { id: 'gly', n: 'Glýkógen', x: 'Sykurinn sem vöðvinn geymir. Hann er klofinn án súrefnis og gefur ATP 2,5 sinnum hraðar en hvatberarnir, en skilur eftir mjólkursýru. Í löngu hlaupi ræður mestu um úthaldið hve mikið var til af því í byrjun.', b: 'Gu 1032–1033', p: STADIR.gly },
  { id: 'hvat', n: 'Hvatberi', x: 'Brennir sykri og fitu með súrefni og býr til ATP. Hann er hægastur af þessum þremur en getur haldið áfram á meðan næringin endist. Ef súrefnið vantar getur hann ekki unnið og vöðvinn verður að nota hinar leiðirnar.', b: 'Gu 1033', p: STADIR.hvat },
  { id: 'fita', n: 'Fita', x: 'Tekur við þegar glýkógenið minnkar. Eftir 3 til 4 tíma af erfiði kemur meira en helmingur orkunnar úr fitu.', b: 'Gu 1035', p: STADIR.fita },
  { id: 'haed', n: 'Háræð', x: 'Ber súrefni og næringu til vöðvans. Ef þú kreistir fast og heldur klemmir vöðvinn sínar eigin æðar. Þá berst ekkert súrefni og hann verður nær alveg þreyttur á 1 til 2 mínútum.', b: 'Gu 81', p: STADIR.haed },
  { id: 'tref', n: 'Vöðvatreflar', s: 'Treflar', x: 'Hér er orkunni eytt. Treflarnir nota ATP til að toga og stytta vöðvann, og líka til að sleppa takinu aftur. Ef ATP klárast alveg festast þeir og vöðvinn stífnar. Það gerist nokkrum tímum eftir dauðann.', b: 'Gu 78, 82', p: STADIR.tref },
]

export default function Orka({ heim }: { heim: () => void }) {
  const PS = useProfa<Ham>('heild', SPURN), { ham, setHam } = PS, [veg, setVeg] = useState(0), [hr, setHr] = useState<number>(VEGIR[0].v), [met, setMet] = useState<Record<number, number>>({})
  const [syn, setSyn] = useState<'tveir' | 'folk'>('tveir'), [vinna, setVinna] = useState(false), [idk, setIdk] = useState(2)
  const [thr, setThr] = useState<Thr>('sprettur'), [min, setMin] = useState(0), [mat, setMat] = useState(1), [lmin, setLmin] = useState(0), [sek, setSek] = useState(0)
  const [saga, setSaga] = useState<Saga>('thjalfun'), [vik, setVik] = useState(0), [dag, setDag] = useState(0), [man, setMan] = useState(0)
  const kynning = useKynning(KYN, { n: 'Hvaðan fær vöðvinn orku?', allt: 'Allt saman', texti: <>
    <Mal>Vöðvinn gengur fyrir ATP. Hann á aðeins nóg í um 3 sekúndur og þarf því að búa það til jafnóðum. <H b="Gu 1032" /></Mal>
    <Mal>Til þess á hann þrjár leiðir: kreatínfosfat, glýkógen og hvatberana. Því hraðari sem leiðin er, því fyrr tæmist hún. Þess vegna geturðu gengið í marga tíma en aðeins sprett í nokkrar sekúndur. <H b="Gu 1032–1033" /></Mal>
  </> })
  useTif(ham === 'hlaup' || (ham === 'gerdir' && vinna) ? 110 : 0)
  const nullstilla = (i: number) => Object.assign(HL, nyttHlaup(), { m: VEGIR[i].m, x: VEGIR[i].x })
  useEffect(() => { nullstilla(ham === 'hlaup' ? veg : 0); nullTH(); setVinna(false); if (ham === 'heild') Object.assign(HL, { pcr: 0.9, lac: 0.1, gk: 0.95, o2: true, p: 0.5, g: 0.35, a: 0.5 }) }, [ham, PS.T]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { HL.vm = hr }, [hr])
  useEffect(() => { TH.vinna = vinna }, [vinna])
  useEffect(() => { MOS.hlutf = IDKUN[idk][1] }, [idk])
  useEffect(() => {
    if (ham !== 'threyta') return
    if (thr === 'sprettur') Object.assign(HL, { pcr: pcrEftir(min), lac: 0.92 - 0.02 * min, gk: 0.8, o2: true, a: 0.25 + 0.55 * Math.exp(-min / 1.6), g: 0.02, p: 0 })
    if (thr === 'lang') { const M = MATUR[mat], u = Math.min(1, lmin / M.m); Object.assign(HL, { pcr: 0.75 - 0.35 * u, lac: 0.12, gk: (M.g / 40) * (1 - u), o2: true, a: u < 1 ? 0.75 : 0.42, g: u < 1 ? 0.05 : 0, p: 0 }) }
    if (thr === 'halda') { const k = haldkr(sek); Object.assign(HL, { pcr: Math.max(0.05, Math.exp(-sek / 28)), lac: Math.min(0.9, sek / 85), gk: 0.9 - sek / 900, o2: sek === 0, a: sek === 0 ? 0.3 : 0.25 * Math.exp(-sek / 12), g: sek ? 0.6 * k * Math.min(1, sek / 8) : 0, p: sek ? 0.8 * Math.exp(-sek / 20) : 0 }) }
  }, [ham, thr, min, mat, lmin, sek])
  useEffect(() => {
    if (saga === 'thjalfun') VX.m = { d: Math.sqrt(1 + (styrkur(vik) / 100) * 1), tref: 0.78 + 0.22 * (styrkur(vik) / 30), gerv: 1 + stofn(vik) / 100, bv: 0 }
    // Þrefölduð rýrnun svo hún sjáist. Það er sagt á spjaldinu.
    if (saga === 'gifs') VX.m = { d: Math.sqrt(1 - (3 * flatarmal(dag)) / 100), tref: 0.78 * (1 - (2 * flatarmal(dag)) / 100), gerv: 1, bv: 0 }
    if (saga === 'taug') VX.m = { d: 1 - 0.42 * (1 - Math.exp(-man / 4)), tref: 0.78 * (1 - 0.75 * Math.min(1, man / 16)), gerv: Math.max(0.2, 1 - man / 26), bv: Math.min(1, Math.max(0, (man - 1.5) / 20)) }
  }, [saga, vik, dag, man])
  const V = VEGIR[veg]
  useEffect(() => { if (HL.buinn && !(met[veg] <= HL.t)) setMet((m) => ({ ...m, [veg]: HL.t })) })
  const velja = (i: number) => { setVeg(i); setHr(VEGIR[i].v); nullstilla(i); HL.vm = VEGIR[i].v }
  const afStad = () => { nullstilla(veg); HL.vm = hr; HL.gangur = true }
  // Atriðin sem birtast þegar spurningu er svarað í „Prófa mig“.
  useSvarsena(PS, (h2, x) => {
    if (h2 === 'hlaup') { velja(+x); HL.gangur = true }
    if (h2 === 'gerdir') { setSyn('tveir'); setVinna(true) }
    if (h2 === 'threyta') { setThr(x as Thr); if (x === 'sprettur') setMin(3); if (x === 'lang') { setMat(1); setLmin(125) } if (x === 'halda') setSek(60) }
    if (h2 === 'voxtur') { setSaga(x as Saga); if (x === 'thjalfun') setVik(8); if (x === 'gifs') setDag(14); if (x === 'taug') setMan(22) }
  })

  const h = hlutar(HL), tomt = HL.gk <= 0.011, dett = HL.gangur && HL.t > 6 && HL.v < Math.min(7.5, HL.vm) * 0.93, mest = HL.p > HL.g && HL.p > HL.a ? 0 : HL.g > HL.a ? 1 : 2
  const hlaupBlad = <>
    <Mal className="smatt">Hvaðan orkan kemur fer eftir því hve hratt og lengi þú hleypur. Prófaðu ólíkar vegalengdir og fylgstu með birgðunum. <H b="Gu 1033" /></Mal>
    <h2>{HL.buinn ? `Í mark á ${klukka(HL.t)}` : !HL.gangur ? 'Hvernig dreifir þú kröftunum?' : tomt ? 'Veggurinn' : dett ? 'Vöðvinn heldur ekki hraðanum' : ['Kreatínfosfat gefur sprettinn', 'Sykur án súrefnis', 'Súrefnið ber þig'][mest]}</h2>
    <Mal className="meginmal lagmark">{HL.buinn ? <>{h[0] > 0.4 ? 'Mest af orkunni kom úr kreatínfosfati.' : h[1] > 0.4 ? 'Mest af orkunni kom úr sykri án súrefnis.' : h[2] > 0.9 ? 'Næstum öll orkan kom frá hvatberunum.' : 'Leiðirnar þrjár unnu saman.'} Hraðari byrjun er ekki alltaf hraðara hlaup. Breyttu hraðanum á leiðinni og reyndu að bæta þig.</>
      : !HL.gangur ? <>Vöðvinn á ATP í um 3 sekúndur. Eftir það þarf hann að búa það til jafnóðum og á þrjár leiðir til þess. <H b="Gu 1032, 1033" /></>
        : tomt ? <>Glýkógenið er búið. Fitan brennur áfram en gefur orkuna hægar, svo hraðinn dettur niður. <H b="Gu 1032, 1035" /></>
          : dett ? <>Hröðu leiðirnar eru að tæmast og hvatberarnir anna þessu ekki einir. <H b="Gu 1033" /></>
            : [<>Kreatínfosfat réttir ADP fosfatið sitt á augabragði. Birgðirnar duga í 8 til 10 sekúndur af fullum krafti. <H b="Gu 1033" /></>,
              <>Glýkógen er klofið án súrefnis. Það er 2,5 sinnum hraðara en hvatberarnir en skilur eftir mjólkursýru. <H b="Gu 1033" /></>,
              <>Hvatberarnir brenna sykri og fitu með súrefni. Þeir eru hægastir en halda áfram á meðan næring endist. <H b="Gu 1033" /></>][mest]}</Mal>
    <div className="valkostir i-rod">{VEGIR.map((w, i) => <button key={w.n} type="button" aria-pressed={veg === i} onClick={() => velja(i)}>{w.n}</button>)}</div>
    <div className="styrkur"><label>Hraði sem þú reynir: {tala(hr, 1)} m/s<input type="range" min={2.5} max={7.6} step={0.1} value={hr} onChange={(x) => setHr(+x.target.value)} /></label></div>
    <div className="takkar"><button type="button" className="adal" onClick={afStad}>{HL.gangur || HL.buinn ? 'Byrja aftur' : 'Af stað'}</button></div>
    <Fordi nafn={`${HL.s >= 1000 ? tala(HL.s / 1000, 1) + ' km' : Math.floor(HL.s) + ' m'} á ${klukka(HL.t)}`} v={HL.s / V.m} litur="#f6e7e2" />
    <Fordi nafn="Kreatínfosfat" v={HL.pcr} litur={OLIT.p} /><Fordi nafn="Glýkógen" v={HL.gk} litur={OLIT.g} /><Fordi nafn="Mjólkursýra" v={HL.lac} litur={OLIT.lak} />
    {HL.buinn && <div className="skipting" role="img" aria-label={`Kreatínfosfat ${Math.round(h[0] * 100)}%, sykur án súrefnis ${Math.round(h[1] * 100)}%, með súrefni ${Math.round(h[2] * 100)}%`}>{h.map((x, i) => <span key={i} style={{ flexGrow: Math.max(0.02, x), background: [OLIT.p, OLIT.g, OLIT.a][i] }}>{x > 0.13 ? `${Math.round(x * 100)}%` : ''}</span>)}</div>}
    <Mal className="smatt">{met[veg] ? <>Besti tíminn þinn: <b>{klukka(met[veg])}</b>. </> : null}{V.x > 1 ? `Tíminn líður ${V.x}-falt. ` : ''}Einfalt líkan af hlaupara. Hlutföll leiðanna, 4 á móti 2,5 á móti 1, eru úr kennslubók. <H b="Gu 1033" /></Mal>
  </>
  const kr = TH.vinna ? TH.k : 1
  const gerRofi = <div className="valkostir i-rod"><button type="button" aria-pressed={syn === 'tveir'} onClick={() => setSyn('tveir')}>Tveir þræðir</button><button type="button" aria-pressed={syn === 'folk'} onClick={() => setSyn('folk')}>Íþróttafólk</button></div>
  const gerBlad = <>
    <Mal className="smatt">Sumir vöðvaþræðir eru gerðir fyrir snögg átök og aðrir til að endast. Blandan ræður því í hverju vöðvinn er góður. <H b="Gu 1036" /></Mal>
    {syn === 'tveir' ? <><h2>{!vinna ? 'Rauður og þunnur, ljós og sver' : kr > 0.7 || TH.t < 9 ? 'Sá sveri togar fastar' : kr > 0.2 ? 'Sá sveri er að þreytast' : 'Sá þunni heldur áfram'}</h2>
      <Mal className="meginmal lagmark">{!vinna ? <>Hægi þráðurinn er fullur af hvatberum og rauðu mýóglóbíni sem flytur súrefni. Sá hraði er um tvöfalt sverari og byggir á glýkógeni og kreatínfosfati. <H b="Gu 1036" /></>
        : kr > 0.7 || TH.t < 9 ? <>Hraðir þræðir geta skilað um tvöföldu afli hægra þráða, en bara í stutta stund. <H b="Gu 1036" /></> : <>Hröðu þræðirnir endast í nokkrar sekúndur upp í um mínútu. Þeir hægu geta unnið í margar mínútur eða klukkutíma. <H b="Gu 1036" /></>}</Mal>{gerRofi}
      <div className="takkar"><button type="button" className="adal" onClick={() => { if (!vinna) nullTH(); setVinna(!vinna) }}>{vinna ? 'Hvíla' : 'Láta báða vinna'}</button></div>
      <div className="maelar thett"><div><span>Tími</span><b>{klukka(Math.floor(TH.t)).replace(',0', '')}</b></div><div><span style={{ color: '#ffb7a0' }}>Hraði þráðurinn</span><b>{Math.round((TH.vinna ? TH.k : 0) * 100)}%</b></div></div>
      <ul className="lykill i-rod"><li><i style={{ background: '#7a5cd6' }} />Hvatberar</li><li><i style={{ background: '#ffb46a' }} />Glýkógen</li><li><i style={{ background: '#e2707a' }} />Háræðar</li><li><i style={{ background: '#4b2f7d' }} />Kjarnar</li></ul>
      <Mal className="smatt">Tíminn líður tífalt. Í kálfanum er tvíhöfðinn ríkari af hröðum þráðum en sólinn af hægum. Þess vegna er annar góður í stökk en hinn í að standa. <H b="Gu 1036" /></Mal></>
      : <><h2>{IDKUN[idk][0]}: {IDKUN[idk][1]}% hraðir</h2>
        <Mal className="meginmal lagmark">{IDKUN[idk][1] < 40 ? 'Fjórhöfðinn er að mestu úr hægum, rauðum þráðum sem þreytast seint.' : IDKUN[idk][1] > 60 ? 'Fleiri hraðir þræðir gefa meira afl í stuttan sprett.' : 'Blandan er nokkuð jöfn.'} <H b="Gu 1036" /></Mal>{gerRofi}
        <div className="valkostir i-rod">{IDKUN.map(([n], i) => <button key={n} type="button" aria-pressed={idk === i} onClick={() => setIdk(i)}>{n}</button>)}</div>
        <ul className="lykill i-rod"><li><i style={{ background: '#a01c2c' }} />Hægir</li><li><i style={{ background: '#e3a99c' }} />Hraðir</li></ul>
        <Mal className="smatt">Guyton segir hlutfallið nær alveg meðfætt. Nýrri yfirlitsgrein lýsir því að boðmynstur taugarinnar og hormón geti breytt gerð þráða að einhverju leyti. <H b="Gu 81, 1036" r={['schiaffino11']} /></Mal></>}
  </>
  const M = MATUR[mat], bensin = Math.max(0, 1 - lmin / M.m)
  const thrRofi = <div className="valkostir i-rod">{([['sprettur', 'Eftir sprett'], ['lang', 'Langt hlaup'], ['halda', 'Kreista og halda']] as [Thr, string][]).map(([k, t]) => <button key={k} type="button" aria-pressed={thr === k} onClick={() => setThr(k)}>{t}</button>)}</div>
  const thrBlad = <>
    <Mal className="smatt">Vöðvinn þreytist ekki alltaf af sömu ástæðu. Hér eru þrjú dæmi og hvað vantar í hverju þeirra.</Mal>
    {thr === 'sprettur' ? <><h2>{min < 0.5 ? 'Sprettinum var að ljúka' : min < 3 ? 'Krafturinn kemur aftur' : 'Enn þá súrt en kraftmikið'}</h2>
      <Mal className="meginmal lagmark">{min < 0.5 ? <>Eftir 30 sekúndur á fullu er aðeins fimmtungur eftir af kreatínfosfatinu. Fosfatið sem losnaði safnast upp við treflana og veikir takið. <H r={['bogdanis95', 'westerblad02']} /></>
        : <>Krafturinn fylgir kreatínfosfatinu upp aftur. Sýrustigið breytist varla á sama tíma, svo mjólkursýran ein skýrir ekki þreytuna. <H r={['bogdanis95']} /></>}</Mal>{thrRofi}
      <LinaGraf x={[0, 6]} y={[0, 1]} linur={[{ p: ferill(pcrEftir, 0, 6), litur: OLIT.p }]} nu={() => [min, pcrEftir(min)]} asar={['Mínútur', 'Kreatínfosfat']} merki={[{ x: 0, t: '0' }, { x: 1.5, t: '1,5' }, { x: 6, t: '6' }]} lysing="Kreatínfosfat eftir sprett" h={142} onDrag={(x) => setMin(+x.toFixed(1))} />
      <div className="styrkur"><label>Hvíld: {tala(min, 1)} mín<input type="range" min={0} max={6} step={0.1} value={min} onChange={(x) => setMin(+x.target.value)} /></label></div>
      <div className="maelar thett"><div><span style={{ color: OLIT.p }}>Kreatínfosfat</span><b>{Math.round(pcrEftir(min) * 100)}%</b></div><div><span style={{ color: OLIT.lak }}>Sýrustig (pH)</span><b>{tala(milli([[0, 6.72], [6, 6.79]], min), 2)}</b></div></div>
      <Mal className="smatt">Guyton kennir mjólkursýrunni um þreytuna. Nýrri rannsóknir benda frekar á fosfatið. Mælt var strax, eftir 1,5 og 6 mínútur, og línan er dregin þar á milli. <H b="Gu 1034" r={['allen08', 'bogdanis95']} /></Mal></>
      : thr === 'lang' ? <><h2>{bensin > 0.5 ? 'Tankurinn endist' : bensin > 0 ? 'Það gengur á forðann' : 'Glýkógenið er búið'}</h2>
        <Mal className="meginmal lagmark">{bensin > 0 ? <>Úthald í löngu hlaupi ræðst mest af því hve mikið glýkógen var í vöðvanum þegar lagt var af stað. <H b="Gu 1032" /></> : <>Nú kemur 60 til 85% orkunnar úr fitu. Hún er nóg til en gefur orkuna of hægt fyrir þennan hraða. <H b="Gu 1032, 1035" /></>}</Mal>{thrRofi}
        <div className="valkostir i-rod">{MATUR.map((x, i) => <button key={x.n} type="button" aria-pressed={mat === i} onClick={() => setMat(i)}>{x.n}</button>)}</div>
        <div className="styrkur"><label>Hlaupið í {lmin} mín<input type="range" min={0} max={240} step={5} value={lmin} onChange={(x) => setLmin(+x.target.value)} /></label></div>
        <Fordi nafn="Glýkógen" v={(M.g / 40) * bensin} litur={OLIT.g} />
        <div className="maelar thett"><div><span>Fæðið dugar í</span><b>{M.m} mín</b></div><div><span>Glýkógen í byrjun</span><b>{M.g} g/kg</b></div></div>
        <Mal className="smatt">Heilinn á líka sinn þátt. Þegar fólk gafst upp á hjóli var enn talsvert afl eftir í vöðvunum. <H r={['morales15']} /></Mal></>
        : <><h2>{sek === 0 ? 'Blóðið streymir' : haldkr(sek) > 0.5 ? 'Blóðflæðið er lokað' : 'Takið gefur sig'}</h2>
          <Mal className="meginmal lagmark">{sek === 0 ? <>Kreistu fast og haltu. Spenntur vöðvi klemmir sínar eigin æðar.</> : <>Spenntur vöðvi klemmir æðarnar og ekkert súrefni berst. Vöðvinn verður nær alveg þreyttur á 1 til 2 mínútum. <H b="Gu 81" /></>}</Mal>{thrRofi}
          <LinaGraf x={[0, 120]} y={[0, 1.05]} linur={[{ p: ferill(haldkr, 0, 120), litur: '#ff9ac8' }]} nu={() => [sek, haldkr(sek)]} asar={['Sekúndur', 'Kraftur']} merki={[{ x: 0, t: '0' }, { x: 60, t: '60' }, { x: 110, t: '110' }]} lysing="Kraftur í stöðugu taki" h={142} onDrag={(x) => setSek(Math.round(x))} />
          <div className="styrkur"><label>Haldið í {sek} s<input type="range" min={0} max={120} value={sek} onChange={(x) => setSek(+x.target.value)} /></label></div>
          <Mal className="smatt">Þess vegna er léttara að ganga lengi en að standa í hnébeygju. Þegar vöðvi spennist og slaknar á víxl kemst blóðið að á milli. Lögun línunnar er áætluð.</Mal></>}
  </>
  const voxRofi = <div className="valkostir i-rod">{([['thjalfun', 'Lyfta lóðum'], ['gifs', 'Fótur í gifsi'], ['taug', 'Taugin slitin']] as [Saga, string][]).map(([k, t]) => <button key={k} type="button" aria-pressed={saga === k} onClick={() => setSaga(k)}>{t}</button>)}</div>
  const voxBlad = <>
    <Mal className="smatt">Vöðvinn er alltaf að endurnýja sig og fer eftir því hvernig hann er notaður. Hér sérðu hvað gerist við mikið álag, ekkert álag og þegar engin taugaboð koma. <H b="Gu 81–82" /></Mal>
    {saga === 'thjalfun' ? <><h2>{vik === 0 ? 'Fyrir fyrstu æfingu' : vik < 7 ? 'Þræðirnir gildna' : 'Nú hægir á'}</h2>
      <Mal className="meginmal lagmark">{vik < 7 ? <>Vöðvinn stækkar af því að hver þráður gildnar og fær fleiri trefla. Þráðunum sjálfum fjölgar sjaldan. <H b="Gu 81, 82, 1036" /></> : <>Eftir 6 til 8 vikur er styrkurinn um 30% meiri og bætist hægt við eftir það. <H b="Gu 1035" /></>}</Mal>{voxRofi}
      <LinaGraf x={[0, 12]} y={[0, 36]} linur={[{ p: ferill(styrkur, 0, 12), litur: '#ff9ac8' }, { p: ferill(stofn, 0, 12), litur: '#7fe0b0' }]} nu={() => [vik, styrkur(vik)]} asar={['Vikur', 'Aukning í %']} merki={[{ x: 0, t: '0' }, { x: 4, t: '4' }, { x: 8, t: '8' }]} lysing="Styrkur og stofnfrumur eftir vikum í þjálfun" h={146} onDrag={(x) => setVik(+x.toFixed(1))} />
      <div className="styrkur"><label>Vika {Math.round(vik)}<input type="range" min={0} max={12} step={0.1} value={vik} onChange={(x) => setVik(+x.target.value)} /></label></div>
      <ul className="lykill i-rod"><li><i style={{ background: '#ff9ac8' }} />Styrkur</li><li><i style={{ background: '#7fe0b0' }} />Stofnfrumur vöðvans</li><li><i style={{ background: '#4b2f7d' }} />Kjarnar</li></ul>
      <Mal className="smatt">Álagið þarf að vera yfir helmingi af mesta krafti til að styrkja hratt. Stofnfrumum utan á þráðunum fjölgaði um 19% á 30 dögum og 31% á 90 dögum. <H b="Gu 1035" r={['kadi04']} /></Mal></>
      : saga === 'gifs' ? <><h2>{dag === 0 ? 'Gifsið er nýkomið á' : dag < 6 ? 'Farinn að rýrna' : 'Styrkurinn fer hraðar en vöðvinn'}</h2>
        <Mal className="meginmal lagmark">Ónotaður vöðvi brýtur niður prótín hraðar en hann byggir upp. Prótínin eru merkt með úbíkvitíni og tætt niður í próteasómum. <H b="Gu 82" /></Mal>{voxRofi}
        <LinaGraf x={[0, 14]} y={[-26, 0]} linur={[{ p: [[0, 0], [5, -9], [14, -23]], litur: '#ff9ac8' }, { p: [[0, 0], [5, -3.5], [14, -8.4]], litur: '#ffc45a' }]} nu={() => [dag, -aflgifs(dag)]} asar={['Dagar', '']} merki={[{ x: 0, t: '0' }, { x: 5, t: '5' }, { x: 11, t: '11' }]} lysing="Tap á styrk og stærð í gifsi" h={146} onDrag={(x) => setDag(Math.round(x))} />
        <div className="styrkur"><label>Dagur {dag}<input type="range" min={0} max={14} value={dag} onChange={(x) => setDag(+x.target.value)} /></label></div>
        <div className="maelar thett"><div><span style={{ color: '#ff9ac8' }}>Styrkur</span><b>−{Math.round(aflgifs(dag))}%</b></div><div><span style={{ color: '#ffc45a' }}>Þverskurður</span><b>−{tala(flatarmal(dag), 1)}%</b></div></div>
        <Mal className="smatt">Mælt á fjórhöfða ungra karla eftir 5 og 14 daga. Rýrnunin á myndinni er þrefölduð svo hún sjáist. <H r={['wall13']} /></Mal></>
        : <><h2>{man < 2 ? 'Engin boð, engin vinna' : man < 6 ? 'Þræðirnir skemmast' : man < 14 ? 'Tíminn er að renna út' : 'Fita og bandvefur í staðinn'}</h2>
          <Mal className="meginmal lagmark">{man < 2 ? <>Vöðvi án taugar byrjar strax að rýrna. <H b="Gu 82" /></> : man < 14 ? <>Eftir um 2 mánuði fara þræðirnir sjálfir að skemmast. Vaxi taugin fljótt aftur getur vöðvinn náð sér alveg, en líkurnar minnka með hverjum mánuði. <H b="Gu 82" /></> : <>Eftir 1 til 2 ár nær vöðvinn sér ekki þótt taugin vaxi aftur. Bandvefurinn heldur áfram að styttast og getur fest liðinn. <H b="Gu 82" /></>}</Mal>{voxRofi}
          <LinaGraf x={[0, 24]} y={[0, 1.08]} linur={[{ p: ferill(skilar, 0, 24), litur: '#8fd0ff' }]} nu={() => [man, skilar(man)]} asar={['Mánuðir', 'Getur skilað sér']} merki={[{ x: 0, t: '0' }, { x: 3, t: '3' }, { x: 12, t: '12' }]} lysing="Hve mikið gæti skilað sér ef taugin vex aftur" h={146} onDrag={(x) => setMan(+x.toFixed(1))} />
          <div className="styrkur"><label>{Math.round(man)} mánuðir án taugar<input type="range" min={0} max={24} step={0.1} value={man} onChange={(x) => setMan(+x.target.value)} /></label></div>
          <Mal className="smatt">Vöðvi í gifsi hefur enn sína taug og nær sér yfirleitt. Lögun línunnar er áætluð út frá lýsingu í kennslubók.</Mal></>}
  </>
  const rodVel = useMemo(() => [{ saga: () => HL.saga[0], litur: OLIT.p }, { saga: () => HL.saga[1], litur: OLIT.g }, { saga: () => HL.saga[2], litur: OLIT.a }], [])
  return (
    <Leiksvid titill="Orka og þjálfun" heim={heim} ham={PS.flipi} hamir={[['heild', 'Orkan'], ['hlaup', 'Hlaupið'], ['gerdir', 'Þráðagerðir'], ['threyta', 'Af hverju stopparðu?'], ['voxtur', 'Þjálfun og gifs'], ['profa', 'Prófa mig']]} onHam={(x) => { kynning.nulla(); setHam(x) }} lykill={PS.profa ? 'profa' : ham === 'heild' ? kynning.lykill : ham} blad={PS.blad ?? { heild: kynning.blad, hlaup: hlaupBlad, gerdir: gerBlad, threyta: thrBlad, voxtur: voxBlad }[ham]}
      nidri={PS.profa ? undefined : ham === 'hlaup' ? <Sagarit key="h" nafn="Afl leiðanna þriggja" bil={[-0.1, Math.max(1.3, Math.min(4.2, aflAf(hr) * 1.1))]} rodir={rodVel} linur={[{ v: Math.min(4.05, aflAf(hr)) * 0.98, t: 'Kreatínfosfat', litur: OLIT.p }, { v: Math.min(4.05, aflAf(hr)) * 0.5, t: 'Sykur án O₂', litur: OLIT.g }, { v: 0, t: 'Með súrefni', litur: OLIT.a }]} eining={() => ''} />
        : ham === 'gerdir' && syn === 'tveir' ? <Sagarit key="t" nafn="Kraftur þráðanna tveggja" bil={[-0.05, 1.08]} rodir={[{ saga: () => TH.sK, litur: '#ffb7a0' }, { saga: () => TH.sH, litur: '#e0485a' }]} linur={[{ v: 1, t: 'Hraður', litur: '#ffb7a0' }, { v: 0.5, t: 'Hægur', litur: '#e0485a' }]} eining={() => ''} /> : undefined}>
      {ham === 'heild' ? <Strigi key="heild" horn={simi ? { fra: [0.4, 0.4, 28], a: [0.3, -1.7, 0] } : VEL} hlidrun={0.13} ljomi={0.35} lysing="Þrjár leiðir til að búa til ATP inni í vöðvaþræði"><Vel sjalf={false}><>{KYN.filter((x) => kynning.sest(x.id)).map((x) => <Merki key={x.id} position={x.p!} texti={x.n} flokkur={kynning.valid === x.id ? 'fremst' : undefined} onSmell={() => kynning.smella(x.id)} />)}</></Vel></Strigi>
        : ham === 'hlaup' || ham === 'threyta' ? <Strigi key={ham} horn={VEL} hlidrun={0.13} ljomi={0.35} lysing="Þrjár leiðir til að búa til ATP inni í vöðvaþræði"><Vel sjalf={ham === 'hlaup'} /></Strigi>
        : ham === 'gerdir' ? syn === 'tveir' ? <Strigi key="t" horn={TVE} hlidrun={0.13} ljomi={0.3} lysing="Hægur og hraður vöðvaþráður hlið við hlið"><Tveir /></Strigi> : <Strigi key="m" horn={KNI} hlidrun={0.13} ljomi={0.3} lysing="Þverskurður af fjórhöfða með hægum og hröðum þráðum"><Mosaik /></Strigi>
          : <Strigi key="v" horn={KNI} hlidrun={0.13} ljomi={0.3} lysing="Vöðvaknippi sem stækkar eða rýrnar"><Voxtur /></Strigi>}
    </Leiksvid>
  )
}

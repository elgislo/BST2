import { Suspense, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { CameraControls } from '@react-three/drei'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid } from '../../svid/Leiksvid'
import { autt, LAUST, useNytt } from '../../svid/Simi'
import { Klukkan, rauntimi } from '../../svid/hradi'
import { Aftur, dagur, Drap, Leit, Mergur, Minni, Eftirlystur, Orvar, Plasma, rit, Skipun, Skolinn, STADIR, T, Taktur, Verkin, type Verk } from './Stodvar'
import { Ljos, Penni } from './penni'
import { Ferd, skotalok, Umhverfi } from './Ferd'
import { Bio } from '../../simi/Bio'
import { BLEK, LJOS } from './form'
import './saga.css'

/** t2, x2 og b2 taka við þegar búið er að ýta á hnappinn eða finna réttu frumuna. d er fjarlægð myndavélar. */
interface Skref { t: string; x: string; b: string; hn?: string; t2?: string; x2?: string; b2?: string; d: number }
const SKREF: Skref[] = [
  { t: 'Sagan af kórónunni', x: 'Fylgdu B- og T-frumum úr beinmergnum og sjáðu hvernig þær finna einn ákveðinn sýkil, stúta honum og muna eftir honum. Hverri viltu fylgja?', b: 'Gu 434; Ja 23', d: 88 },
  { t: 'Allt byrjar í beinmergnum', x: 'B- og T-frumur verða til í rauðum beinmerg. B-frumurnar þroskast þar áfram, en T-frumurnar fara ungar í hóstarkirtilinn.', b: '414; Gu 434, 435', d: 15 },
  { t: 'T-frumur fara í skóla', x: 'Hóstarkirtillinn er strangur skóli. Aðeins um 2% útskrifast og hinar deyja, þar á meðal þær sem ráðast á eigin líkama. Úr skólanum koma drápsfrumur, hjálparfrumur og nokkrar bælifrumur. Bælifrumur geta líka orðið til síðar, utan kirtilsins.', b: '409, 414; Gu 434; Ja 319, 335, 379', d: 14.5 },
  { t: 'Finndu réttu kórónuna', x: 'Kórónan er viðtaki B-frumunnar og hver fruma ber aðeins eina gerð. Appelsínugulu lyklarnir á sýklinum eru mótefnavakinn. Smelltu á B-frumuna sem passar.', b: 'Gu 435, 438; Ja 15', t2: 'Rétta fruman fundin', x2: 'B-fruman grípur sýkilinn sjálf, án þess að sýnifruma þurfi að sýna henni bút af honum. Hinar passa ekki og gera ekkert.', b2: 'Gu 440; Ja 18, 23', d: 14 },
  { t: 'Sýkillinn eftirlýstur', x: 'Sýnifruma étur sýkilinn og flaggar bút af honum í eitlinum. T-frumur sjá ekki heilan sýkil, aðeins svona búta. Þær sem eru með viðtaka sem passar við bútinn klóna sig. Kórónan er eins teiknuð á T- og B-frumum hér, en þær þekkja oft ólíka hluta af sama sýkli.', b: '417, 418; Gu 440; Ja 18, 23, 155', d: 15 },
  { t: 'B-fruman bíður eftir skipun', x: 'Rétta B-fruman er búin að grípa sýkilinn, en flestar B-frumur þurfa líka hjálp frá T-hjálparfrumu sem þekkir sama sýkil.', b: '420; Ja 18, 20, 402', hn: 'Kalla á hjálparfrumuna', t2: 'B-fruman klónar sig', x2: 'Skipunin er komin. Ein fruma getur orðið að um 1000 afkomendum á fáum dögum og þeir þekkja allir sama sýkilinn.', b2: 'Ja 23, 400', d: 14.5 },
  { t: 'Plasmafruman hnyklar vöðvana', x: 'Mörg afkvæmin verða plasmafrumur. Hver þeirra dælir út um 2000 mótefnum á sekúndu. Mótefnin eru sama kórónan, bara laus, og fara með sogæðum út í blóðið.', b: '420; Gu 437; Ja 15, 23', d: 15.5 },
  { t: 'Mótefnin á veiðum', x: '', b: '', d: 16.5 },
  { t: 'Sýkta fruman', x: 'Mótefnin ná ekki til sýkils sem felur sig inni í frumu. Drápsfruman leitar að frumum sem sýna bút af honum og lætur hinar í friði.', b: 'Ja 27, 390; Gu 440', hn: 'Stinga', t2: 'Stýrður frumudauði', x2: 'Hnífurinn er perforín, sem gerir göt. Græna slímið er gransým, sem skipar frumunni að deyja. Hún springur ekki heldur skreppur saman og molnar, og átfruma étur molana.', b2: '419; Ja 317, 390', d: 15 },
  { t: 'Skrifað í bókina', x: 'Hluti af klónuðu B- og T-frumunum verður að minnisfrumum sem lifa áfram. Á meðan róa bælifrumur hinar niður, svo svarið skaði ekki líkamann sjálfan.', b: 'Gu 437, 440; Ja 13, 23, 379', d: 14.5 },
  { t: 'Sami sýkill aftur', x: 'Í fyrra skiptið tekur um viku að fá mótefni. Í seinna skiptið eru miklu fleiri frumur með réttu kórónuna tilbúnar og svarið fer oft af stað á fáeinum klukkustundum.', b: '421, 422; Gu 437; Ja 23', d: 16 },
]
/** Sama skref þegar hjálparfrumurnar vantar. */
const AN: Skref = { ...SKREF[5], t: 'Hvað ef enginn svarar?', x: 'B-fruman er búin að grípa sýkilinn og bíður eftir T-hjálparfrumu. Í þessum líkama eru þær næstum allar horfnar.', b: 'Ja 18, 20', t2: 'Næstum ekkert gerist', x2: 'Án hjálparfrumna klóna B-frumur sig lítið og fá mótefni myndast. Drápsfrumurnar fjölga sér líka illa. Þetta gerist í alnæmi, því HIV sýkir einmitt T-hjálparfrumur og þeim fækkar smám saman.', b2: 'Gu 441; Ja 573, 576' }
/** Leiðirnar í gegnum söguna. s eru númer stöðvanna. */
type Leid = 'b' | 't' | 'allt' | 'aftur' | 'an'
const LEIDIR: Record<Leid, { n: string; s: number[]; naest: Leid }> = {
  b: { n: 'B-frumunni', s: [1, 3, 5, 6, 7, 9, 10], naest: 't' },
  t: { n: 'T-frumunni', s: [1, 2, 4, 8, 9], naest: 'b' },
  allt: { n: 'Báðum', s: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], naest: 'an' },
  aftur: { n: 'Sami sýkill kemur aftur', s: [9, 10], naest: 'an' },
  an: { n: 'Engar hjálparfrumur', s: [3, 5], naest: 'b' },
}
const TILLAGA: Record<Leid, string> = { b: 'Fylgja B-frumunni', t: 'Fylgja T-frumunni', allt: 'Fylgja báðum', aftur: 'Sami sýkill aftur', an: 'Hvað ef hjálparfrumur vantar?' }
const VERK: Record<Verk, [string, string, string]> = {
  klasa: ['Klasa', 'Hvert mótefni hefur tvær kórónur og getur haldið í tvo sýkla í einu. Þá festast þeir saman í klasa.', '420; Gu 438; Ja 27'],
  merkja: ['Merkja', 'Mótefnin þekja sýkilinn og snúa stilknum út. Átfruman grípur í stilkinn og á auðveldara með að éta.', '420; Ja 27'],
  hindra: ['Hindra', 'Þegar mótefni sitja á lyklunum kemst sýkillinn síður inn í frumur.', '420; Ja 27'],
  afeitra: ['Afeitra', 'Mótefni setjast á eiturefni frá bakteríum svo þau ná ekki að skaða frumur.', 'Gu 438; Ja 27'],
}

function Vel({ k }: { k: number }) {
  const cc = useRef<CameraControls>(null), fyrst = useRef(true), { size } = useThree(), mjo = useNytt()
  useEffect(() => rauntimi(cc.current), [])
  useEffect(() => {
    const [x, y] = STADIR[k], hlutf = size.width / size.height, d0 = SKREF[k].d, d = mjo ? (k ? 10 / (0.573 * hlutf) : d0 * 1.15) : Math.max(d0, k ? 24 / hlutf : 0), h = !fyrst.current
    void cc.current?.setFocalOffset(mjo ? 0 : -0.1 * d * Math.min(1, hlutf / 1.6), (mjo ? 0.5 - autt(size.height).midja / size.height : 0) * 0.573 * d, 0, h)
    void cc.current?.setLookAt(x + (k ? 0.6 : 0), y + (k ? 0.5 : 0), d, x, y, 0, h)
    fyrst.current = false
  }, [k, mjo, size.width, size.height])
  return <CameraControls ref={cc} makeDefault minDistance={5} maxDistance={120} smoothTime={0.55} draggingSmoothTime={0.12} minAzimuthAngle={-0.7} maxAzimuthAngle={0.7} minPolarAngle={1} maxPolarAngle={2.1} />
}

function Samanburdur() {
  const c = useRef<HTMLCanvasElement>(null), p = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f)
      const e = c.current, x = e?.getContext('2d'); if (!e || !x) return
      const r = Math.min(2, devicePixelRatio), b = e.clientWidth, h = e.clientHeight, d = dagur()
      if (e.width !== Math.round(b * r)) { e.width = Math.round(b * r); e.height = Math.round(h * r) }
      x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, b, h); x.strokeStyle = '#d3aea8'; x.lineWidth = 2; x.beginPath(); x.moveTo(1, 0); x.lineTo(1, h - 2); x.lineTo(b, h - 2); x.stroke()
      for (const s of [false, true]) { x.strokeStyle = s ? '#7fe0b0' : '#ff7a70'; x.lineWidth = 3.5; x.beginPath(); for (let q = 0; q <= d; q += 0.1) x.lineTo(2 + (q / 14) * (b - 4), h - 4 - rit(q, s)[2] * (h - 12)); x.stroke() }
      if (p.current) p.current.textContent = `Dagur ${Math.floor(d)}`
    }
    f(); return () => cancelAnimationFrame(id)
  }, [])
  return <><p className="talning" ref={p} /><canvas ref={c} style={{ width: '100%', height: 96 }} role="img" aria-label="Magn mótefna: seinna svarið kemur fyrr og verður meira en það fyrra" /><Mal className="smatt">Mótefni í blóði: <b style={{ color: '#ff7a70' }}>fyrsta skiptið</b> og <b style={{ color: '#7fe0b0' }}>annað skiptið</b>. Einfölduð mynd, ekki mæld gildi.</Mal></>
}

/** Skiptir textanum í stutta búta eins og í bíómynd, alltaf á milli setninga. */
const butar = (x: string) => x.split(/(?<=[.?!]) (?=\p{Lu})/u).reduce<string[]>((l, s) => { const n = l.length - 1; if (n >= 0 && l[n].length + s.length < 125) l[n] += ` ${s}`; else l.push(s); return l }, [])
/** Textaspjaldið í síma. Allur textinn sést alltaf, einn bútur í einu, og hæðin helst á meðan flett er. */
function Simatexti({ children }: { children: ReactNode }) {
  const el = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const e = el.current!, b = e.closest('.leiksvid')?.querySelector<HTMLElement>('.botn'), f = () => { LAUST.blad = e.offsetHeight; if (b) LAUST.nedst = b.offsetHeight }, o = new ResizeObserver(f)
    f(); o.observe(e); if (b) o.observe(b)
    return () => o.disconnect()
  }, [])
  return <section ref={el} className="blad s-blad s-saga" aria-live="polite">{children}</section>
}

/** Í bíóferðinni sést aðeins stöðin sem sagan er í, og sú síðasta á meðan flogið er burt. */
function Stod({ n, k, children }: { n: number; k: number; children: ReactNode }) {
  const g = useRef<THREE.Group>(null), sidast = useRef([k, k])
  if (sidast.current[1] !== k) sidast.current = [sidast.current[1], k]
  useFrame(() => { if (g.current) g.current.visible = !T.film || !T.k || T.k === n || (T.t < -0.5 && (sidast.current[0] === n || !sidast.current[0])) })
  return <group ref={g} position={n ? [...STADIR[n], 0] : [0, 0, 0]}>{children}</group>
}
/** Sagan er líka flipi í Ónæmiskerfinu. Þá koma fliparnir og titillinn þaðan. */
export default function Saga({ heim, flipar }: { heim: () => void; flipar?: { titill: string; ham: string; hamir: [string, string][]; onHam: (x: string) => void } }) {
  const [leid, setLeid] = useState<Leid | null>(null), [i, setI] = useState(0), k = leid ? LEIDIR[leid].s[i] : 0, an = leid === 'an'
  const [gert, setGert] = useState(false), [rangt, setRangt] = useState<number | null>(null), [v, setV] = useState<Verk>('klasa'), [umf, setUmf] = useState(0)
  const [film, setFilm] = useState(() => (T.film = !matchMedia('(prefers-reduced-motion: reduce)').matches)), adur = useRef(0)
  useLayoutEffect(() => { Object.assign(T, { k, t: film && k && k !== adur.current ? -1.3 : 0, a: -1, an, film, n: T.n + 1 }); adur.current = k; setGert(false); setRangt(null); document.body.style.cursor = '' }, [k, an, umf, film])
  const fara = (l: Leid | null, n = 0) => { setLeid(l); setI(n) }
  const gera = () => { T.a = 0; T.n++; setGert(true); setRangt(null) }
  const velja = (i: number) => { if (k !== 3 || gert) return; if (i === 1) gera(); else setRangt(i) }
  const rod = leid ? LEIDIR[leid].s : [], s = an && k === 5 ? AN : SKREF[k], seinna = gert && !!s.t2, sidast = i === rod.length - 1, bidur = (!!s.hn || k === 3) && !gert
  // Í síma er textanum flett bút fyrir bút með sama takka og fer í næsta skref.
  const ny = useNytt(), [bls, setBls] = useState(0), VK = Object.keys(VERK) as Verk[], allt = (seinna ? s.x2 : s.x) ?? '', texti = k ? butar(allt) : [allt], sidur = k === 7 ? VK.length : texti.length + (k === 10 ? 1 : 0), b = k === 7 ? VK.indexOf(v) : Math.min(bls, sidur - 1)
  useLayoutEffect(() => setBls(0), [k, leid, gert, umf])
  const verk = (x: Verk) => { T.a = 0; T.n++; setV(x) }, sida = (n: number) => (k === 7 ? verk(VK[n]) : setBls(n)), naesta = () => (sidast ? fara(LEIDIR[leid!].naest) : setI(i + 1))
  const enn = b < sidur - 1, gerir = !enn && !!s.hn && !gert, leitar = !enn && k === 3 && !gert
  const stodvar = [
    <Mergur virk={k === 1} />, <Skolinn virk={k === 2} />, <Leit virk={k === 3} rangt={rangt} onVelja={velja} />, <Eftirlystur virk={k === 4} />, <Skipun virk={k === 5} an={an && k === 5} />,
    <Plasma virk={k === 6} />, <Verkin virk={k === 7} v={v} />, <Drap virk={k === 8} />, <Minni virk={k === 9} />, <Aftur virk={k === 10} />,
  ]
  const blad = <>
    <p className="talning">{leid ? `${i + 1} / ${rod.length}` : 'Teiknimynd um ónæmissvarið'}<button type="button" className="synval" aria-pressed={film} onClick={() => { T.film = !film; setFilm(!film) }}>{film ? 'Sjá sem teikningu' : 'Sjá í þrívídd'}</button></p>
    <h2>{seinna ? s.t2 : s.t}</h2>
    {k === 7 ? <><div className="valkostir i-rod" role="group" aria-label="Hvað gera mótefnin?">{(Object.keys(VERK) as Verk[]).map((x) => <button key={x} type="button" aria-pressed={x === v} onClick={() => { T.a = 0; T.n++; setV(x) }}>{VERK[x][0]}</button>)}</div><Mal>{VERK[v][1]} <H b={VERK[v][2]} /></Mal></>
      : <Mal>{seinna ? s.x2 : s.x} <H b={seinna ? s.b2! : s.b} /></Mal>}
    {k === 10 && <Samanburdur />}
    {!leid ? <><div className="takkar">{(['b', 't', 'allt'] as Leid[]).map((l) => <button key={l} type="button" className="adal" onClick={() => fara(l)}>{LEIDIR[l].n}</button>)}</div>
      <h3 className="lidan">Hvað ef …</h3><div className="takkar">{(['aftur', 'an'] as Leid[]).map((l) => <button key={l} type="button" onClick={() => fara(l)}>{LEIDIR[l].n}</button>)}</div></> : <div className="takkar">
      {s.hn && !gert && <button type="button" className="adal" onClick={gera}>{s.hn}</button>}
      <button type="button" className={bidur ? '' : 'adal'} onClick={() => (sidast ? fara(LEIDIR[leid].naest) : setI(i + 1))}>{sidast ? TILLAGA[LEIDIR[leid].naest] : 'Áfram'}</button>
      <button type="button" onClick={() => (i ? setI(i - 1) : fara(null))}>{i ? 'Til baka' : 'Velja aðra leið'}</button>
      <button type="button" onClick={() => setUmf(umf + 1)}>Spila aftur</button>
    </div>}</>
  const spila = <button type="button" className="s-aftur" aria-label="Spila aftur" title="Spila aftur" onClick={() => setUmf(umf + 1)}>↻</button>
  const simablad = <Simatexti>
    {leid && <div className="s-hlutar" role="img" aria-label={`Skref ${i + 1} af ${rod.length}`}>{rod.map((n, j) => <i key={n} className={j < i ? 'buid' : j === i ? 'nu' : ''} style={j === i ? { '--u': `${((b + 1) / sidur) * 100}%` } as CSSProperties : undefined} />)}</div>}
    <div className="s-titill"><h2>{seinna ? s.t2 : s.t}</h2>{leid && spila}</div>
    {k === 7 && <div className="valkostir i-rod" role="group" aria-label="Hvað gera mótefnin?">{VK.map((x) => <button key={x} type="button" aria-pressed={x === v} onClick={() => verk(x)}>{VERK[x][0]}</button>)}</div>}
    <div className="s-textar" key={`${leid}${k}${seinna}`}>{(k === 7 ? VK.map((x) => VERK[x][1]) : texti).map((x, n, l) => <div key={n} className={n === b ? '' : 'falin'} aria-hidden={n !== b}><Mal>{x} {(k === 7 || n === l.length - 1) && leid && <H b={k === 7 ? VERK[VK[n]][2] : seinna ? s.b2! : s.b} />}</Mal></div>)}
      {k === 10 && <div className={b === sidur - 1 ? '' : 'falin'} aria-hidden={b !== sidur - 1}><Samanburdur /></div>}</div>
    {!leid && <><div className="takkar">{(['b', 't', 'allt'] as Leid[]).map((l) => <button key={l} type="button" className="adal" onClick={() => fara(l)}>{LEIDIR[l].n}</button>)}</div>
      <div className="takkar s-hvad"><h3 className="lidan">Hvað ef …</h3>{(['aftur', 'an'] as Leid[]).map((l) => <button key={l} type="button" onClick={() => fara(l)}>{LEIDIR[l].n}</button>)}<button type="button" aria-pressed={!film} onClick={() => { T.film = !film; setFilm(!film) }}>{film ? 'Sjá sem teikningu' : 'Sjá í þrívídd'}</button></div></>}
  </Simatexti>
  const simarod = leid && <nav className="skrefalisti s-rod" aria-label="Fletta sögunni">
    <button type="button" aria-label={b || i ? 'Til baka' : 'Velja aðra leið'} onClick={() => (b ? sida(b - 1) : i ? setI(i - 1) : fara(null))}>‹</button>
    <button type="button" className={`s-afram ${leitar ? '' : 'adal'} ${gerir || (!enn && sidast) ? 'langt' : ''}`} onClick={() => (enn ? sida(b + 1) : gerir ? gera() : naesta())}>{gerir ? s.hn : leitar ? 'Sleppa' : !enn && sidast ? TILLAGA[LEIDIR[leid].naest] : 'Áfram'}</button></nav>
  const mynd = <Canvas flat dpr={[1, 2]} camera={{ fov: 32, near: 0.1, far: 200, position: [0, -9.2, 88] }} role="img" aria-label={`${s.t}. ${s.x}`}>
      <Klukkan /><Taktur /><color attach="background" args={['#100a18']} /><Ljos /><Penni blek={BLEK} ljos={LJOS} />
      <Suspense fallback={null}>{stodvar.map((x, i) => <Stod key={i} n={i + 1} k={k}>{x}</Stod>)}</Suspense>
      <Stod n={0} k={k}><Orvar /></Stod>{film && k > 0 && <Umhverfi key={k} k={k} />}{film ? <Ferd /> : <Vel k={k} />}
    </Canvas>
  if (ny) {
    const val = (l: Leid, x?: string, adal = true) => ({ t: x ? LEIDIR[l].n : TILLAGA[l], x, adal, f: () => fara(l) })
    return <div className="saga"><Bio titill="Sagan af kórónunni" lykill={`${leid}${k}${gert}${umf}`} i={i} heiti={rod.map((n) => (an && n === 5 ? AN : SKREF[n]).t)} b={b} setB={sida} fara={setI} aftur={() => setUmf(umf + 1)}
      atridi={leid && { heiti: (seinna ? s.t2 : s.t) ?? '', textar: k === 7 ? VK.map((x) => ({ x: <Mal><b>{VERK[x][0]}.</b> {VERK[x][1]}</Mal>, lengd: VERK[x][1].length + 45 })) : [...texti.map((x) => ({ x: <Mal>{x}</Mal>, lengd: x.length })), ...(k === 10 ? [{ x: <Samanburdur />, lengd: 130 }] : [])],
        buid: () => (gert || (k === 7 && v !== 'klasa') ? T.a : T.t) >= skotalok(k, gert || (k === 7 && v !== 'klasa'), an), gera: s.hn && !gert ? [s.hn, gera] : undefined, snerta: k === 3 && !gert ? (rangt === null ? 'Ýttu á frumu í myndinni' : 'Þessi passar ekki. Prófaðu aðra.') : undefined,
        meira: <>{k === 7 ? VK.map((x) => <Mal key={x}><b>{VERK[x][0]}.</b> {VERK[x][1]} <H b={VERK[x][2]} /></Mal>) : <><Mal>{s.x} <H b={s.b} /></Mal>{seinna && <Mal>{s.x2} <H b={s.b2!} /></Mal>}</>}</> }}
      forsida={{ t: 'Hverri viltu fylgja?', x: <Mal>B- og T-frumur finna einn ákveðinn sýkil, stúta honum og muna eftir honum.</Mal>, val: [val('b', 'Afkomendur hennar búa til mótefnin'), val('t', 'Sumar hjálpa, aðrar drepa sýktar frumur'), val('allt', 'Öll sagan')], aukaheiti: 'Hvað ef …', auka: [val('aftur', 'Minnið tekur við', false), val('an', 'Svarið fer varla af stað', false)] }}
      lok={leid ? [val(LEIDIR[leid].naest), { t: 'Horfa aftur', f: () => { fara(leid); setUmf(umf + 1) } }, { t: 'Velja aðra leið', f: () => fara(null) }, { t: 'Aftur í Ónæmiskerfið', f: () => { location.hash = '/varnir' } }] : []}
      ut={[...(leid ? [['Velja aðra leið', () => fara(null)] as [string, () => void]] : []), ['Ónæmiskerfið', () => { location.hash = '/varnir'; flipar?.onHam('heild') }], ['Forsíðan', heim]]}>{mynd}</Bio></div>
  }
  return <div className="saga"><Leiksvid simablad={simablad} {...(flipar ?? { titill: 'Kórónan', ham: 'saga', hamir: [['saga', '']], onHam: () => {} })} heim={heim} lykill={`${leid}${k}${seinna}${v}`} blad={blad}
    nidri={ny ? simarod : leid && <nav className="skrefalina" aria-label="Skref"><button type="button" className="velja" onClick={() => fara(null)}>Velja leið</button>{rod.map((n, j) => <button key={n} type="button" aria-pressed={j === i} aria-label={SKREF[n].t} title={SKREF[n].t} onClick={() => setI(j)}>{j + 1}</button>)}</nav>}>
{mynd}</Leiksvid></div>
}

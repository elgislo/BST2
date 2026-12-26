import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointer, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../../components/Mal'
import { H } from '../../components/Smatt'
import { Kafa } from '../../heilinn/Kafa'
import '../../heilinn/heilinn.css'
import { Ljomi, SKERPA } from '../../hjarta/Ljomi'
import type { Rammi } from '../../lifur/efni'
import { setjaFellt } from '../../svid/Blad'
import { Klukkan } from '../../svid/hradi'
import { stokkva } from '../../svid/leid'
import { Leiksvid } from '../../svid/Leiksvid'
import { useNytt } from '../../svid/Simi'
import { Bein } from './KalkBein'
import { Dvit } from './KalkDvit'
import { Nyra } from './KalkNyra'
import { Festa } from './KalkSam'
import { Salur } from './KalkSalur'
import { Thjonn } from './KalkThjonn'
import { FERD_ } from './KalkTexti'
import { FJARLAEGD, FOV, nyttBord, tilReits, utlit, type Bord } from './kalk-leid'
import { DAGUR, KRAMPI, klemma, lokid, skref, straumar, skjalfti, type Fasi, type Stada } from './kalk-likan'
import { Rit } from './KalkRit'
import './kalk.css'

type Lota = 'byrja' | 'leikur' | 'lok'
const rolegt = matchMedia('(prefers-reduced-motion: reduce)')
const kl = (x: number, d = 1) => x.toFixed(d).replace('.', ',')

/** Rekur hermunina áfram, les fingurna og lyklaborðið og sendir niðurstöðuna í senurnar. Er á undan öllu öðru í hverjum ramma. */
function Stjorn({ B, lota, inn, onLok }: { B: Bord; lota: Lota; inn: RefObject<Inngjof>; onLok: (S: Stada) => void }) {
  const { size, camera } = useThree(), q = useRef({ nedst: 70, n: 0, lokid: false, sway: { x: 0, y: 0 }, mus: { x: 0, y: 0 } })
  useEffect(() => { const f = (e: PointerEvent) => { if (e.pointerType === 'mouse') q.current.mus = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 } }; addEventListener('pointermove', f); return () => removeEventListener('pointermove', f) }, [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), c = q.current, I = inn.current, S = B.S
    if (c.n++ % 20 === 0) c.nedst = document.querySelector<HTMLElement>('.leiksvid .botn')?.offsetHeight ?? 70
    B.U = utlit(size.width, size.height, c.nedst); B.t += dt
    // Fingurnir og nuddhraðinn.
    const m = 1 - Math.exp(-dt * 9)
    for (let i = 0; i < 3; i++) { const f = B.fingur[i], p = I.pt[i]; f.a += ((p.a ? 1 : 0) - f.a) * m; if (p.a) { f.x += (p.x - f.x) * (1 - Math.exp(-dt * 30)); f.y += (p.y - f.y) * (1 - Math.exp(-dt * 30)) } f.hradi = 0 }
    const nudd = dt > 0 ? I.nudd / dt / (B.U.kv * 1.9) : 0; I.nudd = 0
    const mark = Math.max(klemma(nudd), I.lyklar.has('1') || I.lyklar.has('b') ? 0.8 : 0), nB = B.inn.bein + (mark - B.inn.bein) * (1 - Math.exp(-dt * (mark > B.inn.bein ? 12 : 5)))
    B.inn.bein = lota === 'leikur' ? nB : 0; B.fingur[0].hradi = B.inn.bein
    B.inn.nyra = lota === 'leikur' && (I.pt[1].a || I.lyklar.has('2') || I.lyklar.has('n'))
    B.inn.orb = lota === 'leikur' && I.orb; I.orb = false
    if (lota === 'leikur' && !lokid(S)) {
      skref(S, dt, B.inn)
      for (const a of S.atvik) if (a.t === 'orb') B.orbar.push({ s: 0, t: S.t })
      if (lokid(S) && !c.lokid) { c.lokid = true; B.lokT = 0; onLok(S) }
    } else if (lota === 'leikur') B.lokT += dt
    B.dreg = I.dreg
    if (lota !== 'leikur') { B.lokT = lokid(S) ? B.lokT : 0 }
    // Myndavélin sveiflast örlítið með músinni svo dýptin sjáist.
    const st = rolegt.matches ? 0 : 1, s = c.sway; s.x += (c.mus.x * st - s.x) * (1 - Math.exp(-dt * 3)); s.y += (c.mus.y * st - s.y) * (1 - Math.exp(-dt * 3))
    camera.position.set(s.x * 0.9, -s.y * 0.6, FJARLAEGD); camera.lookAt(0, 0, 0)
  }, -2)
  return null
}

/** Allt sem er skrifað beint í DOM í hverjum ramma: mælirinn, dagarnir, beinið og textinn. */
function Maelar({ B, lota, dom }: { B: Bord; lota: Lota; dom: RefObject<HTMLDivElement | null> }) {
  const q = useRef({ hint: '', chip: '', dag: -1, k: -1 })
  useFrame(() => {
    const e = dom.current, S = B.S; if (!e) return
    const T = (s: string) => e.querySelector<HTMLElement>(s)
    const mk = T('.kalkmarkari'), tala = T('.kalktala'), dag = T('.kalkdagur'), bein = T('.kalkbeinfylli'), vegur = T('.kalkvegur i'), hint = T('.kalkhint'), chip = T('.kalkchip'), kal = T('.kalkkal i'), kalt = T('.kalkkal b')
    const C = S.C, y = 190 - ((klemma(C, 4, 16) - 4) / 12) * 180
    if (mk) mk.style.transform = `translateY(${y}px)`
    if (tala) { const t = kl(C); if (tala.textContent !== t) tala.textContent = t; tala.dataset.f = C < 7 ? 'lag' : C > 12 ? 'hatt' : C < 8.4 || C > 10.4 ? 'gul' : 'god' }
    const d = Math.floor(S.t / DAGUR) + 1; if (dag && q.current.dag !== d) { q.current.dag = d; dag.textContent = String(d) }
    if (bein) bein.style.width = `${klemma(S.B / 100) * 100}%`
    if (vegur) vegur.style.left = `${klemma(S.p) * 100}%`
    const f = straumar(S, B.inn); if (kal) kal.style.width = `${Math.min(100, (f.kal / 0.5) * 100)}%`; if (kalt) kalt.style.opacity = f.kal > 0.004 ? '1' : '0.4'
    // Atburðir koma með fyrirvara og sjást á meðan þeir standa yfir.
    let ch = ''
    if (lota === 'leikur' && !lokid(S)) {
      if (S.nu) ch = ({ fasta: 'Dagur án matar', ostur: 'Ostur í matinn', nidurgangur: 'Niðurgangur' } as const)[S.nu]
      else if (S.naest && S.naest.t - S.t < 3.2) ch = `Á leiðinni: ${({ fasta: 'dagur án matar', ostur: 'ostur í matinn', nidurgangur: 'niðurgangur' } as const)[S.naest.tegund]}`
    }
    if (chip && q.current.chip !== ch) { q.current.chip = ch; chip.textContent = ch; chip.dataset.f = ch ? (S.nu ? 'nu' : 'bid') : '' }
    // Stutt ráð sem passar við stöðuna.
    let h = ''
    if (lota === 'leikur' && !lokid(S)) {
      if (!B.orbar.length && S.t < 9) h = 'Dragðu D-vítamín úr lifrinni niður í nýrað. Það er lengi á leiðinni.'
      else if (C > 11.2) h = 'Of mikið kalk. Slepptu öllu og bíddu.'
      else if (C < 7.4) h = 'Kalkið fellur! Nuddaðu beinið.'
      else if (C < 8.9 && S.K < 0.5) h = 'Haltu inni á nýranu svo kalkið tapist ekki.'
      else if (S.nu === 'ostur') h = 'Osturinn skilar kalki. Farðu varlega með D-vítamín.'
      else if (S.nu === 'fasta') h = 'Ekkert kalk kemur úr matnum í dag.'
    }
    if (hint && q.current.hint !== h) { q.current.hint = h; hint.textContent = h; hint.dataset.f = h ? '1' : '' }
  })
  return null
}

interface Inngjof { pt: { a: boolean; x: number; y: number }[]; nudd: number; lyklar: Set<string>; orb: boolean; dreg: { x: number; y: number } | null; id: (number | null)[]; sidast: [number, number] }
const GAUGE: [number, number, string][] = [[4, 6.3, '#d63a4a'], [6.3, 8.4, '#e8a33a'], [8.4, 10.4, '#4fcf8a'], [10.4, 12, '#e8a33a'], [12, 16, '#9a6bd8']]
const gy = (c: number) => 190 - ((c - 4) / 12) * 180

const NOFN: [string, string, string][] = [['Beinið', 'Nuddaðu', '1'], ['Nýrað', 'Haltu inni', '2'], ['D-vítamín', 'Dragðu niður', '3']]

export default function Kalkid({ ramma }: { ramma: Rammi }) {
  const [lota, setLota] = useState<Lota>('byrja'), [nr, setNr] = useState(0), [lok, setLok] = useState<Fasi | null>(null), [opid, setOpid] = useState(false), ny = useNytt()
  const B = useMemo(() => nyttBord(), [nr]), dom = useRef<HTMLDivElement>(null)
  const inn = useRef<Inngjof>({ pt: [0, 1, 2].map(() => ({ a: false, x: 0, y: 0 })), nudd: 0, lyklar: new Set(), orb: false, dreg: null, id: [null, null, null], sidast: [0, 0] })
  const [stadir, setStadir] = useState(() => [innerWidth, innerHeight]), [, tik] = useState(0)
  useEffect(() => { const f = () => setStadir([innerWidth, innerHeight]); addEventListener('resize', f); return () => removeEventListener('resize', f) }, [])
  const onLok = useCallback((S: Stada) => { setLok(S.fasi); tik((n) => n + 1) }, [])
  const byrja = () => { Object.assign(inn.current, { nudd: 0, orb: false, dreg: null }); inn.current.pt.forEach((p) => { p.a = false }); inn.current.id = [null, null, null]; setLok(null); setOpid(false); setNr((n) => n + 1); setLota('leikur'); if (ny) setjaFellt(true) }
  const afturAByrjun = () => { setLok(null); setOpid(false); setNr((n) => n + 1); setLota('byrja') }
  // Spjaldið með niðurstöðunni bíður þar til atriðið er búið að njóta sín.
  useEffect(() => { if (!lok) return; const id = setTimeout(() => { setOpid(true); if (ny) requestAnimationFrame(() => setjaFellt(false)) }, lok === 'sigur' ? 2800 : 3300); return () => clearTimeout(id) }, [lok, ny])
  useEffect(() => { if (import.meta.env.DEV) Object.assign(window, { KALK: B }) }, [B])
  useEffect(() => {
    const iTexta = (e: KeyboardEvent) => (e.target as Element)?.closest?.('input, textarea, select')
    const n = (e: KeyboardEvent) => { if (iTexta(e) || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(); if ('123bnd'.includes(k) && k.length === 1) { if ((e.target as Element)?.closest?.('button') && (k === ' ')) return; if (!e.repeat && (k === '3' || k === 'd') && lota === 'leikur') inn.current.orb = true; inn.current.lyklar.add(k); e.preventDefault() } }
    const u = (e: KeyboardEvent) => inn.current.lyklar.delete(e.key.toLowerCase()), blur = () => inn.current.lyklar.clear()
    addEventListener('keydown', n); addEventListener('keyup', u); addEventListener('blur', blur)
    return () => { removeEventListener('keydown', n); removeEventListener('keyup', u); removeEventListener('blur', blur) }
  }, [lota])
  const U = utlit(stadir[0], stadir[1], ny ? 64 : 76)
  // Snerting í reit: umreikna í hnit reitsins og stýra því sem höndin gerir.
  const nidur = (i: number) => (e: RPointer<HTMLDivElement>) => {
    if (lota !== 'leikur' || lokid(B.S) || e.button) return
    e.currentTarget.setPointerCapture(e.pointerId); const I = inn.current, [x, y] = tilReits(B.U, i, e.clientX, e.clientY)
    I.id[i] = e.pointerId; I.pt[i] = { a: true, x, y }; I.sidast = [e.clientX, e.clientY]
    B.fingur[i].x = x; B.fingur[i].y = y
    if (i === 2) { if (y > 0.3 && B.S.orbar > 0) I.dreg = { x, y }; else I.pt[2].a = false }
  }
  const faera = (i: number) => (e: RPointer<HTMLDivElement>) => {
    const I = inn.current; if (I.id[i] !== e.pointerId) return
    const [x, y] = tilReits(B.U, i, e.clientX, e.clientY); I.pt[i].x = x; I.pt[i].y = y
    if (i === 0) { I.nudd += Math.hypot(e.clientX - I.sidast[0], e.clientY - I.sidast[1]); I.sidast = [e.clientX, e.clientY] }
    if (i === 2 && I.dreg) I.dreg = { x: klemma(x, -0.5, 0.5), y: klemma(y, -0.6, 0.75) }
  }
  const upp = (i: number) => (e: RPointer<HTMLDivElement>) => {
    const I = inn.current; if (I.id[i] !== e.pointerId) return
    I.id[i] = null; I.pt[i].a = false
    if (i === 2 && I.dreg) { if (I.dreg.y < 0.33) I.orb = true; I.dreg = null }
  }
  const sp = (k: number) => ({ onPointerDown: nidur(k), onPointerMove: faera(k), onPointerUp: upp(k), onPointerCancel: upp(k), onLostPointerCapture: upp(k) })

  const S = B.S, rett = lok === 'sigur'
  const byrjunBlad = <><h2>Kalkið</h2><Mal>Þú ert <b>PTH</b>. Þjónninn ber bakka yfir salinn en kalkið í blóðinu fellur og vöðvarnir fara að kippast til. Gerðu með höndunum það sem hormónið gerir.</Mal><div className="takkar"><button type="button" className="adal kalkbyrja" onClick={byrja}>Byrja</button></div></>
  const leikBlad = <><h2>Kalkið</h2><Mal>Haltu kalkinu nálægt 9,4 mg/dl alla leiðina.</Mal><ul className="kalkleidb">{NOFN.map(([n, x, k]) => <li key={n}><kbd>{k}</kbd><b>{n}</b> {x.toLowerCase()}</li>)}</ul><div className="takkar"><button type="button" onClick={afturAByrjun}>Hætta</button></div></>
  const lokBlad = opid ? <Lokablad S={S} fasi={lok!} aftur={byrja} /> : <><h2>{({ sigur: 'Á leiðarenda', gisid: 'Á leiðarenda', krampi: 'Krampi!', slaki: 'Hann gefst upp', bein: 'Krak!', glos: 'Glösin brotnuðu' } as Record<string, string>)[lok ?? 'krampi']}</h2></>
  const blad = lota === 'byrja' ? byrjunBlad : lota === 'leikur' && !lok ? leikBlad : lokBlad
  const simablad = lota === 'leikur' && !opid ? <></> : undefined
  return (
    <Leiksvid {...ramma} lykill={`kalkid${lota}${opid ? 'lok' : ''}${nr}`} stadur="Kalkið" blad={blad} simablad={simablad}>
      <Canvas key={nr} dpr={SKERPA} camera={{ fov: FOV, near: 1, far: 90, position: [0, 0, FJARLAEGD] }} gl={{ antialias: false, toneMapping: THREE.ACESFilmicToneMapping }} scene={{ environmentIntensity: 0.3 }} role="img" aria-label="Þjónn ber bakka með glösum yfir sal. Fyrir neðan sjást beinið, nýrað og þarmarnir, þar sem þú stjórnar kalkinu í blóðinu.">
        <Klukkan /><color attach="background" args={['#0b0a16']} />
        <hemisphereLight args={['#ffe6cf', '#2a1830', 0.9]} /><directionalLight position={[-3, 6, 12]} intensity={2.4} color="#fff0dd" /><directionalLight position={[8, 3, -3]} intensity={1.1} color="#8fa6ff" /><pointLight position={[0, 1, 5]} intensity={1.4} color="#ffd9a0" distance={25} />
        <Stjorn B={B} lota={lota} inn={inn} onLok={onLok} />
        <Suspense fallback={null}>
          <Festa B={B} hvar="sal"><group position={[0, 0.3, 0]}><Salur B={B} /><Thjonn B={B} /></group></Festa>
          <Festa B={B} hvar={0}><Bein B={B} /></Festa><Festa B={B} hvar={1}><Nyra B={B} /></Festa><Festa B={B} hvar={2}><Dvit B={B} /></Festa>
        </Suspense>
        <Maelar B={B} lota={lota} dom={dom} /><Ljomi styrkur={0.3} throskuldur={1} />
      </Canvas>
      <div ref={dom} className={`kalkhud ${lota} ${lok ? 'lokid' : ''} ${opid ? 'opid' : ''}`}>
        <div className="kalkefst" style={{ left: U.sal.cx - U.sal.w / 2 + 8, top: U.sal.cy - U.sal.h / 2 + 6, width: U.sal.w - 16 }}>
          <span className="kalkd">Dagur <b className="kalkdagur">1</b></span>
          <span className="kalkb">Bein <i><u className="kalkbeinfylli" /></i></span>
        </div>
        <div className="kalkmaelir" style={{ left: U.sal.cx - U.sal.w / 2 + 6, top: U.sal.cy - U.sal.h / 2 + 52, height: U.sal.h - 150 }}>
          <svg viewBox="0 0 40 200" preserveAspectRatio="none" role="img" aria-label="Kalk í blóði í mg/dl. Krampi neðan við um 6, slappleiki yfir um 12.">
            {GAUGE.map(([a, b, c]) => <rect key={a} x="12" y={gy(b)} width="8" height={gy(a) - gy(b)} fill={c} opacity=".85" rx="2" />)}
            <rect x="11" y="9" width="10" height="182" rx="4" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.4" />
            {([[6.3, '6'], [9.4, '9,4'], [12, '12'], [15, '15']] as const).map(([c, t]) => <g key={c}><path d={`M21 ${gy(c)}h4`} stroke="#fff" strokeOpacity=".6" /><text x="27" y={gy(c) + 3.5}>{t}</text></g>)}
            <g className="kalkmarkari" style={{ transform: 'translateY(100px)' }}><path d="M2 0l8 -5v10z" fill="#fff" /></g>
          </svg>
          <b className="kalktala">9,4</b>
        </div>
        <div className="kalkvegur" style={{ left: U.sal.cx - U.sal.w / 2 + 40, top: U.sal.cy + U.sal.h / 2 - 22, width: U.sal.w - 56 }}><i /></div>
        <div className="kalkchip" style={{ left: U.sal.cx - U.sal.w / 2 + 52, top: U.sal.cy - U.sal.h / 2 + 34, width: U.sal.w - 104 }} />
        <div className="kalkkal" style={{ left: U.sal.cx - U.sal.w / 2 + 40, top: U.sal.cy + U.sal.h / 2 - 50 }}><b>Kalsítónín</b><u><i /></u></div>
        <div className="kalkhint" style={ny ? { left: 8, width: U.w - 16, top: U.sal.cy + U.sal.h / 2 + 2 } : { left: U.sal.cx - U.sal.w / 2, width: U.sal.w, top: U.sal.cy + U.sal.h / 2 + 4 }} aria-live="polite" />
        {U.reitir.map((r, i) => <div key={i} className="kalkreitur" data-i={i} style={{ left: r.cx - r.w / 2, top: r.cy - r.h / 2, width: r.w, height: r.h }} {...sp(i)}>
          <span className="kalknafn"><b>{NOFN[i][0]}</b><small>{NOFN[i][1]}</small></span>
        </div>)}
      </div>
    </Leiksvid>
  )
}

function Lokablad({ S, fasi, aftur }: { S: Stada; fasi: Fasi; aftur: () => void }) {
  const f = fasi, hlutf = Math.round((100 * S.ibandi) / Math.max(1, S.t)), notadi = S.orbT.length
  const T: Record<string, [string, React.ReactNode]> = {
    sigur: ['Skál! Bakkinn komst alla leið', <>Kalkið var innan marka {hlutf}% leiðarinnar. Á meðan eru taugarnar rólegar og vöðvarnir hlýða. <H b="Gu 955, 956" /></>],
    gisid: ['Komst alla leið, en beinið borgaði', <>Þú sóttir of mikið kalk í beinið. Beinátfrumurnar vakna dögum seinna og grafa vikum saman, svo beinið verður gisið og brotnar við litla áraun. <H b="Gu 964, 968" /></>],
    krampi: ['Krampi! Bakkinn féll', <>Kalkið fór niður í um {kl(S.C)} mg/dl. Þegar kalkið er komið niður í um 6 fara taugarnar að senda boð sjálfar og vöðvarnir herpast, fyrst í höndunum. <H b="Gu 956" /></>],
    slaki: ['Slappleiki: hann gafst upp', <>Kalkið fór yfir 15 mg/dl. Þá dofnar taugakerfið, vöðvarnir slappast og hjartað slakar illa á milli slaga. <H b="Gu 956, 968" /></>],
    bein: ['Beinið gaf sig', <>Þú tókst alltaf úr beininu. Eftir langa virkni beinátfrumna verða beinin gisin og brotna við minnstu áraun. <H b="Gu 964, 968" /></>],
    glos: ['Of mörg glös brotnuðu', <>Skjálftinn felldi glösin. Þegar kalkið er lágt verða taugarnar svo ertar að þær kveikja á sér sjálfar. <H b="Gu 956" /></>],
  }
  const [titill, texti] = T[f] ?? T.krampi
  const rad = f === 'krampi' || f === 'glos' ? (notadi === 0 ? 'D-vítamínið er 2 daga á leiðinni, svo það þarf að leggja af stað strax.' : 'Haltu inni á nýranu allan tímann og nuddaðu beinið aðeins þegar kalkið er á leið niður fyrir 7.') : f === 'slaki' ? 'Beinátfrumurnar halda áfram að losa kalk eftir að þú hættir að nudda og D-vítamínið endist vikum saman. Slepptu fyrr.' : f === 'bein' || f === 'gisid' ? 'Notaðu D-vítamínið í stað beinsins, því þá kemur kalkið úr matnum og beinið fær frið.' : ''
  return <>
    <h2>{titill}</h2><Mal>{texti}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={aftur}>{f === 'sigur' ? 'Spila aftur' : 'Reyna aftur'}</button></div>
    <Rit S={S} />
    {rad && <Mal className="smatt">{rad} <H b="Gu 962, 964" /></Mal>}
    <Mal className="smatt">Hér sérðu bara kalkið. Sekúnda er fjórar klukkustundir, mörkin 6, 9,4, 12 og 15 mg/dl eru úr bókinni en hraðinn, stærð hvers inngrips, matartímarnir og fjöldi D-vítamíns sameinda eru valin fyrir leikinn. Kalsítónín gerir hér eins lítið og það gerir hjá fullorðnum. <H b="Gu 955, 956, 966" /></Mal>
    <Kafa sp={FERD_} />
    <div className="takkar kalkleidir">{([['Kalkbankinn í beinunum', '/stod-beinvoxtur/banki'], ['Nýrun', '/nyrun'], ['Kalkvakaóhóf', '/sjukdomar/kalkvakaohof']] as const).map(([n, s]) => <button key={s} type="button" onClick={() => stokkva(s)}>{n}</button>)}</div>
  </>
}
void skjalfti; void KRAMPI

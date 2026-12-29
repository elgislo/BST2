import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { useMjukt, useNet, useTimi, useVef, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { tifa } from '../svid/hradi'
import { glerefni, Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Aed, Hluti, LIFRARGERD, LITIR, MJO, Sledi, Takkar, undirslod, useLifur, type Rammi } from './efni'
import { Himna, Ritid, S3, Sameind, useHnodri } from './Sameind'

type Syn = 'smidja' | 'rofi' | 'fyrsta' | 'tankur'
const lerp = THREE.MathUtils.lerp

/* ---------- Smiðjan ---------- */
type Lyf = 'magnyl' | 'parasetamol' | 'kodin' | 'enalapril' | 'prednison'
interface Lyfgerd { n: string; f: [string, string, string?]; ens1: string; upphaf: [string, string]; t1?: [string, string, string]; t2?: [string, string, string]; forlyf?: boolean; hik1?: [string, string]; hik2?: [string, string] }
const LYFIN: Record<Lyf, Lyfgerd> = {
  magnyl: { n: 'Magnýl', f: ['Asetýlsalisýlsýra', 'Salisýlsýra', 'Glúkúróníð'], ens1: 'Vatnsrof', upphaf: ['Magnýl er komið inn í frumuna. Það er fituleysið og nýrun ráða illa við að losa það. Hvað gerir þú fyrst?', 'RD 133, 134'],
    t1: ['Handfangið er komið', 'Asetýlhópurinn klofnaði af og undir honum var OH-hópur. Salisýlsýran dregur áfram úr bólgu en hefur engin áhrif á blóðflögur.', 'RD 134, 137'], t2: ['Merkt til brottfarar', 'Glúkúrónsýra er komin á handfangið. Nú leysist sameindin í vatni og kemst út með þvagi.', 'RD 134, 135'],
    hik2: ['Hér er ekkert handfang ennþá. OH-hópurinn er falinn undir asetýlhópnum. Byrjaðu á fasa I.', 'RD 134, 135'] },
  parasetamol: { n: 'Parasetamól', f: ['Parasetamól', '', 'Glúkúróníð'], ens1: '', upphaf: ['Skoðaðu sameindina vel. Er kannski þegar handfang á henni?', 'RD 135'],
    t2: ['Beint í fasa II', 'Parasetamól er með OH-hóp frá upphafi og getur því sleppt fasa I. Um 90% af venjulegu magni fá á sig glúkúrónsýru eða súlfat.', 'RD 135; Go 473'],
    hik1: ['Þú þarft ekki fasa I hér. Hann er meira að segja varasamur: lítill hluti fer í gegnum CYP2E1 og verður að eitraða efninu NAPQI. Sjáðu Glútaþíon-tankinn.', 'Go 473'] },
  kodin: { n: 'Kódín', f: ['Kódín', 'Morfín', 'Glúkúróníð'], ens1: 'CYP2D6', upphaf: ['Kódín er forlyf. Sjálft gerir það lítið gagn við verkjum. Hvað gerist í fasa I?', 'RD 557; Go 170'],
    t1: ['Lyfið kviknar', 'CYP2D6 klippti metýlhóp af og eftir stóð OH-hópur. Úr varð morfín. Fólk hefur mismikið af þessu ensími og því virkar kódín mjög misjafnt.', 'RD 160, 557; Go 170'], t2: ['Merkt til brottfarar', 'Glúkúrónsýra sest á OH-hópinn. Hluti fer út með galli, losnar aftur í þörmunum og fer annan hring.', 'RD 139, 554'],
    hik2: ['Það er hægt: stór hluti kódíns fer beint í fasa II og hverfur úr líkamanum. En þá verður ekkert morfín. Farðu í fasa I til að sjá það verða til.', 'RD 557'] },
  enalapril: { n: 'Enalapríl', f: ['Enalapríl', 'Enalaprílat'], ens1: 'Vatnsrof', forlyf: true, upphaf: ['Þetta blóðþrýstingslyf er óvirkt þegar það er gleypt. Hvernig kveikir lifrin á því?', 'RD 137'],
    t1: ['Lifrin kveikti á lyfinu', 'Etýlhópurinn klofnaði af. Enalaprílat er virka lyfið og hemlar ACE.', 'RD 137'], hik2: ['Fyrst þarf að kveikja á lyfinu. Það gerist í fasa I.', 'RD 137'] },
  prednison: { n: 'Prednisón', f: ['Prednisón', 'Prednisólón'], ens1: 'Afoxun', forlyf: true, upphaf: ['Prednisón er óvirkt. Aðeins eitt atóm þarf að breytast til að það virki. Sérðu hvar?', 'RD 137'],
    t1: ['Lifrin kveikti á lyfinu', 'Ketónhópur breyttist í OH-hóp og úr varð prednisólón, sem er virka lyfið.', 'RD 137'], hik2: ['Fyrst þarf að kveikja á lyfinu. Það gerist í fasa I.', 'RD 137'] },
}
type Verk = 'upphaf' | 't1' | 't2' | 'ut'
const STADIR: Record<Verk, P3> = { upphaf: [0.4, 2.9, 1.6], t1: [-2.35, 0.35, 2.3], t2: [3, 0.5, 2.35], ut: [9.5, 4.6, 1.5] }
function Smidjan({ lyf, verk, hik }: { lyf: Lyf; verk: Verk; hik: number }) {
  const C = useNet('mark-cyp2d6'), h1 = useHnodri(1.3), h2 = useHnodri(4.1), T = useTimi(`${lyf}${verk}`), m = useRef<THREE.Group>(null), v = useMemo(() => new THREE.Vector3(...STADIR.upphaf), []), L = LYFIN[lyf], R = S3[lyf]
  const e1 = useVef({ a: '#c65b4e', b: '#7e2f2e', tid: 2.6, hryf: 0.03 }), e2 = useVef({ a: '#4f9ac4', b: '#2a5480', tid: 1.8, hryf: 0.03 }), hem = useVef({ a: '#ff5a3a', b: '#b02010', tid: 6, hryf: 0.01 }), heil = useMemo(() => glerefni('#6fd0ff', 0.9), []), hs = useMjukt(verk === 't2' || verk === 'ut' ? 1 : 0, 2)
  useEffect(() => { v.set(...STADIR.upphaf) }, [lyf, v])
  useFrame(({ clock }, dt) => { const t = clock.elapsedTime; v.lerp(TMP.set(...STADIR[verk]), Math.min(1, dt * (verk === 'ut' ? 0.8 : 2.2))); if (m.current) { m.current.position.copy(v); m.current.position.y += 0.1 * Math.sin(t * 1.3); if (hik) m.current.position.x += 0.12 * Math.sin(t * 40) * Math.max(0, 1 - (performance.now() - hik) / 500); m.current.rotation.set(0.25 * Math.sin(t * 0.5), t * 0.35, 0.15) } })
  const koma = () => mjuk(1, 2.3, T.current), fara = () => mjuk(1, 2.6, T.current)
  // Fyrsta þrepið sýnir enn gömlu sameindina meðan hópurinn losnar.
  const i = verk === 'upphaf' ? 0 : verk === 't1' ? 1 : lyf === 'parasetamol' ? 1 : 2
  return <group>
    <Himna y={-2.1} b={MJO ? 6 : 8} />
    <group position={[-2.2, -0.15, 0]} scale={1.06}>{lyf === 'kodin' ? <><mesh geometry={C.mark} material={e1} raycast={() => null} /><mesh geometry={C.mark_flotur} raycast={() => null}><meshPhysicalMaterial color="#f0b4a4" roughness={0.6} side={THREE.DoubleSide} /></mesh><mesh geometry={C.heme} material={hem} raycast={() => null} /></> : <mesh geometry={h1} material={e1} raycast={() => null} />}</group>
    <mesh geometry={h2} material={e2} position={[3.2, -0.1, 0]} raycast={() => null} />
    <group ref={m} scale={0.42}>
      {verk === 't1' ? <Skipti lyf={lyf} T={T} fara={fara} /> : <Sameind key={`${lyf}${i}`} s={R[Math.min(i, R.length - 1)]} koma={verk === 't2' ? koma : undefined} />}
      <Vatnshjupur r={hs} m={heil} />
    </group>
    {/* Glúkúrónsýruforðinn við seinna ensímið */}
    <Agnir n={14} litur={LITIR.thvag} r={0.11} ljos={0.6} f={(k, t, o) => { const w = k * 0.45 + t * 0.3; o.position.set(3.2 + Math.cos(w) * 2.5, 1.9 + 0.5 * Math.sin(w * 2), Math.sin(w) * 1.6) }}><dodecahedronGeometry args={[0.13, 0]} /></Agnir>
    <Merki position={[-2.2, 2.25, 0.4]} texti={L.ens1 ? `Fasi I: ${L.ens1}` : 'Fasi I'} flokkur={verk === 't1' ? 'fremst' : 'daufur'} /><Merki position={[3.2, 2.65, 0.4]} texti="Fasi II: glúkúrónsýra" flokkur={verk === 't2' ? 'fremst' : 'daufur'} />
    <Merki position={[0.5, -2.85, 1.9]} texti="Slétta frymisnetið" flokkur="daufur" />
  </group>
}
const TMP = new THREE.Vector3()
function Skipti({ lyf, T, fara }: { lyf: Lyf; T: React.RefObject<number>; fara: () => number }) {
  const [b, setB] = useState(false), R = S3[lyf]
  useFrame(() => { const n = T.current > 2.6; if (n !== b) setB(n) })
  const oh = useMemo(() => { const s = R[1], vetni = s.a.map((a, i) => (a[0] === 'H' ? i : -1)).filter((i) => i >= 0); return vetni.flatMap((h) => s.t.filter(([p, q]) => p === h || q === h).map(([p, q]) => (p === h ? q : p))).filter((i) => s.a[i][0] === 'O') }, [R])
  return b ? <Sameind s={R[1]} merkt={oh} /> : <Sameind s={R[0]} fara={fara} />
}
function Vatnshjupur({ r, m }: { r: React.RefObject<number>; m: THREE.Material }) { const g = useRef<THREE.Mesh>(null); useFrame(() => { if (g.current) { g.current.scale.setScalar(4.9 * Math.max(0.01, r.current)); g.current.visible = r.current > 0.03 } }); return <><mesh ref={g} material={m} raycast={() => null} renderOrder={6}><sphereGeometry args={[1, 40, 28]} /></mesh><Agnir n={36} litur="#bfe8ff" ljos={0.4} gegn={0.85} f={(i, t, o) => { if (r.current < 0.05) return false; const y = 1 - (2 * i + 1) / 36, q = Math.sqrt(1 - y * y), w = i * 2.4 + t * 0.2; o.position.set(Math.cos(w) * q, y, Math.sin(w) * q).multiplyScalar(5 + 0.3 * Math.sin(t * 2 + i)); o.scale.setScalar(r.current) }}><sphereGeometry args={[0.24, 12, 10]} /></Agnir></> }
function Smidjublad({ lyf, setLyf, verk, setVerk, onHik }: { lyf: Lyf; setLyf: (l: Lyf) => void; verk: Verk; setVerk: (v: Verk) => void; onHik: () => void }) {
  const [msg, setMsg] = useState<[string, string] | null>(null), L = LYFIN[lyf], vatn = verk === 'upphaf' ? 0.15 : verk === 't1' ? 0.4 : 0.92
  const t = verk === 't1' ? L.t1 : verk === 't2' ? L.t2 : null, neita = (m: [string, string]) => { setMsg(m); onHik() }
  const fasi1 = () => { if (verk !== 'upphaf') return neita(['Fasi I er búinn. Handfangið er tilbúið.', 'RD 133']); if (L.hik1) return neita(L.hik1); setMsg(null); setVerk('t1') }
  const fasi2 = () => { if (verk === 't2') return neita(['Merkið er komið á. Nú má senda sameindina út.', 'RD 135']); if (L.forlyf && verk === 't1') return neita(['Þetta lyf á að virka núna. Það fær að fara út í blóðið eins og það er.', 'RD 137']); if (verk === 'upphaf' && L.hik2) return neita(L.hik2); setMsg(null); setVerk('t2') }
  const ut = () => { if (verk === 't2' || (L.forlyf && verk === 't1')) { setMsg(null); setVerk('ut') } else neita(['Of snemma. Fituleysin efni síast í nýrunum en leka jafnóðum aftur inn í blóðið.', 'RD 133, 139']) }
  return <><Takkar merki="Lyf" kostir={(Object.keys(LYFIN) as Lyf[]).map((k) => [k, LYFIN[k].n])} gildi={lyf} velja={(l) => { setLyf(l); setVerk('upphaf'); setMsg(null) }} />
    <h2>{verk === 'ut' ? (L.forlyf ? 'Virkt lyf út í blóðið' : 'Farið út') : t ? t[0] : L.f[0]}</h2>
    <Mal>{msg ? <>{msg[0]} <H b={msg[1]} /></> : verk === 'ut' ? (L.forlyf ? <>Forlyf eru óvirk þar til líkaminn breytir þeim. Hér vann lifrin því öfugt við það sem þú bjóst kannski við: hún kveikti á lyfinu. <H b="RD 137" /></> : <>Flest lyf fara svona: fyrst handfang, svo vatnsleysið merki, og loks út með þvagi eða galli. <H b="RD 133, 137" /></>) : t ? <>{t[1]} <H b={t[2]} /></> : <>{L.upphaf[0]} <H b={L.upphaf[1]} /></>}</Mal>
    <div className="maelistikur"><div><span>Fituleysið til vinstri, vatnsleysið til hægri</span><i className="fita"><u style={{ width: `${vatn * 100}%`, background: LITIR.thvag }} /></i></div></div>
    {verk === 'ut' ? <div className="takkar"><button type="button" className="adal" onClick={() => { setVerk('upphaf'); setMsg(null) }}>Aftur</button><button type="button" onClick={() => { const K = Object.keys(LYFIN) as Lyf[]; setLyf(K[(K.indexOf(lyf) + 1) % K.length]); setVerk('upphaf') }}>Næsta lyf</button></div>
      : <div className="takkar"><button type="button" onClick={fasi1}>Fasi I</button><button type="button" onClick={fasi2}>Fasi II</button><button type="button" className={verk === 't2' ? 'adal' : undefined} onClick={ut}>Senda út</button></div>}</>
}

/* ---------- Ensímrofinn ---------- */
type Rofi = 'venja' | 'orvun' | 'homlun'
const ROFAR: Record<Rofi, { n: string; h: number; m: number; t: string; x: string; b: string }> = {
  venja: { n: 'Venjulegt', h: 2, m: 3, t: 'Venjulegur hraði', x: 'Helmingur blóðþynningarlyfsins warfaríns hverfur á um það bil tveimur dögum.', b: 'RD 138' },
  orvun: { n: 'Örvun', h: 0.85, m: 9, t: 'Lifrin smíðar fleiri ensím', x: 'Sýklalyfið rífampisín, áfengi og sum flogaveikilyf auka virkni ensímanna þegar þau eru tekin aftur og aftur. Eftir rífampisín í nokkra daga hverfur helmingur warfarínsins á innan við einum degi og áhrif þess dvína.', b: 'RD 136, 138' },
  homlun: { n: 'Hömlun', h: 4.5, m: 3, t: 'Ensímin eru upptekin', x: 'Sum lyf setjast í ensímið og tefja fyrir. Þá verður meira eftir af hinu lyfinu og áhrif þess aukast. Efni í greipaldinsafa gerir þetta líka.', b: 'RD 134, 136, 138' },
}
const R0 = { c: 1, d: 0, h: 2, saga: { venja: [], orvun: [], homlun: [] } as Record<Rofi, [number, number][]> }
function Ensimrofi({ rofi }: { rofi: Rofi }) {
  const C = useNet('mark-cyp2d6'), e1 = useVef({ a: '#c65b4e', b: '#7e2f2e', tid: 2.6, hryf: 0.03 }), n = useMjukt(ROFAR[rofi].m, 1.2), hl = useMjukt(rofi === 'homlun' ? 1 : 0, 2), g = useRef<THREE.Group>(null)
  const P: P3[] = [[0, 0, 0.6], [-3.4, 0, -0.3], [3.4, 0, -0.3], [-1.7, 0, -1.9], [1.7, 0, -1.9], [-5.2, 0, -2], [5.2, 0, -2], [-1.7, 0, 2.4], [1.9, 0, 2.4]]
  useFrame(() => { g.current?.children.forEach((c, i) => { const k = Math.min(1, Math.max(0, n.current - i)); c.scale.setScalar(Math.max(0.001, 0.62 * k)); c.visible = k > 0.02 }) })
  const hradi = rofi === 'orvun' ? 0.22 : rofi === 'homlun' ? 0.05 : 0.11
  return <group rotation={[0.42, 0, 0]} position={[0, -0.2, 0]}>
    <Himna y={-1.55} b={7} d={3.6} />
    <group ref={g}>{P.map((p, i) => <group key={i} position={p}><mesh geometry={C.mark} material={e1} raycast={() => null} /><mesh geometry={C.mark_flotur} raycast={() => null}><meshPhysicalMaterial color="#f0b4a4" roughness={0.6} side={THREE.DoubleSide} /></mesh></group>)}</group>
    {/* Hemill situr í vasanum */}
    <Agnir n={3} litur="#e0b818" ljos={0.04} f={(i, t, o) => { if (hl.current < 0.03) return false; const p = P[i]; o.position.set(p[0] - 0.1, p[1] + 0.15 + (1 - hl.current) * 2.5, p[2] + 0.42); o.rotation.set(t * 0.2, 0, t * 0.1); o.scale.setScalar(hl.current) }}><dodecahedronGeometry args={[0.36, 0]} /></Agnir>
    {/* Lyfið: bleikt inn, blátt út. Fjöldinn fylgir styrk í blóði. */}
    <Agnir n={90} litur="#fff" lita={(i, c) => { const u = (slembi(i, 2) + KL.t * hradi) % 1; c.set(u < 0.5 ? '#ff6fae' : LITIR.thvag) }} ljos={0.35} f={(i, t, o) => { KL.t = t; if (slembi(i, 1) > R0.c) return false; const q = P[i % Math.max(1, Math.round(n.current))], u = (slembi(i, 2) + t * hradi) % 1, a = mjuk(0, 0.5, u), b = mjuk(0.5, 1, u); o.position.set(lerp(q[0] - 1.5 + 3 * (slembi(i, 3) - 0.5), q[0], a) + b * 2.4, lerp(3.4, 0.3, a) + b * (2.6 + slembi(i, 4)), lerp(q[2] + 1.5 * (slembi(i, 5) - 0.5), q[2] + 0.35, a)); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 8)) }}><octahedronGeometry args={[0.15, 0]} /></Agnir>
    <Merki position={[0, 3.3, 0]} texti="Lyf úr blóðinu" flokkur="daufur" />{rofi === 'homlun' && <Merki position={[0.1, 0.6, 1.2]} hlid={70} texti="Hemill situr í ensíminu" flokkur="lina fremst" />}{rofi === 'orvun' && <Merki position={[3.4, 1.4, 0]} hlid={50} texti="Fleiri CYP-ensím" flokkur="lina fremst" />}
  </group>
}
const KL = { t: 0 }
const RLIT: Record<Rofi, string> = { venja: '#fdeee9', orvun: '#7fe0b0', homlun: '#ffc45a' }
/* ---------- Fyrsta ferðin ---------- */
const FY = { t: 0, E: 0.7, po: [] as [number, number][], iv: [] as [number, number][], a: { magi: 0, c: 0 }, b: 0, gangur: false, leid: 'gleypa' as 'gleypa' | 'aed' }
const nullaFy = (gangur: boolean) => { Object.assign(FY, { t: 0, po: [], iv: [], a: { magi: 1, c: 0 }, b: 1, gangur }) }
const kurva = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal')
const MUNNUR = kurva([[0, 5.95, 0.75], [0.03, 5.5, 0.2], [0.08, 4.4, -0.05], [0.2, 3, 0.05], [0.55, 2.4, 0.5], [0.1, 1.9, 0.6], [-0.2, 1.2, 0.75], [0.35, 0.7, 0.8]]), PORTLEID = kurva([[0.35, 0.7, 0.8], [0.05, 1.3, 0.55], [-0.25, 2.1, 0.5], [-0.25, 2.55, 0.5]]), HJARTA = kurva([[-0.25, 2.55, 0.5], [-0.15, 2.95, 0.15], [-0.1, 3.5, 0.15], [0.1, 3.8, 0.4]]), ARMUR = kurva([[-2.4, 2.3, 0.1], [-2.1, 3.4, 0], [-1.3, 4.5, -0.1], [-0.6, 4.9, 0.1], [-0.15, 4.4, 0.25], [0.1, 3.8, 0.4]])
const UTUM = [kurva([[0.1, 3.8, 0.4], [0.05, 5, 0.1], [0, 6.9, 0]]), kurva([[0.1, 3.8, 0.4], [0.1, 2, -0.1], [0.5, 0, 0], [0.85, -4, 0]]), kurva([[0.1, 3.8, 0.4], [0.7, 4.8, 0], [1.6, 4, -0.05], [2.3, 2, 0]]), kurva([[0.1, 3.8, 0.4], [0, 2, -0.1], [-0.5, 0, 0], [-0.85, -4, 0]])]
function Fyrsta({ leid }: { leid: 'gleypa' | 'aed' }) {
  const L = useNet('likami'), F = useNet('liffaeri'), g = useLifur(), gler = useMemo(() => glerefni('#caa7b8', 0.4), []), m2 = useMemo(() => glerefni('#ffb59e', 0.6), []), T = useTimi(leid + FY.gangur)
  const lifrin = useRef<THREE.Group>(null)
  return <group>
    <mesh geometry={L.hud} material={gler} raycast={() => null} renderOrder={8} />{[L.magi, F.smatharmar, F.hjarta].map((x, i) => <mesh key={i} geometry={x} material={m2} raycast={() => null} renderOrder={4} />)}
    <group ref={lifrin} scale={0.4} position={[-0.15, 2.54, 0.146]}><Hluti geo={g.heil} gerd={LIFRARGERD} birta={0.6} rod={3} /><Aed geo={g.p0} litur={LITIR.port} /><Aed geo={g.hengi_v} litur={LITIR.port} att={-1} /><Aed geo={g.holaed} litur={LITIR.blaaed} birta={0.7} /></group>
    <Agnir n={110} litur="#fff" lita={(i, c) => { const o = leid === 'gleypa' && slembi(i, 7) < FY.E && T.current - i * 0.035 > 6.4; c.set(o ? '#7a7f92' : '#ff6fae') }} ljos={0.5} f={(i, t, o) => {
      if (!FY.gangur) return false
      const s = T.current - i * 0.035, eydd = slembi(i, 7) < FY.E; if (s < 0) return false; let q: THREE.CatmullRomCurve3, u: number
      if (leid === 'gleypa') { if (s < 3.6) { q = MUNNUR; u = s / 3.6 } else if (s < 6) { q = PORTLEID; u = (s - 3.6) / 2.4 } else if (eydd) { if (s > 8.4) return false; o.position.set(-0.25 + 0.9 * (slembi(i, 1) - 0.5), 2.55 + 0.5 * (slembi(i, 2) - 0.5), 0.5 + 0.4 * (slembi(i, 3) - 0.5)); o.scale.setScalar(1 - mjuk(7, 8.4, s)); return } else if (s < 7.6) { q = HJARTA; u = (s - 6) / 1.6 } else { q = UTUM[i % 4]; u = ((s - 7.6) * 0.16 + 0) % 1 } }
      else if (s < 2.6) { q = ARMUR; u = s / 2.6 } else { q = UTUM[i % 4]; u = ((s - 2.6) * 0.16) % 1 }
      q.getPoint(u, o.position); const d = 0.13; o.position.x += d * (slembi(i, 4) - 0.5); o.position.y += d * (slembi(i, 5) - 0.5); o.position.z += d * (slembi(i, 6) - 0.5); o.rotation.set(t + i, i, 0); if (s > 14) o.scale.setScalar(Math.max(0, 1 - (s - 14) / 8))
    }}><octahedronGeometry args={[0.062, 0]} /></Agnir>
    <Merki position={[-0.6, 2.75, 0.9]} hlid={-70} texti="Lifrin" flokkur={`lina ${leid === 'gleypa' ? 'fremst' : 'daufur'}`} />{leid === 'aed' ? <Merki position={[-2.4, 2.3, 0.15]} hlid={-40} texti="Sprautað í æð" flokkur="lina" /> : <Merki position={[0.35, 0.75, 0.9]} hlid={80} texti="Þarmarnir" flokkur="lina" />}
  </group>
}

/* ---------- Glútaþíon-tankurinn ---------- */
const GS = { gsh: 1, alag: 0.15, nac: 0, skadi: 0, napqi: 0, t: 0 }
const nullaGs = () => Object.assign(GS, { gsh: 1, alag: 0.15, nac: 0, skadi: 0, napqi: 0, t: 0 })
/** Hlutfall sem fer í NAPQI: um 5% venjulega en allt að helmingur í alvarlegri eitrun. */
const hlutNapqi = () => 0.05 + 0.42 * mjuk(0.3, 1, GS.alag)
function tifGs(dt: number) {
  GS.t += dt; const mynd = GS.alag * hlutNapqi(); GS.nac = Math.max(0, GS.nac - dt / 9)
  GS.gsh = Math.max(0, Math.min(1, GS.gsh + dt * ((1 - GS.gsh) * 0.055 + (GS.nac > 0 ? 0.2 * (1 - GS.gsh * 0.6) : 0) - mynd * 0.36))); GS.napqi += ((GS.gsh < 0.3 ? mynd * (1 - GS.gsh / 0.3) * 2.4 : 0) - GS.napqi) * Math.min(1, dt * 1.5)
  GS.skadi = Math.max(0, Math.min(1, GS.skadi + dt * (GS.napqi * 0.2 - (GS.napqi < 0.02 && GS.skadi < 0.85 ? 0.02 : 0))))
}
function Tankur() {
  const H2 = useNet('lifrarfrumur'), gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#dfefff', transparent: true, opacity: 0.15, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), []), fr = useVef({ a: '#c07058', b: '#8a4436', tid: 1.6, hryf: 0.03, tvihlida: true }), kj = useVef({ a: '#8a5fc0', b: '#4d3080', tid: 1.4, hryf: 0.03 }), litur = useMemo(() => ({ a: new THREE.Color('#c07058'), d: new THREE.Color('#4a3a44') }), []), q = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { fr.color.copy(litur.a).lerp(litur.d, GS.skadi * 0.85); if (q.current) q.current.rotation.y = clock.elapsedTime * 0.5 })
  const M: P3[] = [[4.1, 1.7, 0], [5, 0.5, 0.2], [4.4, -0.8, 0.1], [3.3, 0.4, -0.2], [5.1, -1.9, 0]]
  return <group>
    <mesh geometry={H2.hepat} material={fr} scale={[6.3, 3.9, 2.4]} position={[0, 0, -0.6]} raycast={() => null} /><mesh material={kj} position={[-3.9, -1.5, -0.6]} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /></mesh>
    {/* Tankurinn */}
    <mesh material={gler} position={[0.6, -0.8, 0.4]} renderOrder={6} raycast={() => null}><cylinderGeometry args={[1.05, 1.05, 3.1, 44, 1, true]} /></mesh>
    {[-2.35, 0.75].map((y) => <mesh key={y} position={[0.6, y, 0.4]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[1.05, 0.07, 12, 48]} /><meshPhysicalMaterial color="#cfd6e4" metalness={0.8} roughness={0.3} /></mesh>)}
    <Agnir n={112} litur="#e8a010" ljos={0.06} f={(i, t, o) => { const f = GS.gsh * 112; if (i > f) return false; const lag = Math.floor(i / 14), j = i % 14, w = (j < 9 ? j * 0.698 : j * 1.2566) + lag * 0.4, r = j < 9 ? 0.78 : 0.36; o.position.set(0.6 + Math.cos(w) * r, -2.12 + lag * 0.36 + 0.015 * Math.sin(t * 2 + i), 0.4 + Math.sin(w) * r); o.scale.setScalar(Math.min(1, f - i)) }}><sphereGeometry args={[0.19, 16, 12]} /></Agnir>
    <mesh position={[0.6, -2.35 + 3.1 * 0.3, 0.4]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[1.1, 0.03, 10, 48]} /><meshBasicMaterial color="#ff4a3a" /></mesh>
    {/* Hvatberarnir */}
    <Agnir n={M.length} litur="#fff" lita={(i, c) => { c.set('#f08a3c').lerp(litur.d, Math.min(1, Math.max(0, GS.skadi * 1.6 - i * 0.12))) }} ljos={0.1} f={(i, t, o) => { const s = Math.min(1, Math.max(0, GS.skadi * 1.6 - i * 0.12)); o.position.set(...M[i]); o.rotation.set(0.3 * i, 0.4, 0.5 * i + 0.05 * Math.sin(t + i)); o.scale.set(1 + 0.35 * s, 1 - 0.1 * s + 0.03 * Math.sin(t * (2 + 6 * s) + i), 1 + 0.35 * s) }}><capsuleGeometry args={[0.36, 0.75, 14, 28]} /></Agnir>
    {/* Parasetamól: mest fer upp í fasa II, hitt niður í NAPQI */}
    <Agnir n={120} litur="#fff" lita={(i, c) => { const u = (slembi(i, 2) + KL.t * 0.11) % 1, na = slembi(i, 3) < hlutNapqi(); c.set(u < 0.42 ? '#ff8fc0' : na ? (u > 0.68 && GS.gsh > 0.3 ? '#ffe9a0' : '#ff3a2a') : LITIR.thvag) }} ljos={0.45} f={(i, t, o) => {
      KL.t = t; if (slembi(i, 1) > 0.12 + GS.alag * 0.88) return false
      const u = (slembi(i, 2) + t * 0.11) % 1, na = slembi(i, 3) < hlutNapqi(), d = 0.5 * (slembi(i, 4) - 0.5), e = 0.5 * (slembi(i, 5) - 0.5)
      if (u < 0.42) o.position.set(lerp(-7.2, -2.1, u / 0.42), 1.1 + d, 1 + e)
      else if (!na) { const k = (u - 0.42) / 0.58; o.position.set(lerp(-2.1, 3.6, k), 1.1 + d + 3.6 * k * k + 0.6 * k, 1 + e) }
      else if (u < 0.68) { const k = (u - 0.42) / 0.26; o.position.set(lerp(-2.1, GS.gsh > 0.3 ? 0.3 : 1.2, k), lerp(1.1 + d, GS.gsh > 0.3 ? 0.6 : 1.5, k), lerp(1 + e, GS.gsh > 0.3 ? 0.5 : 1.7, k)) }
      else if (GS.gsh > 0.3) { const k = (u - 0.68) / 0.32; o.position.set(lerp(0.3, 1.2, k) + d, lerp(0.6, -4.6, k * k), lerp(0.5, 1.9, Math.min(1, k * 2))) }
      else { const k = (u - 0.68) / 0.32, m = M[i % 5]; o.position.set(lerp(1.2, m[0], k), lerp(1.5, m[1], k), lerp(1.7, m[2] + 0.4, k)) }
      o.rotation.set(t * 2 + i, i, t); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 8) * (na && u > 0.42 ? 1.35 : 1))
    }}><icosahedronGeometry args={[0.13, 0]} /></Agnir>
    <group position={[-2.3, -1.15, 1.5]} scale={0.24}><group ref={q}><Sameind s={S3.napqi[1]} /></group></group>
    <Merki position={[-2.1, 1.55, 1]} texti="Ensímin skipta" flokkur="daufur" /><Merki position={[2.2, 3.4, 1]} hlid={40} texti="Glúkúróníð og súlfat, út" flokkur="lina daufur" /><Merki position={[0.6, 0.95, 0.4]} hlid={0} texti="Glútaþíon" flokkur="fremst" /><Merki position={[1.7, -1.42, 0.4]} hlid={24} texti="30%" flokkur="lina" /><Merki position={[-2.3, -1.95, 1.5]} texti="NAPQI" flokkur="daufur" /><Merki position={[4.4, 2.75, 0.4]} texti="Hvatberar" flokkur="daufur" />
  </group>
}

/* ---------- Flipinn ---------- */
const HORN: Record<Syn, Horn> = { smidja: { fra: MJO ? [0.5, 1.6, 20.5] : [0.6, 2.2, 17.5], a: [0.4, 0.5, 0.5] }, rofi: { fra: MJO ? [0, 1.6, 21] : [0.6, 1.2, 19], a: [0, -1.1, 0] }, fyrsta: { fra: MJO ? [0.4, 2.2, 17.5] : [0.8, 3.8, 15], a: [0, MJO ? 1.7 : 3.2, 0] }, tankur: { fra: MJO ? [0.8, -1.9, 24] : [0.8, 0.8, 19], a: [0.8, MJO ? -2.4 : 0, 0] } }
export default function Afeitrun({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['smidja', 'rofi', 'fyrsta', 'tankur'] as const, 'smidja')), [lyf, setLyf] = useState<Lyf>('magnyl'), [verk, setVerk] = useState<Verk>('upphaf'), [hik, setHik] = useState(0)
  const [rofi, setRofi] = useState<Rofi>('venja'), [E, setE] = useState(0.7), [leid, setLeid] = useState<'gleypa' | 'aed'>('gleypa'), [gangur, setGangur] = useState(0), [gs, setGs] = useState({ gsh: 1, skadi: 0, h: 0.05, nac: false }), [alag, setAlag] = useState(0.15)
  useEffect(() => { FY.gangur = false; nullaGs(); setAlag(0.15); setGangur(0) }, [syn])
  const gefa = (r: Rofi) => { setRofi(r); Object.assign(R0, { c: 1, d: 0, h: ROFAR[r].h }); R0.saga[r] = [[0, 1]] }
  useEffect(() => {
    if (syn === 'rofi') { R0.saga = { venja: [], orvun: [], homlun: [] }; gefa('venja'); return tifa(() => { if (R0.d >= 10) return; R0.d += 0.07; R0.c *= 0.5 ** (0.07 / R0.h); R0.saga[RN.r].push([R0.d, R0.c]) }, 60) }
    if (syn === 'fyrsta') return tifa(() => { if (!FY.gangur || FY.t > 12) return; const dt = 0.06; FY.t += dt; const fr = Math.min(FY.a.magi, FY.a.magi * 0.55 * dt); FY.a.magi -= fr; FY.a.c += fr * (1 - FY.E) - FY.a.c * 0.24 * dt; FY.b -= FY.b * 0.24 * dt; (FY.leid === 'gleypa' ? FY.po : FY.iv).push([FY.t, FY.leid === 'gleypa' ? FY.a.c : FY.b]) }, 60)
    if (syn === 'tankur') return tifa(() => { tifGs(0.1); setGs({ gsh: GS.gsh, skadi: GS.skadi, h: hlutNapqi(), nac: GS.nac > 0 }) }, 100)
  }, [syn])
  RN.r = rofi; FY.E = E
  const senda = (l: 'gleypa' | 'aed') => { const po = FY.po, iv = FY.iv; nullaFy(true); if (l === 'gleypa') FY.iv = iv; else FY.po = po; FY.leid = l; setLeid(l); setGangur(gangur + 1) }
  const R = ROFAR[rofi], g3 = Math.round(gs.gsh * 100)
  const blad = <><Takkar merki="Sýn" kostir={[['smidja', 'Smiðjan'], ['rofi', 'Ensímrofinn'], ['fyrsta', 'Fyrsta ferðin'], ['tankur', 'Glútaþíon']]} gildi={syn} velja={setSyn} />
    {syn === 'smidja' && verk === 'upphaf' && <Mal className="smatt">Nýrun eiga erfitt með að losa fituleysin efni. Lifrin gerir þau því vatnsleysin. Fasi I býr til handfang og fasi II festir merki á það. <H b="RD 133, 134, 135" /></Mal>}
    {syn === 'smidja' ? <Smidjublad lyf={lyf} setLyf={setLyf} verk={verk} setVerk={setVerk} onHik={() => setHik(performance.now())} />
    : syn === 'rofi' ? <>{rofi === 'venja' && <Mal className="smatt">Ensímin í lifrinni ráða miklu um hve lengi lyf endist í blóðinu. Önnur lyf og jafnvel matur geta breytt þeim. <H b="RD 136, 138" /></Mal>}<h2>{R.t}</h2><Mal>{R.x} <H b={R.b} /></Mal><div className="takkar">{(Object.keys(ROFAR) as Rofi[]).map((r) => <button key={r} type="button" aria-pressed={r === rofi} onClick={() => gefa(r)}>{{ venja: 'Venjulegt', orvun: 'Hvað ef ensímunum fjölgar?', homlun: 'Hvað ef ensímin eru upptekin?' }[r]}</button>)}</div><Mal className="smatt vikur">Hver takki gefur sama lyf aftur frá upphafi. Línurnar fyrir venjulegt og örvun fylgja helmingunartíma warfaríns en hömlunin er dæmi. Ensímið á myndinni er CYP2D6 og stendur hér fyrir CYP-ensím almennt.</Mal></>
    : syn === 'fyrsta' ? <><h2>{!gangur ? 'Gleypa eða sprauta?' : leid === 'gleypa' ? 'Lifrin tekur sinn toll' : 'Fram hjá lifrinni'}</h2><Mal>{!gangur ? <>Allt sem frásogast úr þörmunum fer fyrst í gegnum lifrina. Sendu sama magn af lyfi báðar leiðir og berðu línurnar saman. <H b="RD 136" /></> : leid === 'gleypa' ? <>Blóðið frá þörmunum fer beint í lifrina. Hún eyðir hluta af lyfinu áður en það kemst nokkurn tíma út í líkamann. Þetta kallast fyrstu umferðar umbrot. <H b="RD 136" /></> : <>Lyfið fer beint til hjartans og út um allan líkamann. Lifrin fær það ekki fyrr en í næstu hringferð. <H b="RD 136" /></>}</Mal>
      <Sledi n="Lifrin eyðir í fyrstu ferð" gildi={`${Math.round(E * 100)}%`} v={E} set={(x) => { setE(x); FY.po = [] }} max={0.95} step={0.05} /><div className="takkar"><button type="button" className="adal" onClick={() => senda('gleypa')}>Gleypa</button><button type="button" className="adal" onClick={() => senda('aed')}>Sprauta í æð</button></div>
      <Mal className="smatt vikur">Morfín, magnýl, lídókaín, própranólól og nítróglýserín eru dæmi um lyf sem missa mikið í fyrstu ferð. Þess vegna er skammturinn oft stærri þegar lyfið er gleypt. <H b="RD 136" /></Mal></>
    : <><h2>{gs.skadi > 0.75 ? 'Fruman deyr' : gs.gsh < 0.3 ? 'Vörnin er brostin' : gs.nac ? 'Tankurinn fyllist aftur' : gs.gsh < 0.6 ? 'Gengur á varasjóðinn' : 'Vörnin heldur'}</h2>
      <Mal>{gs.skadi > 0.75 ? <>Hvatberarnir opna göt í himnum sínum og orkan þverr. Frumuhimnan brestur og lifrarensímin ALT og AST leka út í blóðið. <H b="Go 474" /></> : gs.gsh < 0.3 ? <>NAPQI finnur ekkert glútaþíon og sest á prótein í hvatberunum í staðinn. Í dýrum hefst skaðinn þegar glútaþíon er komið niður í um 30%. <H b="Go 474" /></> : gs.nac ? <>N-asetýlsystein (NAC) er hráefni í nýtt glútaþíon og grípur líka NAPQI sjálft. <H b="Go 473; RD 736" /></> : alag > 0.45 ? <>Súlfatleiðin mettast en glúkúrónleiðin ekki. Stærri hluti fer því í gegnum CYP2E1 og verður að NAPQI. <H b="Go 473" /></> : <>Um 90% af parasetamólinu fer beint í fasa II. Um 5% verður að hættulega efninu NAPQI, en glútaþíon grípur það jafnóðum. <H b="Go 473" /></>}</Mal>
      <Sledi n="Parasetamól sem berst að" gildi={alag < 0.3 ? 'lítið' : alag < 0.65 ? 'mikið' : 'gríðarlega mikið'} v={alag} set={(v) => { setAlag(v); GS.alag = v }} min={0.05} />
      <div className="maelar thett"><div><span>Glútaþíon</span><b style={{ color: gs.gsh < 0.3 ? '#ff8a6a' : undefined }}>{g3}%</b></div><div><span>Verður að NAPQI</span><b>{Math.round(gs.h * 100)}%</b></div><div><span>Skaði</span><b>{Math.round(gs.skadi * 100)}%</b></div></div>
      <div className="takkar"><button type="button" className="adal" onClick={() => { GS.nac = 1 }}>Bæta við NAC</button><button type="button" onClick={() => { nullaGs(); setAlag(0.15) }}>Ný fruma</button></div>
      <Mal className="smatt"><span className="vikur">Sleðinn sýnir ekki skammta og hraðinn er ekki raunverulegur. </span>Grunur um ofskömmtun er alltaf neyðartilvik: hringdu í 112, líka þótt líðanin sé góð.</Mal></>}</>
  const nidri = syn === 'rofi' ? <Ritid x0="0 til 10 dagar" xm={10} ym={1.05} lysing="Styrkur lyfs í blóði yfir tíu daga við venjulega virkni, örvun og hömlun" linur={() => (Object.keys(ROFAR) as Rofi[]).map((r) => ({ n: ROFAR[r].n, l: RLIT[r], p: R0.saga[r], feit: r === RN.r }))} />
    : syn === 'fyrsta' ? <Ritid x0="Lyf í blóði yfir tíma" xm={12} ym={1.05} lysing="Styrkur lyfs í blóði eftir inntöku og eftir sprautu í æð" linur={() => [{ n: 'Sprautað í æð', l: '#7fe0b0', p: FY.iv, feit: FY.leid === 'aed' }, { n: 'Gleypt', l: '#ff6fae', p: FY.po, feit: FY.leid === 'gleypa' }]} /> : undefined
  return <Leiksvid {...ramma} lykill={`${syn}${syn === 'smidja' ? lyf + verk : syn === 'rofi' ? rofi : syn === 'fyrsta' ? leid + gangur : ''}`} blad={blad} nidri={nidri}>
    <Strigi key={syn} horn={HORN[syn]} hlidrun={0.11} ljomi={0.3} min={5} max={40} lysing={{ smidja: 'Lyfjasameind fer milli tveggja ensíma í himnu frymisnetsins', rofi: 'Lyf fer í gegnum CYP-ensím í himnu frymisnetsins', fyrsta: 'Glær líkami þar sem lyf fer frá þörmum gegnum lifur eða beint í æð', tankur: 'Lifrarfruma með tanki af glútaþíoni sem tæmist' }[syn]}><Suspense fallback={null}>
      {syn === 'smidja' ? <Smidjan lyf={lyf} verk={verk} hik={hik} /> : syn === 'rofi' ? <Ensimrofi rofi={rofi} /> : syn === 'fyrsta' ? <Fyrsta key={gangur} leid={leid} /> : <Tankur />}
    </Suspense></Strigi>
  </Leiksvid>
}
const RN = { r: 'venja' as Rofi }

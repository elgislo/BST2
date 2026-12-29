/** Hreyfiþroskaröskun: spáin þegar bolti er gripinn, boltaleikur, æfing í litla heila, netin, daglegt líf og stuðningur. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Leikeigindi, Senueigindi } from '../gerd'
import { Barn } from '../../raskanir/vefir/sameiginlegt/Barn'
import { Heili, Svid, ekki, kurva, lysa, useSima, type P3 } from '../../raskanir/vefir/sameiginlegt/Heilanet'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Fullordin, HAR, HUD, Krakki, Tiu } from './sameiginlegt/hopur'
import { Hljodbylgja } from './sameiginlegt/mal'

const LIT = '#ffb35a', HVIRFIL = '#6fd0c0', ENNI = '#a99cff', BOLTI = '#ff5a5a', VILLA = '#ff8a5a', PURK = '#8fb4ff'
const mjuk = (u: number, a: number, b: number) => THREE.MathUtils.smoothstep(u, a, b)
const Golf = ({ y = -2.4, b = 8.4, d = 2.4 }: { y?: number; b?: number; d?: number }) => <mesh position={[0, y - 0.05, 0]} raycast={ekki}><boxGeometry args={[b, 0.08, d]} /><meshPhysicalMaterial color="#33263f" roughness={0.55} clearcoat={0.35} /></mesh>

/* ---------- Spáin ---------- */
const FRA: P3 = [2.35, -0.35, 0], HOND: P3 = [-1.55, -0.95, 0], LOTA = 3
/** Staður boltans á leiðinni. u er 0 til 1. */
const flug = (u: number, o: THREE.Vector3, a: P3 = FRA, b: P3 = HOND, h = 1.5) => o.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + 4 * h * u * (1 - u), a[2] + (b[2] - a[2]) * u)
/** v = 0: hendurnar af stað á undan. v = 1: hendurnar bíða. v = 2: ójafnt milli handa og eitt og eitt kast missist. */
export function Gripid({ v }: Senueigindi) {
  const T = useRef(0), S = useRef(v), k = useRef<THREE.Mesh>(null), e = useMemo(() => lysa(BOLTI, 0.25), []), q = useMemo(() => new THREE.Vector3(), [])
  if (S.current !== v) { S.current = v; T.current = 0 }
  const missir = () => v === 1 || (v === 2 && Math.floor(T.current / LOTA) % 8 === 3)
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const m = k.current; if (!m) return; const t = T.current % LOTA, u = (t - 0.5) / 1.2
    if (u < 0) m.position.set(...FRA); else if (u < 1) { flug(u, q); m.position.copy(q) }
    else if (missir()) { const w = Math.min(1, (t - 1.7) / 0.55); m.position.set(HOND[0] - 0.12 + 0.75 * w, HOND[1] - (2.38 + HOND[1]) * w * w, 0.15 * w) } else m.position.set(HOND[0] + 0.02, HOND[1], 0)
    m.scale.setScalar(Math.max(0.001, Math.min(1, t * 6, (LOTA - t) * 6)))
  })
  const armur = () => { const t = T.current % LOTA, a = v === 1 ? mjuk(t, 1.75, 2.1) : mjuk(t, missir() ? 1.55 : 0.75, missir() ? 1.95 : 1.45); return a * (1 - mjuk(t, 2.7, 2.95)) }
  return <Svid y={0.1}>
    <Heili p={[0, 1.75, 0]} s={1.55} ljos={{ litliheili: [LIT, [0.95, 0.2, 0.5][v]] }} merki={[{ p: [0.25, 6.6, -0.75], t: ['Spáin er á undan', 'Hendurnar bíða', 'Spáin er ónákvæmari'][v], hlid: -80, sima: true, f: 'fremst' }]} />
    <Barn s={1.95} p={[-2.35, -2.4, 0]} snun={[0, Math.PI / 2, 0]} bolur={LIT} stelling={() => ({ armarF: 1.5 * armur() + (v === 2 ? 0.16 * Math.sin(T.current * 5) : 0), armarU: v === 2 ? 0.14 + 0.12 * Math.sin(T.current * 4) : 0.02, hofud: 0.04 })} />
    <Barn fullord s={1.55} p={[2.75, -2.4, 0]} snun={[0, -Math.PI / 2, 0]} bolur="#6a7fc0" har={HAR[1]} hud={HUD[1]} stelling={() => { const t = T.current % LOTA; return { armarF: 1.2 * (1 - mjuk(t, 0.5, 1)) + 0.15 } }} />
    <mesh ref={k} material={e} raycast={ekki}><sphereGeometry args={[0.2, 36, 26]} /></mesh>
    {v !== 1 && <Agnir n={16} litur={LIT} r={0.045} ljos={0.6} f={(i, _t, o) => { const t = T.current % LOTA, u = (i + 1) / 17; if (t < 0.5 || u < (t - 0.5) / 1.2 + 0.04) return false; flug(u, o.position); if (v === 2) { const b = u * u * 0.5; o.position.y += b * Math.sin(Math.floor(T.current / LOTA) * 2.4 + 1); o.position.z += b * Math.cos(Math.floor(T.current / LOTA) * 1.7) } o.scale.setScalar(Math.min(1, (t - 0.5) * 8)) }} />}
    <Golf />
  </Svid>
}

/* ---------- Boltaleikurinn ---------- */
const FLUG = 1500, HRINGUR: P3 = [-2.1, -0.6, 0], KAST: P3 = [2.9, -0.6, 0]
let byrjun = 0
/** l = [umferð, 0 bíður | 1 á flugi | 2 búið, frávik í ms]. Í oddatölu er veggur fyrir síðari hluta leiðarinnar. */
export function Boltinn({ l }: Senueigindi) {
  const n = l[0] ?? 0, st = l[1] ?? 0, fra = l[2] ?? 0, k = useRef<THREE.Mesh>(null), d = useRef<THREE.Mesh>(null), veggur = useRef<THREE.Group>(null), e = useMemo(() => ({ b: lysa(BOLTI, 0.25), d: lysa('#e8c060', 0.18), h: lysa(LIT, 0.35) }), []), q = useMemo(() => new THREE.Vector3(), []), W = useMjukt(n % 2 === 1 && st < 2 ? 1 : 0, 4)
  useFrame(() => {
    const u = st === 0 ? 0 : (performance.now() - byrjun) / FLUG
    if (k.current) { if (u <= 1) flug(u, q, KAST, HRINGUR, 1.9); else { const w = Math.min(1, (u - 1) / 0.4); q.set(HRINGUR[0] - 0.9 * w, HRINGUR[1] - 1.6 * w * w, 0) } k.current.position.copy(q) }
    if (d.current) { d.current.visible = st === 2; const m = Math.min(1.35, Math.max(0, 1 + fra / FLUG)); if (m <= 1) flug(m, q, KAST, HRINGUR, 1.9); else { const w = Math.min(1, (m - 1) / 0.4); q.set(HRINGUR[0] - 0.9 * w, HRINGUR[1] - 1.6 * w * w, 0) } d.current.position.copy(q) }
    if (veggur.current) { veggur.current.scale.y = Math.max(0.001, W.current); veggur.current.visible = W.current > 0.01 }
    e.h.emissiveIntensity = 0.25 + (st === 2 && Math.abs(fra) <= 90 ? 0.6 : 0)
  })
  return <Svid y={0.35}>
    <mesh position={HRINGUR} rotation={[Math.PI / 2 - 0.35, 0.25, 0]} material={e.h} raycast={ekki}><torusGeometry args={[0.46, 0.075, 24, 64]} /></mesh>
    <mesh ref={k} material={e.b} raycast={ekki}><sphereGeometry args={[0.24, 40, 28]} /></mesh>
    <mesh ref={d} material={e.d} raycast={ekki}><torusGeometry args={[0.34, 0.035, 16, 48]} /></mesh>
    <group ref={veggur} position={[-0.25, -2.25, 0.55]}><mesh position={[0, 2.15, 0]} raycast={ekki}><boxGeometry args={[2.35, 4.3, 0.16]} /><meshPhysicalMaterial color="#4a3a66" roughness={0.5} clearcoat={0.5} /></mesh></group>
    <Merki position={[HRINGUR[0], HRINGUR[1] - 0.75, 0]} texti="Hér lendir hann" flokkur="daufur" />
    <group position={[0, 0.15, -0.4]}><Golf /></group>
  </Svid>
}
export function Boltaleikur({ l, setjaL }: Leikeigindi) {
  const n = l[0] ?? 0, st = l[1] ?? 0, fra = l[2] ?? 0, s = (Math.abs(fra) / 1000).toFixed(2).replace('.', ','), nuna = () => setjaL([n, 2, Math.min(800, performance.now() - byrjun - FLUG)])
  return <><p className="meginmal" aria-live="polite">{st === 0 ? (n % 2 ? 'Nú hverfur boltinn á leiðinni. Ýttu samt þegar hann lendir.' : 'Ýttu á „Núna“ um leið og boltinn lendir í hringnum.') : st === 1 ? 'Fylgdu boltanum.' : <><b className={Math.abs(fra) <= 90 ? 'rett' : 'rangt'}>{Math.abs(fra) <= 90 ? 'Á réttum tíma.' : fra < 0 ? 'Of snemma.' : 'Of seint.'}</b> Þú varst {s} sekúndur frá. {n % 2 ? 'Þú sást ekki lendinguna, heilinn reiknaði áfram frá hraðanum.' : 'Skipunin til handarinnar fór af stað áður en boltinn lenti.'}</>}</p>
    <div className="takkar">{st === 1 ? <button key="nuna" type="button" className="adal" onPointerDown={nuna} onClick={nuna}>Núna</button>
      : <button key="senda" type="button" className="adal" onClick={() => { byrjun = performance.now(); setjaL([st === 2 ? n + 1 : n, 1, 0]) }}>{st === 2 ? 'Senda næsta' : 'Senda boltann'}</button>}</div></>
}

/* ---------- Æfingin ---------- */
interface Grein { a: THREE.Vector2; b: THREE.Vector2; r: number; d: number }
/** Greinar Purkinje-frumu. Þær liggja nær allar í einum fleti eins og blævængur. */
function greinar() {
  const L: Grein[] = [], vaxa = (a: THREE.Vector2, h: number, l: number, r: number, d: number, i: number) => {
    const b = new THREE.Vector2(a.x + Math.cos(h) * l, a.y + Math.sin(h) * l); L.push({ a, b, r, d }); if (d >= 7) return
    const s = 0.34 + 0.2 * slembi(i, d); vaxa(b, h + s * (d < 2 ? 1.25 : 1) + (Math.PI / 2 - h) * 0.06, l * (0.82 + 0.1 * slembi(i, 5)), r * 0.76, d + 1, i * 2 + 1); vaxa(b, h - s * (d < 2 ? 1.25 : 1) + (Math.PI / 2 - h) * 0.06, l * (0.82 + 0.1 * slembi(i, 6)), r * 0.76, d + 1, i * 2 + 2)
  }
  vaxa(new THREE.Vector2(0, 0.1), Math.PI / 2, 0.42, 0.075, 0, 1); return L
}
const leggja = (g: Grein, o: THREE.Object3D, z: number, r: number) => { o.position.set((g.a.x + g.b.x) / 2, (g.a.y + g.b.y) / 2, z); o.rotation.z = Math.atan2(g.b.y - g.a.y, g.b.x - g.a.x) - Math.PI / 2; o.scale.set(r, g.a.distanceTo(g.b) * 1.04, r) }
/** Purkinje-fruma með climbing fiber. villa er 0 til 1. */
function Purkinje({ villa, p, s }: { villa: number; p: P3; s: number }) {
  const G = useMemo(greinar, []), K = useMemo(() => G.filter((g) => g.d < 5), [G]), V = useMjukt(villa, 1.4), e = useMemo(() => ({ s: lysa(PURK, 0.16), k: lysa(VILLA, 0.2) }), []), sima = useMemo(() => new THREE.TubeGeometry(kurva([[0, 0, 0], [0.02, -0.5, 0], [-0.05, -1, 0], [0.05, -1.5, 0]]), 30, 0.035, 10), []), kl = useMemo(() => kurva([[1.1, -1.5, 0.15], [0.7, -0.9, 0.2], [0.28, -0.35, 0.2], [0.13, 0.12, 0.14], [0.06, 0.45, 0.12]]), []), klg = useMemo(() => new THREE.TubeGeometry(kl, 40, 0.03, 10), [kl])
  const slag = (t: number) => Math.max(0, Math.sin(((t % 1.8) / 0.7) * Math.PI)) * (t % 1.8 < 0.7 ? 1 : 0)
  useFrame(({ clock }) => { const a = slag(clock.elapsedTime) * V.current; e.k.emissiveIntensity = 0.12 + 0.9 * a; e.s.emissiveIntensity = 0.12 + 0.3 * a })
  return <group position={p} scale={s}>
    <Agnir n={G.length} litur={PURK} ljos={0.14} f={(i, _t, o) => leggja(G[i], o, 0.05 * (slembi(i, 9) - 0.5), G[i].r)}><cylinderGeometry args={[0.8, 1, 1, 10]} /></Agnir>
    <Agnir n={K.length} litur={VILLA} ljos={0.35} f={(i, _t, o) => { leggja(K[i], o, K[i].r + 0.035, 0.016 * (0.5 + 0.9 * V.current)); o.position.x += 0.02 * Math.sin(i * 2) }}><cylinderGeometry args={[1, 1, 1, 8]} /></Agnir>
    <mesh material={e.s} scale={[1, 1.15, 0.9]} raycast={ekki}><sphereGeometry args={[0.2, 40, 30]} /></mesh><mesh geometry={sima} material={e.s} raycast={ekki} /><mesh geometry={klg} material={e.k} raycast={ekki} />
    <Agnir n={5} litur="#ffd0a0" ljos={1} r={0.055} f={(i, t, o) => { if (i / 5 >= V.current - 0.05) return false; const u = (t * 0.75 + i / 5) % 1; kl.getPointAt(u, o.position); o.position.z += 0.03; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
  </group>
}
const MARK: P3 = [2.5, -2.3, 0], UR: P3 = [-2.2, -1, 0]
/** v = 0: fyrstu köstin. v = 1: eftir nokkur. v = 2: eftir mikla æfingu. */
export function Aefing({ v }: Senueigindi) {
  const T = useRef(0), S = useRef(v), dr = useMjukt([1.35, 0.6, 0.12][v], 3), k = useRef<THREE.Mesh>(null), e = useMemo(() => [lysa(BOLTI, 0.25), lysa(LIT, 0.4)], []), q = useMemo(() => new THREE.Vector3(), []), sima = useSima()
  if (S.current !== v) { S.current = v; T.current = 0 }
  const lend = (n: number): P3 => { const h = slembi(n, 41) * Math.PI * 2, r = 0.55 + 0.45 * slembi(n, 42); return [MARK[0] + Math.cos(h) * r * dr.current, MARK[1] + 0.12, Math.sin(h) * r * dr.current * 0.75] }
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const m = k.current; if (!m) return; const t = T.current % 1.8, u = Math.min(1, Math.max(0, (t - 0.25) / 0.85)); flug(u, q, UR, lend(Math.floor(T.current / 1.8)), 1); m.position.copy(q); m.scale.setScalar(Math.max(0.001, Math.min(1, t * 8))) })
  return <Svid y={0.1}>
    <Purkinje villa={[1, 0.5, 0][v]} p={[0, 0.65, -0.2]} s={0.88} />
    {!sima && <><Merki position={[-1.1, 1.7, 0]} hlid={-40} texti="Purkinje-fruma" flokkur="lina daufur" /><Merki position={[0.85, -0.45, 0]} hlid={40} texti={v === 2 ? 'Climbing fiber' : 'Villuboð'} flokkur={`lina ${v === 2 ? 'daufur' : ''}`} /></>}
    <Barn s={1.55} p={[-2.7, -2.4, 0]} snun={[0, Math.PI / 2, 0]} bolur={LIT} stelling={() => { const t = T.current % 1.8; return { armarF: 0.3 + 1.7 * mjuk(t, 0.05, 0.32) * (1 - mjuk(t, 0.6, 1.3)), armarU: 0.02 } }} />
    {[0.62, 0.3].map((r, i) => <mesh key={r} position={MARK} rotation={[-Math.PI / 2, 0, 0]} material={e[1]} raycast={ekki}><torusGeometry args={[r, i ? 0.045 : 0.06, 18, 64]} /></mesh>)}
    <mesh ref={k} material={e[0]} raycast={ekki}><sphereGeometry args={[0.14, 32, 22]} /></mesh>
    <Agnir n={6} litur={BOLTI} ljos={0.15} r={0.1} f={(i, _t, o) => { const n = Math.floor(T.current / 1.8) - 1 - i; if (n < 0) return false; o.position.set(...lend(n)); o.scale.setScalar(1 - i * 0.1) }} />
    <Golf />
  </Svid>
}

/* ---------- Heilinn ---------- */
const LH: P3 = [0.3, 6.62, -0.5], ST: P3 = [0.1, 7.05, -0.13], HB: P3 = [0.35, 7.55, 0.02], HV: P3 = [0.35, 7.5, -0.45], EN: P3 = [0.35, 7.3, 0.6]
/** v = 0: aðrir. v = 1: með hreyfiþroskaröskun. v = 2: eftir þjálfun. */
export function Heilinn({ v }: Senueigindi) {
  const m = [0.8, 0.3, 0.55][v], hr = [0.3, 0.17, 0.24][v]
  return <Svid y={0.1}><Heili p={[0, 0.2, 0]} s={3} ljos={{ litliheili: [LIT, [0.9, 0.35, 0.75][v]], hvirfilblad: [HVIRFIL, [0.8, 0.35, 0.5][v]], ennisblad: [ENNI, [0.6, 0.35, 0.45][v]] }}
    leidir={[{ k: [LH, [0.2, 6.85, -0.32], ST, [0.22, 7.3, -0.05], HB], litur: LIT, magn: m, hradi: hr }, { k: [HB, [0.45, 7.2, 0.05], [0.12, 6.75, -0.02], [0.2, 6.6, -0.22], LH], litur: '#ffe0b0', magn: m, hradi: hr }, { k: [HV, [0.42, 7.66, -0.1], [0.42, 7.6, 0.3], EN], litur: HVIRFIL, magn: m, hradi: hr }, { k: [HV, [0.42, 7.1, -0.62], LH], litur: HVIRFIL, magn: m * 0.8, hradi: hr }]}
    merki={[{ p: [0.35, 6.5, -0.7], t: 'Litli heili', hlid: -80, sima: true }, { p: [0.3, 7.6, -0.5], t: 'Hvirfilblað', hlid: -60 }, { p: [0.3, 7.35, 0.65], t: 'Ennisblað', hlid: 60, sima: true }]} /></Svid>
}

/* ---------- Daglegt líf ---------- */
/** Blað þar sem penni skrifar lykkjur. stopp er hlutfall tímans sem penninn stendur kyrr. */
function Blad({ p, stopp, litur, t: texti }: { p: P3; stopp: number; litur: string; t: string }) {
  const N = 1500, F = useRef(0), T = useRef(0), pen = useRef<THREE.Group>(null), e = useMemo(() => ({ p: lysa(litur, 0.2), o: lysa('#e8e0d4', 0.02) }), [litur])
  const st = (u: number, o: THREE.Vector3) => { const L = 3, w = u * L, li = Math.min(L - 1, Math.floor(w)), x = w - li, a = x * Math.PI * 2 * 9; o.set(-0.98 + 1.96 * x + 0.05 * Math.sin(a), 0.78 - li * 0.62 + (0.13 + 0.05 * Math.sin(a * 0.37 + li * 2)) * Math.cos(a), 0.06) }
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05); T.current += dt; const a = T.current % 2; if (a > 2 * stopp) F.current += dt / 9; if (F.current > 1.08) F.current = 0; if (pen.current) { st(Math.min(1, F.current), pen.current.position) } })
  return <group position={p} rotation={[-0.35, 0, 0]}><mesh raycast={ekki}><boxGeometry args={[2.5, 2.5, 0.06]} /><meshPhysicalMaterial color="#b9ae9c" roughness={0.75} /></mesh>
    <Agnir n={N} litur="#2a2038" ljos={0} f={(i, _t, o) => { const u = i / N; if (u > F.current) return false; st(u, o.position); o.position.z = 0.045 }}><sphereGeometry args={[0.022, 8, 6]} /></Agnir>
    <group ref={pen}><group rotation={[0.75, 0, -0.5]}><mesh position={[0, 0.5, 0]} material={e.p} raycast={ekki}><cylinderGeometry args={[0.065, 0.065, 0.8, 24]} /></mesh><mesh position={[0, 0.05, 0]} rotation={[Math.PI, 0, 0]} material={e.o} raycast={ekki}><coneGeometry args={[0.065, 0.14, 24]} /></mesh></group></group>
    <Merki position={[0, -1.6, 0]} texti={texti} flokkur={stopp > 0.3 ? 'fremst' : 'daufur'} /></group>
}
/** Þrjú börn kasta bolta á milli sín. Það fjórða stendur til hliðar. */
function Leikur() {
  const P: P3[] = [[-0.6, -2.4, -0.9], [2.6, -2.4, -0.5], [0.55, -2.4, 1.3]], k = useRef<THREE.Mesh>(null), T = useRef(0), e = useMemo(() => lysa(BOLTI, 0.25), []), q = useMemo(() => new THREE.Vector3(), []), M: P3 = [1.03, 0, -0.1]
  const h = (i: number): P3 => { const d = Math.hypot(M[0] - P[i][0], M[2] - P[i][2]); return [P[i][0] + ((M[0] - P[i][0]) / d) * 0.6, -1.15, P[i][2] + ((M[2] - P[i][2]) / d) * 0.6] }
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const n = Math.floor(T.current / 1.3), u = Math.min(1, (T.current % 1.3) / 1); flug(u, q, h(n % 3), h((n + 1) % 3), 0.6); k.current?.position.copy(q) })
  return <Svid y={0.35}>{P.map((p, i) => <Barn key={i} s={1.7} p={p} snun={[0, Math.atan2(M[0] - p[0], M[2] - p[2]), 0]} bolur={['#6a9fd0', '#7fc9a0', '#c98ad0'][i]} har={HAR[i + 1]} hud={HUD[i + 1]} stelling={(t) => ({ armarF: 1.35 + 0.2 * Math.sin(t * 4.8 + i * 2), vinstri: 0.12 * Math.sin(t * 5 + i), haegri: -0.12 * Math.sin(t * 5 + i) })} />)}
    <Barn s={1.7} p={[-2.9, -2.4, 0.5]} snun={[0, 1.4, 0]} bolur={LIT} stelling={(t) => ({ hofud: 0.16 + 0.05 * Math.sin(t), armarF: 0.1 })} />
    <mesh ref={k} material={e} raycast={ekki}><sphereGeometry args={[0.18, 32, 24]} /></mesh><group position={[0, 0, 0.1]}><Golf b={8.6} d={4.4} /></group></Svid>
}
const VEGUR: P3[] = [[-4.2, 0, 1.5], [-2.4, 0, 1.5], [-0.8, 0, 0.6], [-0.6, 0, -0.9], [0.8, 0, -1.7], [2, 0, -0.7], [2.2, 0, 0.7], [3.4, 0, 1.4], [4.6, 0, 1.4]]
/** Bíll á vegi með beygjum. Í beygjunum rásar hann. */
function Bill() {
  const c = useMemo(() => kurva(VEGUR), []), b = useRef<THREE.Group>(null), T = useRef(0), q = useMemo(() => [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], []), e = useMemo(() => [lysa(LIT, 0.12), lysa('#1c1a28', 0.02), lysa('#9ac4e8', 0.1)], [])
  const vegur = useMemo(() => { const n = 160, v: number[] = [], ix: number[] = [], p = new THREE.Vector3(), t = new THREE.Vector3(); for (let i = 0; i <= n; i++) { c.getPointAt(i / n, p); c.getTangentAt(i / n, t); for (const s of [-0.52, 0.52]) v.push(p.x - t.z * s, 0, p.z + t.x * s); if (i < n) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); return g }, [c])
  useFrame((_, dt) => { T.current = (T.current + Math.min(dt, 0.05) / 7.5) % 1; const u = T.current, o = b.current; if (!o) return; c.getPointAt(u, q[0]); c.getTangentAt(u, q[1]); c.getTangentAt(Math.min(1, u + 0.05), q[2]); const bg = Math.min(1, q[1].distanceTo(q[2]) * 2.2), r = bg * 0.3 * Math.sin(u * 75); o.position.set(q[0].x - q[1].z * r, 0.02, q[0].z + q[1].x * r); o.rotation.y = Math.atan2(q[1].x, q[1].z) + bg * 0.28 * Math.cos(u * 75); o.scale.setScalar(Math.max(0.001, Math.min(1, u * 14, (1 - u) * 14))) })
  return <Svid y={0.1}><group position={[0, -1, 0]} rotation={[0.62, 0, 0]} scale={0.98}>
    <mesh geometry={vegur} raycast={ekki}><meshPhysicalMaterial color="#4a4458" roughness={0.8} side={THREE.DoubleSide} /></mesh>
    <Agnir n={26} litur="#e8dcc0" ljos={0.15} f={(i, _t, o) => { const u = (i + 0.5) / 26; c.getPointAt(u, o.position); c.getTangentAt(u, q[2]); o.position.y = 0.02; o.rotation.y = Math.atan2(q[2].x, q[2].z) }}><boxGeometry args={[0.05, 0.02, 0.2]} /></Agnir>
    <group ref={b}><mesh position={[0, 0.2, 0]} material={e[0]} raycast={ekki}><capsuleGeometry args={[0.001, 0.001, 2, 4]} /></mesh><mesh position={[0, 0.2, 0]} material={e[0]} raycast={ekki}><boxGeometry args={[0.46, 0.2, 0.95]} /></mesh><mesh position={[0, 0.38, -0.05]} material={e[2]} raycast={ekki}><boxGeometry args={[0.4, 0.2, 0.5]} /></mesh>
      {[-1, 1].flatMap((x) => [-0.3, 0.3].map((z) => <mesh key={`${x}${z}`} position={[x * 0.23, 0.1, z]} rotation={[0, 0, Math.PI / 2]} material={e[1]} raycast={ekki}><cylinderGeometry args={[0.1, 0.1, 0.09, 24]} /></mesh>))}</group>
    <Merki position={[0.4, 1.7, -1.2]} texti="Beygjurnar eru erfiðari" flokkur="fremst" />
  </group></Svid>
}
export function Dagur({ v }: Senueigindi) {
  const sima = useSima()
  if (v === 1) return <Leikur />
  if (v === 2) return <Bill />
  return <Svid y={0.35}><group scale={sima ? 1 : 1.12}><Blad p={[-1.55, 0, 0]} stopp={0.12} litur="#6a9fd0" t="Aðrir" /><Blad p={[1.55, 0, 0]} stopp={0.5} litur={LIT} t="Með hreyfiþroskaröskun" /></group></Svid>
}

/* ---------- Hvaðan ---------- */
/** v = 0: eineggja tvíburar. v = 1: tveir af hverjum tíu fyrirburum. */
export function Hvadan({ v }: Senueigindi) {
  if (v === 1) return <Tiu merkt={[1, 8]} litur={LIT} vaxin={1} />
  return <Svid y={0.1}>{[-1, 1].map((x) => <Barn key={x} s={2.4} p={[x * 1.25, -2.4, 0]} snun={[0, -x * 0.35, 0]} bolur={LIT} stelling={(t) => ({ hofud: 0.08 * Math.sin(t * 1.3), armarF: 0.2 + 0.2 * Math.sin(t * 1.5 + (x > 0 ? 0.4 : 0)), armarU: 0.06 })} />)}
    <Agnir n={44} litur="#ffd9a0" ljos={0.7} r={0.05} f={(i, t, o) => { const s = i % 2 ? 1 : -1, u = Math.floor(i / 2) / 21, a = u * Math.PI * 3.4 + t * 0.9; o.position.set(s * 0.34 * Math.cos(a), 0.75 + u * 2, s * 0.34 * Math.sin(a)) }} />
    <Merki position={[0, 0.45, 0]} texti="Sömu erfðir" flokkur="daufur" /><Golf b={6} /></Svid>
}

/* ---------- Aldur ---------- */
export const Aldur = ({ v }: Senueigindi) => <Tiu merkt={[[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [0, 2, 3, 6, 7, 9], [0, 2, 3, 6, 7, 9]][v]} litur={LIT} vaxin={v} />

/* ---------- Stuðningur ---------- */
/** Rör milli tveggja punkta. */
function Ror({ a, b, r = 0.04, m }: { a: P3; b: P3; r?: number; m: THREE.Material }) {
  const q = useMemo(() => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A); return { p: A.clone().add(B).multiplyScalar(0.5), l: d.length(), k: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()) } }, [JSON.stringify([a, b])])
  return <mesh position={q.p} quaternion={q.k} material={m} raycast={ekki}><cylinderGeometry args={[r, r, q.l, 16]} /></mesh>
}
/** Barn á hjóli sem vaggar minna eftir því sem á líður. */
function Hjol() {
  const g = useRef<THREE.Group>(null), hj = useRef<(THREE.Group | null)[]>([]), sv = useRef<THREE.Group>(null), T = useRef(0), e = useMemo(() => [lysa('#2a2634', 0.03), lysa('#5aa0c8', 0.12), lysa('#c8c0b4', 0.05)], [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const t = T.current, w = 0.16 * Math.exp(-((t % 12) / 4)); if (g.current) { g.current.rotation.x = w * Math.sin(t * 4.5); g.current.position.x = 0.5 * Math.sin(t * 0.6) } hj.current.forEach((o) => { if (o) o.rotation.z = -t * 3.4 }); if (sv.current) sv.current.rotation.z = -t * 3.4 })
  const A: P3 = [-0.95, 0.55, 0], F: P3 = [1, 0.55, 0], P: P3 = [-0.12, 0.62, 0], S: P3 = [-0.38, 1.28, 0], ST: P3 = [0.72, 1.42, 0]
  return <group ref={g} position={[0, -2.4, 0.2]}>
    {[A, F].map((p, i) => <group key={i} position={p} ref={(o) => { hj.current[i] = o }}><mesh material={e[0]} raycast={ekki}><torusGeometry args={[0.5, 0.055, 18, 64]} /></mesh>{[0, 1, 2, 3].map((k) => <mesh key={k} rotation={[0, 0, (k * Math.PI) / 4]} material={e[2]} raycast={ekki}><cylinderGeometry args={[0.01, 0.01, 0.96, 8]} /></mesh>)}</group>)}
    <Ror a={A} b={P} m={e[1]} /><Ror a={A} b={S} m={e[1]} /><Ror a={P} b={S} m={e[1]} /><Ror a={P} b={[0.76, 1.2, 0]} m={e[1]} r={0.05} /><Ror a={S} b={[0.76, 1.24, 0]} m={e[1]} /><Ror a={F} b={ST} m={e[1]} /><Ror a={[ST[0], ST[1], -0.3]} b={[ST[0], ST[1], 0.3]} m={e[0]} r={0.035} />
    <mesh position={[S[0], S[1] + 0.05, 0]} scale={[1.5, 0.45, 0.9]} material={e[0]} raycast={ekki}><sphereGeometry args={[0.16, 28, 18]} /></mesh>
    <group ref={sv} position={P}>{[1, -1].map((h) => <group key={h}><Ror a={[0, 0, h * 0.1]} b={[0, h * 0.2, h * 0.1]} m={e[2]} r={0.022} /><mesh position={[0, h * 0.2, h * 0.17]} material={e[0]} raycast={ekki}><boxGeometry args={[0.16, 0.04, 0.12]} /></mesh></group>)}</group>
    <Barn s={1.7} p={[S[0] + 0.02, S[1] - 0.6, 0]} snun={[0.0, Math.PI / 2, 0]} bolur={LIT} har="#c84a4a" stelling={() => { const t = T.current * 3.4; return { vinstri: -0.75 + 0.34 * Math.sin(t), haegri: -0.75 - 0.34 * Math.sin(t), armarF: 1.15, armarU: 0.02, hofud: 0.05 } }} />
  </group>
}
/** v = 0: að hjóla. v = 1: hreyfingin fyrst í huganum. v = 2: lyklaborð. v = 3: samtal. */
export function Studningur({ v }: Senueigindi) {
  if (v === 0) return <Svid y={0.1}><Hjol /><Fullordin i={3} s={1.55} p={[-2.7, -2.4, -0.5]} y={1.2} bolur="#6a7fc0" /><Golf /></Svid>
  if (v === 1) return <Hugur />
  if (v === 2) return <Lykla />
  return <Svid y={0.1}><Krakki i={0} s={1.9} p={[-1.3, -2.4, 0.2]} y={1} bolur={LIT} /><Fullordin i={4} s={1.6} p={[1.3, -2.4, 0.1]} y={-1} bolur="#6a7fc0" /><Hljodbylgja litur={LIT} p={[-0.65, -0.55, 0.4]} lengd={1.2} r={0.2} /><Golf b={6} /></Svid>
}
/** Fyrst sést hreyfingin sem ljósin í hugsuninni, svo framkvæmir barnið. */
function Hugur() {
  const T = useRef(0), k = useRef<THREE.Mesh>(null), k2 = useRef<THREE.Mesh>(null), e = useMemo(() => [lysa(BOLTI, 0.25), lysa(LIT, 0.4)], []), q = useMemo(() => new THREE.Vector3(), [])
  const A: P3 = [-0.9, -0.95, 0], B: P3 = [2.7, -2.25, 0]
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const t = T.current % 5, u1 = Math.min(1, Math.max(0, (t - 0.4) / 1.2)), u2 = Math.min(1, Math.max(0, (t - 2.6) / 1)); if (k.current) { flug(u2, q, A, B, 1.1); k.current.position.copy(q) } if (k2.current) { flug(u1, q, [-0.05, 1.35, 0.1], [1.05, 0.98, 0.1], 0.35); k2.current.position.copy(q); k2.current.scale.setScalar(t < 2.4 ? 1 : 0.001) } })
  const kast = (t: number, a: number) => 0.3 + 1.6 * mjuk(t, a - 0.35, a) * (1 - mjuk(t, a + 0.35, a + 0.9))
  return <Svid y={0.1}>
    <Barn s={1.9} p={[-1.6, -2.4, 0]} snun={[0, 1.35, 0]} bolur={LIT} stelling={() => ({ armarF: kast(T.current % 5, 2.65), armarU: 0.02 })} />
    <group position={[0.35, 1.15, -0.25]}><mesh scale={[1.65, 0.95, 0.25]} raycast={ekki}><sphereGeometry args={[1, 56, 40]} /><meshPhysicalMaterial color="#6a7fc0" transparent opacity={0.2} roughness={0.3} clearcoat={0.6} depthWrite={false} /></mesh></group>
    {[[-0.95, 0.25, 0.09], [-1.2, -0.02, 0.06]].map(([x, y, r]) => <mesh key={x} position={[x, y, 0]} raycast={ekki}><sphereGeometry args={[r, 24, 18]} /><meshPhysicalMaterial color="#6a7fc0" roughness={0.4} /></mesh>)}
    <Barn s={0.85} p={[-0.3, 0.72, 0.05]} snun={[0, 1.35, 0]} bolur={LIT} stelling={() => ({ armarF: kast(T.current % 5, 0.45), armarU: 0.02 })} />
    <mesh position={[1.05, 0.88, 0.05]} rotation={[-1.25, 0, 0]} material={e[1]} raycast={ekki}><torusGeometry args={[0.22, 0.028, 14, 40]} /></mesh><mesh ref={k2} material={e[0]} raycast={ekki}><sphereGeometry args={[0.07, 22, 16]} /></mesh>
    <mesh position={[B[0], -2.32, 0]} rotation={[-Math.PI / 2, 0, 0]} material={e[1]} raycast={ekki}><torusGeometry args={[0.5, 0.055, 16, 60]} /></mesh><mesh ref={k} material={e[0]} raycast={ekki}><sphereGeometry args={[0.15, 32, 22]} /></mesh>
    <Merki position={[0.35, 2.4, 0]} texti="Fyrst í huganum" flokkur="daufur" /><Golf /></Svid>
}
/** Lyklaborð þar sem lyklar lýsa hver af öðrum og textinn birtist á skjánum. */
function Lykla() {
  const C = 10, R = 3, n = C * R, T = useRef(0); useFrame((_, dt) => { T.current += Math.min(dt, 0.05) })
  const a = () => Math.floor(T.current / 0.28), valinn = () => Math.floor(slembi(a(), 77) * n)
  return <Svid y={0.1}><group position={[0, -0.6, 0]} rotation={[0.32, -0.22, 0]}>
    <mesh position={[0, -0.75, 0.9]} raycast={ekki}><boxGeometry args={[4.4, 0.16, 1.95]} /><meshPhysicalMaterial color="#5a5470" roughness={0.45} clearcoat={0.5} /></mesh>
    <Agnir n={n} litur={LIT} ljos={0} lita={(i, c) => { c.set(i === valinn() ? '#ffb35a' : '#d0c6b6') }} f={(i, _t, o) => { const r = Math.floor(i / C), k = i % C; o.position.set(-1.84 + k * 0.4 + r * 0.06, -0.62 - (i === valinn() ? 0.05 : 0), 0.36 + r * 0.44) }}><boxGeometry args={[0.33, 0.12, 0.36]} /></Agnir>
    <group position={[0, 0.72, -0.18]} rotation={[-0.16, 0, 0]}><mesh raycast={ekki}><boxGeometry args={[4.4, 2.75, 0.12]} /><meshPhysicalMaterial color="#5a5470" roughness={0.45} clearcoat={0.5} /></mesh><mesh position={[0, 0, 0.065]} raycast={ekki}><planeGeometry args={[4.1, 2.45]} /><meshPhysicalMaterial color="#1e2438" roughness={0.5} /></mesh>
      <Agnir n={60} litur="#a8d8ff" ljos={0.5} f={(i, _t, o) => { if (i > a() % 72) return false; const r = Math.floor(i / 12), k = i % 12; if (slembi(i, 5) < 0.16) return false; o.position.set(-1.7 + k * 0.31, 0.85 - r * 0.42, 0.09) }}><boxGeometry args={[0.24, 0.13, 0.03]} /></Agnir></group>
  </group></Svid>
}

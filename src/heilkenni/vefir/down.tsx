import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Settid, Skipting, useLitning, useSima, type Sett } from '../Litningar'

/* ---------- Litningarnir og skiptingin ---------- */
const SETT: Sett[] = [
  { par: 21, kyn: [23, 23], auka: 21, merki: 'Þrjú eintök af 21', undir: '47 litningar' },
  { par: 21, kyn: [23, 23], auka: 21, hluti: 'flutt', merki: 'Bútur úr 21 á litningi 14', undir: '46 litningar, en þrír armar úr 21' },
  { par: 21, kyn: [23, 23], auka: 21, hluti: 'blanda', merki: 'Aðeins í sumum frumum', undir: 'Sumar frumur 46, aðrar 47' },
]
export const Litningarnir = ({ v }: Senueigindi) => <Settid s={SETT[v]} />
export const Skiptingin = ({ v }: Senueigindi) => <Skipting v={v} nr={21} />

/* ---------- Skammtur gena ---------- */
const BUNKI = Array.from({ length: 90 }, (_, i) => { const r = i % 9, h = Math.floor(i / 9); return [((r % 3) - 1) * 0.3 + (slembi(i, 3) - 0.5) * 0.08, h * 0.25, (Math.floor(r / 3) - 1) * 0.3 + (slembi(i, 4) - 0.5) * 0.08] as P3 })
/** Hvert eintak sendir mRNA og úr verður prótein. v = 1 bætir þriðja eintakinu við. */
export function Genin({ v }: Senueigindi) {
  const sima = useSima(), g = useLitning(21), k = useMjukt(v, 1.6), e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#5fb8ff', vertexColors: true, roughness: 0.4, clearcoat: 0.5 }), []), eg = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffb84a', vertexColors: true, emissive: '#ffb84a', emissiveIntensity: 0.15, roughness: 0.4, clearcoat: 0.5 }), []), auka = useRef<THREE.Mesh>(null), y = [1.5, 0, -1.5]
  useFrame(({ clock }) => { const m = auka.current; if (m) { m.scale.setScalar(5 * Math.max(0.001, k.current)); m.position.y = y[2] - (1 - k.current) * 0.8; m.rotation.y = 0.4 * Math.sin(clock.elapsedTime) } })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.25, 0]} scale={sima ? 0.46 : 0.98}>
    {[0, 1].map((i) => <mesh key={i} geometry={g} material={e} position={[-3, y[i], 0]} rotation={[0, 0, 1.2]} scale={5} raycast={() => null} />)}<mesh ref={auka} geometry={g} material={eg} position={[-3, y[2], 0]} rotation={[0, 0, 1.2]} raycast={() => null} />
    {/* mRNA fer frá litningi að ríbósómi */}
    <Agnir n={48} litur="#ffd84a" ljos={0.5} f={(i, t, o) => { const r = i % 3; if (r === 2 && k.current < 0.5) return false; const u = (Math.floor(i / 3) / 16 + t * 0.14 + r * 0.03) % 1; o.position.set(-2.4 + u * 2.6, y[r] * (1 - 0.55 * u) + 0.09 * Math.sin(u * 22 + r), 0.1); o.rotation.z = 0.5 * Math.cos(u * 22 + r); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><capsuleGeometry args={[0.045, 0.16, 6, 12]} /></Agnir>
    {[0, 1, 2].map((r) => <group key={r} position={[0.45, y[r] * 0.45, 0]}><mesh raycast={() => null}><sphereGeometry args={[0.3, 32, 24]} /><meshPhysicalMaterial color="#b98cf0" roughness={0.6} clearcoat={0.3} /></mesh><mesh position={[0.03, 0.27, 0]} scale={[1.1, 0.7, 1]} raycast={() => null}><sphereGeometry args={[0.2, 32, 24]} /><meshPhysicalMaterial color="#8f6ad0" roughness={0.6} clearcoat={0.3} /></mesh></group>)}
    <Agnir n={36} litur="#6fc4f0" ljos={0.4} r={0.1} f={(i, t, o) => { const r = i % 3; if (r === 2 && k.current < 0.5) return false; const u = (Math.floor(i / 3) / 12 + t * 0.16 + r * 0.02) % 1; o.position.set(0.7 + u * 2.3, y[r] * 0.45 * (1 - u) + 1.7 * Math.sin(u * 2.6) * u, 0.15); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <group position={[3.1, -1.9, 0]}>
      <Agnir n={90} litur="#6fc4f0" ljos={0.15} r={0.145} f={(i, _t, o) => { const s = Math.min(1, Math.max(0, 60 + 30 * k.current - i)); if (s < 0.02) return false; o.position.set(...BUNKI[i]); o.scale.setScalar(s) }} />
      <mesh position={[0, 1.2, 0]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[0.68, 0.68, 2.85, 48, 1, true]} /><meshPhysicalMaterial color="#cfe0ff" transparent opacity={0.13} side={THREE.DoubleSide} depthWrite={false} roughness={0.1} /></mesh>
      <mesh position={[0, 1.56, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[0.69, 0.018, 10, 72]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.75} /></mesh>
      <Merki position={[0, -0.5, 0]} texti={v ? 'Um helmingi meira' : 'Venjulegt magn'} flokkur="fremst" />
    </group>
    <Merki position={[-3, 2.25, 0]} texti="Litningur 21" flokkur="daufur" /><Merki position={[0.45, 1.45, 0.2]} texti="Ríbósóm" flokkur="daufur" />
  </group>
}

/* ---------- Hjartað ---------- */
/** Form hjartans í fletinum. Hægri hlið hjartans er vinstra megin. */
export const lina = (p: number[][], lokud = true) => new THREE.Shape(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), lokud, 'centripetal').getPoints(120).map((q) => new THREE.Vector2(q.x, q.y)))
export const UTAN = [[-2.15, 0.2], [-2.2, 1.35], [-1.35, 2.15], [-0.2, 1.95], [1, 2.15], [2.1, 1.5], [2.25, 0.3], [1.95, -1.1], [0.9, -2.5], [0.35, -2.75], [-0.7, -2.1], [-1.75, -1]]
export const HOLF = [[[-1.85, 0.55], [-1.75, 1.45], [-1.1, 1.75], [-0.35, 1.5], [-0.22, 0.7], [-0.5, 0.32], [-1.4, 0.3]], [[1.85, 0.6], [1.7, 1.5], [1, 1.78], [0.38, 1.5], [0.24, 0.7], [0.55, 0.32], [1.45, 0.3]], [[-1.75, 0.05], [-0.55, 0.05], [-0.3, -0.5], [-0.2, -1.5], [-0.55, -1.75], [-1.35, -0.95]], [[1.75, 0.05], [0.55, 0.05], [0.3, -0.5], [0.3, -1.6], [0.6, -2.05], [1.35, -1.05]]]
export const LOKUR = [[-0.95, 0.18], [1, 0.18]]
/** Leiðir blóðsins. Fyrstu tvær eru þær venjulegu, hinar fara yfir um opið í miðjunni. */
export const LEID: P3[][] = [
  [[-2.9, 2.5, 0], [-1.7, 1.7, 0], [-1.1, 1, 0], [-0.95, 0.1, 0], [-0.95, -0.8, 0.1], [-0.6, -1.1, 0.45], [-0.45, 0.4, 0.85], [-0.4, 2, 0.8], [-0.9, 3.1, 0.6]],
  [[2.9, 2.2, 0], [1.7, 1.5, 0], [1.05, 1, 0], [1, 0.1, 0], [0.95, -0.9, 0.1], [0.55, -1.2, 0.35], [0.4, 0.4, 0.6], [0.45, 2.1, 0.5], [0.85, 3.2, 0.3]],
  [[2.9, 2.2, 0], [1.7, 1.5, 0], [0.9, 0.9, 0], [0, 0.45, 0.05], [-0.7, 0.35, 0.1], [-0.95, -0.6, 0.15], [-0.6, -1, 0.45], [-0.45, 0.4, 0.85], [-0.4, 2, 0.8], [-0.9, 3.1, 0.6]],
  [[1.7, 1.5, 0], [1, 0.9, 0], [0.95, -0.3, 0], [0.5, -0.55, 0.05], [0, -0.05, 0.1], [-0.55, -0.35, 0.25], [-0.55, 0.3, 0.7], [-0.4, 2, 0.8], [-0.9, 3.1, 0.6]],
]
/** Æðarnar upp úr hjartanu: til lungna, út í líkamann og bláæðarnar tvær að gáttunum. */
export const AEDAR: { p: P3[]; r: number; c: string }[] = [{ p: [[-0.42, 1.5, 0.95], [-0.45, 2.3, 1.1], [-0.95, 3.15, 1]], r: 0.3, c: '#6f8cf0' }, { p: [[0.42, 1.5, 0.8], [0.45, 2.3, 0.85], [0.88, 3.25, 0.7]], r: 0.3, c: '#ff6a5a' }, { p: [[-1.35, 1.55, 0.35], [-2, 2.05, 0.4], [-2.95, 2.55, 0.42]], r: 0.24, c: '#6f8cf0' }, { p: [[1.35, 1.45, 0.35], [2, 1.75, 0.4], [2.95, 2.25, 0.42]], r: 0.24, c: '#ff6a5a' }]
export const BLATT = new THREE.Color('#5f7cf0'), RAUTT = new THREE.Color('#ff5a4a')
/** v = 0: heill veggur. v = 1: op í miðju. v = 2: bót yfir opinu. */
export function Hjartad({ v }: Senueigindi) {
  const sima = useSima(), op = useMjukt(v === 0 ? 0 : 1, 1.8), bot = useMjukt(v === 2 ? 1 : 0, 1.6), slag = useRef<THREE.Group>(null), midja = useRef<THREE.Mesh>(null), botin = useRef<THREE.Mesh>(null), lok = useRef<(THREE.Group | null)[]>([])
  const N = useMemo(() => {
    const u = lina(UTAN); u.holes.push(...HOLF.map((h) => new THREE.Path(lina(h).getPoints()))); const gat = lina([[-0.42, 0.16], [-0.27, 0.6], [0, 0.76], [0.27, 0.6], [0.42, 0.16], [0.32, -0.42], [0, -0.66], [-0.32, -0.42]])
    const st = { depth: 0.8, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.07, bevelSegments: 5, curveSegments: 60 }
    return { heilt: new THREE.ExtrudeGeometry(u, st), gat: new THREE.ExtrudeGeometry(gat, { ...st, depth: 0.86 }), bak: new THREE.ExtrudeGeometry(lina(UTAN), { ...st, depth: 0.1 }), leid: LEID.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')) }
  }, [])
  const aedar = useMemo(() => AEDAR.map((a) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(a.p.map((q) => new THREE.Vector3(...q))), 40, a.r, 24)), [])
  const takt = (t: number) => { const u = (t * 0.95) % 1; return Math.max(0, Math.sin(u * Math.PI * 2)) ** 2 }
  useFrame(({ clock }) => {
    const s = takt(clock.elapsedTime); if (slag.current) slag.current.scale.setScalar(1 - 0.025 * s)
    if (midja.current) { (midja.current.material as THREE.MeshPhysicalMaterial).opacity = 0.96 * op.current * (1 - bot.current); midja.current.visible = op.current * (1 - bot.current) > 0.03 }
    if (botin.current) { const b = bot.current; botin.current.visible = b > 0.03; botin.current.scale.setScalar(0.6 + 0.4 * b); (botin.current.material as THREE.MeshPhysicalMaterial).opacity = b }
    lok.current.forEach((g) => { if (g) g.rotation.x = 0.9 * (1 - s) })
  })
  return <group position={sima ? [0.1, 0.95, 0] : [1.05, 0.02, 0]} scale={sima ? 0.47 : 0.9} rotation={[0.05, -0.12, 0]}><group ref={slag}>
    <mesh geometry={N.bak} position={[0, 0, -0.62]} raycast={() => null}><meshPhysicalMaterial color="#5a2230" roughness={0.7} /></mesh>
    <mesh geometry={N.heilt} position={[0, 0, -0.5]} raycast={() => null}><meshPhysicalMaterial color="#b8485a" roughness={0.45} clearcoat={0.5} envMapIntensity={0.4} /></mesh>
    {/* Opið er dökkur flötur framan á veggnum þar sem hann vantar */}
    <mesh ref={midja} geometry={N.gat} position={[0, 0, -0.44]} raycast={() => null}><meshPhysicalMaterial color="#2a0d18" roughness={0.8} transparent opacity={0} /></mesh>
    <mesh ref={botin} geometry={N.gat} position={[0, 0, -0.42]} raycast={() => null}><meshPhysicalMaterial color="#cfe8dc" roughness={0.75} transparent opacity={0} /></mesh>
    {AEDAR.map((a, i) => <mesh key={i} geometry={aedar[i]} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color={a.c} transparent opacity={0.42} roughness={0.35} clearcoat={0.5} side={THREE.DoubleSide} depthWrite={false} /></mesh>)}
    {LOKUR.map(([x, y], i) => <group key={i} position={[x, y, 0.1]} ref={(m) => { lok.current[i] = m }}>{[-1, 1].map((h) => <mesh key={h} position={[h * 0.22, 0, 0.1]} rotation={[0, 0, h * 0.25]} raycast={() => null}><boxGeometry args={[0.4, 0.05, 0.5]} /><meshPhysicalMaterial color="#f0d8c0" roughness={0.5} clearcoat={0.4} /></mesh>)}</group>)}
    <Agnir n={170} litur="#fff" lita={(i, c) => { c.copy(i % 17 < 7 ? BLATT : RAUTT) }} r={0.085} f={(i, t, o) => {
      const h = i % 17, yfir = h >= 14, k = h < 7 ? 0 : h < 14 ? 1 : 2 + (Math.floor(i / 17) % 2); if (yfir && slembi(i, 5) > op.current * (1 - bot.current)) return false
      const u = (slembi(i, 6) + t * 0.13 + 0.012 * takt(t)) % 1; N.leid[k].getPointAt(u, o.position); o.position.x += (slembi(i, 7) - 0.5) * 0.34; o.position.y += (slembi(i, 8) - 0.5) * 0.3; o.position.z += 0.42 + (slembi(i, 9) - 0.5) * 0.12; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9))
    }} />
    <Merki key={v} position={[0, 0.15, 0.75]} hlid={sima ? 0 : 175} texti={['Veggurinn er heill', 'Blóð fer yfir um opið', 'Bót lokar opinu'][v]} flokkur={sima ? 'fremst' : 'lina fremst'} />
    <Merki position={[-1.25, 3.25, 0.6]} texti="Til lungna" flokkur="daufur" /><Merki position={[1.2, 3.35, 0.4]} texti="Út í líkamann" flokkur="daufur" />
  </group></group>
}

/* ---------- Ævin ---------- */
const AR = [5, 25, 60], VEGUR = (u: number, o: THREE.Vector3) => o.set(-3.9 + 7.9 * u, -1.35 + 0.95 * Math.sin(u * 3.6 - 0.4), 1.5 * Math.cos(u * 4.4))
/** Vegur frá 0 til 80 ára. Hann lýsir jafn langt og ævin náði að meðaltali. */
export function Aevin({ v }: Senueigindi) {
  const sima = useSima(), g = useNet('folk'), k = useMjukt(AR[v], 1.3), w = useMemo(() => new THREE.Vector3(), []), gengur = useRef<THREE.Mesh>(null), gult = useMemo(() => new THREE.Color('#ffb84a'), []), gratt = useMemo(() => new THREE.Color('#463a52'), [])
  useFrame(({ clock }) => { const m = gengur.current; if (!m) return; const u = k.current / 80, s = 0.05 + 0.05 * Math.min(1, k.current / 20); VEGUR(u, w); m.position.set(w.x, w.y + 0.12 + 8.4 * s + 0.03 * Math.abs(Math.sin(clock.elapsedTime * 3)), w.z); m.scale.setScalar(s); m.rotation.y = 0.5 })
  const skra = (el: HTMLElement) => { const x = `${Math.round(k.current)} ár`; if (el.textContent !== x) el.textContent = x }
  return <group position={sima ? [0.1, 1.1, 0] : [1.05, 0.35, 0]} scale={sima ? 0.46 : 1}>
    <Agnir n={81} litur="#fff" lita={(i, c) => { c.copy(i <= k.current ? gult : gratt) }} f={(i, t, o) => { const u = i / 80; VEGUR(u, o.position); VEGUR(Math.min(1, u + 0.01), w); o.rotation.y = Math.atan2(-(w.z - o.position.z), w.x - o.position.x); const a = i <= k.current ? 1 : 0; o.position.y += a * 0.04 * Math.sin(t * 2.4 - i * 0.3); o.scale.set(1, i % 10 ? 1 : 2, i % 10 ? 1 : 1.35) }}><boxGeometry args={[0.075, 0.1, 0.85]} /></Agnir>
    <mesh ref={gengur} geometry={g.mid} raycast={() => null}><meshPhysicalMaterial color="#ffd9a0" roughness={0.4} clearcoat={0.5} /></mesh>
    {[0, 20, 40, 60, 80].map((a) => { const p = VEGUR(a / 80, new THREE.Vector3()); return <Merki key={a} position={[p.x, p.y - 0.32, p.z + 0.65]} texti={a === 80 ? '80 ára' : String(a)} flokkur="daufur" /> })}
    <Aldursmerki k={k} skra={skra} />
  </group>
}
function Aldursmerki({ k, skra }: { k: { current: number }; skra: (e: HTMLElement) => void }) {
  const r = useRef<THREE.Group>(null), w = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => { if (r.current) { VEGUR(k.current / 80, w); r.current.position.set(w.x, w.y + 0.55 + 16.8 * (0.05 + 0.05 * Math.min(1, k.current / 20)), w.z) } })
  return <group ref={r}><Merki position={[0, 0, 0]} texti="00 ár" breyta={skra} flokkur="fremst" /></group>
}

/* ---------- Skellur í heilanum ---------- */
const MAGN = [0.03, 0.5, 1]
/** Skellur af beta-amýlóíði safnast í heilabörkinn með aldrinum. */
export function Skellur({ v }: Senueigindi) {
  const sima = useSima(), h = useNet('heili'), k = useMjukt(MAGN[v], 1.1), snun = useRef<THREE.Group>(null)
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d0a0b8', transparent: true, opacity: 0.13, roughness: 0.75, clearcoat: 0, depthWrite: false }), [])
  /** Punktar rétt undir yfirborði heilabarkar. */
  const P = useMemo(() => Array.from({ length: 210 }, (_, i) => { const p = h[['ennisblad', 'hvirfilblad', 'gagnaugablad', 'hnakkablad'][i % 4]].attributes.position, n = Math.floor(slembi(i, 1) * p.count), q = new THREE.Vector3(p.getX(n), p.getY(n), p.getZ(n)), m = new THREE.Vector3(0, 7.02, -0.08); return q.sub(m).multiplyScalar(0.9).add(m) }), [h])
  useFrame(({ clock }) => { if (snun.current) snun.current.rotation.y = -0.9 + 0.4 * Math.sin(clock.elapsedTime * 0.25) })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.15, 0]} scale={sima ? 0.46 : 0.98}><group ref={snun} scale={3.5}><group position={[0, -7.02, 0.08]}>
    {['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'midheili', 'bru', 'maenukylfa'].map((n) => <mesh key={n} geometry={h[n]} material={e} renderOrder={4} raycast={() => null} />)}
    <Agnir n={P.length} litur="#ff9a4a" ljos={0.35} f={(i, t, o) => { const s = Math.min(1, Math.max(0, (k.current * 1.08 - slembi(i, 2)) * 7)); if (s < 0.02) return false; o.position.copy(P[i]); o.rotation.set(i, i * 2, 0); o.scale.setScalar(s * (0.6 + 0.8 * slembi(i, 3)) * (1 + 0.05 * Math.sin(t * 2 + i))) }}><icosahedronGeometry args={[0.03, 1]} /></Agnir>
  </group></group>
    <Merki position={[0, 2.75, 0]} texti={['Fáar skellur', 'Skellur hjá næstum öllum', 'Margar skellur'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Lífið ---------- */
const SVOR = [99, 97, 86], ROD = (() => { const u = new Array<number>(100); Array.from({ length: 100 }, (_, i) => ({ i, r: slembi(i, 95) })).sort((a, b) => a.r - b.r).forEach((q, n) => { u[q.i] = n }); return u })()
/** Hundrað manns. Þau sem svöruðu já lýsa og hoppa af og til. */
export function Lifid({ v }: Senueigindi) {
  const sima = useSima(), g = useNet('folk'), S = useRef(new Float32Array(100)), ja = useMemo(() => new THREE.Color('#ffc45a'), []), nei = useMemo(() => new THREE.Color('#7a688a'), [])
  useFrame((_, dt) => { for (let i = 0; i < 100; i++) S.current[i] += ((ROD[i] < SVOR[v] ? 1 : 0) - S.current[i]) * Math.min(1, Math.min(dt, 0.05) * 3) })
  return <group position={sima ? [0.2, 0.6, 0] : [0.8, -0.8, 0]} scale={sima ? 0.52 : 0.9}>
    <Agnir n={100} litur="#fff" lita={(i, c) => { c.copy(nei).lerp(ja, S.current[i]) }} f={(i, t, o) => { const k = 0.072, h = Math.max(0, Math.sin(t * 5 + i * 2.1)) * (slembi(Math.floor((t * 5 + i * 2.1) / (Math.PI * 2)), i) > 0.72 ? 1 : 0); o.position.set(((i % 10) - 4.5 + (slembi(i, 92) - 0.5) * 0.2) * 0.72, 8.4 * k + 0.2 * h * S.current[i], (4.5 - Math.floor(i / 10) + (slembi(i, 93) - 0.5) * 0.2) * 0.82); o.rotation.y = (slembi(i, 94) - 0.5) * 0.5; o.scale.setScalar(k) }}><primitive object={g.mid} attach="geometry" /></Agnir>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} raycast={() => null}><circleGeometry args={[6, 72]} /><shaderMaterial transparent depthWrite={false} vertexShader="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}" fragmentShader="varying vec2 u;void main(){gl_FragColor=vec4(.2,.12,.26,.8*smoothstep(.5,.2,length(u-.5)));}" /></mesh>
  </group>
}

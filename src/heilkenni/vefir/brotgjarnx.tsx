import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { litur, useLitning, useSima } from '../Litningar'

type P3 = [number, number, number]
const HX = 156 * 0.0053 / 2, STADUR = -0.88 * HX
/** X-litningur með hring þar sem FMR1 situr. */
function Xlitn({ s, p }: { s: number; p: P3 }) {
  const g = useLitning(23), r = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { if (r.current) r.current.scale.setScalar(1 + 0.06 * Math.sin(clock.elapsedTime * 3)) })
  return <group position={p} scale={s}><mesh geometry={g} raycast={() => null}><meshPhysicalMaterial color={litur(23)} vertexColors roughness={0.45} clearcoat={0.4} envMapIntensity={0.4} /></mesh>
    <mesh ref={r} position={[0, STADUR, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[0.09, 0.014, 12, 40]} /><meshStandardMaterial color="#5fb8ff" emissive="#5fb8ff" emissiveIntensity={0.5} /></mesh></group>
}

/* ---------- Endurtekningin ---------- */
const FJ = [30, 100, 800]
const gorm = (i: number, r: number, t: number, o: THREE.Vector3) => { const h = 0.17 + i * 0.105 + t * 0.12; return o.set(1.3 + Math.cos(h) * r, -1.42 + i * 0.0041, Math.sin(h) * r) }
/** Ein kúla fyrir hverja CGG-endurtekningu, vafin í gorm ofan á genið. */
export function Endurtekning({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(Math.log(FJ[v]), 1.8), m = useMjukt(v === 2 ? 1 : 0, 1.1), gen = useRef<THREE.MeshPhysicalMaterial>(null), a = useMemo(() => new THREE.Color('#ffd84a'), []), b = useMemo(() => new THREE.Color('#e08a1e'), []), virkt = useMemo(() => new THREE.Color('#5fb8ff'), []), slokkt = useMemo(() => new THREE.Color('#4a4060'), [])
  useFrame(() => { if (gen.current) { gen.current.color.copy(virkt).lerp(slokkt, m.current); gen.current.emissive.copy(gen.current.color); gen.current.emissiveIntensity = 0.25 * (1 - m.current) } })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.05, 0]} scale={sima ? 0.46 : 0.98}>
    <Xlitn s={4} p={[-2.3, 0.15, 0]} />
    {/* Stækkunin: tvær línur frá geninu á litningnum að gorminum */}
    {[[-2, -1.3, 0.2, -1.2], [-2, -1.34, 0.2, -2.05]].map(([x0, y0, x1, y1], i) => <mesh key={i} position={[(x0 + x1) / 2, (y0 + y1) / 2, 0]} rotation={[0, 0, Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.012, 0.012, Math.hypot(x1 - x0, y1 - y0), 8]} /><meshBasicMaterial color="#8a7a9a" transparent opacity={0.6} /></mesh>)}
    <mesh position={[1.3, -1.78, 0]} raycast={() => null}><cylinderGeometry args={[1.02, 1.02, 0.34, 72, 1]} /><meshPhysicalMaterial ref={gen} color="#5fb8ff" roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
    <Agnir n={800} litur="#fff" r={0.055} ljos={0.12} lita={(i, c) => { c.copy(i % 2 ? a : b) }} f={(i, t, o) => { const s = Math.min(1, Math.exp(k.current) - i); if (s <= 0.02) return false; gorm(i, 0.92, t, o.position); o.scale.setScalar(s) }} />
    <Agnir n={130} litur="#ff7a6a" ljos={0.25} r={0.075} f={(i, t, o) => { const s = Math.min(1, Math.max(0, m.current * 2.2 - slembi(i, 3) * 1.1)); if (s < 0.02) return false; if (i < 100) gorm(i * 8, 1.07 + (1 - s) * 1.2, t, o.position); else { const h = ((i - 100) / 30) * Math.PI * 2 + t * 0.12, R = 1.1 + (1 - s) * 1.2; o.position.set(1.3 + Math.cos(h) * R, -1.78 + (i % 2 ? 0.07 : -0.07), Math.sin(h) * R) } o.scale.setScalar(s) }} />
    {/* mRNA streymir aðeins frá virku geni */}
    <Agnir n={26} litur="#ffe9a0" ljos={0.4} f={(i, t, o) => { const u = (i / 26 + t * 0.11) % 1; if (slembi(i, 5) < m.current * 1.05) return false; const h = i * 2.4; o.position.set(1.3 + Math.cos(h) * (1 + u * 1.5), -1.8 - 0.25 * Math.sin(u * 7 + i), Math.sin(h) * (1 + u * 1.5)); o.rotation.set(0, h, 1.3 + u * 3); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }}><capsuleGeometry args={[0.04, 0.17, 5, 10]} /></Agnir>
    <Merki position={[-2.3, 2.05, 0]} texti="X-litningur" flokkur="daufur" />
    <Merki key={v} position={[1.3, -2.45, 0.6]} texti={['Genið er lesið', 'Genið er lesið', 'Slökkt á geninu'][v]} flokkur="fremst" />
    <Merki position={[1.3, 2.25, 0]} texti="000 endurtekningar" flokkur="daufur" breyta={(e) => { const x = `${Math.round(Math.exp(k.current) / 5) * 5} endurtekningar`; if (e.textContent !== x) e.textContent = x }} />
  </group>
}

/* ---------- Erfðirnar ---------- */
/** v = 0: sáðfruma, röðin helst. v = 1: egg, röðin lengist. */
export function Erfdir({ v }: Senueigindi) {
  const sima = useSima(), t = useTimi(v), n = () => (v ? 100 + 600 * THREE.MathUtils.smoothstep(t.current % 9, 1.2, 5.5) : 100), a = useMemo(() => new THREE.Color('#ffd84a'), []), b = useMemo(() => new THREE.Color('#e08a1e'), [])
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.15, 0]} scale={sima ? 0.46 : 0.95}>
    <mesh scale={v ? [2.3, 2.3, 2.1] : [2.35, 1.6, 1.5]} renderOrder={5} raycast={() => null}><sphereGeometry args={[1, 64, 48]} /><meshPhysicalMaterial color={v ? '#ffb8a0' : '#a8c8f0'} transparent opacity={0.17} roughness={0.25} clearcoat={0.7} depthWrite={false} /></mesh>
    {v === 1 && <Agnir n={150} litur="#e8a890" ljos={0.05} f={(i, q, o) => { const y = 1 - (2 * i + 1) / 150, r = Math.sqrt(1 - y * y), h = i * 2.4 + q * 0.03; o.position.set(Math.cos(h) * r, y, Math.sin(h) * r).multiplyScalar(2.6); if (o.position.z > 1.1) return false; o.scale.setScalar(0.17 + 0.07 * slembi(i, 1)) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>}
    {v === 0 && <Agnir n={60} litur="#8fb0e0" ljos={0.1} f={(i, q, o) => { const u = i / 59; o.position.set(-2.2 - u * 2.4, 0.4 * u * Math.sin(u * 8 - q * 6), 0); o.scale.setScalar(0.2 * (1 - 0.8 * u)) }}><sphereGeometry args={[1, 16, 12]} /></Agnir>}
    <Xlitn s={v ? 3.1 : 2.4} p={[-0.95, 0.1, 0]} />
    <Agnir n={700} litur="#fff" r={0.042} ljos={0.12} lita={(i, c) => { c.copy(i % 2 ? a : b) }} f={(i, q, o) => { const s = Math.min(1, n() - i); if (s <= 0.02) return false; const h = i * 0.16 + q * 0.15; o.position.set(0.55 + Math.cos(h) * 0.5, -1.05 + i * 0.0031, Math.sin(h) * 0.5); o.scale.setScalar(s) }} />
    <Merki key={`t${v}`} position={[0.55, v ? 1.45 : 0.95, 0.4]} texti="000 endurtekningar" flokkur="fremst" breyta={(e) => { const x = `${Math.round(n() / 10) * 10} endurtekningar`; if (e.textContent !== x) e.textContent = x }} />
    <Merki key={v} position={[0, v ? -2.75 : -2, 0]} texti={v ? 'Egg' : 'Sáðfruma'} flokkur="daufur" />
  </group>
}

/* ---------- Hvor X er notaður ---------- */
const HL = [0, 0.52, 0.25]
export function Frumur({ v }: Senueigindi) {
  const sima = useSima(), S = useRef(new Float32Array(170)), a = useMemo(() => new THREE.Color('#ffd06a'), []), b = useMemo(() => new THREE.Color('#5a4a6a'), [])
  const P = useMemo(() => Array.from({ length: 170 }, (_, i) => { const r = Math.sqrt((i + 0.5) / 170) * 2.65, h = i * 2.399963; return [Math.cos(h) * r * 1.18, Math.sin(h) * r * 0.95, 0.55 * Math.cos(r * 0.6)] as const }), [])
  useFrame((_, dt) => { for (let i = 0; i < 170; i++) S.current[i] += ((slembi(i, 61) < HL[v] ? 1 : 0) - S.current[i]) * Math.min(1, Math.min(dt, 0.05) * 2.6) })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.1, 0]} scale={sima ? 0.46 : 0.98}>
    <Agnir n={170} litur="#fff" ljos={0.05} lita={(i, c) => { c.copy(b).lerp(a, S.current[i]) }} f={(i, t, o) => { const p = P[i]; o.position.set(p[0], p[1], p[2]); o.scale.set(1, 1, 0.55).multiplyScalar(0.94 + 0.05 * Math.sin(t * 2 + i)) }}><sphereGeometry args={[0.225, 28, 20]} /></Agnir>
    <Agnir n={170} litur="#fff" lita={(i, c) => { c.copy(b).lerp(a, S.current[i]).multiplyScalar(0.5) }} f={(i, _t, o) => { const p = P[i]; o.position.set(p[0], p[1], p[2] + 0.08); o.scale.set(1, 1, 0.7) }}><sphereGeometry args={[0.1, 18, 14]} /></Agnir>
    <Merki key={v} position={[0, -2.95, 0]} texti={['Engin fruma býr til FMRP', 'Um helmingur býr til FMRP', 'Um fjórðungur býr til FMRP'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Taugamótin ---------- */
const snid = (p: number[][]) => new THREE.LatheGeometry(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(70).map((q) => new THREE.Vector2(Math.max(0.0001, q.x), q.y)), 72)
/** Fjórir mRNA-þræðir með ríbósómi. */
const THR: P3[] = [[-0.85, -0.2, 0.45], [0.8, -0.05, 0.5], [-0.4, -0.95, 0.55], [0.55, -1.05, 0.5]], VIDT = [-1.15, -0.4, 0.4, 1.15]
/** v = 0: FMRP hemur. v = 1: ekkert FMRP. v = 2: ekkert FMRP en lyf situr á mGluR5. */
function Taugamot({ v }: { v: number }) {
  const sima = useSima(), f = useMjukt(v === 0 ? 1 : 0, 1.8), d = useMjukt(v === 2 ? 1 : 0, 1.8), magn = useMjukt([0.16, 1, 0.3][v], 1.5)
  const N = useMemo(() => ({ fyrir: snid([[0, 0.95], [0.9, 0.98], [1.3, 1.25], [1.15, 1.75], [0.55, 2.15], [0.3, 2.8]]), eftir: snid([[0, 0.45], [1.1, 0.4], [1.75, 0], [1.7, -0.75], [1, -1.45], [0.62, -1.9], [0.6, -2.7]]) }), []), e = useMemo(() => ['#7fa8e8', '#c98ad0'].map((c) => new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: 0.2, roughness: 0.4, clearcoat: 0.4, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 0.4 })), [])
  return <group position={sima ? [0.1, 0.95, 0] : [1.05, 0.05, 0]} scale={sima ? 0.48 : 0.98}>
    <mesh geometry={N.fyrir} material={e[0]} renderOrder={5} raycast={() => null} /><mesh geometry={N.eftir} material={e[1]} renderOrder={5} raycast={() => null} />
    <Agnir n={26} litur="#8fb8f0" ljos={0.1} f={(i, t, o) => { const r = Math.sqrt(slembi(i, 1)) * 0.75, h = i * 2.4; o.position.set(Math.cos(h) * r, 1.25 + slembi(i, 2) * 0.6 + 0.03 * Math.sin(t * 2 + i), Math.sin(h) * r) }}><sphereGeometry args={[0.11, 18, 14]} /></Agnir>
    <Agnir n={60} litur="#f08a5a" r={0.045} ljos={0.4} f={(i, t, o) => { const u = (slembi(i, 3) + t * 0.45) % 1, h = i * 2.4, r = Math.sqrt(slembi(i, 4)) * 0.95; o.position.set(Math.cos(h) * r, 0.95 - u * 0.42, Math.sin(h) * r); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    {/* mGluR5 í himnunni og lyfið ofan á honum */}
    {VIDT.map((x, i) => <group key={i} position={[x, 0.42 - 0.12 * x * x, 0.55]}>{[-0.07, 0.07].map((q) => <mesh key={q} position={[q, 0, 0]} raycast={() => null}><capsuleGeometry args={[0.065, 0.3, 8, 16]} /><meshPhysicalMaterial color="#58c890" roughness={0.55} clearcoat={0.3} envMapIntensity={0.3} /></mesh>)}</group>)}
    <Agnir n={4} litur="#ff5a6a" ljos={0.3} f={(i, t, o) => { const s = d.current; if (s < 0.02) return false; const x = VIDT[i]; o.position.set(x + (1 - s) * 2, 0.7 - 0.12 * x * x + (1 - s) * 0.5, 0.58); o.rotation.z = 0.3 * Math.sin(t + i); o.scale.setScalar(s) }}><icosahedronGeometry args={[0.14, 2]} /></Agnir>
    {/* mRNA, ríbósóm og FMRP */}
    <Agnir n={4 * 22} litur="#ffd84a" ljos={0.2} r={0.036} f={(i, t, o) => { const [x, y, z] = THR[Math.floor(i / 22)], u = (i % 22) / 21 - 0.5; o.position.set(x + u * 0.95, y + 0.07 * Math.sin(u * 14 + t * 1.5 + i / 22), z) }} />
    {THR.map(([x, y, z], i) => <group key={i} position={[x + 0.05, y, z]}><mesh raycast={() => null}><sphereGeometry args={[0.14, 24, 18]} /><meshPhysicalMaterial color="#c09a80" roughness={0.65} envMapIntensity={0.3} /></mesh><mesh position={[0, 0.13, 0]} scale={[1.1, 0.7, 1]} raycast={() => null}><sphereGeometry args={[0.1, 24, 18]} /><meshPhysicalMaterial color="#a07c68" roughness={0.65} envMapIntensity={0.3} /></mesh></group>)}
    <Agnir n={8} litur="#b07cf5" ljos={0.2} f={(i, t, o) => { const s = f.current; if (s < 0.02) return false; const [x, y, z] = THR[i >> 1], h = i % 2 ? 0.32 : -0.27; o.position.set(x + h, y + (1 - s) * 1.2, z + 0.06); o.rotation.set(Math.PI / 2, 0, 0); o.scale.setScalar(s * (1 + 0.04 * Math.sin(t * 2 + i))) }}><torusGeometry args={[0.1, 0.055, 14, 28]} /></Agnir>
    <Agnir n={150} litur="#6fd0f0" ljos={0.2} r={0.062} f={(i, t, o) => { if (slembi(i, 6) > magn.current) return false; const [x, y, z] = THR[i % 4], u = (slembi(i, 7) + t * 0.12) % 1, h = slembi(i, 8) * 6.283, R = u * 0.85; o.position.set(THREE.MathUtils.clamp(x + Math.cos(h) * R, -1.45, 1.45), THREE.MathUtils.clamp(y + Math.sin(h) * R, -1.35, 0.25), z + 0.2 * Math.sin(u * 5)); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Merki position={[1.45, 1.9, 0]} hlid={sima ? 0 : 14} texti="Sendandi fruma" flokkur="daufur" /><Merki position={[-1.75, 0.35, 0.4]} hlid={sima ? 0 : -14} texti="mGluR5" flokkur="daufur" />
    <Merki key={v} position={[0, -2.35, 0.7]} texti={['FMRP heldur aftur af', 'Of mikið af próteini', 'Lyf lokar mGluR5'][v]} flokkur="fremst" />
  </group>
}
export const Hemillinn = ({ v }: Senueigindi) => <Taugamot v={v} />

/* ---------- Griplunabbarnir ---------- */
const NN = 46
/** Gripla með nöbbum. v = 0: stuttir með breiðan haus. v = 1: fleiri, langir og mjóir, og sumir koma og fara. */
export function Nabbar({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v, 1.4), snun = useRef<THREE.Group>(null)
  const kurfa = useMemo(() => new THREE.CatmullRomCurve3([[-4, -0.5, 0], [-2, 0.1, 0.3], [0, -0.1, -0.2], [2, 0.25, 0.2], [4, 0, 0]].map((p) => new THREE.Vector3(...(p as P3)))), []), tube = useMemo(() => new THREE.TubeGeometry(kurfa, 120, 0.3, 28), [kurfa])
  const upp = useMemo(() => new THREE.Vector3(0, 1, 0), []), att = useMemo(() => new THREE.Vector3(), []), w = useMemo(() => new THREE.Vector3(), [])
  /** Setur nabba i. Skilar lengd hálsins, eða 0 ef nabbinn sést ekki. */
  const nabbi = (i: number, t: number) => {
    const u = (i + 0.5) / NN, auka = i % 5 === 1 || i % 5 === 3, a = i * 2.4; let s = 1; if (auka) s = k.current * THREE.MathUtils.smoothstep(Math.sin(t * 0.7 + i * 1.7), -0.8, -0.2)
    kurfa.getPointAt(0.03 + 0.94 * u, w); att.set(0.25 * Math.sin(i * 5) * (1 + k.current), Math.cos(a), Math.sin(a)).normalize()
    return s * THREE.MathUtils.lerp(0.34 + 0.12 * slembi(i, 2), 0.8 + 0.45 * slembi(i, 2), k.current * (slembi(i, 3) < 0.78 ? 1 : 0.15))
  }
  useFrame(({ clock }) => { if (snun.current) snun.current.rotation.x = 0.35 * Math.sin(clock.elapsedTime * 0.35) })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.2, 0]} scale={sima ? 0.45 : 0.95}><group ref={snun}>
    <mesh geometry={tube} raycast={() => null}><meshPhysicalMaterial color="#c878c8" roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
    <Agnir n={NN} litur="#c878c8" ljos={0.05} f={(i, t, o) => { const l = nabbi(i, t); if (l < 0.05) return false; o.position.copy(w).addScaledVector(att, 0.2 + l / 2); o.quaternion.setFromUnitVectors(upp, att); const r = 0.075 - 0.025 * k.current; o.scale.set(r, l + 0.2, r) }}><cylinderGeometry args={[1, 1.25, 1, 14]} /></Agnir>
    <Agnir n={NN} litur="#ffb070" ljos={0.12} f={(i, t, o) => { const l = nabbi(i, t); if (l < 0.05) return false; const fullur = slembi(i, 3) < 0.78 ? k.current : k.current * 0.15; o.position.copy(w).addScaledVector(att, 0.3 + l); o.quaternion.setFromUnitVectors(upp, att); const r = THREE.MathUtils.lerp(0.2, 0.085, fullur) * Math.min(1, l * 4); o.scale.set(r, r * THREE.MathUtils.lerp(0.7, 1.2, fullur), r) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
  </group><Merki key={v} position={[0, -2.05, 0]} texti={v ? 'Langir og mjóir' : 'Stuttir með breiðan haus'} flokkur="fremst" /><Merki position={[3.2, 1.35, 0]} texti="Gripla" flokkur="daufur" /></group>
}

export const Forstigid = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={v ? 33 : 30} lit={v ? '#6fc4f0' : '#ff9ac0'} />

/* ---------- Lyfin ---------- */
/** Tveir jafn stórir hópar. Jafn margir lýsa í báðum. */
const LYSA = 10
function Hopar() {
  const sima = useSima(), g = useNet('folk'), t = useTimi(0), ja = useMemo(() => new THREE.Color('#ffc45a'), []), nei = useMemo(() => new THREE.Color('#6a5a7a'), [])
  const lysir = (i: number) => ((i % 25) * (i < 25 ? 7 : 11) % 25 < LYSA ? THREE.MathUtils.smoothstep(t.current, 0.8 + slembi(i, 4) * 2, 2 + slembi(i, 4) * 2) : 0)
  return <group position={sima ? [0.1, 0.55, 0] : [1.05, -0.7, 0]} rotation={[0.28, 0, 0]} scale={sima ? 0.46 : 0.95}>
    {[-2.05, 2.05].map((x, h) => <group key={h} position={[x, 0, 0]}><mesh position={[0, -0.09, 0]} raycast={() => null}><cylinderGeometry args={[1.85, 1.9, 0.14, 72]} /><meshPhysicalMaterial color={h ? '#4a4458' : '#4a3a6a'} roughness={0.7} envMapIntensity={0.3} /></mesh><Merki position={[0, 2.05, -0.6]} texti={h ? 'Lyfleysa' : 'Lyf'} flokkur="fremst" /></group>)}
    <Agnir n={50} litur="#fff" lita={(i, c) => { c.copy(nei).lerp(ja, lysir(i)) }} f={(i, q, o) => { const j = i % 25, s = 0.085, r = Math.sqrt((j + 0.5) / 25) * 1.6, a = j * 2.4; o.position.set((i < 25 ? -2.05 : 2.05) + Math.cos(a) * r, 8.4 * s + 0.05 * lysir(i) * (1 + Math.sin(q * 3 + i)), Math.sin(a) * r); o.rotation.y = (slembi(i, 9) - 0.5) * 0.7; o.scale.setScalar(s) }}><primitive object={g.mid} attach="geometry" /></Agnir>
  </group>
}
export const Lyfin = ({ v }: Senueigindi) => (v ? <Hopar /> : <Taugamot v={2} />)

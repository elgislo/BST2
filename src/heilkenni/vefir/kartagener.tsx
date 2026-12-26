import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { useSima } from '../Litningar'
import { K, Mott, Rammi, S, type P3 } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { useBolur } from './hepatopulmonary'
import { FRUMA } from './wiskottaldrich'

const HAR = '#f0c8a0', SLIM = '#c8d880', RYK = '#6a5a50', BAKT = '#58b070', DYN = '#f08a3c', PIPA = '#7aa0d8'

/* ---------- Bifhárin á yfirborði frumnanna ---------- */
const NX = 14, NZ = 4, SEG = 10, LEN = 1.35
/** Horn liðar frá lóðréttu. Hárið slær beint fram en dregst bogið til baka. */
const horn = (p: number, s: number) => (p < 0.3 ? -0.85 + 1.75 * S(p / 0.3 - 0.12 * s, 0, 0.88) : 0.9 - 1.75 * S(((p - 0.3) / 0.7) * 1.5 - 0.5 * s, 0, 1))
export function Harin({ v }: Senueigindi) {
  const lif = useMjukt(v ? 0 : 1, 1.6), T = useRef(0), X = useRef(0), slab = useRef<THREE.Mesh>(null)
  const G = useMemo(() => ({ fr: new RoundedBoxGeometry(0.94, 1.5, 1.9, 6, 0.16), sl: new RoundedBoxGeometry(6.6, 0.5, 1.9, 8, 0.22), li: new THREE.CapsuleGeometry(0.036, LEN / SEG, 4, 10) }), [])
  useFrame(({ clock }, dt) => { const d = Math.min(dt, 0.05); T.current += d * 0.75 * lif.current; X.current += d * 0.55 * lif.current; if (slab.current) { const h = 1 + 0.75 * (1 - lif.current); slab.current.scale.y = h; slab.current.position.y = 0.62 + 0.25 * h + 0.02 * Math.sin(clock.elapsedTime * 2) * lif.current } })
  return <Rammi y={0.35} snu={[0.2, -0.28, 0]}>
    {Array.from({ length: 7 }, (_, i) => <mesh key={i} geometry={G.fr} position={[(i - 3) * 0.95, -1.55, 0]} raycast={() => null}><Mott c={i % 2 ? '#b87888' : '#c08492'} /></mesh>)}
    <Agnir n={7} litur="#6a4878" ljos={0.05} f={(i, _t, o) => { o.position.set((i - 3) * 0.95, -1.8, 0.9); o.scale.set(0.24, 0.33, 0.14) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={NX * NZ * SEG} litur={HAR} ljos={0.12} f={(i, _t, o) => {
      const c = Math.floor(i / SEG), j = i % SEG, x = ((c % NX) - (NX - 1) / 2) * 0.47, z = (Math.floor(c / NX) - (NZ - 1) / 2) * 0.46, p = (((T.current - x * 0.16 + z * 0.12) % 1) + 1) % 1, l = lif.current, kyrr = 0.25 * (slembi(c, 2601) - 0.5)
      let a = x, b = -0.8, w = 0
      for (let q = 0; q <= j; q++) { w = l * horn(p, q / SEG) + (1 - l) * kyrr * (1 + q * 0.12); const e = LEN / SEG * (q < j ? 1 : 0.5); a += Math.sin(w) * e; b += Math.cos(w) * e }
      o.position.set(a, b, z); o.rotation.z = -w
    }}><primitive object={G.li} attach="geometry" /></Agnir>
    <mesh ref={slab} geometry={G.sl} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color={SLIM} transparent opacity={0.4} depthWrite={false} roughness={0.25} clearcoat={0.7} /></mesh>
    <Agnir n={54} litur={RYK} ljos={0.05} f={(i, _t, o) => { const l = lif.current; if (i > 22 && slembi(i, 2602) < l) return false; const u = (((slembi(i, 2603) * 6.2 + X.current) % 6.2) + 6.2) % 6.2, s = K(Math.min(u, 6.2 - u) * 4, 0, 1); o.position.set(u - 3.1, 0.68 + (0.4 + 0.4 * (1 - l)) * slembi(i, 2604), (slembi(i, 2605) - 0.5) * 1.5); o.rotation.set(i, i * 2, 0); o.scale.setScalar(s * (0.06 + 0.05 * slembi(i, 2606))) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
    <Agnir n={22} litur={BAKT} ljos={0.15} f={(i, t, o) => { const s = S(1 - lif.current, 0.3 + 0.5 * slembi(i, 2607), 0.5 + 0.5 * slembi(i, 2607)); if (s < 0.03) return false; o.position.set((slembi(i, 2608) - 0.5) * 6, 0.75 + 0.7 * slembi(i, 2609), 0.2 + 0.75 * slembi(i, 2610)); o.rotation.set(0, 0, i + 0.3 * Math.sin(t + i)); o.scale.setScalar(s) }}><capsuleGeometry args={[0.06, 0.16, 8, 14]} /></Agnir>
    <Merki position={[-2.6, 1.95, 0]} texti="Slím" flokkur="daufur" /><Merki position={[2.4, -0.35, 1]} texti="Bifhár" flokkur="daufur" />
    <Merki key={v} position={[0, -3, 0]} texti={v ? 'Slímið situr eftir' : 'Bifhárin færa slímið áfram'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Inni í einu bifhári: 9 pör utan um 2 pípur ---------- */
const SN = 30, DZ = 0.2, R9 = 1.3
/** Miðlína hársins á dýpt u frá 0 til 1. */
const sveigja = (u: number, t: number, l: number) => l * 1.15 * u * u * Math.sin(t * 2.2)
export function Motorinn({ v }: Senueigindi) {
  const lif = useMjukt(v ? 0 : 1, 1.4), T = useRef(0), cyl = useMemo(() => { const g = new THREE.CylinderGeometry(1, 1, DZ * 1.06, 22); g.rotateX(Math.PI / 2); return g }, [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) })
  const par = (i: number, b: number): [number, number] => { const a = (i / 9) * Math.PI * 2 + (b ? 0.16 : -0.14), r = b ? R9 + 0.05 : R9 - 0.04; return [Math.cos(a) * r, Math.sin(a) * r] }
  return <Rammi y={0.4} s={0.92} snu={[0.28, 0.62, 0]}><group position={[0, 0, 1.6]}>
    <Agnir n={18 * SN} litur="#fff" lita={(i, c) => { c.set(i % 2 ? '#94b4e4' : PIPA) }} f={(i, _t, o) => { const q = Math.floor(i / SN), z = i % SN, [x, y] = par(Math.floor(q / 2), q % 2); o.position.set(x + sveigja(z / SN, T.current, lif.current), y, -z * DZ); o.scale.set(0.2, 0.2, 1) }}><primitive object={cyl} attach="geometry" /></Agnir>
    <Agnir n={2 * SN} litur="#d8b8f0" ljos={0.1} f={(i, _t, o) => { const z = i % SN; o.position.set((i < SN ? -0.25 : 0.25) + sveigja(z / SN, T.current, lif.current), 0, -z * DZ); o.scale.set(0.19, 0.19, 1) }}><primitive object={cyl} attach="geometry" /></Agnir>
    {/* Geislar inn að miðju */}
    <Agnir n={9 * 10} litur="#a898c8" ljos={0.05} f={(i, _t, o) => { const q = i % 9, z = Math.floor(i / 9) * 3, a = (q / 9) * Math.PI * 2; o.position.set(Math.cos(a) * 0.82 + sveigja(z / SN, T.current, lif.current), Math.sin(a) * 0.82, -z * DZ); o.rotation.z = a - Math.PI / 2 }}><cylinderGeometry args={[0.035, 0.035, 0.6, 10]} /></Agnir>
    {/* Dyneinarmar, ytri og innri, frá hverju pari yfir á það næsta */}
    <Agnir n={9 * 2 * 15} litur={DYN} ljos={0.3} f={(i, t, o) => {
      const l = lif.current; if (l < 0.04) return false
      const q = i % 9, inn = Math.floor(i / 9) % 2, z = Math.floor(i / 18) * 2, a = ((q + 0.36) / 9) * Math.PI * 2, r = inn ? R9 - 0.14 : R9 + 0.14, w = 0.25 * Math.sin(t * 7 + z * 0.8 + q)
      o.position.set(Math.cos(a) * r + sveigja(z / SN, T.current, l), Math.sin(a) * r, -z * DZ + 0.06 * Math.sin(t * 7 + z)); o.rotation.z = a + w; o.scale.setScalar(l)
    }}><capsuleGeometry args={[0.055, 0.22, 8, 14]} /></Agnir>
    {/* Himnan utan um hárið */}
    <Agnir n={10} litur="#e0a8b8" ljos={0.05} gegn={0.22} f={(i, _t, o) => { const z = i * 3; o.position.set(sveigja(z / SN, T.current, lif.current), 0, -z * DZ) }}><torusGeometry args={[1.85, 0.05, 12, 80]} /></Agnir>
  </group>
    <Merki key={v} position={[0, -2.95, 0]} texti={v ? 'Arma vantar og hárið er kyrrt' : 'Dynein sveigir hárið'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Hnúturinn á fóstrinu þar sem hægri og vinstri ráðast ---------- */
const SKAL = (() => { const p: THREE.Vector2[] = []; for (let i = 0; i <= 40; i++) { const r = (i / 40) * 2.75; p.push(new THREE.Vector2(r, 0.5 * S(r, 1.2, 2.45) - 0.12 * S(r, 2.45, 2.75))) } return new THREE.LatheGeometry(p, 90) })()
export function Hnuturinn({ v }: Senueigindi) {
  const lif = useMjukt(v ? 0 : 1, 1.4), T = useRef(0), X = useRef(0), li = useMemo(() => new THREE.CapsuleGeometry(0.034, 0.12, 4, 10), [])
  const st = useMemo(() => { const u: [number, number][] = []; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const x = i * 0.46 + (j % 2 ? 0.23 : 0), z = j * 0.44; if (Math.hypot(x, z) < 1.75) u.push([x, z]) } return u }, [])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); T.current += d * lif.current; X.current += d * lif.current * 0.75 })
  return <Rammi y={0.4} snu={[0.95, 0, 0]}>
    <mesh geometry={SKAL} raycast={() => null}><Mott c="#b87c90" /></mesh>
    <Agnir n={st.length * 7} litur={HAR} ljos={0.15} f={(i, _t, o) => {
      const c = Math.floor(i / 7), j = i % 7, w = T.current * 6 + c * 0.7, h = 0.55
      /* Hárið snýst eftir keilu sem hallar aftur á við. */
      const a = Math.sin(w) * h, b = Math.cos(w) * h - 0.35, s = ((j + 0.5) / 7) * 0.72
      o.position.set(st[c][0] + a * s, 0.06 + s * 0.8, st[c][1] + b * s); o.rotation.set(b, 0, -a)
    }}><primitive object={li} attach="geometry" /></Agnir>
    <Agnir n={70} litur="#8ad0f0" ljos={0.35} r={0.065} f={(i, t, o) => {
      const l = lif.current, u = (slembi(i, 2621) * 4.4 + X.current * (0.8 + 0.4 * slembi(i, 2622))) % 4.4, z = (slembi(i, 2623) - 0.5) * 3, b = Math.sqrt(Math.max(0.1, 2.35 ** 2 - z * z)), x = (u / 2.2 - 1) * b
      o.position.set(x + (1 - l) * 0.3 * Math.sin(t * 0.7 + i * 3), 0.85 + 0.2 * slembi(i, 2624), z + (1 - l) * 0.3 * Math.cos(t * 0.6 + i * 5)); o.scale.setScalar(K(Math.min(u, 4.4 - u) * 3, 0, 1))
    }} />
    <Merki position={[-3, 0.2, 0]} texti="Hægri" flokkur="daufur" /><Merki position={[3, 0.2, 0]} texti="Vinstri" flokkur="daufur" />
    <Merki key={v} position={[0, 0, 3.3]} texti={v ? 'Enginn straumur, hliðin ræðst af tilviljun' : 'Straumurinn liggur til vinstri'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Líffærin í bolnum ---------- */
const HJ = ['hslegill', 'vslegill', 'hgatt', 'vgatt', 'lungnastofn'], HLIT = ['#a84850', '#b83c48', '#8a4458', '#a04458', '#7a78b8'], LUNGU = ['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'], MID = 3.2
export function Liffaerin({ v }: Senueigindi) {
  const sima = useSima(), l = useNet('likami'), o = useNet('ondun'), h = useNet('hjarta'), hud = useBolur(), b = useMjukt(v === 1 ? -1 : 1, 1.6), k = useMjukt(v ? -1 : 1, 1.6), br = useRef<THREE.Group>(null), kv = useRef<THREE.Group>(null), hj = useRef<THREE.Group>(null), snu = useRef<THREE.Group>(null)
  const ekki0 = (x: number) => (Math.abs(x) < 0.04 ? 0.04 * (x < 0 ? -1 : 1) : x)
  useFrame(({ clock }) => { const t = clock.elapsedTime; br.current?.scale.setX(ekki0(b.current)); kv.current?.scale.setX(ekki0(k.current)); hj.current?.scale.setScalar(1.02 - 0.05 * Math.max(0, Math.sin(t * 5)) ** 2); if (snu.current) snu.current.rotation.y = 0.18 * Math.sin(t * 0.4) })
  return <group position={sima ? [0.1, 1.1, 0] : [1.05, 0.3, 0]}><group scale={sima ? 0.48 : 0.98}><group ref={snu}><group position={[0, -MID, 0]}>
    <mesh geometry={l.hud} material={hud} renderOrder={5} raycast={() => null} />
    <group ref={br}>
      {LUNGU.map((n) => o[n] && <mesh key={n} geometry={o[n]} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#d8a0a8" transparent opacity={0.3} depthWrite={false} roughness={0.7} side={THREE.DoubleSide} /></mesh>)}
      <group ref={hj} position={[0.12, 3.75, 0.3]}>{HJ.map((n, i) => h[n] && <mesh key={n} geometry={h[n]} raycast={() => null}><Mott c={HLIT[i]} /></mesh>)}</group>
    </group>
    <group ref={kv}><mesh geometry={l.lifur} raycast={() => null}><Mott c="#8a4a38" /></mesh><mesh geometry={l.magi} raycast={() => null}><Mott c="#d89a78" /></mesh><mesh geometry={l.milta} raycast={() => null}><Mott c="#7a4a90" /></mesh></group>
  </group></group>
    <Merki position={[-1.75, -1.75, 0.5]} texti="Hægri" flokkur="daufur" /><Merki position={[1.75, -1.75, 0.5]} texti="Vinstri" flokkur="daufur" /></group>
    <Merki key={v} position={[0, sima ? -1.45 : -2.95, 0]} texti={['Hjartað vísar til vinstri', 'Allt er speglað', 'Aðeins hluti er speglaður'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Berkjurnar ---------- */
const GREINAR: P3[][] = [[[-0.33, 4.05, -0.05], [-0.6, 3.65, 0], [-0.92, 3.15, 0.15]], [[-0.33, 4, -0.1], [-0.5, 3.5, -0.2], [-0.6, 3.02, -0.25]], [[-0.36, 4.1, 0], [-0.65, 3.85, 0.35], [-0.88, 3.6, 0.55]], [[0.36, 4.02, -0.05], [0.65, 3.6, 0], [0.95, 3.1, 0.1]], [[0.36, 3.98, -0.1], [0.55, 3.45, -0.2], [0.68, 2.98, -0.25]], [[0.4, 4.1, 0], [0.7, 3.85, 0.4], [0.92, 3.55, 0.6]]]
/** Rör sem er mjótt en getur þanist út í poka í endann. */
function Vikk({ p, k }: { p: P3[]; k: { current: number } }) {
  const [g, m, n, u] = useMemo(() => { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), 50, 1, 20), n = (g.attributes.normal.array as Float32Array).slice(), m = (g.attributes.position.array as Float32Array).slice(), u = new Float32Array(m.length / 3); for (let i = 0; i < m.length; i++) m[i] -= n[i]; for (let i = 0; i < u.length; i++) u[i] = Math.floor(i / 21) / 50; return [g, m, n, u] as const }, [p]), fyrr = useRef(-1)
  useFrame(() => { if (Math.abs(k.current - fyrr.current) < 0.002) return; fyrr.current = k.current; const a = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) { const q = u[i], lok = Math.sqrt(Math.max(0, 1 - S(q, 0.86, 1) ** 2)), r = lok * (0.055 - 0.02 * q + k.current * (0.115 * S(q, 0.12, 0.6) + 0.02 * Math.sin(q * 26))); a.setXYZ(i, m[i * 3] + n[i * 3] * r, m[i * 3 + 1] + n[i * 3 + 1] * r, m[i * 3 + 2] + n[i * 3 + 2] * r) } a.needsUpdate = true; g.computeVertexNormals() })
  return <mesh geometry={g} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#e08a80" transparent opacity={0.5} depthWrite={false} roughness={0.45} side={THREE.DoubleSide} /></mesh>
}
interface Berkja { vikk: number; slim: number; rennsli: number; bakt: number; lyf?: number }
function Berkjur({ a, merki, lykill }: { a: Berkja; merki: string; lykill: string }) {
  const sima = useSima(), o = useNet('ondun'), vi = useMjukt(a.vikk, 1), sl = useMjukt(a.slim, 1), re = useMjukt(a.rennsli, 1), ba = useMjukt(a.bakt, 0.8), ly = useMjukt(a.lyf ?? 0, 1), T = useRef(0), snu = useRef<THREE.Group>(null)
  const F = useMemo(() => GREINAR.map((p) => new THREE.CatmullRomCurve3([...p].reverse().map((q) => new THREE.Vector3(...q)))), []), UPPI = useMemo(() => [-1, 1].map((s) => new THREE.CatmullRomCurve3([[0.36 * s, 4.05, -0.05], [0.12 * s, 4.42, 0], [0, 4.8, 0.05], [0, 5.45, 0.08]].map((q) => new THREE.Vector3(...(q as P3))))), [])
  useFrame(({ clock }, dt) => { T.current += Math.min(dt, 0.05) * re.current; if (snu.current) snu.current.rotation.y = 0.35 * Math.sin(clock.elapsedTime * 0.35) })
  return <group position={sima ? [0.1, 1.1, 0] : [1.05, 0.35, 0]}><group scale={sima ? 0.78 : 1.62}><group ref={snu}><group position={[0, -4.05, 0]}>
    {LUNGU.map((n) => o[n] && <mesh key={n} geometry={o[n]} renderOrder={6} raycast={() => null}><meshPhysicalMaterial color="#d8a0b0" transparent opacity={0.13} depthWrite={false} roughness={0.7} /></mesh>)}
    {['barki', 'berkjur'].map((n) => o[n] && <mesh key={n} geometry={o[n]} renderOrder={3} raycast={() => null}><meshPhysicalMaterial color="#d0a8a0" transparent opacity={0.45} depthWrite={false} roughness={0.5} /></mesh>)}
    {GREINAR.map((p, i) => <Vikk key={i} p={p} k={vi} />)}
    <Agnir n={210} litur={SLIM} ljos={0.18} f={(i, t, q) => {
      if (slembi(i, 2631) > sl.current) return false
      const g = i % 6, c = F[g], u = (slembi(i, 2632) ** 1.6 + T.current * 0.16) % 1, w = i * 2.4, d = 0.02 + 0.09 * vi.current * (1 - S(u, 0.35, 0.85)) * Math.sqrt(slembi(i, 2633))
      if (u < 0.6) c.getPoint(0.06 + u / 0.6 * 0.94, q.position); else UPPI[g < 3 ? 0 : 1].getPoint((u - 0.6) / 0.4, q.position)
      q.position.x += d * Math.cos(w); q.position.y += d * Math.sin(w) + 0.004 * Math.sin(t * 2 + i); q.position.z += d * Math.sin(w * 1.7)
      q.scale.setScalar((0.028 + 0.022 * slembi(i, 2634) * (1 + vi.current)) * Math.min(1, (1 - u) * 12, u * 14 + (1 - re.current)))
    }}><icosahedronGeometry args={[1, 2]} /></Agnir>
    <Agnir n={60} litur={BAKT} ljos={0.2} f={(i, t, q) => { const s = S(ba.current, 0.8 * slembi(i, 2635), 0.8 * slembi(i, 2635) + 0.2); if (s < 0.03) return false; const w = i * 2.4 + 0.2 * t, d = 0.13 * Math.sqrt(slembi(i, 2636)); F[i % 6].getPoint(0.05 + 0.4 * slembi(i, 2637), q.position); q.position.x += d * Math.cos(w); q.position.y += d * Math.sin(w); q.position.z += 0.07; q.rotation.set(0, i, i); q.scale.setScalar(s) }}><capsuleGeometry args={[0.014, 0.045, 6, 12]} /></Agnir>
    <Agnir n={48} litur="#60c8e8" ljos={0.4} f={(i, t, q) => { const s = S(ly.current, 0.6 * slembi(i, 2638), 0.6 * slembi(i, 2638) + 0.3); if (s < 0.03) return false; F[i % 6].getPoint(0.05 + 0.6 * slembi(i, 2639), q.position); const w = i * 2.4 + t * 0.6; q.position.x += 0.19 * Math.cos(w); q.position.y += 0.19 * Math.sin(w); q.rotation.set(t, i, 0); q.scale.setScalar(s) }}><octahedronGeometry args={[0.03, 0]} /></Agnir>
  </group></group></group>
    <Merki key={lykill} position={[0, sima ? -1.35 : -2.95, 0]} texti={merki} flokkur="fremst" />
  </group>
}
export const Lungun = ({ v }: Senueigindi) => <Berkjur a={v ? { vikk: 1, slim: 1, rennsli: 0.03, bakt: 1 } : { vikk: 0, slim: 0.25, rennsli: 1, bakt: 0 }} lykill={'l' + v} merki={v ? 'Víðar berkjur fullar af slími' : 'Slímið fer upp og út'} />
export const Medferdin = ({ v }: Senueigindi) => <Berkjur a={v ? { vikk: 1, slim: 0.7, rennsli: 0.12, bakt: 0.06, lyf: 1 } : { vikk: 1, slim: 0.4, rennsli: 1, bakt: 0.45 }} lykill={'m' + v} merki={v ? 'Bakteríum fækkar' : 'Slímið losnar og kemst upp'} />

/* ---------- Sáðfrumur ---------- */
const HALI = 22
export function Sadfrumur({ v }: Senueigindi) {
  const lif = useMjukt(v ? 0 : 1, 1.4), T = useRef(0), M = 9, li = useMemo(() => new THREE.CapsuleGeometry(0.04, 0.1, 4, 10), [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) * lif.current })
  const st = (i: number, t: number): P3 => { const u = (slembi(i, 2641) * 8.4 + T.current * (0.7 + 0.4 * slembi(i, 2642))) % 8.4; return [u - 4 + 0.05 * Math.sin(t * 0.8 + i), ((i % M) / (M - 1) - 0.5) * 3.8 + 0.06 * Math.sin(t * 0.7 + i * 2), (slembi(i, 2643) - 0.5) * 1.6] }
  const syn = (x: number) => K(Math.min(x + 3.7, 3.7 - x) * 2.5, 0, 1)
  return <Rammi y={0.35} snu={[0.12, -0.2, 0]}>
    <Agnir n={M} litur="#e8d8f0" ljos={0.12} f={(i, t, o) => { const [x, y, z] = st(i, t); o.position.set(x, y, z); o.scale.set(0.24, 0.15, 0.1).multiplyScalar(syn(x)) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={M * HALI} litur="#b8a0d0" ljos={0.1} f={(i, t, o) => {
      const c = Math.floor(i / HALI), j = i % HALI, [x, y, z] = st(c, t), l = lif.current, w = T.current * 13 + c, f = (q: number) => l * 0.018 * q * Math.sin(w - q * 0.5) + (1 - l) * 0.0009 * q * q * (slembi(c, 2644) - 0.5)
      const dy = f(j + 1) - f(j); o.position.set(x - 0.22 - (j + 0.5) * 0.078, y + f(j) + dy / 2, z); o.rotation.z = Math.atan2(-dy, 0.078) + Math.PI / 2; o.scale.set(1.25 - j * 0.045, Math.hypot(dy, 0.078) / 0.078, 1.25 - j * 0.045).multiplyScalar(syn(x))
    }}><primitive object={li} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Halinn slær ekki' : 'Halinn knýr sáðfrumuna áfram'} flokkur="fremst" />
  </Rammi>
}

export const Tolur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[40, 10, 17][v]} lit={['#5aa8e0', '#c890e0', '#e06a70'][v]} />
export const Erfdir = ({ v }: Senueigindi) => <Vikjandi v={v} nr={5} haed={0.5} merki={['Tvö heil gen: 25% líkur', 'Eitt breytt gen, arfberi: 50% líkur', 'Tvö breytt gen: 25% líkur']} />

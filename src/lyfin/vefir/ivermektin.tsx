import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import GLUCL from '../../data/mork/glucl.json'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { lerp, type P3 } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'
import { Tharmaveggur } from './sameiginlegt/tharmur'

const LYF = '#ff6fc8', KLOR = '#7ee05a', GLU = '#ffb02e'

/* ---------- Klóríðgöngin ---------- */
const D = GLUCL as unknown as { ein: { n: string; c: P3; as: P3; horn: number; t: P3 }[]; ivm: Sameind[]; glu: Sameind[] }
const HR = 6.4, LITIR = [['#4f9fc4', '#1c4c66'], ['#7c8fd8', '#333f80'], ['#4fb3a2', '#1b5a50']]
export function Gongin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-glucl'), T = useTimi(lyf), hl = useRef<(THREE.Group | null)[]>([]), lg = useRef<(THREE.Group | null)[]>([]), gg = useRef<(THREE.Group | null)[]>([]), opid = useRef(lyf ? 1 : 0), klukka = useRef(0), fl = useRef(Array.from({ length: 34 }, (_, i) => i / 34))
  const e0 = useVef({ a: LITIR[0][0], b: LITIR[0][1], tid: 1.8, hryf: 0.04 }), e1 = useVef({ a: LITIR[1][0], b: LITIR[1][1], tid: 1.8, hryf: 0.04 }), e2 = useVef({ a: LITIR[2][0], b: LITIR[2][1], tid: 1.8, hryf: 0.04 }), ef = [e0, e1, e2], as = useMemo(() => D.ein.map((e) => new THREE.Vector3(...e.as)), [])
  useFrame((_, dt) => {
    klukka.current += Math.min(dt, 0.05); const t = T.current, u = (t % HR) / HR
    // Án lyfs opnast göngin stutt þegar glútamat sest. Með lyfi opnast þau hægt og haldast opin.
    const m = lyf ? mjuk(2, 4.4, t) : mjuk(0.3, 0.38, u) * (1 - mjuk(0.58, 0.68, u)); opid.current += (m - opid.current) * Math.min(1, dt * 8); const lok = 1 - opid.current
    D.ein.forEach((e, i) => { const o = hl.current[i]; if (!o) return; o.quaternion.setFromAxisAngle(as[i], e.horn * lok); o.position.set(e.c[0] + e.t[0] * lok, e.c[1] + e.t[1] * lok, e.c[2] + e.t[2] * lok) })
    lg.current.forEach((o, i) => { if (!o) return; const k = mjuk(0.2 + i * 0.35, 2.2 + i * 0.35, t), s = (i % 2 ? 1 : -1); o.position.set((1 - k) * s * 2.6, 0.15 * Math.sin(t + i) * (1 - k), (1 - k) * 0.7); o.scale.setScalar(Math.max(0.001, lyf ? Math.min(1, t * 1.5) : 0)); o.visible = lyf })
    gg.current.forEach((o, i) => { if (!o) return; const k = lyf ? 0 : mjuk(0.08 + i * 0.02, 0.28, u) * (1 - mjuk(0.52, 0.72, u)), a = i * 2.1 + 0.6; o.position.set((1 - k) * Math.cos(a) * 1.6, (1 - k) * 1.5, (1 - k) * 0.9); o.visible = !lyf; o.scale.setScalar(Math.min(1, 0.15 + k * 1.3)) })
    fl.current.forEach((v, i) => { const ig = v > 0.36 && v < 0.74, bid = opid.current < 0.55 && v > 0.33 && v < 0.4; if (!bid) fl.current[i] = (v + Math.min(dt, 0.05) * (ig ? 0.26 : 0.13) * (0.6 + 0.8 * slembi(i, 1470))) % 1 })
  })
  return <group position={sima ? [0.05, 0.1, 0] : [1.2, -1.2, 0]} scale={sima ? 0.62 : 1.06} rotation={[0.06, -0.06, 0]}>
    <Fitulag w={sima ? 6.4 : 11} d={1.5} k={1.36} gat={(x, z) => Math.hypot(x, z * 0.9) < 1.62} />
    {D.ein.map((e, i) => <group key={e.n} ref={(o) => { hl.current[i] = o }} position={e.c}><mesh geometry={g[e.n]} material={ef[Number(e.n[1])]} position={[-e.c[0], -e.c[1], -e.c[2]]} raycast={() => null} /></group>)}
    {D.ivm.map((m, i) => <group key={i} ref={(o) => { lg.current[i] = o }}><Lyfjasameind m={m} r={0.052} kol={LYF} /></group>)}
    {D.glu.map((m, i) => <group key={i} ref={(o) => { gg.current[i] = o }}><Lyfjasameind m={m} r={0.065} kol={GLU} /></group>)}
    {/* Klóríð: safnast við hliðið þegar það er lokað og fer inn þegar það opnast */}
    <Agnir n={34} litur={KLOR} ljos={0.22} r={0.1} f={(i, t, o) => {
      const v = fl.current[i], a = i * 2.4, n = mjuk(0, 0.33, v), ut = mjuk(0.74, 1, v), r = lerp(lerp(1.5, 0.1, n), 1.7, ut), y = v < 0.36 ? lerp(4.9, 1.05, v / 0.36) : v < 0.74 ? lerp(1.05, -1.15, (v - 0.36) / 0.38) : lerp(-1.15, -2.1, (v - 0.74) / 0.26), b = opid.current < 0.55 && v > 0.33 && v < 0.4
      o.position.set(Math.cos(a) * r + 0.05 * Math.sin(t * 3 + i) + (b ? 0.3 * Math.cos(a) : 0), y + (b ? 0.55 * slembi(i, 1453) + 0.06 * Math.sin(t * 5 + i) : 0), 0.18 + 0.3 * Math.sin(a) * (1 - n * 0.4)); o.scale.setScalar(Math.min(1, v * 12, (1 - v) * 7))
    }} />
    <Merki position={[1.35, 3.4, 0.2]} hlid={sima ? 14 : 60} texti={sima ? 'Göng' : 'Klóríðgöng ormsins'} flokkur="lina" />
    <Merki position={[-0.2, 1.3, 0.6]} hlid={sima ? -16 : -110} texti={lyf ? 'Göngin haldast opin' : 'Klóríð fer inn í gusum'} flokkur={`lina${lyf ? ' fremst' : ''}`} />
    {lyf && <Merki position={[1.15, 0.5, 0.35]} hlid={sima ? 14 : 70} texti="Lyfið heldur þeim í sundur" flokkur="lina fremst" />}
    <Merki position={[sima ? -1.7 : -3.3, -1.45, 0.4]} texti="Inni í taug ormsins" flokkur="daufur" />
  </group>
}

/* ---------- Ormur í þörmunum ---------- */
/** Slöngulaga net sem fylgir miðlínu f(s) með geisla r(s), reiknað í hverjum ramma. */
function Slanga({ n = 90, m = 18, efni, f, r, rod = 0 }: { n?: number; m?: number; efni: THREE.Material; f: (s: number, o: THREE.Vector3) => void; r: (s: number) => number; rod?: number }) {
  const g = useMemo(() => { const q = new THREE.BufferGeometry(), ix: number[] = []; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; ix.push(a, b, a + 1, b, b + 1, a + 1) } q.setAttribute('position', new THREE.BufferAttribute(new Float32Array((n + 1) * (m + 1) * 3), 3)); q.setAttribute('normal', new THREE.BufferAttribute(new Float32Array((n + 1) * (m + 1) * 3), 3)); q.setIndex(ix); return q }, [n, m])
  const v = useMemo(() => [0, 1, 2, 3, 4].map(() => new THREE.Vector3()), [])
  useFrame(() => {
    const p = g.attributes.position as THREE.BufferAttribute, nr = g.attributes.normal as THREE.BufferAttribute, [a, b, t, h, z] = v
    for (let i = 0; i <= n; i++) { const s = i / n; f(s, a); f(Math.min(1, s + 0.004), b); f(Math.max(0, s - 0.004), t); t.subVectors(b, t).normalize(); z.set(0, 0, 1); h.crossVectors(z, t).normalize(); z.crossVectors(t, h).normalize(); const k = r(s)
      for (let j = 0; j <= m; j++) { const w = (j / m) * Math.PI * 2, c = Math.cos(w), d = Math.sin(w), q = i * (m + 1) + j; nr.setXYZ(q, h.x * c + z.x * d, h.y * c + z.y * d, h.z * c + z.z * d); p.setXYZ(q, a.x + (h.x * c + z.x * d) * k, a.y + (h.y * c + z.y * d) * k, a.z + (h.z * c + z.z * d) * k) } }
    p.needsUpdate = nr.needsUpdate = true
  })
  return <mesh geometry={g} material={efni} frustumCulled={false} renderOrder={rod} raycast={() => null} />
}
const KOK = 0.34
export function Ormurinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), K = useMjukt(lyf ? 1 : 0, 0.45), T = useTimi(lyf), fasi = useRef(0), dael = useRef(0)
  const hud = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e8c9b0', transparent: true, opacity: 0.36, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.2, depthWrite: false }), []), kok = useVef({ a: '#d85a6a', b: '#7c1f30', tid: 4, hryf: 0.03, gljai: 0.4 }), gorn = useVef({ a: '#b98a3c', b: '#5c3e12', tid: 4, hryf: 0.04, gljai: 0.2 })
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); fasi.current += d * lerp(1.5, 0.03, K.current); dael.current += d * lerp(9, 0.2, K.current) })
  /** Miðlína ormsins frá haus (0) að hala (1). Lamaður ormur réttir úr sér, losnar frá veggnum og rekur af stað. */
  const lina = (s: number, o: THREE.Vector3) => {
    const k = K.current, rek = lyf ? mjuk(4, 12, T.current) : 0, x = lerp(-4.5, 4.6, s), A = lerp(0.72, 0.16, k) * lerp(0.45, 1, s), ph = s * 9.2 - fasi.current * 2, haus = 1 - mjuk(0, 0.2, s)
    o.set(x + 0.14 * Math.cos(ph) * (1 - k) + rek * 0.9, 0.72 + A * Math.sin(ph) - haus * lerp(1.15, 0.8, k) * (1 - rek * 0.8) + rek * 0.55 + 0.25 * k * Math.sin(s * 3.1), 0.95 + 0.2 * Math.sin(s * 5))
  }
  const radi = (s: number) => 0.46 * Math.min(1, Math.sqrt(s / 0.05 + 0.12)) * (1 - 0.92 * mjuk(0.8, 1, s)), pumpa = () => Math.max(0, Math.sin(dael.current)) * (1 - K.current * 0.9), v = useMemo(() => new THREE.Vector3(), [])
  return <group position={sima ? [0.1, 1.05, 0] : [1, 0.15, 0]} scale={sima ? 0.52 : 0.86}>
    <group position={[0, 0.1, -0.35]} scale={[1.28, 1.05, 1]}><Tharmaveggur /></group>
    <Slanga efni={kok} m={16} f={(s, o) => lina(0.02 + s * KOK, o)} r={(s) => (0.13 + 0.05 * Math.sin(s * 3.14) + 0.1 * mjuk(0.78, 0.9, s) * (1 - mjuk(0.94, 1, s))) * (1 + 0.24 * pumpa())} />
    <Slanga efni={gorn} m={14} f={(s, o) => { lina(KOK + 0.02 + s * 0.58, o); o.y -= 0.12 }} r={(s) => 0.13 * (1 - 0.6 * mjuk(0.8, 1, s))} />
    {/* Egg í móðurinni, og egg sem hún hefur orpið í slímhúðina */}
    <Agnir n={9} litur="#f2e2b4" ljos={0.12} f={(i, _t, o) => { lina(0.44 + i * 0.043, v); o.position.set(v.x, v.y + 0.16, v.z + 0.06); o.rotation.set(0, 0, 0.2 + i); o.scale.set(1.35, 0.9, 0.9) }}><sphereGeometry args={[0.13, 20, 14]} /></Agnir>
    <Agnir n={7} litur="#f2e2b4" ljos={0.1} f={(i, t, o) => { const s = lyf ? 1 : mjuk(0, 1, ((t * 0.12 + i / 7) % 1) * 5); o.position.set(1.1 + i * 0.72 + 0.2 * slembi(i, 1454), -1.35 - 0.5 * slembi(i, 1455), 0.55); o.rotation.set(0, 0, i * 1.4); o.scale.set(1.35, 0.9, 0.9).multiplyScalar(s) }}><sphereGeometry args={[0.12, 20, 14]} /></Agnir>
    {/* Taugakerfi ormsins: boðin hlaupa eftir kviðstrengnum og hætta með lyfinu */}
    <Agnir n={46} litur="#ffd84a" ljos={0.7} r={0.045} f={(i, _t, o) => { const s = 0.05 + (i / 46) * 0.86, p = Math.max(0, Math.sin(fasi.current * 6 - i * 0.55)); lina(s, v); o.position.set(v.x, v.y - radi(s) * 0.72, v.z + radi(s) * 0.55); o.scale.setScalar(0.7 + 1.1 * p * (1 - K.current)) }} />
    <Slanga efni={hud} f={lina} r={radi} n={120} m={26} rod={5} />
    {/* Fæða sem ormurinn dælir í sig */}
    <Agnir n={16} litur="#8ed06a" ljos={0.3} r={0.055} f={(i, t, o) => { if (K.current > 0.9) return false; const u = (i / 16 + t * 0.16) % 1; lina(u * 0.4, v); const l = mjuk(0, 0.12, u); o.position.set(lerp(v.x - 0.9 + 0.5 * slembi(i, 1456), v.x, l), lerp(v.y - 0.5 + slembi(i, 1457), v.y, l), v.z + 0.12); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 8) * (1 - K.current)) }} />
    {lyf && <Agnir n={90} litur={LYF} ljos={0.5} f={(i, t, o) => { const u = (slembi(i, 1458) + t * 0.05) % 1, s = 0.04 + 0.9 * slembi(i, 1459), q = mjuk(0.1, 0.6, u); lina(s, v); const a = slembi(i, 1460) * 3.14; o.position.set(lerp(v.x - 1.6, v.x + 0.1 * Math.cos(a), q), lerp(3.6, v.y + Math.sin(a) * radi(s) * 0.7, q), lerp(1.2, v.z + 0.4 * Math.sin(a), q)); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * K.current) }}><octahedronGeometry args={[0.095, 0]} /></Agnir>}
    <Merki position={[2.6, 1.75, 1]} hlid={sima ? 0 : 40} texti={lyf ? 'Lamaður ormur' : 'Þráðormur'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[-2.9, 1.5, 1.3]} hlid={sima ? 0 : -30} texti={lyf ? 'Kokið hættir að dæla' : 'Kokið dælir inn fæðu'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[3.6, -1.5, 0.8]} texti="Egg" flokkur="daufur" />
    {!sima && <Merki position={[-1.2, -1.75, 0.7]} texti="Þarmaveggur" flokkur="daufur" />}
  </group>
}

/* ---------- Kláðamaur í hornlaginu ---------- */
const HL = 9, HD = 21, gangY = (x: number) => lerp(2.75, 1.28, mjuk(-5.6, -3, x)), GR = 0.62, MX = 2.05
function Maur({ K }: { K: React.RefObject<number> }) {
  const bol = useVef({ a: '#e6c078', b: '#94622a', tid: 3, hryf: 0.02, gljai: 0.45 }), fot = useVef({ a: '#b9753c', b: '#6a3a14', tid: 3, hryf: 0.02, gljai: 0.5 }), har = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d8c090', roughness: 0.5 }), []), f = useRef<(THREE.Group | null)[]>([]), b = useRef<THREE.Group>(null), fa = useRef(0)
  /** Bolurinn er kúptur með fínum rákum þvert yfir. */
  const g = useMemo(() => { const q = new THREE.SphereGeometry(1, 120, 80), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), rak = 0.014 * Math.sin(x * 46 + 1.5 * Math.cos(z * 3)) * (y > -0.3 ? 1 : 0.3), k = 1 + rak - 0.07 * Math.exp(-(((x - 0.28) / 0.07) ** 2)); p.setXYZ(i, x * 0.98 * k, y * (y > 0 ? 0.62 : 0.34) * k, z * 0.76 * k) } q.computeVertexNormals(); return q }, [])
  const FAETUR = useMemo(() => [0, 1, 2, 3].flatMap((i) => [1, -1].map((s) => ({ i, s }))), [])
  useFrame((_, dt) => {
    const k = K.current, d = Math.min(dt, 0.05); fa.current += d * lerp(7, 0.05, k)
    f.current.forEach((o, n) => { if (!o) return; const { i, s } = FAETUR[n], v = Math.sin(fa.current + i * 1.7 + (s > 0 ? 0 : Math.PI)) * (1 - k), y0 = [0.35, 0.8, 2.25, 2.7][i]; o.rotation.set(0, -s * (y0 + 0.28 * v + 0.35 * k), 0); (o.children[0] as THREE.Group).rotation.z = lerp(-0.32 + 0.3 * v, -1.15, k) })
    if (b.current) { b.current.position.set(0.05 * Math.sin(fa.current * 0.7) * (1 - k), 0.02 * Math.sin(fa.current) * (1 - k) - 0.05 * k, 0); b.current.rotation.set(0.62, -0.25, 0.04 * Math.sin(fa.current * 0.5) * (1 - k) - 0.06 * k) }
  })
  return <group ref={b} scale={0.76}>
    <mesh geometry={g} material={bol} raycast={() => null} />
    <group position={[1, -0.05, 0]}><mesh material={fot} scale={[0.24, 0.15, 0.2]} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /></mesh>{[1, -1].map((s) => <mesh key={s} material={fot} position={[0.2, -0.03, s * 0.07]} rotation={[0, 0, -Math.PI / 2]} raycast={() => null}><coneGeometry args={[0.055, 0.2, 14]} /></mesh>)}</group>
    {FAETUR.map(({ i, s }, n) => <group key={n} ref={(o) => { f.current[n] = o }} position={[[0.62, 0.38, -0.3, -0.58][i], -0.14, s * [0.42, 0.58, 0.56, 0.4][i]]}><group>
      <mesh material={fot} position={[0.13, 0, 0]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.1, 0.18, 8, 16]} /></mesh><mesh material={fot} position={[0.33, -0.02, 0]} rotation={[0, 0, Math.PI / 2 - 0.1]} raycast={() => null}><capsuleGeometry args={[0.065, 0.14, 8, 16]} /></mesh>
      {i < 2 ? <><mesh material={har} position={[0.5, -0.05, 0]} rotation={[0, 0, Math.PI / 2 - 0.2]} raycast={() => null}><cylinderGeometry args={[0.014, 0.014, 0.24, 8]} /></mesh><mesh material={har} position={[0.62, -0.075, 0]} raycast={() => null}><sphereGeometry args={[0.045, 14, 10]} /></mesh></> : <mesh material={har} position={[0.78, -0.08, 0]} rotation={[0, 0, Math.PI / 2 - 0.12]} raycast={() => null}><cylinderGeometry args={[0.004, 0.014, 0.8, 8]} /></mesh>}
    </group></group>)}
    {/* Stuttir broddar á bakinu */}
    <Agnir n={26} litur="#c9a468" ljos={0.05} f={(i, _t, o) => { const x = -0.55 + (i % 7) * 0.13, z = (Math.floor(i / 7) - 1.5) * 0.24; o.position.set(x, 0.62 * Math.sqrt(Math.max(0, 1 - x * x - (z / 0.76) ** 2)), z); o.rotation.set(z * 0.8, 0, 0.6) }}><coneGeometry args={[0.022, 0.11, 8]} /></Agnir>
  </group>
}
export function Maurinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), K = useMjukt(lyf ? 1 : 0, 0.5), b = useNet('blodfrumur')
  const ledur = useVef({ a: '#c0626c', b: '#642838', tid: 1.6, hryf: 0.05, gljai: 0.25 }), veggur = useVef({ a: '#8a5f42', b: '#4a2c1c', tid: 2.4, hryf: 0.05, gljai: 0.15, tvihlida: true }), kn = useVef({ a: '#6a48b0', b: '#3a2470', tid: 3, hryf: 0.03, gljai: 0.4 }), nf = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffb0a0', transparent: true, opacity: 0.4, roughness: 0.3, clearcoat: 0.7, depthWrite: false }), []), kul = useMemo(() => new THREE.SphereGeometry(0.5, 30, 22), [])
  const taug = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e8c04a', emissive: '#ffb020', emissiveIntensity: 0.3, roughness: 0.5 }), []), tt = useRef(0), tg = useMemo(() => [[[4.9, -3, 0.5], [4.2, -1.9, 0.55], [3.2, -1.2, 0.6], [2.7, -0.1, 0.62]], [[4.2, -1.9, 0.55], [4.4, -1, 0.6], [4.1, -0.1, 0.62]]].map((k) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...(p as P3)))), 50, 0.06, 12)), [])
  /** Afturveggur gangsins sem maurinn grefur. */
  const gang = useMemo(() => { const p: number[] = [], ix: number[] = [], N = 80, M = 16; for (let i = 0; i <= N; i++) { const x = lerp(-5.9, MX + 0.75, i / N), r = GR * Math.sqrt(Math.max(0.02, 1 - mjuk(0.93, 1.02, i / N))); for (let j = 0; j <= M; j++) { const a = Math.PI / 2 + (j / M) * Math.PI; p.push(x, gangY(x) + Math.sin(a) * r, 0.55 + Math.cos(a) * 0.75) } } for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, c = a + M + 1; ix.push(a, a + 1, c, c, a + 1, c + 1) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g }, [])
  useFrame((_, dt) => { tt.current += Math.min(dt, 0.05); taug.emissiveIntensity = lerp(0.3 + 0.8 * Math.max(0, Math.sin(tt.current * 5)), 0.12, K.current) })
  const inni = (x: number, y: number) => x < MX + 0.75 && Math.abs(y - gangY(x)) < GR + 0.05
  const hvit = (i: number, o: THREE.Object3D, t: number, s: number) => { const x = 0.2 + i * 0.75 + 0.15 * Math.sin(t * 0.3 + i), y = -1.2 - 0.5 * (i % 2) + 0.15 * Math.sin(t * 0.25 + i * 2); o.position.set(x, y, 1.05); o.rotation.set(0.2, 0, i + 0.1 * t); o.scale.setScalar(s) }
  return <group position={sima ? [-0.25, 0.85, 0] : [0.7, -0.25, 0]} scale={sima ? 0.56 : 0.9}>
    <mesh geometry={gang} material={veggur} raycast={() => null} />
    {/* Hornlagið: flatar, dauðar frumur í lögum, með gati þar sem gangurinn er */}
    <Agnir n={HL * HD * 2} litur="#fff" lita={(i, c) => { c.set('#c8925f').offsetHSL(0, 0, (slembi(i, 1461) - 0.5) * 0.08) }} f={(i, _t, o) => { const j = i % (HL * HD), l = Math.floor(j / HD), bak = i >= HL * HD ? 1 : 0, x = -6.7 + (j % HD) * 0.68 + (l % 2) * 0.34, y = 0.42 + l * 0.235; if (!bak && inni(x, y)) return false; if (bak && inni(x, y) && Math.abs(y - gangY(x)) < GR - 0.1) return false; o.position.set(x, y, bak ? -0.35 : 0.55); o.rotation.set(0, 0, 0.05 * Math.sin(i)); o.scale.set(1.05, 0.32, 1) }}><sphereGeometry args={[0.4, 26, 14]} /></Agnir>
    {/* Lifandi þekjufrumur undir */}
    <Agnir n={23 * 3 * 2} litur="#fff" lita={(i, c) => { c.set(['#d88a80', '#cf7a78', '#b8646c'][Math.floor(i / 23) % 3]).offsetHSL(0, 0, (slembi(i, 1462) - 0.5) * 0.05) }} f={(i, _t, o) => { const d = i % 23, l = Math.floor(i / 23) % 3, bak = i >= 69 ? 1 : 0; o.position.set(-6.6 + d * 0.6 + (l % 2) * 0.3, 0.08 - l * 0.4, 0.5 - bak * 0.7); o.scale.set(1, [0.6, 0.8, 1.05][l], 1) }}><sphereGeometry args={[0.34, 24, 16]} /></Agnir>
    <mesh material={ledur} position={[0, -2.15, -0.35]} raycast={() => null}><boxGeometry args={[13.6, 2.3, 1.5, 40, 10, 6]} /></mesh>{tg.map((q, i) => <mesh key={i} geometry={q} material={taug} raycast={() => null} />)}
    <group position={[-2.6, -2.2, 0.45]}><Aedabutur y={0} r={0.36} l={8} korn={18} /></group>
    <group position={[MX, gangY(MX) - 0.05, 0.75]}><Maur K={K} /></group>
    {/* Egg í röð og saurkorn á milli */}
    <Agnir n={5} litur="#d9c491" ljos={0.02} f={(i, _t, o) => { const x = 0.35 - i * 0.88; o.position.set(x, gangY(x) - 0.22, 0.8); o.rotation.set(0.2, 0.3, 0.25 * Math.sin(i * 2)); o.scale.set(1.45, 0.95, 0.95) }}><sphereGeometry args={[0.24, 30, 22]} /></Agnir>
    <Agnir n={22} litur="#7a4a1e" ljos={0.05} f={(i, _t, o) => { const x = 0.75 - i * 0.24; o.position.set(x + 0.1 * slembi(i, 1463), gangY(x) - 0.42 + 0.12 * slembi(i, 1464), 0.75 + 0.3 * slembi(i, 1465)); o.scale.set(1.2, 0.9, 1) }}><sphereGeometry args={[0.065, 14, 10]} /></Agnir>
    <Eintok n={5} geo={b.eosinofill ?? b.neutrofill} efni={kn} f={(i, o, t) => hvit(i, o, t, 0.24)} /><Eintok n={5} geo={kul} efni={nf} rod={5} f={(i, o, t) => hvit(i, o, t, 1)} />
    {lyf && <Agnir n={70} litur={LYF} ljos={0.55} f={(i, t, o) => { const u = (slembi(i, 1466) + t * 0.055) % 1, m = i % 3 === 0, x0 = -5.4 + 5.6 * slembi(i, 1467), x1 = m ? MX - 0.5 + 1.1 * slembi(i, 1468) : x0 + 2.4 * slembi(i, 1468), q = mjuk(0.15, 0.85, u); o.position.set(lerp(x0, x1, q), lerp(-2.2, m ? 1.2 : 0.25 + 0.5 * slembi(i, 1469), q), lerp(0.95, 1.2, q)); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * K.current) }}><octahedronGeometry args={[0.095, 0]} /></Agnir>}
    <Merki position={[MX + 0.35, 2.15, 1]} hlid={sima ? 0 : 60} texti={lyf ? 'Maurinn lamast' : 'Kláðamaur'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[-1.4, 1.95, 1]} hlid={sima ? 0 : -40} texti={lyf ? 'Eggin þola lyfið' : 'Egg í ganginum'} flokkur={lyf ? 'fremst' : ''} />
    {!sima && <><Merki position={[4.2, 0.75, 1]} texti="Hornlag" flokkur="daufur" /><Merki position={[3.9, -0.95, 0.9]} hlid={20} texti="Taugaendi" flokkur="daufur" /></>}
    <Merki position={[0.7, -1.35, 1.3]} hlid={sima ? 0 : -50} texti="Hvít blóðkorn" flokkur="daufur" />
  </group>
}

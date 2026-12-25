import { useMemo, useRef, type ReactNode, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { useSima } from '../Litningar'

const S = THREE.MathUtils.smoothstep, K = THREE.MathUtils.clamp

/* ---------- Fylgjan ---------- */
/** Veggurinn á milli blóðs móður og fósturs, í fellingum. */
const veggx = (y: number, z: number) => 0.55 * Math.sin(y * 2.6) + 0.12 * Math.sin(y * 6 + z * 3)
const VEGGUR = (() => { const g = new THREE.PlaneGeometry(4.6, 2, 120, 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getX(i), z = p.getY(i); p.setXYZ(i, veggx(y, z), y, z) } g.computeVertexNormals(); return g })()
/** Móðir til vinstri, fóstur til hægri. v = 1: áfengi jafnast út báðum megin. */
export function Fylgjan({ v }: Senueigindi) {
  const sima = useSima(), t0 = useTimi(v), k = useMjukt(v, 1.2)
  const nafli = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 30 }, (_, i) => new THREE.Vector3(3.15 + 0.22 * Math.sin(i * 0.7), -2.3 + i * 0.158, 0.22 * Math.cos(i * 0.7)))), 160, 0.13, 14), [])
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.2, 0]} scale={sima ? 0.45 : 0.95} rotation={[0.08, -0.25, 0]}>
    <mesh geometry={VEGGUR} raycast={() => null}><meshPhysicalMaterial color="#b8607a" side={THREE.DoubleSide} transparent opacity={0.85} roughness={0.6} clearcoat={0.25} envMapIntensity={0.3} /></mesh>
    {/* Rauð blóðkorn báðum megin */}
    <Agnir n={46} litur="#b8323c" ljos={0.08} r={0.17} f={(i, t, o) => { const h = i % 2, u = (slembi(i, 1) + t * (0.05 + 0.03 * slembi(i, 2))) % 1, y = h ? 2.2 - u * 4.4 : u * 4.4 - 2.2, z = (slembi(i, 3) - 0.5) * 1.7, x = 0.45 + slembi(i, 4) * 1.75; o.position.set(veggx(y, z) + (h ? x : -x), y, z); o.rotation.set(t * 0.4 + i, i * 2, 0); o.scale.set(1, 1, 0.42) }} />
    <Agnir n={44} litur="#6fc4f0" ljos={0.2} r={0.075} f={(i, t, o) => { const u = (slembi(i, 5) + t * 0.13) % 1, y = (slembi(i, 6) - 0.5) * 4, z = (slembi(i, 7) - 0.5) * 1.7; o.position.set(veggx(y, z) + (u - 0.5) * 4.6, y + 0.12 * Math.sin(t + i), z); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Agnir n={16} litur="#a898a8" ljos={0.05} r={0.07} f={(i, t, o) => { const u = (slembi(i, 8) + t * 0.1) % 1, y = (slembi(i, 9) - 0.5) * 4, z = (slembi(i, 10) - 0.5) * 1.7; o.position.set(veggx(y, z) - (u - 0.5) * 4.6, y, z); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    {/* Áfengið byrjar allt móðurmegin og helmingurinn fer yfir */}
    <Agnir n={120} litur="#ffc84a" ljos={0.35} r={0.085} f={(i, t, o) => {
      if (k.current < 0.04) return false; const y = (slembi(i, 11) - 0.5) * 4.2 + 0.2 * Math.sin(t * 0.7 + i), z = (slembi(i, 12) - 0.5) * 1.7, fra = -0.3 - slembi(i, 13) * 2, yfir = i % 2 ? S(t0.current, 0.8 + slembi(i, 14) * 3, 2.3 + slembi(i, 14) * 3) : 0
      o.position.set(veggx(y, z) + fra + yfir * (2.3 + 2 * (slembi(i, 13) - 0.5) * 0.9 + 0.3) + 0.08 * Math.sin(t * 1.3 + i * 2), y, z); o.scale.setScalar(k.current)
    }} />
    <mesh geometry={nafli} raycast={() => null}><meshPhysicalMaterial color="#7a5aa8" roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
    <Merki position={[-1.9, 2.6, 0]} texti="Blóð móður" flokkur="daufur" /><Merki position={[1.7, 2.6, 0]} texti="Blóð fósturs" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Jafn mikið báðum megin' : 'Næring yfir, úrgangur til baka'} flokkur="fremst" />
  </group>
}

/* ---------- Fóstrið ---------- */
/** Rör með breytilegum gildleika: hver punktur er x, y, z og geisli. */
function rennsli(p: number[][], n = 90, m = 32) {
  const c = new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], q[2])), false, 'centripetal'), r = new THREE.CatmullRomCurve3(p.map((q, i) => new THREE.Vector3(i, q[3], 0)), false, 'centripetal')
  const F = c.computeFrenetFrames(n, false), stad: number[] = [], ix: number[] = []
  for (let i = 0; i <= n; i++) { const u = i / n, q = c.getPoint(u), R = Math.max(0.002, r.getPoint(u).y); for (let j = 0; j <= m; j++) { const a = (j / m) * Math.PI * 2, d = F.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(F.binormals[i], Math.sin(a)); stad.push(q.x + d.x * R, q.y + d.y * R, q.z + d.z * R) } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; ix.push(a, b, a + 1, b, b + 1, a + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(stad, 3)); g.setIndex(ix); g.computeVertexNormals(); return g
}
const VISIR = rennsli([[0.25, 1.15, 0, 0.02], [0.1, 1.2, 0, 0.46], [-0.22, 1.2, 0, 0.56], [-0.6, 0.98, 0, 0.55], [-0.92, 0.42, 0, 0.5], [-0.95, -0.4, 0, 0.47], [-0.62, -1.12, 0, 0.38], [0, -1.42, 0, 0.25], [0.45, -1.28, 0, 0.13], [0.6, -1.02, 0, 0.01]])
const BUKUR = rennsli([[0.02, 0.95, 0, 0.3], [-0.3, 0.55, 0, 0.42], [-0.68, 0.05, 0, 0.66], [-0.72, -0.65, 0, 0.74], [-0.38, -1.3, 0, 0.66], [0.08, -1.55, 0, 0.42], [0.3, -1.5, 0, 0.02]])
const ARMUR = rennsli([[-0.42, 0.42, 0.48, 0.02], [-0.32, 0.3, 0.6, 0.2], [0.02, -0.25, 0.74, 0.17], [0.4, -0.38, 0.66, 0.15], [0.78, 0.12, 0.5, 0.12], [0.88, 0.32, 0.45, 0.15], [0.95, 0.5, 0.42, 0.01]], 60, 20)
const LEGGUR = rennsli([[-0.25, -1.2, 0.34, 0.02], [0.05, -1.15, 0.48, 0.3], [0.75, -0.78, 0.5, 0.24], [1.02, -0.92, 0.46, 0.2], [0.92, -1.5, 0.4, 0.15], [0.95, -1.82, 0.38, 0.13], [1.25, -1.92, 0.38, 0.12], [1.5, -1.88, 0.38, 0.01]], 70, 20)
const STRENGUR = rennsli([[0, -0.45, 0, 0.12], [0.5, -0.3, -0.3, 0.12], [1.35, -0.25, -0.55, 0.11], [1.9, 0.35, -0.6, 0.11], [2.35, 1.1, -0.7, 0.11], [2.15, 1.9, -0.8, 0.12]], 90, 16)
const HUD = '#c08478'
const Efni = ({ c = HUD }: { c?: string }) => <meshPhysicalMaterial color={c} roughness={0.6} clearcoat={0.25} envMapIntensity={0.3} />
function Stig({ a, stig, children }: { a: RefObject<number>; stig: number; children: ReactNode }) {
  const g = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const q = g.current; if (!q) return; const s = Math.max(0, 1 - Math.abs(a.current - stig) * 1.7); q.visible = s > 0.02; q.scale.setScalar(Math.max(0.01, s)); q.rotation.y = 0.3 * Math.sin(clock.elapsedTime * 0.5) - 0.1; q.position.y = 0.06 * Math.sin(clock.elapsedTime * 0.9) })
  return <group ref={g}>{children}</group>
}
/** Þrjú stig þroskans. Gyllti ljóminn sýnir hvað er viðkvæmast. */
export function Fostrid({ v }: Senueigindi) {
  const sima = useSima(), a = useMjukt(v, 1.8), hjarta = useRef<THREE.Mesh>(null), ljomi = useRef<(THREE.MeshPhysicalMaterial | null)[]>([])
  useFrame(({ clock }) => { const t = clock.elapsedTime; hjarta.current?.scale.setScalar(0.27 * (1 + 0.1 * Math.max(0, Math.sin(t * 7)))); ljomi.current.forEach((m) => { if (m) m.emissiveIntensity = 0.1 + 0.06 * Math.sin(t * 2.2) }) })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.3, 0]} scale={sima ? 0.45 : 0.95}>
    <Stig a={a} stig={0}>
      <mesh position={[0, 0.02, 0]} scale={[1.55, 0.17, 1.05]} raycast={() => null}><sphereGeometry args={[1, 56, 36]} /><meshPhysicalMaterial ref={(m) => { ljomi.current[0] = m }} color="#c88878" emissive="#ffb84a" emissiveIntensity={0.3} roughness={0.6} /></mesh>
      <mesh position={[0, 0.14, 0]} scale={[1.62, 1.35, 1.12]} renderOrder={4} raycast={() => null}><sphereGeometry args={[1, 56, 36, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshPhysicalMaterial color="#8ab4e0" transparent opacity={0.1} depthWrite={false} side={THREE.DoubleSide} roughness={0.2} /></mesh>
      <mesh position={[0, -0.1, 0]} scale={[1.45, 1.75, 1.05]} renderOrder={3} raycast={() => null}><sphereGeometry args={[1, 56, 36, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /><meshPhysicalMaterial color="#c8a040" transparent opacity={0.22} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} /></mesh>
    </Stig>
    <Stig a={a} stig={1}><group scale={1.12}>
      <mesh geometry={VISIR} raycast={() => null}><meshPhysicalMaterial ref={(m) => { ljomi.current[1] = m }} color={HUD} emissive="#ffb84a" emissiveIntensity={0.1} roughness={0.6} clearcoat={0.25} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0.38, 1.12, 0]} rotation={[0, 0, -0.55]} scale={[0.82, 0.66, 0.6]} raycast={() => null}><sphereGeometry args={[1, 48, 36]} /><meshPhysicalMaterial ref={(m) => { ljomi.current[3] = m }} color={HUD} emissive="#ffb84a" emissiveIntensity={0.1} roughness={0.6} clearcoat={0.25} envMapIntensity={0.3} /></mesh>
      <mesh ref={hjarta} position={[-0.2, 0.2, 0]} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /><Efni c="#c8323c" /></mesh>
      {[-1, 1].map((s) => <group key={s}><mesh position={[0.62, 1.02, s * 0.55]} scale={[0.13, 0.13, 0.07]} raycast={() => null}><sphereGeometry args={[1, 24, 18]} /><Efni c="#2a1a30" /></mesh>
        <mesh position={[-0.62, 0.02, s * 0.5]} rotation={[0, 0, 0.5]} scale={[0.3, 0.19, 0.16]} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /><Efni /></mesh><mesh position={[-0.35, -1.05, s * 0.34]} rotation={[0, 0, 0.9]} scale={[0.26, 0.17, 0.14]} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /><Efni /></mesh></group>)}
    </group></Stig>
    <Stig a={a} stig={2}><group position={[-0.1, 0.05, 0]} scale={1.06}>
      <mesh geometry={BUKUR} raycast={() => null}><Efni /></mesh><mesh geometry={STRENGUR} raycast={() => null}><Efni c="#7a5aa8" /></mesh>
      {[1, -1].map((s) => <group key={s} scale={[1, 1, s]}><mesh geometry={ARMUR} raycast={() => null}><meshPhysicalMaterial color={HUD} roughness={0.6} side={THREE.DoubleSide} envMapIntensity={0.3} /></mesh><mesh geometry={LEGGUR} raycast={() => null}><meshPhysicalMaterial color={HUD} roughness={0.6} side={THREE.DoubleSide} envMapIntensity={0.3} /></mesh>
        <mesh position={[0.02, 1.33, 0.72]} rotation={[0, -0.15, -0.3]} raycast={() => null}><torusGeometry args={[0.13, 0.05, 12, 28]} /><Efni /></mesh><mesh position={[0.88, 1.38, 0.45]} rotation={[0, 0.9, 0]} scale={[0.13, 0.03, 0.04]} raycast={() => null}><sphereGeometry args={[1, 20, 14]} /><Efni c="#6a3a40" /></mesh></group>)}
      <mesh position={[0.2, 1.5, 0]} scale={[0.92, 0.86, 0.76]} raycast={() => null}><sphereGeometry args={[1, 56, 40]} /><meshPhysicalMaterial ref={(m) => { ljomi.current[2] = m }} color={HUD} emissive="#ffb84a" emissiveIntensity={0.3} roughness={0.6} clearcoat={0.25} envMapIntensity={0.3} /></mesh>
      <mesh position={[0.6, 1.14, 0]} scale={[0.5, 0.52, 0.52]} raycast={() => null}><sphereGeometry args={[1, 40, 30]} /><meshPhysicalMaterial ref={(m) => { ljomi.current[4] = m }} color={HUD} emissive="#ffb84a" emissiveIntensity={0.1} roughness={0.6} clearcoat={0.25} envMapIntensity={0.3} /></mesh><mesh position={[1.1, 1.24, 0]} scale={[0.1, 0.08, 0.09]} raycast={() => null}><sphereGeometry args={[1, 20, 16]} /><meshPhysicalMaterial ref={(m) => { ljomi.current[5] = m }} color={HUD} emissive="#ffb84a" emissiveIntensity={0.1} roughness={0.6} envMapIntensity={0.3} /></mesh>
    </group></Stig>
    <Merki key={v} position={[0, -2.85, 0]} texti={['Fósturvísirinn er flöt skífa', 'Líffærin myndast', 'Heilinn heldur áfram að vaxa'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Toppurinn ---------- */
const NS = 72, hallar = (x: number, x0: number, h: number) => (x < x0 ? h * Math.exp(-(((x - x0) / 0.012) ** 2)) : h * Math.exp(-(x - x0) / 0.055))
const FERLAR = [(x: number) => 0.1 + Array.from({ length: 12 }, (_, i) => hallar(x, 0.05 + i * 0.078, 0.55)).reduce((a, b) => a + b, 0), (x: number) => 3.6 * Math.min(1, S(x, 0.08, 0.2)) * Math.exp(-Math.max(0, x - 0.2) * 4.2), () => 0.45]
/** Áfengi í blóði eftir tíma. Fyrstu tvö dæmin eru sama magn. */
export function Toppurinn({ v }: Senueigindi) {
  const sima = useSima(), k = [useMjukt(v === 0 ? 1 : 0, 1.8), useMjukt(v === 1 ? 1 : 0, 1.8), useMjukt(v === 2 ? 1 : 0, 1.8)], h = useRef(new Float32Array(NS)), a = useMemo(() => new THREE.Color('#d8963a'), []), b = useMemo(() => new THREE.Color('#d8402e'), []), gr = useMemo(() => new THREE.Color('#6a5a7a'), [])
  return <group position={sima ? [0.1, 1, 0] : [1.05, 0.1, 0]} scale={sima ? 0.46 : 0.95} rotation={[0.12, -0.18, 0]}>
    <Agnir n={NS} litur="#fff" lita={(i, c) => { c.copy(a).lerp(b, S(h.current[i], 0.9, 3)).lerp(gr, k[2].current) }} f={(i, t, o) => {
      const x = i / (NS - 1); let y = 0; for (let j = 0; j < 3; j++) y += k[j].current * FERLAR[j](x); y += k[2].current * 0.35 * (1 + Math.sin(t * 1.6 + i * 0.35)) * 0.5
      const s = Math.max(0.04, y); h.current[i] = s; o.position.set((x - 0.5) * 6.2, -1.9 + s / 2, 0); o.scale.set(1, s, 1)
    }}><boxGeometry args={[0.068, 1, 0.6]} /></Agnir>
    <mesh position={[0, -1.95, 0]} raycast={() => null}><boxGeometry args={[6.5, 0.05, 0.9]} /><meshBasicMaterial color="#7a6a8a" /></mesh>
    <Merki position={[sima ? -1.4 : -2.4, 2.35, 0]} texti="Áfengi í blóði" flokkur="daufur" />{!sima && <Merki position={[2.8, -2.35, 0]} texti="Tími" flokkur="daufur" />}{v === 2 && <Merki position={[0.4, 0.3, 0]} texti="?" flokkur="daufur" />}
    <Merki key={v} position={[0, -2.75, 0]} texti={['Margir lágir toppar', 'Einn hár toppur', 'Örugg mörk hafa ekki fundist'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Ferð taugafrumnanna ---------- */
const NF = 63, NTH = 9
/** Taugafrumur klifra eftir þráðum og raðast í þrjú lög. v = 1: sumar deyja og aðrar stoppa of snemma. */
export function Ferdin({ v }: Senueigindi) {
  const sima = useSima(), t0 = useTimi(v), LIT = useMemo(() => ['#6f94e8', '#ff6a5a', '#d8b050'].map((c) => new THREE.Color(c)), []), dau = useRef(new Float32Array(NF)), x = (n: number) => (n - (NTH - 1) / 2) * 0.68
  const orlog = (i: number) => (v ? (slembi(i, 21) < 0.27 ? 1 : slembi(i, 21) < 0.5 ? 2 : 0) : 0), lota = () => t0.current % 13
  const framv = (i: number) => K((lota() - 0.3 - Math.floor(i / 21) * 1.6 - slembi(i, 22) * 1.5) / 3.6, 0, 1), dofna = () => S(lota(), 12.3, 13)
  const stada = (i: number, f: number, o: THREE.Object3D) => { const n = i % NTH, lag = Math.floor(i / 21), y1 = 0.5 + lag * 0.62 + 0.26 * ((Math.floor(i / 9) % 7) / 7), e = S(f, 0, 1), stopp = orlog(i) === 2 ? 0.3 + 0.35 * slembi(i, 23) : 1; o.position.set(x(n) + (orlog(i) === 2 ? 0.26 * S(e, 0.25, 0.6) : 0.06 * Math.sin(i)), -1.95 + (y1 + 1.95) * Math.min(e, stopp), 0.14 + 0.1 * Math.sin(i * 3)) }
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.2, 0]} scale={sima ? 0.45 : 0.95} rotation={[0.05, -0.22, 0]}>
    {Array.from({ length: NTH }, (_, n) => <mesh key={n} position={[x(n), 0.05, 0]} raycast={() => null}><cylinderGeometry args={[0.028, 0.045, 4.6, 10]} /><meshPhysicalMaterial color="#8a7898" roughness={0.7} envMapIntensity={0.25} /></mesh>)}
    <mesh position={[0, -2.2, 0]} scale={[3.3, 0.28, 0.7]} raycast={() => null}><sphereGeometry args={[1, 48, 24]} /><meshPhysicalMaterial color="#6a4a78" roughness={0.7} envMapIntensity={0.25} /></mesh>
    <Agnir n={NF} litur="#fff" lita={(i, c) => { const f = framv(i); c.copy(LIT[0]).lerp(LIT[orlog(i)], S(f, 0.35, 0.6)) }} f={(i, t, o) => {
      const f = framv(i), q = orlog(i), dey = q === 1 ? S(f, 0.55, 0.85) : 0; dau.current[i] = dey; stada(i, q === 1 ? Math.min(f, 0.6) : f, o); o.rotation.z = 0.12 * Math.sin(t * 3 + i) * (f < 1 ? 1 : 0.2); const s = (1 - dey) * Math.min(1, f * 12) * (1 - dofna()); if (s < 0.02) return false; o.scale.setScalar(s)
    }}><capsuleGeometry args={[0.12, 0.17, 10, 18]} /></Agnir>
    {/* Fruman leysist upp í litla búta */}
    <Agnir n={NF * 6} litur="#ff6a5a" ljos={0.15} r={0.05} f={(i, _t, o) => { const c = Math.floor(i / 6), d = dau.current[c]; if (d < 0.08) return false; stada(c, 0.6, o); const a = i * 2.4, r = 0.1 + 0.28 * d; o.position.x += Math.cos(a) * r; o.position.y += Math.sin(a) * r; o.position.z += 0.1 * Math.sin(i); o.scale.setScalar((1 - 0.45 * d) * (1 - dofna())) }} />
    <Merki position={[sima ? -1.5 : -3.1, 2.65, 0]} texti="Heilabörkur" flokkur="daufur" />
    <Merki key={v} position={[0, -2.95, 0]} texti={v ? 'Sumar deyja og aðrar villast' : 'Frumurnar raða sér í lög'} flokkur="fremst" />
  </group>
}

/* ---------- Heilinn ---------- */
const YTRI = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'midheili', 'bru', 'maenukylfa']
const midja = (g: THREE.BufferGeometry) => { g.computeBoundingBox(); return g.boundingBox!.getCenter(new THREE.Vector3()) }
/** Heilinn er gegnsær svo hvelatengslin og litli heilinn sjást. */
export function Heilinn({ v }: Senueigindi) {
  const sima = useSima(), h = useNet('heili'), k = useMjukt(v, 1.1), snun = useRef<THREE.Group>(null), tengsl = useRef<THREE.Mesh>(null), litli = useRef<THREE.Mesh>(null), A = useMemo(() => midja(h.hvelatengsl), [h]), B = useMemo(() => midja(h.litliheili), [h])
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d0a0b8', transparent: true, opacity: 0.16, roughness: 0.75, depthWrite: false }), [])
  useFrame(({ clock }) => {
    const m = k.current; if (snun.current) { snun.current.rotation.y = -1.25 + 0.4 * Math.sin(clock.elapsedTime * 0.3); snun.current.scale.setScalar(3.5 * (1 - 0.13 * m)) }
    const laga = (q: THREE.Mesh | null, c: THREE.Vector3, sx: number, sy: number, sz: number) => { if (!q) return; q.scale.set(sx, sy, sz); q.position.set(c.x * (1 - sx), c.y * (1 - sy), c.z * (1 - sz)) }
    laga(tengsl.current, A, 1 - 0.1 * m, 1 - 0.38 * m, 1 - 0.25 * m); laga(litli.current, B, 1 - 0.2 * m, 1 - 0.24 * m, 1 - 0.2 * m)
  })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.5, 0]} scale={sima ? 0.46 : 0.94}><group ref={snun} scale={3.5}><group position={[0, -7.02, 0.08]}>
    {YTRI.map((n) => <mesh key={n} geometry={h[n]} material={e} renderOrder={4} raycast={() => null} />)}
    <mesh ref={tengsl} geometry={h.hvelatengsl} raycast={() => null}><meshPhysicalMaterial color="#d8963a" emissive="#ffb84a" emissiveIntensity={0.18} roughness={0.6} envMapIntensity={0.3} /></mesh>
    <mesh ref={litli} geometry={h.litliheili} raycast={() => null}><meshPhysicalMaterial color="#5ab898" emissive="#7ad8b0" emissiveIntensity={0.08} roughness={0.6} envMapIntensity={0.3} /></mesh>
  </group></group>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Minni að meðaltali' : 'Algeng stærð'} flokkur="fremst" />
  </group>
}

/* ---------- Vinnsluminnið ---------- */
const NB = 8
/** Kúlur eru fyrirmæli og bakkinn er vinnsluminnið. v = 0: allar í einu. v = 1: ein í einu og hver klárast. */
export function Vinnsluminnid({ v }: Senueigindi) {
  const sima = useSima(), t0 = useTimi(v), bla = useMemo(() => new THREE.Color('#6f94e8'), []), gr = useMemo(() => new THREE.Color('#4ab888'), []), gra = useMemo(() => new THREE.Color('#6a5a7a'), []), L = 1.25
  const tim = () => t0.current % (v ? NB * L + 3 : 6.5)
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.2, 0]} scale={sima ? 0.45 : 0.95} rotation={[0.16, 0, 0]}>
    <mesh position={[0, -0.72, 0]} raycast={() => null}><boxGeometry args={[2.9, 0.18, 1.1]} /><meshPhysicalMaterial color="#8a6ab0" roughness={0.6} clearcoat={0.2} envMapIntensity={0.3} /></mesh>
    {[-0.9, 0, 0.9].map((x) => <mesh key={x} position={[x, -0.58, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[0.36, 0.06, 14, 44]} /><meshPhysicalMaterial color="#c8a8e8" roughness={0.5} envMapIntensity={0.3} /></mesh>)}
    <Agnir n={NB} litur="#fff" r={0.34} lita={(i, c) => { const t = tim(); if (v) c.copy(bla).lerp(gr, S(t - i * L, 0.6, 0.95)); else c.copy(bla).lerp(gra, i < 3 ? 0 : S(t, 1.2, 2)) }} f={(i, t, o) => {
      const q = tim()
      if (v) {
        const u = q - i * L; if (u < 0) { o.position.set(-3.1 + 0.02 * Math.sin(t + i), 2.1 - (i - q / L) * 0.62, 0); if (o.position.y < -2.4 || o.position.y > 2.6) return false; o.scale.setScalar(0.72); return }
        const nid = S(u, 0, 0.5), ut = S(u, 0.85, 1.35), ex = 1.95 + (i % 4) * 0.56, ey = -1.55 + Math.floor(i / 4) * 0.58
        o.position.set((-3.1) * (1 - nid) + ex * ut, (2.1 * (1 - nid) + -0.3 * nid) * (1 - ut) + ey * ut + 1.3 * ut * (1 - ut) * 4 * 0.5 + 0.7 * nid * (1 - nid) * 4 * 0.5, 0); o.scale.setScalar(0.72 + 0.28 * nid - 0.28 * ut); return
      }
      const x0 = (i - 3.5) * 0.7, fall = S(q, 0.1 + slembi(i, 31) * 0.4, 0.9 + slembi(i, 31) * 0.4)
      if (i < 3) { o.position.set(x0 + ((i - 1) * 0.9 - x0) * fall, 2.5 + (-0.3 - 2.5) * fall, 0); return }
      const s = i % 2 ? 1 : -1, e = Math.max(0, q - 1.15 - slembi(i, 32) * 0.4), lx = (slembi(i, 33) - 0.5) * 2; o.position.set(x0 + (lx - x0) * fall + s * e * (1.5 + slembi(i, 34)), 2.5 - 2.35 * fall + e * 1.5 - e * e * 2.3, 0.35 * (slembi(i, 35) - 0.5)); if (o.position.y < -2.3) return false
    }} />
    <Merki position={[0, -1.15, 0.4]} texti="Vinnsluminni" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Hvert verk klárast' : 'Sumt kemst ekki fyrir'} flokkur="fremst" />
  </group>
}

export const Kolin = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Án kólíns', h: v ? 0.55 : 0.42, c: '#b8a0d8' }, { n: 'Með kólíni', h: v ? 0.55 : 0.6, c: '#7ad8b0' }]} merki={v ? 'Enginn munur' : 'Minni hjá yngstu börnunum'} />
export const Hundradid = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[8, 1, 48][v]} lit={['#ffb84a', '#7ad8b0', '#8fb0ff'][v]} />

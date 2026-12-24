import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { type P3, lerp } from './sameiginlegt/grunnur'

/* ---------- Þarmaveggur með æð undir ---------- */
const THF = Array.from({ length: 26 }, (_, i) => [(i % 13 - 6) * 0.78 + (i > 12 ? 0.39 : 0), i > 12 ? -0.85 : 0] as const)
function Tharmaveggur({ bursti = true }: { bursti?: boolean }) {
  const e = useVef({ a: '#e6a08e', b: '#a0564e', tid: 2.4, hryf: 0.02, gljai: 0.5 }), k = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }), g = useMemo(() => new RoundedBoxGeometry(0.74, 1.6, 0.8, 5, 0.17), [])
  return <group>
    {THF.map(([x, z], i) => <group key={i} position={[x, -1.75, z]}><mesh geometry={g} material={e} raycast={() => null} /><mesh position={[0, -0.32, 0.27]} scale={[1, 1.25, 0.8]} material={k} raycast={() => null}><sphereGeometry args={[0.19, 22, 16]} /></mesh></group>)}
    {bursti && <Agnir n={26 * 12} litur="#f0b8a6" f={(i, t, o) => { const [x, z] = THF[Math.floor(i / 12)], j = i % 12; o.position.set(x + ((j % 4) - 1.5) * 0.165, -0.85, z + (Math.floor(j / 4) - 1) * 0.22); o.rotation.z = 0.12 * Math.sin(t * 1.6 + x * 1.5) }}><capsuleGeometry args={[0.055, 0.2, 6, 10]} /></Agnir>}
    <group position={[0, -3.2, -0.3]}><Aedabutur y={0} r={0.45} l={15} korn={26} /></group>
  </group>
}
/* ---------- Kornið klofnar í sýru ---------- */
const KORNP: P3[] = [[-2.6, 1.5, 0.1], [-0.5, 2.2, -0.3], [1.5, 1.2, 0.2], [3.3, 2.1, -0.2]], KULA = Array.from({ length: 30 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 30, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r] as P3 })
export function Klofnun({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useRef(0), sl = useRef(lyf)
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05) })
  const mid = (k: number, t: number): P3 => [KORNP[k][0] + 0.12 * Math.sin(t * 0.5 + k), KORNP[k][1] + 0.14 * Math.sin(t * 0.7 + k * 2), KORNP[k][2]]
  return <group position={sima ? [0.4, 1.1, 0] : [0.7, 0.2, 0]} scale={sima ? 0.6 : 1}>
    <Tharmaveggur bursti={false} />
    <Agnir n={4 * 18} litur="#6f778a" f={(i, t, o) => { const k = Math.floor(i / 18), q = KULA[(i % 18) + 6], m = mid(k, t), s = sl.current ? mjuk(2.5, 6, T.current) : 0, r = 0.34 + 0.07 * s; o.position.set(m[0] + q[0] * r, m[1] + q[1] * r - 0.5 * s, m[2] + q[2] * r); o.rotation.set(i, i * 2, 0) }}><icosahedronGeometry args={[0.17, 0]} /></Agnir>
    <Agnir n={4 * 30} litur="#ffd24a" ljos={0.25} f={(i, t, o) => {
      const k = Math.floor(i / 30), q = KULA[i % 30], m = mid(k, t), h = 1.6 + slembi(i, 220) * 5, w = sl.current ? (T.current - h) / 4.5 : 0
      if (w <= 0) { o.position.set(m[0] + q[0] * 0.55, m[1] + q[1] * 0.55, m[2] + q[2] * 0.55); o.rotation.set(q[1] * 2, i, q[0] * 2); return }
      const u = w % 1, x = KORNP[k][0] + (slembi(i, 221) - 0.5) * 3; o.position.set(lerp(m[0] + q[0] * 0.55, x, mjuk(0, 0.5, u)), lerp(m[1] + q[1] * 0.55, -3.2, mjuk(0, 1, u)), lerp(m[2] + q[2] * 0.55, 0.55, mjuk(0, 0.45, u))); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, (1 - u) * 9))
    }}><capsuleGeometry args={[0.06, 0.1, 8, 14]} /></Agnir>
    <Agnir n={70} litur="#e6ff4a" ljos={0.7} r={0.05} f={(i, t, o) => { const u = sl.current ? mjuk(0, 1.6, T.current - slembi(i, 222)) : 0; if (u < 0.02) return false; o.position.set((slembi(i, 223) - 0.5) * 9 + 0.2 * Math.sin(t + i), 0.1 + slembi(i, 224) * 3.2 + 0.2 * Math.cos(t * 0.8 + i), (slembi(i, 225) - 0.4) * 1.6); o.scale.setScalar(u) }} />
    <Merki position={[KORNP[2][0], KORNP[2][1] + 0.35, 0.6]} hlid={60} texti={lyf ? 'Bismút verður eftir' : 'Heilt korn'} flokkur="lina" />
    {lyf && <Merki position={[-1.6, -0.35, 0.8]} texti="Salisýlat fer í blóðið" flokkur="fremst" />}
    <Merki position={[3.4, -3.2, 0.4]} texti="Æð" flokkur="daufur" />
  </group>
}
/* ---------- Bakteríur, eiturefni og vatn ---------- */
const BAKT: { p: P3; a: number }[] = [{ p: [-3, 1.7, 0], a: 0.35 }, { p: [-1.1, 2.5, -0.4], a: -0.3 }, { p: [0.7, 1.4, 0.2], a: 0.15 }, { p: [2.5, 2.4, -0.3], a: -0.5 }, { p: [3.7, 1.1, 0.1], a: 0.6 }]
export function Eiturefni({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.45), e = useVef({ a: '#8fd06a', b: '#3f7a35', tid: 2.6, hryf: 0.03, gljai: 0.5 }), gr = useRef<(THREE.Group | null)[]>([]), tt = useRef(0)
  const svipa = useMemo(() => [0, 1, 2].map((k) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 14 }, (_, i) => new THREE.Vector3(-0.6 - i * 0.1, (k - 1) * 0.12 * (1 + i * 0.12) + 0.09 * Math.sin(i * 0.95 + k), 0.07 * Math.cos(i * 0.95 + k)))), 50, 0.018, 8)), [])
  const lif = (k: number) => Math.max(0, 1 - mjuk(0.35 + k * 0.1, 0.75 + k * 0.05, L.current) * (k % 2 ? 1 : 0.55))
  const stad = (k: number, t: number): P3 => { const h = 0.35 + 0.65 * lif(k); return [BAKT[k].p[0] + 0.25 * h * Math.sin(t * 0.6 + k * 2), BAKT[k].p[1] + 0.16 * h * Math.cos(t * 0.8 + k), BAKT[k].p[2]] }
  useFrame((_, dt) => { tt.current += Math.min(dt, 0.05); gr.current.forEach((m, k) => { if (!m) return; const p = stad(k, tt.current), l = lif(k); m.position.set(...p); m.rotation.z = BAKT[k].a + 0.1 * l * Math.sin(tt.current * 1.3 + k); m.scale.setScalar(Math.max(0.001, mjuk(0.02, 0.3, l) * (0.75 + 0.25 * l))) }) })
  return <group position={sima ? [0.4, 1.1, 0] : [0.7, 0.2, 0]} scale={sima ? 0.6 : 1}>
    <Tharmaveggur />
    {BAKT.map((b, k) => <group key={k} ref={(m) => { gr.current[k] = m }} position={b.p}><mesh rotation={[0, 0, Math.PI / 2]} material={e} raycast={() => null}><capsuleGeometry args={[0.29, 0.75, 20, 32]} /></mesh>{svipa.map((x, i) => <mesh key={i} geometry={x} material={e} raycast={() => null} />)}</group>)}
    <Agnir n={80} litur="#ff5ad0" ljos={0.6} f={(i, t, o) => {
      const k = i % 5, u = (slembi(i, 230) + t * 0.1) % 1, p = stad(k, t), fast = slembi(i, 231) < L.current; if (slembi(i, 232) > lif(k) + 0.15) return false
      const v = fast ? Math.min(u, 0.42) : u, x = p[0] + (slembi(i, 233) - 0.5) * 2.4; o.position.set(lerp(p[0], x, mjuk(0, 0.6, v)), lerp(p[1] - 0.2, -0.68, mjuk(0, 0.72, v)), lerp(p[2] + 0.2, 0.3 - 0.5 * slembi(i, 234), v)); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 8))
    }}><octahedronGeometry args={[0.105, 0]} /></Agnir>
    <Agnir n={90} litur="#6f778a" f={(i, t, o) => {
      const s = mjuk(0.002 * i, 0.2 + 0.004 * i, L.current); if (s < 0.02) return false
      if (i < 50) { const k = i % 5, l = lif(k); if (l < 0.3 && k % 2) { o.position.set(BAKT[k].p[0] + (slembi(i, 235) - 0.5) * 1.5, BAKT[k].p[1] - 0.4 + (slembi(i, 236) - 0.5) + 0.08 * Math.sin(t + i), 0.2) } else { const p = stad(k, t), a = slembi(i, 237) * 6.283, d = (slembi(i, 238) - 0.5) * 0.95, r = 0.3, c = Math.cos(BAKT[k].a), n = Math.sin(BAKT[k].a), y = Math.cos(a) * r; o.position.set(p[0] + c * d - n * y, p[1] + n * d + c * y, p[2] + Math.abs(Math.sin(a)) * r) } }
      else o.position.set((slembi(i, 239) - 0.5) * 9 + 0.15 * Math.sin(t * 0.7 + i), -0.2 + slembi(i, 240) * 3.4 + 0.12 * Math.cos(t * 0.6 + i), (slembi(i, 241) - 0.4) * 1.4)
      o.rotation.set(i, i * 2 + 0.3 * t, 0); o.scale.setScalar(s)
    }}><icosahedronGeometry args={[0.095, 0]} /></Agnir>
    <Agnir n={110} litur="#6fc8ff" ljos={0.35} r={0.075} f={(i, t, o) => { if (slembi(i, 242) < L.current * 0.85) return false; const u = (slembi(i, 243) + t * 0.13) % 1, x = (slembi(i, 244) - 0.5) * 9.6; o.position.set(x + 0.15 * Math.sin(t + i), lerp(-1.6, 1.3 + slembi(i, 245) * 1.6, u), lerp(0.42, 0.75, u) - 0.5 * slembi(i, 246)); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Merki position={[BAKT[2].p[0] + 0.2, BAKT[2].p[1] + 0.25, 0.5]} hlid={60} texti={lyf ? 'Bismút á bakteríu' : 'Baktería losar eiturefni'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[-2.4, -0.3, 0.9]} texti={lyf ? 'Minna vatn út' : 'Vatn streymir út'} flokkur="fremst" />
  </group>
}

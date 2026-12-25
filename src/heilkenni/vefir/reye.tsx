import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gull, useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Glerheili, Punktar, Undir } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'

const FITA = '#d8b850', AMM = '#5ab87a'

/* ---------- Hvatberinn ---------- */
const HIMNA = slanga(Array.from({ length: 90 }, (_, i) => { const u = i / 89, x = -1.45 + u * 2.9, b = 0.62 * Math.sqrt(Math.max(0, 1 - (x / 1.62) ** 2)); return [x, b * Math.sin(u * Math.PI * 9), 0.05] as P3 }), 0.075, 260)
/** Hvatberi, opinn að framan. v = 1: fitan kemst ekki inn og hleðst upp. */
export function Hvatberi({ v }: Senueigindi) {
  const k = useMjukt(v, 0.9), fas = useRef(0), e = useRef<THREE.MeshPhysicalMaterial>(null), bolg = useRef<THREE.Group>(null)
  useFrame((_, dt) => { fas.current += Math.min(dt, 0.05) * (1 - 0.88 * k.current); if (e.current) e.current.emissiveIntensity = 0.25 * (1 - k.current); bolg.current?.scale.set(1, 1 + 0.16 * k.current, 1 + 0.16 * k.current) })
  return <Rammi y={0.3} snu={[0.12, -0.2, 0]}>
    <group ref={bolg}><mesh scale={[2.05, 1.1, 1.1]} rotation={[0, 0, 0]} raycast={() => null}><sphereGeometry args={[1, 64, 44, 0, Math.PI, 0, Math.PI]} /><Mott c="#a85a48" /></mesh>
      <group rotation={[0, Math.PI, 0]}><mesh scale={[2.05, 1.1, 1.1]} raycast={() => null}><sphereGeometry args={[1, 64, 44, 0, Math.PI, 0, Math.PI]} /><Mott c="#a85a48" /></mesh></group>
      <mesh scale={[2.05, 1.1, 1.1]} renderOrder={5} raycast={() => null}><sphereGeometry args={[1.02, 64, 44]} /><meshPhysicalMaterial color="#d08a70" transparent opacity={0.1} depthWrite={false} /></mesh>
      <group position={[0, 0, 1.05]}><mesh geometry={HIMNA} raycast={() => null}><meshPhysicalMaterial ref={e} color="#d08a48" emissive="#e08a30" emissiveIntensity={0.25} roughness={0.55} envMapIntensity={0.3} /></mesh></group></group>
    <Agnir n={18} litur={FITA} ljos={0.12} r={0.17} f={(i, t, o) => { const u = (i / 18 + fas.current * 0.1) % 1, st = S(k.current, 0.3, 0.7); if (st > 0.5 && u > 0.42) return false; o.position.set(-3.5 + u * 3.6, 0.9 * (slembi(i, 41) - 0.5) * (1 - u) * 2 + 0.05 * Math.sin(t * 2 + i), 0.9 + 0.35 * u); o.scale.setScalar(Math.min(1, u * 9) * (1 - S(u, 0.7, 1))) }} />
    <Agnir n={34} litur={FITA} ljos={0.12} r={0.24} f={(i, t, o) => { const s = S(k.current, 0.2 + slembi(i, 42) * 0.5, 0.5 + slembi(i, 42) * 0.5); if (s < 0.03) return false; const a = 1.95 + slembi(i, 43) * 2.5; o.position.set(Math.cos(a) * (2.45 + slembi(i, 44) * 0.9), Math.sin(a) * (1.45 + slembi(i, 44) * 0.5), (slembi(i, 45) - 0.2) * 1.1); o.position.y += 0.03 * Math.sin(t * 1.4 + i); o.scale.setScalar(s * (0.7 + 0.6 * slembi(i, 46))) }} />
    <Agnir n={22} litur="#e0b030" ljos={0.35} r={0.08} f={(i, t, o) => { if (slembi(i, 47) < 0.9 * k.current) return false; const u = (i / 22 + t * 0.17) % 1; o.position.set(0.9 + u * 2.5, 0.8 * Math.sin(i * 2.4) * u, 1.1 - 0.4 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Merki position={[-2.9, 1.7, 0.5]} texti="Fitusýrur" flokkur="daufur" /><Merki position={[0, 1.75, 0]} texti="Hvatberi" flokkur="daufur" /><Merki position={[3, 1.15, 0.5]} texti="Orka (ATP)" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Fitan hleðst upp' : 'Fita verður að orku'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Kveikjan ---------- */
const GADD = gull(46)
export function Kveikjan({ v }: Senueigindi) {
  const t0 = useTimi(v), veira = useRef<THREE.Group>(null), tafla = useRef<THREE.Group>(null), tk = useMjukt(v === 1 ? 1 : 0, 1.3), a = useMemo(() => new THREE.Vector3(), []), u = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (veira.current) { veira.current.rotation.set(0.3 * Math.sin(t * 0.3), t * 0.25, 0); veira.current.position.x = -1.35 * tk.current } const q = tafla.current; if (q) { q.visible = tk.current > 0.03; q.position.set(1.75, 0.1 + 3 * (1 - S(t0.current, 0.1, 1.1)), 0); q.rotation.set(1.1, 0, 0.3 * Math.sin(t * 0.6)); q.scale.setScalar(tk.current) } })
  return <Rammi y={0.3} snu={[0.08, 0, 0]}>
    <group ref={veira}><mesh raycast={() => null}><sphereGeometry args={[1.05, 56, 40]} /><Mott c="#7a4a8a" /></mesh>
      <Agnir n={46} litur="#b0507a" ljos={0.08} f={(i, _t, o) => { o.position.copy(GADD[i]).multiplyScalar(1.2); o.quaternion.setFromUnitVectors(u, a.copy(GADD[i])) }}><capsuleGeometry args={[0.065, 0.28, 6, 12]} /></Agnir><Agnir n={46} litur="#d07a90" ljos={0.08} r={0.12} f={(i, _t, o) => { o.position.copy(GADD[i]).multiplyScalar(1.4) }} /></group>
    <group ref={tafla}><mesh raycast={() => null}><cylinderGeometry args={[0.85, 0.85, 0.34, 56]} /><Mott c="#d0c8c0" /></mesh><mesh position={[0, 0.18, 0]} raycast={() => null}><boxGeometry args={[1.5, 0.02, 0.06]} /><Mott c="#8a8078" /></mesh></group>
    {v === 1 && <Merki position={[1.75, 1.5, 0]} texti="Aspirín" flokkur="daufur" />}<Merki key={'v' + v} position={[v === 1 ? -1.35 : 0, 1.95, 0]} texti="Veira" flokkur="daufur" />
    <Merki key={v} position={[0, -2.45, 0]} texti={['Fyrst kemur veirusýking', 'Aspirín eykur hættuna', 'Örsjaldan án aspiríns'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Lifrin ---------- */
const FR: P3[] = [[0, 0, 0], [1.72, 0.1, -0.2], [-1.72, -0.05, -0.2], [0.86, 1.5, -0.3], [-0.86, 1.48, -0.3], [0.86, -1.48, -0.3], [-0.86, -1.5, -0.3]]
export function Lifrin({ v }: Senueigindi) {
  const f = useMjukt(v ? 1 : 0, 0.8), am = useMjukt(v === 2 ? 1 : 0, 0.9)
  return <Rammi y={0.35} snu={[0.1, -0.18, 0]}>
    {FR.map((p, i) => <group key={i} position={p}><mesh renderOrder={4} raycast={() => null}><icosahedronGeometry args={[0.98, 1]} /><meshPhysicalMaterial color="#b0604a" transparent opacity={0.3} depthWrite={false} roughness={0.6} envMapIntensity={0.3} flatShading /></mesh><mesh raycast={() => null}><sphereGeometry args={[0.32, 32, 24]} /><Mott c="#6a3a80" /></mesh></group>)}
    <Agnir n={7 * 26} litur={FITA} ljos={0.12} r={0.125} f={(i, t, o) => { const c = FR[i % 7], s = S(f.current, slembi(i, 51) * 0.7, slembi(i, 51) * 0.7 + 0.3); if (s < 0.03) return false; const d = 0.44 + 0.38 * slembi(i, 52), y = 2 * slembi(i, 53) - 1, w = slembi(i, 54) * 6.283, r = Math.sqrt(1 - y * y); o.position.set(c[0] + Math.cos(w) * r * d, c[1] + y * d, c[2] + Math.sin(w) * r * d + 0.01 * Math.sin(t * 2 + i)); o.scale.setScalar(s * (0.7 + 0.5 * slembi(i, 55))) }} />
    <Agnir n={60} litur={AMM} ljos={0.25} r={0.085} f={(i, t, o) => { if (slembi(i, 56) > am.current) return false; const u = (slembi(i, 57) + t * 0.14) % 1, c = FR[i % 7], w = slembi(i, 58) * 6.283; o.position.set(c[0] * (1 + 0.5 * u) + Math.cos(w) * 0.6, c[1] + u * 2.1, 0.7 + 0.6 * slembi(i, 59)); if (o.position.y > 2.9) return false; o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }} />
    <Merki key={v} position={[0, -2.85, 0]} texti={['Lifrarfrumur', 'Litlir fitudropar fylla frumurnar', 'Ammóníak sleppur út í blóðið'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Heilinn ---------- */
export function Heilinn({ v }: Senueigindi) {
  const m = useMjukt(1, 1)
  return <group><Glerheili ljos={{ stuka: [0.1, '#c8a0b4'] }} bolga={v ? 1 : 0} ytri={v ? '#d87a68' : '#c8a0b4'}>
    <Agnir n={60} litur={AMM} ljos={0.25} r={0.022} f={(i, t, o) => { if (slembi(i, 61) > m.current) return false; const u = (slembi(i, 62) + t * 0.1) % 1, w = slembi(i, 63) * 6.283, r = 0.55 * S(u, 0.35, 1) * slembi(i, 64); o.position.set(Math.cos(w) * r * 0.8, 6.15 + u * 1.25, -0.2 + 0.25 * S(u, 0.2, 0.7) + Math.sin(w) * r); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
  </Glerheili><Undir k={v} texti={v ? 'Heilinn bólgnar' : 'Ammóníak berst upp í heila'} /></group>
}
/** Boð í heilanum: 0 uppköst (mænukylfan lýsir), 1 dauf og hæg, 2 óregluleg, 3 næstum engin. */
const HRADI = [1, 0.35, 2.6, 0.12], FJOLDI = [1, 0.5, 1, 0.08]
export function Ferillinn({ v }: Senueigindi) {
  const n = useMjukt(FJOLDI[v], 1), fas = useRef(0)
  useFrame((_, dt) => { fas.current += Math.min(dt, 0.05) * HRADI[v] })
  return <group><Glerheili ljos={{ maenukylfa: [v === 0 ? 1 : 0, '#e0a030'] }} bolga={[0.1, 0.35, 0.65, 1][v]} ytri={['#c8a0b4', '#b090b8', '#d08a78', '#6a5a80'][v]}>
    <Agnir n={70} litur="#a8c8ff" ljos={0.4} r={0.02} f={(i, _t, o) => {
      if (slembi(i, 71) > n.current) return false; const u = (slembi(i, 72) + fas.current * 0.4) % 1, w = slembi(i, 73) * 6.283, h = slembi(i, 74), k = v === 2 ? 0.05 * Math.sin(fas.current * 21 + i * 4) : 0
      o.position.set(Math.cos(w + u * 0.9) * 0.42 * Math.sqrt(1 - h * h * 0.6) + k, 6.95 + h * 0.6 + k, -0.12 + Math.sin(w + u * 0.9) * 0.62 * Math.sqrt(1 - h * h * 0.6)); o.scale.setScalar(Math.sin(u * Math.PI) * 1.3)
    }} />
  </Glerheili><Undir k={v} texti={['Mikil uppköst', 'Sljóleiki', 'Óráð og órói', 'Dá'][v]} /></group>
}
export const Sagan = ({ v }: Senueigindi) => <Punktar key={v} n={555} b={37} lit={[555, 36, 1][v]} c={['#e07a4a', '#ffb45a', '#7ad8b0'][v]} merki={['555 tilvik á einu ári', 'Mest 36 á ári', 'Færri en 2 á ári'][v]} />

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { ekki, Ferill, Grunnlina, stada, Svid, toppur } from './sameiginlegt/Heilanet'

/** g: hve hátt gríman er (0 í höndum, 1 fyrir andliti), gs: stærð hennar, n: hve nálægt starfsfólkið er, u: umhyggja, b: bunki af rannsóknum, h: hendur. */
const STIG = [
  { g: 0, gs: 0, n: 0, u: 0.04, b: 0, h: 0.1, t: 'Vanlíðan', f: (u: number) => 0.68 + 0.05 * Math.sin(u * 20) },
  { g: 0.15, gs: 1, n: 0.35, u: 0.15, b: 2, h: 1.05, t: 'Hlutverkið tekið upp', f: (u: number) => 0.72 - 0.12 * u },
  { g: 1, gs: 1, n: 1, u: 1, b: 5, h: 1.75, t: 'Umhyggjan kemur', f: (u: number) => 0.2 + 0.55 * ((u * 3) % 1) ** 1.4 },
  { g: 1, gs: 1, n: 0.6, u: 0.35, b: 12, h: 1.75, t: 'Óttinn vex', f: (u: number) => Math.min(0.97, 0.5 + 0.42 * u + 0.16 * toppur((u * 4) % 1, 0.8, 0.2)) },
  { g: -0.3, gs: 0, n: 1, u: 0.9, b: 1, h: 0.2, t: 'Umhyggja án veikinda', f: (u: number) => 0.62 - 0.38 * u + 0.04 * Math.sin(u * 22) },
]
/** Leikgríma með dapurlegum svip, tákn fyrir hlutverk sjúklings. */
function Grima({ g, s }: { g: number; s: number }) {
  const G = useMjukt(g, 1.4), S = useMjukt(s, 1.6), r = useRef<THREE.Group>(null), e = useMemo(() => [new THREE.MeshPhysicalMaterial({ color: '#cfc2ac', roughness: 0.4, clearcoat: 0.6, side: THREE.DoubleSide }), new THREE.MeshPhysicalMaterial({ color: '#2a1c28', roughness: 0.6 })], [])
  useFrame(({ clock }) => { const o = r.current; if (!o) return; const k = Math.max(0, G.current); o.position.set(0, 1.25 + 1.13 * G.current + 0.015 * Math.sin(clock.elapsedTime * 1.6), 0.66 - 0.36 * k); o.rotation.x = -0.35 * (1 - k); o.scale.setScalar(Math.max(0.001, S.current)) })
  return <group ref={r}><mesh material={e[0]} scale={[0.29, 0.36, 0.17]} rotation={[Math.PI / 2, 0, 0]} raycast={ekki}><sphereGeometry args={[1, 56, 28, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    {[-1, 1].map((h) => <mesh key={h} material={e[1]} position={[h * 0.105, 0.05, 0.16]} rotation={[0, h * 0.3, h * -0.35]} scale={[0.062, 0.03, 0.02]} raycast={ekki}><sphereGeometry args={[1, 28, 18]} /></mesh>)}
    <mesh material={e[1]} position={[0, -0.2, 0.155]} rotation={[0.25, 0, 0]} raycast={ekki}><torusGeometry args={[0.085, 0.015, 12, 36, Math.PI]} /></mesh></group>
}
/** Heilbrigðisstarfsmaður sem gengur nær eða fjær. */
function Starfsmadur({ x, z, i, n }: { x: number; z: number; i: number; n: number }) {
  const N = useMjukt(n, 0.9), g = useRef<THREE.Group>(null), hr = useRef(0), sidast = useRef(n)
  useFrame((_, dt) => { const k = N.current, o = g.current; if (!o) return; const nx = x * (1 + 0.95 * (1 - k)); hr.current += (Math.min(1, Math.abs(nx - o.position.x) / Math.max(dt, 0.001) / 0.8) - hr.current) * 0.15; sidast.current = k; o.position.set(nx, -1.75, z - 1.5 * (1 - k)); o.rotation.y = Math.atan2(-nx, -o.position.z + 0.2) })
  return <group ref={g} position={[x * 1.95, -1.75, z - 1.5]}><Barn fullord s={1.5} bolur="#5f9f9a" buxur="#4a6a78" har={['#2a1c18', '#a8703a'][i]} hud={['#c48a62', '#f0c8a4'][i]} stelling={(t) => ({ vinstri: 0.45 * hr.current * Math.sin(t * 7), haegri: -0.45 * hr.current * Math.sin(t * 7), armarF: 0.15 + 0.65 * N.current + 0.06 * Math.sin(t * 1.5 + i), armarU: 0.03, hofud: 0.05 })} /></group>
}
const MOPPUR = 12
/** Manneskjan, gríman, umhyggjan og bunkinn af rannsóknum. */
export function Hlutverk(e: Senueigindi) {
  const a = stada(STIG, e, 2), U = useMjukt(a.u, 1), B = useMjukt(a.b, 1.1), H = useMjukt(a.h, 1.2)
  return <Svid y={0.45}>
    <group position={[-0.35, -1.75, 0]}><Barn fullord s={1.6} bolur="#a894c8" buxur="#4a5078" har="#7a4a2a" hud="#d8a47c" stelling={(t) => ({ hofud: (a.u > 0.5 ? 0.02 : 0.24) + 0.03 * Math.sin(t * 0.9), armarF: H.current, armarU: a.gs && a.g >= 0 ? -0.18 : 0.02 })} /><Grima g={a.g} s={a.gs} /></group>
    <Starfsmadur x={-2.1} z={0.35} i={0} n={a.n} /><Starfsmadur x={1.35} z={0.45} i={1} n={a.n} />
    <Agnir n={54} litur="#ffb066" ljos={0.6} r={0.05} f={(i, t, o) => { if (slembi(i, 1) > U.current) return false; const h = i % 2 ? 1 : -1, u = (slembi(i, 2) + t * 0.22) % 1, x0 = h > 0 ? 1.05 : -1.8; o.position.set(x0 + (-0.35 + h * 0.2 - x0) * u, -0.35 + 0.55 * Math.sin(u * Math.PI) + (slembi(i, 3) - 0.5) * 0.6, 0.75 + (slembi(i, 4) - 0.5) * 0.4); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <Agnir n={MOPPUR} litur="#7f9fd8" ljos={0.06} f={(i, _t, o) => { const k = Math.min(1, Math.max(0, B.current - i)); if (k <= 0.2) return false; o.position.set(3.25 + 0.12 * (slembi(i, 6) - 0.5), -1.66 + i * 0.185 + 0.6 * (1 - k), 0.5); o.rotation.y = 0.5 * (slembi(i, 7) - 0.5); o.scale.setScalar(k) }}><boxGeometry args={[1.05, 0.15, 0.78]} /></Agnir>
    <mesh position={[0.3, -1.82, -0.1]} scale={[1, 1, 0.42]} raycast={ekki}><cylinderGeometry args={[4.4, 4.4, 0.1, 90]} /><meshPhysicalMaterial color="#2c2438" roughness={0.6} clearcoat={0.3} /></mesh>
    <Merki position={[-0.35, 1.85, 0.3]} texti={a.t} flokkur="fremst" />{a.b > 4 && <Merki position={[3.25, a.b > 8 ? 0.95 : -0.45, 0.6]} texti="Rannsóknir og aðgerðir" flokkur="daufur" />}
    <group position={[0, -0.25, 0.8]}><Ferill y={-3} h={0.95} x={[-3.8, 4]} lit="#c98aff" f={a.f} kula="#f0dcff" lota={9} /><Grunnlina y={-3} x={[-3.8, 4]} /><Merki position={[-3.1, -1.85, 0.2]} texti="Vanlíðan" flokkur="daufur" /></group>
  </Svid>
}

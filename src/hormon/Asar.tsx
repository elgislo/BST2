import { Suspense, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { useGler } from './Ahrif'

export type As = 'skjald' | 'kortisol'
export type Inngrip = 'edlilegt' | 'pilla' | 'skemmd' | 'graves' | 'alag'
export const ASAR: Record<As, { a: string; b: string; c: string; k: string; n: string; b2: string }> = {
  skjald: { a: 'TRH', b: 'TSH', c: 'T3 og T4', k: 'Skjaldkirtill', n: 'Skjaldkirtilsásinn', b2: '314, 316' },
  kortisol: { a: 'CRH', b: 'ACTH', c: 'Kortisól', k: 'Nýrnahettubörkur', n: 'Kortisólásinn', b2: '323' },
}
/** Einfalt líkan af neikvæðri afturvirkni. 1 er eðlilegt gildi. Sýnir stefnu breytinga, ekki mælda styrki. */
export const LIKAN = { a: 1, b: 1, c: 1, saga: [] as [number, number, number][], t: 0 }
export function nullstilla() { LIKAN.a = LIKAN.b = LIKAN.c = 1; LIKAN.saga = []; LIKAN.t = 0 }
function tif(dt: number, i: Inngrip) {
  const h = Math.max(0, 2 - LIKAN.c), auka = i === 'pilla' ? 1.2 : 0
  const ma = (i === 'alag' ? 1.6 : 0) + h, mb = LIKAN.a * h * 0.5 + LIKAN.a * 0.5 * Math.min(1, h)
  const mc = (i === 'skemmd' ? 0.15 : 1) * (i === 'graves' ? 2.3 : LIKAN.b) + auka
  LIKAN.a += (Math.min(2.4, ma) - LIKAN.a) * dt * 0.9; LIKAN.b += (Math.min(2.4, mb) - LIKAN.b) * dt * 0.9; LIKAN.c += (Math.min(2.4, mc) - LIKAN.c) * dt * 0.55
  LIKAN.t += dt
  if (LIKAN.t > 0.12) { LIKAN.t = 0; LIKAN.saga.push([LIKAN.a, LIKAN.b, LIKAN.c]); if (LIKAN.saga.length > 220) LIKAN.saga.shift() }
}

const Y = [3, 0.6, -2]
const HLUTAR: Record<string, { skra: string; h: [string, Vefjagerd][]; mid: [number, number, number]; k: number; sn?: [number, number, number] }> = {
  undirstuka: { skra: 'likami', h: [['undirstuka', { a: '#c9925e', b: '#94583a', tid: 20, hryf: 0.006 }]], mid: [0, 6.92, 0.11], k: 8.4, sn: [0.1, -0.9, 0] },
  dingull: { skra: 'kirtlar', h: [['framhluti', { a: '#c4506a', b: '#8c2c46', tid: 45, hryf: 0.003, blodrur: 0.8, btid: 170 }], ['afturhluti', { a: '#d6ae86', b: '#b17c58', tid: 40, hryf: 0.003 }], ['stilkur', { a: '#d0a17c', tid: 60, hryf: 0.002 }], ['portnet', { a: '#7d4fd0', b: '#4c2c98', tid: 40, hryf: 0.002 }], ['framaedar', { a: '#7d4fd0', b: '#4c2c98', tid: 40, hryf: 0.002 }]], mid: [0, 6.79, 0.155], k: 9.5, sn: [0.05, -0.95, 0] },
  skjald: { skra: 'kirtlar', h: [['skjaldkirtill', { a: '#a8402f', b: '#741f1f', tid: 14, hryf: 0.005, blodrur: 0.6, btid: 46, gljai: 0.35 }], ['skjaldaedar', { a: '#b3262c', b: '#7c141c', tid: 40, hryf: 0.002 }]], mid: [0, 5.27, 0.1], k: 3.5, sn: [0, -0.25, 0] },
  kortisol: { skra: 'likami', h: [['nyrnahettur', { a: '#d6942c', b: '#a05c18', tid: 12, hryf: 0.012, blodrur: 0.5, btid: 40 }]], mid: [0.06, 2.27, -0.07], k: 1.9 },
}
/** Kirtillinn sjálfur. Hann þrútnar og lýsir eftir því hve mikið hann losar. */
function Kirtilmynd({ y, n, gildi }: { y: number; n: string; gildi: () => number }) {
  const H = HLUTAR[n], { scene } = useGLTF(`./models/${H.skra}.glb`, false, false), m = useRef<THREE.Group>(null)
  const hl = useMemo(() => H.h.map(([k, e]) => ({ g: (scene.getObjectByName(k) as THREE.Mesh).geometry, m: vefjaefni(e) })), [H, scene])
  useFrame(({ clock }) => { const g = gildi(); m.current?.scale.setScalar(H.k * (0.86 + g * 0.14 + 0.015 * Math.sin(clock.elapsedTime * 3 * g))); if (m.current) m.current.rotation.y = (H.sn?.[1] ?? 0) + 0.18 * Math.sin(clock.elapsedTime * 0.35); for (const x of hl) x.m.emissiveIntensity = 0.02 + g * 0.13 })
  return <group position={[0, y, 0]}><group ref={m} rotation={H.sn}><group position={[-H.mid[0], -H.mid[1], -H.mid[2]]}>{hl.map((x, i) => <mesh key={i} geometry={x.g} material={x.m} />)}</group></group></group>
}
export default function Asasena({ as, inngrip }: { as: As; inngrip: Inngrip }) {
  const g = useGler('#ff8fa8', 0.8), h = useGler('#9fb4ff', 0.75), l = ASAR[as]
  useFrame((_, dt) => tif(Math.min(dt, 0.05), inngrip))
  const bogi = useMemo(() => new THREE.CatmullRomCurve3([[0.9, -2.4, 0], [3.2, -2.2, 0], [4, 0.6, 0], [3.3, 2.9, 0], [0.95, 3, 0]].map((p) => new THREE.Vector3(...(p as [number, number, number])))), [])
  const bogi2 = useMemo(() => new THREE.CatmullRomCurve3([[3.85, 0.2, 0], [2.6, 0.6, 0], [0.9, 0.6, 0]].map((p) => new THREE.Vector3(...(p as [number, number, number])))), [])
  const ror = useMemo(() => [bogi, bogi2].map((b) => new THREE.TubeGeometry(b, 80, 0.2, 16)), [bogi, bogi2])
  const nidur = (y0: number, y1: number, k: () => number) => (i: number, t: number, o: THREE.Object3D) => { if (slembi(i, 3) * 2.2 > k()) return false; const u = (slembi(i) + t * 0.28) % 1; o.position.set((slembi(i, 1) - 0.5) * 0.4, y0 + (y1 - y0) * u, (slembi(i, 2) - 0.5) * 0.4); o.scale.setScalar(mjuk(0, 0.1, u) * (1 - mjuk(0.9, 1, u))) }
  return (
    <group position={[0.2, -0.2, 0]}>
      <Suspense fallback={null}><Kirtilmynd y={Y[0]} n="undirstuka" gildi={() => LIKAN.a} /><Kirtilmynd y={Y[1]} n="dingull" gildi={() => LIKAN.b} /><Kirtilmynd key={as} y={Y[2]} n={as} gildi={() => (inngrip === 'skemmd' ? 0.1 : Math.min(2.2, inngrip === 'graves' ? 2.3 : LIKAN.b))} /></Suspense>
      {[[1.8, 1.7], [-0.7, 1.7]].map(([y, s]) => <mesh key={y} position={[0, y, 0]} material={g} renderOrder={4}><cylinderGeometry args={[0.32, 0.32, s, 32, 1, true]} /></mesh>)}
      {ror.map((x, i) => <mesh key={i} geometry={x} material={h} renderOrder={4} />)}
      <Agnir n={40} litur="#ffc45a" r={0.1} ljos={0.9} f={nidur(2.4, 1, () => LIKAN.a)} />
      <Agnir n={40} litur="#ff7fb0" r={0.1} ljos={0.9} f={nidur(0.2, -1.3, () => LIKAN.b)} />
      <Agnir n={120} litur="#ff9a5a" r={0.095} ljos={0.9} f={(i, t, o) => { if (slembi(i, 3) * 2.2 > LIKAN.c) return false; const u = (slembi(i) + t * 0.13) % 1; (i % 3 ? bogi : bogi2).getPoint(u, o.position); o.position.z += (slembi(i, 2) - 0.5) * 0.2; o.scale.setScalar(mjuk(0, 0.05, u) * (1 - mjuk(0.95, 1, u))) }} />
      <Agnir n={70} litur="#ff9a5a" r={0.095} ljos={0.9} f={(i, t, o) => { if (slembi(i, 4) * 2.2 > LIKAN.c) return false; const u = (slembi(i, 5) + t * 0.16) % 1; o.position.set((slembi(i, 6) - 0.5) * u * 4, -2.7 - u * 1.3, (slembi(i, 7) - 0.5) * u * 2); o.scale.setScalar(1 - mjuk(0.75, 1, u)) }} />
      {inngrip === 'graves' && <Agnir n={26} litur="#8ee06a" ljos={0.5} f={(i, t, o) => { const a = i * 2.4 + t * 0.2; o.position.set(Math.cos(a) * 1.25, -2 + Math.sin(i * 1.7) * 1, Math.sin(a) * 1.25); o.rotation.set(i, a, i * 2) }}><coneGeometry args={[0.1, 0.26, 3]} /></Agnir>}
      {inngrip === 'pilla' && <Agnir n={30} litur="#cfe6ff" ljos={0.5} f={(i, t, o) => { const u = (slembi(i) + t * 0.2) % 1; o.position.set(-5 + u * 6.2, -2.9 + (slembi(i, 1) - 0.5) * 0.4, 0.3); o.scale.setScalar(1 - mjuk(0.9, 1, u)) }}><capsuleGeometry args={[0.08, 0.12, 6, 12]} /></Agnir>}
      <Merki position={[-0.95, 3.1, 0]} hlid={-14} texti="Undirstúka" /><Merki position={[-0.7, 0.6, 0]} hlid={-14} texti="Framhluti heiladinguls" /><Merki position={[-1, -2, 0]} hlid={-14} texti={l.k} />
      <Merki position={[0.32, 1.85, 0]} hlid={10} texti={l.a} flokkur="daufur" /><Merki position={[0.32, -0.6, 0]} hlid={10} texti={l.b} flokkur="daufur" /><Merki position={[0, -4.1, 0]} texti={l.c + ' til líkamans'} flokkur="daufur" />
      <Merki position={[4.2, 1.2, 0]} texti="Hemur losun" breyta={(e) => { e.style.opacity = String(Math.min(1, 0.35 + LIKAN.c * 0.4)) }} />
    </group>
  )
}

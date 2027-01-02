import { useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Aed, ror } from '../lifur/efni'
import type { P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { eggbu, geislar, vaegi, type Eggbu } from './eggbu'
import { iSneidum } from '../svid/sneidar'

export const SKURDUR = 0.3
export const kloid = () => iSneidum('eggbu skorid', () => eggbu(170, 5, SKURDUR)), heilt_ = () => iSneidum('eggbu heilt', () => eggbu(170, 3))
const FRUMA: Vefjagerd = { a: '#d8786a', b: '#96423e', tid: 2.4, hryf: 0.01, gljai: 0.5 }
const KVODA: Vefjagerd = { a: '#e8a04a', b: '#c0702a', tid: 0.9, hryf: 0.006, gljai: 1 }
const VEIK = new THREE.Color('#9a7068')
/** Frumulag eins eggbús sem fylgir TSH. */
function Lagid({ e, h, eftir }: { e: Eggbu; h: MutableRefObject<number>; /** hlutfall frumna sem eru á lífi */ eftir?: MutableRefObject<number> }) {
  const m = useMemo(() => { const x = new THREE.Mesh(e.geo, vefjaefni(FRUMA)); x.raycast = () => {}; return x }, [e])
  useEffect(() => () => (m.material as THREE.Material).dispose(), [m])
  useFrame(() => { const i = m.morphTargetInfluences; if (i) [i[0], i[1]] = vaegi(h.current); const N = e.geo.index!.count; e.geo.setDrawRange(0, Math.round((N / 3) * (eftir?.current ?? 1)) * 3); if (eftir) (m.material as THREE.MeshPhysicalMaterial).color.set(FRUMA.a).lerp(VEIK, 1 - eftir.current) })
  return <primitive object={m} dispose={null} />
}
/** Colloidið, skorið slétt að framan. Við mikið TSH kemur ójafn jaðar þar sem frumurnar éta sig inn í það. */
function Kvodan({ h, magn }: { h: MutableRefObject<number>; magn?: MutableRefObject<number> }) {
  const r = useRef<THREE.Mesh>(null), { geo, u } = useMemo(() => { const g = new THREE.SphereGeometry(1, 128, 96), P = g.attributes.position; return { geo: g, u: Float32Array.from(P.array as Float32Array) } }, []), m = useMemo(() => vefjaefni(KVODA), []), sidast = useRef(-1), v = useMemo(() => new THREE.Vector3(), [])
  useEffect(() => () => { geo.dispose(); m.dispose() }, [geo, m])
  useFrame(() => {
    const k = magn?.current ?? 1, lykill = h.current + k * 7; if (Math.abs(lykill - sidast.current) < 0.003) return; sidast.current = lykill
    const [r0] = geislar(h.current), b = vaegi(h.current)[1], R = (r0 - 0.03) * (0.35 + 0.65 * k), sk = SKURDUR - 0.05, P = geo.attributes.position
    for (let i = 0; i < P.count; i++) { v.set(u[i * 3], u[i * 3 + 1], u[i * 3 + 2]); const hol = Math.max(0, Math.sin(v.x * 9 + 1) * Math.sin(v.y * 9.4) + Math.cos(v.z * 8.6 + v.x * 4) * 0.5), R2 = R * (1 - 0.13 * b * hol); let z = v.z * R2, x = v.x * R2, y = v.y * R2; if (z > sk) { const s = Math.sqrt(Math.max(0, R2 * R2 - sk * sk)) / Math.max(1e-4, Math.hypot(x, y)); const l = Math.min(s, 1); x *= l; y *= l; z = sk } P.setXYZ(i, x, y, z) }
    P.needsUpdate = true; geo.computeVertexNormals()
  })
  return <mesh ref={r} geometry={geo} material={m} raycast={() => null} />
}
/** Kjarnar í frumunum sem skornar eru í sundur. Þeir liggja nær botninum þegar frumurnar eru háar. */
function Kjarnar({ e, h, eftir }: { e: Eggbu; h: MutableRefObject<number>; eftir?: MutableRefObject<number> }) {
  return <Agnir n={e.brun.length} litur="#5a3a9a" ljos={0.18} f={(i, _t, o) => { if (e.saeti[i] > (eftir?.current ?? 1)) return false; const [r0, r1] = geislar(h.current), a = e.brun[i], R = r0 + (r1 - r0) * 0.56, l = Math.hypot(a.x, a.y), f = Math.sqrt(R * R - SKURDUR * SKURDUR); o.position.set((a.x / l) * f, (a.y / l) * f, SKURDUR - 0.05); o.rotation.z = Math.atan2(a.y, a.x); const w = (r1 - r0) / 2; o.scale.set(Math.min(0.2, w * 0.62), 0.15, 0.1) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
}
/** Eitt skorið eggbú í miðju. */
export function Skorid({ h, magn, eftir }: { h: MutableRefObject<number>; magn?: MutableRefObject<number>; eftir?: MutableRefObject<number> }) { const e = useMemo(kloid, []); return <group><Lagid e={e} h={h} eftir={eftir} /><Kvodan h={h} magn={magn} /><Kjarnar e={e} h={h} eftir={eftir} /></group> }
export const GRANNAR: { p: P3; s: number; w: P3 }[] = [
  { p: [-6.2, 1.6, -2.2], s: 0.92, w: [0.4, 1, 0] }, { p: [5.9, 2.4, -2.6], s: 0.85, w: [1, 0.3, 0.6] }, { p: [-3.6, 6.2, -3], s: 0.8, w: [2, 1, 0] }, { p: [2.6, 6.5, -3.2], s: 0.95, w: [0, 2, 1] }, { p: [-4.6, -4.9, -2.8], s: 0.95, w: [1, 1, 2] }, { p: [1.6, -6.2, -2.8], s: 0.86, w: [2, 0, 1] }, { p: [6.2, -3.4, -3], s: 0.9, w: [0.7, 2, 0] }, { p: [0, 0.4, -7], s: 1, w: [1, 2, 0] },
]
/** Háræðar á milli eggbúanna. */
const NET: P3[][] = [
  [[-10, -1.9, -0.6], [-6.4, -2.1, 0.2], [-3.9, -1.5, 0.5], [-3.6, 0.4, 0.6], [-3.1, 2.1, 0.5], [-1.4, 3.75, 0.3], [0.2, 4.1, 0.1], [2, 3.4, 0.3], [4, 3.9, -0.2], [9, 5.4, -1.4]], [[-3.9, -1.5, 0.5], [-3, -2.8, 0.5], [-1.4, -3.7, 0.4], [0.6, -3.95, 0.3], [2.6, -3.1, 0.4], [3.75, -1.5, 0.5], [6.4, -0.6, 0], [10, -0.2, -0.8]], [[3.75, -1.5, 0.5], [3.9, 0.4, 0.4], [3.2, 2.3, 0.4], [2, 3.4, 0.3]],
  [[0.2, 4.1, 0.1], [-0.6, 5.6, -0.6], [-0.6, 9, -2]], [[-1.4, -3.7, 0.4], [-1.7, -5.4, -0.4], [-1.9, -9, -1.6]], [[2.6, -3.1, 0.4], [4, -5, -0.6], [4.6, -9, -2]],
]
export const haraedanet = () => mergeGeometries(NET.map((p) => ror(p, 0.24, 90, 14)))!
export function Vefurinn({ h, magn, eftir, hradi = 1, children, grannar = GRANNAR.length }: { h: MutableRefObject<number>; magn?: MutableRefObject<number>; eftir?: MutableRefObject<number>; hradi?: number; grannar?: number; children?: ReactNode }) {
  const e = useMemo(heilt_, []), n = useMemo(haraedanet, [])
  return <group><Skorid h={h} magn={magn} eftir={eftir} />
    {GRANNAR.slice(0, grannar).map((g, i) => <group key={i} position={g.p} rotation={g.w} scale={g.s}><Lagid e={e} h={h} eftir={eftir} /></group>)}
    <Aed geo={n} litur="#c8343a" dokk="#7a1a20" ljos="#ff9a8a" puls={0.7} hradi={hradi} />
    {/* C-frumur á milli eggbúanna */}
    <Agnir n={7} litur="#7ac0e8" ljos={0.15} f={(i, t, o) => { const w = [0.55, 0.72, 2.5, 2.66, 3.75, 5.3, 5.45][i]; o.position.set(Math.cos(w) * 3.72, Math.sin(w) * 3.72, 0.28 - 0.3 * slembi(i)); o.rotation.z = w; o.scale.set(0.34, 0.44, 0.34).multiplyScalar(1 + 0.02 * Math.sin(t + i)) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    {children}
  </group>
}

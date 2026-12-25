/** Þrjú glerrör, eitt fyrir hvern kost. Hver vísbending er kúla sem fellur í þau rör sem hún passar við. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Merki } from '../../svid/Merki'
import { ekki, gler, lysa, useSima } from './sameiginlegt/Heilanet'

export const VLITIR = ['#ffb347', '#7fd8d0', '#c98aff', '#ff7f9a']
export interface Ror { n: string; /** Kúlurnar hafa fallið. */ fallid: boolean; rett: boolean }
const X = [-2.75, 0, 2.75], BOTN = -2.05, R = 0.35
function Kula({ i, x, y, synd, fallin, litur }: { i: number; x: number; y: number; synd: boolean; fallin: boolean; litur: string }) {
  const g = useRef<THREE.Mesh>(null), T = useRef({ t: 0, s: 0, k: 0 }), e = useMemo(() => lysa(litur, 0.28), [litur]), hx = (i - 1.5) * 1.05, hy = 2.35
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), q = T.current, m = g.current; if (!m) return
    q.k += d; q.s += ((synd ? 1 : 0) - q.s) * Math.min(1, d * 7); q.t = Math.max(0, Math.min(1.7, q.t + (fallin && synd ? d : -d * 2)))
    const a = Math.min(1, q.t / 0.7), w = a * a * (3 - 2 * a), f = Math.max(0, q.t - 0.7), fall = Math.min(1, (f / 0.55) ** 2), hopp = f > 0.55 ? 0.22 * Math.abs(Math.sin((f - 0.55) * 7)) * Math.exp(-(f - 0.55) * 5) : 0, svif = 0.05 * Math.sin(q.k * 1.6 + i) * (1 - w)
    m.position.set(hx + (x - hx) * w, hy + svif + 0.35 * Math.sin(Math.PI * w) * (1 - fall) + (y - hy) * fall + hopp, 0.25 * Math.sin(Math.PI * w)); m.scale.setScalar(Math.max(0.001, q.s)); m.rotation.y += d * 0.4
  })
  return <mesh ref={g} material={e} raycast={ekki}><sphereGeometry args={[R, 40, 30]} /></mesh>
}
function Glas({ x, r, bidur }: { x: number; r: Ror; bidur: boolean }) {
  const [m, b] = useMemo(() => [gler('#cfd8ff', 0.07), lysa('#6a5a7a', 0.05)], []), v = r.rett && r.fallid
  const lag = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.25, 0.02], [0.42, 0.14], [0.47, 0.34], [0.47, 3.1], [0.52, 3.16], [0.5, 3.2]].map(([p, q]) => new THREE.Vector2(p, q)), 48), [])
  useFrame(() => { m.side = THREE.DoubleSide; m.emissive.set(v ? '#8fe0a0' : '#cfd8ff'); m.emissiveIntensity += ((v ? 0.8 : bidur ? 0.12 : 0.02) - m.emissiveIntensity) * 0.08; m.opacity += ((v ? 0.1 : r.fallid ? 0.05 : 0.08) - m.opacity) * 0.08; b.color.set(v ? '#5fae78' : '#6a5a7a') })
  return <group position={[x, BOTN - 0.05, 0]}><mesh geometry={lag} material={m} raycast={ekki} renderOrder={3} /><mesh position={[0, -0.08, 0]} material={b} raycast={ekki}><cylinderGeometry args={[0.6, 0.68, 0.14, 48]} /></mesh></group>
}
export function Tilfellasena({ ror, v, synd, fokus }: { ror: Ror[]; /** Fyrir hverja vísbendingu, númer röranna sem hún passar við. */ v: number[][]; synd: number; fokus: boolean }) {
  const sima = useSima(), kulur = v.flatMap((a, i) => a.map((j) => ({ i, j, y: BOTN + 0.02 + R + v.slice(0, i).filter((q) => q.includes(j)).length * R * 2.02 })))
  return <group position={sima ? [0.05, 1, 0] : [0.85, 0.15, 0]} scale={sima ? 0.52 : 0.92}>
    {ror.map((r, j) => <group key={j}><Glas x={X[j]} r={r} bidur={fokus} /><Merki position={[X[j], BOTN - (j === 1 ? 0.95 : 0.45), 0.2]} texti={r.n} flokkur={r.fallid && r.rett ? 'fremst' : r.fallid ? 'daufur' : ''} /></group>)}
    {kulur.map((q) => <Kula key={`${q.i}${q.j}`} i={q.i} x={X[q.j]} y={q.y} synd={q.i < synd} fallin={ror[q.j].fallid} litur={VLITIR[q.i]} />)}
  </group>
}

/** Það sem flestar senur heilkenna eiga saman: staðurinn á skjánum, matt efni og hjartalínurit sem rennur. */
import type { ReactNode } from 'react'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { useSima } from './Litningar'

export type P3 = [number, number, number]
export const S = THREE.MathUtils.smoothstep, K = THREE.MathUtils.clamp, UPP = new THREE.Vector3(0, 1, 0)
export const Mott = ({ c, ...r }: { c: string; transparent?: boolean; opacity?: number; depthWrite?: boolean }) => <meshPhysicalMaterial color={c} roughness={0.6} clearcoat={0.25} envMapIntensity={0.3} side={THREE.DoubleSide} {...r} />
export function Rammi({ y = 0.25, s = 0.95, snu = [0.12, -0.2, 0], sy = 1.05, ss = 0.45, children }: { y?: number; s?: number; snu?: P3; sy?: number; ss?: number; children: ReactNode }) {
  const sima = useSima()
  return <group position={sima ? [0.1, sy, 0] : [1.05, y, 0]} scale={sima ? ss : s} rotation={snu}>{children}</group>
}
export const slanga = (p: P3[], r: number, n = 80) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), n, r, 16)
/** Hjartalínurit sem rennur til vinstri. y(t) er hæðin á tíma t og nu() er tíminn á hægri endanum. */
export function Rit({ y, nu, lita, litur = '#d8a860', b = 7, hradi = 2 }: { y: (t: number) => number; nu: () => number; lita?: (t: number, c: THREE.Color) => void; litur?: string; b?: number; hradi?: number }) {
  const N = 560, br = b / N, ti = (i: number) => nu() - ((N - i) * br) / hradi
  return <Agnir n={N} litur={litur} ljos={0.35} lita={lita && ((i, c) => lita(ti(i), c))} f={(i, _t, o) => { const y0 = y(ti(i)), dy = y(ti(i + 1)) - y0; o.position.set(-b / 2 + (i + 0.5) * br, y0 + dy / 2, 0); o.rotation.z = Math.atan2(dy, br) - Math.PI / 2; o.scale.y = Math.hypot(br, dy) + 0.015 }}><cylinderGeometry args={[0.03, 0.03, 1, 8]} /></Agnir>
}

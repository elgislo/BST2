import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { grein } from '../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'

type P3 = [number, number, number]
export const METT = '#6fe0a0', SVANG = '#ff9a4a'
/** Taugafrumurnar tvær undir æðinni. Sú vinstri dregur úr svengd og sú hægri eykur hana. */
export const TAUG: { x: number; c: string }[] = [{ x: -0.55, c: METT }, { x: 2.75, c: SVANG }], TY = 0.25
const GREINAR: P3[][] = [[[0, 0.2, 0], [-0.25, 0.65, 0.1], [-0.6, 1.05, 0.05], [-0.7, 1.35, 0.1]], [[0.05, 0.25, 0], [0.2, 0.7, 0.05], [0.15, 1.05, 0.1], [0.35, 1.38, 0]], [[-0.2, 0.05, 0], [-0.75, 0.25, 0.15], [-1.1, 0.6, 0.1]], [[0.2, 0.05, 0], [0.7, 0.3, -0.1], [1.05, 0.7, 0]]]
export const SX = 1.75
const SIMI: P3[][] = TAUG.map((t) => [[t.x, TY - 0.2, 0], [THREE.MathUtils.lerp(t.x, SX, 0.25), -0.7, 0.1], [THREE.MathUtils.lerp(t.x, SX, 0.7), -1.35, 0.1], [THREE.MathUtils.lerp(t.x, SX, 0.88), -2, 0.1]])

export function Taug({ k, virkni }: { k: number; virkni: () => number }) {
  const { x, c } = TAUG[k], g = useMemo(() => GREINAR.map((p) => grein(p, 0.13, 0.035)), []), simi = useMemo(() => grein(SIMI[k], 0.12, 0.06), [k]), ferill = useMemo(() => new THREE.CatmullRomCurve3(SIMI[k].map((p) => new THREE.Vector3(...p))), [k])
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.1, roughness: 0.42, clearcoat: 0.6, envMapIntensity: 0.35 }), [c]), dauf = useMemo(() => new THREE.Color('#6a5a72'), []), skaer = useMemo(() => new THREE.Color(c), [c])
  useFrame(({ clock }) => { const v = virkni(); m.color.copy(dauf).lerp(skaer, 0.25 + 0.75 * v); m.emissive.copy(m.color); m.emissiveIntensity = 0.06 + 0.4 * v * (0.5 + 0.5 * Math.sin(clock.elapsedTime * (3 + 5 * v) + k)) })
  return <>
    <group position={[x, TY, 0]}><mesh material={m} scale={[0.4, 0.34, 0.34]} raycast={() => null}><sphereGeometry args={[1, 40, 30]} /></mesh>{g.map((q, i) => <mesh key={i} geometry={q} material={m} raycast={() => null} />)}
      <mesh position={[0, 0.02, 0.24]} raycast={() => null}><sphereGeometry args={[0.15, 28, 20]} /><meshPhysicalMaterial color="#f0e2ff" emissive="#f0e2ff" emissiveIntensity={0.06} roughness={0.45} clearcoat={0.5} envMapIntensity={0.35} /></mesh></group>
    <mesh geometry={simi} material={m} raycast={() => null} />
    <Agnir n={16} litur={c} ljos={1.2} r={0.075} f={(i, t, o) => { const v = virkni(); if (slembi(i, 41 + k) > v) return false; const u = (slembi(i, 43 + k) + t * 0.42) % 1; ferill.getPoint(u, o.position); o.position.z += 0.13; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
  </>
}

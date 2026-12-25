import { useMemo, type ReactNode } from 'react'
import * as THREE from 'three'
import type { P3 } from '../../Senur'

/** Kringlóttur smásjárgluggi. Innihaldið á að vera innan við geislann 0,92. */
export function Gluggi({ p, k, sima, botn = '#2c2230', children }: { p: P3; k: number; sima: boolean; botn?: string; children?: ReactNode }) {
  const M = useMemo(() => ({ umgjord: new THREE.MeshPhysicalMaterial({ color: '#8a96a8', metalness: 0.3, roughness: 0.45, clearcoat: 0.4, envMapIntensity: 0.4 }), botn: new THREE.MeshPhysicalMaterial({ color: botn, roughness: 0.9, envMapIntensity: 0.4 }) }), [])
  return <group position={p} scale={k} rotation={[0, sima ? 0 : -0.15, 0]}>
    <mesh material={M.botn} position={[0, 0, -0.12]} raycast={() => null}><circleGeometry args={[1, 60]} /></mesh><mesh material={M.umgjord} raycast={() => null}><torusGeometry args={[1.02, 0.045, 14, 80]} /></mesh>
    {children}
  </group>
}
/** Slanga sem mjókkar eða breikkar eftir r(u). */
export function mjoslanga(c: THREE.Curve<THREE.Vector3>, n: number, r: (u: number) => number, m = 12) {
  const g = new THREE.TubeGeometry(c, n, 1, m), P = g.attributes.position, v = new THREE.Vector3()
  for (let i = 0; i <= n; i++) { const u = i / n, q = c.getPointAt(u), k = r(u); for (let j = 0; j <= m; j++) { const a = i * (m + 1) + j; v.fromBufferAttribute(P, a).sub(q).multiplyScalar(k).add(q); P.setXYZ(a, v.x, v.y, v.z) } }
  g.computeVertexNormals(); return g
}
/** Hnúður með ójöfnu yfirborði, geisli um 1. */
export function hnudur(fra = 1) {
  const g = new THREE.IcosahedronGeometry(1, 18), P = g.attributes.position
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = 1 + 0.12 * Math.sin(x * 5 + fra) * Math.cos(y * 4 + fra) + 0.07 * Math.sin(z * 8 + y * 6 + fra) + 0.03 * Math.sin(x * 15 - y * 12); P.setXYZ(i, x * q, y * q, z * q) }
  g.computeVertexNormals(); return g
}
/** Aðeins staðsetning og stefna, svo hægt sé að sameina eða móta formið. */
export function hreint(g: THREE.BufferGeometry) {
  const P = g.attributes.position, N = g.attributes.normal, p = new Float32Array(P.count * 3), q = new Float32Array(P.count * 3), u = new THREE.BufferGeometry()
  for (let i = 0; i < P.count; i++) { p.set([P.getX(i), P.getY(i), P.getZ(i)], i * 3); q.set([N.getX(i), N.getY(i), N.getZ(i)], i * 3) }
  u.setAttribute('position', new THREE.BufferAttribute(p, 3)); u.setAttribute('normal', new THREE.BufferAttribute(q, 3)); u.setIndex(Array.from(g.index!.array)); return u
}

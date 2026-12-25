import { useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { lerp } from '../../../lyfin/vefir/sameiginlegt/grunnur'
import { useVef } from '../../Senur'

/** Bolur maursins er kúptur eins og skjaldbaka, með fínum þverrákum. */
function bolur(n = 90) {
  const q = new THREE.SphereGeometry(1, n, Math.round(n * 0.66)), p = q.attributes.position
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.016 * Math.sin(x * 40 + 1.4 * Math.cos(z * 3)) * (y > -0.3 ? 1 : 0.3) - 0.07 * Math.exp(-(((x - 0.3) / 0.08) ** 2)); p.setXYZ(i, x * k, y * (y > 0 ? 0.64 : 0.36) * k, z * 0.78 * k) }
  q.computeVertexNormals(); return q
}
const FAETUR = [0, 1, 2, 3].flatMap((i) => [1, -1].map((s) => ({ i, s, p: [[0.62, 0.38, -0.3, -0.58][i], -0.16, s * [0.42, 0.58, 0.56, 0.4][i]] as [number, number, number], y0: [0.35, 0.8, 2.25, 2.7][i] })))
/** Fótur: tveir liðir. Tveir fremstu enda í sogblöðku en aftari í löngu hári. */
const fotur = (fram: boolean) => {
  const g: THREE.BufferGeometry[] = [new THREE.CapsuleGeometry(0.1, 0.18, 6, 12).rotateZ(Math.PI / 2).translate(0.13, 0, 0), new THREE.CapsuleGeometry(0.065, 0.14, 6, 12).rotateZ(Math.PI / 2 - 0.1).translate(0.33, -0.02, 0)]
  g.push(fram ? new THREE.CylinderGeometry(0.014, 0.014, 0.24, 6).rotateZ(Math.PI / 2 - 0.2).translate(0.5, -0.05, 0) : new THREE.CylinderGeometry(0.004, 0.014, 0.75, 6).rotateZ(Math.PI / 2 - 0.12).translate(0.76, -0.08, 0)); if (fram) g.push(new THREE.SphereGeometry(0.05, 12, 9).translate(0.62, -0.075, 0))
  return mergeGeometries(g.map((x) => x.toNonIndexed()))!
}
const hofud = () => mergeGeometries([new THREE.SphereGeometry(1, 24, 18).scale(0.24, 0.15, 0.2).translate(1, -0.05, 0), ...[1, -1].map((s) => new THREE.ConeGeometry(0.055, 0.2, 12).rotateZ(-Math.PI / 2).translate(1.2, -0.08, s * 0.07))].map((x) => x.toNonIndexed()))!
/** Allur maurinn í einu neti fyrir smáa maura sem margir sjást í einu. */
export const maurnet = () => mergeGeometries([bolur(40).toNonIndexed(), hofud(), ...FAETUR.map(({ i, s, p, y0 }) => fotur(i < 2).rotateZ(-0.3).rotateY(-s * y0).translate(...p))])!
/** Maur með hreyfanlega fætur. K segir hve lamaður hann er. */
export function Maur({ K, hradi = 7 }: { K: RefObject<number>; hradi?: number }) {
  const bol = useVef({ a: '#e6c078', b: '#94622a', tid: 3, hryf: 0.02, gljai: 0.45 }), fot = useVef({ a: '#b9753c', b: '#6a3a14', tid: 3, hryf: 0.02, gljai: 0.5 }), f = useRef<(THREE.Group | null)[]>([]), b = useRef<THREE.Group>(null), t = useRef(0)
  const g = useMemo(() => ({ bol: bolur(), hofud: hofud(), fram: fotur(true), aftur: fotur(false) }), [])
  useFrame((_, dt) => {
    const k = K.current ?? 0; t.current += Math.min(dt, 0.05) * lerp(hradi, 0.05, k)
    f.current.forEach((o, n) => { if (!o) return; const { i, s, y0 } = FAETUR[n], v = Math.sin(t.current + i * 1.7 + (s > 0 ? 0 : Math.PI)) * (1 - k); o.rotation.set(0, -s * (y0 + 0.28 * v + 0.35 * k), 0); o.children[0].rotation.z = lerp(-0.32 + 0.3 * v, -1.15, k) })
    if (b.current) b.current.position.set(0.05 * Math.sin(t.current * 0.7) * (1 - k), 0.02 * Math.sin(t.current) * (1 - k) - 0.05 * k, 0)
  })
  return <group ref={b}><mesh geometry={g.bol} material={bol} raycast={() => null} /><mesh geometry={g.hofud} material={fot} raycast={() => null} />
    {FAETUR.map(({ i, p }, n) => <group key={n} ref={(o) => { f.current[n] = o }} position={p}><mesh geometry={i < 2 ? g.fram : g.aftur} material={fot} raycast={() => null} /></group>)}
  </group>
}

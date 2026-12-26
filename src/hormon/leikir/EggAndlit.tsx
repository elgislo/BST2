import { useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

/** Svipur: opin er hve opin augun eru, bros frá −1 til 1, undrun gerir munninn kringlóttan og hx/hy er hvert er horft. */
export interface Svipur { opin: number; bros: number; undrun: number; hx: number; hy: number }
export const svipur = (): Svipur => ({ opin: 0, bros: 0, undrun: 0, hx: 0, hy: 0 })
const kula = new THREE.SphereGeometry(1, 20, 14), svart = new THREE.MeshPhysicalMaterial({ color: '#2a1018', roughness: 0.18, clearcoat: 1, envMapIntensity: 0.7 }), hvitt = new THREE.MeshBasicMaterial({ color: '#fff' }), kinn = new THREE.MeshBasicMaterial({ color: '#ff6f61', transparent: true, opacity: 0.32, depthWrite: false })
const bogi = (() => { const g = new THREE.TorusGeometry(1, 0.2, 8, 18, Math.PI).rotateZ(Math.PI), a = new THREE.SphereGeometry(0.2, 8, 6).translate(-1, 0, 0), b = new THREE.SphereGeometry(0.2, 8, 6).translate(1, 0, 0); return mergeGeometries([g, a, b])! })()
/** Andlit framan á kúlu með geislann 1. Snýr í +z. */
export function Andlit({ sv, fra = 0 }: { sv: RefObject<Svipur>; fra?: number }) {
  const r = useRef<THREE.Group>(null), au = useRef<(THREE.Group | null)[]>([]), mu = useRef<THREE.Mesh>(null), op = useRef<THREE.Mesh>(null), t = useRef(fra * 1.7), s = useRef(svipur())
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-dt * 9), a = s.current, b = sv.current; t.current += dt
    for (const n of ['opin', 'bros', 'undrun', 'hx', 'hy'] as const) a[n] += (b[n] - a[n]) * k
    const blikk = (t.current * 0.31 + fra * 0.37) % 1 > 0.965 ? 0.08 : 1, o = Math.max(0.09, a.opin * blikk)
    if (r.current) r.current.rotation.set(-a.hy * 0.42, a.hx * 0.5, 0)
    au.current.forEach((e) => { if (e) e.scale.set(1 + (1 - o) * 0.18, o, 1) })
    if (mu.current) { const b2 = Math.abs(a.bros) < 0.08 ? 0.08 : a.bros; mu.current.scale.set(0.16, 0.145 * b2, 0.14); mu.current.position.y = -0.2 + (b2 < 0 ? -0.07 : 0); mu.current.visible = a.undrun < 0.5 }
    if (op.current) { op.current.visible = a.undrun >= 0.5; op.current.scale.set(0.1, 0.13 * a.undrun, 0.06) }
  })
  return <group ref={r}>
    {[-1, 1].map((h, i) => <group key={h} position={[h * 0.35, 0.1, 0.9]}><group ref={(e) => { au.current[i] = e }}><mesh geometry={kula} material={svart} scale={[0.165, 0.235, 0.09]} /><mesh geometry={kula} material={hvitt} position={[0.04 - h * 0.012, 0.09, 0.075]} scale={[0.062, 0.076, 0.03]} /><mesh geometry={kula} material={hvitt} position={[-0.045, -0.06, 0.078]} scale={0.024} /></group><mesh geometry={kula} material={kinn} position={[h * 0.2, -0.2, -0.09]} scale={[0.13, 0.08, 0.05]} /></group>)}
    <mesh ref={mu} geometry={bogi} material={svart} position={[0, -0.2, 0.97]} /><mesh ref={op} geometry={kula} material={svart} position={[0, -0.24, 0.96]} />
  </group>
}
/** Eggið sjálft: gyllt kúla með andliti, glæra himnan utan um það og frumurnar sem fylgja því. */
export function Eggid({ sv, fra = 0, kragi = 1 }: { sv: RefObject<Svipur>; fra?: number; kragi?: number }) {
  const efni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffc451', emissive: '#e07a12', emissiveIntensity: 0.38, roughness: 0.34, clearcoat: 0.8, envMapIntensity: 0.45 }), [])
  const kr = useMemo(() => { const n = 40, m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 10, 8), new THREE.MeshPhysicalMaterial({ color: '#f2a6cf', emissive: '#a83f7a', emissiveIntensity: 0.25, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.4 }), n), o = new THREE.Object3D(); for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996, z = Math.sin(a) * r; o.position.set(Math.cos(a) * r, y, z > 0.32 ? -z : z).multiplyScalar(1.16); o.scale.setScalar(0.85 + 0.35 * Math.abs(Math.sin(i * 7))); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.raycast = () => {}; return m }, [])
  return <group>{kragi > 0 && <primitive object={kr} />}<mesh material={efni} geometry={kula} /><Andlit sv={sv} fra={fra} /></group>
}

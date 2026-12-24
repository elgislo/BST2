import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { useVef } from '../../../sjukdomar/Senur'
import { Agnir } from '../../../svid/Agnir'

export type P3 = [number, number, number]
export const lerp = THREE.MathUtils.lerp
/** Fruma opnuð að framan: bakveggur, botn og himna sem umlykur. */
export function OpinFruma({ x = 0, y = 0, w, h, d = 2, a, b, himna }: { x?: number; y?: number; w: number; h: number; d?: number; a: string; b: string; himna: string }) {
  const e = useVef({ a, b, tid: 1.3, hryf: 0.03, gljai: 0.25 }), hm = useVef({ a: himna, b: a, tid: 3, hryf: 0.012, gljai: 0.6 })
  const g = useMemo(() => new RoundedBoxGeometry(w, h, 0.5, 8, 0.24), [w, h]), rim = useMemo(() => {
    const r = 0.55, s = new THREE.Shape(), form = (q: THREE.Shape | THREE.Path, W: number, H: number, R: number) => { q.moveTo(-W + R, -H); q.lineTo(W - R, -H); q.quadraticCurveTo(W, -H, W, -H + R); q.lineTo(W, H - R); q.quadraticCurveTo(W, H, W - R, H); q.lineTo(-W + R, H); q.quadraticCurveTo(-W, H, -W, H - R); q.lineTo(-W, -H + R); q.quadraticCurveTo(-W, -H, -W + R, -H) }
    form(s, w / 2, h / 2, r); const o = new THREE.Path(); form(o, w / 2 - 0.14, h / 2 - 0.14, r - 0.1); s.holes.push(o)
    return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 12 })
  }, [w, h, d])
  return <group position={[x, y, 0]}><mesh geometry={g} material={e} position={[0, 0, -d + 0.05]} raycast={() => null} /><mesh geometry={rim} material={hm} position={[0, 0, -d]} raycast={() => null} /></group>
}
export function Kjarni({ p, r = 0.8 }: { p: P3; r?: number }) { const e = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }); return <mesh position={p} material={e} raycast={() => null}><sphereGeometry args={[r, 40, 28]} /></mesh> }
/** Kúlur með eigið efni, í einni teikningu. */
export function Blodrur({ n, e, f }: { n: number; e: THREE.Material; f: (i: number, t: number, o: THREE.Object3D) => void }) {
  const ref = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), t = useRef(0)
  useFrame((_, dt) => { const m = ref.current; if (!m) return; t.current += Math.min(dt, 0.05); for (let i = 0; i < n; i++) { f(i, t.current, o); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true })
  return <instancedMesh ref={ref} args={[undefined, undefined, n]} material={e} frustumCulled={false} raycast={() => null}><sphereGeometry args={[0.24, 28, 20]} /></instancedMesh>
}
export type P2 = [number, number]
/** Skurðflötur á litlu próteini svo það sjáist ekki holt. */
export function Skurdur({ g, litur = '#c4dcf6', ...p }: { g: THREE.BufferGeometry; litur?: string; position?: P3; rotation?: P3; scale?: number }) { return <mesh geometry={g} raycast={() => null} {...p}><meshStandardMaterial color={litur} roughness={0.7} side={THREE.DoubleSide} /></mesh> }
export const SKN = 63, SKK = Array.from({ length: SKN }, (_, i) => { const l = Math.floor(i / 7), j = i % 7, a = (j / 6) * Math.PI * 2 + l * 0.52; return [j < 6 ? Math.cos(a) * 0.35 : 0, -1.72 + l * 0.315 + (j === 6 ? 0.08 : 0), j < 6 ? Math.sin(a) * 0.35 : 0] as P3 })
/** Glas með kúlum. magn er hlutfall af fullu glasi. */
export function Glas({ c, magn, ljos = 0.28 }: { c: string; magn: () => number; ljos?: number }) {
  const gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#cfe0ff', transparent: true, opacity: 0.13, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), [])
  return <>
      <mesh material={gler} raycast={() => null} renderOrder={4}><cylinderGeometry args={[0.62, 0.62, 3.9, 56, 1, true]} /></mesh>
      <mesh position={[0, -1.98, 0]} raycast={() => null}><cylinderGeometry args={[0.7, 0.74, 0.12, 56]} /><meshPhysicalMaterial color="#3a2a48" roughness={0.4} clearcoat={0.6} /></mesh><mesh position={[0, 1.95, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[0.62, 0.025, 10, 60]} /><meshPhysicalMaterial color="#dfe8ff" roughness={0.2} /></mesh>
      <Agnir n={SKN} litur={c} ljos={ljos} f={(i, t, o) => { const m = magn() * SKN, u = Math.min(1, Math.max(0, m - i)); if (u <= 0) return false; const q = SKK[i]; o.position.set(q[0], q[1] + (1 - u) * 0.5 + 0.012 * Math.sin(t * 2 + i), q[2]); o.rotation.set(i, i * 2, 0); o.scale.setScalar(u) }}><icosahedronGeometry args={[0.165, 3]} /></Agnir>
  </>
}
/* ---------- Taugafruma sem róast ---------- */
/** Mjókkandi grein: rör sem byrjar vítt og endar grannt. */
export function grein(k: P3[], r0: number, r1: number, v = 1) {
  const c = new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p))), n = 60, m = 18, g = new THREE.TubeGeometry(c, n, 1, m), a = g.attributes.position, q = new THREE.Vector3(), w = new THREE.Vector3()
  for (let i = 0; i <= n; i++) { c.getPointAt(i / n, q); const r = lerp(r0, r1, Math.pow(i / n, v)); for (let j = 0; j <= m; j++) { const h = i * (m + 1) + j; w.fromBufferAttribute(a, h).sub(q).multiplyScalar(r).add(q); a.setXYZ(h, w.x, w.y, w.z) } }
  g.computeVertexNormals(); return g
}
/** Eitt skot: snöggt upp og hægar niður. */
export const skot = (s: number) => (s < 0 ? 0 : Math.min(1, s * 22) * Math.exp(-s * 7))

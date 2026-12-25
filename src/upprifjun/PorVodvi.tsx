import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { efni } from '../stodkerfi/sameiginlegt/Eintok'
import type { P3 } from '../stodkerfi/sameiginlegt/form'
import { grindefni } from '../stodkerfi/sameiginlegt/grindefni'
import { Knippi } from '../stodkerfi/sameiginlegt/Knippi'
import { mjuk, slembi } from '../svid/Leiksvid'

/** Tvö bein með hjörulið í miðju. sin: vöðvi beygir liðinn í gegnum langa sin. band: liðurinn gliðnar og bandið heldur. styttist og hemlar: sama lóð upp og niður. */
export type Lidgerd = 'sin' | 'band' | 'styttist' | 'hemlar'
const beinform = (l: number, r: number) => new THREE.LatheGeometry([[0.001, 0], [0.6, 0.03], [1.12, 0.14], [1.22, 0.3], [0.98, 0.52], [0.7, 0.8]].map(([x, y]) => new THREE.Vector2(x * r, y)).concat([new THREE.Vector2(0.62 * r, l * 0.6), new THREE.Vector2(0.72 * r, l * 0.85), new THREE.Vector2(0.85 * r, l), new THREE.Vector2(0.001, l + 0.02)]), 36)
const Z = new THREE.Vector3(0, 0, 1)
/** Þræðir í knippi á milli tveggja punkta. */
const vondull = (n: number, a: P3, ra: number, b: P3, rb: number): [P3[], P3[]] => { const f = (c: P3, r: number) => Array.from({ length: n }, (_, i): P3 => { const w = i * 2.4, q = r * Math.sqrt((i + 0.5) / n); return [c[0] + q * Math.cos(w), c[1] + 0.06 * (slembi(i) - 0.5), c[2] + q * Math.sin(w)] }); return [f(a, ra), f(b, rb)] }

export function Lidamot({ gerd }: { gerd: Lidgerd }) {
  const lodrett = gerd === 'sin' || gerd === 'band', D = useRef({ t: 0, h: 0, v: 0 }), g = useRef<THREE.Group>(null)
  const E = useMemo(() => ({ b: grindefni({ litur: '#cbb488' }), brj: efni('#b9d4dc', { roughness: 0.3 }), lod: efni('#5a6472', { roughness: 0.35, metalness: 0.7 }) }), [])
  const G = useMemo(() => ({ upp: beinform(2.3, 0.4), nid: beinform(2.15, 0.36) }), [])
  const V = useMemo(() => gerd === 'band' ? vondull(16, [0.42, 0.55, 0], 0.13, [0.4, -0.55, 0], 0.13) : lodrett ? vondull(26, [0.5, 2.15, 0], 0.2, [0.3, -0.75, 0], 0.07) : vondull(26, [0.42, 2.15, 0], 0.18, [0.28, -0.62, 0], 0.07), [gerd, lodrett])
  const faera = useMemo(() => (v: THREE.Vector3) => { v.applyAxisAngle(Z, D.current.h); if (gerd === 'band') v.y -= 0.02 }, [gerd])
  useFrame((_, dt) => {
    const d = D.current; d.t = (d.t + Math.min(dt, 0.05)) % 5; const upp = mjuk(0.4, 2, d.t), nid = mjuk(2.7, 4.3, d.t), k = upp * (1 - nid)
    // Hornið er frá beinni línu niður. Vöðvinn er hægra megin svo beygjan er til hægri.
    if (gerd === 'sin') { d.h = 0.12 + 0.95 * k; d.v = d.t > 0.35 && d.t < 2.6 ? 1 : 0 }
    if (gerd === 'band') { d.h = -0.2 * Math.max(0, Math.sin(d.t * 2.513)); d.v = Math.min(1, -d.h / 0.17) }
    if (gerd === 'styttist') { d.h = 0.75 + 1.25 * k; d.v = d.t > 0.35 && d.t < 2.3 ? 1 : 0 }
    if (gerd === 'hemlar') { d.h = 2 - 1.25 * k; d.v = d.t > 0.35 && d.t < 2.3 ? 1 : 0 }
    g.current!.rotation.z = d.h
  })
  return <group rotation={[0.06, -0.35, 0]} position={[lodrett ? -0.1 : -0.55, lodrett ? 0.05 : -0.35, 0]} scale={0.98}>
    <mesh geometry={G.upp} material={E.b} position={[0, 0.07, 0]} raycast={() => null} /><mesh material={E.brj} position={[0, 0.17, 0]} scale={[1.2, 0.34, 1.2]} raycast={() => null}><sphereGeometry args={[0.36, 32, 20]} /></mesh>
    <group ref={g}><mesh geometry={G.nid} material={E.b} rotation={[Math.PI, 0, 0]} position={[0, -0.07, 0]} raycast={() => null} /><mesh material={E.brj} position={[0, -0.16, 0]} scale={[1.2, 0.34, 1.2]} raycast={() => null}><sphereGeometry args={[0.33, 32, 20]} /></mesh>
      {!lodrett && <group position={[0, -2.1, 0]} rotation={[Math.PI / 2, 0, 0]}><mesh material={E.lod} raycast={() => null}><cylinderGeometry args={[0.1, 0.1, 1.1, 24]} /></mesh>{[-0.5, 0.5].map((y) => <mesh key={y} material={E.lod} position={[0, y, 0]} raycast={() => null}><cylinderGeometry args={[0.42, 0.42, 0.24, 40]} /></mesh>)}</group>}</group>
    {gerd === 'band' ? <Knippi fra={V[0]} til={V[1]} fB={faera} mid={[0.09, 0, 0]} r={0.055} bunga={0} sin={0} litur="#d8cba8" virkur="#ffb03a" virkni={() => D.current.v} />
      : <Knippi fra={V[0]} til={V[1]} fB={faera} mid={[lodrett ? 0.18 : 0.42, 0.1, 0]} r={lodrett ? 0.1 : 0.12} sneid={16} sin={gerd === 'sin' ? 0.5 : 0.2} sinA={0.08} virkur={gerd === 'hemlar' ? '#4fb4ff' : '#ffb14a'} virkni={() => D.current.v} />}
  </group>
}

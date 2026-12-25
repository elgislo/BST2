/** Slanga eða poki með misjafnri vídd eftir miðlínu: magi, endaþarmur, æð. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ekki, gler, kurva, type P3 } from './Heilanet'

const HL = 40
/** vidd(u, t) er radíus eftir miðlínunni og er lesin í hverjum ramma. */
export function Slanga({ k, vidd, litur = '#d98a94', gegn = 0.2, n = 70, ljos = 0.06, bak = true }: { k: P3[]; vidd: (u: number, t: number) => number; litur?: string; gegn?: number; n?: number; ljos?: number; bak?: boolean }) {
  const V = useRef(vidd), T = useRef(0); V.current = vidd
  const { g, P, N, B } = useMemo(() => {
    const c = kurva(k), f = c.computeFrenetFrames(n, false), P = c.getSpacedPoints(n), g = new THREE.BufferGeometry(), ix: number[] = []
    for (let i = 0; i < n; i++) for (let j = 0; j < HL; j++) { const a = i * (HL + 1) + j, b = a + HL + 1; ix.push(a, b, a + 1, b, b + 1, a + 1) }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((n + 1) * (HL + 1) * 3), 3)); g.setIndex(ix); return { g, P, N: f.normals, B: f.binormals }
  }, [JSON.stringify(k), n])
  const e = useMemo(() => { const m = gler(litur, gegn); m.emissiveIntensity = ljos; if (bak) m.side = THREE.DoubleSide; if (gegn >= 1) { m.transparent = false; m.depthWrite = true } return m }, [litur, gegn, ljos, bak])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const p = g.attributes.position as THREE.BufferAttribute
    for (let i = 0; i <= n; i++) { const r = Math.max(0.002, V.current(i / n, T.current)); for (let j = 0; j <= HL; j++) { const a = (j / HL) * Math.PI * 2, c = Math.cos(a) * r, s = Math.sin(a) * r; p.setXYZ(i * (HL + 1) + j, P[i].x + N[i].x * c + B[i].x * s, P[i].y + N[i].y * c + B[i].y * s, P[i].z + N[i].z * c + B[i].z * s) } }
    p.needsUpdate = true; g.computeVertexNormals()
  })
  return <mesh geometry={g} material={e} raycast={ekki} renderOrder={gegn < 1 ? 3 : 0} frustumCulled={false} />
}

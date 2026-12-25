import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/** Vefjalag skorið að framan. topp gefur yfirborðið í punktinum (x, z) og botn neðri brúnina. Reiknað aftur þegar lykill breytist. */
export function Jardlag({ x0 = -7, x1 = 7, dypt = 3.2, n = 110, m = 20, topp, botn, efni, lykill, rod }: { x0?: number; x1?: number; dypt?: number; n?: number; m?: number; topp: (x: number, z: number) => number; botn: (x: number) => number; efni: THREE.Material; lykill: () => number; rod?: number }) {
  const sidast = useRef(NaN), f = useRef({ topp, botn }); f.current = { topp, botn }
  const g = useMemo(() => {
    const g = new THREE.BufferGeometry(), W = n + 1, H = m + 1, ix: number[] = []
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * W + i; ix.push(a, a + 1, a + W, a + 1, a + W + 1, a + W) }
    const o = W * H; for (let i = 0; i < n; i++) { const a = o + i, c = a + W; ix.push(a, c, a + 1, a + 1, c, c + 1) }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((W * H + 2 * W) * 3), 3)); g.setIndex(ix); return g
  }, [n, m])
  useFrame(() => {
    const l = lykill(); if (Math.abs(l - sidast.current) < 0.001) return; sidast.current = l
    const P = g.attributes.position.array as Float32Array, F = f.current; let q = 0
    const x = (i: number) => x0 + ((x1 - x0) * i) / n
    for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const z = (-dypt * j) / m; P[q++] = x(i); P[q++] = Math.max(F.botn(x(i)), F.topp(x(i), z)); P[q++] = z }
    for (let i = 0; i <= n; i++) { P[q++] = x(i); P[q++] = Math.max(F.botn(x(i)), F.topp(x(i), 0)); P[q++] = 0 }
    for (let i = 0; i <= n; i++) { P[q++] = x(i); P[q++] = F.botn(x(i)); P[q++] = 0 }
    g.attributes.position.needsUpdate = true; g.computeVertexNormals()
  })
  return <mesh geometry={g} material={efni} frustumCulled={false} renderOrder={rod} raycast={() => null} />
}

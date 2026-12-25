import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Vefur í þversniði á milli tveggja lína. f gefur [ax, ay, bx, by] á staðnum u frá 0 til 1.
 * Framhliðin bungar út um bunga og hliðarnar ná aftur um dypt. lykill() breytist þegar þarf að reikna lögunina aftur.
 */
export function Bordi({ n = 80, m = 8, f, dypt = 1.2, bunga = 0.06, efni, lykill, rod }: { n?: number; m?: number; f: (u: number) => [number, number, number, number]; dypt?: number; bunga?: number; efni: THREE.Material; lykill: () => number; rod?: number }) {
  const sidast = useRef(NaN), fall = useRef(f); fall.current = f
  const g = useMemo(() => {
    const g = new THREE.BufferGeometry(), W = m + 5, ix: number[] = []
    for (let i = 0; i < n; i++) for (let j = 0; j < W - 1; j++) { if (j === 1 || j === W - 3) continue; const a = i * W + j; ix.push(a, a + W, a + 1, a + 1, a + W, a + W + 1) }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((n + 1) * W * 3), 3)); g.setIndex(ix); return g
  }, [n, m])
  useFrame(() => {
    const l = lykill(); if (Math.abs(l - sidast.current) < 0.001) return; sidast.current = l
    const P = g.attributes.position.array as Float32Array; let q = 0
    const setja = (x: number, y: number, z: number) => { P[q++] = x; P[q++] = y; P[q++] = z }
    for (let i = 0; i <= n; i++) {
      const [ax, ay, bx, by] = fall.current(i / n), b = Math.min(1, Math.hypot(bx - ax, by - ay) * 4) * bunga
      setja(ax, ay, -dypt); setja(ax, ay, 0)
      for (let j = 0; j <= m; j++) { const v = j / m; setja(ax + (bx - ax) * v, ay + (by - ay) * v, b * Math.sqrt(Math.max(0, Math.sin(Math.PI * v)))) }
      setja(bx, by, 0); setja(bx, by, -dypt)
    }
    g.attributes.position.needsUpdate = true; g.computeVertexNormals()
  })
  return <mesh geometry={g} material={efni} frustumCulled={false} renderOrder={rod} raycast={() => null} />
}

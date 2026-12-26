/** Rúm með dýnu, kodda og sæng. Höfðagaflinn er vinstra megin og gólfið í y = 0. */
import { useMemo } from 'react'
import { ekki, lysa, type P3 } from './Heilanet'

export function Rum({ p = [0, 0, 0], ibui = false, saeng = '#4f86c8', efni }: { p?: P3; /** Einhver liggur eða situr undir sænginni. */ ibui?: boolean; saeng?: string; /** Annað efni á sængina, til dæmis ef liturinn á að breytast. */ efni?: ReturnType<typeof lysa> }) {
  const m = useMemo(() => ({ v: lysa('#8a5a3e', 0.05), d: lysa('#d9d2e6', 0.06), k: lysa('#f2eefa', 0.08), s: lysa(saeng, 0.1) }), [saeng])
  return <group position={p}>
    <mesh material={m.v} position={[0, 0.25, 0]} raycast={ekki}><boxGeometry args={[2.2, 0.2, 1]} /></mesh><mesh material={m.v} position={[-1.1, 0.55, 0]} raycast={ekki}><boxGeometry args={[0.1, 1.1, 1]} /></mesh>
    {[[-1, -0.42], [-1, 0.42], [1, -0.42], [1, 0.42]].map(([x, z]) => <mesh key={`${x}${z}`} material={m.v} position={[x, 0.08, z]} raycast={ekki}><cylinderGeometry args={[0.05, 0.05, 0.2, 20]} /></mesh>)}
    <mesh material={m.d} position={[0.02, 0.45, 0]} raycast={ekki}><boxGeometry args={[2.1, 0.22, 0.94]} /></mesh><mesh material={m.k} position={[-0.8, 0.62, 0]} scale={[1, 0.45, 1.5]} raycast={ekki}><sphereGeometry args={[0.25, 36, 24]} /></mesh>
    <mesh material={efni ?? m.s} position={[ibui ? 0.42 : 0.55, ibui ? 0.68 : 0.59, 0]} scale={ibui ? [1, 1.15, 1] : [0.4, 1, 1.4]} rotation={[0, 0, Math.PI / 2]} raycast={ekki}><capsuleGeometry args={[0.3, ibui ? 0.75 : 0.5, 12, 36]} /></mesh>
  </group>
}

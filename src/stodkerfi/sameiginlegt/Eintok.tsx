import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/** Mörg eintök af sama formi. f stillir hvert eintak í hverjum ramma og skilar false ef það á ekki að sjást. kyrr: aðeins stillt einu sinni. */
export function Eintok({ n, geo, efni, f, lita, kyrr = false, rod = 0 }: { n: number; geo: THREE.BufferGeometry; efni: THREE.Material; f: (i: number, o: THREE.Object3D, t: number) => boolean | void; lita?: (i: number, c: THREE.Color) => void; kyrr?: boolean; rod?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), c = useMemo(() => new THREE.Color(), []), t = useRef(0), buid = useRef<unknown>(null)
  useFrame((_, dt) => {
    const m = ref.current
    if (!m || (kyrr && buid.current === m)) return
    buid.current = m; t.current += Math.min(dt, 0.05)
    for (let i = 0; i < n; i++) {
      o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1)
      if (f(i, o, t.current) === false) o.scale.setScalar(0)
      o.updateMatrix(); m.setMatrixAt(i, o.matrix)
      if (lita) { lita(i, c); m.setColorAt(i, c) }
    }
    m.instanceMatrix.needsUpdate = true
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[geo, efni, n]} frustumCulled={false} raycast={() => null} renderOrder={rod} />
}
/** Venjulegt, svolítið vott efni. */
export const efni = (litur: string, x: Partial<THREE.MeshPhysicalMaterialParameters> = {}) => new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35, envMapIntensity: 0.35, emissive: litur, emissiveIntensity: 0.08, ...x })

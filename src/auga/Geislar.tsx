import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/** Ljósgeislar sem brotnar línur. f skilar punktum hvers geisla í hverjum ramma. */
export function Geislar({ n, lidir, f, litur = '#ffd76a', r = 0.012, styrkur = () => 1 }: { n: number; lidir: number; f: (i: number, p: THREE.Vector3[]) => void; litur?: string | ((i: number) => string); r?: number; styrkur?: () => number }) {
  const ref = useRef<THREE.InstancedMesh>(null), P = useMemo(() => Array.from({ length: lidir + 1 }, () => new THREE.Vector3()), [lidir])
  const v = useMemo(() => ({ o: new THREE.Object3D(), d: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0), c: new THREE.Color(), g: new THREE.CylinderGeometry(1, 1, 1, 8, 1, true), m: new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }) }), [])
  useFrame(() => {
    const m = ref.current; if (!m) return
    v.m.opacity = 0.75 * styrkur()
    for (let i = 0; i < n; i++) {
      f(i, P); v.c.set(typeof litur === 'string' ? litur : litur(i))
      for (let k = 0; k < lidir; k++) { const a = P[k], b = P[k + 1], l = v.d.subVectors(b, a).length(); v.o.position.copy(a).add(b).multiplyScalar(0.5); if (l > 1e-5) v.o.quaternion.setFromUnitVectors(v.up, v.d.divideScalar(l)); v.o.scale.set(r, l, r); v.o.updateMatrix(); m.setMatrixAt(i * lidir + k, v.o.matrix); m.setColorAt(i * lidir + k, v.c) }
    }
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[v.g, v.m, n * lidir]} frustumCulled={false} raycast={() => null} renderOrder={12} />
}

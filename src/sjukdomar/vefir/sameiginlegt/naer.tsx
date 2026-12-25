import { useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Horn } from '../../../svid/Leiksvid'
import { HR } from '../../../svid/hradi'

const fjar = (h: Horn) => Math.hypot(h.fra[0] - h.a[0], h.fra[1] - h.a[1], h.fra[2] - h.a[2])
/** Færir innihaldið nær myndavélinni svo það sjáist eins og frá horninu h, þótt vélin standi kyrr í horninu g. */
export function Naer({ g, h, children }: { g: Horn; h: Horn; children: ReactNode }) {
  const r = useRef<THREE.Group>(null), m = useRef({ k: fjar(g) / fjar(h), byrjad: false }), mark = fjar(g) / fjar(h), v = useRef(new THREE.Vector3(...h.a))
  useFrame((_, dt) => {
    if (!r.current) return
    const q = m.current.byrjad ? Math.min(1, Math.min(HR.stopp ? HR.raun : dt, 0.05) * 3) : 1; m.current.byrjad = true
    m.current.k += (mark - m.current.k) * q; v.current.x += (h.a[0] - v.current.x) * q; v.current.y += (h.a[1] - v.current.y) * q; v.current.z += (h.a[2] - v.current.z) * q
    const k = m.current.k; r.current.scale.setScalar(k); r.current.position.set(g.a[0] - k * v.current.x, g.a[1] - k * v.current.y, g.a[2] - k * v.current.z)
  })
  return <group ref={r}>{children}</group>
}

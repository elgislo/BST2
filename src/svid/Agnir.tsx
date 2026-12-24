import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/** Safn agna í einni teikningu. f stillir stöðu, snúning og stærð hverrar agnar og skilar false ef hún á ekki að sjást. */
export function Agnir({ n, litur, r = 0.1, ljos = 0.35, gegn = 1, f, lita, children }: {
  n: number; litur: string; r?: number; ljos?: number; gegn?: number
  f: (i: number, t: number, o: THREE.Object3D, dt: number) => boolean | void; lita?: (i: number, c: THREE.Color) => void; children?: ReactNode
}) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const o = useMemo(() => new THREE.Object3D(), []), c = useMemo(() => new THREE.Color(), []), t = useRef(0)
  const fall = useRef(f), lit = useRef(lita)
  fall.current = f; lit.current = lita
  useFrame((_, dt0) => {
    const m = ref.current
    if (!m) return
    const dt = Math.min(dt0, 0.05)
    t.current += dt
    for (let i = 0; i < n; i++) {
      o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1)
      if (fall.current(i, t.current, o, dt) === false) o.scale.setScalar(0)
      o.updateMatrix(); m.setMatrixAt(i, o.matrix)
      if (lit.current) { lit.current(i, c); m.setColorAt(i, c) }
    }
    m.instanceMatrix.needsUpdate = true
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, n]} frustumCulled={false} raycast={() => null} renderOrder={gegn < 1 ? 3 : 0}>
      {children ?? <sphereGeometry args={[r, 16, 12]} />}
      <meshPhysicalMaterial color={lita ? '#fff' : litur} emissive={lita ? '#000' : litur} emissiveIntensity={ljos} roughness={0.4} clearcoat={0.5} envMapIntensity={0.4} transparent={gegn < 1} opacity={gegn} depthWrite={gegn >= 1} />
    </instancedMesh>
  )
}
/** Fruma eða líffæri sem kúla, með kjarna ef vill. */
export function Fruma({ stad, r, litur, gegn = 1, kjarni, f }: { stad: [number, number, number]; r: number | [number, number, number]; litur: string; gegn?: number; kjarni?: string; f?: (m: THREE.Group, t: number, dt: number) => void }) {
  const g = useRef<THREE.Group>(null), t = useRef(Math.abs(stad[0] * 3 + stad[1]))
  useFrame((_, dt) => { t.current += dt; if (g.current) f?.(g.current, t.current, Math.min(dt, 0.05)) })
  const s: [number, number, number] = typeof r === 'number' ? [r, r, r] : r
  return (
    <group ref={g} position={stad}>
      <mesh scale={s} renderOrder={gegn < 1 ? 3 : 0}><sphereGeometry args={[1, 40, 28]} /><meshPhysicalMaterial color={litur} roughness={0.45} clearcoat={0.5} envMapIntensity={0.35} transparent={gegn < 1} opacity={gegn} depthWrite={gegn >= 1} emissive={litur} emissiveIntensity={0.08} /></mesh>
      {kjarni && <mesh scale={s.map((x) => x * 0.42) as [number, number, number]}><sphereGeometry args={[1, 28, 20]} /><meshPhysicalMaterial color={kjarni} roughness={0.5} envMapIntensity={0.3} emissive={kjarni} emissiveIntensity={0.15} /></mesh>}
    </group>
  )
}

type P3 = [number, number, number]
/** Straumur agna eftir leið. magn() á bilinu 0 til 1 ræður hve margar eru á ferð. */
export function Fljot({ leid, n = 40, litur, magn, r = 0.09, ljos = 0.6, hradi = 0.14, dreif = 0.18, children }: { leid: P3[]; n?: number; litur: string; magn: () => number; r?: number; ljos?: number; hradi?: number; dreif?: number; children?: ReactNode }) {
  const c = useMemo(() => { const k = new THREE.CatmullRomCurve3(leid.map((p) => new THREE.Vector3(...p)), false, 'centripetal'); return k.getSpacedPoints(120) }, [JSON.stringify(leid)])
  const st = useMemo(() => new Float32Array(n), [n]), z = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
  return <Agnir n={n} litur={litur} r={r} ljos={ljos} f={(i, t, o, dt) => {
    const u = (z(i, 0) + t * hradi * (0.85 + z(i, 4) * 0.3)) % 1, k = u * 119, a = Math.floor(k)
    st[i] += ((z(i, 1) < magn() ? 1 : 0) - st[i]) * Math.min(1, dt * 3)
    if (st[i] < 0.02) return false
    o.position.copy(c[a]).lerp(c[a + 1], k - a)
    o.position.x += (z(i, 2) - 0.5) * 2 * dreif; o.position.y += (z(i, 3) - 0.5) * 2 * dreif; o.position.z += (z(i, 5) - 0.5) * 2 * dreif
    o.rotation.set(t + i, i, t * 0.6); o.scale.setScalar(st[i] * Math.min(1, u / 0.07, (1 - u) / 0.07))
  }}>{children}</Agnir>
}

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Helix, useVef } from '../../../sjukdomar/Senur'
import { Agnir } from '../../../svid/Agnir'
import { mjuk } from '../../../svid/Leiksvid'
import { lerp, type P3 } from './grunnur'

const DOFUR = new THREE.Color('#5a5468'), LJOS = new THREE.Color('#8af0b0'), GEN = (u: number, o: THREE.Vector3) => o.set((u - 0.5) * 1.5, 0.12 * Math.sin(u * 7), 0)
/** Vaxtarboð: prótein sem kveikja hvert á öðru frá viðtaka eða kínasa að kjarnanum. virk er 0 til 1. */
export function Bodkedja({ fra, til, kjarni, n = 4, virk }: { fra: P3; til: P3; kjarni: P3; n?: number; virk: () => number }) {
  const E = useMemo(() => Array.from({ length: n }, () => new THREE.MeshPhysicalMaterial({ color: DOFUR.clone(), emissive: '#5affa0', emissiveIntensity: 0, roughness: 0.5, clearcoat: 0.4 })), [n]), M = useRef<(THREE.Mesh | null)[]>([]), t = useRef(0), kj = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 })
  const p = (i: number): P3 => { const u = i / (n - 1); return [lerp(fra[0], til[0], u), lerp(fra[1], til[1], u) + 0.32 * Math.sin(i * 2.4), lerp(fra[2], til[2], u) + 0.1 * (i % 2)] }
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); const v = virk()
    // Boðið gengur eftir röðinni. Hvert prótein kviknar mjúklega og dofnar aftur.
    E.forEach((e, i) => { const s = (t.current * 0.55 - i * 0.17 + 10) % 1, k = v * Math.pow(0.5 + 0.5 * Math.cos(s * 6.283), 1.5); e.color.lerpColors(DOFUR, LJOS, 0.25 * v + 0.75 * k); e.emissiveIntensity = 0.22 * k; const m = M.current[i]; if (m) { m.scale.setScalar(1 + 0.12 * k); m.rotation.y += dt * 0.2 } })
  })
  return <group>
    {E.map((e, i) => <mesh key={i} ref={(q) => { M.current[i] = q }} position={p(i)} material={e} raycast={() => null}><icosahedronGeometry args={[0.24 + 0.05 * (i % 2), 5]} /></mesh>)}
    {/* Fosfathóparnir sem bera boðið á milli */}
    <Agnir n={9} litur="#ffe14a" ljos={0.6} r={0.07} f={(i, q, o) => { const v = virk(); if (v < 0.04) return false; const u = (i / 9 + q * 0.14) % 1, a = u * (n - 1), k = Math.min(n - 2, Math.floor(a)), w = mjuk(0, 1, a - k), A = p(k), B = p(k + 1); o.position.set(lerp(A[0], B[0], w), lerp(A[1], B[1], w) + 0.32, lerp(A[2], B[2], w) + 0.3); o.scale.setScalar(v * Math.min(1, u * 8, (1 - u) * 8)) }} />
    <mesh position={kjarni} material={kj} raycast={() => null}><sphereGeometry args={[1.12, 48, 32]} /></mesh>
    <group position={[kjarni[0], kjarni[1], kjarni[2] + 1.15]}><Helix f={GEN} n={26} r={0.13} snun={14} k={0.05} />
      <Agnir n={12} litur="#ff9a5a" ljos={0.4} r={0.05} f={(i, q, o) => { const v = virk(); if (v < 0.04) return false; const u = (i / 12 + q * 0.09) % 1; o.position.set(lerp(0, 1.4 * Math.cos(i * 2.4), u), lerp(-0.1, -1.5 - 0.3 * Math.sin(i), u), 0.15); o.scale.setScalar(v * Math.min(1, u * 6, (1 - u) * 5)) }} /></group>
  </group>
}

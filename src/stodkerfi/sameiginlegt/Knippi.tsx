import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { P3 } from './form'

const HR = 6
/** Þráðaknippi milli tveggja festa: vöðvi, sin eða liðband. fA og fB færa festurnar með beinunum. virkni 0–1 litar og gildnar. */
export function Knippi({ fra, til, mid = [0, 0, 0], r = 0.02, fA, fB, virkni, litur = '#a8323a', virkur = '#ff5a4a', bunga = 0.7, sneid = 10, gegn = 1, sin = 0.12, sinA = sin, rod = 0 }: {
  fra: P3[]; til: P3[]; mid?: P3; r?: number; fA?: (v: THREE.Vector3) => void; fB?: (v: THREE.Vector3) => void; virkni?: () => number; litur?: string; virkur?: string; bunga?: number; sneid?: number; gegn?: number; sin?: number; sinA?: number; rod?: number
}) {
  const n = fra.length, A = useMemo(() => fra.map((p) => new THREE.Vector3(...p)), [fra]), B = useMemo(() => til.map((p) => new THREE.Vector3(...p)), [til])
  const L0 = useMemo(() => A.map((a, i) => a.distanceTo(B[i])), [A, B]), v = useRef(0)
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry(), N = n * (sneid + 1) * HR, idx: number[] = [], c = new Float32Array(N)
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * 3), 3))
    for (let i = 0; i < n; i++) for (let s = 0; s <= sneid; s++) for (let h = 0; h < HR; h++) {
      const a = (i * (sneid + 1) + s) * HR; c[a + h] = s / sneid
      if (s < sneid) { const b = a + HR, k = (h + 1) % HR; idx.push(a + h, a + k, b + h, a + k, b + k, b + h) }
    }
    g.setAttribute('kU', new THREE.BufferAttribute(c, 1)); g.setIndex(idx); return g
  }, [n, sneid])
  const m = useMemo(() => {
    const e = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.35, envMapIntensity: 0.3, transparent: gegn < 1, opacity: gegn, side: THREE.DoubleSide })
    const u = { kA: { value: new THREE.Color(litur) }, kB: { value: new THREE.Color(virkur) }, kV: { value: 0 }, kSi: { value: sin }, kSa: { value: sinA } }
    e.userData.u = u; e.customProgramCacheKey = () => 'knippi'
    e.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float kU;varying float kUu;').replace('#include <begin_vertex>', '#include <begin_vertex>\nkUu=kU;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float kUu;uniform vec3 kA,kB;uniform float kV,kSi,kSa;')
        .replace('#include <color_fragment>', '#include <color_fragment>\nfloat ks=max(smoothstep(kSi,kSi*.4,1.-kUu)*step(.001,kSi),smoothstep(kSa,kSa*.4,kUu)*step(.001,kSa));diffuseColor.rgb=mix(mix(kA,kB,kV),vec3(.72,.66,.54),ks);')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=kB*kV*.45*(1.-ks);')
    }
    return e
  }, [litur, virkur, gegn, sin, sinA])
  const w = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3(), p: new THREE.Vector3(), t: new THREE.Vector3(), x: new THREE.Vector3(), y: new THREE.Vector3(), r: new THREE.Vector3() }), [])
  useFrame((_, dt) => {
    v.current += ((virkni?.() ?? 0) - v.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 9)); m.userData.u.kV.value = v.current
    const P = geo.attributes.position.array as Float32Array, Nn = geo.attributes.normal.array as Float32Array
    for (let i = 0; i < n; i++) {
      w.a.copy(A[i]); w.b.copy(B[i]); fA?.(w.a); fB?.(w.b); const l = w.a.distanceTo(w.b), g = Math.min(1.6, Math.sqrt(L0[i] / (l || 1)))
      w.c.set((w.a.x + w.b.x) / 2 + mid[0], (w.a.y + w.b.y) / 2 + mid[1], (w.a.z + w.b.z) / 2 + mid[2])
      for (let s = 0; s <= sneid; s++) {
        const u = s / sneid, q = 1 - u
        w.p.set(0, 0, 0).addScaledVector(w.a, q * q).addScaledVector(w.c, 2 * q * u).addScaledVector(w.b, u * u)
        w.t.set(0, 0, 0).addScaledVector(w.a, -2 * q).addScaledVector(w.c, 2 * (q - u)).addScaledVector(w.b, 2 * u).normalize()
        w.r.set(0.31, 0.12, 0.94); w.x.crossVectors(w.t, w.r).normalize(); w.y.crossVectors(w.t, w.x)
        const R = r * g * (1 - bunga + bunga * Math.pow(Math.sin(Math.PI * (0.08 + 0.84 * u)), 0.7)) * (1 + 0.18 * v.current * bunga)
        for (let h = 0; h < HR; h++) {
          const k = ((i * (sneid + 1) + s) * HR + h) * 3, f = (h / HR) * 6.28318, c = Math.cos(f), d = Math.sin(f)
          Nn[k] = w.x.x * c + w.y.x * d; Nn[k + 1] = w.x.y * c + w.y.y * d; Nn[k + 2] = w.x.z * c + w.y.z * d
          P[k] = w.p.x + Nn[k] * R; P[k + 1] = w.p.y + Nn[k + 1] * R; P[k + 2] = w.p.z + Nn[k + 2] * R
        }
      }
    }
    geo.attributes.position.needsUpdate = true; geo.attributes.normal.needsUpdate = true
  })
  return <mesh geometry={geo} material={m} frustumCulled={false} raycast={() => null} renderOrder={rod} />
}

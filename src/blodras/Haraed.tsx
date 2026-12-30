import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { glerefni, mjuk, slembi, useVigra } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

const L = 9, R = 1.05
/** Miðlína sogháræðarinnar og hornið sem snýr að henni frá háræðinni. */
const SOG = new THREE.CatmullRomCurve3([[1.2, 2.5, -1.2], [3.5, 2.7, -1.4], [6, 3.4, -1.7], [9.5, 4.6, -2.4]].map((p) => new THREE.Vector3(p[0], p[1], p[2]))), HORN_SOG = -0.45, PUNKTUR = new THREE.Vector3()
export type HaraedSyn = 'allt' | 'loft' | 'vokvi'
const boga = (x: number) => 0.35 * Math.sin(x * 0.45)
/** Fallhlífarlögun rauðs blóðkorns sem treðst um háræð. */
function korngeo() {
  const p: THREE.Vector2[] = []
  for (let i = 0; i <= 14; i++) { const r = i / 14; p.push(new THREE.Vector2(r * 0.86, 0.34 + 0.12 * r * r - 0.62 * r ** 3.2)) }
  for (let i = 13; i >= 0; i--) { const r = i / 14; p.push(new THREE.Vector2(r * 0.78, -0.02 + 0.1 * r * r - 0.4 * r ** 3)) }
  const g = new THREE.LatheGeometry(p, 28)
  g.rotateZ(-Math.PI / 2)
  g.computeVertexNormals()
  return g
}
const frumugler = glerefni('#e58aa8', 0.8)
const N = 460

export default function Haraed({ syn }: { syn: HaraedSyn }) {
  const { o, l } = useVigra()
  const veggur = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => { const x = -L - 1 + (i / 12) * (2 * L + 2); return new THREE.Vector3(x, boga(x), 0) }))
    return new THREE.TubeGeometry(c, 90, R, 40, false)
  }, [])
  const vessi = useMemo(() => new THREE.TubeGeometry(SOG, 40, 0.55, 24, false), [])
  const gler = useMemo(() => glerefni('#ff9c93', 0.95), []), vesgler = useMemo(() => glerefni('#7fe0b0', 0.9), [])
  const korn = useMemo(korngeo, [])
  const rK = useRef<THREE.InstancedMesh>(null), rP = useRef<THREE.InstancedMesh>(null)
  const x0 = useRef(0)
  const eindir = useMemo(() => Array.from({ length: N }, (_, i) => ({ g: i % 23 < 8 ? 'o2' as const : i % 23 < 14 ? 'co2' as const : 'vatn' as const, x: -L * 0.92 + slembi(i) * L * 1.84, a: slembi(i, 1) * 6.283, f: slembi(i, 2), v: 0.09 + slembi(i, 3) * 0.09, s: slembi(i, 4) })), [])
  const LIT = useMemo(() => ({ o2: new THREE.Color('#ff4038'), co2: new THREE.Color('#8ea2c9'), vatn: new THREE.Color('#49c6ff'), vessi: new THREE.Color('#7fe0b0'), bl: new THREE.Color('#5a2f8a'), ra: new THREE.Color('#e0221c') }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), K = rK.current, P = rP.current
    x0.current += dt * 0.85
    if (K) {
      const n = 11, bil = (2 * L + 2) / n
      for (let i = 0; i < n; i++) {
        const x = -L - 1 + ((i * bil + x0.current) % (2 * L + 2))
        o.position.set(x, boga(x), 0); o.rotation.set(i * 1.7, 0, Math.atan(0.1575 * Math.cos(x * 0.45))); o.scale.setScalar(Math.min(1, (L + 1 - Math.abs(x)) * 2 + 0.01)); o.updateMatrix()
        K.setMatrixAt(i, o.matrix); K.setColorAt(i, l.copy(LIT.ra).lerp(LIT.bl, mjuk(-6, 6, x)))
      }
      K.instanceMatrix.needsUpdate = true; if (K.instanceColor) K.instanceColor.needsUpdate = true
    }
    if (!P) return
    o.rotation.set(0, 0, 0)
    eindir.forEach((e, i) => {
      e.f += dt * e.v
      if (e.f > 1) { e.f -= 1; e.x = -L * 0.92 + Math.random() * L * 1.84; e.a = Math.random() * 6.283 }
      const synd = syn === 'allt' || (syn === 'vokvi') === (e.g === 'vatn')
      let x = e.x, y: number, z: number, st = 0.075, li = LIT[e.g]
      if (e.g === 'vatn') {
        // Síun eftir allri háræðinni, þéttust fremst þar sem þrýstingurinn er hæstur. Vökvinn fer um vefinn og í sogháræðina.
        const k = e.f, ut = mjuk(0, 0.35, k), sn = mjuk(0.2, 0.55, k), inn = mjuk(0.45, 0.68, k), afram = mjuk(0.6, 1, k)
        const h = HORN_SOG + (((e.a - HORN_SOG + 3 * Math.PI) % (2 * Math.PI)) - Math.PI) * (1 - sn), r = 0.5 + (R + 0.1 + 1.1 * e.s) * ut
        x = -L * 0.9 + ((e.x / L + 0.92) / 1.84) ** 1.7 * L * 1.7
        y = boga(x) + Math.cos(h) * r; z = Math.sin(h) * r
        const u0 = 0.04 + 0.5 * e.s
        SOG.getPoint(u0 + (1 - u0) * afram, PUNKTUR)
        x += (PUNKTUR.x - x) * inn; y += (PUNKTUR.y + 0.3 * Math.cos(e.a) - y) * inn; z += (PUNKTUR.z + 0.3 * Math.sin(e.a) - z) * inn
        if (k > 0.62) { li = LIT.vessi; st = 0.085 }
      } else {
        const leid = R + 1 + 2.5 * e.s - 0.4, r = 0.4 + leid * (e.g === 'o2' ? e.f : 1 - e.f)
        y = boga(x) + Math.cos(e.a) * r; z = Math.sin(e.a) * r
      }
      o.position.set(x, y, z); o.scale.setScalar(synd ? st * Math.min(1, e.f * 10, (1 - e.f) * 10) + 0.0001 : 0.0001); o.updateMatrix()
      P.setMatrixAt(i, o.matrix); P.setColorAt(i, li)
    })
    P.instanceMatrix.needsUpdate = true; if (P.instanceColor) P.instanceColor.needsUpdate = true
  })
  const frumur = useMemo(() => Array.from({ length: 16 }, (_, i) => {
    const ne = i < 8, x = -9 + (i % 8) * 2.6 + slembi(i) * 0.6
    return { p: [x, (ne ? -3.5 : 3.7) + slembi(i, 2) * 0.5 + (ne ? 0 : i > 11 ? 2.6 : 0), ne ? slembi(i, 3) * 1.2 - 0.4 : -1.8] as [number, number, number], s: [1.25, 0.95 + slembi(i, 4) * 0.2, 1.1] as [number, number, number] }
  }), [])
  return (
    <group>
      <instancedMesh ref={rK} args={[korn, undefined, 11]} frustumCulled={false}><meshPhysicalMaterial roughness={0.35} clearcoat={0.4} envMapIntensity={0.35} side={THREE.DoubleSide} /></instancedMesh>
      <instancedMesh ref={rP} args={[undefined, undefined, N]} frustumCulled={false}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial roughness={0.3} envMapIntensity={0.5} /></instancedMesh>
      <mesh geometry={veggur} material={gler} renderOrder={2} />
      {Array.from({ length: 8 }, (_, i) => { const x = -8 + i * 2.3, a = i * 2.1; return <mesh key={i} position={[x, boga(x) + Math.cos(a) * R, Math.sin(a) * R]} rotation={[a, 0, 0]} scale={[0.6, 0.12, 0.3]}><sphereGeometry args={[1, 20, 12]} /><meshPhysicalMaterial color="#c9526a" roughness={0.5} /></mesh> })}
      <mesh geometry={vessi} material={vesgler} renderOrder={2} />
      {frumur.map((f, i) => (
        <group key={i} position={f.p} scale={f.s}>
          <mesh material={frumugler} renderOrder={1}><sphereGeometry args={[1.12, 32, 20]} /></mesh>
          <mesh><sphereGeometry args={[0.4, 20, 14]} /><meshPhysicalMaterial color="#5b3f9c" roughness={0.6} envMapIntensity={0.3} /></mesh>
        </group>
      ))}
      {([[-4, 1.75, 'Frá slagæðlingi'], [4.9, -1.75, 'Til bláæðlings'], [4.6, 3.35, 'Sogháræð'], [-2, -3.4, 'Vefjafrumur']] as [number, number, string][]).map(([x, y, t]) => <Merki key={t} position={[x, y, 1]} texti={t} />)}
    </group>
  )
}

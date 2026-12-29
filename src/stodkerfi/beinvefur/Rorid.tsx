import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { beinefni, beygjuefni } from '../sameiginlegt/beinefni'
import { Eintok, efni } from '../sameiginlegt/Eintok'

/** Tvær stangir úr jafn miklu beini. h er hlutfall holsins af þvermálinu, P álag þar sem gegnheila stöngin rofnar við 1. */
export const RO = { h: 0.55, P: 0, a: [0, 0], b: [0, 0], r: [0, 0] }
export const nullRO = () => Object.assign(RO, { P: 0, a: [0, 0], r: [0, 0] })
/** Beygjustífni og beygjuþol rörs miðað við gegnheila stöng með sama flatarmál. */
export const stifn = (h: number) => (1 + h * h) / (1 - h * h), thol = (h: number) => (1 + h * h) / Math.sqrt(1 - h * h)
const R0 = 0.3, L = 2.05
function ror(h: number) {
  const R = R0 / Math.sqrt(1 - h * h), r = h * R, P: THREE.Vector2[] = [], n = 70, l = 2.35
  P.push(new THREE.Vector2(r, -l)); for (let i = 0; i <= n; i++) P.push(new THREE.Vector2(R, -l + (2 * l * i) / n)); if (r > 0.01) for (let i = n; i >= 0; i--) P.push(new THREE.Vector2(r, -l + (2 * l * i) / n)); else P.push(new THREE.Vector2(0.0001, l))
  const g = new THREE.LatheGeometry(P, 56).toNonIndexed(); g.computeVertexNormals(); const N = g.attributes.normal, p = g.attributes.position
  for (let i = 0; i < p.count; i++) if (Math.abs(N.getY(i)) < 0.5) { const x = p.getX(i), z = p.getZ(i), q = Math.hypot(x, z) || 1, s = r > 0.01 && Math.abs(q - r) < 0.004 ? -1 : 1; N.setXYZ(i, (s * x) / q, 0, (s * z) / q) }
  return g
}
export function Rorid({ h, rofna }: { h: number; rofna: (i: number) => void }) {
  const g0 = useMemo(() => ror(0), []), g1 = useMemo(() => ror(h), [h]); useEffect(() => () => g1.dispose(), [g1])
  const M = useMemo(() => [beygjuefni(L, [0, 0, -1]), beygjuefni(L, [0, 0, -1])], []), mL = useMemo(() => efni('#3a4048', { metalness: 0.75, roughness: 0.32 }), []), mS = useMemo(() => efni('#544a52', { roughness: 0.6 }), []), mO = useMemo(() => efni('#8b5a3a', { roughness: 0.8 }), [])
  const lod = useMemo(() => new THREE.CylinderGeometry(0.42, 0.42, 0.15, 44), []), G = [useRef<THREE.Group>(null), useRef<THREE.Group>(null)], fall = useRef([0, 0]), v = useRef([0, 0])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), S = [1, stifn(RO.h)], T = [1, thol(RO.h)]
    for (const i of [0, 1]) {
      if (!RO.a[i] && RO.P > T[i]) { RO.a[i] = 1; rofna(i) }
      const m = RO.a[i] ? 0.55 : (0.3 * RO.P) / S[i], u = M[i].userData.u
      RO.b[i] += (m - RO.b[i]) * (1 - Math.exp(-dt * (RO.a[i] ? 9 : 6))); RO.r[i] += (RO.a[i] - RO.r[i]) * (1 - Math.exp(-dt * 22)); u.uB.value = RO.b[i]; u.uR.value = RO.r[i]; u.uS.value = Math.min(1, (RO.P / T[i]) * 0.9) * (1 - RO.r[i])
      if (RO.a[i]) { v.current[i] += dt * 9; fall.current[i] = Math.min(5, fall.current[i] + v.current[i] * dt) } else { v.current[i] = 0; fall.current[i] *= Math.exp(-dt * 6) } G[i].current!.position.y = -RO.b[i] - fall.current[i]
    }
  })
  return <group position={[0.35, 0.35, 0]} rotation={[0.12, -0.62, 0]}>{[0, 1].map((i) => { const R = i ? R0 / Math.sqrt(1 - h * h) : R0; return (
    <group key={i} position={[0, i ? -0.1 : 0.85, i ? 1.05 : -1.05]}>
      <group rotation={[0, 0, Math.PI / 2]}><group rotation={[0, Math.PI / 2, 0]}><mesh geometry={i ? g1 : g0} material={M[i]} raycast={() => null} /></group></group>
      {[-L, L].map((x) => <mesh key={x} position={[x, -R - 1, 0]} material={mS} raycast={() => null}><boxGeometry args={[0.22, 2, 0.9]} /></mesh>)}
      <group ref={G[i]}><mesh material={mO} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[R + 0.03, 0.035, 12, 44]} /></mesh><mesh material={mL} position={[0, -R - 0.32, 0]}><cylinderGeometry args={[0.03, 0.03, 0.62, 12]} /></mesh>
        <Eintok n={12} geo={lod} efni={mL} f={(k, o) => { const s = Math.min(1, Math.max(0, RO.P * 5 - k)); if (s < 0.02) return false; o.position.set(0, -R - 0.66 - k * 0.155, 0); o.scale.set(s, 1, s) }} /></group>
      <Merki position={[-L, R * 0.6, 0]} hlid={-44} flokkur="lina" texti={i ? 'Holt rör' : 'Gegnheil stöng'} />
    </group>) })}</group>
}

/** Efri endi lærleggs, skorinn. Bjálkarnir raðast eftir kröftunum og þykkna eða þynnast eftir álagi. */
export const WO = { alag: 0.5, litir: 0 }
export function Hals() {
  const { nodes } = useLikanskra('./models/stod-bein.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const m = useMemo(() => { const e = beinefni('nari', { thykkt: [0.058, 0.013, 1.12, 1.72], K: 62, dypt: 0.1, hol: 1.3, pol: [-0.2, 1.42, 0], brjosk: [-0.4, 2.2, 0, 0.262] }); e.userData.u.nD.value = 0; return e }, [])
  const s = useRef(0.5), k = useRef(0), or = useRef<THREE.Group>(null), t = useRef(0), mO = useMemo(() => efni('#ffb347', { emissiveIntensity: 0.6 }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), q = 1 - Math.exp(-dt * 2.2); s.current += (WO.alag - s.current) * q; k.current += (WO.litir - k.current) * (1 - Math.exp(-dt * 6)); t.current += dt
    const u = m.userData.u, w = 0.2 + 0.46 * s.current; u.nW.value.set(w + 0.06, w, w * 0.86 - 0.03); u.nTh.value = 0.62 + 0.76 * s.current; u.nKr.value = k.current; u.nM.value = 0.75
    const sl = 0.5 + 0.5 * Math.sin(t.current * 2.4); or.current!.position.y = 2.62 - 0.05 * sl; or.current!.scale.set(0.5 + s.current, 0.3 + 1.15 * s.current, 0.5 + s.current); mO.emissiveIntensity = 0.3 + 0.7 * sl
  })
  return <group scale={3.1} position={[1.05, -5.75, 0]} rotation={[0, 0.14, 0]}><mesh geometry={nodes.laerleggur.geometry} material={m} raycast={() => null} />
    <group ref={or} position={[-0.42, 2.62, 0]}><mesh material={mO} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.07, 0.13, 28]} /></mesh><mesh material={mO} position={[0, 0.15, 0]}><cylinderGeometry args={[0.028, 0.028, 0.19, 20]} /></mesh></group>
    <Merki position={[0.08, 1.42, 0]} texti="Þétt bein" hlid={44} flokkur="lina" /><Merki position={[-0.42, 2.14, 0]} hlid={-54} flokkur="lina" texti="Bjálkar" /><Merki position={[0.04, 1.14, 0.03]} texti="Mergur" hlid={44} flokkur="lina" />
  </group>
}

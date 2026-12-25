import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { sexnet } from '../sameiginlegt/form'

export type Saga = 'thjalfun' | 'gifs' | 'taug'
/** m: markgildi. d er þvermál þráða, tref þéttleiki trefla, gerv gervihnattafrumur, bv hlutur bandvefs og fitu. */
export const VX = { d: 1, tref: 1, gerv: 1, bv: 0, m: { d: 1, tref: 1, gerv: 1, bv: 0 } }
const N = 19, BIL = 1.18, R = 0.52, NT = 43, NK = 5
export function Voxtur() {
  const P = useMemo(() => sexnet(BIL, 2), []), T = useMemo(() => sexnet(0.145, 5).sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, NT), [])
  const F = useMemo(() => ({ th: new THREE.CylinderGeometry(1, 1, 3, 40, 1).rotateX(Math.PI / 2).translate(0, 0, -1.5), t: new THREE.CylinderGeometry(1, 1, 0.1, 12).rotateX(Math.PI / 2), k: new THREE.SphereGeometry(1, 16, 12), sl: new THREE.CylinderGeometry(3.22, 3.22, 2.9, 80, 1, true).rotateX(Math.PI / 2).translate(0, 0, -1.55), f: new THREE.SphereGeometry(1, 22, 16) }), [])
  const m = useMemo(() => ({ th: new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.55, clearcoat: 0.4, envMapIntensity: 0.3 }), t: efni('#6e0f1c', { emissiveIntensity: 0.1 }), k: efni('#4b2f7d', { emissiveIntensity: 0.15 }), g: efni('#7fe0b0', { emissiveIntensity: 0.45 }), sl: efni('#c9a58f', { side: THREE.DoubleSide, roughness: 0.65 }), f: efni('#d9a94e', { roughness: 0.4, emissiveIntensity: 0.02 }), bv: efni('#d9c3b0', { roughness: 0.8, clearcoat: 0.1 }) }), [])
  const v = useRef(VX), a = useMemo(() => new THREE.Color('#c0474c'), []), b = useMemo(() => new THREE.Color('#c9a79a'), [])
  useFrame((_, dt) => { const k = 1 - Math.exp(-Math.min(dt, 0.05) * 5), X = v.current; for (const n of ['d', 'tref', 'gerv', 'bv'] as const) X[n] += (X.m[n] - X[n]) * k })
  // Rýrnunin er misjöfn milli þráða þegar taugin er farin.
  const r = (i: number) => { const X = VX, u = X.bv > 0 ? 1 - X.bv * (0.35 + 0.6 * slembi(i, 5)) : 1; return R * X.d * (0.94 + 0.12 * slembi(i)) * Math.max(0.12, u) }
  const horf = (i: number) => VX.bv > 0.62 && slembi(i, 6) < (VX.bv - 0.62) * 2.2
  const mid = (i: number, o: THREE.Object3D) => { const g = 1 + 0.35 * (VX.d - 1); o.position.set(P[i][0] * g + (slembi(i, 1) - 0.5) * 0.08, P[i][1] * g + (slembi(i, 2) - 0.5) * 0.08, 0) }
  return (
    <group rotation={[-0.36, -0.38, 0]} position={[0.35, 0, 0]}>
      <mesh geometry={F.sl} material={m.sl} raycast={() => null} />
      <mesh position={[0, 0, -0.9]} material={m.bv} raycast={() => null}><circleGeometry args={[3.21, 72]} /></mesh>
      <Eintok n={N} geo={F.th} efni={m.th} f={(i, o) => { if (horf(i)) return false; mid(i, o); const q = r(i); o.scale.set(q, q * (1 - 0.18 * VX.bv * slembi(i, 7)), 1) }} lita={(i, c) => c.copy(a).lerp(b, mjuk(0, 1, VX.bv))} />
      <Eintok n={N * NT} geo={F.t} efni={m.t} f={(j, o) => { const i = Math.floor(j / NT), t = j % NT; if (horf(i) || slembi(j, 3) > VX.tref) return false; mid(i, o); const q = r(i) / 0.55; o.position.x += T[t][0] * q; o.position.y += T[t][1] * q; o.position.z = 0.03; const s = 0.052 * (VX.d > 1 ? 1 + (VX.d - 1) * 0.6 : Math.max(0.75, VX.d)); o.scale.set(s, s, 1) }} />
      <Eintok n={N * NK} geo={F.k} efni={m.k} f={(j, o) => { const i = Math.floor(j / NK), w = (j % NK) * 1.257 + i; mid(i, o); const q = horf(i) ? 0.1 : r(i) * 0.98; o.position.x += q * Math.cos(w); o.position.y += q * Math.sin(w); o.position.z = 0.04; o.rotation.z = w + 1.57; o.scale.set(0.095, 0.036, 0.05) }} />
      {/* Gervihnattafrumur sitja utan á þræðinum, undir grunnhimnunni */}
      <Eintok n={26} geo={F.k} efni={m.g} f={(j, o) => { const s = Math.max(0, Math.min(1, VX.gerv * 13 - ((j * 7) % 26) + 0)); if (s < 0.02) return false; const i = (j * 5) % N, w = j * 2.1 + 0.6; if (horf(i)) return false; mid(i, o); const q = r(i) + 0.045; o.position.x += q * Math.cos(w); o.position.y += q * Math.sin(w); o.position.z = 0.06; o.rotation.z = w + 1.57; o.scale.set(0.12 * s, 0.045 * s, 0.06 * s) }} />
      <Eintok n={60} geo={F.f} efni={m.f} f={(j, o) => { const s = mjuk(0, 0.25, VX.bv - 0.35 - slembi(j, 4) * 0.45); if (s < 0.02) return false; const w = slembi(j) * 6.283, q = 2.75 * Math.sqrt(slembi(j, 1)); o.position.set(q * Math.cos(w), q * Math.sin(w), -0.35 + 0.25 * slembi(j, 2)); o.scale.setScalar((0.2 + 0.16 * slembi(j, 8)) * s) }} />
      <Merki position={[0, 3.35, 0]} texti="Vöðvaknippi í þverskurði" />
    </group>
  )
}

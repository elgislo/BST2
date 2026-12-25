import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Heili, Manneskja, stada, Svid } from './sameiginlegt/Heilanet'

/** fj: hve stór hluti kassanna er í herberginu, ne: net ákvarðana, br: framheili, he: fer hluturinn í tunnuna? */
const STIG = [
  { fj: 0.12, ne: 0.2, br: 0.8, he: true, t: 'Þessu má henda' },
  { fj: 0.35, ne: 0.55, br: 0.55, he: false, t: 'Kannski seinna' },
  { fj: 0.72, ne: 1, br: 0.3, he: false, t: 'Get ekki hent þessu' },
  { fj: 1, ne: 0.9, br: 0.25, he: false, t: 'Kemst varla um' },
  { fj: 0.42, ne: 0.4, br: 0.8, he: true, t: 'Eitt í einu' },
]
const LITIR = ['#a9793f', '#8a5f34', '#c49a62', '#5f7f9a', '#8d5a66', '#6d8a5c'].map((c) => new THREE.Color(c))
const N = 150, SX = 9, SZ = 5
/** Sæti hvers kassa: raðast frá veggjum og inn á gólfið. */
const SAETI = (() => {
  const r: { x: number; y: number; z: number; v: number }[] = []
  for (let h = 0; h < 5; h++) for (let z = 0; z < SZ; z++) for (let x = 0; x < SX; x++) { const v = h * 1.1 + z * 1.15 + (4.2 - Math.abs(x - 4)) * 0.55 + slembi(x + z * 9 + h * 60, 1) * 1.6; r.push({ x: (x - 4) * 0.46, y: h * 0.36, z: -z * -0.42 - 0.95, v }) }
  return r.sort((a, b) => a.v - b.v).filter((q) => !(q.z > 0.1 && Math.abs(q.x) < 0.95)).slice(0, N)
})()
export function Geymslan(e: Senueigindi) {
  const a = stada(STIG, e, 2), FJ = useMjukt(a.fj, 0.45), r = useRef<THREE.InstancedMesh>(null), hl = useRef<THREE.Group>(null), T = useRef(0), HE = useRef(a.he); if (HE.current !== a.he) { HE.current = a.he; T.current = 0 }
  const o = useMemo(() => new THREE.Object3D(), []), g = useMemo(() => new THREE.BoxGeometry(0.43, 0.34, 0.39), [])
  const m = useMemo(() => ({ k: new THREE.MeshPhysicalMaterial({ roughness: 0.75, clearcoat: 0.12 }), go: new THREE.MeshPhysicalMaterial({ color: '#33264a', roughness: 0.8 }), ve: new THREE.MeshPhysicalMaterial({ color: '#241b38', roughness: 0.85 }), t: new THREE.MeshPhysicalMaterial({ color: '#5a6e86', roughness: 0.4, metalness: 0.4, side: THREE.DoubleSide }), h: new THREE.MeshPhysicalMaterial({ color: '#e0a868', roughness: 0.5, clearcoat: 0.5, emissive: '#e0a868', emissiveIntensity: 0.15 }), gl: new THREE.MeshPhysicalMaterial({ color: '#4a6a92', emissive: '#4a6a92', emissiveIntensity: 0.25, roughness: 0.3 }) }), [])
  useFrame((_, dt) => {
    const q = r.current, d = Math.min(dt, 0.05); if (q) { const n = FJ.current * SAETI.length; SAETI.forEach((s, i) => { const l = THREE.MathUtils.clamp(n - i, 0, 1); o.position.set(s.x + 0.05 * (slembi(i, 3) - 0.5), s.y + 0.17 + (1 - l) * 0.9, s.z); o.rotation.set(0, 0.22 * (slembi(i, 4) - 0.5), 0); o.scale.setScalar(Math.max(0.0001, l)); o.updateMatrix(); q.setMatrixAt(i, o.matrix); q.setColorAt(i, LITIR[Math.floor(slembi(i, 5) * 6)]) }); q.instanceMatrix.needsUpdate = true; if (q.instanceColor) q.instanceColor.needsUpdate = true }
    T.current += d / 5; const u = T.current % 1, h = hl.current; if (!h) return
    const up = THREE.MathUtils.smoothstep(u, 0, 0.25), yf = THREE.MathUtils.smoothstep(u, 0.25, 0.5), nid = THREE.MathUtils.smoothstep(u, 0.72, 0.9), hik = Math.sin(u * 46) * 0.05 * (u > 0.45 && u < 0.72 ? 1 : 0)
    const til = HE.current ? yf : yf * (1 - THREE.MathUtils.smoothstep(u, 0.66, 0.85)); h.position.set(1.25 + 1.55 * til + (HE.current ? 0 : hik), 0.45 + 1.15 * up - (HE.current ? 1.35 : 1.15) * nid, 1.35); h.rotation.set(0.2, u * 3, hik); h.scale.setScalar(u > 0.93 ? Math.max(0.001, (1 - u) / 0.07) : Math.min(1, u * 14 + 0.001))
  })
  return <Svid>
    <Heili p={[-3, 1.7, 0]} s={1.6} ljos={{ gyrdill: ['#ff9a5a', a.ne], ennisblad: ['#8fd0ff', a.br], djupkjarnar: ['#ff9a5a', a.ne * 0.5] }} leidir={[{ k: [[0.42, 7.1, 0.15], [0.25, 7.3, 0.25], [0.05, 7.4, 0.35]], litur: '#ff9a5a', magn: a.ne }]} merki={[{ p: [0.05, 7.42, 0.35], t: a.ne > 0.8 ? 'Of sterkt merki' : 'Gyrðilbörkur', hlid: 75, f: a.ne > 0.8 ? 'fremst' : 'daufur', sima: a.ne > 0.8 }]} />
    <group position={[0.6, -1.7, 0]} rotation={[0.24, -0.32, 0]} scale={1.03}>
      <RoundedBox args={[4.7, 0.12, 3.6]} radius={0.05} position={[0, -0.07, 0.35]} material={m.go} raycast={ekki} /><RoundedBox args={[4.7, 2.5, 0.1]} radius={0.04} position={[0, 1.18, -1.32]} material={m.ve} raycast={ekki} /><mesh position={[0.6, 1.5, -1.25]} material={m.gl} raycast={ekki}><boxGeometry args={[1.1, 0.9, 0.03]} /></mesh>
      <instancedMesh ref={r} args={[g, m.k, SAETI.length]} raycast={ekki} frustumCulled={false} />
      <Manneskja p={[0.1, 1, 0.95]} s={0.107} snun={[0, 0.7, 0]} litur="#c9b4dc" stelling={(t) => ({ armarF: 0.9 + 0.12 * Math.sin(t * 1.3), titr: a.ne > 0.85 ? 0.25 : 0 })} />
      <group position={[2.8, 0, 1.35]}><mesh material={m.t} position={[0, 0.42, 0]} raycast={ekki}><cylinderGeometry args={[0.42, 0.33, 0.85, 44, 1, true]} /></mesh><mesh material={m.t} position={[0, 0.02, 0]} raycast={ekki}><cylinderGeometry args={[0.33, 0.33, 0.04, 44]} /></mesh></group>
      <group ref={hl}><RoundedBox args={[0.42, 0.34, 0.38]} radius={0.04} material={m.h} raycast={ekki} /></group>
    </group>
    <Merki position={[1.9, 1.75, 1]} texti={a.t} flokkur={a.ne > 0.8 ? 'fremst' : ''} />
  </Svid>
}

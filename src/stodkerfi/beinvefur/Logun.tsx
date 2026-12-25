import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useLikanskra } from '../../svid/net'
import { beinefni, type Beinnafn, type Beinval } from '../sameiginlegt/beinefni'

export type Bein = 'laerleggur' | 'kollbein' | 'hvirfilbein' | 'hvirfill' | 'hneskel'
type Snid = Beinval & { s: number; N: [number, number, number]; d: [number, number]; sn: [number, number, number]; W: number }
const B: Record<Bein, Snid> = {
  laerleggur: { s: 1.22, N: [0, 0, 1], d: [0.3, 0], sn: [0, -0.35, 0], thykkt: [0.06, 0.015, 1.4, 2], hol: 1.35, K: 85, dypt: 0.1, W: 0.42, brjosk: [-0.4, 2.2, 0, 0.262] },
  kollbein: { s: 19, N: [0, 0, 1], d: [0.1, 0], sn: [0.2, -0.45, 0], thykkt: [0.009, 0.009, 0, 1], K: 330, dypt: 0.022, W: 0.42 },
  hvirfilbein: { s: 4, N: [0, 1, 0], d: [0.5, -0.12], sn: [0.95, -0.95, 0], thykkt: [0.0125, 0.0125, 0, 1], K: 300, dypt: 0.03, W: 0.44 },
  hvirfill: { s: 4.7, N: [0, 1, 0], d: [0.25, 0.0], sn: [0.95, 0.45, 0], thykkt: [0.013, 0.013, 0, 1], K: 125, dypt: 0.05, W: 0.4 },
  hneskel: { s: 9.8, N: [1, 0, 0], d: [0.24, 0], sn: [0.12, -1.12, 0], thykkt: [0.018, 0.018, 0, 1], K: 190, dypt: 0.04, W: 0.44 },
}
export const LO = { skurd: 0 }
export function Logun({ bein }: { bein: Bein }) {
  const { nodes } = useLikanskra('./models/stod-bein.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const M = useMemo(() => Object.fromEntries((Object.keys(B) as Bein[]).map((n) => { const m = beinefni(n as Beinnafn, B[n]); m.userData.u.nN.value.set(...B[n].N); m.userData.u.nW.value.set(B[n].W, B[n].W, B[n].W * 0.85); m.userData.u.nM.value = n === 'laerleggur' ? 0.8 : 0.05; return [n, m] })) as Record<Bein, THREE.MeshPhysicalMaterial>, [])
  const s = useRef(0), g = useRef<THREE.Group>(null), inn = useRef(0), sidast = useRef(bein)
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05), b = B[bein]; if (sidast.current !== bein) { sidast.current = bein; inn.current = 0 } inn.current += (1 - inn.current) * (1 - Math.exp(-dt * 6)); s.current += (LO.skurd - s.current) * (1 - Math.exp(-dt * 7)); M[bein].userData.u.nD.value = b.d[0] + (b.d[1] - b.d[0]) * s.current; g.current!.scale.setScalar(b.s * (0.7 + 0.3 * inn.current)); g.current!.rotation.set(b.sn[0], b.sn[1] + (1 - inn.current) * 1.2, b.sn[2]) })
  return <group ref={g} position={[0.9, 0, 0]}><mesh geometry={nodes[bein].geometry} material={M[bein]} raycast={() => null} /></group>
}

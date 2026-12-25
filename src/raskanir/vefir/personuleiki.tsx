import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Manneskja, stada, Svid, useSima } from './sameiginlegt/Heilanet'

/** v: hæð víddanna fimm, st: hve stífar þær eru (0 er lifandi, 1 er föst), al: alvarleiki 0 til 3. */
const STIG = [
  { v: [0.42, 0.35, 0.25, 0.4, 0.5], st: 0, al: 0, t: 'Hreyfist með aðstæðum' },
  { v: [0.68, 0.45, 0.28, 0.5, 0.55], st: 0.45, al: 1, t: 'Ein stilling festist' },
  { v: [0.85, 0.62, 0.32, 0.72, 0.5], st: 0.8, al: 2, t: 'Fleiri festast' },
  { v: [1, 0.85, 0.4, 0.95, 0.45], st: 1, al: 3, t: 'Fast í botni' },
  { v: [0.58, 0.42, 0.26, 0.48, 0.5], st: 0.12, al: 0.6, t: 'Losnar aftur' },
]
const NOFN = ['Neikvæðar tilfinningar', 'Fáskiptni', 'Andfélagsleg einkenni', 'Hömluleysi', 'Stífni'], STUTT = ['Tilfinningar', 'Fáskiptni', 'Andfélagsl.', 'Hömluleysi', 'Stífni']
const H = 2.5, GR = new THREE.Color('#5fbf86'), GU = new THREE.Color('#f0a040'), RA = new THREE.Color('#e8566a')
function Sledi({ x, v, st, n, i, y }: { x: number; v: number; st: number; n: string; i: number; y: number }) {
  const V = useMjukt(v, 0.7), S = useMjukt(st, 0.8), k = useRef<THREE.Group>(null), b = useRef<THREE.Mesh>(null), m = useMemo(() => ({ r: new THREE.MeshPhysicalMaterial({ color: '#2e2444', roughness: 0.6, clearcoat: 0.3 }), k: new THREE.MeshPhysicalMaterial({ roughness: 0.35, clearcoat: 0.8, emissiveIntensity: 0.18 }), s: new THREE.MeshPhysicalMaterial({ roughness: 0.4, clearcoat: 0.6, emissiveIntensity: 0.25 }) }), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, h = THREE.MathUtils.clamp(V.current + (1 - S.current) * 0.17 * Math.sin(t * (0.7 + i * 0.13) + i * 1.9), 0.04, 1), q = THREE.MathUtils.clamp((V.current - 0.45) * 2, 0, 1) * Math.min(1, S.current * 1.2)
    if (q < 0.5) m.k.color.lerpColors(GR, GU, q * 2); else m.k.color.lerpColors(GU, RA, q * 2 - 1); m.k.emissive.copy(m.k.color); m.s.color.copy(m.k.color); m.s.emissive.copy(m.k.color)
    if (k.current) k.current.position.y = h * H; if (b.current) { b.current.scale.y = Math.max(0.01, h * H); b.current.position.y = (h * H) / 2 }
  })
  return <group position={[x, 0, 0]}>
    <RoundedBox args={[0.34, H + 0.3, 0.16]} radius={0.08} position={[0, H / 2, -0.06]} material={m.r} raycast={ekki} /><mesh ref={b} material={m.s} raycast={ekki}><boxGeometry args={[0.12, 1, 0.1]} /></mesh>
    <group ref={k}><RoundedBox args={[0.82, 0.32, 0.42]} radius={0.12} position={[0, 0, 0.1]} material={m.k} raycast={ekki} /></group>
    <Merki position={[0, y, 0.2]} texti={n} flokkur="daufur" />
  </group>
}
/** Fimm víddir persónuleikans sem sleðar og hringir um manneskjuna sem sýna alvarleikann. */
export function Stillingar(e: Senueigindi) {
  const a = stada(STIG, e, 3), sima = useSima(), AL = useMjukt(a.al, 0.8), h = useRef<(THREE.Mesh | null)[]>([]), m = useMemo(() => ['#ffd24a', '#ff9a4a', '#ff5a6a'].map((c) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.35, transparent: true, depthWrite: false, roughness: 0.4 })), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; h.current.forEach((q, i) => { if (!q) return; const l = THREE.MathUtils.clamp(AL.current - i, 0, 1); m[i].opacity = 0.05 + 0.75 * l; q.scale.setScalar(1 + 0.025 * Math.sin(t * 1.5 + i) * l) }) })
  return <Svid>
    <group position={[-1.35, -1.9, 0]}>{NOFN.map((n, i) => <Sledi key={n} x={(i - 2) * 1.13} i={i} v={a.v[i]} st={a.st} n={sima ? STUTT[i] : n} y={i % 2 ? -0.95 : -0.5} />)}</group>
    <group position={[3.1, -0.45, 0]}>
      <Manneskja s={0.2} litur="#c4b0dc" stelling={(t) => ({ armarU: 0.08 + (1 - a.st) * 0.12 * (1 + Math.sin(t)), armarF: 0.1 + (1 - a.st) * 0.2 * Math.sin(t * 1.2), hofud: a.st > 0.7 ? 0.35 : 0 })} />
      {[0, 1, 2].map((i) => <mesh key={i} ref={(q) => { h.current[i] = q }} material={m[i]} position={[0, -1.85 + i * 0.26, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={ekki}><torusGeometry args={[1.02 + i * 0.14, 0.05, 16, 90]} /></mesh>)}
      <Merki position={[0, 2.05, 0]} texti={['Persónuleiki', 'Vægt', 'Miðlungs', 'Alvarlegt'][Math.floor(a.al)]} flokkur={a.al > 1.5 ? 'fremst' : ''} />
    </group>
    <Merki position={[-1.35, 1.35, 0.2]} texti={a.t} flokkur={a.st > 0.9 ? 'fremst' : ''} />
  </Svid>
}

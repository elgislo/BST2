import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, lysa, stada, Svid, toppur } from './sameiginlegt/Heilanet'

/** ut: táknin sem stoppa í miðju á hverju hjóli. da: umbunarboð, br: bremsa. lota: sekúndur milli spila, 0 er slökkt. */
const STIG = [
  { ut: [2, 2, 2], da: 1, br: 0.8, lota: 5.5, t: 'Þrjú eins', d: 'Óvæntur vinningur' },
  { ut: [1, 4, 0], da: 0.55, br: 0.6, lota: 4.5, t: 'Hvað kemur næst?', d: 'Spennan vex í biðinni' },
  { ut: [2, 2, 3], da: 0.75, br: 0.35, lota: 4, t: 'Munaði engu', d: 'Svar þótt ekkert ynnist' },
  { ut: [5, 1, 3], da: 0.3, br: 0.12, lota: 2.4, t: 'Tap og strax aftur', d: 'Hvert spil gefur minna' },
  { ut: [5, 1, 3], da: 0.25, br: 0.9, lota: 0, t: 'Slökkt', d: 'Rólegt á milli' },
]
const F = [
  (u: number) => 0.12 + 0.85 * toppur(u, 0.62, 0.045), (u: number) => 0.12 + (u > 0.15 && u < 0.6 ? ((u - 0.15) / 0.45) ** 1.5 * 0.55 : u >= 0.6 ? 0.55 * Math.exp(-(u - 0.6) * 22) : 0),
  (u: number) => 0.12 + (u > 0.15 && u < 0.6 ? ((u - 0.15) / 0.45) ** 1.5 * 0.3 : 0) + 0.6 * toppur(u, 0.62, 0.05), (u: number) => 0.1 + 0.24 * Math.max(0, Math.sin(u * 44)) ** 4, () => 0.14,
]
const LIT = ['#ff7a7a', '#7ab8ff', '#ffc24a', '#7ee0a8', '#c98aff', '#ff9ad0'], R = 0.72
/** Spilakassi með þremur hjólum, heilinn sem fylgist með og umbunarboðin undir. */
export function Kassinn(e: Senueigindi) {
  const a = stada(STIG, e, 2), hj = useRef<(THREE.Group | null)[]>([]), arm = useRef<THREE.Group>(null), T = useRef(0), nu = useRef([0, 0, 0]), sidast = useRef(a)
  const m = useMemo(() => ({ k: new THREE.MeshPhysicalMaterial({ color: '#5a3a78', roughness: 0.35, clearcoat: 0.8 }), l: new THREE.MeshPhysicalMaterial({ color: '#e8c06a', roughness: 0.3, metalness: 0.5, clearcoat: 0.6 }), h: new THREE.MeshPhysicalMaterial({ color: '#6f5f86', roughness: 0.75, clearcoat: 0.1 }), t: LIT.map((c) => lysa(c, 0.25)), p: lysa('#7ee0a8', 0.1) }), [])
  if (sidast.current !== a) { sidast.current = a; T.current = 0 }
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const u = a.lota ? (T.current % a.lota) / a.lota : 1, vann = a.ut.every((q) => q === a.ut[0]) && u > 0.6
    hj.current.forEach((g, i) => { if (!g) return; const stopp = 0.36 + i * 0.12, mark = a.ut[i] * (Math.PI / 3); if (u < stopp && a.lota) nu.current[i] += d * 13; else { const n = nu.current[i], q = mark + Math.round((n - mark) / (Math.PI * 2)) * Math.PI * 2; nu.current[i] += (q - n) * Math.min(1, d * 11) } g.rotation.x = nu.current[i] })
    m.p.emissiveIntensity = vann ? 0.55 + 0.35 * Math.sin(T.current * 14) : 0.08; if (arm.current) arm.current.rotation.x = u < 0.14 && a.lota ? Math.sin((u / 0.14) * Math.PI) * 0.9 : 0
  })
  return <Svid>
    <Heili p={[-2.35, 1.2, 0]} s={1.75} ljos={{ djupkjarnar: ['#ffb347', a.da], ennisblad: ['#8fd0ff', a.br] }} leidir={[{ k: [[0.04, 6.7, -0.08], [0.1, 6.9, 0.08], [0.15, 7.03, 0.2]], litur: '#ffb347', magn: a.da, hradi: 0.4 }]} merki={[{ p: [0.15, 7.05, 0.15], t: 'Rákakjarni', hlid: -70 }]} />
    <group position={[2.15, 0.85, 0]} rotation={[0, -0.16, 0]}>
      <RoundedBox args={[3.1, 0.75, 1.3]} radius={0.16} smoothness={5} position={[0, 1.3, 0]} material={m.k} raycast={ekki} /><RoundedBox args={[3.1, 0.95, 1.5]} radius={0.16} smoothness={5} position={[0, -1.35, 0.05]} material={m.k} raycast={ekki} />
      {[-1.42, 1.42].map((x) => <RoundedBox key={x} args={[0.3, 2.2, 1.3]} radius={0.1} smoothness={4} position={[x, 0, 0]} material={m.k} raycast={ekki} />)}<RoundedBox args={[2.7, 2, 0.2]} radius={0.06} position={[0, 0, -0.55]} material={m.k} raycast={ekki} />
      {[-0.87, 0, 0.87].map((x, i) => <group key={x} position={[x, 0, 0.1]}><group ref={(g) => { hj.current[i] = g }}><mesh rotation={[0, 0, Math.PI / 2]} material={m.h} raycast={ekki}><cylinderGeometry args={[R, R, 0.76, 60]} /></mesh>
        {LIT.map((c, j) => { const q = (j * Math.PI) / 3; return <mesh key={c} position={[0, Math.sin(q) * (R + 0.05), Math.cos(q) * (R + 0.05)]} rotation={[-q, 0, 0]} material={m.t[j]} raycast={ekki}>{j === 0 ? <sphereGeometry args={[0.2, 28, 20]} /> : j === 1 ? <octahedronGeometry args={[0.25, 0]} /> : j === 2 ? <torusGeometry args={[0.17, 0.075, 16, 32]} /> : j === 3 ? <coneGeometry args={[0.21, 0.36, 4]} /> : j === 4 ? <boxGeometry args={[0.3, 0.3, 0.2]} /> : <torusKnotGeometry args={[0.12, 0.045, 64, 10]} />}</mesh> })}</group></group>)}
      {[0.33, -0.33].map((y) => <mesh key={y} position={[0, y, 0.98]} rotation={[0, 0, Math.PI / 2]} material={m.l} raycast={ekki}><capsuleGeometry args={[0.022, 2.6, 6, 12]} /></mesh>)}
      {[-1, -0.5, 0, 0.5, 1].map((x) => <mesh key={x} position={[x, 1.3, 0.68]} material={m.p} raycast={ekki}><sphereGeometry args={[0.12, 24, 18]} /></mesh>)}
      <group ref={arm} position={[1.75, -0.35, 0]}><mesh position={[0, 0.55, 0]} material={m.l} raycast={ekki}><capsuleGeometry args={[0.06, 1.1, 8, 16]} /></mesh><mesh position={[0, 1.2, 0]} material={m.t[0]} raycast={ekki}><sphereGeometry args={[0.2, 30, 22]} /></mesh></group>
      <Merki position={[0, -1.35, 0.95]} texti={a.t} flokkur="fremst" />
    </group>
    <Ferill y={-2.95} h={1.75} lit="#ffb347" kula="#fff0c8" lota={a.lota || 9} f={F[STIG.indexOf(a)]} /><Grunnlina y={-2.95} /><Merki position={[-2.6, -1.35, 0.2]} texti={a.d} flokkur="daufur" />
  </Svid>
}

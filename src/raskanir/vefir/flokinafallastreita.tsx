import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, lysa, Manneskja, stada, Svid, toppur, useSima } from './sameiginlegt/Heilanet'

/** in_: innri hringurinn (áfallastreita), yt: ytri hringurinn, ku: heil skurn utan um manneskjuna, br: framheili. */
const hogg = (n: number, u: number) => { let s = 0; for (let i = 0; i < n; i++) s = Math.max(s, toppur(u, 0.08 + (0.8 * i) / Math.max(1, n - 1), 0.022)); return s }
const STIG = [
  { in_: 0, yt: 0, ku: 1, vi: 0.1, br: 0.85, t: 'Heil og örugg', f: (u: number) => 0.08 + 0.02 * Math.sin(u * 30) },
  { in_: 1, yt: 0, ku: 0.7, vi: 0.8, br: 0.45, t: 'Áfallastreita', f: (u: number) => 0.08 + 0.85 * toppur(u, 0.25, 0.022) + (u > 0.25 ? 0.22 : 0) },
  { in_: 1, yt: 1, ku: 0.12, vi: 1, br: 0.15, t: 'Þrjú og þrjú', f: (u: number) => 0.08 + 0.38 * u ** 0.6 + 0.5 * hogg(7, u) },
  { in_: 0.75, yt: 0.65, ku: 0.55, vi: 0.5, br: 0.6, t: 'Öryggi fyrst', f: (u: number) => 0.44 - 0.14 * u + 0.05 * Math.sin(u * 40) },
  { in_: 0.2, yt: 0.2, ku: 0.9, vi: 0.2, br: 0.85, t: 'Áfallið er liðið', f: (u: number) => 0.1 + 0.26 * Math.exp(-u * 3) },
]
const INNRI = ['Endurupplifun', 'Forðun', 'Spenna'], YTRI = ['Tilfinningar', 'Sjálfsmynd', 'Tengsl']
/** Hringur af þremur kubbum sem snýst um manneskjuna. */
function Hringur({ n, r, y, litur, m, att, sima }: { n: string[]; r: number; y: number; litur: string; m: number; att: number; sima: boolean }) {
  const g = useRef<THREE.Group>(null), k = useRef<(THREE.Group | null)[]>([]), M = useMjukt(m, 0.9), e = useMemo(() => ({ k: lysa(litur, 0.25), h: new THREE.MeshPhysicalMaterial({ color: litur, transparent: true, opacity: 0.4, roughness: 0.4, depthWrite: false }) }), [litur])
  useFrame(({ clock }) => { const t = clock.elapsedTime * 0.22 * att, s = M.current; e.h.opacity = 0.4 * s; k.current.forEach((q, i) => { if (!q) return; const a = t + (i / 3) * Math.PI * 2; q.position.set(Math.cos(a) * r, 0.07 * Math.sin(a * 2 + i), Math.sin(a) * r * 0.75); q.scale.setScalar(Math.max(0.001, s)); q.children[0].rotation.set(clock.elapsedTime * 0.3 + i, clock.elapsedTime * 0.4, 0) }); if (g.current) g.current.visible = s > 0.02 })
  return <group ref={g} position={[0, y, 0]}><mesh material={e.h} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.75, 1]} raycast={ekki}><torusGeometry args={[r, 0.022, 12, 120]} /></mesh>{n.map((q, i) => <group key={q} ref={(x) => { k.current[i] = x }}><mesh material={e.k} raycast={ekki}><icosahedronGeometry args={[0.2, 1]} /></mesh>{m > 0.5 && !sima && <Merki position={[0, 0.38, 0]} texti={q} flokkur="daufur" />}</group>)}</group>
}
export function Lagskipt(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), KU = useMjukt(a.ku, 0.8), s = useRef<THREE.Mesh>(null), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7ee0c0', emissive: '#7ee0c0', emissiveIntensity: 0.12, transparent: true, opacity: 0.2, roughness: 0.15, clearcoat: 1, depthWrite: false }), [])
  useFrame(({ clock }) => { m.opacity = 0.03 + 0.17 * KU.current; s.current?.scale.set(1, 1.5 + 0.015 * Math.sin(clock.elapsedTime * 1.4), 1) })
  return <Svid>
    <Heili p={[-2.6, 1.6, 0]} s={1.75} ljos={{ mandla: ['#ff6a5a', a.vi], dreki: ['#ff6a5a', a.vi * 0.6], ennisblad: ['#7ee0c0', a.br] }} leidir={[{ k: [[0.2, 7.45, 0.62], [0.24, 7.2, 0.42], [0.25, 6.9, 0.12]], litur: '#7ee0c0', magn: a.br }]} merki={[{ p: [0.25, 6.87, 0.1], t: a.vi > 0.7 ? 'Alltaf á verði' : 'Mandla', hlid: -80, f: a.vi > 0.7 ? 'fremst' : 'daufur' }]} />
    <group position={[1.75, 0.35, 0]}>
      <Manneskja p={[0, 0, 0]} s={0.2} litur="#c4b0dc" stelling={(t) => ({ armarU: a.ku < 0.3 ? 0.02 : 0.08, armarF: a.ku < 0.3 ? 0.55 : 0.12, hofud: a.ku < 0.3 ? 0.45 : 0.02 * Math.sin(t), titr: a.vi > 0.9 ? 0.18 : 0 })} />
      <mesh ref={s} material={m} raycast={ekki} renderOrder={5}><sphereGeometry args={[1.18, 64, 48]} /></mesh>
      <Hringur n={INNRI} r={1.45} y={0.75} litur="#ff6a5a" m={a.in_} att={1} sima={sima} /><Hringur n={YTRI} r={2.05} y={-0.7} litur="#b48aff" m={a.yt} att={-0.8} sima={sima} />
    </group>
    <Ferill y={-3.05} h={1.35} lit="#ff8a6a" f={a.f} kula="#ffe0d0" lota={10} n={220} r={0.045} /><Grunnlina y={-3.05} /><Merki position={[-3.7, -1.85, 0.2]} texti="Áföll og álag" flokkur="daufur" />
    <Merki position={[1.75, 2.45, 0]} texti={a.t} flokkur={a.yt > 0.9 ? 'fremst' : ''} />
  </Svid>
}

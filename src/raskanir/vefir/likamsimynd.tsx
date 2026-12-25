import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Heili, Liffaeri, lysa, stada, Svid } from './sameiginlegt/Heilanet'

/** he: hve skýr heildarmyndin er, sm: smáatriðið í speglinum, lo: áráttulykkjan. */
const STIG = [
  { he: 1, sm: 0.06, lo: 0.1, t: 'Andlit' },
  { he: 0.75, sm: 0.4, lo: 0.4, t: 'Þessi blettur' },
  { he: 0.35, sm: 1, lo: 0.8, t: 'Sér ekkert nema blettinn' },
  { he: 0.35, sm: 0.85, lo: 1, t: 'Athugað aftur' },
  { he: 0.95, sm: 0.15, lo: 0.2, t: 'Allt andlitið aftur' },
]
/** Spegillinn sýnir hvernig andlitið er upplifað. */
export function Spegill(e: Senueigindi) {
  const a = stada(STIG, e, 2), HE = useMjukt(a.he, 0.9), SM = useMjukt(a.sm, 0.9), LO = useMjukt(a.lo, 0.9), b = useRef<THREE.Mesh>(null), h = useRef<THREE.Group>(null), st = useRef<THREE.Group>(null)
  const m = useMemo(() => ({ r: new THREE.MeshPhysicalMaterial({ color: '#b98a4a', roughness: 0.3, metalness: 0.6, clearcoat: 0.7 }), g: new THREE.MeshPhysicalMaterial({ color: '#1c2740', roughness: 0.15, metalness: 0.4, clearcoat: 1 }), b: lysa('#ff7ab0', 0.35), h: lysa('#ff7ab0', 0.6), thoka: new THREE.MeshPhysicalMaterial({ color: '#141c30', transparent: true, opacity: 0, roughness: 0.6, depthWrite: false }) }), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime, s = SM.current; b.current?.scale.setScalar(0.035 + 0.3 * s * (1 + 0.05 * Math.sin(t * 3))); if (h.current) h.current.rotation.y = -0.22 + 0.1 * Math.sin(t * 0.5); m.thoka.opacity = 0.62 * (1 - HE.current); if (st.current) { st.current.rotation.z = t * 0.4; st.current.scale.setScalar(Math.max(0.001, 0.25 + 0.6 * s)) } })
  const blettur: [number, number, number] = [0.42, 0.02, 0.98]
  return <Svid>
    <Heili p={[-2.2, 1.15, 0]} s={2} ljos={{ hnakkablad: ['#7ab8ff', a.he], ennisblad: ['#ffb347', a.lo * 0.8], djupkjarnar: ['#ffb347', a.lo] }} leidir={[{ k: [[0.15, 7.05, 0.15], [0.16, 7.35, 0.3], [0.15, 7.4, 0.65], [0.14, 7.1, 0.5], [0.15, 7.02, 0.2]], litur: '#ffb347', magn: a.lo, n: 70, hradi: 0.35 }]}
      merki={[{ p: [0.12, 6.98, -0.85], t: a.he < 0.5 ? 'Heildin dauf' : 'Heildarmynd', hlid: 120, f: a.he < 0.5 ? 'fremst' : 'daufur' }, { p: [0.15, 7.1, 0.45], t: 'Lykkjan', hlid: -80, f: a.lo > 0.7 ? 'fremst' : 'daufur' }]} />
    <group position={[2.2, 0.35, 0]}>
      <mesh material={m.r} scale={[1, 1.28, 1]} raycast={ekki}><torusGeometry args={[1.62, 0.11, 26, 110]} /></mesh>
      <mesh material={m.g} position={[0, 0, -0.35]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 1.28]} raycast={ekki}><cylinderGeometry args={[1.6, 1.6, 0.05, 110]} /></mesh>
      <mesh material={m.r} position={[0, -2.35, 0]} raycast={ekki}><cylinderGeometry args={[0.1, 0.14, 0.6, 30]} /></mesh><mesh material={m.r} position={[0, -2.7, 0]} raycast={ekki}><cylinderGeometry args={[0.75, 0.9, 0.12, 60]} /></mesh>
      <group ref={h}>
        <Liffaeri skra="hofud" net="hud" a="#c9917d" b="#a87263" s={0.105} />
        <mesh material={m.thoka} scale={[0.95, 1.3, 1.24]} raycast={ekki} renderOrder={4}><sphereGeometry args={[1.02, 60, 44]} /></mesh>
        <mesh ref={b} material={m.b} position={blettur} raycast={ekki} renderOrder={6}><icosahedronGeometry args={[1, 5]} /></mesh>
        <group ref={st} position={[blettur[0], blettur[1], blettur[2] + 0.28]}>{[0, 1, 2, 3].map((i) => <mesh key={i} material={m.h} rotation={[0, 0, (i * Math.PI) / 2]} raycast={ekki}><torusGeometry args={[0.85, 0.035, 12, 40, 0.9]} /></mesh>)}</group>
      </group>
    </group>
    {/* Augnaráðið fer aftur og aftur á sama stað */}
    <Agnir n={60} litur="#ff7ab0" ljos={0.5} r={0.03} f={(i, t, o) => { if (slembi(i, 2) > SM.current) return false; const u = (slembi(i, 1) + t * 0.35) % 1; o.position.set(-1.05 + (2.55 + 1.05) * u, 0.55 - 0.18 * u + 0.25 * Math.sin(Math.PI * u) + 0.05 * Math.sin(i), 0.75 + 0.5 * u); o.scale.setScalar(Math.sin(Math.PI * u)) }} />
    <Agnir n={70} litur="#ffb347" ljos={0.4} r={0.03} f={(i, t, o) => { if (i / 70 > LO.current) return false; const q = (i / 70) * Math.PI * 2 + t * 0.9; o.position.set(2.2 + 1.82 * Math.cos(q), 0.35 + 2.28 * Math.sin(q), 0.1) }} />
    <Merki position={[-1.7, -1.75, 0.3]} texti={a.t} flokkur={a.sm > 0.7 ? 'fremst' : ''} />
  </Svid>
}

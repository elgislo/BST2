import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, Manneskja, stada, Svid } from './sameiginlegt/Heilanet'

/** Bylgja: rís á ris, fer í h og hnígur með hraða n. */
const byl = (u: number, u0: number, ris: number, h: number, n: number) => (u < u0 ? 0 : h * (1 - Math.exp(-(u - u0) / ris)) * Math.exp(-(u - u0) * n))
const DAEMI = (u: number) => 0.08 + byl(u, 0.1, 0.05, 0.5, 7) + byl(u, 0.45, 0.05, 0.42, 7) + byl(u, 0.76, 0.05, 0.45, 8)
/** ey: hve sterkt tilfinningin finnst, br: bremsan, bil: fjarlægð milli fólks, sv: sveifla á bilinu. */
const STIG = [
  { ey: 0.3, br: 0.85, bil: 1.35, sv: 0.05, t: 'Hún svarar seinna', f: DAEMI },
  { ey: 0.65, br: 0.55, bil: 1.5, sv: 0.15, t: 'Næmari frá upphafi', f: (u: number) => 0.1 + byl(u, 0.1, 0.03, 0.75, 4.5) + byl(u, 0.45, 0.03, 0.65, 4.5) + byl(u, 0.76, 0.03, 0.6, 5) },
  { ey: 1, br: 0.2, bil: 2.1, sv: 0.55, t: 'Er hún að yfirgefa mig?', f: (u: number) => 0.14 + Math.min(0.86, byl(u, 0.1, 0.012, 1, 2.1) + byl(u, 0.45, 0.012, 0.62, 2.1) + byl(u, 0.76, 0.012, 0.6, 2.1)) },
  { ey: 1, br: 0.1, bil: 3, sv: 0.25, t: 'Óbærilegt', f: (u: number) => 0.14 + Math.min(0.86, byl(u, 0.06, 0.01, 1.1, 0.75)) },
  { ey: 0.45, br: 0.9, bil: 1.45, sv: 0.08, t: 'Staldrað við', f: (u: number) => 0.1 + byl(u, 0.1, 0.03, 0.75, 5.5) + byl(u, 0.45, 0.04, 0.5, 6.5) + byl(u, 0.76, 0.05, 0.4, 7.5) },
]
export function Bylgjan(e: Senueigindi) {
  const a = stada(STIG, e, 2), BIL = useMjukt(a.bil, 0.7), SV = useMjukt(a.sv, 0.7), g1 = useRef<THREE.Group>(null), g2 = useRef<THREE.Group>(null), bil = useRef(1.3), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#33264a', roughness: 0.75 }), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime, b = BIL.current + SV.current * Math.sin(t * 1.3); bil.current = b; g1.current?.position.set(-b / 2, 0, 0); g2.current?.position.set(b / 2, 0, 0) })
  return <Svid>
    <Heili p={[-2.3, 1.5, 0]} s={1.95} ljos={{ ennisblad: ['#7ee0c0', a.br], djupkjarnar: ['#ff6a8a', a.ey * 0.7], mandla: ['#ff6a8a', 0.45], gyrdill: ['#ff6a8a', a.ey * 0.45] }} leidir={[{ k: [[0.2, 7.45, 0.62], [0.32, 7.3, 0.4], [0.42, 7.13, 0.15]], litur: '#7ee0c0', magn: a.br, n: 70 }]}
      merki={[{ p: [0.15, 7.5, 0.6], t: a.br < 0.3 ? 'Bremsan of sein' : 'Bremsa', hlid: -70, f: a.br < 0.3 ? 'fremst' : 'daufur' }, { p: [0.42, 7.1, 0.15], t: a.ey > 0.9 ? 'Mjög sterk tilfinning' : 'Eyjarbörkur', hlid: 95, f: 'daufur' }]} />
    <group position={[2.35, 1, 0]}>
      <mesh material={m} position={[0, -1.68, 0]} raycast={ekki}><cylinderGeometry args={[1.95, 2, 0.1, 90]} /></mesh>
      <group ref={g1}><Manneskja s={0.17} snun={[0, 0.8, 0]} litur="#e0a0b4" stelling={(t) => ({ armarF: a.sv > 0.4 ? 0.9 + 0.3 * Math.sin(t * 1.3) : a.bil > 2.5 ? 0.3 : 0.2, hofud: a.bil > 2.5 ? 0.55 : 0, titr: a.ey > 0.9 ? 0.25 : 0 })} /></group>
      <group ref={g2}><Manneskja s={0.17} snun={[0, -0.8, 0]} litur="#a4b0dc" stelling={(t) => ({ armarF: 0.15 + 0.08 * Math.sin(t) })} /></group>
      <Agnir n={70} litur="#ffd0dc" ljos={0.5} r={0.032} f={(i, t, o) => { const b = bil.current; if (slembi(i, 2) > 1.55 - b * 0.42) return false; const u = (slembi(i, 1) + t * 0.2 * (i % 2 ? 1 : -1) + 9) % 1; o.position.set(-b / 2 + 0.2 + (b - 0.4) * u, 0.35 + 0.25 * Math.sin(Math.PI * u) + 0.08 * (slembi(i, 3) - 0.5), 0.1); o.scale.setScalar(Math.sin(Math.PI * u)) }} />
      <Merki position={[0, 1.65, 0]} texti={a.t} flokkur={a.ey > 0.9 ? 'fremst' : ''} />
    </group>
    <Ferill y={-3.05} h={2} lit="#8fb0ff" f={DAEMI} z={-0.35} fylling={0} lota={11} n={180} r={0.035} /><Ferill y={-3.05} h={2} lit="#ff6a8a" f={a.f} kula="#ffe0e8" lota={11} n={200} r={0.05} fylling={0.28} /><Grunnlina y={-3.05} />
    <Merki position={[-3.8, -0.95, 0.2]} texti="Tilfinning" flokkur="daufur" />
  </Svid>
}

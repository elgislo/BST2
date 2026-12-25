import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Heili, Manneskja, stada, Svid } from './sameiginlegt/Heilanet'

/** br: bremsan, ti: tilfinningar og líkamsskyn, fj: hve langt hugurinn er frá, gl: hve mörg minningaspjöld eru lokuð. */
const STIG = [
  { br: 0.35, ti: 0.85, fj: 0, gl: 0, t: 'Ég er hér' },
  { br: 0.6, ti: 0.5, fj: 0.4, gl: 0, t: 'Skrýtið augnablik' },
  { br: 1, ti: 0.08, fj: 1, gl: 0, t: 'Er þetta ég?' },
  { br: 0.9, ti: 0.12, fj: 0.8, gl: 1, t: 'Hvar var ég?' },
  { br: 0.5, ti: 0.65, fj: 0.12, gl: 0.15, t: 'Fæturnir á gólfinu' },
]
const SP = 8
/** Líkaminn stendur kyrr en hugurinn svífur frá honum. Spjöldin eru minningar. */
export function Fjarlaegd(e: Senueigindi) {
  const a = stada(STIG, e, 2), FJ = useMjukt(a.fj, 0.7), GL = useMjukt(a.gl, 0.7), TI = useMjukt(a.ti, 0.8), hu = useRef<THREE.Group>(null), sp = useRef<(THREE.Group | null)[]>([])
  const m = useMemo(() => ({ s: Array.from({ length: SP }, (_, i) => new THREE.MeshPhysicalMaterial({ color: new THREE.Color().setHSL(0.03 + 0.1 * i, 0.45, 0.5), roughness: 0.5, clearcoat: 0.5, transparent: true })), l: new THREE.MeshPhysicalMaterial({ color: '#2a2440', roughness: 0.7 }), g: new THREE.MeshPhysicalMaterial({ color: '#33264a', roughness: 0.75 }), th: new THREE.MeshPhysicalMaterial({ color: '#8f9ad0', transparent: true, opacity: 0, roughness: 0.3, clearcoat: 1, depthWrite: false }) }), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, f = FJ.current; hu.current?.position.set(-1.35 * f + 0.05 * f * Math.sin(t * 0.7), 0.5 * f + 0.07 * f * Math.sin(t * 0.9), -0.55 * f); if (hu.current) hu.current.rotation.set(0.05 * f, 0.5 * f, 0.1 * f)
    m.th.opacity = 0.16 * f; sp.current.forEach((q, i) => { if (!q) return; const lok = i > 1 && i < 6 ? GL.current : 0; q.rotation.y = lok * Math.PI + 0.04 * Math.sin(t + i); q.position.y = -0.12 * lok + 0.03 * Math.sin(t * 1.1 + i); m.s[i].opacity = 1 - 0.55 * lok })
  })
  return <Svid>
    <Heili p={[-2.7, 1.55, 0]} s={1.75} ljos={{ ennisblad: ['#8fd0ff', a.br], mandla: ['#ff9a7a', a.ti], djupkjarnar: ['#ff9a7a', a.ti * 0.4] }} leidir={[{ k: [[0.2, 7.45, 0.62], [0.24, 7.2, 0.42], [0.25, 6.9, 0.12]], litur: '#8fd0ff', magn: a.br, n: 80 }]} merki={[{ p: [0.15, 7.5, 0.6], t: a.br > 0.85 ? 'Bremsar of fast' : 'Framheili', hlid: -70, f: a.br > 0.85 ? 'fremst' : 'daufur' }, { p: [0.25, 6.87, 0.1], t: a.ti < 0.2 ? 'Dempuð' : 'Mandla', hlid: 90, f: 'daufur' }]} />
    <group position={[2.35, 0, 0]}>
      <mesh material={m.g} position={[0, -2.02, 0]} raycast={ekki}><cylinderGeometry args={[1.7, 1.75, 0.1, 90]} /></mesh>
      <Manneskja p={[0, 0, 0]} s={0.213} litur="#a994b8" glod={a.ti > 0.5 ? '#4a1c14' : '#000000'} stelling={() => ({ armarU: 0.05, armarF: 0.05 })} />
      <group ref={hu}><Manneskja p={[0, 0, 0]} s={0.213} litur="#a8b8ff" glod="#3a4a9a" gegn={0.34} stelling={(t) => ({ armarU: 0.14 + 0.05 * Math.sin(t), haegri: 0.08 * Math.sin(t * 0.8), vinstri: -0.08 * Math.sin(t * 0.8) })} /></group>
      {/* Þræðir milli líkama og hugar */}
      <Agnir n={130} litur="#b48aff" ljos={0.5} r={0.026} f={(i, t, o) => { const f = FJ.current; if (f < 0.05 || slembi(i, 3) > 0.35 + 0.65 * (1 - f)) return false; const u = (slembi(i, 1) + t * 0.16) % 1, y = -1.2 + 2.6 * slembi(i, 2); o.position.set(-1.35 * f * u, y + 0.5 * f * u, 0.1 - 0.55 * f * u); o.scale.setScalar(Math.sin(Math.PI * u) * (1.2 - 0.5 * f)) }} />
      <Agnir n={60} litur="#ff9a7a" ljos={0.45} r={0.035} f={(i, t, o) => { if (i / 60 > TI.current) return false; const u = (slembi(i, 1) + t * 0.22) % 1; o.position.set(0.12 * Math.sin(i * 2.1), -0.6 + 2 * u, 0.32); o.scale.setScalar(Math.sin(Math.PI * u)) }} />
      <mesh material={m.th} position={[-0.68, 0.1, 0.75]} rotation={[0, 0.25, 0]} raycast={ekki} renderOrder={6}><boxGeometry args={[2.9, 4, 0.03]} /></mesh>
    </group>
    <group position={[0, -2.75, 0.2]}>{Array.from({ length: SP }, (_, i) => <group key={i} position={[-3.9 + i * 1.11, 0, 0]}><group ref={(q) => { sp.current[i] = q }}><RoundedBox args={[0.86, 0.62, 0.05]} radius={0.05} material={m.s[i]} raycast={ekki} /><mesh material={m.l} position={[0, 0, -0.035]} raycast={ekki}><boxGeometry args={[0.76, 0.52, 0.02]} /></mesh></group></group>)}</group>
    <Merki position={[-0.55, -1.95, 0.3]} texti={a.gl > 0.8 ? 'Þessi tími er lokaður' : 'Eigin minningar'} flokkur={a.gl > 0.8 ? 'fremst' : 'daufur'} />
    <Merki position={[2.35, 2.35, 0]} texti={a.t} flokkur={a.fj > 0.7 ? 'fremst' : ''} />
  </Svid>
}

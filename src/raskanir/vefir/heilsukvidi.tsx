import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Braut, ekki, Ferill, Grunnlina, Heili, Hjarta, lysa, Manneskja, stada, Svid, useSima } from './sameiginlegt/Heilanet'

/** gl: hve nálægt stækkunarglerið er, st: stærð hjartans í glerinu, kv: kvíði, pu: púls. */
const STIG = [
  { gl: 0, st: 0.55, kv: 0.08, pu: 1.05, t: 'Aukaslag', f: (u: number) => 0.14 + 0.03 * Math.sin(u * 30) },
  { gl: 0.55, st: 0.85, kv: 0.45, pu: 1.3, t: 'Hvað var þetta?', f: (u: number) => 0.14 + 0.45 * u },
  { gl: 1, st: 1.5, kv: 1, pu: 1.8, t: 'Vaktað stöðugt', f: (u: number) => 0.55 + 0.35 * u + 0.05 * Math.sin(u * 40) },
  { gl: 1, st: 1.25, kv: 0.7, pu: 1.5, t: 'Léttir og svo efi', f: (u: number) => { const q = (u * 3) % 1; return 0.25 + 0.65 * q ** 1.6 } },
  { gl: 0.1, st: 0.6, kv: 0.15, pu: 1.05, t: 'Fær að líða hjá', f: (u: number) => 0.14 + 0.5 * Math.exp(-u * 4) },
]
/** Hjartað í brjóstinu og stækkunarglerið sem gerir hvert slag stórt. */
export function Staekkun(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), GL = useMjukt(a.gl, 0.9), ST = useMjukt(a.st, 0.9), l = useRef<THREE.Group>(null), hj = useRef<THREE.Group>(null)
  const m = useMemo(() => ({ hr: new THREE.MeshPhysicalMaterial({ color: '#e8c06a', roughness: 0.25, metalness: 0.6, clearcoat: 0.8 }), sk: new THREE.MeshPhysicalMaterial({ color: '#4a2f3a', roughness: 0.5, clearcoat: 0.6 }), gl: new THREE.MeshPhysicalMaterial({ color: '#bfe0ff', transparent: true, opacity: 0.13, roughness: 0.05, clearcoat: 1, depthWrite: false }), k: lysa('#ffd04a', 0.2) }), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime, g = GL.current; l.current?.position.set(2.25 + 1.3 * (1 - g) + 0.04 * Math.sin(t * 0.9), 0.85 - 1.1 * (1 - g) + 0.05 * Math.sin(t * 1.3), 1.2); if (l.current) l.current.rotation.z = -0.35 * (1 - g); hj.current?.scale.setScalar(ST.current); m.k.emissiveIntensity = 0.1 + 0.5 * g })
  return <Svid>
    <Heili p={[-2.25, 1.35, 0]} s={1.9} ljos={{ mandla: ['#c98aff', a.kv], ennisblad: ['#ffd04a', a.gl * 0.8], undirstuka: ['#c98aff', a.kv * 0.6] }} merki={[{ p: [0.25, 6.87, 0.1], t: a.kv > 0.6 ? 'Viðvörun' : 'Mandla', hlid: -80, f: a.kv > 0.6 ? 'fremst' : 'daufur' }, { p: [0.15, 7.5, 0.6], t: 'Athygli', hlid: -70 }]} />
    <Manneskja p={[2.2, -0.35, 0]} s={0.29} gegn={0.38} litur="#a894c8" stelling={(t) => ({ armarU: 0.05, hofud: 0.3 * a.gl + 0.02 * Math.sin(t) })} />
    <group ref={hj} position={[2.25, 0.82, 0.55]}><Hjarta p={[0, 0, 0]} s={0.75} pu={a.pu} /></group>
    <group ref={l}><mesh material={m.hr} raycast={ekki}><torusGeometry args={[1.12, 0.085, 24, 90]} /></mesh><mesh material={m.k} position={[0, 0, 0.02]} raycast={ekki}><torusGeometry args={[1.03, 0.022, 14, 90]} /></mesh><mesh material={m.gl} rotation={[Math.PI / 2, 0, 0]} raycast={ekki} renderOrder={5}><cylinderGeometry args={[1.05, 1.05, 0.04, 80]} /></mesh>
      <group rotation={[0, 0, 0.75]}><mesh material={m.hr} position={[0, -1.3, 0]} raycast={ekki}><cylinderGeometry args={[0.1, 0.1, 0.24, 30]} /></mesh><mesh material={m.sk} position={[0, -2, 0]} raycast={ekki}><capsuleGeometry args={[0.15, 1.05, 14, 30]} /></mesh></group></group>
    <Braut l={{ k: [[2, 0.95, 0.5], [0.9, 0.5, 0.7], [-0.6, 0.6, 0.6], [-1.95, 1.2, 0.1]], litur: '#ff8a8a', magn: 0.12 + 0.85 * a.gl, n: 70, dreif: 0.08 }} i={4} r={0.05} rorR={0.016} />
    {!sima && <Merki position={[0.1, 0.35, 0.7]} texti="Boð frá líkamanum" flokkur="daufur" />}
    <Ferill y={-3} h={1.4} lit="#c98aff" f={a.f} kula="#f0dcff" lota={9} /><Grunnlina y={-3} /><Merki position={[-3.4, -1.6, 0.2]} texti="Kvíði" flokkur="daufur" /><Merki position={[2.2, -1.45, 1.1]} texti={a.t} flokkur={a.gl > 0.9 ? 'fremst' : ''} />
  </Svid>
}

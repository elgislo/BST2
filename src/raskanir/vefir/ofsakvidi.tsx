import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, Hjarta, lysa, Manneskja, stada, Svid, toppur } from './sameiginlegt/Heilanet'

/** vi: viðvörun, co: koltvísýringur í kringum heilastofn, or: stærð örugga svæðisins, pu: púls, on: öndunarhraði. */
const STIG = [
  { vi: 0.04, co: 0.25, or: 1, pu: 1.05, on: 1, t: 'Bjallan þegir', f: (u: number) => 0.1 + 0.02 * Math.sin(u * 30) },
  { vi: 0.35, co: 0.5, or: 0.95, pu: 1.35, on: 1.6, t: 'Órói í öndun', f: (u: number) => 0.1 + 0.25 * u * (0.7 + 0.3 * Math.sin(u * 34)) },
  { vi: 1, co: 0.55, or: 0.8, pu: 2.3, on: 3, t: 'Bjallan hringir', f: (u: number) => 0.1 + 0.88 * (u < 0.38 ? toppur(u, 0.38, 0.13) : Math.exp(-(u - 0.38) * 4.2)) },
  { vi: 0.3, co: 0.35, or: 0.28, pu: 1.3, on: 1.3, t: 'Heimurinn minnkar', f: (u: number) => 0.3 + 0.12 * Math.sin(u * 20) },
  { vi: 0.18, co: 0.55, or: 1, pu: 1.3, on: 1.4, t: 'Einkenni án hættu', f: (u: number) => 0.1 + 0.5 * toppur(u, 0.18, 0.08) + 0.3 * toppur(u, 0.48, 0.08) + 0.14 * toppur(u, 0.78, 0.08) },
]
/** Viðvörunarkerfið, hjartað í brjóstinu og svæðið sem finnst öruggt. */
export function Vidvorun(e: Senueigindi) {
  const a = stada(STIG, e, 2), VI = useMjukt(a.vi, 1.2), OR = useMjukt(a.or, 0.8), ON = useMjukt(a.on, 0.8), h = useRef<(THREE.Mesh | null)[]>([]), d = useRef<THREE.Group>(null), br = useRef<THREE.Group>(null), F = useRef(0)
  const m = useMemo(() => ({ h: [0, 1, 2].map(() => new THREE.MeshPhysicalMaterial({ color: '#ff5a5a', emissive: '#ff5a5a', emissiveIntensity: 0.6, transparent: true, depthWrite: false })), d: new THREE.MeshPhysicalMaterial({ color: '#7ee0c0', emissive: '#7ee0c0', emissiveIntensity: 0.12, transparent: true, opacity: 0.22, roughness: 0.5, depthWrite: false }), r: lysa('#7ee0c0', 0.3) }), [])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime; h.current.forEach((q, i) => { if (!q) return; const u = (t * 0.55 + i / 3) % 1; q.scale.setScalar(0.35 + 1.25 * u); m.h[i].opacity = VI.current * 0.65 * (1 - u) * (VI.current > 0.25 ? 1 : 0.2) }); d.current?.scale.set(OR.current, 1, OR.current)
    F.current += Math.min(dt, 0.05) * ON.current; if (br.current) { const q = 1 + 0.045 * Math.sin(F.current * 2.2); br.current.scale.set(q, 1, q) }
  })
  return <Svid>
    <Heili p={[-2.1, 1.35, 0]} s={2} ljos={{ mandla: ['#ff5a5a', a.vi], maenukylfa: ['#7ab8ff', a.co], bru: ['#ff8a5a', a.vi * 0.8], gyrdill: ['#ff8a5a', a.vi * 0.5] }} leidir={[{ k: [[0.03, 6.45, -0.15], [0.08, 6.7, -0.08], [0.25, 6.87, 0.1]], litur: '#ff5a5a', magn: a.vi, n: 50, hradi: 0.5 }, { k: [[0.25, 6.87, 0.1], [0.1, 6.92, 0.13], [0.03, 6.62, -0.12], [0.02, 6.25, -0.2]], litur: '#ff8a5a', magn: a.vi, n: 60, hradi: 0.5 }]}
      merki={[{ p: [0.25, 6.87, 0.1], t: a.vi > 0.6 ? 'Hætta!' : 'Mandla', hlid: -80, f: a.vi > 0.6 ? 'fremst' : 'daufur', sima: a.vi > 0.6 }, { p: [0.02, 6.42, -0.18], t: 'Nemur koltvísýring', hlid: 75 }]}>
      <Agnir n={46} litur="#7ab8ff" ljos={0.7} r={0.018} f={(i, t, o) => { if (slembi(i, 1) > a.co * 1.25) return false; const q = slembi(i, 2) * 6.28 + t * 0.4, r = 0.17 + 0.12 * slembi(i, 3); o.position.set(0.02 + Math.cos(q) * r, 6.35 + 0.4 * (slembi(i, 4) - 0.5) + 0.03 * Math.sin(t * 2 + i), -0.17 + Math.sin(q) * r) }} />
    </Heili>
    <group position={[2.3, 0, 0]}>
      {[0, 1, 2].map((i) => <mesh key={i} ref={(q) => { h.current[i] = q }} material={m.h[i]} position={[0, 0.95, 0.35]} raycast={ekki}><torusGeometry args={[1, 0.035, 16, 90]} /></mesh>)}
      <group ref={br}><Manneskja p={[0, -0.15, 0]} s={0.26} gegn={0.45} litur="#b9a3cf" glod={a.vi > 0.8 ? '#5a1414' : '#000000'} stelling={(t) => ({ armarU: 0.08 + 0.1 * a.vi, armarF: 0.12 * a.vi, titr: a.vi > 0.8 ? 0.35 + 0.1 * Math.sin(t) : 0 })} /></group>
      <Hjarta p={[0.05, 0.9, 0.3]} s={0.55} pu={a.pu} />
      <group ref={d} position={[0, -2.55, 0]}><mesh material={m.d} raycast={ekki}><cylinderGeometry args={[2.1, 2.1, 0.03, 90]} /></mesh><mesh material={m.r} rotation={[Math.PI / 2, 0, 0]} raycast={ekki}><torusGeometry args={[2.1, 0.03, 14, 110]} /></mesh></group>
    </group>
    <Ferill x={[-4.5, 0.2]} y={-2.85} h={2} lit="#ff5a5a" kula="#ffd0c8" lota={9} f={a.f} /><Grunnlina y={-2.85} x={[-4.5, 0.2]} /><Merki position={[-3.9, -0.95, 0.2]} texti="Ótti" flokkur="daufur" />
    <Merki position={[2.3, 2.35, 0]} texti={a.t} flokkur={a.vi > 0.8 || a.or < 0.5 ? 'fremst' : ''} />
  </Svid>
}

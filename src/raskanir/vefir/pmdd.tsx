import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, lysa, stada, Svid, toppur, useSima } from './sameiginlegt/Heilanet'

/** u: staður í tíðahringnum. hinn og med: hve sterkt möndlan svarar án og með röskuninni. */
const STIG = [
  { u: 0.2, hinn: 0.12, med: 0.12, t: 'róleg' },
  { u: 0.5, hinn: 0.14, med: 0.18, t: 'róleg' },
  { u: 0.87, hinn: 0.18, med: 1, t: 'svarar of sterkt' },
  { u: 0.03, hinn: 0.12, med: 0.25, t: 'róast á ný' },
  { u: 0.87, hinn: 0.18, med: 0.28, t: 'svarar minna' },
]
const X = [-4.5, 4.5] as [number, number], Y = -2.85, E = (u: number) => 0.12 + 0.75 * toppur(u, 0.46, 0.085) + 0.4 * toppur(u, 0.75, 0.13), P = (u: number) => 0.06 + 0.9 * toppur(u, 0.76, 0.13)
/** Sömu hormónin hjá báðum en ólík svörun í heilanum. */
export function Hringurinn(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), U = useMjukt(a.u, 1.2), k = useRef<THREE.Group>(null), l = useMemo(() => ({ k: lysa('#ffffff', 0.7), b: lysa('#ff6a6a', 0.35) }), [])
  useFrame(() => { if (k.current) k.current.position.set(X[0] + (X[1] - X[0]) * U.current, 0, 0.25) })
  return <Svid>
    {([['Aðrir', -2.3, a.hinn, 'róleg'], ['Með fyrirtíðaröskun', 2.3, a.med, a.t]] as const).map(([n, x, m, t], i) => <group key={n}>
      <Heili p={[x, 1.15, 0]} s={1.75} ljos={{ mandla: ['#ff6a8a', m], ennisblad: ['#8fb0ff', 0.75 - 0.6 * m], undirstuka: ['#ffb45a', m * 0.6] }} leidir={[{ k: [[0.25, 6.87, 0.1], [0.2, 7.15, 0.4], [0.12, 7.45, 0.6]], litur: '#ff6a8a', magn: m, n: 40, hradi: 0.4 }]} merki={i || !sima ? [{ p: [0.25, 6.87, 0.1], t: `Mandla ${t}`, hlid: 80, f: m > 0.5 ? 'fremst' : 'daufur', sima: !!i }] : []} />
      <Merki position={[x, 2.72, 0]} texti={n} /></group>)}
    <Ferill x={X} y={Y} h={1.75} lit="#c98aff" r={0.05} f={P} /><Ferill x={X} y={Y} h={1.75} z={-0.25} lit="#ff9ab8" r={0.04} fylling={0.08} f={E} /><Grunnlina y={Y} x={X} />
    <mesh position={[X[0] + 0.62, Y - 0.16, 0.1]} rotation={[0, 0, Math.PI / 2]} material={l.b} raycast={ekki}><capsuleGeometry args={[0.07, 1.1, 8, 20]} /></mesh>
    <group ref={k}><mesh position={[0, Y + 0.95, 0]} material={l.k} raycast={ekki}><cylinderGeometry args={[0.022, 0.022, 2.05, 16]} /></mesh><mesh position={[0, Y + 2, 0]} material={l.k} raycast={ekki}><sphereGeometry args={[0.11, 28, 20]} /></mesh></group>
    <Merki position={[X[0] + 9 * 0.74, Y + 0.45, 0.3]} texti={sima ? 'Prógesterón' : 'Prógesterón og allópregnanólón'} flokkur="daufur" /><Merki position={[X[0] + 9 * 0.36, Y + 1.5, 0]} texti="Estrógen" flokkur="daufur" />{!sima && <Merki position={[X[0] + 0.62, Y + 0.5, 0.1]} texti="Blæðingar" flokkur="daufur" />}
  </Svid>
}

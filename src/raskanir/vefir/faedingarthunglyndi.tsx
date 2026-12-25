import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, lysa, Manneskja, stada, Svid, useSima } from './sameiginlegt/Heilanet'

/** u: tími á ferlinum, m: mandla, fr: framheili, um: umbun og tengsl, rugl: órói í boðum, hofud: hve lútandi. */
const STIG = [
  { u: 0.28, m: 0.1, fr: 0.7, um: 0.6, rugl: 0, hofud: 0.25, t: 'Hormónin hækka', barn: 0 },
  { u: 0.47, m: 0.4, fr: 0.5, um: 0.6, rugl: 0, hofud: 0.4, t: 'Fyrstu dagarnir', barn: 1 },
  { u: 0.75, m: 0.85, fr: 0.12, um: 0.08, rugl: 0, hofud: 0.6, t: 'Vikur og mánuðir', barn: 1 },
  { u: 0.5, m: 1, fr: 0.25, um: 0.9, rugl: 1, hofud: 0.1, t: 'Fyrstu vikurnar', barn: 1 },
  { u: 0.96, m: 0.15, fr: 0.7, um: 0.65, rugl: 0, hofud: 0.35, t: 'Batinn', barn: 1 },
]
const X = [-4.5, 4.5] as [number, number], Y = -2.85, HORM = (u: number) => (u < 0.4 ? 0.12 + 0.86 * (u / 0.4) ** 1.7 : 0.05 + 0.93 * Math.exp(-(((u - 0.4) / 0.035) ** 1.4)))
/** Hormónafallið eftir fæðingu og svörun heilans á eftir. */
export function Fallid(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), U = useMjukt(a.u, 1.1), HO = useMjukt(a.hofud, 1.2), R = useMjukt(a.rugl, 1.2), BA = useMjukt(a.barn, 1.6), k = useRef<THREE.Group>(null), barn = useRef<THREE.Group>(null)
  const l = useMemo(() => ({ k: lysa('#ffffff', 0.7), teppi: lysa('#8fc8e8', 0.12), hud: lysa('#e8b89a', 0.08), f: lysa('#ffd27a', 0.5) }), [])
  useFrame(({ clock }) => { if (k.current) k.current.position.x = X[0] + (X[1] - X[0]) * U.current; const t = clock.elapsedTime; if (barn.current) { barn.current.scale.setScalar(Math.max(0.001, BA.current)); barn.current.rotation.z = 1.25 + 0.06 * Math.sin(t * 1.4) } })
  return <Svid>
    <Heili p={[-1, 1.65, 0]} s={2.25} blik={0.6 + 2 * a.rugl} ljos={{ mandla: ['#ff6a8a', a.m], ennisblad: ['#8fb0ff', a.fr], djupkjarnar: ['#ffd27a', a.um], undirstuka: ['#c98aff', 0.3] }}
      leidir={[{ k: [[0.25, 6.87, 0.1], [0.2, 7.2, 0.5], [0.12, 7.5, 0.6]], litur: '#ff6a8a', magn: a.m, n: 55, hradi: 0.3 + 0.5 * a.rugl, dreif: 0.03 + 0.14 * a.rugl }, { k: [[0.03, 6.75, -0.08], [0.12, 6.95, 0.25], [0.2, 7.35, 0.6]], litur: '#ffd27a', magn: a.um, n: 45, hradi: 0.26 + 0.6 * a.rugl, dreif: 0.03 + 0.14 * a.rugl }]}
      merki={[{ p: [0.25, 6.87, 0.1], t: 'Mandla', hlid: -120 }, { p: [0.15, 7.45, 0.6], t: a.rugl ? 'Boðin úr takti' : a.fr < 0.3 ? 'Dauf boð' : 'Framheili', hlid: sima ? -30 : -100, f: a.rugl || a.fr < 0.3 ? 'fremst' : 'daufur', sima: true }]} />
    <group position={[2.6, 1.05, 0.2]}>
      <Manneskja s={0.21} litur="#d8a8b8" snun={[0, -0.35, 0]} stelling={(t) => ({ hofud: HO.current + 0.25 * R.current * Math.sin(t * 5), armarF: 0.75 * BA.current + 0.1 * Math.sin(t * 1.4), titr: 0.5 * R.current })} />
      <group ref={barn} position={[0.02, 0.42, 0.68]}><mesh material={l.teppi} raycast={ekki}><capsuleGeometry args={[0.17, 0.42, 14, 30]} /></mesh><mesh position={[0, 0.42, 0.03]} material={l.hud} raycast={ekki}><sphereGeometry args={[0.135, 32, 24]} /></mesh></group>
    </group>
    <Ferill x={X} y={Y} h={1.6} lit="#ff9ab8" f={HORM} /><Grunnlina y={Y} x={X} /><mesh position={[X[0] + 9 * 0.4, Y + 0.85, -0.1]} material={l.f} raycast={ekki}><cylinderGeometry args={[0.02, 0.02, 1.9, 14]} /></mesh>
    <group ref={k}><mesh position={[0, Y + 0.35, 0.2]} material={l.k} raycast={ekki}><sphereGeometry args={[0.15, 28, 20]} /></mesh></group>
    <Merki position={[X[0] + 9 * 0.4, Y + 2, 0]} texti="Fæðing" flokkur="daufur" />{!sima && <Merki position={[X[0] + 9 * 0.17, Y + 0.95, 0]} texti="Estrógen og prógesterón" flokkur="daufur" />}<Merki position={[X[0] + 9 * (a.u < 0.4 ? 0.7 : Math.min(0.8, a.u + 0.14)), Y + 0.75, 0.3]} texti={a.t} flokkur="fremst" />
  </Svid>
}

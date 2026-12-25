import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { ekki, Heili, kurva, lysa, Manneskja, stada, Svid, useSima, type P3 } from './sameiginlegt/Heilanet'

/** b: hálf breidd sólarbogans, h: hæð hans, bod: birtuboð í heilann, skap: líðan, lampi: ljósalampi, nott: lengd melatónínboðanna. */
const STIG = [
  { b: 4.1, h: 2.1, bod: 1, skap: 1, lampi: 0, nott: 0.55, merki: 'Langur dagur' },
  { b: 2.7, h: 1.1, bod: 0.55, skap: 0.6, lampi: 0, nott: 0.8, merki: 'Dagurinn styttist' },
  { b: 1.2, h: 0.35, bod: 0.12, skap: 0.1, lampi: 0, nott: 1, merki: 'Stuttur dagur' },
  { b: 1.2, h: 0.35, bod: 0.95, skap: 0.7, lampi: 1, nott: 0.7, merki: 'Stuttur dagur' },
  { b: 3.4, h: 1.6, bod: 0.9, skap: 0.95, lampi: 0, nott: 0.65, merki: 'Dagurinn lengist' },
]
const AUGA: P3 = [0.12, 6.72, 0.98], UST: P3 = [0.05, 6.88, 0.2], STUKA: P3 = [0.08, 7.05, -0.05], ENNI: P3 = [0.15, 7.4, 0.6], KO: P3 = [0, 6.95, -0.25], Y = -2.7
/** Sólin yfir sjóndeildarhring og birtuboðin sem berast inn í heilann. */
export function Solarbogi(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), B = useMjukt(a.b, 1.1), H = useMjukt(a.h, 1.1), S = useMjukt(a.skap, 1), L = useMjukt(a.lampi, 1.6), sol = useRef<THREE.Group>(null), T = useRef(0.4), bogi = useRef<THREE.Mesh>(null)
  const g = useMemo(() => ({ bogi: new THREE.TubeGeometry(kurva(Array.from({ length: 25 }, (_, i) => [Math.cos(Math.PI * (1 - i / 24)), Math.sin(Math.PI * (1 - i / 24)), 0] as P3)), 90, 0.012, 8), land: new RoundedBoxGeometry(9.6, 0.22, 2.4, 4, 0.1), lampi: new RoundedBoxGeometry(0.9, 1.25, 0.14, 5, 0.06), sol: lysa('#ffc94a', 1.1), b: lysa('#ffc94a', 0.35), l: lysa('#33455f', 0.05), la: lysa('#fffbe8', 0.1) }), [])
  useFrame((_, dt) => {
    T.current = (T.current + Math.min(dt, 0.05) / 9) % 1; const u = T.current * 1.24 - 0.12, w = Math.PI * (1 - u), i = Math.sin(w)
    if (sol.current) { sol.current.position.set(B.current * Math.cos(w), Y + 0.1 + H.current * i, -0.7); sol.current.scale.setScalar(THREE.MathUtils.clamp(i * 5 + 0.5, 0.001, 1)) }
    if (bogi.current) bogi.current.scale.set(B.current, H.current, 1); g.la.emissiveIntensity = 0.05 + 1.1 * L.current; g.l.emissiveIntensity = 0.03 + 0.16 * Math.min(1, (B.current / 4) * Math.max(0, i))
  })
  return <Svid>
    <Heili ljos={{ undirstuka: ['#ffc94a', a.bod], ennisblad: ['#ffc94a', a.skap * 0.7], heilakongull: ['#8fe0ff', a.nott] }} blik={0.4}
      leidir={[{ k: [AUGA, [0.08, 6.78, 0.6], UST], litur: '#ffe07a', magn: a.bod, n: 60 }, { k: [UST, STUKA, [0.1, 7.25, 0.3], ENNI], litur: '#ffb45a', magn: a.bod, n: 50 }]}
      merki={[{ p: AUGA, t: a.bod > 0.5 ? 'Björt birta' : 'Lítil birta', hlid: sima ? -40 : -60, f: 'fremst', sima: true }, { p: KO, t: a.nott > 0.9 ? 'Melatónín lengi á nóttu' : 'Heilaköngull', hlid: 130 }, { p: ENNI, t: 'Skap', hlid: -110 }]} />
    <mesh geometry={g.land} material={g.l} position={[0, Y - 0.1, 0]} raycast={ekki} /><mesh ref={bogi} geometry={g.bogi} material={g.b} position={[0, Y + 0.1, -0.7]} raycast={ekki} />
    <group ref={sol}><mesh material={g.sol} raycast={ekki}><sphereGeometry args={[0.24, 36, 26]} /></mesh></group>
    <Manneskja p={[0, Y + 1.25, 0.5]} s={0.13} snun={[0, a.lampi ? 0.9 : 0.15, 0]} litur="#c9a8d8" glod="#ff9a3a" stelling={(t) => ({ hofud: 0.55 * (1 - S.current), armarF: 0.12 * Math.sin(t * 1.5) * S.current })} />
    {a.lampi > 0 && <group position={[1.35, Y + 1.15, 1]} rotation={[0, -1.1, 0]}><mesh geometry={g.lampi} material={g.la} raycast={ekki} /></group>}
    <Merki position={[-3, Y + 0.55, 0.5]} texti={a.merki} flokkur="daufur" />{a.lampi > 0 && <Merki position={[1.6, Y + 2.1, 1]} texti="Ljósalampi" flokkur="fremst" />}
  </Svid>
}

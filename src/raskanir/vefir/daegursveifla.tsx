import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, lysa, stada, Svid, toppur, useSima, type P3 } from './sameiginlegt/Heilanet'

/** Klukkustundir frá kl. 18. mid: miðja melatóníntoppsins. svefn: hvenær fólk sefur. ljos: birta sem berst í augun, um kvöld eða morgun. */
const STIG = [
  { mid: 9, svefn: [5, 13], birta: 14.5, styrkur: 0.8, vekjari: 13, merki: 'Í takti' },
  { mid: 10.3, svefn: [6.5, 13], birta: 4.5, styrkur: 1, vekjari: 13, merki: 'Kvöldbirta seinkar' },
  { mid: 12.5, svefn: [8.5, 13], birta: 5.5, styrkur: 1, vekjari: 13, merki: 'Klukkan er á eftir' },
  { mid: 9.3, svefn: [15, 21], birta: 8, styrkur: 1, vekjari: 21, merki: 'Sefur á móti klukkunni' },
  { mid: 9.6, svefn: [5.5, 13], birta: 14, styrkur: 1, vekjari: 13, merki: 'Morgunbirta flýtir' },
]
const X0 = -4.5, X1 = 4.5, XT = (h: number) => X0 + ((X1 - X0) * h) / 24, Y = -2.7
const AUGA: P3 = [0.12, 6.72, 0.98], SCN: P3 = [0.04, 6.86, 0.2], KO: P3 = [0, 6.95, -0.25]
/** Lífsklukkan fær birtu frá auganu og segir heilakönglinum hvenær melatónín má losna. Fyrir neðan er sólarhringurinn. */
export function Klukkan(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), S0 = useMjukt(a.svefn[0], 1.6), S1 = useMjukt(a.svefn[1], 1.6), B = useMjukt(a.birta, 1.6), V = useMjukt(a.vekjari, 1.6), blokk = useRef<THREE.Mesh>(null), sol = useRef<THREE.Group>(null), vek = useRef<THREE.Group>(null)
  const g = useMemo(() => ({ bl: new RoundedBoxGeometry(1, 0.34, 0.3, 4, 0.1), e: lysa('#6f8cff', 0.25), sol: lysa('#ffd24a', 0.8), nott: new THREE.MeshPhysicalMaterial({ color: '#2a2f6a', transparent: true, opacity: 0.28, roughness: 0.6, depthWrite: false }), vek: lysa('#ff6a5a', 0.4) }), [])
  useFrame(({ clock }) => {
    const m = blokk.current; if (m) { const x0 = XT(S0.current), x1 = XT(S1.current); m.position.x = (x0 + x1) / 2; m.scale.x = Math.max(0.2, x1 - x0) }
    if (sol.current) { sol.current.position.x = XT(B.current); sol.current.rotation.z = clock.elapsedTime * 0.4 } if (vek.current) { vek.current.position.x = XT(V.current); vek.current.rotation.z = 0.12 * Math.sin(clock.elapsedTime * 22) * (Math.sin(clock.elapsedTime * 1.3) > 0.4 ? 1 : 0) }
  })
  return <Svid>
    <Heili ljos={{ undirstuka: ['#ffb45a', 0.7], heilakongull: ['#8fe0ff', 0.9] }} blik={0.6} leidir={[{ k: [AUGA, [0.08, 6.78, 0.6], SCN], litur: '#ffe07a', magn: a.styrkur, n: 60 }, { k: [SCN, [0.05, 6.98, 0.02], KO], litur: '#8fe0ff', magn: 0.7, hradi: 0.16 }]}
      merki={[{ p: SCN, t: 'Lífsklukkan', hlid: sima ? 40 : 130, f: 'fremst', sima: true }, { p: AUGA, t: 'Birta frá auganu', hlid: -60 }, { p: KO, t: 'Heilaköngull', hlid: 140 }]} />
    <mesh position={[(XT(4) + XT(13)) / 2, Y + 0.95, -0.35]} material={g.nott} raycast={ekki}><boxGeometry args={[XT(13) - XT(4), 2.1, 0.1]} /></mesh>
    <Ferill x={[X0, X1]} y={Y} h={1.35} lit="#8fe0ff" kula="#e8f8ff" lota={14} f={(u) => { const h = u * 24; return 0.04 + 0.96 * toppur(h, a.mid, 3.1) }} /><Grunnlina y={Y} x={[X0, X1]} />
    <mesh ref={blokk} geometry={g.bl} material={g.e} position={[0, Y - 0.38, 0.1]} raycast={ekki} />
    <group ref={sol} position={[0, Y + 1.75, 0.2]}><mesh material={g.sol} raycast={ekki}><sphereGeometry args={[0.2, 32, 24]} /></mesh>{Array.from({ length: 8 }, (_, i) => <mesh key={i} material={g.sol} rotation={[0, 0, (i * Math.PI) / 4]} position={[0.36 * Math.cos((i * Math.PI) / 4), 0.36 * Math.sin((i * Math.PI) / 4), 0]} raycast={ekki}><capsuleGeometry args={[0.03, 0.12, 6, 10]} /></mesh>)}</group>
    <group ref={vek} position={[0, Y + 0.02, 0.3]}><mesh material={g.vek} raycast={ekki}><cylinderGeometry args={[0.17, 0.17, 0.1, 36]} /></mesh><mesh material={g.vek} rotation={[Math.PI / 2, 0, 0]} raycast={ekki}><torusGeometry args={[0.19, 0.045, 12, 40]} /></mesh></group>
    <Merki position={[XT(a.mid), Y + 1.62, 0.2]} texti="Melatónín" /><Merki position={[XT((a.svefn[0] + a.svefn[1]) / 2), Y - 0.38, 0.4]} texti="Svefn" flokkur="daufur" />
    {!sima && <><Merki position={[X0, Y - 0.38, 0]} texti="Kl. 18" flokkur="daufur" /><Merki position={[X1, Y - 0.38, 0]} texti="Kl. 18" flokkur="daufur" /></>}
  </Svid>
}

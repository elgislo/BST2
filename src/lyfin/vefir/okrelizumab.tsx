import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import IGG from '../../data/mork/manngert.json'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { Frumudrap } from './sameiginlegt/bfruma'
import type { P3 } from './sameiginlegt/grunnur'
import { Kurfa } from './sameiginlegt/kurfa'

export { Myli } from './fingolimod'
export { Merkid } from './rituximab'
const LYF = '#e07a9a', MUS = '#e07a3a', MADUR = '#4f9ab8', [O1, O2] = IGG.oddar as P3[]

/* ---------- Hve mikið er úr mús? ---------- */
export function Manngert({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-manngert'), L = useMjukt(lyf ? 1 : 0, 1.6), h = useRef<THREE.Group>(null), t = useRef(0)
  const fast = useVef({ a: MADUR, b: '#1f4a5e', tid: 2, hryf: 0.02 }), mus = useVef({ a: MUS, b: '#7a3410', tid: 2, hryf: 0.02 })
  const breyti = useMemo(() => new THREE.MeshPhysicalMaterial({ color: MUS, roughness: 0.55, clearcoat: 0.2, envMapIntensity: 0.4 }), []), a = useMemo(() => new THREE.Color('#b85a24'), []), b = useMemo(() => new THREE.Color('#3a7d98'), [])
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); if (h.current) h.current.rotation.y = 0.3 * Math.sin(t.current * 0.4); breyti.color.copy(a).lerp(b, L.current) })
  return <group position={sima ? [0.1, 0.95, 0] : [0.8, 0.35, 0]} scale={sima ? 0.42 : 0.9}>
    <group ref={h}>
      <mesh geometry={g.fast} material={fast} raycast={() => null} /><mesh geometry={g.breyti} material={breyti} raycast={() => null} /><mesh geometry={g.lykkjur} material={mus} scale={1.003} raycast={() => null} />
      <Merki position={[O1[0], O1[1], O1[2] + 0.3]} hlid={sima ? -14 : -70} texti={lyf ? 'Aðeins lykkjurnar úr mús' : 'Endinn er úr mús'} flokkur="lina fremst" />
      <Merki position={[O2[0] - 0.1, O2[1], O2[2] + 0.4]} hlid={sima ? 10 : 60} texti="Hér grípur mótefnið" flokkur="lina daufur" />
    </group>
    <Merki position={sima ? [2.6, -2.6, 0.4] : [2.2, -2.5, 0.4]} texti="Halinn er úr mönnum" flokkur="daufur" />
  </group>
}
export const Drapid = ({ lyf }: Senueigindi) => <Frumudrap lyf={lyf} lyflitur={LYF} />

/* Gjafir á 24 vikna fresti til viku 72. B-frumur koma aftur um 72 vikum eftir síðustu gjöf að miðgildi. IgG lækkar um 3% á ári. */
const BF = (w: number) => { const u = 1 / (1 + Math.exp(-(w - 140) / 8)); return 0.04 + 0.88 * Math.max(Math.exp(-w * 1.6), u) }, IG = (w: number) => 0.95 * (1 - 0.0299 * (Math.min(w, 110) / 52))
export const Vikur = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={168} linur={[{ f: BF, litur: '#5a9fd0', nafn: 'B-frumur' }, { f: IG, litur: '#f0c8a0', nafn: 'IgG-mótefni' }]} mork={[[24, ''], [48, ''], [72, 'Síðasta gjöf']]} lysing="B-frumur haldast nær engar á meðan lyfið er gefið á 24 vikna fresti og koma aftur um 72 vikum eftir síðustu gjöf" vinstri="Fyrsta gjöf" haegri="168 vikur" />

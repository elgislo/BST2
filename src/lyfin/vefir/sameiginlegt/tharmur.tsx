import { useMemo } from 'react'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Aedabutur } from '../../../hormon/Ahrif'
import { useVef } from '../../../sjukdomar/Senur'
import { Agnir } from '../../../svid/Agnir'

/* ---------- Þarmaveggur með æð undir ---------- */
const THF = Array.from({ length: 26 }, (_, i) => [(i % 13 - 6) * 0.78 + (i > 12 ? 0.39 : 0), i > 12 ? -0.85 : 0] as const)
export function Tharmaveggur({ bursti = true }: { bursti?: boolean }) {
  const e = useVef({ a: '#e6a08e', b: '#a0564e', tid: 2.4, hryf: 0.02, gljai: 0.5 }), k = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }), g = useMemo(() => new RoundedBoxGeometry(0.74, 1.6, 0.8, 5, 0.17), [])
  return <group>
    {THF.map(([x, z], i) => <group key={i} position={[x, -1.75, z]}><mesh geometry={g} material={e} raycast={() => null} /><mesh position={[0, -0.32, 0.27]} scale={[1, 1.25, 0.8]} material={k} raycast={() => null}><sphereGeometry args={[0.19, 22, 16]} /></mesh></group>)}
    {bursti && <Agnir n={26 * 12} litur="#f0b8a6" f={(i, t, o) => { const [x, z] = THF[Math.floor(i / 12)], j = i % 12; o.position.set(x + ((j % 4) - 1.5) * 0.165, -0.85, z + (Math.floor(j / 4) - 1) * 0.22); o.rotation.z = 0.12 * Math.sin(t * 1.6 + x * 1.5) }}><capsuleGeometry args={[0.055, 0.2, 6, 10]} /></Agnir>}
    <group position={[0, -3.2, -0.3]}><Aedabutur y={0} r={0.45} l={15} korn={26} /></group>
  </group>
}

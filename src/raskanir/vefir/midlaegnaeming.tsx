import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Braut, ekki, Ferill, Grunnlina, Heili, lysa, stada, Svid, toppur, useSima } from './sameiginlegt/Heilanet'

/** inn: áreiti frá vefnum, ma: mögnun í bakhorni, br: bremsa frá heila, ut: verkur sem upplifist. */
const STIG = [
  { inn: 0.22, ma: 0.2, br: 0.85, ut: 0.14, t: 'Bakhornið svarar hóflega' },
  { inn: 0.95, ma: 0.6, br: 0.6, ut: 0.8, t: 'Meiðsli gera það viðkvæmt' },
  { inn: 0.22, ma: 1, br: 0.15, ut: 0.95, t: 'Magnarinn situr fastur' },
  { inn: 0.3, ma: 1, br: 0.08, ut: 1, t: 'Fleiri frumur svara' },
  { inn: 0.24, ma: 0.4, br: 0.7, ut: 0.35, t: 'Skrúfað niður' },
]
/** Grátt efni mænunnar í þversniði. */
function Snid() {
  const s = new THREE.Shape(), h: [number, number][] = [[0, 0.1], [0.22, 0.14], [0.5, 0.55], [0.72, 0.78], [0.82, 0.68], [0.62, 0.35], [0.5, 0], [0.72, -0.28], [0.7, -0.58], [0.42, -0.62], [0.26, -0.34], [0, -0.12]]
  s.moveTo(h[0][0], h[0][1]); const allt = [...h, ...h.slice(1, -1).reverse().map(([x, y]) => [-x, y] as [number, number])]; s.splineThru([...allt.slice(1), allt[0]].map(([x, y]) => new THREE.Vector2(x, y)))
  return new THREE.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.04, bevelSegments: 4, curveSegments: 60 })
}
/** Áreiti fer inn í mænuna, magnast þar og verður að verk í heilanum. */
export function Magnarinn(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), MA = useMjukt(a.ma, 0.9), h = useRef<THREE.Mesh>(null), g = useMemo(Snid, []), m = useMemo(() => ({ hv: new THREE.MeshPhysicalMaterial({ color: '#e9d9cf', roughness: 0.5, clearcoat: 0.4 }), gr: new THREE.MeshPhysicalMaterial({ color: '#b98a98', roughness: 0.55, clearcoat: 0.3 }), b: lysa('#ff5a5a', 0.1) }), [])
  useFrame(({ clock }) => { m.b.emissiveIntensity = 0.08 + MA.current * (0.5 + 0.22 * Math.sin(clock.elapsedTime * 6)); h.current?.scale.setScalar(0.55 + 0.75 * MA.current) })
  return <Svid>
    <Heili p={[1.9, 1.45, 0]} s={1.95} ljos={{ skynborkur: ['#ff5a5a', a.ut], ennisblad: ['#ff5a5a', a.ut * 0.6], stuka: ['#ff8a5a', a.ut], midheili: ['#7ab8ff', a.br] }} merki={[{ p: [0.1, 7.6, -0.15], t: a.ut > 0.6 ? 'Mikill verkur' : 'Lítil svörun', hlid: 80, f: a.ut > 0.6 ? 'fremst' : 'daufur', sima: a.ut > 0.6 }]} />
    <group position={[-1.9, 0.5, 0]} rotation={[-0.15, 0.5, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.28, 1, 1.06]} position={[0, 0, -0.3]} material={m.hv} raycast={ekki}><cylinderGeometry args={[1.08, 1.08, 0.86, 90]} /></mesh>
      <mesh geometry={g} material={m.gr} position={[0, 0.02, -0.2]} raycast={ekki} />
      <mesh ref={h} position={[-0.7, 0.68, 0.32]} material={m.b} raycast={ekki}><sphereGeometry args={[0.2, 36, 26]} /></mesh>
      <Merki position={[-0.7, 0.68, 0.5]} hlid={-60} texti="Bakhorn" flokkur="lina daufur" />
    </group>
    <Merki position={[-1.9, 2.15, 0]} texti={a.t} flokkur={a.ma > 0.9 ? 'fremst' : ''} />
    <Braut l={{ k: [[-4.6, -0.5, 0.6], [-3.9, 0.3, 0.7], [-3.1, 1, 0.7], [-2.35, 1.12, 0.75]], litur: '#ffb347', magn: a.inn, n: 50, dreif: 0.08 }} i={4} r={0.055} rorR={0.035} />
    <Braut l={{ k: [[-2.3, 1.15, 0.7], [-1, 0.2, 0.9], [0.5, -0.1, 0.4], [1.75, 0.75, 0], [1.9, 1.35, 0]], litur: '#ff5a5a', magn: a.ut, n: 90, dreif: 0.1, hradi: 0.4 }} i={5} r={0.055} rorR={0.03} />
    <Braut l={{ k: [[1.75, 0.95, 0.15], [0.7, 0.55, 0.6], [-0.9, 0.9, 0.9], [-2.2, 1.25, 0.8]], litur: '#7ab8ff', magn: a.br, n: 60, dreif: 0.07 }} i={6} r={0.05} rorR={0.02} />
    {!sima && <><Merki position={[-3.75, -0.35, 0.7]} texti="Boð frá vefnum" flokkur="daufur" /><Merki position={[0.35, 1, 0.6]} texti={a.br > 0.5 ? 'Bremsan dempar' : 'Veik bremsa'} flokkur="daufur" /></>}
    <Ferill x={[-4.5, -0.5]} y={-2.85} h={1.5} lit="#ffb347" f={(u) => 0.06 + a.inn * 0.9 * toppur(u, 0.5, 0.16)} /><Grunnlina y={-2.85} x={[-4.5, -0.5]} />
    <Ferill x={[0.5, 4.5]} y={-2.85} h={1.5} lit="#ff5a5a" f={(u) => 0.06 + a.ut * 0.9 * toppur(u, 0.5, 0.13 + 0.15 * a.ma)} /><Grunnlina y={-2.85} x={[0.5, 4.5]} />
    <Merki position={[-2.5, -1.15, 0.2]} texti="Áreiti" flokkur="daufur" /><Merki position={[2.5, -1.15, 0.2]} texti="Verkur" flokkur="daufur" />
  </Svid>
}

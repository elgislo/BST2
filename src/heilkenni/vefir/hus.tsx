import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferlar, Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S } from '../Rammi'
import { Aedin, Hnodri, Hreinsun } from '../Sia'

/** E. coli við þarmavegg. v = 1: eitrið losnar og fer í blóðið. */
export function Bakterian({ v, texti }: Pick<Senueigindi, 'v'> & { texti?: string }) {
  const e = useMjukt(v ? 1 : 0, 1), g = useRef<(THREE.Group | null)[]>([]), ST = useMemo(() => [[-1.7, 0.75, 0.2, 0.3], [0.5, 1.25, -0.1, -0.35], [2.3, 0.65, 0.3, 0.15]], [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; g.current.forEach((m, i) => { if (m) { m.position.set(ST[i][0] + 0.14 * Math.sin(t * 0.7 + i * 2), ST[i][1] + 0.1 * Math.sin(t * 0.9 + i), ST[i][2]); m.rotation.set(0.25 * Math.sin(t * 0.5 + i), 0.2, ST[i][3] + 0.08 * Math.sin(t * 0.8 + i)) } }) })
  return <Rammi y={0.35} snu={[0.14, -0.2, 0]}>
    {ST.map((_, i) => <group key={i} ref={(m) => { g.current[i] = m }}><mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.36, 0.95, 20, 36]} /><Mott c="#5f8a48" /></mesh>
      <Agnir n={90} litur="#8ab068" ljos={0.05} f={(j, _t, o) => { const a = slembi(j, 124) * 6.283, x = -0.75 + 1.5 * slembi(j, 125), r = 0.36 * Math.sqrt(Math.max(0.1, 1 - Math.max(0, Math.abs(x) - 0.47) ** 2 / 0.13)); o.position.set(x, Math.cos(a) * (r + 0.09), Math.sin(a) * (r + 0.09)); o.rotation.x = a }}><cylinderGeometry args={[0.012, 0.012, 0.22, 5]} /></Agnir></group>)}
    {/* Þarmaveggur og blóðæð undir */}
    <Agnir n={36} litur="#b06a62" ljos={0.02} f={(i, _t, o) => { o.position.set(-3.3 + (i % 12) * 0.6, -0.72, 0.62 - Math.floor(i / 12) * 0.62); o.scale.set(0.28, 0.42, 0.29) }}><sphereGeometry args={[1, 22, 16]} /></Agnir>
    <mesh position={[0, -1.65, 0]} rotation={[0, 0, Math.PI / 2]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.42, 0.42, 7, 40, 1, true]} /><meshPhysicalMaterial color="#b03a44" transparent opacity={0.4} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} /></mesh>
    <Agnir n={64} litur="#a0c040" ljos={0.3} f={(i, t, o) => { if (slembi(i, 121) > e.current) return false; const u = (slembi(i, 122) + t * 0.1) % 1, b = ST[i % 3], x0 = b[0] + (slembi(i, 123) - 0.5) * 1.2; const n = S(u, 0, 0.6); o.position.set(x0 + 2.6 * S(u, 0.6, 1), b[1] * (1 - n) - 1.65 * n, 0.45 + 0.15 * Math.sin(i) - 0.35 * S(u, 0.5, 0.65)); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 8)) }}><dodecahedronGeometry args={[0.095, 0]} /></Agnir>
    <Merki position={[-3.2, -1.65, 0.5]} texti="Blóð" flokkur="daufur" /><Merki position={[-3.35, -0.35, 0.8]} texti="Þarmaveggur" flokkur="daufur" />
    <Merki key={v} position={[0, -2.7, 0]} texti={texti ?? (v ? 'Shiga-eitrið berst í blóðið' : 'E. coli í þörmunum')} flokkur="fremst" />
  </Rammi>
}
export const Aedarnar = ({ v }: Senueigindi) => <Aedin a={[{ eitur: 1 }, { eitur: 0.8, tappi: 1 }, { eitur: 0.8, tappi: 1, brot: 1 }][v]} lykill={v} merki={['Eitrið skemmir æðaþelið', 'Blóðflögur mynda tappa', 'Rauð blóðkorn rifna'][v]} />
export const Nyrad = ({ v }: Senueigindi) => <Hnodri a={v ? { tappi: 1 } : {}} lykill={v} merki={v ? 'Lítið þvag myndast' : 'Hnoðrinn síar blóðið'} />
const topp = (u: number, a: number, b: number, c: number, d: number) => S(u, a, b) * (1 - S(u, c, d))
export const Timinn = ({ v }: Senueigindi) => <Ferlar v={v} dagar={[[0.02, 'Byrjar'], [0.35, 'Vika'], [0.68, '2 vikur'], [0.97, '3 vikur']]} l={[{ f: (u) => 0.75 * topp(u, 0.02, 0.09, 0.18, 0.36), c: '#b08848', n: 'Niðurgangur' }, { f: (u) => 0.95 * topp(u, 0.26, 0.42, 0.55, 0.96), c: '#d05a68', n: 'HUS' }]} merki={['Niðurgangur, oft blóðugur', 'Nýrun bila um viku síðar'][v]} />
export const Fjoldinn = ({ v }: Senueigindi) => <Punktar key={v} n={100} b={12} lit={[10, 20][v]} c={['#e0b050', '#e07a68'][v]} merki={['Um 5 til 15 af 100', 'Meira en 20 af 100'][v]} />
export const Medferdin = ({ v }: Senueigindi) => v ? <Bakterian v={1} texti="Sýklalyf geta aukið hættuna" /> : <Hreinsun litur="#7ab88a" efni="Úrgangsefni" lykill={v} merki="Vélin hreinsar blóðið" />
export const Eftir = ({ v }: Senueigindi) => <Punktar key={v} n={100} b={12} lit={[28, 19, 4][v]} c={['#d07898', '#e0a050', '#e05a5a'][v]} merki={['28 af 100', '19 af 100', '4 af 100'][v]} />

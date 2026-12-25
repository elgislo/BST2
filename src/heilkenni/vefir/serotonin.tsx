import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferlar, Kroppur, Punktar, Taugamot, type Mot } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S } from '../Rammi'

const SER = '#e0a040', V5 = '#4a9ad0'
export const Taugamotin = ({ v }: Senueigindi) => <Taugamot m={v ? { magn: 1, ferja: 0.35, brot: 1, los: 1 } : { magn: 0.28, ferja: 0.8, brot: 1, los: 0.4 }} litur={SER} vidt={V5} efni="Serótónín" vidtaki="Viðtaki" lykill={v} merki={v ? 'Viðtakarnir fá aldrei hvíld' : 'Boðin koma og fara'} />
const LEID: [Mot, string][] = [
  [{ magn: 0.6, ferja: 0, brot: 1, los: 0.4, ferjulyf: 1 }, 'Ferjurnar eru lokaðar'],
  [{ magn: 0.55, ferja: 0.8, brot: 0, los: 0.6 }, 'Ekkert brotnar niður'],
  [{ magn: 0.75, ferja: 0.2, brot: 1, los: 1.6 }, 'Of mikið losnar'],
  [{ magn: 1, ferja: 0, brot: 0, los: 0.8, ferjulyf: 1 }, 'Tvær leiðir lokaðar í einu'],
]
export const Leidir = ({ v }: Senueigindi) => <Taugamot m={LEID[v][0]} litur={SER} vidt={V5} efni="Serótónín" vidtaki="Viðtaki" lykill={v} merki={LEID[v][1]} />
export const Merkin = ({ v }: Senueigindi) => <Kroppur a={[{ kippir: 1 }, { sviti: 1, kvid: 1, hiti: 0.25 }, { hofud: 1 }][v]} lykill={v} my={[-1.6, 0.6, 2.2][v]} merki={['Kippir, mest í fótum', 'Sviti, niðurgangur og hraður púls', 'Æsingur og ruglingur'][v]} />

/** Vöðvi sem vinnur án hvíldar og hitnar. v = 0 í hvíld, 1 kippist, 2 ofhitnar. */
export function Hitinn({ v }: Senueigindi) {
  const k = useMjukt([0, 0.55, 1][v], 0.9), vodvi = useRef<THREE.Group>(null), t = useRef(0), sula = useRef<THREE.Mesh>(null), litir = useRef([new THREE.Color('#8a3a38'), new THREE.Color('#e05a28')]), efni = useRef<(THREE.MeshPhysicalMaterial | null)[]>([])
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); const q = Math.min(1, k.current * 1.8) * (0.5 + 0.5 * Math.sin(t.current * 22)) * (Math.sin(t.current * 2.3) > -0.4 ? 1 : 0.2)
    vodvi.current?.scale.set(1 + 0.12 * q, 1 - 0.1 * q, 1 + 0.12 * q)
    efni.current.forEach((e) => { if (e) { e.color.copy(litir.current[0]).lerp(litir.current[1], k.current); e.emissive.copy(litir.current[1]); e.emissiveIntensity = 0.3 * k.current * k.current } })
    if (sula.current) { const h = 0.7 + 2.3 * k.current; sula.current.scale.y = h; sula.current.position.y = -1.35 + h / 2 }
  })
  return <Rammi y={0.3} snu={[0.08, -0.15, 0]}>
    <group ref={vodvi} position={[-1.1, 0.1, 0]} rotation={[0, 0, 0.12]}>{Array.from({ length: 19 }, (_, i) => { const a = i * 2.4, r = 0.17 * Math.sqrt(i); return <mesh key={i} position={[Math.cos(a) * r, 0, Math.sin(a) * r]} scale={[1, 1 - r * 0.35, 1]} raycast={() => null}><capsuleGeometry args={[0.17, 3, 10, 18]} /><meshPhysicalMaterial ref={(e) => { efni.current[i] = e }} roughness={0.6} envMapIntensity={0.3} /></mesh> })}</group>
    <Agnir n={40} litur="#e08038" ljos={0.3} gegn={0.7} r={0.07} f={(i, tt, o) => { if (slembi(i, 21) > k.current) return false; const u = (slembi(i, 22) + tt * 0.35) % 1, a = slembi(i, 23) * 6.283, r = 0.9 + u * 0.9; o.position.set(-1.1 + Math.cos(a) * r, (slembi(i, 24) - 0.5) * 2.6 + u * 0.9, Math.sin(a) * r); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 3)) }} />
    <group position={[2.1, 0, 0]}>
      <mesh position={[0, 0.3, 0]} renderOrder={5} raycast={() => null}><capsuleGeometry args={[0.24, 3.1, 14, 32]} /><meshPhysicalMaterial color="#cfe0ff" transparent opacity={0.16} depthWrite={false} roughness={0.2} /></mesh>
      <mesh position={[0, -1.6, 0]} raycast={() => null}><sphereGeometry args={[0.4, 36, 28]} /><Mott c="#c03a30" /></mesh><mesh ref={sula} raycast={() => null}><cylinderGeometry args={[0.13, 0.13, 1, 28]} /><Mott c="#c03a30" /></mesh>
      {Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[0.32, -0.8 + i * 0.5, 0]} raycast={() => null}><boxGeometry args={[0.18, 0.03, 0.03]} /><Mott c="#a098c0" /></mesh>)}
    </group>
    <Merki key={v} position={[0, -2.75, 0]} texti={['Vöðvi í hvíld', 'Stöðug vinna býr til hita', 'Líkaminn ofhitnar'][v]} flokkur="fremst" />
  </Rammi>
}
const topp = (u: number, a: number, b: number, c: number, d: number) => S(u, a, b) * (1 - S(u, c, d))
/** Tímalína beggja: serótónín á klukkustundum, sefunarlyf á dögum. */
export const TIMAR = [{ f: (u: number) => 0.9 * topp(u, 0.04, 0.08, 0.1, 0.17), c: SER, n: 'Serótónín' }, { f: (u: number) => 0.8 * topp(u, 0.2, 0.42, 0.55, 0.98), c: '#8a7ad8', n: 'Sefunar' }]
export const DAGAR: [number, string][] = [[0.04, 'Lyf tekið'], [0.33, 'Vika'], [0.62, '2 vikur'], [0.92, '3 vikur']]
export const Timinn = ({ v }: Senueigindi) => <Ferlar l={TIMAR} v={v} dagar={DAGAR} merki={['Kemur og fer á um sólarhring', 'Kemur hægt og varir lengi'][v]} />
const MED: [Mot, string][] = [[{ magn: 0.3, ferja: 0.8, brot: 1, los: 0.3 }, 'Lyfin fara úr líkamanum'], [{ magn: 1, ferja: 0, brot: 0, los: 0.8, ferjulyf: 1, tappar: 1 }, 'Viðtakarnir eru varðir']]
export const Medferdin = ({ v }: Senueigindi) => v === 1 ? <Kroppur a={{ hiti: 0.12, kippir: 0.12 }} lykill={v} my={0} merki="Kaldara og rólegra" /> : <Taugamot m={MED[v ? 1 : 0][0]} litur={SER} vidt={V5} efni="Serótónín" vidtaki="Viðtaki" lykill={v} merki={MED[v ? 1 : 0][1]} />
export const Fjoldinn = (_: Senueigindi) => <Punktar n={1000} b={40} lit={2} c="#ff8a5a" merki="1 til 2 af 1000 á ári" />

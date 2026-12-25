import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferlar, Glerheili, Kroppur, Punktar, Taugamot, Undir, type Mot } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'
import { DAGAR, TIMAR } from './serotonin'

const DOP = '#4aa8a0', VD = '#8a7ad8'
const MOT: [Mot, string][] = [[{ magn: 0.35, ferja: 0.7, brot: 1, los: 0.5 }, 'Dópamín nær til viðtakanna'], [{ magn: 0.4, ferja: 0.7, brot: 1, los: 0.5, tappar: 1 }, 'Lyfið lokar viðtökunum'], [{ magn: 0.03, ferja: 0.3, brot: 1, los: 0.05 }, 'Of lítið dópamín']]
export const Dopamin = ({ v }: Senueigindi) => <Taugamot m={MOT[v][0]} litur={DOP} vidt={VD} efni="Dópamín" vidtaki="D2-viðtaki" lykill={v} merki={MOT[v][1]} />
export const Stadirnir = ({ v }: Senueigindi) => <group><Glerheili ljos={{ djupkjarnar: [v === 0 ? 1 : 0.1, '#e0903a'], undirstuka: [v === 1 ? 1 : 0.1, '#e0503a'] }} /><Undir k={v} texti={['Djúpkjarnar stýra vöðvaspennu', 'Undirstúkan stýrir hita'][v]} /></group>
export const Merkin = ({ v }: Senueigindi) => <Kroppur a={[{ stif: 1 }, { hiti: 1 }, { hofud: 1 }, { sviti: 1, hiti: 0.2 }][v]} lykill={v} my={[-0.6, 0.8, 2.2, 1.4][v]} merki={['Stífir vöðvar', 'Hár hiti', 'Sljóleiki', 'Sviti og óstöðugur blóðþrýstingur'][v]} />

/* ---------- Vöðvinn lekur ---------- */
const AED: P3[] = [[-0.6, -1.2, 0], [0.4, -1.25, 0.1], [1.2, -0.7, 0.1], [1.75, 0.1, 0], [2.4, 0.6, 0]], AEDN = slanga(AED, 0.24), AF = new THREE.CatmullRomCurve3(AED.map((p) => new THREE.Vector3(...p)))
/** Nýra sem baunarlaga hnöttur. */
const NYRA = (() => { const g = new THREE.SphereGeometry(0.85, 48, 36), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x * 0.72 + 0.32 * Math.exp(-y * y * 5) * (x < 0 ? 1 : 0.25), y * 1.25, z * 0.6) } g.computeVertexNormals(); return g })()
/** v = 0: stífur vöðvi. v = 1: hann lekur í blóðið. v = 2: rauða próteinið safnast fyrir í nýranu. */
export function Vodvinn({ v }: Senueigindi) {
  const lek = useMjukt(v ? 1 : 0, 0.9), ny = useMjukt(v === 2 ? 1 : 0, 0.7), vo = useRef<THREE.Group>(null), e = useRef<THREE.MeshPhysicalMaterial>(null), a = useMemo(() => new THREE.Color('#8a4a48'), []), b = useMemo(() => new THREE.Color('#5a2420'), [])
  useFrame(({ clock }) => { vo.current?.scale.set(1.06 + 0.01 * Math.sin(clock.elapsedTime * 14), 0.94, 1.06); e.current?.color.copy(a).lerp(b, ny.current) })
  return <Rammi y={0.35} snu={[0.08, -0.12, 0]}>
    <group position={[-1.5, 0.55, 0]} rotation={[0, 0, -1.25]}><group ref={vo}>{Array.from({ length: 16 }, (_, i) => { const w = i * 2.4, r = 0.16 * Math.sqrt(i); return <mesh key={i} position={[Math.cos(w) * r, 0, Math.sin(w) * r]} scale={[1, 1 - r * 0.4, 1]} raycast={() => null}><capsuleGeometry args={[0.16, 2.7, 10, 18]} /><Mott c={i % 2 ? '#a03c38' : '#b04a42'} /></mesh> })}</group></group>
    <mesh geometry={AEDN} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#b03a44" transparent opacity={0.35} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} /></mesh>
    <mesh geometry={NYRA} position={[2.75, 0.75, 0]} rotation={[0, 0, 0.1]} raycast={() => null}><meshPhysicalMaterial ref={e} roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
    <Agnir n={48} litur="#d8604a" ljos={0.22} r={0.085} f={(i, t, o) => {
      if (slembi(i, 31) > lek.current) return false; const u = (slembi(i, 32) + t * 0.11) % 1
      if (u < 0.35) { const q = u / 0.35, x = -2.5 + slembi(i, 33) * 2.2; AF.getPoint(0.02, o.position); o.position.set(x + (o.position.x - x) * q * q, 0.55 + (x + 1.5) * 0.3 - 1.75 * q - (x + 1.5) * 0.3 * q, 0.6 * (1 - q)) } else { AF.getPoint((u - 0.35) / 0.65, o.position); o.position.x += (slembi(i, 34) - 0.5) * 0.24; o.position.y += (slembi(i, 35) - 0.5) * 0.24 }
      o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9))
    }} />
    <Agnir n={22} litur="#d8604a" ljos={0.22} r={0.09} f={(i, t, o) => { const s = S(ny.current, slembi(i, 36) * 0.6, slembi(i, 36) * 0.6 + 0.35); if (s < 0.03) return false; o.position.set(2.75 + (slembi(i, 37) - 0.4) * 0.7, 0.75 + (slembi(i, 38) - 0.5) * 1.3, 0.52 + 0.02 * Math.sin(t * 2 + i)); o.scale.setScalar(s) }} />
    <Merki position={[-2.4, 1.95, 0]} texti="Vöðvi" flokkur="daufur" /><Merki position={[0.7, -1.65, 0]} texti="Blóð" flokkur="daufur" /><Merki position={[2.75, 2.1, 0]} texti="Nýra" flokkur="daufur" />
    <Merki key={v} position={[0, -2.65, 0]} texti={['Vöðvinn slakar aldrei á', 'Frumur brotna og leka', 'Nýrun geta skemmst'][v]} flokkur="fremst" />
  </Rammi>
}
export const Timinn = ({ v }: Senueigindi) => <Ferlar l={[TIMAR[1], TIMAR[0]]} v={v} dagar={DAGAR} merki={['Kemur hægt og varir lengi', 'Kemur og fer á um sólarhring'][v]} />
export const Medferdin = ({ v }: Senueigindi) => v === 1 ? <Kroppur a={{ hiti: 0.12, stif: 0.15 }} lykill={v} my={0} merki="Hitinn lækkar" /> : <Taugamot m={v ? { magn: 0.95, ferja: 0.5, brot: 1, los: 0.8, tappar: 0.35 } : { magn: 0.4, ferja: 0.7, brot: 1, los: 0.5 }} litur={DOP} vidt={VD} efni="Dópamín" vidtaki="D2-viðtaki" lykill={v} merki={v ? 'Meiri dópamínboð' : 'Viðtakarnir losna hægt'} />
export const Fjoldinn = ({ v }: Senueigindi) => v ? <Punktar n={100} b={12} lit={8} c="#ff8a8a" merki="Um 8 af 100 birtum tilvikum" /> : <Punktar n={1000} b={40} lit={8} c="#a89af0" merki="2 til 14 af 1000" />

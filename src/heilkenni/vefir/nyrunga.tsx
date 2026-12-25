import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Rammi } from '../Rammi'
import { Hnodri, PROT, Siuveggur, VATN } from '../Sia'

export const Sian = ({ v }: Senueigindi) => <Siuveggur a={v ? { flatt: 1, lek: 1 } : {}} lykill={v} merki={v ? 'Fæturnir fletjast út og prótein sleppur' : 'Vatn fer í gegn en prótein ekki'} />

/** Háræð í vef. prot: albúmín í blóðinu. bolgi: vatn í vefnum. fita: fitukúlur í blóði. salt: nýrun bæta vatni á æðina. */
function Haraed({ prot, bolgi, fita = 0, salt = 0, merki, lykill }: { prot: number; bolgi: number; fita?: number; salt?: number; merki: string; lykill: string }) {
  const p = useMjukt(prot, 0.9), b = useMjukt(bolgi, 0.7), f = useMjukt(fita, 1), s = useMjukt(salt, 1), vokvi = useRef<THREE.Mesh>(null)
  useFrame(() => { vokvi.current?.scale.set(3.5, 1.35 + 0.75 * b.current, 1.1); if (vokvi.current) (vokvi.current.material as THREE.MeshPhysicalMaterial).opacity = 0.05 + 0.2 * b.current })
  return <Rammi y={0.35} snu={[0.12, -0.2, 0]}>
    <mesh ref={vokvi} renderOrder={6} raycast={() => null}><sphereGeometry args={[1, 56, 40]} /><meshPhysicalMaterial color={VATN} transparent opacity={0.05} depthWrite={false} /></mesh>
    <Agnir n={26} litur="#b07a70" ljos={0.03} f={(i, t, o) => { const h = i % 2 ? 1 : -1, j = Math.floor(i / 2), r = Math.floor(j / 7); o.position.set(-2.7 + (j % 7) * 0.9 + r * 0.42, h * (1.02 + r * 0.48 + b.current * (0.3 + r * 0.36)), -0.3 * r + 0.02 * Math.sin(t + i)); o.scale.set(0.42, 0.21, 0.4) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    <mesh rotation={[0, 0, Math.PI / 2]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[0.66, 0.66, 7, 48, 1, true]} /><meshPhysicalMaterial color="#b04a50" transparent opacity={0.3} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} /></mesh>
    <Agnir n={54} litur={PROT} ljos={0.15} f={(i, t, o) => { if (slembi(i, 81) > p.current) return false; const u = (slembi(i, 82) + t * 0.06) % 1, w = slembi(i, 83) * 6.283, r = 0.5 * Math.sqrt(slembi(i, 84)); o.position.set(-3.5 + u * 7, Math.cos(w) * r, Math.sin(w) * r); o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }}><capsuleGeometry args={[0.085, 0.14, 8, 14]} /></Agnir>
    <Agnir n={16} litur="#d8b850" ljos={0.12} r={0.19} f={(i, t, o) => { if (slembi(i, 85) > f.current) return false; const u = (i / 16 + t * 0.06) % 1; o.position.set(-3.5 + u * 7, 0.38 * Math.sin(i * 2.4), 0.36 * Math.cos(i * 2.4)); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
    {/* Vatn: fer út og oftast inn aftur */}
    <Agnir n={80} litur={VATN} ljos={0.3} r={0.055} f={(i, t, o) => { const u = (slembi(i, 86) + t * 0.14) % 1, h = i % 2 ? 1 : -1, x = -3 + slembi(i, 87) * 5.6, ut = slembi(i, 88) < 0.25 + 0.75 * b.current; const y = ut ? 0.2 + u * (1.2 + 0.7 * b.current) : 0.2 + 0.85 * Math.sin(u * Math.PI); o.position.set(x + u * 0.6, h * y, 0.7 * (slembi(i, 89) - 0.2)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Agnir n={30} litur={VATN} ljos={0.35} r={0.08} f={(i, t, o) => { if (slembi(i, 90) > s.current) return false; const u = (i / 30 + t * 0.12) % 1; o.position.set(-3.6 + u * 5.5, 0.4 * Math.sin(i * 3) * (1 - 0.3 * u), 0.5 * Math.cos(i * 3)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
    <Merki position={[-2.75, -0.02, 0.8]} texti="Háræð" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Merkin = ({ v }: Senueigindi) => v === 0 ? <Hnodri a={{ lek: 1 }} lykill={v} merki="Prótein í þvaginu" /> : <Haraed prot={v === 3 ? 0.25 : 0.2} bolgi={v === 2 ? 1 : 0.25} fita={v === 3 ? 1 : 0} lykill={'m' + v} merki={['', 'Lítið albúmín í blóðinu', 'Vatn safnast í vefina', 'Fita eykst í blóðinu'][v]} />
export const Bjugurinn = ({ v }: Senueigindi) => <Haraed prot={v ? 0.2 : 1} bolgi={[0, 0.75, 1][v]} salt={v === 2 ? 1 : 0} lykill={'b' + v} merki={['Albúmín heldur vatninu í æðinni', 'Vatnið lekur út í vefina', 'Nýrun halda í salt og vatn'][v]} />
export const Hverjir = ({ v }: Senueigindi) => <Punktar key={v} n={100} b={12} lit={[5, 40][v]} c={['#e0b050', '#d07898'][v]} merki={['Börn: um 5 af 100', 'Fullorðin: um 40 af 100'][v]} />
export const Medferdin = ({ v }: Senueigindi) => <Siuveggur a={v ? { flatt: 0.8, lek: 0.7 } : { flatt: 0.02, lek: 0.02 }} lykill={v} merki={v ? 'Lekinn getur komið aftur' : 'Fæturnir rísa á ný'} />

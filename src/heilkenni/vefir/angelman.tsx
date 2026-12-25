import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Merking, type Genastada } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { useSima } from '../Litningar'

/* ---------- Genin ---------- */
const M = { fra: 'm', pw: 'merkt', ube: 'virkt' } as const, F = { fra: 'f', pw: 'virkt', ube: 'merkt' } as const, EKKERT = { fra: 'm', pw: 'vantar', ube: 'vantar' } as const
const GEN: Genastada[] = [
  { s: [M, { fra: 'f', pw: 'virkt', ube: 'virkt' }], merki: 'Bæði eintök af UBE3A eru lesin' },
  { s: [M, F], merki: 'Aðeins eintak móður er lesið' },
  { s: [EKKERT, F], merki: 'UBE3A er hvergi lesið' },
], LEID: Genastada[] = [
  { s: [EKKERT, F], merki: 'Bút vantar frá móður' },
  { s: [{ fra: 'm', pw: 'merkt', ube: 'bilad' }, F], merki: 'Villa í eintaki móður' },
  { s: [{ ...F }, F], merki: 'Báðir litningar frá föður' },
], LYF: Genastada[] = [
  { s: [EKKERT, F], merki: 'Eintak föður er heilt en þaggað' },
  { s: [EKKERT, { fra: 'f', pw: 'virkt', ube: 'virkt' }], lyf: 1, merki: 'Lyfið klippir RNA og genið vaknar' },
]
export const Genin = ({ v }: Senueigindi) => <Merking g={GEN[v]} />
export const Leidir = ({ v }: Senueigindi) => <Merking g={LEID[v]} />
export const Lyfin = ({ v }: Senueigindi) => <Merking g={LYF[v]} />

/* ---------- Tiltektin ---------- */
/** UBE3A festir úbíkvitín á prótein og tætarinn eyðir þeim. v = 1: ekkert UBE3A og próteinin safnast upp. */
export function Tiltekt({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v ? 0 : 1, 1.4), ens = useRef<THREE.Group>(null), taet = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (ens.current) { ens.current.scale.setScalar(Math.max(0.01, k.current)); ens.current.rotation.z = 0.12 * Math.sin(t * 2.4) } if (taet.current) taet.current.rotation.x += 0.012 * k.current })
  /** Leið próteins: inn frá vinstri, að UBE3A í miðju og í tætarann. */
  const leid = (i: number, t: number, o: THREE.Vector3) => { const u = (i / 14 + t * 0.075) % 1; o.set(-3.6 + 6.6 * u, 0.55 * Math.sin(i * 2.1) * (1 - THREE.MathUtils.smoothstep(u, 0.2, 0.45)) + 0.1 * Math.sin(t * 2 + i), 0.15); return u }
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.15, 0]} scale={sima ? 0.45 : 0.96}>
    {/* Prótein á leið í tætarann */}
    <Agnir n={14} litur="#6fb0e8" ljos={0.08} f={(i, t, o) => { if (k.current < 0.05) return false; const u = leid(i, t, o.position); o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(k.current * Math.min(1, u * 9, (1 - u) * 7)) }}><icosahedronGeometry args={[0.3, 2]} /></Agnir>
    <Agnir n={56} litur="#8ae06a" ljos={0.3} r={0.075} f={(i, t, o) => { if (k.current < 0.05) return false; const u = leid(i >> 2, t, o.position), s = THREE.MathUtils.smoothstep(u, 0.42 + (i % 4) * 0.02, 0.47 + (i % 4) * 0.02); if (s < 0.03) return false; o.position.y += 0.34 + (i % 4) * 0.13; o.scale.setScalar(k.current * s * Math.min(1, (1 - u) * 7)) }} />
    {/* Prótein sem safnast upp án UBE3A */}
    <Agnir n={64} litur="#6fb0e8" ljos={0.06} f={(i, t, o) => { const s = 1 - k.current; if (s < 0.05) return false; const a = i * 2.4, r = Math.sqrt((i + 0.5) / 64); o.position.set(-0.8 + Math.cos(a) * r * 2.5 + 0.06 * Math.sin(t + i), Math.sin(a) * r * 1.65 + 0.06 * Math.cos(t * 1.2 + i), (slembi(i, 3) - 0.5) * 1.1); o.rotation.set(i, i * 2, t * 0.2); o.scale.setScalar(Math.min(1, Math.max(0, s * 2 - slembi(i, 5)))) }}><icosahedronGeometry args={[0.28, 2]} /></Agnir>
    <group ref={ens} position={[-0.55, -0.95, 0.1]}><mesh scale={[1, 0.8, 0.8]} raycast={() => null}><sphereGeometry args={[0.55, 40, 30]} /><meshPhysicalMaterial color="#9468e0" roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} /></mesh><mesh position={[0.4, 0.42, 0]} rotation={[0, 0, -0.5]} raycast={() => null}><capsuleGeometry args={[0.18, 0.4, 10, 24]} /><meshPhysicalMaterial color="#a878f0" roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} /></mesh>{!v && <Merki position={[0, -0.75, 0.3]} texti="UBE3A" flokkur="daufur" />}</group>
    {/* Tætarinn: fjórir hringir af einingum */}
    <group ref={taet} position={[2.75, 0, 0]}>{[-0.6, -0.2, 0.2, 0.6].flatMap((x, r) => Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2 + r * 0.2; return <mesh key={`${r}${i}`} position={[x, Math.cos(a) * 0.68, Math.sin(a) * 0.68]} raycast={() => null}><sphereGeometry args={[0.31, 24, 18]} /><meshPhysicalMaterial color={r % 3 ? '#b0604a' : '#8a4a3c'} roughness={0.65} clearcoat={0.2} envMapIntensity={0.3} /></mesh> }))}</group>
    <Merki position={[2.75, 1.4, 0]} texti="Próteasóm" flokkur="daufur" />
    <Merki key={v} position={[0, -2.35, 0.3]} texti={v ? 'Prótein safnast upp' : 'Merkt prótein eru tætt'} flokkur="fremst" />
  </group>
}

/* ---------- Heilaritið ---------- */
const HEILI = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'midheili', 'bru', 'maenukylfa'], NL = 420
/** Fjórar línur heilarits. v = 0: dæmigert. v = 1: hægar og háar bylgjur. v = 2: flog, allar línur kippast í takt. */
export function Heilarit({ v }: Senueigindi) {
  const sima = useSima(), h = useNet('heili'), b = useMjukt(v === 1 ? 1 : 0, 2), c = useMjukt(v === 2 ? 1 : 0, 2), e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b08aa8', roughness: 0.65, clearcoat: 0.2, envMapIntensity: 0.3, emissive: '#ffb84a', emissiveIntensity: 0 }), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; e.emissiveIntensity = 0.45 * c.current * Math.max(0, Math.sin(t * 9)) ** 2 })
  const bylgja = (l: number, x: number) => {
    const n = 0.05 * Math.sin(x * 9 + l * 2) + 0.045 * Math.sin(x * 15.3 + l * 5) + 0.03 * Math.sin(x * 23 + l), hag = 0.24 * Math.sin(x * 3.1 + l * 0.35) + 0.05 * Math.sin(x * 7 + l), q = ((x * 0.75) % 1 + 1) % 1, brod = q < 0.16 ? 0.38 * Math.sin((q / 0.16) * Math.PI) : -0.16 * Math.sin(((q - 0.16) / 0.84) * Math.PI)
    return n * (1 - b.current - c.current) + hag * b.current + brod * c.current
  }
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.15, 0]} scale={sima ? 0.46 : 0.98}>
    <group position={[0, 1.55, -0.3]} rotation={[0.1, -1.1, 0]} scale={2}><group position={[0, -7.02, 0.08]}>{HEILI.map((n) => <mesh key={n} geometry={h[n]} material={e} raycast={() => null} />)}</group></group>
    <Agnir n={NL * 4} litur="#8ae0c0" ljos={0.35} r={0.026} f={(i, t, o) => { const l = Math.floor(i / NL), u = (i % NL) / (NL - 1); o.position.set(-3.1 + 6.2 * u, -0.35 - l * 0.55 + bylgja(l, u * 6.2 + t * 1.3), 0.3) }}><sphereGeometry args={[0.03, 8, 6]} /></Agnir>
    <Merki key={v} position={[0, -2.75, 0]} texti={['Lágar og hraðar bylgjur', 'Háar og hægar bylgjur', 'Allur börkurinn kippist í takt'][v]} flokkur="fremst" />
  </group>
}

export const Hundradid = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[13, 68, 68, 72][v]} lit={['#ffc45a', '#7ad8b0', '#ff9ac0', '#8fb0ff'][v]} />

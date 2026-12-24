import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import ELV from '../../data/elvanse.json'
import { useTimi, useVef } from '../../sjukdomar/Senur'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Taugamot } from '../../taugar/Senur'
import { Ferja, Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi, Hlutaeigindi } from '../sena'
import { DOP, AMF, LYS } from '../efni/adhd'
import { Korn, X, Klukkuas } from './sameiginlegt/dagur'
import { lerp } from './sameiginlegt/grunnur'

/** Lísdexamfetamín. Ensím í rauðu blóðkorni rýfur tengið milli lýsíns og dexamfetamíns með vatni. */
export function Forlyfid({ lyf: klippt }: Senueigindi) {
  const T = useTimi(klippt), ly = useRef<THREE.Group>(null), am = useRef<THREE.Group>(null), en = useRef<THREE.Group>(null), br = useRef<THREE.Mesh>(null), oh = useRef<THREE.Mesh>(null), mjo = useThree((s) => s.size.width < 760), vatn = useRef<THREE.Mesh>(null), e = useVef({ a: '#5a9a8c', b: '#25564e', tid: 2.4, hryf: 0.05 })
  const { c, n, mid, q } = useMemo(() => { const [c, n] = ELV.tengi.map((p) => new THREE.Vector3(p[0], p[1], p[2])); return { c, n, mid: c.clone().lerp(n, 0.5), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n.clone().sub(c).normalize()) } }, [])
  useFrame(({ clock }) => {
    const t = T.current, u = klippt ? mjuk(1.5, 3.2, t) : 1 - mjuk(0, 1.2, t + (clock.elapsedTime < 2 ? 9 : 0)), k = clock.elapsedTime
    ly.current?.position.set(-1.1 * u, 0.4 * u + 0.12 * Math.sin(k), 0); am.current?.position.set(1.3 * u, -0.4 * u + 0.12 * Math.sin(k + u * 2), 0)
    if (ly.current) ly.current.rotation.x = 0.25 * u * Math.sin(k * 0.7)
    if (am.current) am.current.rotation.x = 0.3 * u * Math.sin(k * 0.6 + 1)
    if (br.current) { br.current.visible = u < 0.04; br.current.position.set(mid.x, mid.y + 0.12 * Math.sin(k), mid.z) }
    if (oh.current) oh.current.visible = klippt && t > 1.45
    if (vatn.current) { const w = klippt ? mjuk(0.5, 1.5, t) : 0; vatn.current.position.set(lerp(n.x + 1, n.x, w), lerp(n.y - 5, n.y, w), lerp(3, n.z, w)); vatn.current.scale.setScalar(klippt ? Math.min(1, t * 2) : 0.001) }
    if (en.current) { const a = klippt ? mjuk(0, 1.2, t) * (1 - mjuk(2.2, 3.6, t)) : 0, g = 0.32 - 0.2 * mjuk(1.1, 1.5, t); en.current.position.set(mid.x, mid.y + lerp(10.5, 3.05, a), mid.z); en.current.visible = a > 0.01; en.current.children[0].rotation.z = -g; en.current.children[1].rotation.z = g }
  })
  return <group position={[0.9, 0.1, 0]}>
    <group position={[0.4, 0.2, -3]}><Korn r={5} gegn={0.3} /></group>
    <group scale={mjo ? 0.47 : 0.6} position={mjo ? [-0.6, 0.5, 0] : [0, 0, 0]} rotation={[0.35, 0.1, 0.12]}>
      <group ref={ly}><Lyfjasameind m={ELV.lysin as Sameind} r={0.4} kol={LYS} /><mesh ref={vatn}><sphereGeometry args={[0.4, 20, 16]} /><meshPhysicalMaterial color="#ff4a4a" emissive="#ff4a4a" emissiveIntensity={0.35} roughness={0.35} /></mesh><mesh ref={oh} position={mid} quaternion={q}><cylinderGeometry args={[0.17, 0.17, c.distanceTo(n), 12]} /><meshPhysicalMaterial color={LYS} emissive={LYS} emissiveIntensity={0.25} /></mesh><Merki position={[-3.4, 1.6, 0]} texti="Lýsín, amínósýra" flokkur="daufur" /></group>
      <group ref={am}><Lyfjasameind m={ELV.amf as Sameind} r={0.4} kol={AMF} /><Merki position={[3.1, 2.1, 0]} texti={klippt ? 'Dexamfetamín, virkt' : 'Dexamfetamín, fast'} flokkur={klippt ? 'fremst' : 'daufur'} /></group>
      <mesh ref={br} quaternion={q}><cylinderGeometry args={[0.24, 0.24, c.distanceTo(n), 12]} /><meshPhysicalMaterial color="#fff" emissive="#ffffff" emissiveIntensity={0.7} /></mesh>
      <group ref={en}>{[-1, 1].map((s) => <group key={s}><mesh material={e} position={[s * 1.15, -0.4, 0]} scale={[1.15, 2.1, 1.2]} raycast={() => null}><sphereGeometry args={[1, 48, 36]} /></mesh></group>)}<mesh material={e} position={[0, 1.5, 0]} scale={[1.9, 1.3, 1.4]} raycast={() => null}><sphereGeometry args={[1, 48, 36]} /></mesh><Merki position={[0, 1.7, 1.5]} texti="Ensím" /></group>
      {!klippt && <Merki position={[mid.x, mid.y - 1.5, mid.z]} texti="Tengið sem er klippt" />}
    </group>
    <Merki position={[-3.4, -3, -2]} texti="Rautt blóðkorn" flokkur="daufur" />
  </group>
}
/** Taugamótin: boð kemur niður símann og ferjur sækja boðefnið aftur, nema lyfið snúi þeim við. */
export const Mot = ({ lyf, k }: Senueigindi) => <Taugamot litur={DOP} ahrif={1} brottnam="upptaka" hindrad={lyf} ofug keyrsla={k} />
export const Ferjan = ({ lyf }: Senueigindi) => <Ferja hver="dat" lyf={lyf} ofug litur={DOP} />

const bateman = (a: number, e: number) => { const m = Math.log(a / e) / (a - e), f = (t: number) => Math.exp(-e * t) - Math.exp(-a * t); return (t: number) => f(t) / f(m) }
const FOR = bateman(1.6, 0.5), VIRKT = bateman(0.6, 0.07)
/** Forlyf og virkt lyf í blóði. Lögun úr þekktum hámarkstíma og helmingunartíma, ekki mæligögn. */
export function Blodferill({ gildi: k }: Hlutaeigindi) {
  const Y = (v: number) => 92 - v * 76, d = (f: (t: number) => number) => Array.from({ length: 81 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 5).toFixed(1)},${Y(f(i / 5)).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 118" className="ferilgraf" role="img" aria-label="Forlyfið hækkar og hverfur á nokkrum tímum. Dexamfetamín nær hámarki eftir 3 til 5 tíma og lækkar hægt."><path className="as" d="M12 10V92H328" />{([[FOR, LYS], [VIRKT, AMF]] as const).map(([f, c]) => <g key={c}><path d={d(f)} fill="none" stroke={c} strokeWidth="3" /><circle cx={X(k)} cy={Y(f(k))} r="6" style={{ fill: c }} stroke="#1a0b12" strokeWidth="2" /></g>)}<text x="98" y="72" style={{ fill: LYS }}>Forlyf</text><text x="186" y="24" style={{ fill: AMF }}>Dexamfetamín</text><Klukkuas y={112} /></svg>
}

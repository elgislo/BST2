import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Medferdin } from '../../ofnaemi/Medferd'
import { Berklingur } from '../../ofnaemi/Leidir'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { lerp, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'
import { Kurfa } from './sameiginlegt/kurfa'

const LYF = '#ff5fa8', LEU = '#c88cff', ARA = '#f0c04a', PGE = '#6fdc9a', ASP = '#ff6a4a'

/** Mastfruma og berklingur úr kaflanum um ofnæmi. */
export function Berkja({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height)
  return <group position={sima ? [0, 0.35, 0] : [1, 0.15, 0]} scale={sima ? 0.92 : 0.88}><Medferdin val="leuko" med={lyf} /></group>
}

/* ---------- Aspirínastmi: arakídonsýra fer tvær leiðir. Aspirín lokar annarri og leukótríen taka yfir. ---------- */
const H = 2.75, COX: P3 = [-3.95, -0.2, 0], LOX: P3 = [-1.15, -0.2, 0], BK: P3 = [3, -0.25, 0], KB = 0.86, UPP: P3 = [-2.55, 2.1, 0.5]
const leid = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))
const VID = Array.from({ length: 9 }, (_, i) => 1.95 + (i / 8) * 2.4), VR = 2.62 * KB
export function Aspirin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), cox = useNet('mark-magnyl'), lox = useNet('mark-lox')
  const ec = useVef({ a: '#6f9ad8', b: '#2f4a8a', tid: 2.4, hryf: 0.03 }), el = useVef({ a: '#d8a05c', b: '#7a4a1e', tid: 2.4, hryf: 0.03 })
  const tilCox = useMemo(() => leid([UPP, [-3, 1.5, 0.8], [-3.9, 0.95, 0.9], [-4.1, 1.05, 1], [-3.2, 1.5, 1.1], [-1.9, 1.3, 1], [LOX[0], 0.2, 0.75]]), []), tilLox = useMemo(() => leid([UPP, [-2, 1.4, 0.8], [LOX[0], 0.2, 0.75]]), [])
  return <group position={sima ? [0.2, 0.4, 0] : [0.85, 0.1, 0]} scale={sima ? 0.47 : 0.77}>
    <group position={[-2.55, H, 0.3]} scale={0.8}><Fitulag w={6} d={1.3} /></group>
    <group position={COX} scale={0.5}><mesh geometry={cox.mark} material={ec} raycast={() => null} /><Skurdur g={cox.mark_flotur} litur="#c2d6f4" /></group>
    <mesh geometry={lox.mark} material={el} position={LOX} rotation={[0, 0, 0.35]} scale={0.8} raycast={() => null} />
    {/* Aspirín situr í COX-1 allan tímann */}
    <Agnir n={1} litur={ASP} ljos={0.3} f={(_, t, o) => { o.position.set(COX[0], COX[1] + 0.05, 1); o.rotation.set(0.5, t * 0.5, 0) }}><dodecahedronGeometry args={[0.27, 0]} /></Agnir>
    {/* Arakídonsýra losnar úr himnunni. Flest snýr frá COX-1 og endar hjá 5-LOX. */}
    <Agnir n={34} litur={ARA} ljos={0.45} f={(i, t, o) => { const u = (slembi(i, 1330) + t * 0.1) % 1; (i % 2 ? tilCox : tilLox).getPoint(u, o.position); o.position.x += 0.14 * Math.sin(t + i * 2); o.rotation.set(t * 0.7 + i, i, t * 0.4); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><capsuleGeometry args={[0.065, 0.24, 8, 14]} /></Agnir>
    {/* Örfáar PGE2 sleppa í gegn */}
    <Agnir n={3} litur={PGE} ljos={0.5} r={0.1} f={(i, t, o) => { const u = (i / 3 + t * 0.06) % 1; o.position.set(COX[0] + 0.2 + 1.1 * u, lerp(-1.1, -2.5, u), 0.7); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    {/* Leukótríen að vöðvanum. Með lyfinu eru viðtakarnir setnir og þau hrökkva frá. */}
    <Agnir n={64} litur={LEU} ljos={0.6} f={(i, t, o) => {
      const u = (slembi(i, 1331) + t * 0.13) % 1, a = VID[i % 9], R = VR + 0.12, x = BK[0] + Math.cos(a) * R, y = BK[1] + Math.sin(a) * R, k = mjuk(0, 0.72, u), hop = L.current * mjuk(0.72, 1, u)
      o.position.set(lerp(LOX[0] + 0.7, x, k) + Math.cos(a) * 1.1 * hop, lerp(LOX[1] + (slembi(i, 1332) - 0.5) * 0.9, y, k) + Math.sin(a) * 0.9 * hop, 0.7); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6))
    }}><octahedronGeometry args={[0.12]} /></Agnir>
    <Berklingur p={BK} k={KB} op={() => lerp(0.32, 0.8, L.current)} slim={() => lerp(0.85, 0.35, L.current)} />
    {/* CysLT1-viðtakar á vöðvanum og lyfið á þeim */}
    <Agnir n={9} litur="#8f7ad8" ljos={0.15} f={(i, _t, o) => { const a = VID[i]; o.position.set(BK[0] + Math.cos(a) * (VR - 0.12), BK[1] + Math.sin(a) * (VR - 0.12), 0.18); o.rotation.z = a - Math.PI / 2 }}><capsuleGeometry args={[0.13, 0.22, 10, 18]} /></Agnir>
    <Agnir n={9} litur={LYF} ljos={0.4} f={(i, t, o) => { const u = mjuk(i * 0.05, i * 0.05 + 0.5, L.current), a = VID[i], r = VR + 0.18 + (1 - u) * 1.6; if (u < 0.02) return false; o.position.set(BK[0] + Math.cos(a) * r, BK[1] + Math.sin(a) * r, 0.24); o.rotation.set((1 - u) * t, 0, a); o.scale.setScalar(Math.min(1, u * 2)) }}><capsuleGeometry args={[0.09, 0.16, 8, 16]} /></Agnir>
    <Merki position={[COX[0], COX[1] - 1.55, 0.6]} texti="COX-1 lokað" /><Merki position={[LOX[0], LOX[1] - 1.25, 0.6]} texti="5-LOX" />
    {!sima && <Merki position={[-2.55, H + 1, 0.4]} texti="Himna hvíts blóðkorns" flokkur="daufur" />}
    <Merki position={[BK[0], BK[1] + (sima ? 2.75 : 2.6), 0.4]} texti={lyf ? 'Berkjan er opnari' : 'Berkjan herpist'} flokkur="fremst" />
  </group>
}

/* Hámark eftir um 3 tíma, helmingunartími um 5 tímar. */
const MONT = (t: number) => 1.62 * (Math.exp((-Math.LN2 * t) / 4.9) - Math.exp(-0.62 * t))
export const Dagur = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={15.5} linur={[{ f: MONT, litur: LYF, nafn: 'Montelúkast í blóði' }]} lysing="Montelúkast nær hámarki eftir um þrjá tíma og helmingast svo á um fimm tímum" vinstri="8:00" haegri="23:30" />

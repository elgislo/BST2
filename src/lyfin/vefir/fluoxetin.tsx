import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Glas, type P3, Skurdur, lerp } from './sameiginlegt/grunnur'

/* ---------- Flúoxetín fjarar út ---------- */
const FT = Math.LN2 / 2.5, NT = Math.LN2 / 11, ET = Math.LN2 / 1.25
/** Hlutfall af upphafsmagni eftir d daga án lyfs. Norflúoxetín myndast áfram á meðan flúoxetín er til. */
const HALI: [string, string, string, (d: number) => number][] = [['Flúoxetín', '#ffd24a', 'Helmingast á 2 til 3 dögum', (d) => Math.exp(-FT * d)], ['Norflúoxetín', '#ff9d5c', 'Helmingast á um 11 dögum', (d) => (FT * Math.exp(-NT * d) - NT * Math.exp(-FT * d)) / (FT - NT)], ['Escítalópram', '#8fb8ff', 'Helmingast á um 30 klst.', (d) => Math.exp(-ET * d)]]
export function Halinn({ lyf }: { lyf: boolean }) {
  const sima = useThree((s) => s.size.width < s.size.height), T = useRef(0), sl = useRef(lyf), [dagur, setDagur] = useState(0), df = useRef(0)
  const d = () => (sl.current ? Math.min(35, Math.max(0, T.current - 1) * 2.8) : 0)
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); const n = Math.floor(d()); if (n !== df.current) { df.current = n; setDagur(n) } })
  return <group position={sima ? [0.45, 0.95, 0] : [0.85, -0.1, 0]} rotation={[0.08, -0.16, 0]} scale={sima ? 0.62 : 1}>
    {HALI.map(([n, c, u, f], k) => { const x = (k - 1) * (sima ? 2.5 : 2.35); return <group key={n} position={[x, 0, 0]}>
      <Glas c={c} ljos={0.12} magn={() => f(d())} />
      {!lyf && k !== 1 && <Agnir n={4} litur={c} ljos={0.12} f={(i, t, o) => { const v = (t * 0.35 + i / 4) % 1; o.position.set(0.12 * Math.sin(i * 2), 3.1 - v * 1.3, 0); o.scale.setScalar(Math.min(1, v * 6, (1 - v) * 6)) }}><icosahedronGeometry args={[0.12, 3]} /></Agnir>}
      <Merki position={[0, sima ? -2.65 : 2.35, 0]} texti={sima ? `${['Flúox.', 'Norflúox.', 'Escít.'][k]} ${Math.round(f(dagur) * 100)}%` : `${n}: ${Math.round(f(dagur) * 100)}%`} flokkur="fremst" />{!sima && <Merki position={[0, -2.35, 0]} texti={u} flokkur="daufur" />}
    </group> })}
    <Agnir n={7} litur="#ff9d5c" ljos={0.2} f={(i, t, o) => { const v = (t * 0.22 + i / 7) % 1, b = sima ? 2.5 : 2.35, m = HALI[0][3](d()); if (slembi(i, 197) > m * 1.1) return false; o.position.set(-b + b * v, 1.55 + 1.15 * Math.sin(v * Math.PI), 0.1); o.scale.setScalar(Math.min(1, v * 7, (1 - v) * 7)) }}><icosahedronGeometry args={[0.12, 3]} /></Agnir>
    <Merki position={sima ? [1.6, 2.65, 0] : [0, 3.05, 0]} texti={lyf ? (dagur ? `${dagur} dagar frá síðustu töku` : 'Síðasta takan') : 'Jafnvægi við daglega töku'} flokkur="daufur" />
  </group>
}
/* ---------- CYP2D6: ensímið sem mörg lyf deila ---------- */
const CYPV: P3 = [0, 0.224, 0.609]
export function Umferd({ lyf }: { lyf: boolean }) {
  const g = useNet('mark-cyp2d6'), L = useMjukt(lyf ? 1 : 0, 0.9), sima = useThree((s) => s.size.width < s.size.height)
  const e = useVef({ a: '#b98a5a', b: '#5d3c22', tid: 2.2, hryf: 0.03 }), heme = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e2483a', roughness: 0.35, clearcoat: 0.6, emissive: '#e2483a', emissiveIntensity: 0.25 }), [])
  const z = CYPV[2] + 0.22, komid = (i: number) => slembi(i, 192) < 0.92 * L.current
  return <group position={sima ? [0.4, 1, 0] : [0.9, 0.05, 0]} scale={sima ? 0.62 : 1}>
    <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#f0dcc2" /><mesh geometry={g.heme} material={heme} raycast={() => null} />
    {[0, 1].map((ut) => <Agnir key={ut} n={34} litur={ut ? '#8a94a8' : '#6fc8ff'} ljos={ut ? 0.1 : 0.35} f={(i, t, o) => {
      const u = (slembi(i, 190) + t * 0.075) % 1, bid = komid(i), k = mjuk(0, 0.46, u), a = slembi(i, 191) * 6.283, r = 0.3 + 1.05 * Math.sqrt(slembi(i, 193))
      if (ut ? bid || u < 0.5 : !bid && u >= 0.5) return false
      if (bid) { o.position.set(-3 + r * Math.cos(a) + 0.12 * Math.sin(t + i), 0.35 + r * 1.35 * Math.sin(a) + 0.12 * Math.cos(t * 0.9 + i), z + 0.5 * (slembi(i, 194) - 0.5)); o.scale.setScalar(1) }
      else if (!ut) { o.position.set(lerp(-4.2, CYPV[0], k), lerp(0.4 + 2.2 * (slembi(i, 195) - 0.5), CYPV[1], k), lerp(z + 0.3, z, k)); o.scale.setScalar(Math.min(1, u * 10)) }
      else { const w = mjuk(0.52, 1, u); o.position.set(lerp(CYPV[0], 3.6, w), lerp(CYPV[1], -0.6 + 2 * (slembi(i, 196) - 0.5), w), z + 0.3 * w); o.scale.setScalar(Math.min(1, (1 - u) * 9)) }
      o.rotation.set(t * 0.4 + i, i, 0)
    }}>{ut ? <octahedronGeometry args={[0.13, 0]} /> : <capsuleGeometry args={[0.085, 0.16, 8, 14]} />}</Agnir>)}
    <Agnir n={9} litur="#ffd24a" ljos={0.4} f={(i, t, o) => { const k = Math.min(1, Math.max(0, L.current * 1.6 - i * 0.08)); if (k < 0.02) return false; if (i === 0) { o.position.set(lerp(-3.4, CYPV[0], k), lerp(2, CYPV[1], k), z); o.rotation.set(0, 0, 0.7 + 0.05 * Math.sin(t * 2)); o.scale.setScalar(1.25) } else { const a = i * 0.78 + t * 0.1; o.position.set(-0.4 + 2.6 * Math.cos(a), 0.25 + 2.3 * Math.sin(a) , z + 0.7); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(k) } }}><capsuleGeometry args={[0.1, 0.26, 8, 16]} /></Agnir>
    <Merki position={[1, 0.75, 0.9]} hlid={70} texti="CYP2D6" flokkur="lina" />
    <Merki position={lyf ? [CYPV[0], CYPV[1], z + 0.2] : [-3, 1.5, z]} hlid={lyf ? 130 : undefined} texti={lyf ? 'Flúoxetín situr fast' : 'Annað lyf kemur inn'} flokkur={lyf ? 'lina fremst' : 'daufur'} />
    {lyf ? <Merki position={[-3, -1.6, z]} texti="Safnast upp" flokkur="daufur" /> : <Merki position={[2.7, -1.35, z]} texti="Niðurbrotsefni" flokkur="daufur" />}
  </group>
}

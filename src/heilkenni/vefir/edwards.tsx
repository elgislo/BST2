import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Sulur } from '../Erfdamerking'
import { Hundrad } from '../Kynlitningar'
import { Settid, Skipting, type Sett } from '../Litningar'
import { Rammi, S } from '../Rammi'
export { Hjartad } from './down'

const GULT = '#e8b070', BLATT = '#7a9ad8'
const SETT: Sett[] = [
  { par: 18, kyn: [23, 23], auka: 18, merki: 'Þrjú eintök af 18', undir: '47 litningar' },
  { par: 13, kyn: [23, 23], auka: 13, merki: 'Þrjú eintök af 13', undir: '47 litningar' },
  { par: 18, kyn: [23, 23], auka: 18, hluti: 'blanda', merki: 'Aðeins í sumum frumum', undir: 'Sumar frumur 46, aðrar 47' },
]
export const Litningarnir = ({ v }: Senueigindi) => <Settid s={SETT[v]} />
export const Skiptingin = ({ v }: Senueigindi) => <Skipting v={v} nr={18} />

/* Hlutfall barna á lífi: fæðing, fjögurra vikna, eins árs og tíu ára. Fyrri talan er þrístæða 18. */
export const Lifun = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[100, 38, 13, 8][v]} lit={GULT} />
export const Gerdirnar = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Allar frumur', h: v ? 0.049 : 0.066, c: BLATT }, { n: 'Sumar frumur', h: v ? 0.25 : 0.438, c: GULT }]} merki={v ? 'Þrístæða 13: 5 og 25 af 100' : 'Þrístæða 18: 7 og 44 af 100'} />
export const Fjoldinn = ({ v }: Senueigindi) => <Punktarnir v={v} />
/** Þúsund punktar þar sem einn lýsir. */
function Punktarnir({ v }: { v: number }) {
  const gra = useMemo(() => new THREE.Color('#5a5478'), []), ljos = useMemo(() => new THREE.Color(v ? GULT : BLATT), [v]), k = 0.15
  return <Rammi y={0.35} snu={[0, -0.12, 0]}><Agnir n={1000} litur="#fff" r={k * 0.36} lita={(i, c) => { c.copy(i === 612 ? ljos : gra) }} f={(i, t, o) => { o.position.set((i % 40 - 19.5) * k, (12 - Math.floor(i / 40)) * k, i === 612 ? 0.12 : 0); if (i === 612) o.scale.setScalar(2 + 0.2 * Math.sin(t * 3)) }} />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Edwards: 1 af 6.000 til 8.000' : 'Um 1 af 2.500 þungunum'} flokkur="fremst" /></Rammi>
}

/* ---------- Fjölskyldan ---------- */
/** Mannsmynd án andlits og kyneinkenna, rennd í einu lagi. Fætur eru í núlli og hæðin er um 1. */
const MYND = (() => { const p = [[0.001, 0], [0.13, 0], [0.145, 0.05], [0.12, 0.3], [0.15, 0.52], [0.155, 0.62], [0.11, 0.7], [0.05, 0.735], [0.05, 0.76], [0.1, 0.81], [0.115, 0.87], [0.1, 0.94], [0.055, 0.985], [0.001, 1]]; return new THREE.LatheGeometry(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(80).map((q) => new THREE.Vector2(Math.max(0.001, q.x), q.y)), 40) })()
/** Tveir fullorðnir standa hjá litlu barni. */
export function Fjolskyldan({ v }: Senueigindi) {
  const k = useMjukt(v, 1.2), barn = useRef<THREE.Mesh>(null), A = useRef<(THREE.Mesh | null)[]>([])
  const hjarta = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, -0.5); s.bezierCurveTo(-0.75, 0.05, -0.5, 0.6, 0, 0.25); s.bezierCurveTo(0.5, 0.6, 0.75, 0.05, 0, -0.5); return new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 5, curveSegments: 24 }) }, [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (barn.current) { const s = 1.1 + 0.25 * S(k.current, 0, 1); barn.current.scale.set(s * 1.35, s, s * 1.35); barn.current.position.y = -1.75 + 0.012 * (1 + Math.sin(t * 2)); barn.current.rotation.z = 0.04 * Math.sin(t * 1.3) } A.current.forEach((m, i) => { if (m) m.rotation.z = (i ? 0.1 : -0.1) + 0.012 * Math.sin(t * 0.8 + i) }) })
  return <Rammi y={0.35} snu={[0.08, -0.15, 0]}>
    {[-1.35, 1.35].map((x, i) => <mesh key={x} ref={(m) => { A.current[i] = m }} geometry={MYND} position={[x * 0.85, -1.75, -0.1]} scale={i ? 3.6 : 3.35} raycast={() => null}><meshStandardMaterial color={i ? '#8a78a8' : '#a07a90'} roughness={0.9} envMapIntensity={0.3} /></mesh>)}
    <mesh ref={barn} geometry={MYND} position={[0, -1.75, 0.35]} scale={1.1} raycast={() => null}><meshStandardMaterial color={GULT} emissive={GULT} emissiveIntensity={0.25} roughness={0.85} envMapIntensity={0.3} /></mesh>
    <mesh position={[0, -1.78, 0]} rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}><circleGeometry args={[2.7, 72]} /><meshStandardMaterial color="#3a3254" roughness={0.95} envMapIntensity={0.2} /></mesh>
    <Agnir n={14} litur="#d8707a" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 211) + t * 0.07) % 1, w = (slembi(i, 212) - 0.5) * 2.2; o.position.set(w * (0.3 + 0.7 * u) + 0.1 * Math.sin(t + i), -0.5 + 2.9 * u, 0.5); o.rotation.y = 0.6 * Math.sin(t + i); o.scale.setScalar((0.12 + 0.09 * slembi(i, 213)) * Math.min(1, u * 6, (1 - u) * 4)) }}><primitive object={hjarta} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.6, 0]} texti={['Tími saman og góð líðan', 'Aðgerð getur lengt lífið'][v]} flokkur="fremst" />
  </Rammi>
}

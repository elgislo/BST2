import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S } from '../Rammi'
import { FRUMA } from './wiskottaldrich'

const LIT = ['#e0b050', '#a8987c', '#d86068', '#e89050', '#70a8d8'], NOFN = ['Mitti', 'Blóðsykur', 'Blóðþrýstingur', 'Þríglýseríð', 'HDL'], FITA = '#e0c060', INS = '#5aa0e0'

/* ---------- Fimm merki ---------- */
/** Fimm mælar í boga. Þrír eða fleiri kveikja á hringnum. */
export function Fimm({ v }: Senueigindi) {
  const n = [1, 2, 3][v], hr = useMjukt(n > 2 ? 1 : 0, 1.2), kv = [useMjukt(1, 1), useMjukt(n > 1 ? 1 : 0, 1.4), useMjukt(n > 2 ? 1 : 0, 1.4)], e = useRef<THREE.MeshPhysicalMaterial>(null), efni = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]), kul = useRef<(THREE.Mesh | null)[]>([]), grar = useMemo(() => new THREE.Color('#4a4668'), []), L = useMemo(() => LIT.map((x) => new THREE.Color(x)), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (e.current) { e.current.emissiveIntensity = 0.5 * hr.current * (0.75 + 0.25 * Math.sin(t * 3)); e.current.color.set('#4a4668').lerp(new THREE.Color('#e08050'), hr.current) } efni.current.forEach((m, i) => { const s = i < 3 ? kv[i].current : 0; if (m) { m.color.copy(grar).lerp(L[i], s); m.emissive.copy(L[i]); m.emissiveIntensity = 0.12 * s } kul.current[i]?.scale.setScalar(0.42 + 0.16 * s + 0.012 * s * Math.sin(t * 2.4 + i)) }) })
  return <Rammi y={0.35} snu={[0.1, -0.14, 0]}>
    <mesh raycast={() => null}><torusGeometry args={[1.62, 0.07, 18, 120]} /><meshPhysicalMaterial ref={e} color="#4a4668" emissive="#e08050" emissiveIntensity={0} roughness={0.5} envMapIntensity={0.3} /></mesh>
    {NOFN.map((q, i) => { const h = Math.PI / 2 - (i * Math.PI * 2) / 5, x = Math.cos(h) * 1.62, y = Math.sin(h) * 1.62; return <group key={q}><mesh ref={(m) => { kul.current[i] = m }} position={[x, y, 0]} raycast={() => null}><sphereGeometry args={[1, 48, 36]} /><meshPhysicalMaterial ref={(m) => { efni.current[i] = m }} color="#4a4668" roughness={0.5} clearcoat={0.3} envMapIntensity={0.3} /></mesh><Merki position={[x, i ? y - 0.8 : y + 0.72, 0.3]} texti={q} flokkur="daufur" /></group> })}
    <Merki key={v} position={[0, -2.95, 0]} texti={['Eitt merki af fimm', 'Tvö merki af fimm', 'Þrjú af fimm: efnaskiptavilla'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Þversnið af kvið ---------- */
export function Kvidurinn({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), ytri = useRef<THREE.Group>(null), innri = useRef<THREE.Group>(null)
  const thorm = useMemo(() => Array.from({ length: 9 }, (_, i) => { const h = i * 2.4, r = 0.95 * Math.sqrt((i + 0.4) / 9); return [Math.cos(h) * r * 1.25, 0.25 + Math.sin(h) * r * 0.75] as const }), [])
  const vidd = () => 1 + 0.16 * k.current
  useFrame(() => { ytri.current?.scale.set(vidd(), 1 + 0.24 * k.current, 1); innri.current?.scale.set(vidd(), 1 + 0.24 * k.current, 1) })
  return <Rammi y={0.35} snu={[-0.3, -0.25, 0]}>
    <group ref={ytri}><mesh scale={[1, 0.74, 1]} raycast={() => null}><torusGeometry args={[2.35, 0.2, 24, 120]} /><Mott c="#d8b860" /></mesh><mesh scale={[1, 0.74, 1]} raycast={() => null}><torusGeometry args={[2.56, 0.05, 14, 120]} /><Mott c="#b88a78" /></mesh></group>
    <group ref={innri}><mesh scale={[1, 0.72, 1]} raycast={() => null}><torusGeometry args={[2.06, 0.1, 18, 120]} /><Mott c="#9a4a50" /></mesh></group>
    <mesh position={[0, -0.98, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><cylinderGeometry args={[0.36, 0.36, 0.55, 40]} /><Mott c="#c8bca0" /></mesh>
    <Agnir n={9} litur="#c08078" ljos={0.03} f={(i, t, o) => { const p = thorm[i], g = 1 + 0.16 * k.current; o.position.set(p[0] * g, p[1] * g + 0.01 * Math.sin(t + i), 0); o.rotation.x = Math.PI / 2; o.scale.setScalar(1) }}><capsuleGeometry args={[0.2, 0.22, 14, 28]} /></Agnir>
    {/* Fitufrumur á milli líffæranna */}
    <Agnir n={95} litur={FITA} ljos={0.08} f={(i, t, o) => { const s = S(k.current * 1.05 + 0.12 - slembi(i, 781), 0, 0.12); if (s < 0.03) return false; const h = i * 2.4, r = Math.sqrt((i + 0.5) / 95), g = 1 + 0.16 * k.current; o.position.set(Math.cos(h) * r * 1.78 * g, 0.12 + Math.sin(h) * r * 1.18 * g, 0.12 + 0.18 * slembi(i, 782)); if (o.position.y < -0.55 && Math.abs(o.position.x) < 0.45) return false; o.scale.setScalar(0.15 * s * (1 + 0.03 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Merki position={[-2.2, 2.3, 0]} texti="Fita undir húð" flokkur="daufur" /><Merki position={[0, -1.72, 0.3]} texti="Hryggur" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Fita safnast á milli líffæranna' : 'Lítil fita innan við vöðvana'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Insúlínviðnám ---------- */
const HLID = [-2.4, -1.2, 0, 1.2, 2.4]
export function Hlidin({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), T = useRef(0), opid = (i: number) => (i === 2 ? 1 : 1 - k.current)
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) })
  return <Rammi y={0.35} snu={[0.12, -0.18, 0]}>
    <Agnir n={48} litur="#8a88b8" ljos={0.03} f={(i, _t, o) => { const x = -3.4 + (6.8 * (i % 24)) / 23; if (HLID.some((h) => Math.abs(h - x) < 0.26)) return false; o.position.set(x, i < 24 ? 0.16 : -0.16, 0); o.scale.set(1, 1, 2.4) }}><sphereGeometry args={[0.15, 18, 14]} /></Agnir>
    <Agnir n={10} litur="#c08a50" ljos={0.05} f={(i, _t, o) => { const j = i % 5, s = i < 5 ? -1 : 1, g = opid(j); o.position.set(HLID[j] + s * (0.1 + 0.12 * g), 0, 0.1); o.rotation.z = -s * 0.18 * g; o.scale.set(1, 1, 1.6) }}><capsuleGeometry args={[0.09, 0.5, 12, 20]} /></Agnir>
    <Agnir n={26} litur={INS} ljos={0.2} f={(i, t, o) => { if (i > 7 + 19 * k.current) return false; o.position.set(-3 + 6 * slembi(i, 791) + 0.1 * Math.sin(t + i), 0.85 + 0.45 * slembi(i, 792) + 0.05 * Math.sin(t * 1.4 + i), 0.4); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(0.15) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    {/* Glúkósi sem kemst inn */}
    <Agnir n={40} litur="#f0e8d8" ljos={0.15} f={(i, _t, o) => { const j = i % 5; if (slembi(i, 793) > opid(j)) return false; const u = (slembi(i, 794) + T.current * 0.16) % 1, a = S(u, 0.1, 0.4); o.position.set(HLID[j] + (slembi(i, 795) - 0.5) * 1.2 * (1 - a) + (slembi(i, 796) - 0.5) * 1.4 * S(u, 0.55, 1), 2.1 - 4.1 * u, 0.1); o.rotation.set(T.current + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><octahedronGeometry args={[0.12, 0]} /></Agnir>
    <Agnir n={60} litur="#f0e8d8" ljos={0.15} f={(i, t, o) => { if (slembi(i, 797) > 0.12 + 0.88 * k.current) return false; o.position.set(-3.2 + 6.4 * slembi(i, 798) + 0.08 * Math.sin(t + i), 0.7 + 1.6 * slembi(i, 799) + 0.06 * Math.cos(t * 1.3 + i), 0.5 * (slembi(i, 800) - 0.5)); o.rotation.set(t * 0.6 + i, i, 0) }}><octahedronGeometry args={[0.12, 0]} /></Agnir>
    <Merki position={[-2.9, 2.6, 0]} texti="Blóð" flokkur="daufur" /><Merki position={[2.9, -1.6, 0]} texti="Vöðvafruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Meira insúlín en færri hlið' : 'Insúlín opnar hliðin'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Blóðfitan ---------- */
export function Blodfitan({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), k = useMjukt(v, 0.7)
  return <Rammi y={0.35} snu={[0.14, -0.2, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[1.45, 1.45, 7, 64, 1, true]} /><meshPhysicalMaterial color="#c05a60" transparent opacity={0.2} depthWrite={false} side={THREE.DoubleSide} roughness={0.6} envMapIntensity={0.3} /></mesh>
    <Agnir n={16} litur="#b03440" ljos={0.05} f={(i, t, o) => { const u = (i / 16 + t * 0.07) % 1; o.position.set(-3.5 + 7 * u, 1.9 * (slembi(i, 811) - 0.5), -0.5 + 0.5 * slembi(i, 812)); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(0.4 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={34} litur="#e89050" ljos={0.12} f={(i, t, o) => { if (i > 9 + 25 * k.current) return false; const u = (slembi(i, 813) + t * 0.08) % 1; o.position.set(-3.5 + 7 * u, 2.2 * (slembi(i, 814) - 0.5), 0.55 + 0.4 * slembi(i, 815)); o.scale.setScalar((0.17 + 0.05 * k.current) * Math.min(1, u * 9, (1 - u) * 9)) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    <Agnir n={40} litur="#70a8d8" ljos={0.2} f={(i, t, o) => { if (i > 39 - 26 * k.current) return false; const u = (slembi(i, 816) + t * 0.09) % 1; o.position.set(-3.5 + 7 * u, 2.2 * (slembi(i, 817) - 0.5), 0.65 + 0.4 * slembi(i, 818)); o.scale.setScalar(0.085 * Math.min(1, u * 9, (1 - u) * 9)) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Meira þríglýseríð, minna HDL' : 'Lítið þríglýseríð, nóg HDL'} flokkur="fremst" />
  </Rammi>
}
export const Ahaettan = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Án villu: 1', h: 0.4, c: '#7a88b8' }, { n: `Með villu: ${v ? '1,5' : '2'}`, h: v ? 0.6 : 0.8, c: '#d87060' }]} merki={v ? 'Andlát á sama tíma' : 'Hjarta- og æðasjúkdómar'} />
export const Fjoldinn = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[7, 44][v]} lit="#e0a050" />

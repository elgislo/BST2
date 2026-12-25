import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'
import { FRUMA } from './wiskottaldrich'

const FOS = '#e8a040', KAL = '#a080d8', MAG = '#60b890', SYK = '#f0e8d8', INS = '#5aa0e0', THI = '#e0d050'
export const Fordinn = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Glýkógen', h: [0.75, 0.04, 0.02][v], c: '#e8c890' }, { n: 'Fita', h: [0.85, 0.72, 0.25][v], c: '#e8d070' }, { n: 'Prótín', h: [0.8, 0.68, 0.42][v], c: '#c87878' }]} merki={['Birgðirnar eru fullar', 'Glýkógenið er búið', 'Gengið á fitu og vöðva'][v]} />

/* ---------- Steinefnin flytjast inn í frumuna ---------- */
export function Flutningur({ v }: Senueigindi) {
  const k = useMjukt(v, 0.45), TEG = [FOS, FOS, KAL, MAG], c = useMemo(() => TEG.map((x) => new THREE.Color(x)), [])
  return <Rammi y={0.35} snu={[0.12, -0.18, 0]}>
    <mesh position={[0, 1.45, 0]} rotation={[0, 0, Math.PI / 2]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[0.85, 0.85, 7, 48, 1, true]} /><meshPhysicalMaterial color="#c86a78" transparent opacity={0.2} depthWrite={false} side={THREE.DoubleSide} roughness={0.6} envMapIntensity={0.3} /></mesh>
    <mesh position={[0, -1.15, 0]} scale={[3.1, 1.2, 1.1]} renderOrder={4} raycast={() => null}><sphereGeometry args={[1, 64, 44]} /><meshPhysicalMaterial color="#8a9ac8" transparent opacity={0.22} depthWrite={false} side={THREE.DoubleSide} roughness={0.6} envMapIntensity={0.3} /></mesh>
    <Agnir n={76} litur="#fff" ljos={0} lita={(i, q) => { q.copy(c[i % 4]) }} f={(i, t, o) => { const r = slembi(i, 751), s = r < 0.86 ? S(k.current, 0.1 + 0.6 * r, 0.35 + 0.6 * r) : 0, u = (slembi(i, 752) + t * 0.06) % 1, x = -3.2 + 6.4 * u, h = i * 2.4, R = Math.sqrt(slembi(i, 754)) * 0.75
      const by = 1.45 + (slembi(i, 753) - 0.5) * 1.1, cx = Math.cos(h) * R * 2.9, cy = -1.15 + Math.sin(h) * R * 1.05
      o.position.set(x + (cx - x) * s, by + (cy - by) * s + 0.03 * Math.sin(t * 2 + i), 0.35 * Math.sin(i)); o.scale.setScalar(0.105 * (s > 0.5 ? 1 : Math.min(1, u * 10 + s * 2, (1 - u) * 10 + s * 2))) }}><sphereGeometry args={[1, 22, 16]} /></Agnir>
    <Agnir n={30} litur={INS} ljos={0.2} f={(i, t, o) => { if (slembi(i, 755) > k.current * 1.1) return false; const u = (slembi(i, 756) + t * 0.12) % 1; o.position.set(-3.2 + 6.4 * u, 1.45 + (slembi(i, 757) - 0.5) * 1.1, 0.5); o.rotation.set(i, t + i, 0); o.scale.setScalar(0.13 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={34} litur={SYK} ljos={0.1} f={(i, t, o) => { if (slembi(i, 758) > k.current) return false; const u = (slembi(i, 759) + t * 0.15) % 1, x = -2.6 + 5.2 * slembi(i, 760); o.position.set(x, 1.5 - 2.7 * S(u, 0.2, 0.9), 0.6); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>
    <Merki position={[-2.7, 2.6, 0]} texti="Blóð" flokkur="daufur" /><Merki position={[2.75, -2.15, 0]} texti="Fruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.9, 0]} texti={v ? 'Insúlín opnar og blóðið tæmist' : 'Magnið í blóðinu virðist nægt'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Þriðja fosfatið ---------- */
export function Orkan({ v }: Senueigindi) {
  const k = useMjukt(v, 0.6), N = 9
  const st = (i: number): P3 => [-2.2 + (i % 3) * 2.1, 1.35 - Math.floor(i / 3) * 1.45, 0], fullt = (i: number, t: number) => (i / N < 1 - 0.8 * k.current ? S((t * 0.22 + slembi(i, 761)) % 1, 0.1, 0.35) * (1 - S((t * 0.22 + slembi(i, 761)) % 1, 0.9, 1)) : 0)
  return <Rammi y={0.35} snu={[0.1, -0.16, 0]}>
    <Agnir n={N} litur="#5a8ac0" ljos={0.05} f={(i, t, o) => { const p = st(i); o.position.set(p[0] - 0.42, p[1] + 0.03 * Math.sin(t * 2 + i), 0); o.rotation.y = 0.4; o.scale.setScalar(0.4) }}><dodecahedronGeometry args={[0.9, 0]} /></Agnir>
    <Agnir n={N * 2} litur={FOS} ljos={0.08} f={(i, t, o) => { const p = st(i % N), j = Math.floor(i / N); o.position.set(p[0] + 0.08 + j * 0.34, p[1] + 0.03 * Math.sin(t * 2 + (i % N)), 0); o.scale.setScalar(0.19) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    <Agnir n={N} litur={FOS} ljos={0.45} f={(i, t, o) => { const p = st(i), s = fullt(i, t); if (s < 0.03) return false; o.position.set(p[0] + 0.76 + 0.9 * (1 - s), p[1] + 0.7 * (1 - s) + 0.03 * Math.sin(t * 2 + i), 0); o.scale.setScalar(0.19 * S(s, 0, 0.3)) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Þriðja fosfatið vantar' : 'Þriðja fosfatið ber orkuna'} flokkur="fremst" />
  </Rammi>
}

/* ---------- B1-vítamín ---------- */
const LEID: [THREE.CatmullRomCurve3, THREE.CatmullRomCurve3] = [[[-3.3, 0.3, 0], [-1.4, 0.3, 0], [-0.2, 0.7, 0], [1.1, 1.15, 0], [2.2, 1.15, 0]], [[-3.3, 0.3, 0], [-1.4, 0.3, 0], [-0.2, -0.3, 0], [1.1, -1.25, 0], [2.6, -1.5, 0]]].map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...(q as P3))))) as [THREE.CatmullRomCurve3, THREE.CatmullRomCurve3]
export function Vegamot({ v }: Senueigindi) {
  const k = useMjukt(v, 0.8), hlid = useRef<THREE.Group>(null), ror = useMemo(() => LEID.map((c) => slanga(c.getPoints(30).map((p): P3 => [p.x, p.y, p.z]), 0.3, 60)), []), a = useMemo(() => new THREE.Color(SYK), []), b = useMemo(() => new THREE.Color('#d86a50'), [])
  useFrame(() => { if (hlid.current) { hlid.current.rotation.z = -0.9 * k.current; } })
  const nidur = (i: number) => slembi(i, 771) < 0.12 + 0.8 * k.current
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}>
    {ror.map((g, i) => <mesh key={i} geometry={g} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color={i ? '#a86a60' : '#7a8ab8'} transparent opacity={0.22} depthWrite={false} roughness={0.6} envMapIntensity={0.3} /></mesh>)}
    <mesh position={[2.6, 1.15, 0]} rotation={[0, 0, Math.PI / 2]} renderOrder={5} raycast={() => null}><capsuleGeometry args={[0.62, 1.1, 24, 44]} /><meshPhysicalMaterial color="#c87a50" transparent opacity={0.35} depthWrite={false} roughness={0.6} envMapIntensity={0.3} /></mesh>
    {[0, 1, 2, 3].map((i) => <mesh key={i} position={[2.12 + i * 0.32, 1.15 + (i % 2 ? 0.16 : -0.16), 0]} raycast={() => null}><capsuleGeometry args={[0.06, 0.6, 10, 18]} /><Mott c="#a85a3a" /></mesh>)}
    <group ref={hlid} position={[-0.6, 0.38, 0.35]}><Agnir n={3} litur={THI} ljos={0.3} f={(i, t, o) => { const s = 1 - k.current; if (s < 0.05) return false; o.position.set(0.28 * i, 0.12 * i + 0.03 * Math.sin(t * 2 + i), 0); o.scale.setScalar(0.19 * s) }}><dodecahedronGeometry args={[1, 0]} /></Agnir></group>
    <Agnir n={46} litur="#fff" ljos={0} lita={(i, c) => { c.copy(a); if (nidur(i)) c.lerp(b, 0.75) }} f={(i, t, o) => { const u = (slembi(i, 772) + t * 0.13) % 1; LEID[nidur(i) ? 1 : 0].getPoint(u, o.position); o.position.y += 0.14 * Math.sin(i * 3); o.position.z += 0.14 * Math.cos(i * 5); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.1 * Math.min(1, u * 9, (1 - u) * 9)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
    <Merki position={[-2.7, 1.15, 0]} texti="Úr glúkósa" flokkur="daufur" /><Merki position={[2.5, 2.2, 0]} texti="Hvatberi" flokkur="daufur" /><Merki position={[2.4, -2.05, 0]} texti="Mjólkursýra" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Leiðin í hvatberann er lokuð' : 'B1-vítamín opnar leiðina'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Fosfat í blóði fyrstu dagana ---------- */
const X0 = -2.9, X1 = 2.9
const ferill = (v: number) => new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => { const u = i / 39, d = v ? 0.35 : 2.25; return new THREE.Vector3(X0 + (X1 - X0) * u, 1.05 - d * S(u, 0.16, 0.5) + (v ? 0.35 : 0.9) * S(u, 0.6, 1), 0) }))
export function Fallid({ v }: Senueigindi) {
  const t0 = useTimi(v), c = useMemo(() => ferill(v), [v]), N = 130
  return <Rammi y={0.35} snu={[0.06, -0.14, 0]}>
    <mesh position={[0, 0.35, -0.12]} raycast={() => null}><boxGeometry args={[6.2, 0.03, 0.03]} /><Mott c="#6a6488" /></mesh>
    {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} position={[X0 + ((X1 - X0) * i) / 5, -1.75, 0]} raycast={() => null}><boxGeometry args={[0.03, 0.22, 0.03]} /><Mott c="#6a6488" /></mesh>)}
    <Agnir n={N} litur={v ? '#6ab890' : FOS} ljos={0.3} f={(i, _t, o) => { const u = i / (N - 1); if (u > t0.current / 3.2) return false; c.getPoint(u, o.position); o.scale.setScalar(0.065) }}><sphereGeometry args={[1, 14, 12]} /></Agnir>
    <Merki position={[-2.3, 1.75, 0]} texti="Fosfat í blóði" flokkur="daufur" /><Merki position={[-2.4, -0.02, 0]} texti="Neðri mörk" flokkur="daufur" /><Merki position={[X0 + 0.1, -2.15, 0]} texti="Dagur 0" flokkur="daufur" /><Merki position={[X1 - 0.1, -2.15, 0]} texti="Dagur 5" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Fylgst með og bætt upp' : 'Fosfatið hrapar'} flokkur="fremst" />
  </Rammi>
}
export const Stridid = () => <Hundrad hlutlaust fjoldi={20} lit="#c87a60" />
export const Fjoldinn = () => <Hundrad hlutlaust fjoldi={15} lit={FOS} />

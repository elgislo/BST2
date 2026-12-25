import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { gull, useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { glerefni, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'

const HVITT = new THREE.Color('#ffffff')
const useSima = () => useThree((q) => q.size.width < q.size.height)
/** Þrír hópar sem skarast. Röðin er einhverfa, ADHD, Tourette. */
const HOPAR = [{ n: 'Einhverfa', l: '#b98cf0', p: [-1.35, 0.95, 0] }, { n: 'ADHD', l: '#ffd84a', p: [1.35, 0.95, 0] }, { n: 'Tourette', l: '#5fd0b8', p: [0, -1.35, 0] }] as const, R = 2.15
const FOLK = (() => { const u: { p: THREE.Vector3; i: number[] }[] = []; for (let i = 0; i < 1500 && u.length < 210; i++) { const p = new THREE.Vector3((slembi(i, 1) - 0.5) * 8, (slembi(i, 2) - 0.5) * 8, (slembi(i, 3) - 0.5) * 3.2), h = HOPAR.flatMap((q, k) => (Math.hypot(p.x - q.p[0], p.y - q.p[1], p.z) < R - 0.2 ? [k] : [])); if (h.length && u.every((q) => q.p.distanceTo(p) > 0.36)) u.push({ p, i: h }) } return u })()
/** v = 0: allir hópar. v = 1: einhverfa og ADHD. v = 2: Tourette og ADHD. */
export function Skorun({ v }: Senueigindi) {
  const sima = useSima(), e = useMemo(() => HOPAR.map((q) => glerefni(q.l, 0.8)), []), L = useMemo(() => HOPAR.map((q) => new THREE.Color(q.l)), []), D = useMemo(() => new THREE.Color('#4a3f55'), []), k = [useMjukt(v !== 2 ? 1 : 0), useMjukt(1), useMjukt(v !== 1 ? 1 : 0)], s = useMjukt(v ? 1 : 0)
  useFrame(() => e.forEach((m, i) => { m.uniforms.s.value = 0.2 + 0.7 * k[i].current }))
  return <group position={sima ? [0, 0.9, 0] : [1.2, 0.45, 0]} scale={sima ? 0.37 : 0.8}>
    {HOPAR.map((q, i) => <mesh key={q.n} position={q.p as unknown as THREE.Vector3Tuple} material={e[i]} raycast={() => null} renderOrder={5}><sphereGeometry args={[R, 64, 44]} /></mesh>)}
    <Agnir n={FOLK.length} litur="#fff" r={0.13} lita={(i, c) => { const h = FOLK[i].i; c.setRGB(0, 0, 0); for (const j of h) c.add(L[j]); c.multiplyScalar(1 / h.length); const par = v === 1 ? h.includes(0) && h.includes(1) : v === 2 ? h.includes(1) && h.includes(2) : true; if (!par) c.lerp(D, 0.75 * s.current); else if (v) c.lerp(HVITT, 0.35) }} f={(i, t, o) => { const q = FOLK[i]; o.position.copy(q.p); o.position.y += 0.05 * Math.sin(t + i); const par = v === 1 ? q.i.includes(0) && q.i.includes(1) : v === 2 ? q.i.includes(1) && q.i.includes(2) : false; o.scale.setScalar(par ? 1.35 : 1) }} />
    {HOPAR.map((q, i) => <Merki key={q.n} position={[i === 2 ? 2.1 : q.p[0] * 1.9, i === 2 ? -3.05 : 3.05, 0.4]} texti={q.n} flokkur={(v === 1 && i === 2) || (v === 2 && i === 0) ? 'daufur' : 'fremst'} />)}
  </group>
}

const PUNKTAR = gull(48)
/** Hver kúla er rannsókn. v = 0: margar og sammála. v = 1: fáar en í sömu átt. v = 2: ósammála. */
const DREIF = [{ n: 48, x: 2.5, b: 0.85 }, { n: 11, x: 1.7, b: 1.5 }, { n: 20, x: 0, b: 3.3 }]
export function Rannsoknir({ v }: Senueigindi) {
  const sima = useSima(), a = DREIF[v], X = useMjukt(a.x), B = useMjukt(a.b), N = useMjukt(a.n, 3), A = useMemo(() => new THREE.Color('#7fe0b0'), []), O = useMemo(() => new THREE.Color('#ff9a7a'), [])
  return <group position={sima ? [0, 1.15, 0] : [1, 0.15, 0]} scale={sima ? 0.52 : 1}>
    <mesh position={[0, 0, -0.6]} raycast={() => null}><boxGeometry args={[0.05, 5, 0.05]} /><meshStandardMaterial color="#8a7f98" emissive="#8a7f98" emissiveIntensity={0.3} /></mesh>
    <Agnir n={48} litur="#fff" lita={(i, c) => { const x = X.current + PUNKTAR[i].x * B.current; c.copy(O).lerp(A, Math.min(1, Math.max(0, x * 0.6 + 0.5))) }} f={(i, t, o) => { const u = Math.min(1, Math.max(0, N.current - i)); if (u < 0.02) return false; const q = PUNKTAR[(i * 19) % 48], w = B.current; o.position.set(X.current + PUNKTAR[i].x * w, q.y * Math.min(1.9, 0.9 + w * 0.35) + 0.06 * Math.sin(t + i), q.z * 0.9); o.scale.setScalar(u * (0.75 + 0.6 * slembi(i, 5))) }}><sphereGeometry args={[0.24, 28, 20]} /></Agnir>
    <Merki position={[-2.6, -2.6, 0.3]} texti="Engin áhrif" flokkur="daufur" /><Merki position={[2.6, -2.6, 0.3]} texti="Áhrif" flokkur="daufur" /><Merki position={[v === 2 ? 0 : a.x, 2.5, 0.3]} texti={['Allar benda í sömu átt', 'Fáar rannsóknir', 'Þeim ber ekki saman'][v]} flokkur="fremst" />
  </group>
}

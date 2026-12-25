import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, Manneskja, stada, Svid, toppur } from './sameiginlegt/Heilanet'

/** ha: hæð í tanki 0 til 1, inn: rennsli inn, ut: rennsli út, yf: flæðir yfir? st: virkni streitukerfis. */
const STIG = [
  { ha: 0.38, inn: 0.4, ut: 0.9, yf: 0, st: 0.2, t: 'Jafnvægi', m: 'Líðan sveiflast', f: (u: number) => 0.3 + 0.12 * Math.sin(u * 16) },
  { ha: 0.9, inn: 1, ut: 0.4, yf: 0.6, st: 0.85, t: 'Einn stór skellur', m: 'Skellur sem gengur yfir', f: (u: number) => 0.14 + (u > 0.15 ? 0.8 * (1 - Math.exp(-(u - 0.15) * 30)) * Math.exp(-(u - 0.15) * 2.6) : 0) },
  { ha: 0.82, inn: 0.25, ut: 0.06, yf: 0.2, st: 0.7, t: 'Kemst ekki út', m: 'Bylgjur sem dvína ekki', f: (u: number) => 0.32 + 0.5 * [0.08, 0.24, 0.4, 0.56, 0.72, 0.88].reduce((s, m) => s + toppur(u, m, 0.038), 0) },
  { ha: 0.98, inn: 0.75, ut: 0.12, yf: 1, st: 0.6, t: 'Rennur stöðugt inn', m: 'Orkan þverr hægt', f: (u: number) => 0.92 - 0.8 * u ** 1.1 + 0.035 * Math.sin(u * 60) * (1 - u) },
  { ha: 0.45, inn: 0.3, ut: 1, yf: 0, st: 0.25, t: 'Meira út en inn', m: 'Líðan jafnar sig', f: (u: number) => 0.85 - 0.5 * (1 - Math.exp(-u * 3)) + 0.05 * Math.sin(u * 20) },
]
const H = 2.7, R = 0.95
/** Glertankur með álagi. Krani efst og annar neðst. */
export function Tankur(e: Senueigindi) {
  const a = stada(STIG, e, 1), HA = useMjukt(a.ha, 0.5), INN = useMjukt(a.inn, 1), UT = useMjukt(a.ut, 1), YF = useMjukt(a.yf, 0.7), v = useRef<THREE.Mesh>(null), y = useRef<THREE.Mesh>(null), c = useMemo(() => ({ a: new THREE.Color('#3f86d0'), b: new THREE.Color('#d8664a') }), [])
  const m = useMemo(() => ({ gl: new THREE.MeshPhysicalMaterial({ color: '#cfe4ff', transparent: true, opacity: 0.16, roughness: 0.06, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), v: new THREE.MeshPhysicalMaterial({ color: '#3f86d0', transparent: true, opacity: 0.82, roughness: 0.15, clearcoat: 1 }), st: new THREE.MeshPhysicalMaterial({ color: '#8d93ad', roughness: 0.35, metalness: 0.7 }), k: new THREE.MeshPhysicalMaterial({ color: '#d8a24a', roughness: 0.35, metalness: 0.5 }) }), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime, h = HA.current * H; if (v.current) { v.current.scale.y = Math.max(0.01, h); v.current.position.y = h / 2 } if (y.current) { y.current.position.y = h; y.current.rotation.set(-Math.PI / 2 + 0.03 * Math.sin(t * 2), 0.03 * Math.cos(t * 1.7), 0) } m.v.color.lerpColors(c.a, c.b, THREE.MathUtils.smoothstep(HA.current, 0.6, 0.95)) })
  return <Svid>
    <Heili p={[-2.9, 1.6, 0]} s={1.6} ljos={{ undirstuka: ['#ff8a6a', a.st], dreki: ['#ff8a6a', a.st * 0.5], ennisblad: ['#6fb8ff', a.inn * 0.7] }} merki={[{ p: [0.05, 6.92, 0.11], t: a.st > 0.7 ? 'Streitukerfið í gangi' : 'Undirstúka', hlid: 100, f: a.st > 0.7 ? 'fremst' : 'daufur' }]} />
    <group position={[0.75, -1.35, 0]}>
      <mesh material={m.gl} position={[0, H / 2 + 0.05, 0]} raycast={ekki} renderOrder={5}><cylinderGeometry args={[R + 0.05, R + 0.05, H + 0.1, 90, 1, true]} /></mesh>
      <mesh ref={v} material={m.v} raycast={ekki}><cylinderGeometry args={[R, R, 1, 90]} /></mesh><mesh ref={y} material={m.v} raycast={ekki}><circleGeometry args={[R * 0.99, 80]} /></mesh>
      <mesh material={m.st} position={[0, -0.06, 0]} raycast={ekki}><cylinderGeometry args={[R + 0.12, R + 0.18, 0.14, 90]} /></mesh><mesh material={m.st} position={[0, H + 0.08, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={ekki}><torusGeometry args={[R + 0.06, 0.04, 16, 90]} /></mesh>
      <mesh material={m.k} position={[-0.75, H + 0.85, 0]} rotation={[0, 0, Math.PI / 2]} raycast={ekki}><cylinderGeometry args={[0.12, 0.12, 1.1, 30]} /></mesh><mesh material={m.k} position={[-0.18, H + 0.72, 0]} raycast={ekki}><cylinderGeometry args={[0.12, 0.14, 0.4, 30]} /></mesh>
      <mesh material={m.k} position={[R + 0.25, 0.22, 0]} rotation={[0, 0, Math.PI / 2]} raycast={ekki}><cylinderGeometry args={[0.1, 0.1, 0.5, 30]} /></mesh>
      <Agnir n={90} litur="#6fb8ff" ljos={0.35} r={0.055} f={(i, t, o) => { if (slembi(i, 2) > INN.current) return false; const u = (slembi(i, 1) + t * 0.9) % 1, y0 = H + 0.5, y1 = HA.current * H; o.position.set(-0.18 + 0.05 * (slembi(i, 3) - 0.5), y0 + (y1 - y0) * u * u, 0.05 * (slembi(i, 4) - 0.5)); o.scale.set(0.8, 1.5, 0.8) }} />
      <Agnir n={80} litur="#7ee0c0" ljos={0.4} r={0.055} f={(i, t, o) => { if (slembi(i, 2) > UT.current) return false; const u = (slembi(i, 1) + t * 0.8) % 1; o.position.set(R + 0.5 + 0.55 * u, 0.22 - 0.45 * u * u, 0.08 * (slembi(i, 3) - 0.5)); o.scale.setScalar(1 - 0.4 * u) }} />
      <Agnir n={110} litur="#ff8a6a" ljos={0.35} r={0.05} f={(i, t, o) => { if (slembi(i, 2) > YF.current) return false; const u = (slembi(i, 1) + t * 0.35) % 1, q = slembi(i, 3) * 6.283; o.position.set(Math.cos(q) * (R + 0.12), H + 0.1 - H * 1.02 * u * u, Math.sin(q) * (R + 0.12)); o.scale.set(0.8, 1.4, 0.8) }} />
      <Merki position={[-0.95, H + 1.2, 0]} texti="Álag" flokkur="daufur" /><Merki position={[R + 1.15, -0.05, 0]} texti="Hvíld og stuðningur" flokkur="daufur" />
      <Merki position={[0, H * 0.45, R + 0.1]} texti={a.t} flokkur={a.ha > 0.75 ? 'fremst' : ''} />
    </group>
    <Manneskja p={[3.35, 0.35, -0.2]} s={0.17} litur="#c4b0dc" stelling={(t) => ({ hofud: a.st > 0.5 ? 0.5 : 0.03 * Math.sin(t), armarF: a.st > 0.5 ? 0.25 : 0.1, armarU: 0.05 })} />
    <Ferill y={-3.15} h={1.15} lit="#8fb8ff" f={a.f} kula="#e0ecff" lota={10} n={200} r={0.045} /><Grunnlina y={-3.15} /><Merki position={[-3.4, -1.75, 0.2]} texti={a.m} flokkur="daufur" />
  </Svid>
}

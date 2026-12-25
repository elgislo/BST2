import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, kurva, lysa, stada, Svid, toppur } from './sameiginlegt/Heilanet'

const kast = (m: number[], b: number, h: number) => (u: number) => 0.07 + m.reduce((s, q) => s + h * (u < q ? toppur(u, q, 0.012) : Math.exp(-(u - q) / b)), 0)
/** le: lengd kveiks, ma: mandla, br: bremsa, sl: slokknar á leiðinni? */
const STIG = [
  { le: 1, ma: 0.4, br: 0.85, sl: true, t: 'Slokknar á leiðinni', f: (u: number) => 0.07 + 0.22 * toppur(u, 0.25, 0.06) + 0.18 * toppur(u, 0.7, 0.06) },
  { le: 0.62, ma: 0.6, br: 0.4, sl: false, t: 'Oft og lítið í einu', f: kast([0.1, 0.24, 0.4, 0.55, 0.7, 0.86], 0.035, 0.38) },
  { le: 0.3, ma: 1, br: 0.15, sl: false, t: 'Kast', f: kast([0.22, 0.68], 0.04, 0.9) },
  { le: 0.42, ma: 0.55, br: 0.2, sl: false, t: 'Reglur annarra brotnar', f: (u: number) => 0.32 + 0.12 * Math.sin(u * 22) + 0.35 * toppur(u, 0.35, 0.05) + 0.4 * toppur(u, 0.8, 0.05) },
  { le: 0.95, ma: 0.45, br: 0.95, sl: true, t: 'Tími til að hugsa', f: (u: number) => 0.07 + 0.42 * toppur(u, 0.15, 0.05) + 0.25 * toppur(u, 0.5, 0.05) + 0.14 * toppur(u, 0.82, 0.05) },
]
type P3 = [number, number, number]
const LEID: P3[] = [[-4.2, -0.55, 0.3], [-3.2, -1, 0.5], [-2, -0.55, 0.2], [-0.8, -1.05, 0.5], [0.4, -0.6, 0.2], [1.5, -0.95, 0.4], [2.5, -0.55, 0.15], [3, 0.2, 0]]
/** Kveikur sem brennur að kúlunni. Bláa klemman er bremsa framheilans. */
export function Kveikur(e: Senueigindi) {
  const a = stada(STIG, e, 2), LE = useMjukt(a.le, 0.6), BR = useMjukt(a.br, 0.8), T = useRef(0), SL = useRef(a.sl), u0 = useRef(0), blossi = useRef(0), dautt = useRef(0), ku = useRef<THREE.Group>(null), ne = useRef<THREE.Group>(null), kl = useRef<THREE.Group>(null), hr = useRef<THREE.Mesh>(null), L = useRef<THREE.PointLight>(null); if (SL.current !== a.sl) { SL.current = a.sl; T.current = 0 }
  const c = useMemo(() => kurva(LEID), []), P = useMemo(() => c.getSpacedPoints(400), [c])
  const m = useMemo(() => ({ ku: new THREE.MeshPhysicalMaterial({ color: '#2c2540', roughness: 0.3, clearcoat: 0.9, emissive: '#ff5a1a', emissiveIntensity: 0 }), st: new THREE.MeshPhysicalMaterial({ color: '#8a7f9a', roughness: 0.35, metalness: 0.6 }), k: lysa('#7fc4ff', 0.3), n: lysa('#ffe08a', 0.9), h: new THREE.MeshPhysicalMaterial({ color: '#ff7a3a', emissive: '#ff7a3a', emissiveIntensity: 0.5, transparent: true, opacity: 0, depthWrite: false }) }), [])
  const pt = (u: number) => P[Math.min(400, Math.max(0, Math.round(u * 400)))]
  useFrame(({ clock }, dt0) => {
    const dt = Math.min(dt0, 0.05), t = clock.elapsedTime, byrj = 1 - LE.current, stopp = 0.62; T.current += dt; const lota = (SL.current ? 5.2 : 1.6 + 4.2 * LE.current) + 1.8, q = T.current % lota, fr = lota - 1.8, s = Math.min(1, q / fr), endir = SL.current ? byrj + (1 - byrj) * stopp : 1
    u0.current = byrj + (endir - byrj) * s; const buid = q > fr; dautt.current += ((SL.current && buid ? 1 : 0) - dautt.current) * Math.min(1, dt * 8); blossi.current = !SL.current && buid ? Math.exp(-(q - fr) * 2.6) : 0
    const p = pt(u0.current); ne.current?.position.copy(p); ne.current?.scale.setScalar(buid ? 0.001 : 0.85 + 0.25 * Math.sin(t * 31) * Math.sin(t * 17)); if (L.current) { L.current.position.set(p.x, p.y + 0.2, p.z + 0.5); L.current.intensity = buid ? 6 * blossi.current : 1.6 }
    if (ku.current) ku.current.scale.setScalar(1 + 0.35 * blossi.current + 0.012 * Math.sin(t * 2)); m.ku.emissiveIntensity = 0.85 * blossi.current; if (hr.current) { hr.current.scale.setScalar(0.8 + 1.6 * (1 - blossi.current)); m.h.opacity = 0.6 * blossi.current }
    if (kl.current) { const z = pt(byrj + (1 - byrj) * stopp); kl.current.position.copy(z); kl.current.position.y += 0.55 * (1 - BR.current); kl.current.rotation.z = 0.2 * Math.sin(t); kl.current.scale.setScalar(0.5 + 0.5 * BR.current) }
  })
  return <Svid>
    <Heili p={[-1.5, 1.7, 0]} s={1.75} ljos={{ mandla: ['#ff7a3a', a.ma], ennisblad: ['#7fc4ff', a.br], undirstuka: ['#ff7a3a', a.ma * 0.6] }} leidir={[{ k: [[0.2, 7.45, 0.62], [0.24, 7.2, 0.42], [0.25, 6.9, 0.12]], litur: '#7fc4ff', magn: a.br, n: 70 }]} merki={[{ p: [0.25, 6.87, 0.1], t: a.ma > 0.9 ? 'Reiði!' : 'Mandla', hlid: 90, f: a.ma > 0.9 ? 'fremst' : 'daufur' }, { p: [0.15, 7.5, 0.6], t: a.br < 0.3 ? 'Bremsan of sein' : 'Bremsa', hlid: -70, f: a.br < 0.3 ? 'fremst' : 'daufur' }]} />
    <Agnir n={260} litur="#c9a878" ljos={0.08} r={0.05} f={(i, _t, o) => { const u = i / 259; if (u < u0.current - 0.002) return false; o.position.copy(pt(u)); o.position.y += 0.02 * Math.sin(i * 1.3); o.position.z += 0.02 * Math.cos(i * 1.3) }} />
    <Agnir n={46} litur="#ffb04a" ljos={0.6} r={0.03} f={(i, t, o) => { const l = (slembi(i, 1) + t * 1.9) % 1, p = pt(u0.current), q = slembi(i, 2) * 6.28 + Math.floor(t * 1.9 + slembi(i, 1)) * 2.1, k = 0.42 * l * (0.4 + slembi(i, 3)); if (dautt.current > 0.3 || blossi.current > 0) return false; o.position.set(p.x + Math.cos(q) * k, p.y + Math.sin(q) * k - 0.25 * l * l, p.z + 0.1); o.scale.setScalar(1 - l) }} />
    <Agnir n={40} litur="#9a94aa" ljos={0} gegn={0.35} f={(i, t, o) => { if (slembi(i, 4) > dautt.current) return false; const l = (slembi(i, 1) + t * 0.45) % 1, p = pt(u0.current); o.position.set(p.x + 0.16 * Math.sin(i + l * 5), p.y + 0.1 + 0.95 * l, p.z); o.scale.setScalar(0.4 + 1.1 * l) }}><sphereGeometry args={[0.07, 16, 12]} /></Agnir>
    <group ref={ne}><mesh material={m.n} raycast={ekki}><icosahedronGeometry args={[0.1, 2]} /></mesh></group><pointLight ref={L} color="#ffa04a" distance={4} />
    <group ref={kl}><mesh material={m.k} rotation={[0, Math.PI / 2, 0]} raycast={ekki}><torusGeometry args={[0.24, 0.075, 18, 50]} /></mesh></group>
    <group position={[3, 1.05, 0]}><group ref={ku}><mesh material={m.ku} raycast={ekki}><sphereGeometry args={[0.78, 70, 50]} /></mesh><mesh material={m.st} position={[0, -0.78, 0]} raycast={ekki}><cylinderGeometry args={[0.2, 0.24, 0.22, 36]} /></mesh></group><mesh ref={hr} material={m.h} raycast={ekki}><torusGeometry args={[1, 0.04, 14, 80]} /></mesh></group>
    <Merki position={[3, 2.15, 0]} texti={a.t} flokkur={a.sl ? '' : 'fremst'} />
    <Ferill y={-3.05} h={1.35} lit="#ff7a3a" f={a.f} kula="#ffe0c8" lota={10} n={220} r={0.045} /><Grunnlina y={-3.05} /><Merki position={[-3.9, -1.75, 0.2]} texti="Reiði" flokkur="daufur" />
  </Svid>
}

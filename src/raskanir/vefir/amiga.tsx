import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Agnir, Fljot } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { Braut, ekki, Heili, kurva, Liffaeri, lysa, stada, Svid, useSima, type P3 } from './sameiginlegt/Heilanet'
import { Slanga } from './sameiginlegt/Slanga'

/** fra, til: fylling blöðru í lotunni, lota: lengd í sekúndum, tom: tæmist í lokin, bod: boð sem ná til heilans, vas: vasópressín, haegd: fylling endaþarms, vak: vaknar, bj: bjalla. */
const STIG = [
  { fra: 0.42, til: 0.62, lota: 12, tom: 0, bod: 0.5, vas: 1, haegd: 0.15, vak: 0, bj: 0, t: 'Þurr til morguns', f: '' },
  { fra: 0.45, til: 1, lota: 7, tom: 1, bod: 0.1, vas: 0.9, haegd: 0.15, vak: 0, bj: 0, t: 'Tæmist í svefni', f: 'fremst' },
  { fra: 0.3, til: 1, lota: 3.8, tom: 1, bod: 0.35, vas: 0.08, haegd: 0.15, vak: 0, bj: 0, t: 'Fyllist of hratt', f: 'fremst' },
  { fra: 0.3, til: 0.5, lota: 6, tom: 0, bod: 0.3, vas: 0.9, haegd: 1, vak: 0, bj: 0, t: 'Stíflan þrýstir á blöðruna', f: 'fremst' },
  { fra: 0.4, til: 0.92, lota: 9, tom: 0, bod: 1, vas: 1, haegd: 0.1, vak: 1, bj: 1, t: 'Vaknar í tæka tíð', f: '' },
]
const BL: P3 = [0.75, -0.95, 0.25], ENDA: P3[] = [[2.35, 0.75, -0.3], [2.5, 0.1, -0.3], [2.2, -0.75, -0.25], [2.05, -1.6, -0.15], [2.15, -2.35, -0.05]], UPP: P3[] = [[0.4, -0.65, 0], [-0.3, 0.1, -0.2], [-1.2, 0.35, -0.2], [-1.5, 0.75, -0.15]]
/** Blaðran fyllist, boðin fara upp til sofandi heilans og endaþarmurinn liggur við hliðina. */
export function Bladran(e: Senueigindi) {
  const a = stada(STIG, e, 1), sima = useSima(), H = useMjukt(a.haegd, 1), V = useMjukt(a.vak, 1.2), F = useRef(a.fra), T = useRef(0), fyrra = useRef(a), tom = useRef(0), sg = useRef<THREE.Mesh>(null), b = useRef<THREE.Group>(null), vok = useRef<THREE.Mesh>(null), bj = useRef<THREE.Group>(null), c = useMemo(() => kurva(ENDA), []), v = useMemo(() => new THREE.Vector3(), [])
  const m = useMemo(() => ({ veggur: new THREE.MeshPhysicalMaterial({ color: '#d88a92', emissive: '#d88a92', emissiveIntensity: 0.05, transparent: true, opacity: 0.26, roughness: 0.35, clearcoat: 0.7, depthWrite: false }), vokvi: new THREE.MeshPhysicalMaterial({ color: '#d8ac2c', emissive: '#d8ac2c', emissiveIntensity: 0.12, roughness: 0.25, clearcoat: 0.6, transparent: true, opacity: 0.85 }), bj: lysa('#d8a83a', 0.15), saeng: new RoundedBoxGeometry(1.35, 0.34, 1.12, 5, 0.15), s: lysa('#7a5fa8', 0.06), dyna: new RoundedBoxGeometry(2.7, 0.24, 1.15, 4, 0.11), koddi: new RoundedBoxGeometry(0.5, 0.18, 0.75, 4, 0.08), d: lysa('#5d6fa8', 0.08), k: lysa('#d4d8ee', 0.06) }), [])
  if (fyrra.current !== a) { fyrra.current = a; T.current = 0 }
  useFrame(({ clock }, dt0) => {
    const dt = Math.min(dt0, 0.05), t = clock.elapsedTime, byr = a.fra * (a.tom ? 0.35 : 1); T.current += dt; const u = a.tom ? (T.current % (a.lota + 1.8)) / a.lota : Math.min(1, T.current / a.lota), mark = u <= 1 ? byr + (a.til - byr) * u : 0.08
    tom.current = u > 1 ? 1 : 0; F.current += (mark - F.current) * Math.min(1, dt * 3); const r = 0.52 + 0.55 * F.current
    if (sg.current) sg.current.position.set(0.1 + 0.62 * V.current, 0.13 - 0.1 * V.current, 0); if (b.current) { b.current.scale.set(r * (1 - 0.32 * H.current), r, r); b.current.position.x = BL[0] - 0.42 * H.current }
    if (vok.current) { const h = 0.35 + 0.6 * F.current; vok.current.scale.set(0.9, 0.9 * h, 0.9); vok.current.position.y = 0.9 * (h - 1) }
    if (bj.current) { const s = a.bj * (T.current > a.lota * 0.9 ? 1 : 0); bj.current.rotation.z = 0.35 * s * Math.sin(t * 22) * Math.max(0, Math.sin(t * 2.2)); m.bj.emissiveIntensity = 0.12 + 0.4 * s }
  })
  return <Svid>
    <Heili p={[-1.5, 1.75, 0]} s={1.75} blik={0.3} ljos={{ bru: ['#8fd0ff', a.bod * 0.9], ennisblad: ['#ffd27a', a.vak * 0.6], hvirfilblad: ['#ffd27a', a.vak * 0.5], heiladingull: ['#7fe0a8', a.vas] }}
      merki={[{ p: [0.03, 6.62, -0.12], t: a.bod < 0.4 ? 'Vaknar ekki' : a.vak ? 'Vaknar' : 'Stöðin í brúnni', hlid: sima ? -30 : -100, f: a.bod < 0.4 || a.vak ? 'fremst' : 'daufur', sima: true }]} />
    <Braut l={{ k: UPP, litur: '#8fd0ff', magn: 0.95 * Math.max(0.18, a.bod), n: 60, hradi: 0.3 }} i={2} r={0.045} rorR={0.025} />
    <Fljot leid={[[-1.35, 1.35, 0.35], [0.2, 1.9, 0.5], [1.6, 2.15, 0.35], [2.5, 1.95, 0.2]]} litur="#7fe0a8" magn={() => a.vas} n={34} r={0.05} ljos={0.4} dreif={0.07} />
    <Liffaeri skra="likami" net="nyru" a="#a8483e" b="#6a2628" p={[2.55, 1.55, -0.1]} s={0.95} f={(q, t) => q.scale.setScalar(1 + 0.012 * Math.sin(t * 2))} />
    <Fljot leid={[[2.15, 1.3, 0], [1.75, 0.6, 0.1], [1.2, 0, 0.2], [0.95, -0.35, 0.25]]} litur="#e8bc3a" magn={() => (a.vas > 0.5 ? 0.18 : 1)} n={50} r={0.055} ljos={0.25} dreif={0.05} hradi={a.vas > 0.5 ? 0.16 : 0.34} />
    <group ref={b} position={BL}><mesh material={m.veggur} raycast={ekki} renderOrder={4}><sphereGeometry args={[1, 56, 40]} /></mesh><mesh ref={vok} material={m.vokvi} raycast={ekki} renderOrder={2}><sphereGeometry args={[1, 48, 34]} /></mesh></group>
    <Agnir n={36} litur="#e8bc3a" ljos={0.2} r={0.055} f={(i, t, o) => { if (!tom.current) return false; const u = (slembi(i, 1) + t * 0.9) % 1; o.position.set(BL[0] + (slembi(i, 2) - 0.5) * 0.12, -1.75 - 0.75 * u, 0.25); o.scale.setScalar(Math.min(1, (1 - u) * 3)) }} />
    <Slanga k={ENDA} litur="#c9808a" gegn={0.24} n={50} vidd={(u, t) => u > 0.93 ? 0.14 : (0.24 + 0.42 * H.current * Math.sin(Math.PI * Math.min(1, u * 1.06)) ** 0.7) * (1 + 0.025 * Math.sin(u * 16 - t * 1.4))} />
    <Agnir n={16} litur="#6a4428" ljos={0.05} f={(i, _t, o) => { if (i / 16 > 0.12 + H.current * 0.9) return false; c.getPointAt(0.16 + 0.68 * ((i * 0.618) % 1), v); const r = 0.27 * H.current; o.position.set(v.x + (slembi(i, 1) - 0.5) * r * 1.6, v.y, v.z + (slembi(i, 2) - 0.5) * r * 1.4); o.scale.setScalar(0.45 + 0.65 * H.current) }}><icosahedronGeometry args={[0.26, 2]} /></Agnir>
    {a.haegd > 0.5 && <><Fljot leid={ENDA.map(([x, y, z]) => [x + (y < -2 ? 0.02 : y < 0.5 ? 0.42 : 0.2), y, z + 0.25] as P3)} litur="#8a5f3a" magn={() => 0.7} n={30} r={0.04} ljos={0.1} dreif={0.04} /><Merki position={[2.75, -0.85, 0.3]} texti="Þaninn endaþarmur" flokkur="lina fremst" hlid={sima ? 10 : 40} /></>}
    <Merki position={[BL[0] - 0.7, BL[1] - 0.15, 0.6]} texti="Þvagblaðra" flokkur="lina daufur" hlid={sima ? -20 : -50} />{!sima && <Merki position={[2.55, 2.32, 0]} texti={a.vas < 0.3 ? 'Of lítið vasópressín' : 'Nýrun halda í vatn'} flokkur={a.vas < 0.3 ? 'fremst' : 'daufur'} />}
    <group position={[-2.3, -2.1, 0]} rotation={[0.12, 0.15, 0]}>
      <mesh geometry={m.dyna} material={m.d} position={[0, -0.28, 0]} raycast={ekki} /><mesh geometry={m.koddi} material={m.k} position={[-1.05, -0.1, 0]} raycast={ekki} />
      <Barn s={1.65} bolur="#7f9ad0" buxur="#7f9ad0" hreyfa={(g) => { const s = V.current; g.rotation.set((-Math.PI / 2) * (1 - s), 0.4 * s, (Math.PI / 2) * (1 - s)); g.position.set(0.62 - 0.2 * s, 0.1 - 0.17 * s, 0.35 * s) }} stelling={(t) => ({ armarU: 0.9 * a.vak * (0.5 + 0.5 * Math.sin(t * 2)) })} />
      <mesh ref={sg} geometry={m.saeng} material={m.s} raycast={ekki} />
    </group>
    {a.bj > 0 && <group ref={bj} position={[-3.75, -0.35, 0.2]}><mesh material={m.bj} raycast={ekki}><latheGeometry args={[[[0, 0], [0.12, -0.02], [0.2, -0.14], [0.25, -0.42], [0.38, -0.6], [0.34, -0.6]].map(([x, y]) => new THREE.Vector2(x, y)), 48]} /></mesh><mesh material={m.bj} position={[0, -0.64, 0]} raycast={ekki}><sphereGeometry args={[0.09, 20, 16]} /></mesh><Merki position={[0, 0.28, 0]} texti="Bjalla" flokkur="fremst" /></group>}
    <Merki position={[0.7, -2.75, 0.4]} texti={a.t} flokkur={a.f} />
  </Svid>
}

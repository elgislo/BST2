import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { ekki, Ferill, gler, Grunnlina, Heili, lysa, stada, Svid, useSima } from './sameiginlegt/Heilanet'

/** Nikótín í blóði yfir sólarhring sem hefst klukkan sjö. Helmingunartími 2 klst. og stakir toppar á klukkustundar fresti. */
const blod = (skipti: number[], deilt: number) => (u: number) => skipti.reduce((s, k) => { const d = u * 24 - k; return d < 0 ? s : s + (1 - Math.exp(-d * 14)) * 2 ** (-d / 2) }, 0) / deilt
/** Vanlíðan yfir tólf vikur: hæst í fyrstu viku og að mestu gengin yfir eftir fjórar. */
const VANL = (u: number) => (1 - Math.exp(-u * 60)) * (0.94 * Math.exp(-((u / 0.2) ** 1.6)) + 0.05)
const EITT = blod([2], 1.55), DAGUR = blod(Array.from({ length: 16 }, (_, i) => i + 0.4), 3.75), NULL = () => 0
/** lina: hvar heilinn er í jafnvægi, vid: fjöldi viðtaka, sof: hve margir sofa, tepp: hve margir eru með nikótíni, u: staður á tólf vikna línu eða null ef klukkan gengur. */
const STIG = [
  { lina: 0, vid: 12, sof: 0, tepp: 0, f: NULL, tegund: 0, u: null, pirr: 0, um: 0.3, m: 'Viðtakarnir svara', p: 'Í jafnvægi', a: 'Einn sólarhringur' },
  { lina: 0.12, vid: 12, sof: 0.5, tepp: 0.6, f: EITT, tegund: 0, u: null, pirr: 0, um: 0.9, m: 'Opnast og sofna svo', p: 'Lyftist upp', a: 'Einn sólarhringur' },
  { lina: 0.8, vid: 15, sof: 0.88, tepp: 0.88, f: DAGUR, tegund: 0, u: null, pirr: 0, um: 0.35, m: 'Flestir sofa', p: 'Rétt nær línunni', a: 'Einn sólarhringur' },
  { lina: 0.8, vid: 15, sof: 0, tepp: 0, f: VANL, tegund: 1, u: 0.05, pirr: 1, um: 0.05, m: 'Allir vakna í einu', p: 'Langt undir línunni', a: '12 vikur' },
  { lina: 0.32, vid: 13, sof: 0, tepp: 0, f: VANL, tegund: 1, u: 0.33, pirr: 0.3, um: 0.2, m: 'Viðtökum fækkar', p: 'Línan sígur', a: '12 vikur' },
  { lina: 0, vid: 12, sof: 0, tepp: 0, f: VANL, tegund: 1, u: 1, pirr: 0.03, um: 0.32, m: 'Viðtakarnir svara', p: 'Í jafnvægi án nikótíns', a: '12 vikur' },
]
const TX = -2.35, BOTN = -3.5, HT = 1.55, R = 0.98, KX: [number, number] = [0.65, 4.35], KY = -3.1, KH = 1.45, VXY = (i: number): [number, number] => [(i % 5) * 0.62 - 1.24, Math.floor(i / 5) * 0.62 - 0.62]
const ROD = [0, 7, 14, 3, 11, 5, 9, 1, 13, 6, 2, 10, 4, 8, 12]

/** Lek tunna: nikótínið lyftir manneskjunni en lekur út. Með vana hækkar línan sem þarf til að líða venjulega og hún sígur aftur eftir að hætt er. */
export function Tunnan(e: Senueigindi) {
  const a = stada(STIG, e, 3), sima = useSima(), LI = useMjukt(a.lina, 0.7), P = useMjukt(a.pirr, 0.8), V = useMjukt(a.vid, 0.6), S = useMjukt(a.sof, 0.7), N = useMjukt(a.tepp, 0.8), T = useRef(0), H = useRef(0), fyrra = useRef(0), dropi = useRef(0)
  const vok = useRef<THREE.Mesh>(null), fleki = useRef<THREE.Group>(null), hringur = useRef<THREE.Group>(null), kula = useRef<THREE.Mesh>(null), yf = useRef<THREE.Mesh>(null)
  useEffect(() => { T.current = a.f === DAGUR ? 5.4 : 0.4 }, [a])
  const m = useMemo(() => ({ gl: gler('#c8d8ff', 0.13), v: new THREE.MeshPhysicalMaterial({ color: '#ffc23d', emissive: '#ffb020', emissiveIntensity: 0.22, transparent: true, opacity: 0.62, roughness: 0.15, clearcoat: 1, depthWrite: false }), yf: lysa('#ffdc7a', 0.35), t: lysa('#9a6a44', 0.05), j: lysa('#7a7488', 0.04), l: lysa('#7ee0a0', 0.6), k: lysa('#fff0c8', 0.8), h: lysa('#8a78a8', 0.05) }), [])
  const lit = useMemo(() => ({ vak: new THREE.Color('#5fd0a0'), sof: new THREE.Color('#5d5870'), reid: new THREE.Color('#ff6a5a') }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const u = (T.current / 14) % 1, til = a.tegund ? 0 : a.f(u)
    H.current += (til - H.current) * Math.min(1, dt * (a.tegund ? 1 : 7)); if (til - fyrra.current > 0.004) dropi.current = 1; else dropi.current = Math.max(0, dropi.current - dt * 3); fyrra.current = til
    const h = Math.max(0.012, H.current * HT)
    if (vok.current) { vok.current.scale.y = h; vok.current.position.y = h / 2 } if (yf.current) yf.current.position.y = h
    if (fleki.current) { fleki.current.position.y = h + 0.05 + 0.012 * Math.sin(T.current * 2); fleki.current.rotation.z = (h > 0.05 ? 0.025 : 0) * Math.sin(T.current * 1.4); fleki.current.position.x = 0.012 * P.current * Math.sin(T.current * 24) }
    if (hringur.current) hringur.current.position.y = 0.05 + LI.current * HT
    if (kula.current) { const w = a.u ?? u; kula.current.position.x += (KX[0] + (KX[1] - KX[0]) * w - kula.current.position.x) * (a.u === null ? 1 : Math.min(1, dt * 3)); const q = (kula.current.position.x - KX[0]) / (KX[1] - KX[0]); kula.current.position.y = KY + a.f(q) * KH }
  })
  const vak = (i: number) => ROD[i] / 15 >= S.current, til = (i: number) => THREE.MathUtils.clamp(V.current - i, 0, 1)
  return <Svid>
    <Heili p={[-2.3, 1.85, 0]} s={1.65} blik={0.4} ljos={{ djupkjarnar: ['#ffb347', a.um], midheili: ['#ffb347', a.um * 0.6], mandla: ['#ff6a5a', a.pirr] }} leidir={[{ k: [[0.04, 6.7, -0.08], [0.1, 6.9, 0.08], [0.15, 7.03, 0.2]], litur: '#ff9ad0', magn: a.um }]}
      merki={[{ p: [0.15, 7.03, 0.2], t: a.pirr > 0.5 ? 'Umbunin dofnar' : 'Umbun', hlid: -95 }, { p: [0.25, 6.85, 0.1], t: 'Mandla', hlid: 95, f: a.pirr > 0.5 ? 'fremst' : 'daufur' }]} />
    {/* Tunnan */}
    <group position={[TX, BOTN, 0.1]}>
      <mesh material={m.h} position={[0, -0.06, 0]} raycast={ekki}><cylinderGeometry args={[R + 0.14, R + 0.2, 0.12, 72]} /></mesh>
      <mesh material={m.gl} position={[0, HT / 2 + 0.12, 0]} raycast={ekki} renderOrder={6}><cylinderGeometry args={[R, R, HT + 0.24, 72, 1, true]} /></mesh>
      {[0.02, HT + 0.24].map((y) => <mesh key={y} material={m.j} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={ekki}><torusGeometry args={[R, 0.035, 16, 90]} /></mesh>)}
      <mesh ref={vok} material={m.v} raycast={ekki} renderOrder={4}><cylinderGeometry args={[R - 0.03, R - 0.03, 1, 72]} /></mesh><mesh ref={yf} rotation={[-Math.PI / 2, 0, 0]} material={m.yf} raycast={ekki}><circleGeometry args={[R - 0.03, 72]} /></mesh>
      <group ref={hringur}><mesh material={m.l} rotation={[Math.PI / 2, 0, 0]} raycast={ekki}><torusGeometry args={[R + 0.03, 0.028, 14, 100]} /></mesh>{!sima && <Merki position={[-R - 0.1, 0, 0.1]} hlid={-45} texti="Jafnvægi" flokkur="lina daufur" />}</group>
      <mesh material={m.j} position={[R + 0.1, 0.16, 0]} rotation={[0, 0, Math.PI / 2]} raycast={ekki}><cylinderGeometry args={[0.07, 0.07, 0.3, 28]} /></mesh>
      <group ref={fleki}><mesh material={m.t} raycast={ekki}><cylinderGeometry args={[0.42, 0.42, 0.07, 48]} /></mesh><Barn fullord s={0.66} p={[0, 0.04, 0]} snun={[0, 0.2, 0]} bolur="#6f8fd8" buxur="#3f4a6a" har="#2e2430" stelling={(t) => (a.pirr > 0.5 ? { hofud: -0.32 + 0.06 * Math.sin(t * 3), armarF: 0.55 + 0.12 * Math.sin(t * 5), armarU: 0.05 } : a.f === NULL || a.tegund ? { hofud: 0.03 * Math.sin(t) } : { armarU: 0.3 + 0.08 * Math.sin(t * 2), hofud: 0.03 * Math.sin(t) })} /></group>
      <Agnir n={16} litur="#ffc23d" ljos={0.5} f={(i, t, o) => { if (dropi.current < 0.15) return false; const u = (t * 1.3 + i / 16) % 1, y = 3.1 - (3.1 - H.current * HT) * u * u; o.position.set(0.62 + 0.12 * (slembi(i, 1) - 0.5), y, 0.1 + 0.1 * (slembi(i, 2) - 0.5)); o.scale.set(1, 1.35, 1) }}><sphereGeometry args={[0.055, 20, 14]} /></Agnir>
      <Agnir n={9} litur="#ffc23d" ljos={0.4} f={(i, t, o) => { if (H.current < 0.03) return false; const u = (t * 0.7 + i / 9) % 1; o.position.set(R + 0.27 + 0.16 * u, 0.13 - 0.55 * u * u, 0); o.scale.setScalar(1 - 0.5 * u) }}><sphereGeometry args={[0.045, 18, 12]} /></Agnir>
      {!sima && <Merki position={[R + 0.35, 0.42, 0.2]} texti="Lifrin hreinsar" flokkur="daufur" />}
      <Merki position={[sima ? 0.4 : 0, HT + 1.42, 0]} texti={a.p} flokkur={a.pirr > 0.5 ? 'fremst' : ''} />
    </group>
    {/* Himna með nikótínviðtökum, séð skáhallt að ofan. */}
    <group position={[2.5, 1.15, 0]} rotation={[0.75, 0, 0]}>
      <mesh material={m.h} position={[0, -0.12, 0]} raycast={ekki}><boxGeometry args={[3.5, 0.2, 2.2]} /></mesh>
      <Agnir n={75} litur="#ffffff" ljos={0.14} lita={(i, c) => { const v = Math.floor(i / 5); if (!vak(v)) c.copy(lit.sof); else c.copy(lit.vak).lerp(lit.reid, P.current) }} f={(i, t, o) => { const v = Math.floor(i / 5), s = til(v); if (s <= 0) return false; const [x, z] = VXY(v), k = (i % 5) * 1.2566, w = vak(v), r = w ? 0.135 + 0.012 * Math.sin(t * (2 + 6 * P.current) + v) : 0.112; o.position.set(x + r * Math.cos(k), 0.09, z + r * Math.sin(k)); o.scale.setScalar(s * (w ? 1 : 0.94)) }}><capsuleGeometry args={[0.068, 0.26, 10, 20]} /></Agnir>
      <Agnir n={15} litur="#ffd24a" ljos={0.35} r={0.072} f={(i, t, o) => { if (ROD[i] / 15 >= N.current || til(i) < 0.9) return false; const [x, z] = VXY(i); o.position.set(x + 0.17, 0.34 + 0.01 * Math.sin(t * 2 + i), z + 0.08) }} />
      <Agnir n={24} litur="#ff9d4a" ljos={0.4} r={0.04} f={(i, t, o) => { const v = i % 15; if (!vak(v) || til(v) < 0.9 || ROD[v] / 15 < N.current) return false; const u = (t * 0.3 + slembi(i, 1)) % 1, [x, z] = VXY(v), y = 0.32 + 1.1 * Math.abs(u - 0.5) * 2 - 0.2; o.position.set(x + (slembi(i, 2) - 0.5) * 0.7 * Math.abs(u - 0.5) * 2, Math.max(0.3, y), z + (slembi(i, 3) - 0.5) * 0.4 * Math.abs(u - 0.5) * 2); o.scale.setScalar(Math.min(1, 8 * Math.min(u, 1 - u))) }} />
    </group>
    <Merki position={[2.5, 2.75, 0]} texti={a.m} flokkur={a.pirr > 0.5 ? 'fremst' : ''} />
    <Grunnlina x={KX} y={KY - 0.06} /><Ferill x={KX} y={KY} h={KH} n={420} lit={a.tegund ? '#ff8a7a' : '#ffc23d'} f={a.f} fylling={0} r={0.038} /><mesh ref={kula} material={m.k} position={[KX[0], KY, 0.1]} raycast={ekki}><sphereGeometry args={[0.12, 28, 20]} /></mesh>
    <Merki position={[(KX[0] + KX[1]) / 2, KY + KH + 0.42, 0]} texti={a.tegund ? 'Vanlíðan eftir að hætt er' : 'Nikótín í blóði'} flokkur="daufur" />{!sima && <Merki position={[KX[1] - 0.4, KY - 0.35, 0]} texti={a.a} flokkur="daufur" />}
  </Svid>
}

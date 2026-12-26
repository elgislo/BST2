import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { ekki, Ferill, Grunnlina, Heili, lysa, stada, Svid, useSima, type P3 } from './sameiginlegt/Heilanet'
import { Rum } from './sameiginlegt/Rum'

/** fita: THC í fituvef, blod: THC í blóði, vid: CB1-viðtakar af 100, dr: hve líflegir draumarnir eru, vaka: andvaka, u: staður á fjögurra vikna línu. */
const STIG = [
  { fita: 0, blod: 0, vid: 100, dr: 0.35, vaka: 0, u: -1, f: 'Ekkert THC', p: 'Rólegur svefn', b: '100 viðtakar' },
  { fita: 0.16, blod: 0.9, vid: 100, dr: 0.12, vaka: 0, u: -1, f: 'THC sest í fituna', p: 'Sofnar fljótt', b: 'THC á viðtökunum' },
  { fita: 1, blod: 0.8, vid: 85, dr: 0.08, vaka: 0, u: -1, f: 'Fitan er full', p: 'Fáir draumar', b: '85 viðtakar eftir' },
  { fita: 0.72, blod: 0.3, vid: 94, dr: 1, vaka: 1, u: 4 / 28, f: 'Lekur hægt út', p: 'Andvaka og skrýtnir draumar', b: 'Viðtökum fjölgar' },
  { fita: 0.28, blod: 0.12, vid: 97, dr: 0.6, vaka: 0, u: 14 / 28, f: 'Lítið eftir', p: 'Sefur betur', b: 'Viðtökum fjölgar' },
  { fita: 0.03, blod: 0, vid: 100, dr: 0.35, vaka: 0, u: 1, f: 'Næstum tómt', p: 'Rólegur svefn', b: '100 viðtakar' },
]
const VANL = (u: number) => { const d = u * 28; return 0.1 + (0.9 * (1 - Math.exp(-((d / 2) ** 2)))) / (1 + Math.exp((d - 10) / 2)) }, REST = (u: number) => 0.92 * Math.exp(-u * 3.4)
const FITA: [number, number, number, number][] = [[0, 0.95, 0, 0.5], [-0.92, 0.9, -0.1, 0.45], [0.95, 0.88, -0.05, 0.47], [-0.48, 1.62, -0.15, 0.44], [0.5, 1.65, -0.1, 0.46], [-1.38, 1.5, -0.25, 0.38], [1.42, 1.52, -0.25, 0.38]]
const GOLF = -3.5, FX = 2.55, AEDY = 0.02, KX: [number, number] = [0.85, 4.35], KY = -3.05, KH = 1.5, SKY: P3 = [-1.75, GOLF + 2.3, 0]
const SKYBOLL: [number, number, number, number][] = [[0, 0, 0, 0.62], [-0.68, -0.08, 0, 0.46], [0.7, -0.05, 0, 0.48], [-0.32, 0.26, -0.1, 0.44], [0.36, 0.28, -0.1, 0.46], [-1.1, -0.16, 0, 0.3], [1.13, -0.14, 0, 0.31]]

/** THC hverfur hægt úr fituvef og fráhvörfin koma þess vegna seint og mjúkt. Svefninn og draumarnir sýna það best. */
export function Fordinn(e: Senueigindi) {
  const a = stada(STIG, e, 3), sima = useSima(), F = useMjukt(a.fita, 0.6), B = useMjukt(a.blod, 0.8), V = useMjukt(a.vid, 0.7), D = useMjukt(a.dr, 0.7), W = useMjukt(a.vaka, 0.9), T = useRef(0), vis = useRef<THREE.Group>(null), bylta = useRef<THREE.Group>(null), form = useRef<(THREE.Group | null)[]>([]), sky = useRef<THREE.Group>(null)
  const m = useMemo(() => ({ fr: new THREE.MeshPhysicalMaterial({ color: '#ffe2a0', emissive: '#ffd070', emissiveIntensity: 0.06, transparent: true, opacity: 0.24, roughness: 0.25, clearcoat: 0.8, depthWrite: false }), kj: lysa('#c98a5a', 0.08), ae: new THREE.MeshPhysicalMaterial({ color: '#e0506a', transparent: true, opacity: 0.24, roughness: 0.3, clearcoat: 0.6, depthWrite: false, side: THREE.DoubleSide }), sk: new THREE.MeshPhysicalMaterial({ color: '#b9b4d8', emissive: '#b9b4d8', emissiveIntensity: 0.12, transparent: true, opacity: 0.2, roughness: 0.7, depthWrite: false }), g: lysa('#3a3048', 0.04), f: lysa('#ff8a6a', 0.35), h: lysa('#7fd0ff', 0.35), t: lysa('#ff6a9a', 0.35), s: lysa('#ffd45a', 0.5), b: lysa('#8fe0a0', 0.35), k: lysa('#fff0c8', 0.8), kg: lysa('#c8ffa0', 0.7) }), [])
  const lit = useMemo(() => [new THREE.Color('#a09cc0'), new THREE.Color('#c08aff')], [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt * (0.35 + 1.5 * D.current); const t = T.current, d = D.current
    m.sk.color.copy(lit[0]).lerp(lit[1], d); m.sk.emissive.copy(m.sk.color); m.sk.opacity = 0.13 + 0.12 * d
    if (sky.current) sky.current.scale.setScalar(0.82 + 0.2 * d + 0.015 * Math.sin(t * 2))
    form.current.forEach((q, i) => { if (!q) return; const s = THREE.MathUtils.clamp(d * 6.2 - i, 0, 1), w = t * 0.55 + (i / 6) * Math.PI * 2; q.visible = s > 0.02; q.scale.setScalar(0.92 * s); q.position.set(0.82 * Math.cos(w), 0.06 + 0.2 * Math.sin(w * 1.7 + i), 0.24 * Math.sin(w) + 0.12); q.rotation.set(0.5 * d * Math.sin(t + i), 0.5 * Math.sin(t * 0.7 + i), (i % 2 ? 0.7 : -0.5) * d * Math.sin(t * 0.8 + i)) })
    if (bylta.current) bylta.current.rotation.y = 0.5 * W.current * Math.sin(T.current * 1.1)
    if (vis.current) { vis.current.visible = a.u >= 0; vis.current.position.x += (KX[0] + (KX[1] - KX[0]) * Math.max(0, a.u) - vis.current.position.x) * Math.min(1, dt * 3); const u = (vis.current.position.x - KX[0]) / (KX[1] - KX[0]); vis.current.children[0].position.y = VANL(u) * KH; vis.current.children[1].position.y = REST(u) * KH }
  })
  return <Svid>
    <Heili p={[-2.3, 1.85, 0]} s={1.7} blik={0.3} ljos={{ mandla: ['#ff6a5a', a.vaka * 0.9] }} merki={[{ p: [0.2, 7.5, 0.35], t: a.b, hlid: sima ? 0 : -95 }]}>
      {/* Hver punktur er einn af hundraði CB1-viðtaka í heilaberki. */}
      <Agnir n={100} litur="#5fd0ff" ljos={0.55} r={0.019} f={(i, t, o) => { const r = (i * 37) % 100, s = THREE.MathUtils.clamp(V.current - r, 0, 1); if (s <= 0) return false; const v = Math.acos(1 - 1.35 * ((i + 0.5) / 100)), w = i * 2.39996; o.position.set(0.5 * Math.sin(v) * Math.cos(w), 7.08 + 0.52 * Math.cos(v), -0.08 + 0.66 * Math.sin(v) * Math.sin(w)); o.scale.setScalar(s) }} />
      <Agnir n={100} litur="#a6e05a" ljos={0.7} r={0.014} f={(i, t, o) => { if (slembi(i, 5) > B.current * 0.7 || (i * 37) % 100 > V.current) return false; const v = Math.acos(1 - 1.35 * ((i + 0.5) / 100)), w = i * 2.39996; o.position.set(0.545 * Math.sin(v) * Math.cos(w), 7.08 + 0.565 * Math.cos(v), -0.08 + 0.71 * Math.sin(v) * Math.sin(w)); o.scale.setScalar(1 + 0.12 * Math.sin(t * 2 + i)) }} />
    </Heili>
    {/* Fituvefur og æð. */}
    <group position={[FX, 0.25, 0]}>
      {FITA.map(([x, y, z, r], i) => <group key={i} position={[x, y, z]}><mesh material={m.fr} raycast={ekki} renderOrder={5}><sphereGeometry args={[r, 48, 36]} /></mesh><mesh material={m.kj} position={[r * 0.72, -r * 0.55, r * 0.35]} scale={[1, 0.6, 1]} raycast={ekki}><sphereGeometry args={[0.075, 24, 18]} /></mesh></group>)}
      <Agnir n={84} litur="#a6e05a" ljos={0.35} r={0.072} f={(i, t, o) => { const s = THREE.MathUtils.clamp(F.current * 84 - ((i * 25) % 84), 0, 1); if (s <= 0) return false; const [x, y, z, r] = FITA[i % 7], k = Math.floor(i / 7), q = r * 0.74 * Math.cbrt((k + 0.6) / 12), v = Math.acos(1 - 2 * ((k + 0.5) / 12)), w = k * 2.4 + t * 0.12; o.position.set(x + q * Math.sin(v) * Math.cos(w), y + q * Math.cos(v), z + q * Math.sin(v) * Math.sin(w)); o.scale.setScalar(s) }} />
      <mesh material={m.ae} position={[0, AEDY, 0]} rotation={[0, 0, Math.PI / 2]} raycast={ekki} renderOrder={6}><cylinderGeometry args={[0.3, 0.3, 3.9, 48, 1, true]} /></mesh>
      <Agnir n={34} litur="#e0483e" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.11) % 1, w = slembi(i, 2) * 6.28, r = 0.19 * Math.sqrt(slembi(i, 3)); o.position.set(1.9 - 3.8 * u, AEDY + r * Math.cos(w), r * Math.sin(w)); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, 10 * Math.min(u, 1 - u))) }}><sphereGeometry args={[0.075, 20, 12]} /></Agnir>
      <Agnir n={46} litur="#a6e05a" ljos={0.6} r={0.045} f={(i, t, o) => { if (slembi(i, 4) > B.current) return false; const u = (slembi(i, 1) + t * 0.11) % 1, w = slembi(i, 2) * 6.28, r = 0.22 * Math.sqrt(slembi(i, 3)); o.position.set(1.9 - 3.8 * u, AEDY + r * Math.cos(w), r * Math.sin(w)); o.scale.setScalar(Math.min(1, 10 * Math.min(u, 1 - u))) }} />
      <Agnir n={14} litur="#a6e05a" ljos={0.5} r={0.05} f={(i, t, o) => { if (a.u < 0 && a.fita !== 0.16) return false; if (F.current < 0.02 || slembi(i, 6) > 0.3 + F.current) return false; const u = (slembi(i, 1) + t * 0.13) % 1, w = a.u < 0 ? 1 - u : u, x = [-0.92, 0, 0.95][i % 3] + (slembi(i, 2) - 0.5) * 0.4; o.position.set(x, 0.6 - 0.55 * w, 0.15); o.scale.setScalar(Math.min(1, 8 * Math.min(u, 1 - u))) }} />
      <Merki position={[0, 2.4, 0.2]} texti={a.f} flokkur={a.vaka ? 'fremst' : ''} />
    </group>
    {/* Svefninn */}
    <mesh material={m.g} position={[-2.35, GOLF - 0.05, 0.2]} raycast={ekki}><boxGeometry args={[3.6, 0.1, 1.7]} /></mesh>
    <Rum p={[-2.75, GOLF, 0.2]} ibui saeng="#5a7a68" />
    <group position={[-1.75, GOLF + 0.82, 0.2]} rotation={[0, Math.PI / 2, 0]}><group rotation={[-Math.PI / 2, 0, 0]}><group ref={bylta}><Barn fullord sofandi={!a.vaka} s={0.95} bolur="#7a9a5a" har="#6a4028" stelling={() => ({ armarF: 0.05 })} /></group></group></group>
    {[[-3.0, 1.35, 0.06], [-2.8, 1.52, 0.09], [-2.55, 1.72, 0.12]].map(([x, y, r]) => <mesh key={x} material={m.sk} position={[x, GOLF + y, 0.2]} raycast={ekki}><sphereGeometry args={[r, 28, 20]} /></mesh>)}
    <group ref={sky} position={SKY}>
      {SKYBOLL.map(([x, y, z, r], i) => <mesh key={i} material={m.sk} position={[x, y, z]} raycast={ekki} renderOrder={7}><sphereGeometry args={[r, 40, 28]} /></mesh>)}
      <group ref={(q) => { form.current[0] = q }}><mesh material={m.f} scale={[1.6, 0.9, 0.5]} raycast={ekki}><sphereGeometry args={[0.11, 28, 20]} /></mesh><mesh material={m.f} position={[0.23, 0, 0]} rotation={[0, 0, Math.PI / 2]} raycast={ekki}><coneGeometry args={[0.1, 0.14, 24]} /></mesh></group>
      <group ref={(q) => { form.current[1] = q }}><mesh material={m.s} raycast={ekki}><sphereGeometry args={[0.13, 32, 24]} /></mesh></group>
      <group ref={(q) => { form.current[2] = q }}><mesh material={m.h} raycast={ekki}><boxGeometry args={[0.24, 0.18, 0.2]} /></mesh><mesh material={m.t} position={[0, 0.17, 0]} rotation={[0, Math.PI / 4, 0]} raycast={ekki}><coneGeometry args={[0.21, 0.17, 4]} /></mesh></group>
      <group ref={(q) => { form.current[3] = q }}>{[0, 1, 2, 3].map((i) => <mesh key={i} material={m.b} position={[-0.15 + i * 0.09, -0.12 + i * 0.075, 0]} raycast={ekki}><boxGeometry args={[0.1, 0.05, 0.2]} /></mesh>)}</group>
      <group ref={(q) => { form.current[4] = q }}><mesh material={m.t} raycast={ekki}><sphereGeometry args={[0.18, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh><mesh material={m.h} position={[0, -0.1, 0]} raycast={ekki}><cylinderGeometry args={[0.012, 0.012, 0.28, 12]} /></mesh></group>
      <group ref={(q) => { form.current[5] = q }}><mesh material={m.h} raycast={ekki}><torusKnotGeometry args={[0.09, 0.032, 90, 14]} /></mesh></group>
    </group>
    <Merki position={[-1.75, GOLF + 3.12, 0.2]} texti={a.p} flokkur={a.vaka ? 'fremst' : ''} />
    <Grunnlina x={KX} y={KY - 0.06} /><Ferill x={KX} y={KY} h={KH} lit="#a6e05a" f={REST} fylling={0} r={0.036} /><Ferill x={KX} y={KY} h={KH} lit="#ff8a7a" f={VANL} fylling={0} r={0.036} z={0.05} />
    <group ref={vis} position={[KX[0], KY, 0.12]}>{[m.k, m.kg].map((q, i) => <mesh key={i} material={q} raycast={ekki}><sphereGeometry args={[0.1, 28, 20]} /></mesh>)}</group>
    {!sima && <><Merki position={[KX[0] + 0.3, KY - 0.35, 0]} texti="Dagur 1" flokkur="daufur" /><Merki position={[KX[1] - 0.3, KY - 0.35, 0]} texti="4 vikur" flokkur="daufur" /></>}
  </Svid>
}

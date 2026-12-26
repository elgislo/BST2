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

/** Adenósín yfir sólarhring sem hefst klukkan sjö: hækkar í 16 tíma vöku og fellur í svefni. */
const AD = (u: number) => { const h = u * 24; return h < 16 ? 0.12 + 0.76 * (h / 16) : 0.12 + 0.76 * Math.exp(-(h - 16) / 2.4) }
/** Koffín eftir bolla á klukkustundunum k, með fjögurra tíma helmingunartíma. */
const KOF = (k: number[], deilt: number) => (u: number) => k.reduce((s, q) => { const d = u * 24 - q; return d < 0 ? s : s + (1 - Math.exp(-d * 2.5)) * 2 ** (-d / 4) }, 0) / deilt
const EINN = KOF([1], 1.15), MARGIR = KOF([0.8, 3, 7], 3.1), EKKERT = () => 0
const F1 = (u: number) => AD(u) * (1 - EINN(u)), F2 = (u: number) => Math.min(1, 0.2 + 1.05 * AD(u)) * (1 - 1.1 * MARGIR(u))
/** Fráhvörf yfir níu daga: byrja eftir hálfan sólarhring, eru mest á öðrum degi og fjara svo út. */
const VERK = (u: number) => { const d = u * 9, a = THREE.MathUtils.smoothstep(d, 0.4, 1.4); return a * 0.95 * Math.exp(-((Math.max(0, d - 1.5) / 2.9) ** 1.6)) }
/** vid: fjöldi viðtaka, aed: vídd æðar, verk: höfuðverkur, arv: árvekni, tegund 0 er sólarhringur og 1 er níu dagar, u er staður á níu daga línunni. */
const STIG = [
  { vid: 8, f: AD, k: EKKERT, tegund: 0, u: null, aed: 0.3, verk: 0, arv: 0.35, bolli: 0, m: 'Adenósín sest í sætin', p: 'Syfjan kemur að kvöldi', v: 'Venjuleg vídd' },
  { vid: 8, f: F1, k: EINN, tegund: 0, u: null, aed: 0.23, verk: 0, arv: 0.7, bolli: 1, m: 'Koffín er í sætunum', p: 'Vakandi', v: 'Æðin þrengist' },
  { vid: 11, f: F2, k: MARGIR, tegund: 0, u: null, aed: 0.24, verk: 0, arv: 0.5, bolli: 1, m: 'Sætunum fjölgar', p: 'Eins og áður, með kaffi', v: 'Þröng af koffíni' },
  { vid: 11, f: VERK, k: EKKERT, tegund: 1, u: 0.09, aed: 0.36, verk: 0.5, arv: 0.12, bolli: 2, m: 'Adenósín kemst að', p: 'Þoka og þreyta', v: 'Æðin víkkar' },
  { vid: 11, f: VERK, k: EKKERT, tegund: 1, u: 0.17, aed: 0.43, verk: 1, arv: 0.05, bolli: 2, m: 'Öll sætin full af þreytuboðum', p: 'Höfuðverkur', v: 'Æðin er víð' },
  { vid: 8, f: VERK, k: EKKERT, tegund: 1, u: 1, aed: 0.3, verk: 0, arv: 0.6, bolli: 0, m: 'Aftur í jafnvægi', p: 'Vakandi án koffíns', v: 'Venjuleg vídd' },
]
const REITIR = [0, 2, 5, 7, 8, 10, 3, 9, 1, 6, 11], ROD = [0, 5, 2, 7, 4, 1, 6, 3, 8, 10, 9]
const SAETI = (v: number): [number, number] => { const c = REITIR[v]; return [(c % 4) * 0.8 - 1.2, Math.floor(c / 4) * 0.68 - 0.68] }
const SKAL = [[0, 0], [0.2, 0], [0.25, 0.08], [0.26, 0.26], [0.23, 0.3], [0.19, 0.27], [0.17, 0.13], [0, 0.09]].map(([x, y]) => new THREE.Vector2(x, y))
const KRUS = [[0, 0], [0.2, 0], [0.22, 0.02], [0.235, 0.4], [0.215, 0.41], [0.2, 0.05], [0, 0.04]].map(([x, y]) => new THREE.Vector2(x, y))
const KX: [number, number] = [0.75, 4.35], KY = -3.15, KH = 1.15, AY = -0.62, GOLF = -3.45

/** Koffín situr í sæti adenósíns. Heilinn bætir við sætum og þegar koffínið vantar verða þreytuboðin of sterk og æðin víkkar. */
export function Bollinn(e: Senueigindi) {
  const a = stada(STIG, e, 4), sima = useSima(), VID = useMjukt(a.vid, 0.6), V = useMjukt(a.verk, 0.8), AE = useMjukt(a.aed, 0.7), T = useRef(0)
  const sa = useRef({ a: new Float32Array(11), k: new Float32Array(11) }), kula = useRef<THREE.Mesh>(null), aed = useRef<THREE.Group>(null), hringir = useRef<(THREE.Mesh | null)[]>([]), vok = useRef<THREE.Mesh>(null)
  useEffect(() => { T.current = 2.4 }, [a])
  const m = useMemo(() => ({ h: lysa('#8a78a8', 0.05), bo: lysa('#8a5a3e', 0.05), kr: lysa('#f1ece4', 0.08), kaffi: lysa('#3a1f12', 0.03), vatn: lysa('#8fc8f0', 0.2), gl: gler('#ff9a9a', 0.22), v: lysa('#c8505a', 0.08), k: lysa('#fff0c8', 0.8) }), [])
  const g = useMemo(() => ({ skal: new THREE.LatheGeometry(SKAL, 48), krus: new THREE.LatheGeometry(KRUS, 56) }), []), lit = useMemo(() => ({ laus: new THREE.Color('#5d5870'), ad: new THREE.Color('#4f8cff'), ko: new THREE.Color('#a87a4c') }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const u = (T.current / 16) % 1, ko = a.k(u) * 0.7, ad = a.tegund ? 0.25 + 0.75 * a.verk : AD(u) * (a.vid > 8 ? 1.15 : 1)
    for (let i = 0; i < 11; i++) { const q = (ROD[i] + 0.5) / Math.max(8, a.vid), k = q < ko, b = !k && q > 1 - ad * (1 - ko); sa.current.k[i] += ((k ? 1 : 0) - sa.current.k[i]) * Math.min(1, dt * 3); sa.current.a[i] += ((b ? 1 : 0) - sa.current.a[i]) * Math.min(1, dt * 3) }
    const r = AE.current * (1 + 0.05 * V.current * Math.sin(T.current * 5)); if (aed.current) aed.current.scale.set(1, r, r); hringir.current.forEach((q) => q?.scale.setScalar(r + 0.02))
    if (vok.current) { const h = a.bolli === 2 ? 0.05 : 0.34; vok.current.position.y += (h - vok.current.position.y) * Math.min(1, dt * 3) }
    if (kula.current) { const w = a.u ?? u; kula.current.position.x += (KX[0] + (KX[1] - KX[0]) * w - kula.current.position.x) * (a.u === null ? 1 : Math.min(1, dt * 3)); const q = (kula.current.position.x - KX[0]) / (KX[1] - KX[0]); kula.current.position.y = KY + a.f(q) * KH }
  })
  const til = (i: number) => THREE.MathUtils.clamp(VID.current - i, 0, 1)
  return <Svid>
    <Heili p={[-2.3, 1.85, 0]} s={1.65} blik={0.4} ljos={{ ennisblad: a.verk > 0 ? ['#ff6a5a', a.verk * 0.8] : ['#ffc97a', a.arv], djupkjarnar: ['#ffb347', a.arv * 0.8] }}
      merki={[{ p: [0.1, 7.5, 0.72], t: a.verk > 0 ? 'Verkur og þoka' : 'Árvekni', hlid: 95, f: a.verk > 0.5 ? 'fremst' : 'daufur' }]} />
    {/* Manneskja við borð með bolla */}
    <group position={[-2.35, GOLF, 0]}>
      <Barn fullord s={0.98} p={[-0.25, -0.05, -0.35]} snun={[0, 0.12, 0]} bolur="#5f9a8a" buxur="#3f4a6a" har="#4a2e22" sofandi={a.verk > 0.8} stelling={(t) => (a.verk > 0.8 ? { hofud: 0.42 + 0.03 * Math.sin(t), armarF: 2.35, armarU: -0.28 } : a.verk > 0 ? { hofud: 0.34 + 0.06 * Math.sin(t * 0.7), armarF: 0.5 } : { hofud: 0.04 * Math.sin(t), armarF: 0.75 + 0.05 * Math.sin(t * 1.4) })} />
      <mesh material={m.bo} position={[0.1, 0.78, 0.2]} raycast={ekki}><boxGeometry args={[2.7, 0.09, 0.95]} /></mesh><mesh material={m.bo} position={[0.1, 0.4, 0.55]} raycast={ekki}><boxGeometry args={[2.5, 0.68, 0.06]} /></mesh>
      <group position={[0.72, 0.83, 0.32]} scale={1.15}>
        <mesh geometry={g.krus} material={m.kr} raycast={ekki} /><mesh material={m.kr} position={[0.27, 0.2, 0]} raycast={ekki}><torusGeometry args={[0.1, 0.026, 14, 40]} /></mesh>
        <mesh ref={vok} material={a.bolli ? m.kaffi : m.vatn} position={[0, 0.34, 0]} rotation={[-Math.PI / 2, 0, 0]} raycast={ekki}><circleGeometry args={[0.2, 48]} /></mesh>
        <Agnir n={26} litur="#f4ece4" ljos={0.12} gegn={0.2} f={(i, t, o) => { if (a.bolli !== 1) return false; const u = (t * 0.22 + i / 26) % 1; o.position.set(0.1 * Math.sin(u * 7 + slembi(i, 1) * 2) + 0.12 * (slembi(i, 2) - 0.5), 0.42 + 0.85 * u, 0.08 * (slembi(i, 3) - 0.5)); o.scale.setScalar(Math.sin(u * Math.PI) * (0.6 + u)) }}><sphereGeometry args={[0.07, 18, 14]} /></Agnir>
      </group>
      <Merki position={[-0.1, 2.12, 0]} texti={a.p} flokkur={a.verk > 0.5 ? 'fremst' : ''} />{!sima && <Merki position={[1.5, 1.05, 0.3]} texti={['Vatn', 'Kaffi', 'Tómur bolli'][a.bolli]} flokkur="daufur" />}
    </group>
    {/* Himna með adenósínviðtökum, séð skáhallt að ofan */}
    <group position={[2.55, 1.35, 0]} rotation={[0.72, 0, 0]}>
      <mesh material={m.h} position={[0, -0.1, 0]} raycast={ekki}><boxGeometry args={[3.5, 0.2, 2.2]} /></mesh>
      <Agnir n={11} litur="#ffffff" ljos={0.2} lita={(i, c) => { c.copy(lit.laus).lerp(lit.ko, sa.current.k[i] * 0.6).lerp(lit.ad, sa.current.a[i]) }} f={(i, _t, o) => { const s = til(i); if (s <= 0) return false; const [x, z] = SAETI(i); o.position.set(x, 0, z); o.scale.setScalar(s) }}><primitive object={g.skal} attach="geometry" /></Agnir>
      <Agnir n={11} litur="#6fa8ff" ljos={0.6} f={(i, t, o) => { const s = sa.current.a[i] * til(i); if (s < 0.02) return false; const [x, z] = SAETI(i); o.position.set(x, 0.25 + (1 - s) * 1.1 + 0.012 * Math.sin(t * 3 + i), z); o.scale.setScalar(Math.min(1, s * 2)) }}><sphereGeometry args={[0.145, 28, 20]} /></Agnir>
      <Agnir n={11} litur="#e0a45c" ljos={0.35} f={(i, t, o) => { const s = sa.current.k[i] * til(i); if (s < 0.02) return false; const [x, z] = SAETI(i); o.position.set(x, 0.27 + (1 - s) * 1.1, z); o.rotation.set(0.15, 0.3 * Math.sin(t + i), 0); o.scale.setScalar(Math.min(1, s * 2)) }}><cylinderGeometry args={[0.17, 0.17, 0.13, 6]} /></Agnir>
      <Agnir n={12} litur="#6fa8ff" ljos={0.4} f={(i, t, o) => { if (i / 12 > (a.tegund ? 0.4 + 0.6 * a.verk : AD((T.current / 16) % 1))) return false; o.position.set((slembi(i, 1) - 0.5) * 3.3 + 0.15 * Math.sin(t * 0.8 + i), 0.75 + 0.35 * slembi(i, 2) + 0.08 * Math.sin(t + i * 2), (slembi(i, 3) - 0.5) * 1.7) }}><sphereGeometry args={[0.075, 20, 14]} /></Agnir>
    </group>
    <Merki position={[2.55, 2.95, 0]} texti={a.m} flokkur={a.verk > 0.5 ? 'fremst' : ''} />
    {/* Æð í heila sem þrengist og víkkar */}
    <group position={[2.55, AY, 0.1]}>
      <group ref={aed}><mesh material={m.gl} rotation={[0, 0, Math.PI / 2]} raycast={ekki} renderOrder={5}><cylinderGeometry args={[1, 1, 3.5, 56, 1, true]} /></mesh></group>
      {Array.from({ length: 9 }, (_, i) => <mesh key={i} ref={(q) => { hringir.current[i] = q }} material={m.v} position={[-1.6 + i * 0.4, 0, 0]} rotation={[0, Math.PI / 2, 0]} raycast={ekki}><torusGeometry args={[1, 0.11, 14, 60]} /></mesh>)}
      <Agnir n={46} litur="#e2404c" ljos={0.25} f={(i, t, o) => { const u = (t * (0.13 + 0.09 * V.current) + slembi(i, 1)) % 1, h = slembi(i, 2) * 6.283, r = Math.sqrt(slembi(i, 3)) * Math.max(0.05, AE.current - 0.11); o.position.set(-1.72 + 3.44 * u, r * Math.cos(h), r * Math.sin(h)); o.rotation.set(t + i, i, t * 0.7); o.scale.set(1, 0.42, 1).multiplyScalar(Math.min(1, 14 * Math.min(u, 1 - u))) }}><sphereGeometry args={[0.088, 20, 14]} /></Agnir>
    </group>
    <Merki position={[2.55, AY + 0.62, 0.2]} texti={a.v} flokkur={a.verk > 0.5 ? 'fremst' : 'daufur'} />
    <Grunnlina x={KX} y={KY - 0.06} /><Ferill x={KX} y={KY} h={KH} n={260} lit={a.tegund ? '#ff8a7a' : '#6fa8ff'} f={a.f} fylling={0} r={0.038} /><mesh ref={kula} material={m.k} position={[KX[0], KY, 0.1]} raycast={ekki}><sphereGeometry args={[0.12, 28, 20]} /></mesh>
    <Merki position={[(KX[0] + KX[1]) / 2, KY + KH + 0.4, 0]} texti={a.tegund ? 'Fráhvörf í níu daga' : 'Syfja yfir sólarhring'} flokkur="daufur" />
  </Svid>
}

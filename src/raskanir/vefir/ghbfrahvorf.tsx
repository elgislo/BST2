import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { ekki, Heili, lysa, stada, Svid, useSima } from './sameiginlegt/Heilanet'
import { Rum } from './sameiginlegt/Rum'

/** Magn GHB klukkan h þegar það er tekið á tímunum k. Helmingurinn hverfur á um 40 mínútum. */
const MAGN = (k: number[]) => (h: number) => Math.min(1, k.reduce((s, q) => { const d = (h - q + 24) % 24; return s + (1 - Math.exp(-d * 6)) * 2 ** (-d / 0.65) * 1.25 }, 0))
const NOTT = (h: number) => (h >= 23 || h < 7 ? 1 : 0), SLITID = (h: number) => (NOTT(h) && h % 3 > 0.9 ? 0.85 : 0), VAKA = () => 0, BROT = (h: number) => (Math.floor(h) === 4 || Math.floor(h) === 13 ? 0.5 : 0)
const EITT = MAGN([22]), OFT = MAGN([0, 3, 6, 9, 12, 15, 18, 21])
/** l: hvað situr á viðtökunum fjórum (0 ekkert, 1 GABA, 2 GHB), d: hve daufir þeir eru, hem: styrkur bremsunnar, tid: tíðni boða, st: staða manneskjunnar. */
const STIG = [
  { sv: NOTT, g: VAKA, l: [1, 0, 1, 0], d: 0, hem: 0.5, tid: 0.35, st: 'sefur', k: 'Samfelldur svefn', p: 'Sefur nóttina', b: 'Bremsan svarar', h: 'Í jafnvægi' },
  { sv: NOTT, g: EITT, l: [2, 2, 2, 2], d: 0, hem: 1, tid: 0.1, st: 'sefur', k: 'Einn toppur', p: 'Sofnar fast', b: 'Bremsan í botni', h: 'Bældur heili' },
  { sv: SLITID, g: OFT, l: [2, 2, 2, 2], d: 1, hem: 0.5, tid: 0.35, st: 'vaknar', k: 'Á þriggja tíma fresti', p: 'Vaknar aftur og aftur', b: 'Bremsan svarar verr', h: 'Þarf GHB til að róast' },
  { sv: VAKA, g: VAKA, l: [1, 0, 1, 0], d: 1, hem: 0.12, tid: 0.75, st: 'skelfur', k: 'Enginn svefn', p: 'Skjálfti og kvíði', b: 'Bremsan er laus', h: 'Heilinn örvast' },
  { sv: BROT, g: VAKA, l: [1, 0, 0, 0], d: 1, hem: 0.04, tid: 1, st: 'spitali', k: 'Dagur og nótt ruglast', p: 'Á sjúkrahúsi', b: 'Of mörg boð', h: 'Ofvirkur heili' },
  { sv: NOTT, g: VAKA, l: [1, 0, 1, 0], d: 0, hem: 0.5, tid: 0.35, st: 'sefur', k: 'Svefninn kemur aftur', p: 'Sefur nóttina', b: 'Bremsan svarar', h: 'Í jafnvægi' },
]
const GOLF = -3.5, KX = 2.55, KY = 1.45, R = 1.02, HX = 2.55, HY = -1.55, RX = [-1.32, -0.44, 0.44, 1.32], HORNH = (h: number) => Math.PI / 2 - (h / 24) * Math.PI * 2

/** Sólarhringsklukka með svefni og GHB, og bremsa taugafrumunnar. Með tíðri notkun slitnar nóttin og þegar efnið hverfur losnar bremsan. */
export function Vakan(e: Senueigindi) {
  const a = stada(STIG, e, 4), sima = useSima(), HE = useMjukt(a.hem, 0.8), TI = useMjukt(a.tid, 0.8), OF = useMjukt(Math.max(0, (a.tid - 0.4) / 0.6), 0.8), T = useRef(0), F = useRef(0)
  const visir = useRef<THREE.Group>(null), midja = useRef<THREE.Mesh>(null), sv = useRef(new Float32Array(48)), gh = useRef(new Float32Array(144)), lig = useRef<(THREE.Mesh | null)[]>([]), vid = useRef<(THREE.Group | null)[]>([])
  const m = useMemo(() => ({ hr: lysa('#4a4260', 0.05), v: lysa('#fff0c8', 0.6), mid: lysa('#ffd070', 0.45), him: lysa('#8a78a8', 0.05), v1: lysa('#e08aa0', 0.1), v2: lysa('#b0607c', 0.08), d1: lysa('#7a6a78', 0.03), gang: lysa('#8f7ad0', 0.1), gaba: lysa('#ffa04a', 0.55), ghb: lysa('#5fd6e8', 0.6), stal: lysa('#c8ccd8', 0.08), poki: lysa('#bfe6ff', 0.25), skja: lysa('#142a24', 0.1), l: lysa('#7ee0a0', 0.8) }), [])
  const lit = useMemo(() => ({ svefn: new THREE.Color('#2447ee'), vaka: new THREE.Color('#1e1822'), ro: new THREE.Color('#8fd0c8'), of: new THREE.Color('#ff6a5a'), sol: new THREE.Color('#ffd070'), tungl: new THREE.Color('#8fa4ff') }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const h = (T.current / 16) * 24 % 24
    for (let i = 0; i < 48; i++) sv.current[i] += (a.sv(i / 2 + 0.25) - sv.current[i]) * Math.min(1, dt * 2.5)
    for (let i = 0; i < 144; i++) gh.current[i] += (a.g(i / 6) - gh.current[i]) * Math.min(1, dt * 2.5)
    if (visir.current) visir.current.rotation.z = HORNH(h) - Math.PI / 2
    const dag = 0.5 - 0.5 * Math.cos((h / 24) * Math.PI * 2); m.mid.color.copy(lit.tungl).lerp(lit.sol, dag); m.mid.emissive.copy(m.mid.color)
    F.current += dt * (0.05 + 0.14 * TI.current)
    lig.current.forEach((l, i) => { if (!l) return; const s = a.l[i] ? 1 : 0.001; l.scale.setScalar(l.scale.x + (s - l.scale.x) * Math.min(1, dt * 4)); if (a.l[i]) l.material = a.l[i] === 1 ? m.gaba : m.ghb })
    vid.current.forEach((r, i) => { if (r) r.rotation.z = (a.l[i] && !(a.d && i % 2) ? 0.035 : 0) * Math.sin(T.current * 3 + i) })
  })
  return <Svid>
    <Heili p={[-2.3, 1.85, 0]} s={1.65} blik={0.4 + 0.5 * a.tid} ljos={a.tid > 0.5 ? { ennisblad: ['#ff6a5a', a.tid * 0.8], hreyfiborkur: ['#ff6a5a', a.tid * 0.8] } : { stuka: ['#6a8aff', a.hem * 0.6] }} />
    <Merki position={[-2.3, 3.05, 0]} texti={a.h} flokkur={a.tid > 0.6 ? 'fremst' : 'daufur'} />
    {/* Sólarhringurinn. Miðnætti er efst. */}
    <group position={[KX, KY, 0]} rotation={[-0.12, -0.1, 0]}>
      <mesh material={m.hr} raycast={ekki}><torusGeometry args={[R - 0.17, 0.03, 16, 100]} /></mesh>
      <Agnir n={48} litur="#ffffff" ljos={0.05} lita={(i, c) => { c.copy(lit.vaka).lerp(lit.svefn, sv.current[i]) }} f={(i, _t, o) => { const w = HORNH(i / 2 + 0.25); o.position.set(R * Math.cos(w), R * Math.sin(w), 0); o.rotation.set(0, 0, w); o.scale.set(1, 1, 0.7 + 0.9 * sv.current[i]) }}><boxGeometry args={[0.2, 0.115, 0.16]} /></Agnir>
      <Agnir n={144} litur="#5fd6e8" ljos={0.16} f={(i, _t, o) => { const g = gh.current[i]; if (g < 0.03) return false; const w = HORNH(i / 6), l = 0.4 * g; o.position.set((R + 0.13 + l / 2) * Math.cos(w), (R + 0.13 + l / 2) * Math.sin(w), 0); o.rotation.set(0, 0, w); o.scale.set(l, 1, 1) }}><boxGeometry args={[1, 0.042, 0.1]} /></Agnir>
      <group ref={visir}><mesh material={m.v} position={[0, 0.42, 0.06]} raycast={ekki}><capsuleGeometry args={[0.024, 0.7, 8, 16]} /></mesh></group>
      <mesh ref={midja} material={m.mid} raycast={ekki}><sphereGeometry args={[0.17, 36, 26]} /></mesh>
    </group>
    <Merki position={[KX, KY + 1.7, 0]} texti={a.k} flokkur={a.tid > 0.6 ? 'fremst' : ''} />
    {!sima && <><Merki position={[KX, KY + R - 0.33, 0.1]} texti="Miðnætti" flokkur="daufur" /><Merki position={[KX, KY - R + 0.33, 0.1]} texti="Hádegi" flokkur="daufur" /></>}
    {/* Himna taugafrumu með GABA-B-viðtökum og kalíumgöngum */}
    <group position={[HX, HY, 0]} rotation={[0.12, 0, 0]}>
      <mesh material={m.him} raycast={ekki}><boxGeometry args={[3.7, 0.3, 0.9]} /></mesh>
      {RX.map((x, i) => { const dauf = a.d === 1 && i % 2 === 1; return <group key={x}>
        <group ref={(q) => { vid.current[i] = q }} position={[x, 0, 0.12]}>{[-1, 1].map((h) => <group key={h} position={[h * 0.12, 0, 0]}><mesh material={dauf ? m.d1 : h < 0 ? m.v1 : m.v2} raycast={ekki}><capsuleGeometry args={[0.085, 0.42, 10, 24]} /></mesh><mesh material={dauf ? m.d1 : h < 0 ? m.v1 : m.v2} position={[0, 0.42, 0]} rotation={[0, 0, h * 0.25]} raycast={ekki}><capsuleGeometry args={[0.1, 0.13, 12, 26]} /></mesh><mesh material={dauf ? m.d1 : h < 0 ? m.v1 : m.v2} position={[h * 0.04, 0.68, 0]} rotation={[0, 0, -h * 0.35]} raycast={ekki}><capsuleGeometry args={[0.095, 0.1, 12, 26]} /></mesh></group>)}
          <mesh ref={(q) => { lig.current[i] = q }} material={m.gaba} position={[-0.02, 0.56, 0.16]} raycast={ekki}><sphereGeometry args={[0.085, 28, 20]} /></mesh></group>
        {i < 3 && <mesh material={m.gang} position={[x + 0.44, 0, 0.12]} raycast={ekki}><cylinderGeometry args={[0.11, 0.11, 0.42, 28, 1, true]} /></mesh>}</group> })}
      <Agnir n={36} litur="#c79bff" ljos={0.5} r={0.055} f={(i, t, o) => { if ((i * 7) % 36 >= HE.current * 36) return false; const u = (t * 0.28 + slembi(i, 1)) % 1, x = RX[i % 3] + 0.44, v = Math.max(0, u - 0.5) * 2; o.position.set(x + (slembi(i, 2) - 0.5) * (0.08 + 0.5 * v * v), -0.6 + 1.5 * u, 0.12 + (slembi(i, 3) - 0.5) * 0.08); o.scale.setScalar(Math.min(1, 7 * Math.min(u, 1 - u))) }} />
      <mesh material={m.hr} position={[0, -1.45, 0.1]} rotation={[0, 0, Math.PI / 2]} raycast={ekki}><capsuleGeometry args={[0.026, 3.6, 8, 16]} /></mesh>
      {/* Hver toppur er eitt boð. Þeim fjölgar þegar bremsan losnar. */}
      <Agnir n={16} litur="#ffffff" ljos={0.12} lita={(_i, c) => { c.copy(lit.ro).lerp(lit.of, OF.current) }} f={(i, _t, o) => { const N = 2 + 13 * TI.current, s = THREE.MathUtils.clamp(N - i, 0, 1); if (s <= 0) return false; const u = 1 - ((i / Math.max(N, i + 1) + F.current) % 1); o.position.set(-1.8 + 3.6 * u, -1.45 + 0.26 * s, 0.1); o.scale.setScalar(s * Math.min(1, 14 * Math.min(u, 1 - u))) }}><coneGeometry args={[0.06, 0.52, 20]} /></Agnir>
    </group>
    <Merki position={[HX, HY + 1.13, 0.2]} texti={a.b} flokkur={a.tid > 0.6 ? 'fremst' : ''} />{!sima && <Merki position={[HX, HY - 1.78, 0]} texti="Boð frá taugafrumunni" flokkur="daufur" />}
    {/* Svefnherbergi eða sjúkrastofa */}
    <mesh material={m.hr} position={[-2.35, GOLF - 0.05, 0.2]} raycast={ekki}><boxGeometry args={[3.6, 0.1, 1.7]} /></mesh>
    <Rum p={[-2.75, GOLF, 0.2]} ibui={a.st === 'sefur' || a.st === 'spitali'} saeng={a.st === 'spitali' ? '#8fa6c0' : '#4a6a9a'} />
    {(a.st === 'sefur' || a.st === 'spitali') && <group position={[-1.75, GOLF + 0.82, 0.2]} rotation={[0, Math.PI / 2, 0]}><group rotation={[-Math.PI / 2, 0, 0]}><Barn fullord sofandi={a.st === 'sefur'} s={0.95} bolur={a.st === 'spitali' ? '#a8c8e0' : '#7a6ab0'} har="#3a2620" stelling={() => ({ armarF: 0.05 })} hreyfa={(g, t) => { g.rotation.y = a.st === 'spitali' ? 0.35 * Math.sin(t * 1.6) : 0; g.position.x = a.st === 'spitali' ? 0.012 * Math.sin(t * 27) : 0 }} /></group></group>}
    {(a.st === 'vaknar' || a.st === 'skelfur') && <Barn key={a.st} fullord s={0.98} p={[-1.12, GOLF, 0.35]} snun={[0, -0.25, 0]} bolur="#7a6ab0" buxur="#4a4f72" har="#3a2620" stelling={(t) => (a.st === 'skelfur' ? { hofud: 0.16, armarF: 1.15 + 0.06 * Math.sin(t * 26), armarU: -0.1 } : { hofud: 0.3 + 0.1 * Math.sin(t * 0.9), armarF: 0.1 })} hreyfa={(g, t) => { g.position.x = a.st === 'skelfur' ? 0.012 * Math.sin(t * 29) : 0 }} />}
    {a.st === 'spitali' && <>
      <Barn fullord s={0.98} p={[-1.1, GOLF, 0.1]} snun={[0, -0.7, 0]} bolur="#4fa8a0" buxur="#4fa8a0" har="#c89a5a" stelling={(t) => ({ armarF: 0.7 + 0.05 * Math.sin(t), hofud: 0.12 })} />
      <mesh material={m.stal} position={[-3.45, GOLF + 1, -0.55]} raycast={ekki}><cylinderGeometry args={[0.02, 0.02, 2, 16]} /></mesh><mesh material={m.poki} position={[-3.45, GOLF + 1.85, -0.5]} raycast={ekki}><capsuleGeometry args={[0.11, 0.18, 10, 24]} /></mesh>
      <mesh material={m.stal} position={[-2.4, GOLF + 1.62, -0.6]} raycast={ekki}><boxGeometry args={[0.72, 0.46, 0.07]} /></mesh><mesh material={m.skja} position={[-2.4, GOLF + 1.62, -0.55]} raycast={ekki}><boxGeometry args={[0.64, 0.38, 0.03]} /></mesh>
      <Agnir n={40} litur="#7ee0a0" ljos={0.8} r={0.012} f={(i, t, o) => { const u = i / 39, w = (u * 3 - t * 2.1 + 100) % 1; o.position.set(-2.69 + 0.58 * u, GOLF + 1.6 + (w < 0.18 ? 0.13 * Math.sin((w / 0.18) * Math.PI * 2) : 0), -0.525) }} />
    </>}
    <Merki position={[-2.1, GOLF + 2.32, 0.2]} texti={a.p} flokkur={a.tid > 0.6 ? 'fremst' : ''} />
  </Svid>
}

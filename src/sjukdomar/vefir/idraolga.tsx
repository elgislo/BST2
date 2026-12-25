import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { BOGI, iPipu, Lag } from './sameiginlegt/pipa'

/** na: næmi tauganna. se: serótónín. st: boð niður frá heilanum. ba: sýking. hr: hraði, 1 er eðlilegur. kr: krampi í veggnum. vo: vatn í hægðum. */
const STIG = [
  { na: 0.12, se: 0.25, st: 0.15, ba: 0, hr: 1, kr: 0, vo: 0.45, heili: 'Varla skynjað', gas: 'Loftbóla' },
  { na: 0.4, se: 0.6, st: 0.75, ba: 1, hr: 1.5, kr: 0.15, vo: 0.7, heili: 'Streita', gas: 'Sýking í þarmi' },
  { na: 1, se: 0.8, st: 0.45, ba: 0, hr: 1, kr: 0.1, vo: 0.45, heili: 'Verkur', gas: 'Sama loftbóla' },
  { na: 1, se: 1, st: 0.8, ba: 0, hr: 2.5, kr: 0.15, vo: 1, heili: 'Verkur', gas: 'Þunnar hægðir' },
  { na: 0.9, se: 0.45, st: 0.7, ba: 0, hr: 0.22, kr: 1, vo: 0, heili: 'Verkur', gas: 'Harðar hægðir' },
]
const X0 = -4, X1 = 4, BX = -0.9, UT = 1.3, TAU = Math.PI * 2, kr = (p: number[][]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], q[2])))
const UPP = kr([[BX, 1.25, -0.2], [-0.75, 1.9, -0.2], [0, 2.35, -0.2], [0.42, 2.75, -0.1], [0.45, 3.35, 0]]), NIDUR = kr([[0.62, 3.35, 0], [0.62, 2.7, -0.1], [1.1, 2.3, -0.2], [2, 1.9, -0.2], [2.2, 1.25, -0.2]])
/** Taugagreinar sem liggja á bakvegg þarmsins. */
const GREINAR = [[-2.9, 0.62], [-1.9, 0.42], [-1.25, 0.66], [-0.55, 0.62], [0.1, 0.4], [1.2, 0.6], [2.3, 0.45], [3.1, 0.65]].map(([x, k], i) => { const p = (a: number, r: number, dx: number) => { const q = iPipu(x + dx, a, r); return q }, t = i < 5 ? BX : 2.2; return kr([[t, UT + 0.02, -0.25], [lerp(t, x, 0.6), UT + 0.05, -0.35], p(BOGI(0.12), UT + 0.03, 0), p(BOGI(0.12), 1.0, 0.05), p(BOGI(k * 0.6), 0.98, 0.1 * (i % 2 ? 1 : -1)), p(BOGI(k), 0.98, 0)]) })
export function Idrataug({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), bf = useNet('blodfrumur'), NA = useMjukt(a.na, 0.9), SE = useMjukt(a.se, 0.9), ST = useMjukt(a.st, 0.9), BA = useMjukt(a.ba, 0.8), HR = useMjukt(a.hr, 0.8), KR = useMjukt(a.kr, 0.8), VO = useMjukt(a.vo, 0.7), fasi = useRef(0), ferd = useRef(0), T = useRef(0), bola = useRef<THREE.Mesh>(null)
  const slim = useVef({ a: '#c87468', b: '#84383c', tid: 2.4, hryf: 0.03, gljai: 0.65, tvihlida: true }), vodvi = useVef({ a: '#a84c48', b: '#682428', tid: 6, hryf: 0.03, gljai: 0.35, tvihlida: true }), heili = useVef({ a: '#c0888c', b: '#844c58', tid: 7, hryf: 0.012, gljai: 0.5 })
  const e = useMemo(() => ({ taug: new THREE.MeshPhysicalMaterial({ color: '#b0903c', emissive: '#6a5010', emissiveIntensity: 0.35, roughness: 0.5 }), taug2: new THREE.MeshPhysicalMaterial({ color: '#4c7ca8', emissive: '#143a5c', emissiveIntensity: 0.4, roughness: 0.5 }), gas: new THREE.MeshPhysicalMaterial({ color: '#a8c8d8', roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.3, depthWrite: false }), hvit: new THREE.MeshPhysicalMaterial({ color: '#b8a8e0', emissive: '#4a3a88', emissiveIntensity: 0.25, roughness: 0.5 }), bakt: new THREE.MeshPhysicalMaterial({ color: '#4cb088', emissive: '#135a40', emissiveIntensity: 0.5, roughness: 0.4, clearcoat: 0.6 }), saur: new THREE.MeshPhysicalMaterial({ color: '#7a5230', roughness: 0.6, clearcoat: 0.3 }) }), [])
  const LIT = useMemo(() => ({ blaut: new THREE.Color('#9a7038'), hord: new THREE.Color('#4a2e1c') }), [])
  const form = useMemo(() => ({ greinar: GREINAR.map((c) => new THREE.TubeGeometry(c, 60, 0.026, 8)), upp: new THREE.TubeGeometry(UPP, 60, 0.06, 12), nidur: new THREE.TubeGeometry(NIDUR, 60, 0.06, 12), hnudur: new THREE.SphereGeometry(0.075, 18, 14), stafur: new THREE.CapsuleGeometry(0.04, 0.12, 6, 12), moli: (() => { const g = new THREE.IcosahedronGeometry(1, 4), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.07 * Math.sin(v.x * 5 + 1) * Math.sin(v.y * 6) * Math.sin(v.z * 5 + 2)); p.setXYZ(i, v.x, v.y, v.z) } g.computeVertexNormals(); return g })() }), [])
  const bylgja = (x: number) => { const L = 3.6, u = ((((x - fasi.current) % L) + L) % L) - L / 2; return Math.exp(-((u / 0.42) ** 2)) }
  /** Innri geisli þarmsins á staðnum x. */
  const R = (x: number) => { const pokar = Math.abs(Math.sin((x - 0.35) * 1.75)) ** 0.7, kramp = KR.current * (0.4 * Math.exp(-(((x - 1.3) / 0.3) ** 2)) + 0.32 * Math.exp(-(((x + 2.6) / 0.28) ** 2))); return Math.max(0.3, 0.8 + 0.17 * pokar + 0.12 * Math.exp(-(((x - BX) / 0.6) ** 2)) - (0.32 - 0.1 * KR.current) * bylgja(x) * mjuk(0.9, 1.7, Math.abs(x - BX)) - kramp) }
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; fasi.current += d * 0.55 * HR.current; ferd.current += d * 0.05 * HR.current; e.saur.color.copy(LIT.hord).lerp(LIT.blaut, VO.current); e.saur.clearcoat = lerp(0.1, 0.9, VO.current); const q = 1 + 0.025 * Math.sin(T.current * 1.6); bola.current?.scale.set(0.74 * q, 0.6 * q, 0.6 * q)
  })
  const sjukt = stig > 0 || s > 0
  return <group position={sima ? [0.1, 0.5, 0] : [0.95, -0.15, 0]} scale={sima ? 0.45 : 0.8}>
    <group position={[0, sima ? -1.9 : -1.6, 0]} rotation={[0.12, 0, 0]}>
      <Lag x0={X0} x1={X1} n={150} inn={(u) => R(lerp(X0, X1, u))} ut={(u) => R(lerp(X0, X1, u)) + 0.13} efni={slim} lykill={() => fasi.current * 0.5 + KR.current} />
      <Lag x0={X0} x1={X1} n={150} inn={(u) => R(lerp(X0, X1, u)) + 0.13} ut={(u) => Math.max(UT - 0.02, R(lerp(X0, X1, u)) + 0.26) - 0.35 * KR.current * (0.9 - Math.min(0.9, R(lerp(X0, X1, u))))} efni={vodvi} lykill={() => fasi.current * 0.5 + KR.current} />
      {form.greinar.map((g, i) => <mesh key={i} geometry={g} material={e.taug} raycast={() => null} />)}
      {/* Loftbólan er jafn stór á öllum stigum */}
      <mesh ref={bola} position={[BX, 0.18, 0.05]} material={e.gas} renderOrder={5} raycast={() => null}><sphereGeometry args={[1, 48, 36]} /></mesh>
      <Eintok n={54} geo={form.moli} efni={e.saur} f={(i, o, t) => { const u = (slembi(i, 1) + ferd.current) % 1, x = lerp(X0 + 0.15, X1 - 0.15, u), r = R(x), smatt = VO.current, st = lerp(0.24, 0.13, smatt) * (0.75 + 0.5 * slembi(i, 2)); if (i > lerp(24, 54, smatt)) return false; const k = 0.62 + 0.3 * slembi(i, 3), w = lerp(3.4, 6, slembi(i, 4)); o.position.set(x, Math.sin(w) * Math.max(0.05, r - st) * k - 0.04, Math.min(0.25, Math.cos(w) * Math.max(0.05, r - st) * 0.5)); if (Math.abs(x - BX) < 0.75) o.position.y = Math.min(o.position.y, -0.5); o.rotation.set(i + t * 0.2 * HR.current, i * 2, 0); o.scale.set(st * 1.25, st * lerp(0.95, 0.75, smatt), st).multiplyScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
      {/* Vatn í hægðunum */}
      <Agnir n={90} litur="#6cb8f0" ljos={0.35} r={0.05} f={(i, t, o) => { if (slembi(i, 5) > VO.current) return false; const u = (slembi(i, 6) + ferd.current * 1.2) % 1, x = lerp(X0 + 0.1, X1 - 0.1, u), r = R(x) - 0.12; o.position.set(x, -r * (0.3 + 0.6 * slembi(i, 7)) + 0.04 * Math.sin(t * 2 + i), 0.3 * slembi(i, 8)); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
      {/* Serótónín losnar úr veggnum þar sem hann þenst */}
      <Agnir n={90} litur="#d07aff" ljos={0.75} r={0.045} f={(i, t, o) => { if (slembi(i, 9) > SE.current) return false; const u = (slembi(i, 10) + t * 0.22) % 1, g = i % 3 ? -0.55 + (slembi(i, 11) - 0.5) * 1.4 : (slembi(i, 11) - 0.5) * 7, k = 0.25 + 0.5 * slembi(i, 12), r = lerp(R(g) - 0.03, R(g) - 0.22, Math.sin(u * Math.PI)); const p = iPipu(g + 0.15 * Math.sin(i + t), BOGI(k + 0.08 * (u - 0.5)), r); o.position.set(p[0], p[1], p[2]); o.scale.setScalar(Math.sin(u * Math.PI)) }} />
      <Eintok n={26} geo={form.stafur} efni={e.bakt} f={(i, o, t) => { if (slembi(i, 13) > BA.current) return false; const x = lerp(-3.4, 3.4, slembi(i, 14)), p = iPipu(x, BOGI(0.2 + 0.65 * slembi(i, 15)), R(x) - 0.12); o.position.set(p[0] + 0.08 * Math.sin(t + i), p[1], p[2]); o.rotation.set(i, t * 0.5 + i, i * 2); o.scale.setScalar(1.3) }} />
      <Eintok n={9} geo={bf.einkirningur} efni={e.hvit} f={(i, o, t) => { if (BA.current < 0.1) return false; const x = -3.2 + i * 0.8, p = iPipu(x, BOGI(0.3 + 0.4 * slembi(i, 16)), R(x) - 0.12); o.position.set(p[0] + 0.1 * Math.sin(t * 0.7 + i), p[1], p[2]); o.rotation.set(t * 0.3, i, 0); o.scale.setScalar(0.24 * Math.min(1, BA.current * 1.4)) }} />
      <Eintok n={GREINAR.length} geo={form.hnudur} efni={e.taug} f={(i, o, t) => { GREINAR[i].getPoint(1, o.position); o.scale.setScalar(lerp(0.8, 1.7, NA.current) * (1 + 0.12 * NA.current * Math.sin(t * 6 + i))) }} />
      <Agnir n={96} litur="#ffd45a" ljos={1} r={0.05} f={(i, t, o) => { if (slembi(i, 17) > NA.current) return false; const c = GREINAR[i % GREINAR.length], u = (slembi(i, 18) + t * 0.4) % 1; c.getPoint(1 - u, o.position); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    </group>
    <group position={[0, sima ? -1.9 : -1.6, 0]}>
      <mesh geometry={form.upp} material={e.taug} raycast={() => null} /><mesh geometry={form.nidur} material={e.taug2} raycast={() => null} />
      <Agnir n={46} litur="#ffd45a" ljos={1.1} r={0.085} f={(i, t, o) => { if (slembi(i, 19) > NA.current) return false; const u = (slembi(i, 20) + t * 0.32) % 1; UPP.getPoint(u, o.position); o.position.z += 0.05; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
      <Agnir n={40} litur="#5ab0ff" ljos={0.9} r={0.085} f={(i, t, o) => { if (slembi(i, 21) > ST.current) return false; const u = (slembi(i, 22) + t * 0.28) % 1; NIDUR.getPoint(u, o.position); o.position.z += 0.05; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    </group>
    {/* Heilinn frá hlið */}
    <group position={[0.42, sima ? 2.75 : 2.95, 0]} rotation={[0, -Math.PI / 2 + 0.25, 0]} scale={1.28}><group position={[0, -7.12, 0.1]}>{['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'bru', 'maenukylfa'].map((n) => h[n] && <mesh key={n} geometry={h[n]} material={heili} raycast={() => null} />)}</group></group>
    <Agnir n={70} litur="#ff7a50" ljos={1} r={0.05} f={(i, t, o) => { if (slembi(i, 23) > mjuk(0.3, 1, NA.current)) return false; const u = (slembi(i, 24) + t * 0.4) % 1, w = slembi(i, 25) * TAU, r = 0.25 + 0.95 * u; o.position.set(0.42 + Math.cos(w) * r, (sima ? 2.95 : 3.15) + Math.sin(w) * r * 0.62, 0.95); o.scale.setScalar(Math.sin(Math.PI * u)) }} />
    <Merki position={sima ? [3.1, 3.1, 0.5] : [1.6, 3.4, 0.4]} hlid={sima ? 0 : 60} texti={a.heili} flokkur={sima ? (sjukt ? 'fremst' : '') : sjukt ? 'lina fremst' : 'lina'} />
    <Merki position={sima ? [-1.7, 0.55, 0.3] : [-0.45, 0.62, 0.2]} hlid={sima ? 0 : -70} texti={a.na > 0.7 ? 'Mörg boð upp' : a.na > 0.3 ? 'Fleiri boð upp' : 'Fá boð upp'} flokkur={sima ? (a.na > 0.7 ? '' : 'daufur') : a.na > 0.7 ? 'lina' : 'lina daufur'} />
    <Merki position={sima ? [2.5, 0.55, 0.3] : [1.75, 0.4, 0.2]} hlid={sima ? 0 : 60} texti="Boð niður" flokkur={sima ? (a.st > 0.6 ? '' : 'daufur') : a.st > 0.6 ? 'lina' : 'lina daufur'} />
    <Merki position={stig > 2 ? [2.2, sima ? -3.5 : -3, 0.6] : [BX, sima ? -3.5 : -3, 0.6]} hlid={0} texti={a.gas} flokkur={sjukt ? '' : 'daufur'} />
  </group>
}

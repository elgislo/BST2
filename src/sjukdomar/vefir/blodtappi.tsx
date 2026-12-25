import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { BOGI, iPipu, Lag } from './sameiginlegt/pipa'

/** fl: blóðflæði. dl: vöðvadælan. tap: stærð tappans. laus: biti hefur losnað. rek: bitinn situr í lungnaslagæð. */
const STIG = [
  { fl: 1, dl: 1, tap: 0, laus: 0, rek: 0, merki: 'Vöðvar dæla blóðinu upp' },
  { fl: 0.3, dl: 0, tap: 0.1, laus: 0, rek: 0, merki: 'Blóðið stendur nær kyrrt' },
  { fl: 0.22, dl: 0, tap: 1, laus: 0, rek: 0, merki: 'Tappi vex frá loku' },
  { fl: 0.3, dl: 0.2, tap: 1, laus: 1, rek: 0, merki: 'Biti losnar' },
  { fl: 0.4, dl: 0.2, tap: 0.62, laus: 0, rek: 1, merki: 'Minni tappi eftir' },
]
type P3 = [number, number, number]
const X0 = -6.4, X1 = 6.4, R = 0.92, LOKUR = [-4.7, -0.7, 3.6], XT = -0.7
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')
/** Lungnaslagæðin og greinar hennar í hnitum lungnalíkansins. */
const STOFN: P3[] = [[0.06, 3.45, 0.62], [0.02, 3.85, 0.5], [0, 4.12, 0.3]]
const GREIN: P3[][] = [[[0, 4.12, 0.3], [-0.28, 4.2, 0.22], [-0.5, 4.08, 0.25]], [[0, 4.12, 0.3], [0.26, 4.26, 0.2], [0.48, 4.16, 0.22]], [[-0.5, 4.08, 0.25], [-0.62, 4.36, 0.28], [-0.68, 4.72, 0.24]], [[-0.5, 4.08, 0.25], [-0.72, 3.88, 0.42], [-0.95, 3.7, 0.52]], [[-0.5, 4.08, 0.25], [-0.62, 3.65, 0.12], [-0.82, 3.12, 0.02]], [[0.48, 4.16, 0.22], [0.6, 4.42, 0.3], [0.66, 4.76, 0.3]], [[0.48, 4.16, 0.22], [0.7, 3.95, 0.44], [0.9, 3.66, 0.58]], [[0.48, 4.16, 0.22], [0.6, 3.7, 0.1], [0.86, 3.16, 0]], [[-0.82, 3.12, 0.02], [-0.95, 2.98, 0.1], [-1.02, 2.86, 0.16]], [[-0.7, 3.4, 0.06], [-0.9, 3.38, 0.16], [-1.05, 3.24, 0.2]]]
const LEIDIR = [2, 3, 4, 5, 6, 7].map((i) => kr([...STOFN, ...GREIN[i < 5 ? 0 : 1].slice(1), ...GREIN[i].slice(1)])), STAD: P3 = [-0.6, 3.78, 0.2], SKADI = new THREE.Vector3(-0.85, 3.15, 0.1)
const GLSL = `float d=distance(vO*vec3(1.,.8,.8),fM*vec3(1.,.8,.8))+.08*(vs(vO*6.)-.5),k=(1.-smoothstep(.42,.62,d))*kS;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.11,.24),k*.88);diffuseColor.a=mix(diffuseColor.a,.8,k);totalEmissiveRadiance+=vec3(.25,.02,.06)*k*(.5+.3*sin(kT*2.));`
export function Taeppi({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('ondun'), bf = useNet('blodfrumur'), F = useMjukt(a.fl, 0.8), D = useMjukt(a.dl, 0.8), P = useMjukt(a.tap, 0.55), E = useMjukt(a.rek, 0.7), T = useRef(0), ferd = useRef(0), kl = useRef<THREE.Mesh>(null), biti = useRef<THREE.Mesh>(null), rek = useRef<THREE.Mesh>(null), sidLaus = useRef(0)
  const { e: lunga, u } = useBodefni({ a: '#d88a86', b: '#a04c54', tid: 5, hryf: 0.01, gljai: 0.5 }, 'lungnarek', GLSL, { fM: SKADI, kS: 0, kT: 0 }), barki = useVef({ a: '#d9cdb0', b: '#9a8a68', tid: 6, hryf: 0.01, gljai: 0.3 }), slag = useVef({ a: '#5a72c8', b: '#2e3f86', tid: 4, hryf: 0.01, gljai: 0.6 })
  useMemo(() => { lunga.transparent = true; lunga.opacity = 0.34; lunga.depthWrite = false }, [lunga])
  const thel = useVef({ a: '#c88a9a', b: '#8a5068', tid: 4, hryf: 0.01, gljai: 0.8, tvihlida: true }), vegg = useVef({ a: '#6e78b8', b: '#3a4280', tid: 3, hryf: 0.02, gljai: 0.5, tvihlida: true }), vodvi = useVef({ a: '#a83c3c', b: '#6e1c24', tid: 2, hryf: 0.04, gljai: 0.35, tvihlida: true }), loka = useVef({ a: '#e0b0b4', b: '#a87080', tid: 5, hryf: 0.01, gljai: 0.8, tvihlida: true }), tappi = useVef({ a: '#8a1c28', b: '#34060e', tid: 3.4, hryf: 0.06, gljai: 0.6 })
  const klumpur = useMemo(() => { const q = new THREE.IcosahedronGeometry(1, 18), p = q.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = 1 + 0.08 * Math.sin(v.x * 9 + v.y * 3) + 0.07 * Math.sin(v.y * 7 - v.z * 4); p.setXYZ(i, v.x * f, v.y * f, v.z * f) } q.computeVertexNormals(); return q }, []), aedar = useMemo(() => [new THREE.TubeGeometry(kr(STOFN), 30, 0.095, 14), ...GREIN.map((p, i) => new THREE.TubeGeometry(kr(p), 40, i < 2 ? 0.075 : i < 8 ? 0.046 : 0.028, 12))], []), fl = useMemo(() => new THREE.Vector3(), [])
  const puls = () => D.current * Math.pow(Math.max(0, Math.sin(T.current * 1.7)), 2)
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; ferd.current += d * F.current * (0.05 + 0.2 * puls() + 0.05 * D.current); u.kS.value = E.current; u.kT.value = T.current; sidLaus.current = a.laus ? sidLaus.current + d : 0
    const p = P.current, m = kl.current; if (m) { m.visible = p > 0.02; m.position.set(XT - 0.25 + 1.35 * p, -0.12, -0.12); m.scale.set(0.3 + 1.5 * p, 0.2 + 0.48 * p, 0.2 + 0.44 * p) }
    const b = biti.current; if (b) { const t = (sidLaus.current % 6) / 6; b.visible = a.laus > 0; b.position.set(lerp(XT + 2.4, 7.4, mjuk(0.12, 1, t)), lerp(0, 0.15 * Math.sin(T.current * 2), t), 0); b.rotation.set(0, 0, t * 2.4); b.scale.set(0.62, 0.42, 0.4).multiplyScalar(Math.min(1, t * 12, (1 - t) * 8) + 0.001) }
    const r = rek.current; if (r) { r.visible = E.current > 0.03; const q = mjuk(0, 0.9, E.current); r.position.set(lerp(0, STAD[0], q), lerp(3.9, STAD[1], q), lerp(0.5, STAD[2], q)); r.scale.set(0.085, 0.15, 0.085); r.rotation.z = -0.25 }
  })
  const x = (v: number) => lerp(X0, X1, v), inn = (v: number) => R * (1 - 0.2 * puls() * (0.7 + 0.3 * Math.sin(x(v) * 1.1 + 1))) + 0.02 * Math.sin(x(v) * 2) + 0.12 * P.current * mjuk(-0.4, -2.5, x(v)), l = () => puls() * 3 + P.current * 5
  return <group position={sima ? [0.05, 1.05, 0] : [0.75, 0.5, 0]} scale={sima ? 0.52 : 0.97}>
    <group position={[0.1, -5.85, 0]} scale={1.78}>
      {aedar.map((q, i) => <mesh key={i} geometry={q} material={slag} raycast={() => null} />)}<mesh geometry={g.barki} material={barki} raycast={() => null} />
      <mesh ref={rek} geometry={klumpur} material={tappi} raycast={() => null} />
      {['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'].map((n) => <mesh key={n} geometry={g[n]} material={lunga} renderOrder={3} raycast={() => null} />)}
      <Agnir n={130} litur="#8aa0ff" ljos={0.7} r={0.017} f={(i, t, o) => { const q = i % 6; if (q === 2 && slembi(i, 1) < E.current) return false; const w = (slembi(i, 2) + t * 0.16) % 1; LEIDIR[q].getPointAt(w, fl); o.position.set(fl.x + (slembi(i, 3) - 0.5) * 0.05, fl.y, fl.z + 0.09); o.scale.setScalar(Math.min(1, w * 9, (1 - w) * 5)) }} />
      {a.rek > 0 ? <><Merki position={[STAD[0], STAD[1], 0.5]} hlid={sima ? -50 : -70} texti="Blóðrek í lungum" flokkur="lina fremst" /><Merki position={[-0.95, 2.95, 0.4]} texti="Fær ekkert blóð" flokkur="" /></> : <Merki position={[0.02, 3.85, 0.7]} hlid={sima ? -60 : 90} texti="Lungnaslagæð" flokkur="lina daufur" />}
    </group>
    {/* Djúpbláæðin í fætinum, flæði til hægri er í átt að hjarta */}
    <group position={[0, -2.55, 0.4]} rotation={[0.14, 0, 0]}>
      <Lag x0={X0} x1={X1} n={100} inn={inn} ut={(v) => inn(v) + 0.07} efni={thel} lykill={l} /><Lag x0={X0} x1={X1} n={100} inn={(v) => inn(v) + 0.07} ut={(v) => inn(v) + 0.17} efni={vegg} lykill={l} /><Lag x0={X0} x1={X1} n={100} inn={(v) => inn(v) + 0.17} ut={(v) => inn(v) + 0.46 + 0.14 * puls()} efni={vodvi} lykill={l} />
      {LOKUR.map((q) => <Lag key={q} x0={q - 0.85} x1={q} n={26} inn={(v) => lerp(inn((q - 0.85 + 0.85 * v - X0) / (X1 - X0)), 0.2 + 0.3 * F.current, Math.pow(v, 0.75))} ut={(v) => lerp(inn((q - 0.85 + 0.85 * v - X0) / (X1 - X0)), 0.2 + 0.3 * F.current, Math.pow(v, 0.75)) + 0.045} efni={loka} lykill={() => l() + F.current * 7} />)}
      <mesh ref={kl} geometry={klumpur} material={tappi} raycast={() => null} /><mesh ref={biti} geometry={klumpur} material={tappi} raycast={() => null} />
      <Agnir n={210} litur="#a82a4a" ljos={0.16} f={(i, t, o) => { const v = (slembi(i, 4) + ferd.current * (0.8 + 0.4 * slembi(i, 5))) % 1, X = x(v), k = BOGI(0.08 + 0.84 * slembi(i, 6)); let r = Math.sqrt(slembi(i, 7)) * (inn(v) - 0.16); for (const q of LOKUR) { const n = 1 - Math.min(1, Math.abs(X - q + 0.1) / 0.9); r = Math.min(r, lerp(inn(v), 0.12 + 0.26 * F.current, mjuk(0, 1, n))) } if (P.current > 0.3 && X > XT - 0.4 && X < XT + 2.7 * P.current && slembi(i, 8) < P.current) return false; const p = iPipu(X, k, r); o.position.set(p[0], p[1] + 0.03 * Math.sin(t * 1.4 + i), p[2] + 0.12); o.rotation.set(t * 0.6 + i, i, i * 2); o.scale.setScalar(0.14 * Math.min(1, v * 20, (1 - v) * 20)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
      {/* Fíbrínþræðir í tappanum */}
      <Agnir n={70} litur="#f0dcb0" ljos={0.25} f={(i, t, o) => { const k = mjuk(slembi(i, 9) * 0.7, slembi(i, 9) * 0.7 + 0.3, P.current); if (k < 0.05 || !kl.current) return false; const w = slembi(i, 10) * 3.14, q = slembi(i, 11) * 2 - 1, r = Math.sqrt(1 - q * q); o.position.set(kl.current.position.x + q * kl.current.scale.x, kl.current.position.y + Math.cos(w) * r * kl.current.scale.y * 1.04, kl.current.position.z + Math.sin(w) * r * kl.current.scale.z * 1.04); o.rotation.set(slembi(i, 12) * 0.6, 0, slembi(i, 13) * 6 + 0.04 * Math.sin(t + i)); o.scale.set(1, 0.55 * k, 1) }}><cylinderGeometry args={[0.012, 0.012, 1, 6]} /></Agnir>
      <Merki position={[-4.2, 1.5, 0.3]} texti="Djúpbláæð í fæti" flokkur="daufur" />{!sima && <Merki position={[4.7, 1.5, 0.3]} texti="Til hjartans →" flokkur="daufur" />}<Merki position={[stig === 3 ? 2.4 : XT + 0.8, stig === 0 && s !== 1 ? 1.5 : 1.02, 0.5]} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} />{!sima && <Merki position={[XT - 1.9, 1.02, 0.4]} texti="Loka" flokkur="daufur" />}
    </group>
  </group>
}

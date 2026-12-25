import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Framauga } from '../../auga/Framauga'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** a1 og a2: roði í hvoru auga. ve: veirur. ba: bakteríur. hv: hvítfrumur. ta: vatnskennd útferð. gr: þykk útferð. ma: mastfrumur sem losa histamín. dr: dropar. */
const STIG = [
  { a1: 0, a2: 0, ve: 0, ba: 0, hv: 0.1, ta: 0, gr: 0, ma: 0, dr: 0, merki: 'Glær og heil tára', nd: 'Hvítan sést í gegn' },
  { a1: 0.2, a2: 0, ve: 0.7, ba: 0, hv: 0.15, ta: 0.1, gr: 0, ma: 0, dr: 0, merki: 'Adenóveirur setjast á þekjuna', nd: 'Veira berst í annað augað' },
  { a1: 1, a2: 0, ve: 1, ba: 0, hv: 0.7, ta: 1, gr: 0, ma: 0, dr: 0, merki: 'Æðarnar víkka', nd: 'Annað augað er rautt' },
  { a1: 1, a2: 1, ve: 1, ba: 0, hv: 1, ta: 1, gr: 0, ma: 0, dr: 0, merki: 'Hvítfrumur streyma út', nd: 'Bæði augun eru rauð' },
  { a1: 0.12, a2: 0.2, ve: 0.08, ba: 0, hv: 0.5, ta: 0.15, gr: 0, ma: 0, dr: 0, merki: 'Þekjan jafnar sig', nd: 'Roðinn dofnar' },
  { a1: 1, a2: 0.75, ve: 0, ba: 1, hv: 1, ta: 0, gr: 1, ma: 0, dr: 0, merki: 'Bakteríur á þekjunni', nd: 'Þykk útferð' },
  { a1: 0.35, a2: 0.2, ve: 0, ba: 0.12, hv: 0.6, ta: 0, gr: 0.15, ma: 0, dr: 1, merki: 'Bakteríunum fækkar', nd: 'Dropar í augað' },
  { a1: 1, a2: 0, ve: 1, ba: 0, hv: 0.7, ta: 1, gr: 0, ma: 0, dr: 0, merki: 'Æðarnar víkka', nd: 'Hitt augað er ósýkt' },
  { a1: 0.75, a2: 0.75, ve: 0, ba: 0, hv: 0.15, ta: 0.7, gr: 0, ma: 1, dr: 0, merki: 'Mastfrumur losa histamín', nd: 'Kláði í báðum augum' },
]
const R = 3.035, W = 6.4, NR = 3, NB = 20
/** Staður á auganu. h er horn frá miðju sjáaldurs, v er áttin. */
const kula = (h: number, v: number, r = R) => new THREE.Vector3(r * Math.sin(h) * Math.cos(v), r * Math.sin(h) * Math.sin(v), r * Math.cos(h))
/** Æðar tárunnar, frá jaðri inn að hornhimnu, með greinum. */
function aedar(gild: number) {
  const g: THREE.BufferGeometry[] = [], ein = (v0: number, h0: number, h1: number, r: number, n: number, d: number) => {
    const p: THREE.Vector3[] = []; for (let i = 0; i <= 7; i++) { const u = i / 7; p.push(kula(lerp(h0, h1, u), v0 + 0.1 * Math.sin(u * 5 + n) + 0.05 * Math.sin(u * 13 + n * 3))) }
    g.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 26, r, 7)); if (d) for (let k = 0; k < 3; k++) { const u = 0.2 + 0.25 * k; ein(v0 + 0.1 * Math.sin(u * 5 + n) + 0.03, lerp(h0, h1, u), h1 + 0.05 + 0.12 * slembi(n + k, 41), r * 0.6, n * 7 + k * 3 + 1, d - 1) }
  }
  for (let i = 0; i < 26; i++) ein((i / 26) * Math.PI * 2 + 0.12 * slembi(i, 40), 1.5, 0.56 + 0.12 * slembi(i, 42), gild * (0.7 + 0.6 * slembi(i, 43)), i, 1)
  return mergeGeometries(g)
}
/** Staður á neðra augnloki. th telur frá lægsta punkti og upp að brúninni í 0,98. */
const lok = (th: number, v: number, r = 3.53) => new THREE.Vector3(r * Math.sin(th) * Math.sin(v), -r * Math.cos(th), r * Math.sin(th) * Math.cos(v))
function Auga({ x, inn, rodi, ta, gr, dr, G }: { x: number; inn: 1 | -1; rodi: React.RefObject<number>; ta: React.RefObject<number>; gr: React.RefObject<number>; dr: React.RefObject<number>; G: { fin: THREE.BufferGeometry; vid: THREE.BufferGeometry; slikja: THREE.BufferGeometry; hlif: THREE.BufferGeometry; kula: THREE.BufferGeometry } }) {
  const e = useMemo(() => ({ hud: new THREE.MeshStandardMaterial({ color: '#b8765e', roughness: 0.7, side: THREE.DoubleSide }), fin: new THREE.MeshStandardMaterial({ color: '#c8504a', transparent: true, opacity: 0.35, roughness: 0.5 }), vid: new THREE.MeshStandardMaterial({ color: '#c81e24', transparent: true, opacity: 0, roughness: 0.4 }), slikja: new THREE.MeshStandardMaterial({ color: '#e05a58', transparent: true, opacity: 0, roughness: 0.4, depthWrite: false }), tar: new THREE.MeshPhysicalMaterial({ color: '#b8def4', transparent: true, opacity: 0.6, roughness: 0.04, clearcoat: 1, depthWrite: false }), grof: new THREE.MeshPhysicalMaterial({ color: '#c8c860', roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4 }) }), [])
  useFrame(() => { const k = rodi.current; e.vid.opacity = k; e.slikja.opacity = 0.42 * k; e.fin.opacity = 0.35 + 0.4 * k })
  return <group position={[x, 0, 0]}>
    <Framauga p={() => 1.9} /><mesh geometry={G.hlif} material={e.hud} rotation={[0.1, 0, 0]} raycast={() => null} />
    <mesh geometry={G.fin} material={e.fin} renderOrder={3} raycast={() => null} /><mesh geometry={G.slikja} material={e.slikja} renderOrder={2} raycast={() => null} /><mesh geometry={G.vid} material={e.vid} renderOrder={4} raycast={() => null} />
    <Eintok n={9} geo={G.kula} efni={e.tar} f={(i, o, t) => { if (slembi(i, 50) > ta.current * Math.min(1, rodi.current * 1.6)) return false; const u = (slembi(i, 51) + t * 0.13) % 1, v = inn * (i % 3 === 0 ? 0.75 : 0.15 + 0.6 * slembi(i, 52)); o.position.copy(lok(lerp(1.0, 0.42, u * u), v, 3.6)); const m = Math.min(1, u * 5, (1 - u) * 6); o.scale.set(0.12 * m, 0.17 * m, 0.1 * m) }} />
    <Eintok n={34} geo={G.kula} efni={e.grof} f={(i, o, t) => { const k = mjuk(slembi(i, 53) * 0.8, slembi(i, 53) * 0.8 + 0.2, gr.current); if (k < 0.04) return false; const v = i < 14 ? inn * (0.72 + 0.16 * slembi(i, 54)) : (slembi(i, 54) - 0.5) * 1.7; o.position.copy(lok(0.99 + 0.05 * (slembi(i, 55) - 0.3), v, 3.62)); o.scale.set(0.14, 0.09, 0.08).multiplyScalar(k * (0.7 + 0.7 * slembi(i, 56))); o.rotation.z = 0.05 * Math.sin(t + i) }} />
    <Eintok n={2} geo={G.kula} efni={e.tar} f={(i, o, t) => { if (dr.current < 0.3) return false; const u = (i / 2 + t * 0.35) % 1; o.position.set(-inn * 0.7, lerp(4.8, 0.6, u * u), 3.5); const m = Math.min(1, u * 8, (1 - u) * 8); o.scale.set(0.2 * m, 0.27 * m, 0.2 * m) }} />
  </group>
}
export function Tarubolgan({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur')
  const A1 = useMjukt(a.a1, 0.7), A2 = useMjukt(a.a2, 0.7), VE = useMjukt(a.ve, a.ve < 0.1 ? 2 : 0.8), BA = useMjukt(a.ba, a.ba < 0.2 ? 1.2 : 0.8), HV = useMjukt(a.hv, 0.7), TA = useMjukt(a.ta, a.ta < 0.2 ? 2 : 0.8), GRO = useMjukt(a.gr, a.gr < 0.2 ? 1.4 : 0.7), MA = useMjukt(a.ma, a.ma ? 0.8 : 2), DR = useMjukt(a.dr, 1.5)
  const thekja = useVef({ a: '#e8a898', b: '#bd6e64', tid: 4, hryf: 0.01, gljai: 0.5 }), synd = useVef({ a: '#a87ac0', b: '#684088', tid: 4, hryf: 0.015, gljai: 0.5 }), bikar = useVef({ a: '#cfe0c0', b: '#90aa84', tid: 3, hryf: 0.006, gljai: 0.7 }), vefur = useVef({ a: '#b0606a', b: '#703038', tid: 2.5, hryf: 0.015, gljai: 0.3 }), hvita = useVef({ a: '#d0c4b8', b: '#a09088', tid: 2.5, hryf: 0.01, gljai: 0.3 }), aed = useVef({ a: '#d8403e', b: '#94202a', tid: 5, hryf: 0.008, gljai: 0.7 }), hv = useVef({ a: '#6aa0e0', b: '#3a62a8', tid: 4, hryf: 0.02, gljai: 0.5 }), mast = useVef({ a: '#e8a040', b: '#a86420', tid: 5, hryf: 0.04, gljai: 0.4 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4, ...x }); return { kj: m('#6a3f9a'), veira: m('#b48aff', { emissive: '#4a2a90', emissiveIntensity: 0.4 }), bakt: m('#c8d060', { emissive: '#5a6010', emissiveIntensity: 0.3 }), film: m('#9cc8e4', { transparent: true, opacity: 0.22, roughness: 0.05, clearcoat: 1, depthWrite: false }), raud: m('#e8403c'), hist: m('#ffc060', { emissive: '#a06010', emissiveIntensity: 0.5 }) } }, [])
  const G = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(1, 0), p = ico.attributes.position, horn: THREE.Vector3[] = []; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i); if (!horn.some((q) => q.distanceTo(v) < 0.01)) horn.push(v) }
    const ang = horn.map((v) => mergeGeometries([new THREE.CylinderGeometry(0.05, 0.05, 0.55, 6).translate(0, 1.2, 0), new THREE.SphereGeometry(0.13, 8, 6).translate(0, 1.5, 0)]).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v)).toNonIndexed())
    const fl = ico.toNonIndexed()
    return { eye: { fin: aedar(0.014), vid: aedar(0.034), slikja: new THREE.SphereGeometry(3.022, 72, 40, 0, Math.PI * 2, 0.5, 1.05).rotateX(Math.PI / 2), hlif: new THREE.SphereGeometry(3.34, 64, 24, 0, Math.PI * 2, 0, 1.08), kula: new THREE.SphereGeometry(1, 20, 14) }, kubb: new RoundedBoxGeometry(1, 1, 1, 5, 0.24), kula: new THREE.SphereGeometry(1, 20, 14), veira: mergeGeometries([fl, ...ang]), film: new RoundedBoxGeometry(W, 0.34, 1.05, 4, 0.1), lag: new RoundedBoxGeometry(W + 0.1, 1.15, 1.1, 5, 0.08), hvita: new RoundedBoxGeometry(W + 0.1, 0.3, 1.12, 5, 0.08), aed: new THREE.CylinderGeometry(1, 1, W, 32).rotateZ(Math.PI / 2), korn: gull(40) }
  }, [])
  const B = W / NB, H = 0.32, TOPP = NR * H, virk = stig || s, bik = (i: number) => i % NB % 6 === 3 && Math.floor(i / NB) % NR === NR - 1
  const stadur = (i: number, o: THREE.Object3D) => { const c = i % NB, r = Math.floor(i / NB), k = r % NR; o.position.set(-W / 2 + (c + 0.5) * B + (k % 2 ? 0.06 : -0.06), (k + 0.5) * H, r >= NR ? -0.52 : 0); return k }
  const sykt = (i: number) => slembi(i, 60) < 0.42 * VE.current * mjuk(0.15, 0.9, A1.current), vidd = () => lerp(0.15, 0.27, A1.current), N = NB * NR * 2
  return <group>
    <group position={sima ? [0, 1.5, 0] : [1, 1.42, 0]} scale={sima ? 0.28 : 0.42}>
      <Auga x={sima ? -4.2 : -4.3} inn={1} rodi={A1} ta={TA} gr={GRO} dr={DR} G={G.eye} /><Auga x={sima ? 4.2 : 4.3} inn={-1} rodi={A2} ta={TA} gr={GRO} dr={DR} G={G.eye} />
      {!sima && <Merki position={[0, 3.1, 0]} texti={a.nd} flokkur={virk ? 'fremst' : ''} />}
    </group>
    <group position={sima ? [0, -0.45, 0] : [1, -1.62, 0]} scale={sima ? 0.64 : 0.92} rotation={[0.1, -0.08, 0]}>
      <Eintok n={N} geo={G.kubb} efni={thekja} f={(i, o) => { if (bik(i) || sykt(i)) return false; const k = stadur(i, o); o.scale.set(B * 0.96, H * (k === NR - 1 ? 0.9 : 0.97), 0.5) }} />
      <Eintok n={N} geo={G.kubb} efni={synd} f={(i, o, t) => { if (bik(i) || !sykt(i)) return false; stadur(i, o); const m = 1 + 0.05 * Math.sin(t * 2 + i); o.position.z += 0.03; o.scale.set(B * 1.02 * m, H * 1.05 * m, 0.52) }} />
      <Eintok n={N} geo={G.kubb} efni={bikar} f={(i, o) => { if (!bik(i)) return false; stadur(i, o); o.scale.set(B * 1.02, H * 1.15, 0.54) }} />
      <Eintok n={N / 2} geo={G.kula} efni={e.kj} f={(i, o) => { if (bik(i)) return false; stadur(i, o); o.position.z = 0.245; o.position.y -= 0.03; o.scale.set(0.07, 0.075, 0.05) }} />
      <mesh geometry={G.lag} material={vefur} position={[0, -0.6, -0.27]} raycast={() => null} /><mesh geometry={G.hvita} material={hvita} position={[0, -1.32, -0.27]} raycast={() => null} /><mesh geometry={G.film} material={e.film} position={[0, TOPP + 0.2, -0.25]} renderOrder={7} raycast={() => null} />
      <Eintok n={1} geo={G.aed} efni={aed} f={(_i, o, t) => { const r = vidd() * (1 + 0.03 * Math.sin(t * 5)); o.position.set(0, -0.62, 0.2); o.scale.set(1.01, r, r) }} />
      <Eintok n={50} geo={bf.raudkorn_ein} efni={e.raud} f={(i, o, t) => { const u = (slembi(i, 61) + t * lerp(0.05, 0.09, A1.current)) % 1, r = vidd(); if (slembi(i, 62) > lerp(0.45, 1, A1.current)) return false; const w = (slembi(i, 63) - 0.5) * 1.3; o.position.set(lerp(-W / 2, W / 2, u), -0.62 + Math.sin(w) * r * 0.9, 0.21 + Math.cos(w) * r); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.065) }} />
      {/* Hvítfrumur úr æðinni, upp í gegnum þekjuna og út í tárin */}
      <Eintok n={30} geo={bf.neutrofill} efni={hv} f={(i, o, t) => { if (slembi(i, 64) > HV.current) return false; const u = (slembi(i, 65) + t * 0.045) % 1, x = (slembi(i, 66) - 0.5) * W * 0.9, m = Math.min(1, u * 10, (1 - u) * 8); o.position.set(x + 0.12 * Math.sin(u * 9 + i), lerp(-0.55, TOPP + 0.3, u), 0.46); o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(0.115 * m) }} />
      <Eintok n={40} geo={G.veira} efni={e.veira} f={(i, o, t) => { if (slembi(i, 67) > VE.current) return false; const u = (slembi(i, 68) + t * 0.05) % 1, x = (slembi(i, 69) - 0.5) * W * 0.92, sest = i % 2; o.position.set(x + 0.05 * Math.sin(t + i), sest ? lerp(TOPP + 1.05, TOPP - 0.1, mjuk(0, 0.7, u)) : TOPP + 0.12 + 0.25 * slembi(i, 70), 0.36); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.062 * (sest ? Math.min(1, u * 8, (1 - u) * 6) : 1)) }} />
      {/* Bakteríur í klösum */}
      <Eintok n={110} geo={G.kula} efni={e.bakt} f={(i, o, t) => { const k = i % 11; if (slembi(i, 71) > BA.current) return false; const c = -W / 2 + 0.4 + k * 0.56, v = G.korn[i % 40]; o.position.set(c + v.x * 0.19 + 0.02 * Math.sin(t + k), TOPP + 0.14 + v.y * 0.11, 0.3 + v.z * 0.08); o.scale.setScalar(0.062 * (1 + 0.04 * Math.sin(t * 2 + i))) }} />
      {/* Mastfrumur og histamín */}
      <Eintok n={7} geo={bf.basofill} efni={mast} f={(i, o, t) => { if (MA.current < 0.05) return false; o.position.set(-2.6 + i * 0.86, -0.18 + 0.03 * Math.sin(t + i), 0.42); o.rotation.set(i, i + t * 0.2, 0); o.scale.setScalar(0.19 * MA.current) }} />
      <Agnir n={130} litur="#ffc060" ljos={0.4} f={(i, t, o) => { if (slembi(i, 72) > MA.current) return false; const j = i % 7, u = (slembi(i, 73) + t * 0.22) % 1, w = i * 2.4; o.position.set(-2.6 + j * 0.86 + Math.cos(w) * 0.6 * u, -0.18 + Math.sin(w) * 0.5 * u, 0.55); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }}><sphereGeometry args={[0.03, 10, 8]} /></Agnir>
      <Merki position={sima ? [0, -1.95, 0.3] : [0, TOPP + 0.85, 0.3]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      {!sima && <><Merki position={[3.55, 0.5, 0.3]} texti="Þekja" flokkur="daufur" /><Merki position={[3.55, -0.55, 0.3]} texti="Æð" flokkur="daufur" /><Merki position={[3.55, -1.2, 0.3]} texti="Hvíta" flokkur="daufur" /></>}
    </group>
  </group>
}

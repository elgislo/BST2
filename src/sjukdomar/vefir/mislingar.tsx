import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Jardlag } from './sameiginlegt/jardlag'
import { Madur, madurStad } from './sameiginlegt/Madur'

/** lo: veirur í innöndunarlofti. an: angafrumur bera veiruna í eitil. sy: sýktar minnisfrumur. up: sýktar frumur á leið upp í þekjuna. th: sýkt þekja sem losar veirur. ut: útbrot. ta: horfnar minnisfrumur. ny: minni gegn mislingum. mo: mótefni. */
const STIG = [
  { lo: 0, an: 0, sy: 0, up: 0, th: 0, ut: 0, ta: 0, ny: 0, mo: 0, merki: 'Minnisfrumur gegn fyrri sýkingum', lik: '' },
  { lo: 1, an: 1, sy: 0.12, up: 0, th: 0, ut: 0, ta: 0, ny: 0, mo: 0, merki: 'Veiran berst í eitil', lik: 'Engin einkenni' },
  { lo: 0, an: 0.3, sy: 0.7, up: 1, th: 0.3, ut: 0, ta: 0.1, ny: 0, mo: 0, merki: 'Sýktar minnisfrumur', lik: 'Hiti, hósti og kvef' },
  { lo: 0, an: 0, sy: 0.75, up: 0.7, th: 1, ut: 1, ta: 0.25, ny: 0.3, mo: 0.2, merki: 'Veirur losna út í loftið', lik: 'Útbrotin færast niður' },
  { lo: 0, an: 0, sy: 0, up: 0, th: 0, ut: 0, ta: 0.62, ny: 1, mo: 0.3, merki: 'Hluti minnisins er horfinn', lik: 'Útbrotin dofna' },
  { lo: 1, an: 0, sy: 0, up: 0, th: 0, ut: 0, ta: 0, ny: 1, mo: 1, merki: 'Mótefni grípa veiruna', lik: 'Bólusett' },
]
const X0 = -2.4, X1 = 2.6, YT = 1.1, H = 0.78, NX = 24, NZ = 5, YB = YT - H, YH = -1.35, EX = 2.25, EY = 0.86
const LITIR = ['#e0605c', '#5a9cec', '#f0c848', '#a474dc', '#4cc08c', '#f08cbc'], NYTT = '#d4daee', SYKT = '#f07c28', NM = 78
const LIK = /* glsl */ `float w=vw(vO*2.6+5.);float s=vs(vO*3.);float y0=7.6-17.5*kU;float a=smoothstep(y0-.4,y0+1.1,vO.y)*kM;float b=smoothstep(.47,.3,w+.12*(s-.5));
float thett=mix(.35,1.,smoothstep(-5.,5.,vO.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.07,.05),b*a*(.55+.45*thett));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.14,.1),a*smoothstep(4.8,6.4,vO.y)*.45);`
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')
const NIDUR = kr([[-1.7, 0.02, 0], [-2.35, -0.25, 0.05], [-2.45, -0.75, 0.05], [-1.75, -1.2, 0.05]]), UPP = kr([[1.75, -1.2, 0.05], [2.5, -0.75, 0.05], [2.4, -0.25, 0.05], [1.8, 0.02, 0]])
/** Þekja í öndunarvegi, eitill undir henni og líkaminn til hliðar. Hver litur á minnisfrumu stendur fyrir sýkingu sem líkaminn hefur þegar mætt. */
export function Smitleidin({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur')
  const LO = useMjukt(a.lo, a.lo ? 0.9 : 1.6), AN = useMjukt(a.an, 0.8), SY = useMjukt(a.sy, 0.5), UP = useMjukt(a.up, 0.7), TH = useMjukt(a.th, a.th ? 0.5 : 1.4), UT = useMjukt(a.ut, a.ut ? 0.28 : 3), UM = useMjukt(a.ut, a.ut ? 3 : 0.7), TA = useMjukt(a.ta, 0.45), NY = useMjukt(a.ny, 0.5), MO = useMjukt(a.mo, 0.7), T = useRef(0)
  const { e: mann, u: um } = useBodefni({ a: '#b0948e', b: '#8a706e', tid: 1.2, hryf: 0.01, gljai: 0.3, brun: 0.5 }, 'mismadur', LIK, { kU: 0, kM: 0 })
  const vefur = useVef({ a: '#dca094', b: '#b4706a', tid: 2.4, hryf: 0.05, gljai: 0.3, tvihlida: true }), eitill = useVef({ a: '#a8805c', b: '#6c4a3a', tid: 2.2, hryf: 0.05, gljai: 0.4, tvihlida: true }), brun = useVef({ a: '#d8b888', b: '#a07c54', tid: 4, hryf: 0.03, gljai: 0.5 }), sog = useVef({ a: '#a8bc7c', b: '#6c8050', tid: 4, hryf: 0.02, gljai: 0.5 }), veira = useVef({ a: '#f08030', b: '#a84414', tid: 6, hryf: 0.02, gljai: 0.6 }), anga = useVef({ a: '#c0a0e0', b: '#7a58a8', tid: 5, hryf: 0.03, gljai: 0.4 }), tf = useVef({ a: '#6a94e4', b: '#38549c', tid: 5, hryf: 0.04 }), hv = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.42, clearcoat: 0.5, envMapIntensity: 0.35 }), []), har = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f0d4c4', roughness: 0.5 }), []), mot = useVef({ a: '#8ce0c0', b: '#3a9a7a', tid: 5, hryf: 0.01 })
  const G = useMemo(() => {
    const arm = (h: number) => new THREE.CapsuleGeometry(0.15, 0.6, 5, 10).translate(0, 0.42, 0).rotateZ(h), upp = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion()
    const skal = new THREE.SphereGeometry(1, 60, 40, Math.PI, Math.PI)
    return { fruma: new RoundedBoxGeometry(0.2, H, 0.2, 4, 0.05), har: new THREE.CapsuleGeometry(0.011, 0.17, 3, 6).translate(0, 0.09, 0), kula: new THREE.SphereGeometry(1, 20, 14), skal, brun: new THREE.TorusGeometry(1, 0.05, 14, 120), veira: mergeGeometries([new THREE.SphereGeometry(0.8, 14, 10), ...gull(22).map((v) => new THREE.CapsuleGeometry(0.09, 0.22, 3, 6).applyQuaternion(q.setFromUnitVectors(upp, v as THREE.Vector3)).translate(v.x * 0.95, v.y * 0.95, v.z * 0.95))]), anga: mergeGeometries([new THREE.SphereGeometry(0.62, 18, 14), ...gull(13).map((v) => new THREE.ConeGeometry(0.17, 0.95, 8).applyQuaternion(q.setFromUnitVectors(upp, v as THREE.Vector3)).translate(v.x * 0.85, v.y * 0.85, v.z * 0.85))]), moti: mergeGeometries([arm(0.75), arm(-0.75), arm(Math.PI)]), nidur: new THREE.TubeGeometry(NIDUR, 60, 0.13, 16), upp: new THREE.TubeGeometry(UPP, 60, 0.13, 16) }
  }, [])
  const C = useMemo(() => ({ heil: new THREE.Color('#e8aaa0'), sykt: new THREE.Color('#e08040'), kj: new THREE.Color('#7a3a5c'), kjs: new THREE.Color('#5a2010') }), [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); um.kU.value = UT.current; um.kM.value = UM.current })
  const dalkur = (i: number): P3 => [lerp(X0 + 0.1, X1 - 0.1, ((i % NX) + 0.5) / NX) + (Math.floor(i / NX) % 2 ? 0.05 : 0), YB + H / 2 + 0.025 * Math.sin(i * 1.7), -0.1 - Math.floor(i / NX) * 0.205]
  const sykt = (i: number) => mjuk(slembi(i, 1) * 0.8, slembi(i, 1) * 0.8 + 0.2, TH.current * 0.85)
  /** Staður minnisfrumu í eitlinum, eftir gullna horninu svo þær fylli hann jafnt. */
  const stadur = (i: number, t: number, o: THREE.Object3D) => { const w = i * 2.39996, r = Math.sqrt((i + 0.5) / NM) * 0.88; o.position.set(Math.cos(w) * r * EX + 0.03 * Math.sin(t * 0.8 + i), YH + Math.sin(w) * r * EY + 0.03 * Math.cos(t * 0.7 + i * 2), -0.32 * (1 - r * r) + 0.02 + 0.08 * slembi(i, 2)) }
  const syktM = (i: number) => slembi(i, 3) < SY.current, horfin = (i: number) => mjuk(slembi(i, 4), slembi(i, 4) + 0.12, TA.current * 1.1), nytt = (i: number) => slembi(i, 4) < 0.16
  const virk = stig || s, ST = madurStad(sima)
  return <group position={sima ? [-0.05, 2.5, 0] : [-0.25, 0.35, 0]} scale={sima ? 0.68 : 1}>
    <group rotation={[0.1, 0.08, 0]}>
      <Jardlag x0={X0} x1={X1} dypt={1.15} n={80} m={14} topp={(x) => YB + 0.02 + 0.02 * Math.sin(x * 5)} botn={(x) => -0.12 - 0.04 * Math.sin(x * 3)} efni={vefur} lykill={() => 1} />
      <Eintok n={NX * NZ} geo={G.fruma} efni={hv} lita={(i, c) => { c.copy(C.heil).lerp(C.sykt, sykt(i)).multiplyScalar(0.86 + 0.18 * slembi(i, 5)) }} f={(i, o) => { o.position.set(...dalkur(i)); const k = 1 + 0.1 * sykt(i); o.scale.set(k, 1, k) }} />
      <Eintok n={NX} geo={G.kula} efni={hv} lita={(i, c) => { c.copy(C.kj).lerp(C.kjs, sykt(i)) }} f={(i, o) => { const p = dalkur(i); o.position.set(p[0], p[1] - 0.16 + 0.05 * Math.sin(i * 3), 0); o.scale.set(0.055, 0.085, 0.025) }} />
      <Eintok n={NX * NZ * 5} geo={G.har} efni={har} f={(i, o, t) => { const j = Math.floor(i / 5), m = i % 5; if (sykt(j) > 0.75) return false; const p = dalkur(j); o.position.set(p[0] - 0.07 + 0.035 * m, YB + H + 0.025 * Math.sin(j * 1.7) - 0.01, p[2] + 0.05 * (m % 2) - 0.02); o.rotation.z = 0.45 * Math.sin(t * 6 - o.position.x * 3.5 + p[2]) }} />
      {/* Veirur í innöndunarlofti. Mótefni festast á þær hjá þeim sem eru bólusettir. */}
      <Eintok n={34} geo={G.veira} efni={veira} f={(i, o, t) => { if (slembi(i, 6) > LO.current) return false; const u = (slembi(i, 7) + t * 0.07) % 1, x = lerp(X0 - 0.2, X1 - 0.6, slembi(i, 8)), stopp = MO.current > 0.5, v = stopp ? mjuk(0, 0.55, u) : u; o.position.set(x + 1.1 * v + (stopp ? 1.6 * mjuk(0.55, 1, u) : 0), lerp(YT + 1.25, stopp ? YT + 0.35 : YB - 0.05, v ** 1.2) + 0.05 * Math.sin(t * 2 + i), 0.12); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(0.062 * Math.min(1, u * 9, (1 - u) * 9)) }} />
      <Eintok n={68} geo={G.moti} efni={mot} f={(i, o, t) => { const j = i >> 1; if (MO.current < 0.5 || slembi(j, 6) > LO.current) return false; const u = (slembi(j, 7) + t * 0.07) % 1, x = lerp(X0 - 0.2, X1 - 0.6, slembi(j, 8)), v = mjuk(0, 0.55, u), k = mjuk(0.3, 0.5, u) * Math.min(1, (1 - u) * 9), w = i * 2.6 + t * 0.3; o.position.set(x + 1.1 * v + 1.6 * mjuk(0.55, 1, u) + Math.cos(w) * lerp(0.5, 0.11, k), lerp(YT + 1.25, YT + 0.35, v ** 1.2) + 0.05 * Math.sin(t * 2 + j) + Math.sin(w) * lerp(0.5, 0.11, k), 0.14); o.rotation.z = w + Math.PI / 2; o.scale.setScalar(0.07 * k) }} />
      {/* Sýkt þekja losar veirur með hverjum hósta */}
      <Eintok n={90} geo={G.veira} efni={veira} f={(i, o, t) => { if (slembi(i, 9) > TH.current) return false; const u = (t * 0.3 + 0.18 * slembi(i, 10)) % 1, x = lerp(X0 + 0.2, X1 - 0.2, slembi(i, 11)); o.position.set(x + (0.5 * (slembi(i, 12) - 0.5) + 0.35) * u * 2, YT + 0.02 + 1.35 * Math.sqrt(u) * (0.5 + 0.5 * slembi(i, 13)), -0.1 - 0.7 * slembi(i, 14) + 0.3 * u); o.rotation.set(i + t, i, 0); o.scale.setScalar(0.058 * Math.min(1, u * 14, (1 - u) * 3)) }} />
      {/* Angafrumur taka veiruna upp og bera hana í eitilinn */}
      <Eintok n={7} geo={G.anga} efni={anga} f={(i, o, t) => { const u = (i / 7 + t * 0.05) % 1, ferd = AN.current > 0.15; if (!ferd && i > 2) return false; if (!ferd || u < 0.3) o.position.set(lerp(X0 + 0.4, X1 - 0.6, slembi(i, 15)), 0.12, 0.1); if (ferd && u >= 0.3) { const v = (u - 0.3) / 0.7, x = lerp(X0 + 0.4, X1 - 0.6, slembi(i, 15)); if (v < 0.35) o.position.set(lerp(x, -1.7, v / 0.35), 0.1, 0.12); else { NIDUR.getPoint(Math.min(1, (v - 0.35) / 0.65), o.position); o.position.z += 0.16 } } o.rotation.set(i, t * 0.3 + i, t * 0.2); o.scale.setScalar(0.12 * (ferd ? Math.min(1, u * 9, (1 - u) * 12) : 1)) }} />
      <mesh geometry={G.nidur} material={sog} raycast={() => null} /><mesh geometry={G.upp} material={sog} raycast={() => null} />
      <mesh geometry={G.skal} material={eitill} position={[0, YH, 0]} rotation={[0, 0, 0]} scale={[EX, EY, 0.62]} raycast={() => null} /><mesh geometry={G.brun} material={brun} position={[0, YH, 0]} scale={[EX, EY, 1]} raycast={() => null} />
      {/* Minnisfrumur. Sýktar verða appelsínugular og hluti þeirra hverfur fyrir fullt og allt. */}
      <Eintok n={NM} geo={bf.eitilfruma} efni={hv} lita={(i, c) => { c.set(nytt(i) && NY.current > 0.4 ? NYTT : syktM(i) ? SYKT : LITIR[i % 6]) }} f={(i, o, t) => { stadur(i, t, o); const n = nytt(i) ? NY.current * mjuk(0.5, 0.9, NY.current) : 0, k = Math.max(1 - horfin(i), n); if (k < 0.03) return false; o.rotation.set(i, i * 2 + t * 0.15, 0); o.scale.setScalar(0.135 * k) }} />
      <Eintok n={70} geo={G.veira} efni={veira} f={(i, o, t) => { const j = i % NM; if (!syktM(j) || horfin(j) > 0.6) return false; stadur(j, t, o); const w = i * 1.9 + t * 0.9; o.position.x += 0.17 * Math.cos(w); o.position.y += 0.17 * Math.sin(w); o.position.z += 0.1; o.scale.setScalar(0.034) }} />
      {/* Sýktar frumur fara með blóði upp að þekjunni og smita hana neðan frá */}
      <Eintok n={12} geo={bf.eitilfruma} efni={hv} lita={(i, c) => { c.set(i % 3 ? SYKT : LITIR[i % 6]) }} f={(i, o, t) => { if (slembi(i, 16) > UP.current) return false; const u = (i / 12 + t * 0.06) % 1; if (u < 0.55) { UPP.getPoint(u / 0.55, o.position); o.position.z += 0.16 } else { const v = (u - 0.55) / 0.45; o.position.set(lerp(1.8, lerp(X0 + 0.3, 1.8, slembi(i, 17)), mjuk(0, 0.8, v)), lerp(0.02, 0.22, mjuk(0.4, 1, v)), 0.12) } o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(0.12 * Math.min(1, u * 9, (1 - u) * 9)) }} />
      <Eintok n={16} geo={bf.eitilfruma} efni={tf} f={(i, o, t) => { const k = mjuk(slembi(i, 18) * 0.6, slembi(i, 18) * 0.6 + 0.4, UM.current); if (k < 0.03) return false; o.position.set(lerp(X0 + 0.3, X1 - 0.3, (i + 0.5) / 16) + 0.08 * Math.sin(t * 0.5 + i), lerp(0.05, 0.5, slembi(i, 19)), 0.12); o.rotation.set(i, t * 0.3, 0); o.scale.setScalar(0.1 * k) }} />
    </group>
    <group position={ST.p} rotation={[0, sima ? 0 : -0.22, 0]} scale={ST.k}><Madur efni={mann} /></group>
    <Merki position={a.th === 1 ? [0.2, YT + 0.95, 0.3] : a.lo && a.mo ? [0, YT + 0.95, 0.3] : [0, YH + -1.02, 0.4]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    {a.lik && <Merki position={ST.a(sima ? 0.25 : 0, a.ut ? 0.5 : 0.9)} hlid={sima ? 46 : 0} texti={a.lik} flokkur={sima ? 'lina' : ''} />}
    {!sima && <Merki position={[-2.3, YT - 0.4, 0.2]} hlid={-30} texti="Þekja" flokkur="lina daufur" />}{!sima && <Merki position={[-2.15, YH - 0.2, 0.2]} hlid={-40} texti="Eitill" flokkur="lina daufur" />}
  </group>
}

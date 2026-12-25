import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Jardlag } from './sameiginlegt/jardlag'
import { Madur, madurStad } from './sameiginlegt/Madur'
import { BOGI, Lag, type Leid } from './sameiginlegt/pipa'

/** ba: bakteríur í blóði. hv: daufkyrningar. bo: bólguboðefni. gl: hárin innan á æðinni. vi: víkkun. le: leki. st: tappar. thr: blóðþrýstingur. li: líffæri sem bila. ly: sýklalyf. vo: vökvi. na: noradrenalín. */
const STIG = [
  { ba: 0, hv: 0.2, bo: 0, gl: 1, vi: 0, le: 0, st: 0, thr: 90, li: 0, ly: 0, vo: 0, na: 0, merki: 'Þéttur æðaveggur' },
  { ba: 0.35, hv: 0.6, bo: 0.15, gl: 0.85, vi: 0.08, le: 0, st: 0, thr: 88, li: 0, ly: 0, vo: 0, na: 0, merki: 'Bakteríur í blóðinu' },
  { ba: 0.6, hv: 1, bo: 1, gl: 0.45, vi: 0.5, le: 0.35, st: 0.1, thr: 76, li: 0.2, ly: 0, vo: 0, na: 0, merki: 'Boðefni flæða um allt' },
  { ba: 0.7, hv: 1, bo: 1, gl: 0.12, vi: 0.75, le: 0.8, st: 0.6, thr: 66, li: 0.7, ly: 0, vo: 0, na: 0, merki: 'Leki og örtappar' },
  { ba: 0.8, hv: 0.8, bo: 1, gl: 0, vi: 1, le: 1, st: 1, thr: 46, li: 1, ly: 0, vo: 0, na: 0, merki: 'Æðin er víð og slök' },
  { ba: 0.06, hv: 0.6, bo: 0.25, gl: 0.5, vi: 0.3, le: 0.2, st: 0.2, thr: 80, li: 0.3, ly: 1, vo: 0, na: 0, merki: 'Bakteríurnar rofna' },
  { ba: 0.5, hv: 0.8, bo: 0.6, gl: 0.2, vi: 0.18, le: 0.5, st: 0.5, thr: 72, li: 0.5, ly: 0, vo: 1, na: 1, merki: 'Æðin herpist aftur' },
]
const X0 = -2.45, X1 = 2.3, YV = 0.3, R0 = 0.66
const LEID: Leid = (u) => [lerp(X0, X1, u), YV, 0, 1]
const THEL = /* glsl */ `float c=vw(vec3(vO.x*2.4,vO.y*2.4,vO.z*2.4));float b=smoothstep(.62-.12*kL,.8-.06*kL,c);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.62,.25,.22),vec3(.16,.02,.03),kL),b*(.35+.65*kL));`
/** Slagæðlingur skorinn opinn, þrýstingsmælir og líkami sem sýnir hvaða líffæri fá of lítið blóð. */
export function Streymid({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), sj = useNet('sjuk'), lf = useNet('liffaeri'), lk = useNet('likami'), on = useNet('ondun')
  const BA = useMjukt(a.ba, 0.6), HV = useMjukt(a.hv, 0.6), BO = useMjukt(a.bo, 0.6), GL = useMjukt(a.gl, 0.5), VI = useMjukt(a.vi, 0.6), LE = useMjukt(a.le, 0.6), ST = useMjukt(a.st, 0.5), TH = useMjukt(a.thr / 100, 0.6), LI = useMjukt(a.li, 0.5), LY = useMjukt(a.ly, 0.8), VO = useMjukt(a.vo, 0.8), NA = useMjukt(a.na, 0.8), T = useRef(0), F = useRef(0), sula = useRef<THREE.Mesh>(null)
  const { e: thel, u: ut } = useBodefni({ a: '#eca098', b: '#c4605c', tid: 5, hryf: 0.03, gljai: 0.8, tvihlida: true }, 'blodsykthel', THEL, { kL: 0 })
  const vodvi = useVef({ a: '#b04440', b: '#762024', tid: 5, hryf: 0.05, gljai: 0.4, tvihlida: true }), vefur = useVef({ a: '#d8a890', b: '#a8705e', tid: 2.2, hryf: 0.05, gljai: 0.3, tvihlida: true }), raud = useVef({ a: '#c8262c', b: '#8e1218', tid: 4, hryf: 0.01, gljai: 0.7 }), bakt = useVef({ a: '#4cb878', b: '#247048', tid: 5, hryf: 0.04, gljai: 0.6 }), kj = useVef({ a: '#6a4ab0', b: '#3a2470', tid: 5, hryf: 0.04 }), flaga = useVef({ a: '#e8d49c', b: '#b89a54', tid: 5, hryf: 0.05 }), mann = useVef({ a: '#9a868e', b: '#746068', tid: 1.2, hryf: 0.01, gljai: 0.3, brun: 0.5, gegn: 0.3 })
  const M = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.35, ...x }); return { har: m('#d8c4f0', { roughness: 0.6 }), umfr: m('#f0e4d0', { transparent: true, opacity: 0.26, depthWrite: false }), trefjar: m('#f0dcb0'), gler: m('#c8dcec', { transparent: true, opacity: 0.12, roughness: 0.1, depthWrite: false }), sula: m('#d8303a', { emissive: '#80101a', emissiveIntensity: 0.3 }), strik: m('#ffd060', { emissive: '#a07010', emissiveIntensity: 0.5 }), liff: [m('#e88070'), m('#ecb0a8'), m('#d8404a'), m('#b45048'), m('#c06a58')] } }, [])
  const G = useMemo(() => ({ kula: new THREE.SphereGeometry(1, 20, 14), har: new THREE.CapsuleGeometry(0.009, 0.16, 3, 6).translate(0, 0.08, 0), sula: new THREE.CylinderGeometry(0.062, 0.062, 1, 20).translate(0, 0.5, 0), trefja: new THREE.CapsuleGeometry(0.008, 0.42, 3, 6), lungu: mergeGeometries(['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'].map((n) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', on[n].attributes.position); g.setAttribute('normal', on[n].attributes.normal); g.setIndex(on[n].index); return g })) }), [on])
  const L = useMemo(() => ({ upp: ['#f0a888', '#f0bcb4', '#e04a50', '#c05a4c', '#cc7460'].map((c) => new THREE.Color(c)), gra: new THREE.Color('#4c4668'), c: new THREE.Color() }), [])
  const vidd = () => R0 * (1 + 0.36 * VI.current), vegg = () => 0.24 - 0.1 * VI.current
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; F.current += dt * lerp(0.13, 0.05, Math.max(0, VI.current - 0.2)); ut.kL.value = LE.current
    if (sula.current) { const h = 2.6 * TH.current; sula.current.scale.y = h * (1 + 0.025 * Math.sin(T.current * lerp(6, 11, VI.current))); sula.current.position.y = -1.55 }
    M.liff.forEach((m, i) => { const v = mjuk(i * 0.1, 0.5 + i * 0.1, LI.current); m.color.copy(L.upp[i]).lerp(L.gra, v * 0.92); m.emissive.copy(L.upp[i]); m.emissiveIntensity = 0.22 * (1 - v) * (0.8 + 0.2 * Math.sin(T.current * 3)) })
  })
  const l = () => VI.current, virk = stig || s, SM = madurStad(sima, 4.15, 0.1)
  /** Staður á innra borði eða í holinu: k er hornið og q hve langt út frá miðju. */
  const iAed = (x: number, k: number, q: number, o: THREE.Object3D) => { const w = BOGI(k), r = vidd() * q; o.position.set(x, YV + Math.sin(w) * r, Math.cos(w) * r) }
  const fl = (i: number, n: number, v = 1) => (slembi(i, n) + F.current * v) % 1, jadar = (u: number) => Math.min(1, u * 14, (1 - u) * 14)
  const TAPPAR = [[-1.35, 0.9], [0.2, 0.12], [1.35, 0.82]]
  return <group position={sima ? [-0.12, 2.3, 0] : [-0.25, 0.1, 0]} scale={sima ? 0.68 : 1}>
    <group rotation={[0.1, 0.08, 0]}>
      <Jardlag x0={X0} x1={X1} dypt={1.5} n={60} topp={(x) => 1.85 + 0.03 * Math.sin(x * 3)} botn={() => YV + vidd() + vegg() - 0.02} efni={vefur} lykill={l} /><Jardlag x0={X0} x1={X1} dypt={1.5} n={60} topp={() => YV - vidd() - vegg() + 0.02} botn={(x) => -1.4 + 0.03 * Math.sin(x * 3)} efni={vefur} lykill={l} />
      <Lag n={90} m={40} inn={vidd} ut={() => vidd() + 0.05} efni={thel} lykill={l} leid={LEID} /><Lag n={60} m={30} inn={() => vidd() + 0.05} ut={() => vidd() + vegg()} efni={vodvi} lykill={l} leid={LEID} />
      {/* Loðið lag á æðaþelinu, glycocalyx, sem hverfur í blóðsýkingu */}
      <Eintok n={620} geo={G.har} efni={M.har} f={(i, o, t) => { const k = mjuk(slembi(i, 1) * 0.85, slembi(i, 1) * 0.85 + 0.15, GL.current); if (k < 0.03) return false; const x = lerp(X0 + 0.05, X1 - 0.05, slembi(i, 2)), h = slembi(i, 3); iAed(x, h, 0.995, o); o.rotation.set(Math.atan2(-Math.cos(BOGI(h)), -Math.sin(BOGI(h))), 0, -0.35 + 0.15 * Math.sin(t * 3 + x * 4)); o.scale.set(1, k, 1) }} />
      <Eintok n={72} geo={bf.raudkorn_ein} efni={raud} f={(i, o, t) => { const u = fl(i, 4, 0.8 + 0.4 * slembi(i, 5)); iAed(lerp(X0 + 0.1, X1 - 0.1, u), slembi(i, 6), 0.76 * Math.sqrt(slembi(i, 7)), o); o.position.z += 0.1; o.rotation.set(t * 0.7 + i, i * 2, t * 0.4); o.scale.setScalar(0.105 * jadar(u)) }} />
      <Eintok n={44} geo={sj.bakt} efni={bakt} f={(i, o, t) => { if (slembi(i, 8) > BA.current) return false; const u = fl(i, 9, 0.6); iAed(lerp(X0 + 0.1, X1 - 0.1, u), slembi(i, 10), 0.85 * Math.sqrt(slembi(i, 11)), o); o.position.z += 0.16; o.rotation.set(i, t * 0.5 + i, i * 2 + 0.4 * Math.sin(t + i)); o.scale.setScalar(0.12 * jadar(u)) }} />
      {/* Daufkyrningar velta eftir veggnum */}
      {[0, 1].map((m) => <Eintok key={m} n={13} geo={m ? bf.neutrofill : G.kula} efni={m ? kj : M.umfr} rod={m ? 0 : 4} f={(i, o, t) => { if (slembi(i, 12) > HV.current) return false; const u = fl(i, 13, 0.35), h = i % 2 ? 0.07 + 0.12 * slembi(i, 14) : 0.93 - 0.12 * slembi(i, 14); iAed(lerp(X0 + 0.15, X1 - 0.15, u), h, 0.74, o); o.position.z += 0.14; o.rotation.set(0, 0, -t * 0.6 + i); o.scale.setScalar((m ? 0.15 : 0.165) * jadar(u)) }} />)}
      <Agnir n={130} litur="#ffcc40" ljos={0.35} r={0.026} f={(i, t, o) => { if (slembi(i, 15) > BO.current) return false; const u = (slembi(i, 16) + t * 0.08) % 1; iAed(lerp(X0 + 0.1, X1 - 0.1, u), slembi(i, 17), 0.95 * Math.sqrt(slembi(i, 18)), o); o.position.y += 0.05 * Math.sin(t * 2 + i); o.position.z += 0.2; o.scale.setScalar(jadar(u)) }} />
      {/* Vökvi sígur út á milli frumna og vefurinn bólgnar */}
      <Agnir n={130} litur="#f0b850" ljos={0.12} gegn={0.85} r={0.045} f={(i, t, o) => { if (slembi(i, 19) > LE.current) return false; const u = (slembi(i, 20) + t * 0.09) % 1, n = i % 2 ? 1 : -1, r = lerp(vidd() * 0.8, vidd() + 0.75, mjuk(0, 1, u)); o.position.set(lerp(X0 + 0.2, X1 - 0.2, slembi(i, 21)) + 0.12 * Math.sin(u * 7 + i), Math.max(-1.3, Math.min(1.75, YV + n * r)), 0.08); o.scale.set(1, 1.35, 1).multiplyScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
      {/* Örtappar úr blóðflögum og fíbríni */}
      <Eintok n={66} geo={bf.flaga} efni={flaga} f={(i, o) => { const p = TAPPAR[i % 3], k = mjuk(slembi(i, 22) * 0.75, slembi(i, 22) * 0.75 + 0.25, ST.current); if (k < 0.03) return false; iAed(p[0] + (slembi(i, 23) - 0.5) * 0.75, p[1] + (slembi(i, 24) - 0.5) * 0.22, 0.93 - 0.42 * slembi(i, 25) * ST.current, o); o.position.z += 0.1; o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.085 * k) }} />
      <Eintok n={90} geo={G.trefja} efni={M.trefjar} f={(i, o) => { const p = TAPPAR[i % 3], k = mjuk(slembi(i, 26) * 0.75 + 0.1, slembi(i, 26) * 0.75 + 0.25, ST.current); if (k < 0.03) return false; iAed(p[0] + (slembi(i, 27) - 0.5) * 0.7, p[1] + (slembi(i, 28) - 0.5) * 0.24, 0.92 - 0.42 * slembi(i, 29), o); o.position.z += 0.14; o.rotation.set(i * 1.3, i * 0.7, i * 2.1); o.scale.setScalar(k) }} />
      {/* Meðferðin: sýklalyf, vökvi í æð og noradrenalín við vöðvann */}
      <Agnir n={100} litur="#b8f0ff" ljos={0.4} r={0.034} f={(i, t, o) => { if (slembi(i, 30) > LY.current) return false; const u = (slembi(i, 31) + t * 0.12) % 1; iAed(lerp(X0 + 0.1, X1 - 0.1, u), slembi(i, 32), 0.9 * Math.sqrt(slembi(i, 33)), o); o.position.z += 0.22; o.scale.setScalar(jadar(u)) }} />
      <Eintok n={9} geo={G.kula} efni={bakt} f={(i, o, t) => { if (LY.current < 0.3) return false; const u = (slembi(i, 34) + t * 0.16) % 1; iAed(lerp(X0 + 0.4, X1 - 0.8, slembi(i, 35)) + u * 0.5, slembi(i, 36), 0.6, o); o.position.z += 0.2; o.rotation.z = i; const k = u < 0.75 ? 1 : Math.max(0, 1 - (u - 0.75) * 9); o.scale.set(lerp(0.05, 0.11, u) * k, lerp(0.1, 0.13, u) * k, 0.06 * k) }} />
      <Agnir n={110} litur="#6cb8f4" ljos={0.2} gegn={0.8} r={0.05} f={(i, t, o) => { if (slembi(i, 37) > VO.current) return false; const u = (slembi(i, 38) + t * 0.17) % 1; iAed(lerp(X0 + 0.05, X1 - 0.1, u), slembi(i, 39), 0.85 * Math.sqrt(slembi(i, 40)), o); o.position.z += 0.18; o.scale.setScalar(jadar(u)) }} />
      <Agnir n={70} litur="#d878f0" ljos={0.35} r={0.038} f={(i, t, o) => { if (slembi(i, 41) > NA.current) return false; const n = i % 2 ? 1 : -1, r = vidd() + 0.05 + vegg() * slembi(i, 42); o.position.set(lerp(X0 + 0.1, X1 - 0.1, slembi(i, 43)) + 0.03 * Math.sin(t + i), YV + n * r, 0.04); o.scale.setScalar(0.8 + 0.25 * Math.sin(t * 3 + i)) }} />
    </group>
    {/* Blóðþrýstingur. Strikið er við 65 mmHg. */}
    <group position={[2.72, 0, 0.2]}>
      <mesh position={[0, -0.25, 0]} material={M.gler} renderOrder={5} raycast={() => null}><capsuleGeometry args={[0.1, 2.6, 8, 24]} /></mesh>
      <mesh ref={sula} geometry={G.sula} material={M.sula} raycast={() => null} />
      <mesh position={[0, -1.55 + 2.6 * 0.65, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.strik} raycast={() => null}><torusGeometry args={[0.115, 0.014, 8, 32]} /></mesh>
    </group>
    <group position={SM.p} rotation={[0, sima ? 0 : -0.22, 0]} scale={SM.k}><Madur efni={mann} />
      {[lf.heili, G.lungu, lf.hjarta, lk.nyru, lk.lifur].map((g, i) => <mesh key={i} geometry={g} material={M.liff[i]} raycast={() => null} />)}
    </group>
    <Merki position={[-0.1, YV + (a.vi > 0.4 ? 0.1 : 0.05), 0.95]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={[2.72, -1.55 + 2.6 * 0.65, 0.3]} hlid={sima ? 0 : -24} texti="65" flokkur={sima ? 'daufur' : 'lina daufur'} /><Merki position={[2.72, -1.85, 0.3]} texti="Blóðþrýstingur" flokkur="daufur" />
    {a.li > 0 && <Merki position={SM.a(sima ? 0.35 : 0, a.li > 0.5 ? 0.25 : 0.4)} hlid={sima ? 46 : 0} flokkur={sima ? 'lina' : ''} texti={a.ly || a.vo ? 'Líffærin fá meira blóð' : a.li > 0.5 ? 'Líffærin bila' : 'Líffærin fá minna blóð'} />}
  </group>
}

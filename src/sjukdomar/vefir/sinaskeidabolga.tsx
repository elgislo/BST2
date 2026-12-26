import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { um } from '../../stodkerfi/lidir/beinasafn'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { BOGI, Lag } from './sameiginlegt/pipa'

/** vi: hve langt sinin rennur. bo: vökvi og bólga í slíðrinu. th: þykknun undir bandinu. hn: hnútur á sininni. ve: verkur. ly: steri. op: bandið klippt. sp: spelka. */
const STIG = [
  { vi: 0.75, bo: 0, th: 0, hn: 0, ve: 0, ly: 0, op: 0, sp: 0, merki: 'Sinarnar renna frjálst', hond: 'Þumallinn hreyfist vel' },
  { vi: 0.75, bo: 0.3, th: 0.08, hn: 0, ve: 0.2, ly: 0, op: 0, sp: 0, merki: 'Núningur undir bandinu', hond: 'Sama hreyfing aftur og aftur' },
  { vi: 0.45, bo: 1, th: 0.3, hn: 0, ve: 0.8, ly: 0, op: 0, sp: 0, merki: 'Vökvi þenur slíðrið', hond: 'Sárt að hreyfa þumalinn' },
  { vi: 0.24, bo: 0.55, th: 1, hn: 0.25, ve: 1, ly: 0, op: 0, sp: 0, merki: 'Slíðrið er þykkt og þröngt', hond: 'Þumallinn hreyfist lítið' },
  { vi: 1.25, bo: 0.4, th: 1, hn: 1, ve: 0.8, ly: 0, op: 0, sp: 0, merki: 'Sinin situr föst og hrekkur', hond: 'Hreyfingin stoppar' },
  { vi: 0.04, bo: 0.3, th: 0.4, hn: 0, ve: 0.1, ly: 0, op: 0, sp: 1, merki: 'Minni núningur', hond: 'Spelka heldur kyrru' },
  { vi: 0.6, bo: 0.1, th: 0.35, hn: 0.1, ve: 0.1, ly: 1, op: 0, sp: 0, merki: 'Bólgan minnkar', hond: 'Þumallinn liðkast' },
  { vi: 0.75, bo: 0.15, th: 0.7, hn: 0.3, ve: 0.05, ly: 0, op: 1, sp: 0, merki: 'Bandið er opið', hond: 'Þumallinn er laus' },
]
const X0 = -3.6, X1 = 3.1, RS = 0.95, BA = 0.95, HN = 1.5, SIN: [number, number][] = [[0.4, -0.1], [-0.36, 0.08]]
const undirBandi = (x: number) => mjuk(BA + 0.35, BA - 0.15, Math.abs(x))
const FAST = ['oln', 'geislabein', 'batur', 'mani', 'thristrendingur', 'baun', 'stortrapisa', 'litlatrapisa', 'kollur', 'krokur', 'm2', 'm3', 'm4', 'm5', 'p2', 'q2', 'd2', 'p3', 'q3', 'd3', 'p4', 'q4', 'd4', 'p5', 'q5', 'd5'], THUMALL = ['m1', 'p1', 'd1'], LIDUR = [2.77, -2.06, 1.28]
/** Sin úr mörgum samsíða þráðaknippum. Seinna formið er með hnút sem situr rétt utan við bandið. */
function sinform() {
  const L = 8.2, b: [number, number][] = [[0, 0]]; for (let i = 0; i < 6; i++) b.push([0.2 * Math.cos(i * 1.047), 0.2 * Math.sin(i * 1.047)]); for (let i = 0; i < 12; i++) b.push([0.385 * Math.cos(i * 0.5236 + 0.26), 0.385 * Math.sin(i * 0.5236 + 0.26)])
  const g = mergeGeometries(b.map(([y, z], i) => new THREE.CylinderGeometry(0.106, 0.106, L, 12, 110).rotateZ(-Math.PI / 2).translate(0.05 * Math.sin(i * 7), y, z)))
  const P = g.attributes.position, n = new Float32Array(P.count * 3)
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), w = x * 0.22, c = Math.cos(w), s = Math.sin(w), yy = y * c - z * s, zz = y * s + z * c, k = 1 + 0.6 * Math.exp(-(((x - HN) / 0.42) ** 2)); P.setXYZ(i, x, yy, zz); n.set([x, yy * k, zz * k], i * 3) }
  g.computeVertexNormals(); g.morphAttributes.position = [new THREE.BufferAttribute(n, 3)]; return g
}
/** Slíðrið við þumalinn skorið opið eftir endilöngu, og höndin öll til hliðar. */
export function Slidrid({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), hb = useNet('stod-hond'), hv = useNet('stod-vodvar'), bf = useNet('blodfrumur'), T = useRef(0), X = useRef(0), sin = useRef<(THREE.Mesh | null)[]>([]), thumall = useRef<THREE.Group>(null), W = useMemo(() => ({ q: new THREE.Quaternion(), e: new THREE.Euler() }), [])
  const VI = useMjukt(a.vi, 0.8), BO = useMjukt(a.bo, 0.7), TH = useMjukt(a.th, 0.6), HK = useMjukt(a.hn, 0.7), VE = useMjukt(a.ve, 0.9), LY = useMjukt(a.ly, 0.8), OP = useMjukt(a.op, 0.7), SP = useMjukt(a.sp, 0.9)
  const G = useMemo(() => ({ sin: sinform(), kula: new THREE.SphereGeometry(1, 20, 14) }), [])
  const sinE = useVef({ a: '#bfa878', b: '#7c6238', tid: 6, hryf: 0.015, gljai: 0.6 }), slid = useVef({ a: '#7ea8c4', b: '#4c7694', tid: 4, hryf: 0.03, gljai: 0.8, tvihlida: true }), bolg = useVef({ a: '#c46a5e', b: '#8c3a38', tid: 5, hryf: 0.05, gljai: 0.7, tvihlida: true }), band = useVef({ a: '#94a2ac', b: '#5e6e78', tid: 9, hryf: 0.03, gljai: 0.4, tvihlida: true }), bein = useVef({ a: '#c8b48e', b: '#8e7850', tid: 6, hryf: 0.03, gljai: 0.25, tvihlida: true }), svamp = useVef({ a: '#a8705c', b: '#6c3c34', tid: 7, hryf: 0.14, gljai: 0.2, tvihlida: true })
  const M = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.5, clearcoat: 0.4, envMapIntensity: 0.4, ...x }); return { bein: m('#b8a47c'), thum: m('#c8b488'), sin: m('#8fb4cc'), glod: m('#ff5a3c', { transparent: true, opacity: 0, emissive: '#ff3a20', emissiveIntensity: 0.9, depthWrite: false }), spelka: m('#3c78a8', { transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }), hvit: m('#d8c0e8'), nal: m('#c4ccd6', { metalness: 0.7, roughness: 0.3 }) } }, []), glod = useRef<THREE.Mesh>(null), spelka = useRef<THREE.Mesh>(null), nal = useRef<THREE.Group>(null)
  useLayoutEffect(() => { sin.current.forEach((m) => m?.updateMorphTargets()) }, [])
  /** Staða sinarinnar. Þegar hún festist stöðvast hnúturinn við brúnina og hrekkur svo í gegn. */
  const stada = (t: number) => { const u = (t * 0.2) % 1, jofn = Math.cos(u * Math.PI * 2), kippt = u < 0.5 ? 1 - 0.36 * mjuk(0.02, 0.14, u) - 1.64 * mjuk(0.36, 0.385, u) : -1 + 0.36 * mjuk(0.52, 0.64, u) + 1.64 * mjuk(0.86, 0.885, u); return lerp(jofn, kippt, mjuk(0.5, 0.95, HK.current)) }
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05) * lerp(1, 1.7, n === 1 && !s ? 1 : 0); const t = T.current, k = stada(t); X.current = -0.2 - HN * mjuk(0.5, 1, HK.current) + VI.current * k
    sin.current.forEach((m, i) => { if (!m) return; m.position.x = X.current * (i ? 0.82 : 1) + (i ? 0.1 : 0); if (m.morphTargetInfluences) m.morphTargetInfluences[0] = HK.current * (i ? 0.45 : 1) })
    if (thumall.current) { W.e.set(0, 0, 0.16 + 0.24 * Math.min(1, VI.current) * k * (1 - SP.current)); um(thumall.current, LIDUR, W.q.setFromEuler(W.e)) }
    M.glod.opacity = VE.current * (0.3 + 0.16 * Math.sin(t * 4)); if (glod.current) glod.current.visible = VE.current > 0.03
    M.spelka.opacity = 0.5 * SP.current; if (spelka.current) spelka.current.visible = SP.current > 0.02
    if (nal.current) { nal.current.visible = LY.current > 0.02; nal.current.position.set(-1.5 - 1.3 * (1 - LY.current), 0.72 + 1.6 * (1 - LY.current), 0.35) }
  })
  const x = (u: number) => X0 + (X1 - X0) * u
  /** Innra borð slíðursins: víðara utan við bandið þegar vökvi safnast, þrengra undir því þegar það þykknar. */
  const inn = (u: number, k: number) => { const q = undirBandi(x(u)), e = Math.min(u, 1 - u), bunga = (1 - q) * mjuk(0, 0.16, e); return RS + 0.42 * BO.current * bunga - 0.17 * TH.current * q - 0.2 * mjuk(0.05, 0, e) + 0.012 * BO.current * Math.sin(k * 40 + u * 50) }
  const l1 = (u: number, k: number) => inn(u, k) + 0.05 + 0.06 * BO.current, l2 = (u: number, k: number) => l1(u, k) + 0.05
  const bx = (u: number) => -BA + 2 * BA * u, uS = (u: number) => (bx(u) - X0) / (X1 - X0), klippt = (k: number) => (OP.current > 0.01 ? mjuk(0.42 * OP.current - 0.02, 0.42 * OP.current + 0.02, k) : 1)
  const bInn = (u: number, k: number) => { const h = klippt(k); return l2(uS(u), k) + lerp(-0.03, 0.01 + 0.4 * OP.current * mjuk(0.72, 0.42, k), h) }, bUt = (u: number, k: number) => bInn(u, k) + (0.2 + 0.2 * TH.current) * mjuk(0, 0.05, Math.min(u, 1 - u) + 0.02) * klippt(k)
  const l = () => BO.current * 7 + TH.current * 11 + OP.current * 17, virk = stig || s
  return <group>
    <group position={sima ? [0.15, -1.1, 0] : [-0.45, 0.05, 0]} scale={sima ? 0.58 : 0.94} rotation={[0.16, -0.12, 0]}>
      <Lag x0={X0} x1={X1} n={120} m={40} inn={inn} ut={l1} efni={bolg} lykill={l} /><Lag x0={X0} x1={X1} n={120} m={30} inn={l1} ut={l2} efni={slid} lykill={l} />
      <Lag x0={-BA} x1={BA} n={40} m={44} inn={bInn} ut={bUt} efni={band} lykill={l} />
      {SIN.map(([y, z], i) => <mesh key={i} ref={(m) => { sin.current[i] = m }} geometry={G.sin} material={sinE} position={[0, y, z]} scale={[1, 0.72, 0.72]} raycast={() => null} />)}
      {/* Geislabeinið undir slíðrinu, skorið svo svampurinn sjáist */}
      <group position={[0, -2.35, -0.15]}><Lag x0={-4.4} x1={3.4} n={60} m={30} inn={() => 0.88} ut={(u) => 1.04 + 0.02 * Math.sin(u * 14)} efni={bein} lykill={() => 1} /><Lag x0={-4.35} x1={3.35} n={80} m={36} inn={(u, k) => 0.7 + 0.08 * Math.sin(u * 90) * Math.sin(k * 26)} ut={() => 0.89} efni={svamp} lykill={() => 1} /></group>
      {/* Vökvinn í slíðrinu */}
      <Agnir n={170} litur="#58c8e8" ljos={0.3} f={(i, t, o) => { if (slembi(i, 1) > 0.2 + 0.8 * BO.current) return false; const u = 0.06 + 0.88 * slembi(i, 2), q = undirBandi(x(u)); if (slembi(i, 3) < q * 0.75) return false; const k = 0.04 + 0.92 * slembi(i, 4), r = inn(u, k) - 0.1 - 0.16 * BO.current * slembi(i, 5) * (1 - q), w = BOGI(k); o.position.set(x(u) + 0.12 * Math.sin(t * 0.7 + i) + 0.12 * X.current, Math.sin(w) * r, Math.cos(w) * r + 0.05); o.scale.setScalar(0.03 + 0.03 * slembi(i, 6)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Agnir n={34} litur="#58c8e8" ljos={0.35} f={(i, t, o) => { const k = mjuk(slembi(i, 21), slembi(i, 21) + 0.1, BO.current * 1.1); if (k < 0.03) return false; const x1 = i % 2 ? lerp(-3.2, -1.45, slembi(i, 22)) : lerp(1.4, 2.7, slembi(i, 22)), h = i % 4 < 2 ? 1 : -1; o.position.set(x1 + 0.05 * Math.sin(t + i), h * (RS + 0.03 + 0.2 * slembi(i, 23)), 0.02); o.scale.set(1.5, 0.8, 0.7).multiplyScalar(0.09 * k) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
      <Eintok n={22} geo={bf.neutrofill} efni={M.hvit} f={(i, o, t) => { const k = mjuk(slembi(i, 7), slembi(i, 7) + 0.12, BO.current * 0.95 * (1 - LY.current)); if (k < 0.03) return false; const u = 0.08 + 0.84 * slembi(i, 8), kk = 0.12 + 0.7 * slembi(i, 9), w = BOGI(kk), r = inn(u, kk) - 0.06; o.position.set(x(u) + 0.05 * Math.sin(t * 0.5 + i), Math.sin(w) * r, Math.cos(w) * r + 0.06); o.rotation.set(i, i * 2 + t * 0.2, 0); o.scale.setScalar(0.12 * k) }} />
      {/* Verkjaneistar þar sem sinin nuddast við bandið */}
      <Agnir n={50} litur="#ff5a3a" ljos={0.9} f={(i, t, o) => { if (slembi(i, 10) > VE.current * 0.95) return false; const u = (slembi(i, 11) + t * 0.55) % 1, w = slembi(i, 12) * 6.283; o.position.set((slembi(i, 13) - 0.5) * 1.7 + Math.cos(w) * 0.3 * u, (i % 2 ? 0.95 : -0.92) + (i % 2 ? 1 : -1) * 0.5 * u, 0.42 + 0.35 * u); o.scale.setScalar(0.034 * (1 - u)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Agnir n={60} litur="#ffcf4a" ljos={0.5} f={(i, t, o) => { if (slembi(i, 14) > LY.current) return false; const u = 0.08 + 0.84 * slembi(i, 15), k = 0.08 + 0.8 * slembi(i, 16), w = BOGI(k), r = inn(u, k) - 0.12; o.position.set(x(u) + 0.1 * Math.sin(t * 0.6 + i), Math.sin(w) * r, Math.cos(w) * r + 0.12); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.06) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <group ref={nal} rotation={[0, 0, 0.7]}><mesh position={[0, 0.9, 0]} material={M.nal} raycast={() => null}><cylinderGeometry args={[0.035, 0.035, 1.8, 14]} /></mesh><mesh position={[0, 2.3, 0]} material={M.spelka} raycast={() => null}><cylinderGeometry args={[0.2, 0.2, 1, 24]} /></mesh></group>
      <Merki position={[-0.1, sima ? 1.95 : 1.72, 0.3]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      {!sima && <><Merki position={[-2.3, 1.02, 0.2]} hlid={0} texti={a.bo > 0.8 ? 'Slíðrið er þanið' : 'Sinaslíður'} flokkur="lina daufur" /><Merki position={[2.2, 0.4, 0.5]} texti={a.hn > 0.8 ? 'Hnútur á sininni' : 'Tvær sinar'} flokkur="daufur" /><Merki position={[0.8, -1.15, 0.2]} hlid={70} texti="Þverband" flokkur="lina daufur" /></>}
      <Merki position={[-2.2, -2.45, 0.9]} texti="Bein" flokkur="daufur" />
    </group>
    {/* Höndin og hvar slíðrið er */}
    <group position={sima ? [-0.1, 2.35, 0] : [4.5, 1.1, 0]} scale={sima ? 0.95 : 1.25} rotation={[0, sima ? 0 : -0.1, Math.PI]}><group position={[-2.68, 2.25, -1.4]}>
      {FAST.map((b) => hb[b] && <mesh key={b} geometry={hb[b]} material={M.bein} raycast={() => null} />)}
      <group ref={thumall}>{THUMALL.map((b) => hb[b] && <mesh key={b} geometry={hb[b]} material={M.thum} raycast={() => null} />)}</group>
      {['thum_fra', 'thum_rettir_s'].map((b) => hv[b] && <mesh key={b} geometry={hv[b]} material={M.sin} raycast={() => null} />)}
      <mesh ref={glod} geometry={G.kula} material={M.glod} position={[2.74, -1.78, 1.15]} scale={[0.13, 0.24, 0.13]} renderOrder={5} raycast={() => null} />
      <mesh ref={spelka} position={[2.62, -1.75, 1.2]} scale={[0.36, 1, 0.3]} material={M.spelka} renderOrder={6} raycast={() => null}><cylinderGeometry args={[1.1, 0.9, 1.35, 40, 1, true]} /></mesh>
    </group></group>
    <Merki position={sima ? [1.35, 2.3, 0.3] : [4.3, -1.85, 0.3]} texti={a.hond} flokkur={virk ? '' : 'daufur'} />
  </group>
}

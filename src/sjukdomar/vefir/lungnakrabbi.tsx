import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'
import { Jardlag } from './sameiginlegt/jardlag'

/** re: reykur. me: flöguþekja í stað bifhára. mi: afbrigðilegar frumur í þekjunni. ae: stærð meinsins. lo: lokun berkjunnar. ei: frumur í eitli. bl: frumur í blóði. vb: vaxtarboð. ly: lyf á viðtökum. sk: hluti lungans tekinn. */
const STIG = [
  { re: 0, me: 0, mi: 0, ae: 0, lo: 0, ei: 0, bl: 0, vb: 0, ly: 0, sk: 0, merki: 'Bifhár hreinsa loftið' },
  { re: 1, me: 1, mi: 0, ae: 0, lo: 0, ei: 0, bl: 0, vb: 0, ly: 0, sk: 0, merki: 'Flatar frumur án bifhára' },
  { re: 1, me: 1, mi: 1, ae: 0.12, lo: 0, ei: 0, bl: 0, vb: 0.2, ly: 0, sk: 0, merki: 'Afbrigðilegar frumur' },
  { re: 1, me: 1, mi: 1, ae: 0.93, lo: 1, ei: 0.25, bl: 0, vb: 0.6, ly: 0, sk: 0, merki: 'Meinið lokar berkjunni' },
  { re: 1, me: 1, mi: 1, ae: 1, lo: 1, ei: 1, bl: 1, vb: 0.8, ly: 0, sk: 0, merki: 'Frumur losna frá meininu' },
  { re: 0, me: 0.5, mi: 0, ae: 0, lo: 0, ei: 0, bl: 0, vb: 0, ly: 0, sk: 1, merki: 'Efra blaðið tekið' },
  { re: 0, me: 0.5, mi: 1, ae: 0.45, lo: 0, ei: 0.4, bl: 0.15, vb: 0.04, ly: 1, sk: 0, merki: 'Vaxtarboðin stöðvast' },
]
const N = 26, X0 = -2.6, X1 = 2.55, XM = 0.2, HAED = 1.75, NK = 190
const kx = (i: number) => lerp(X0 + 0.1, X1 - 0.1, i / (N - 1))
/** Frumurnar í meininu raðast út frá miðju. Upp í holrýmið og niður í vegginn. */
const FRUMUR = Array.from({ length: NK }, (_, i) => { const r = Math.sqrt((i + 0.5) / NK), w = i * 2.39996, c = Math.cos(w), q = Math.sin(w); return { x: c * r * 1.12, y: q * r * (q > 0 ? 1.36 : 1.18), z: 0.55 * Math.sqrt(Math.max(0, 1 - r * r)), r } })
const EITILL: [number, number] = [1.95, -1.2]
/** Berkja skorin eftir endilöngu og lungun við hliðina. */
export function Berkjumein({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), sj = useNet('sjuk'), on = useNet('ondun'), bf = useNet('blodfrumur'), RE = useMjukt(a.re, 0.6), ME = useMjukt(a.me, 0.5), MI = useMjukt(a.mi, 0.5), AE = useMjukt(a.ae, 0.45), LO = useMjukt(a.lo, 0.45), EI = useMjukt(a.ei, 0.5), BL = useMjukt(a.bl, 0.5), VB = useMjukt(a.vb, 0.7), LY = useMjukt(a.ly, 0.7), SK = useMjukt(a.sk, 0.7), sneid = useRef<THREE.Group>(null), lungu = useRef<THREE.Group>(null), blad = useRef<THREE.Group>(null), kjarni = useRef<THREE.Mesh>(null), blettur = useRef<THREE.Mesh>(null), T = useRef(0)
  const veggur = useVef({ a: '#b4686a', b: '#7a3c44', tid: 2.6, hryf: 0.02, gljai: 0.5, tvihlida: true }), stod = useVef({ a: '#d08a80', b: '#9c5654', tid: 5, hryf: 0.01, gljai: 0.5 }), floga = useVef({ a: '#d8a48c', b: '#a86c58', tid: 5, hryf: 0.01, gljai: 0.4 }), mein = useVef({ a: '#9a5ac8', b: '#5a2c86', tid: 4, hryf: 0.04, gljai: 0.4 }), brjosk = useVef({ a: '#8fb0ba', b: '#5c7c88', tid: 3, hryf: 0.01, gljai: 0.6 }), eitil = useVef({ a: '#8aa05a', b: '#55683a', tid: 4, hryf: 0.03, gljai: 0.4 })
  const e = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, ...x }), g = { transparent: true, depthWrite: false }
    return { aed: m('#c0343c', { ...g, opacity: 0.4 }), sog: m('#a8c878', { ...g, opacity: 0.4 }), slim: m('#c4cc8a', { ...g, opacity: 0.5, side: THREE.DoubleSide }), rk: m('#c0282e'), lunga: m('#d88a88', { ...g, opacity: 0.3 }), blad: m('#d88a88', { ...g, opacity: 0.3 }), rör: m('#d8b8a4'), mein: m('#8a48ba', { emissive: '#4a1a70', emissiveIntensity: 0.4 }) }
  }, [])
  const G = useMemo(() => {
    const kula = new THREE.SphereGeometry(1, 28, 20), sog = new THREE.CatmullRomCurve3([[0.75, -0.55, 0.12], [1.15, -0.95, 0.16], [1.55, -1.1, 0.14], [EITILL[0], EITILL[1], 0.1]].map((p) => new THREE.Vector3(p[0], p[1], p[2])), false, 'centripetal')
    return { kula, stod: new RoundedBoxGeometry(0.175, 0.42, 0.24, 4, 0.05).translate(0, 0.21, 0), har: new THREE.CapsuleGeometry(0.0085, 0.13, 3, 6).translate(0, 0.075, 0), sogc: sog, sog: new THREE.TubeGeometry(sog, 50, 0.085, 14), aed: new THREE.CylinderGeometry(0.23, 0.23, X1 - X0, 28, 1, true).rotateZ(Math.PI / 2), brj: new THREE.CapsuleGeometry(0.13, 0.62, 10, 20).rotateZ(Math.PI / 2) }
  }, []), v = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const k = mjuk(0.05, 0.9, SK.current), A = AE.current
    if (sneid.current) { sneid.current.visible = k < 0.97; sneid.current.scale.setScalar(Math.max(0.001, 1 - k)); sneid.current.position.set(-0.6 * k, 0, 0) }
    if (lungu.current) { lungu.current.position.set(...(sima ? [lerp(3.95, 1, k), lerp(0.2, 0.2, k), 0.2] : [lerp(3.92, 1.1, k), lerp(0.75, 0.15, k), 0.2]) as [number, number, number]); lungu.current.scale.setScalar(sima ? lerp(0.92, 1.5, k) : lerp(0.86, 1.7, k)); lungu.current.rotation.y = -0.2 + 0.18 * Math.sin(T.current * 0.4) }
    if (blad.current) blad.current.scale.setScalar(Math.max(0.001, (1 - 0.35 * LO.current) * (1 - mjuk(0.35, 1, SK.current)) * (1 + 0.012 * Math.sin(T.current * 1.4) * (1 - LO.current)))); e.blad.color.set('#d88a88').lerp(c1.set('#7a3a4c'), LO.current); e.blad.opacity = 0.3 + 0.35 * LO.current
    if (kjarni.current) { kjarni.current.visible = A > 0.2; kjarni.current.scale.set(1.0 * A, 1.22 * A, 0.62 * A) } if (blettur.current) blettur.current.scale.setScalar(Math.max(0.001, 0.05 * MI.current + 0.15 * A) * (1 - mjuk(0.1, 0.5, SK.current)))
  })
  const c1 = useMemo(() => new THREE.Color(), [])
  /** Hve mikið þekjan er breytt á staðnum x. */
  const br = (x: number) => mjuk(0, 0.5, ME.current * 1.55 - Math.abs(x - XM) * 0.5), mb = (x: number) => MI.current * mjuk(1.15, 0.75, Math.abs(x - XM))
  const rod = (i: number): [number, number, number, number] => { const r = Math.floor(i / N), x = kx(i % N) + (r === 1 ? 0.09 : 0); return r === 2 ? [x, HAED, -0.1, -1] : [x, 0, r ? -0.36 : -0.1, 1] }
  const imeini = (x: number, y: number) => AE.current > 0.1 && Math.hypot((x - XM) / 1.12, (y - 0.3) / 1.36) < AE.current
  return <group position={sima ? [-0.62, 0.82, 0] : [0.05, 0.12, 0]} scale={sima ? 0.56 : 0.98} rotation={[0.12, -0.08, 0]}>
    <group ref={sneid}>
      <Jardlag x0={X0} x1={X1} dypt={1.5} n={90} m={40} topp={(x, z) => { const q = Math.max(0, (-z - 0.45) / 1.05); return Math.min(HAED + 0.1, 0.02 * Math.sin(x * 6) + 1.85 * q * q) }} botn={() => -2.3} efni={veggur} lykill={() => 1} />
      <Bordi n={60} m={6} dypt={1.5} bunga={0.03} f={(u) => { const x = lerp(X0, X1, u); return [x, HAED, x, HAED + 0.58] }} efni={veggur} lykill={() => 1} />
      {/* Bifhárafrumur */}
      <Eintok n={N * 3} geo={G.stod} efni={stod} f={(i, o) => { const [x, y, z, h] = rod(i), k = 1 - br(x) * (h < 0 ? 0.8 : 1); if (k < 0.06) return false; o.position.set(x, y, z); o.scale.set(1, h * k, 1) }} />
      <Agnir n={N * 3} litur="#6a3c7e" ljos={0.04} f={(i, _t, o) => { const [x, y, z, h] = rod(i), k = 1 - br(x); if (k < 0.2) return false; o.position.set(x, y + h * (0.13 + 0.05 * (i % 2)) * k, z + 0.12); o.scale.set(0.05, 0.075 * k, 0.02) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
      <Agnir n={N * 3 * 5} litur="#ecc8b4" ljos={0.05} f={(i, t, o) => { const [x, y, z, h] = rod(Math.floor(i / 5)), k = 1 - mjuk(0, 0.55, br(x)); if (k < 0.05) return false; const dx = ((i % 5) - 2) * 0.034; o.position.set(x + dx, y + h * 0.41 * (1 - br(x)), z + 0.05 * ((i % 2) - 0.5)); o.rotation.z = (h < 0 ? Math.PI : 0) + 0.5 * Math.sin(t * 7 - (x + dx) * 3.2); o.scale.setScalar(k) }}><primitive object={G.har} attach="geometry" /></Agnir>
      {/* Flöguþekja kemur í staðinn */}
      <Eintok n={N * 4 * 2} geo={G.kula} efni={floga} f={(i, o) => { const l = i % 4, j = Math.floor(i / 4), r = Math.floor(j / N), x = kx(j % N) + (l % 2 ? 0.1 : 0), k = br(x) * (1 - 0.92 * mb(x)); if (k < 0.05 || (r === 0 && imeini(x, 0.1))) return false; o.position.set(x, (0.05 + l * 0.085) * k, r ? -0.36 : -0.08); o.rotation.y = i; o.scale.set(0.14 + 0.02 * l, 0.06 - 0.008 * l, 0.14).multiplyScalar(k) }} />
      {/* Slímið sem bifhárin færa eða safnast fyrir */}
      <Bordi n={70} m={3} dypt={0.45} bunga={0.01} f={(u) => { const x = lerp(X0, X1, u), y = lerp(0.56, 0.37, br(x)), þ = 0.035 + 0.13 * br(x) * (1 - mb(x)); return [x, y, x, y + þ + 0.012 * Math.sin(x * 7 - T.current * 2)] }} efni={e.slim} lykill={() => ME.current * 5 + MI.current * 2 + T.current * 0.7} rod={3} />
      {/* Misvöxtur og svo mein */}
      <Eintok n={54} geo={sj.krabbi1} efni={mein} f={(i, o, t) => { const l = i % 3, x = XM + (Math.floor(i / 3) - 8.5) * 0.118 + 0.05 * (l % 2), k = mb(x) * mjuk(0, 0.25, MI.current * 1.2 - slembi(i, 1) * 0.6); if (k < 0.05) return false; o.position.set(x, 0.08 + l * 0.14, -0.04 + 0.06 * slembi(i, 2)); o.rotation.set(i, i * 2 + 0.1 * t, 0); o.scale.setScalar((0.085 + 0.04 * slembi(i, 3)) * k) }} />
      <mesh ref={kjarni} geometry={G.kula} material={e.mein} position={[XM, 0.3, -0.12]} raycast={() => null} />
      <Eintok n={NK} geo={sj.krabbi0} efni={mein} f={(i, o, t) => { const q = FRUMUR[i], A = AE.current, k = mjuk(q.r - 0.08, q.r + 0.03, A); if (k < 0.03) return false; o.position.set(XM + q.x, 0.3 + q.y, 0.02 + q.z * A); o.rotation.set(i, i * 2 + t * 0.08, 0); o.scale.setScalar((0.115 + 0.045 * slembi(i, 4)) * k * (1 + 0.035 * Math.sin(t * 1.7 + i))) }} />
      {/* Vaxtarboð inn í frumurnar og lyf sem lokar fyrir þau */}
      <Agnir n={44} litur="#ffe04a" ljos={1} f={(i, t, o) => { if (slembi(i, 5) > VB.current) return false; const q = FRUMUR[(i * 13) % NK], u = (slembi(i, 6) + t * 0.35) % 1; if (q.r > AE.current) return false; o.position.set(XM + q.x, 0.3 + q.y, 0.16 + q.z * AE.current); o.scale.setScalar(0.045 * Math.sin(u * Math.PI)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Agnir n={46} litur="#4ae08a" ljos={0.5} f={(i, t, o) => { const k = mjuk(slembi(i, 7) * 0.6, slembi(i, 7) * 0.6 + 0.4, LY.current); if (k < 0.03) return false; const w = slembi(i, 8) * 6.283, q = Math.sqrt(slembi(i, 9)) * AE.current, d = 1 - k; o.position.set(XM + Math.cos(w) * q * 1.1 + d * 1.5, 0.3 + Math.sin(w) * q * 1.2 - d * 2, 0.24 + 0.5 * AE.current * Math.sqrt(1 - Math.min(1, (q / Math.max(0.01, AE.current)) ** 2))); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.06 * k) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      {/* Brjósk í veggnum, æð, sogæð og eitill */}
      {[-1.95, -0.95, 1.35].map((x) => <mesh key={x} geometry={G.brj} material={brjosk} position={[x, -0.48, -0.02]} raycast={() => null} />)}{[-2, -0.95, 0.1, 1.15, 2.1].map((x) => <mesh key={x} geometry={G.brj} material={brjosk} position={[x, HAED + 0.32, -0.02]} scale={[0.9, 0.9, 0.9]} raycast={() => null} />)}
      <mesh geometry={G.aed} material={e.aed} position={[(X0 + X1) / 2, -1.9, 0.08]} renderOrder={4} raycast={() => null} />
      <Eintok n={34} geo={bf.raudkorn_ein} efni={e.rk} f={(i, o, t) => { const u = (slembi(i, 10) + t * 0.07) % 1; o.position.set(lerp(X0, X1, u), -1.9 + 0.28 * (slembi(i, 11) - 0.5), 0.1 + 0.1 * (slembi(i, 12) - 0.5)); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.085 * Math.min(1, u * 14, (1 - u) * 14)) }} />
      <mesh geometry={G.sog} material={e.sog} renderOrder={4} raycast={() => null} /><mesh geometry={G.kula} material={eitil} position={[EITILL[0], EITILL[1], 0]} scale={[0.4, 0.3, 0.18]} raycast={() => null} />
      <Eintok n={26} geo={sj.krabbi2} efni={mein} f={(i, o, t) => { const k = mjuk(slembi(i, 13) * 0.7, slembi(i, 13) * 0.7 + 0.3, EI.current); if (k < 0.03) return false; const w = i * 2.4, r = Math.sqrt(i / 26); o.position.set(EITILL[0] + Math.cos(w) * r * 0.34, EITILL[1] + Math.sin(w) * r * 0.24, 0.2 - 0.12 * r * r); o.rotation.set(i, t * 0.1, 0); o.scale.setScalar(0.07 * k) }} />
      <Agnir n={8} litur="#9a5ac8" ljos={0.15} f={(i, t, o) => { if (i / 8 >= EI.current) return false; const u = (i / 8 + t * 0.07) % 1; G.sogc.getPointAt(u, v); o.position.copy(v); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.065 * Math.min(1, u * 8, (1 - u) * 8)) }}><primitive object={sj.krabbi2} attach="geometry" /></Agnir>
      <Agnir n={9} litur="#9a5ac8" ljos={0.15} f={(i, t, o) => { if (i / 9 >= BL.current) return false; const u = (i / 9 + t * 0.07) % 1, n = mjuk(0, 0.25, u); o.position.set(lerp(XM + 0.1 * (i % 3), X1, u), lerp(-0.8, -1.9, n) + 0.08 * Math.sin(i * 3), 0.2); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.095 * Math.min(1, u * 8, (1 - u) * 10)) }}><primitive object={sj.krabbi2} attach="geometry" /></Agnir>
      {/* Loft og reykur */}
      <Agnir n={70} litur="#a9dcff" ljos={0.5} f={(i, t, o) => { const u = (slembi(i, 14) + t * 0.16) % 1, x = lerp(X0, X1, u), y = lerp(0.72, 1.24, slembi(i, 15)); if (imeini(x, y) || (LO.current > 0.5 && x > XM - 0.4)) return false; o.position.set(x, y, -0.15 - 0.35 * slembi(i, 16)); o.rotation.z = Math.PI / 2; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><capsuleGeometry args={[0.018, 0.16, 4, 8]} /></Agnir>
      <Agnir n={80} litur="#8a7650" ljos={0.08} f={(i, t, o) => { if (slembi(i, 17) > RE.current) return false; const u = (slembi(i, 18) + t * 0.11) % 1, sest = i % 3 === 0, x = lerp(X0, X1, u), y0 = lerp(0.65, 1.26, slembi(i, 19)), y = sest ? lerp(y0, 0.52, mjuk(0.1, 0.6, u)) : y0 + 0.05 * Math.sin(t * 2 + i); if (imeini(x, y) || (LO.current > 0.5 && x > XM - 0.4)) return false; o.position.set(x, y, -0.05 - 0.3 * slembi(i, 20)); o.rotation.set(t + i, i, 0); o.scale.setScalar((0.028 + 0.03 * slembi(i, 21)) * Math.min(1, u * 9, (1 - u) * 9)) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
      <Merki position={a.ae > 0.5 ? [XM - 0.3, 1.1, 0.6] : [XM, a.mi ? 0.42 : 0.5, 0.3]} hlid={sima ? 0 : a.ae > 0.5 ? -110 : 0} texti={a.merki} flokkur={`${!sima && a.ae > 0.5 ? 'lina ' : ''}${stig || s ? 'fremst' : ''}`} />
      {!sima && <Merki position={[-1.95, -0.48, 0.2]} hlid={-46} texti="Brjósk" flokkur="lina daufur" />}<Merki position={[EITILL[0], EITILL[1] - 0.36, 0.3]} texti="Eitill" flokkur={a.ei === 1 ? '' : 'daufur'} />
      {!sima && <Merki position={[-1.6, -2.3, 0.2]} texti={a.bl === 1 ? 'Meinið kemst í blóðið' : 'Æð'} flokkur={a.bl === 1 ? '' : 'daufur'} />}
    </group>
    {/* Lungun: efra blaðið hægra megin fær ekki loft þegar berkjan lokast */}
    <group ref={lungu}><group position={[0, -3.95, 0]}>
      <mesh geometry={on.barki} material={e.rör} raycast={() => null} /><mesh geometry={on.berkjur} material={e.rör} raycast={() => null} />
      {['lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'].map((n) => <mesh key={n} geometry={on[n]} material={e.lunga} renderOrder={3} raycast={() => null} />)}
      <group ref={blad} position={[-0.3, 4.4, 0.1]}><group position={[0.3, -4.4, -0.1]}><mesh geometry={on.lungaHE} material={e.blad} renderOrder={3} raycast={() => null} /></group></group>
      <mesh ref={blettur} geometry={G.kula} material={e.mein} position={[-0.42, 4.38, 0.15]} raycast={() => null} />
      {!sima && <Merki position={a.sk ? [-0.7, 4.75, 0.2] : [0, 2.45, 0]} hlid={a.sk ? -60 : 0} texti={a.sk ? a.merki : a.lo ? 'Hluti lungans fellur saman' : 'Lungu'} flokkur={a.sk ? 'lina fremst' : a.lo ? '' : 'daufur'} />}
    </group></group>
  </group>
}

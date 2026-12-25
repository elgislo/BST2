import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Jardlag } from './sameiginlegt/jardlag'
import { BOGI, Lag, iPipu } from './sameiginlegt/pipa'

/** f: hve mikið frumurnar fylla ganginn. i: vöxtur út fyrir himnuna. d: frumur í sogæð og eitli. ka: kalk. es: estrógen. ta: tamoxífen á viðtökunum. mo: mótefni á HER2. */
const STIG = [
  { f: 0, i: 0, d: 0, ka: 0, es: 0.35, ta: 0, mo: 0, merki: 'Mjólkurgangur' },
  { f: 0.3, i: 0, d: 0, ka: 0, es: 0.8, ta: 0, mo: 0, merki: 'Frumum fjölgar' },
  { f: 1, i: 0, d: 0, ka: 1, es: 0.8, ta: 0, mo: 0, merki: 'Frumur fylla ganginn' },
  { f: 1, i: 0.8, d: 0, ka: 1, es: 1, ta: 0, mo: 0, merki: 'Himnan rofnar' },
  { f: 1, i: 1, d: 1, ka: 1, es: 1, ta: 0, mo: 0, merki: 'Berst í sogæð' },
  { f: 0, i: 0, d: 0, ka: 0, es: 0.35, ta: 0, mo: 0, merki: 'Meinið tekið' },
  { f: 0.6, i: 0.35, d: 0, ka: 0.7, es: 0.8, ta: 1, mo: 0, merki: 'Viðtakar uppteknir' },
  { f: 0.6, i: 0.35, d: 0, ka: 0.7, es: 0.5, ta: 0, mo: 1, merki: 'Mótefni á frumunum' },
]
const R = 1.12, Y = 1.35, CX = 0.7, HX = 0.95, SOG = -2.55
/** Frumur í ganginum, raðað eftir því hve langt þær eru frá veggnum og miðju meinsins, og frumurnar sem vaxa út. */
const INNI: { p: P3; d: number }[] = [], UTI: { p: P3; d: number }[] = []
for (let i = 0; i < 6000 && INNI.length < 330; i++) { const x = CX + (slembi(i, 1) - 0.5) * 6.2, w = lerp(97, 263, slembi(i, 2)) * 0.01745, r = R * Math.sqrt(slembi(i, 3)) * 0.88, p: P3 = [x, Y + Math.sin(w) * r, Math.min(0.12, Math.cos(w) * r + 0.12)]; if (p[2] > -0.75 && INNI.every((q) => Math.hypot(q.p[0] - p[0], q.p[1] - p[1], (q.p[2] - p[2]) * 0.8) > 0.245)) INNI.push({ p, d: Math.min(1, 0.62 * (Math.abs(x - CX) / 3.1) + 0.42 * (1 - r / R)) }) }
for (let i = 0; i < 5000 && UTI.length < 150; i++) { const u = slembi(i, 4), b = lerp(0.8, 1.75, mjuk(0, 0.55, u)) * (1 - 0.35 * mjuk(0.75, 1, u)), x = HX + (slembi(i, 5) - 0.5) * 2 * b + 0.18 * Math.sin(u * 8), y = lerp(Y - R + 0.05, -2, u), z = 0.2 - 0.3 * slembi(i, 6); if (UTI.every((q) => Math.hypot(q.p[0] - x, q.p[1] - y, (q.p[2] - z) * 1.4) > 0.255)) UTI.push({ p: [x, y, z], d: u }) }
const ALLAR = [...INNI, ...UTI], NI = INNI.length, LITIR = ['#c04a8a', '#a03a80', '#d06090', '#8a3a8e', '#b84470'].map((c) => new THREE.Color(c)), NX = 46, NK = 8
const FITA: { p: P3; r: number }[] = []
for (let i = 0; i < 900 && FITA.length < 80; i++) { const r = 0.34 + 0.28 * slembi(i, 7), x = -6.4 + 13 * slembi(i, 8), y = lerp(Y + R + 0.35, 4.6, slembi(i, 9)), z = -0.9 + 0.7 * slembi(i, 10); if (FITA.every((q) => Math.hypot(q.p[0] - x, q.p[1] - y, q.p[2] - z) > (q.r + r) * 0.86)) FITA.push({ p: [x, y, z], r }) }
export function Gangur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), sj = useNet('sjuk'), ei = useNet('eitill'), F = useMjukt(a.f, 0.5), I = useMjukt(a.i, 0.45), D = useMjukt(a.d, 0.6), KA = useMjukt(a.ka, 0.6), ES = useMjukt(a.es, 0.8), TA = useMjukt(a.ta, 0.7), MO = useMjukt(a.mo, 0.7), T = useRef(0)
  const himna = useVef({ a: '#8ad0d8', b: '#3a8a9a', tid: 5, hryf: 0.01, gljai: 0.5, tvihlida: true }), thekja = useVef({ a: '#f0b4b8', b: '#b06070', tid: 4, hryf: 0.03, gljai: 0.5 }), vodvath = useVef({ a: '#e08a70', b: '#a04a44', tid: 5, hryf: 0.02, gljai: 0.4 }), illt = useVef({ a: '#dcc4d4', b: '#9a6c8c', tid: 3, hryf: 0.04, gljai: 0.6 }), band = useVef({ a: '#b8706c', b: '#74343f', tid: 2, hryf: 0.05, gljai: 0.2, tvihlida: true }), eitill = useVef({ a: '#c8b8e8', b: '#7a62a8', tid: 4, hryf: 0.03, gljai: 0.4 })
  const M = useMemo(() => ({ fita: new THREE.MeshPhysicalMaterial({ color: '#d9a748', roughness: 0.4, clearcoat: 0.45, transparent: true, opacity: 0.92 }), sog: new THREE.MeshPhysicalMaterial({ color: '#8fd8a8', transparent: true, opacity: 0.42, roughness: 0.25, clearcoat: 0.9, depthWrite: false }), hylki: new THREE.MeshPhysicalMaterial({ color: '#b8a0e0', transparent: true, opacity: 0.4, roughness: 0.3, clearcoat: 0.7, depthWrite: false }), motefni: new THREE.MeshPhysicalMaterial({ color: '#8fd8ff', emissive: '#2a7ab8', emissiveIntensity: 0.6, roughness: 0.35, clearcoat: 0.6 }), y: mergeGeometries([new THREE.CapsuleGeometry(0.03, 0.17, 4, 8).translate(0, 0.14, 0), new THREE.CapsuleGeometry(0.028, 0.14, 4, 8).rotateZ(0.7).translate(0.07, -0.02, 0), new THREE.CapsuleGeometry(0.028, 0.14, 4, 8).rotateZ(-0.7).translate(-0.07, -0.02, 0)])!, stjarna: new THREE.SphereGeometry(1, 20, 14) }), [])
  const sogl = useMemo(() => { const c = new THREE.CatmullRomCurve3(([[-6.2, SOG + 0.1, 0.05], [-3, SOG - 0.08, 0.12], [0.5, SOG + 0.05, 0.12], [2.6, SOG - 0.02, 0.15], [4.6, SOG + 0.2, 0.2]] as P3[]).map((p) => new THREE.Vector3(...p))); return { c, g: new THREE.TubeGeometry(c, 110, 0.27, 26) } }, [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) })
  /** Gatið á grunnhimnunni þar sem frumurnar brjótast út. */
  const gat = (x: number) => mjuk(0.72, 0.45, Math.abs(x - HX)) * mjuk(0.05, 0.4, I.current)
  const vidd = (u: number) => R + 0.14 * F.current * Math.exp(-(((u * 13 - 6.5 - CX) / 2.4) ** 2))
  const til = (i: number) => { const c = ALLAR[i], m = i < NI ? F.current * 1.15 - 0.09 : I.current * 1.12 - 0.08; return (i < NI ? F.current : I.current) < 0.02 ? 0 : mjuk(c.d - 0.02, c.d + 0.07, m) }
  const ytri = (x: number) => 0.07 * Math.sin(x * 2.1) + 0.04 * Math.sin(x * 5.3)
  const v = useMemo(() => new THREE.Vector3(), [])
  return <group position={sima ? [-0.15, 0.95, 0] : [0.45, 0.25, 0]} rotation={[0.1, -0.1, 0]} scale={sima ? 0.5 : 0.92}>
    <Eintok n={FITA.length} geo={M.stjarna} efni={M.fita} f={(i, o, t) => { o.position.set(...FITA[i].p); o.scale.setScalar(FITA[i].r * (1 + 0.012 * Math.sin(t + i))) }} />
    <Jardlag x0={-6.6} x1={6.6} dypt={2.2} n={150} m={30} topp={(x, z) => (z < -0.05 && z > -1.75 ? Math.min(Y - R - 0.12, 9) : Y - R - 0.12) + ytri(x)} botn={() => -3.3} efni={band} lykill={() => 1} />
    {/* Bandvefsþræðir í kring */}
    <Agnir n={120} litur="#d8a098" ljos={0} f={(i, _t, o) => { const x = -6.2 + 12.4 * slembi(i, 11), y = lerp(-0.15, -3.1, slembi(i, 12)); if (Math.abs(y - SOG) < 0.36 || (I.current > 0.1 && Math.abs(x - HX) < 1.7 * I.current && y > -2.1)) return false; o.position.set(x, y, 0.03); o.rotation.set(0, 0, Math.PI / 2 + 0.6 * (slembi(i, 13) - 0.5)) }}><capsuleGeometry args={[0.022, 0.75, 5, 8]} /></Agnir>
    {/* Gangurinn: grunnhimna, vöðvaþekja og eitt lag af þekjufrumum */}
    <group position={[0, Y, 0]}>
      <Lag x0={-6.5} x1={6.5} n={120} m={30} inn={(u) => vidd(u) + 0.2} ut={(u, k) => vidd(u) + 0.2 + 0.1 * (1 - gat(u * 13 - 6.5) * mjuk(0.55, 0.8, k))} efni={himna} lykill={() => F.current + I.current * 3} />
      <Eintok n={NX * NK} geo={M.stjarna} efni={vodvath} f={(i, o) => { const x = -6.4 + (Math.floor(i / NK) + ((i % NK) % 2) * 0.5) * (12.8 / NX), k = (i % NK) / (NK - 1); if (gat(x) * mjuk(0.5, 0.75, k) > 0.3) return false; const w = BOGI(k); o.position.set(...iPipu(x, w, vidd((x + 6.5) / 13) + 0.13)); o.rotation.set(-w, 0, 0); o.scale.set(0.17, 0.12, 0.055) }} />
      <Eintok n={NX * NK} geo={sj.thekja} efni={thekja} f={(i, o, t) => { const x = -6.4 + (Math.floor(i / NK) + ((i % NK) % 2) * 0.5) * (12.8 / NX), k = (i % NK) / (NK - 1), q = F.current * Math.exp(-(((x - CX) / 2.9) ** 2)); if (q > 0.35 + 0.5 * slembi(i, 14) || gat(x) * mjuk(0.5, 0.75, k) > 0.3) return false; const w = BOGI(k); o.position.set(...iPipu(x, w, vidd((x + 6.5) / 13) - 0.06)); o.rotation.set(-w + Math.PI / 2, 0.3 * (slembi(i, 40) - 0.5), 0); const m = 0.9 + 0.2 * slembi(i, 41); o.scale.set(0.27 * m, 0.25 * m * (1 + 0.02 * Math.sin(t + i)), 0.27) }} lita={(i, c) => { const k = (i % NK) / (NK - 1); c.setScalar(lerp(1, 0.36, Math.sin(Math.PI * Math.min(1, k * 1.05))) * (0.88 + 0.24 * slembi(i, 42))) }} />
      <Agnir n={NX * NK} litur="#7a3a8a" ljos={0.04} f={(i, _t, o) => { const x = -6.4 + (Math.floor(i / NK) + ((i % NK) % 2) * 0.5) * (12.8 / NX), k = (i % NK) / (NK - 1), q = F.current * Math.exp(-(((x - CX) / 2.9) ** 2)); if (q > 0.3 || gat(x) * mjuk(0.5, 0.75, k) > 0.3) return false; o.position.set(...iPipu(x, BOGI(k), vidd((x + 6.5) / 13) - 0.24)) }}><sphereGeometry args={[0.062, 14, 10]} /></Agnir>
    </group>
    {/* Krabbameinsfrumur */}
    {[0, 1, 2].map((h) => <Eintok key={h} n={Math.ceil(ALLAR.length / 3)} geo={sj[`krabbi${h}`]} efni={illt} lita={(i, c) => { c.copy(LITIR[(i * 3 + h) % LITIR.length]) }} f={(i, o, t) => { const j = i * 3 + h, c = ALLAR[j]; if (!c) return false; const k = til(j); if (k < 0.02) return false; o.position.set(c.p[0], c.p[1] + 0.012 * Math.sin(t * 1.3 + j), c.p[2]); o.rotation.set(j, j * 2 + t * 0.05, 0); o.scale.setScalar(0.155 * (0.85 + 0.35 * slembi(j, 15)) * k * (j < NI ? 1 : 1.08)) }} />)}
    <Agnir n={34} litur="#e8dcc0" ljos={0} f={(i, _t, o) => { const k = mjuk(slembi(i, 16) * 0.8, slembi(i, 16) * 0.8 + 0.2, KA.current); if (k < 0.04) return false; o.position.set(CX + (slembi(i, 17) - 0.5) * 3.6, Y + (slembi(i, 18) - 0.5) * 0.75, 0.3); o.rotation.set(i, i * 2, 0); o.scale.setScalar(k * (0.5 + slembi(i, 19))) }}><dodecahedronGeometry args={[0.085, 0]} /></Agnir>
    {/* Estrógen berst að. Tamoxífen situr í viðtökunum í staðinn. */}
    <Agnir n={64} litur="#ffd24a" ljos={0.75} f={(i, t, o) => { if (slembi(i, 20) > ES.current) return false; const c = ALLAR[(i * 7) % ALLAR.length], u = (slembi(i, 21) + t * 0.1) % 1, x0 = -5 + 10.5 * slembi(i, 22), hop = TA.current > 0.5 ? mjuk(0.65, 0.95, u) : 0, q = mjuk(0.05, 0.7, u); o.position.set(lerp(x0, c.p[0], q) + hop * 1.4 * (slembi(i, 23) - 0.5), lerp(-3, c.p[1], q) - hop * 1.3, 0.5); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>
    <Agnir n={110} litur="#4aa8ff" ljos={0.6} f={(i, t, o) => { const j = (i * 5) % ALLAR.length, c = ALLAR[j], k = til(j) * mjuk(slembi(i, 24) * 0.7, slembi(i, 24) * 0.7 + 0.3, TA.current); if (k < 0.1) return false; const w = i * 2.4; o.position.set(c.p[0] + Math.cos(w) * 0.13, c.p[1] + Math.sin(w) * 0.13, c.p[2] + 0.15); o.rotation.set(0, 0, w); o.scale.setScalar(k * (1 + 0.05 * Math.sin(t * 2 + i))) }}><boxGeometry args={[0.1, 0.1, 0.06]} /></Agnir>
    <Eintok n={130} geo={M.y} efni={M.motefni} f={(i, o, t) => { const j = (i * 5) % ALLAR.length, c = ALLAR[j], m = mjuk(slembi(i, 25) * 0.7, slembi(i, 25) * 0.7 + 0.3, MO.current), k = til(j) * m; if (k < 0.1) return false; const w = i * 2.4; o.position.set(c.p[0] + Math.cos(w) * lerp(0.9, 0.17, m), c.p[1] + Math.sin(w) * lerp(0.9, 0.17, m), c.p[2] + 0.18); o.rotation.set(0, 0, w - Math.PI / 2 + 0.1 * Math.sin(t + i)); o.scale.setScalar(k) }} />
    {/* Sogæð og eitill */}
    <mesh geometry={sogl.g} material={M.sog} renderOrder={4} raycast={() => null} />
    <group position={[4.75, SOG + 0.3, 0.2]} rotation={[0, 0, 0.5]} scale={0.52}><mesh geometry={ei.eitill_bu} material={eitill} raycast={() => null} /><mesh geometry={ei.eitill_hylki} material={M.hylki} renderOrder={5} raycast={() => null} /></group>
    <Agnir n={26} litur="#e8f8d8" ljos={0.3} r={0.045} f={(i, t, o) => { const u = (slembi(i, 26) + t * 0.05) % 1; sogl.c.getPointAt(u, v); o.position.set(v.x, v.y + 0.3 * (slembi(i, 27) - 0.5), v.z + 0.1); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Eintok n={15} geo={sj.krabbi1} efni={useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c04a8a', emissive: '#6a1c4a', emissiveIntensity: 0.4, roughness: 0.5, clearcoat: 0.5 }), [])} f={(i, o, t) => { if (slembi(i, 28) > D.current) return false; const u = (i / 15 + t * 0.045) % 1; if (u < 0.22) o.position.set(HX + 0.7 * Math.sin(i * 2), lerp(-1.8, SOG, u / 0.22), 0.3); else { sogl.c.getPointAt(lerp(0.63, 1, (u - 0.22) / 0.78), o.position); o.position.z += 0.12; o.position.y += 0.08 * Math.sin(i * 3) } o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(0.14 * Math.min(1, u * 12, (1 - u) * 12)) }} />
    <Agnir n={16} litur="#c04a8a" ljos={0.2} f={(i, t, o) => { const k = mjuk(slembi(i, 29) * 0.6 + 0.3, slembi(i, 29) * 0.1 + 0.95, D.current); if (k < 0.05) return false; const w = slembi(i, 30) * 6.283, r = 0.4 * Math.sqrt(slembi(i, 31)); o.position.set(4.7 + Math.cos(w) * r, SOG + 0.3 + Math.sin(w) * r * 1.3, 0.5); o.scale.setScalar(k * (1 + 0.03 * Math.sin(t + i))) }}><icosahedronGeometry args={[0.13, 2]} /></Agnir>
    <Merki position={a.i && !a.ta && !a.mo ? (a.d ? [HX + 1.1, SOG, 0.5] : [HX, Y - R - 0.15, 0.6]) : [CX + (a.f ? 0 : 0.6), Y, 0.4]} hlid={0} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} />
    {!sima && <Merki position={[-3, Y - R - 0.32, 0.3]} hlid={0} texti="Grunnhimna" flokkur={a.i ? 'daufur' : ''} />}
    {!a.d && <Merki position={[-3.2, SOG, 0.5]} hlid={0} texti="Sogæð" flokkur="daufur" />}<Merki position={[4.7, SOG + (sima ? 1.25 : 1.2), 0.4]} hlid={0} texti={a.d ? 'Komið í eitil' : 'Eitill'} flokkur={a.d ? '' : 'daufur'} />
    {a.ka > 0.9 && a.i < 0.1 && <Merki position={[CX + 1.9, Y + 0.55, 0.5]} hlid={sima ? 0 : 60} texti="Kalk" flokkur={sima ? '' : 'lina'} />}
  </group>
}

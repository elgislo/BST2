import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ho: risafrumur í Hodgkin-eitlinum. be: heilar frumur sem þær laða að. ek: illkynja B-frumur í hinum eitlinum. dr: dreifing í aðra eitla. ri: mótefni gegn CD20. ly: krabbameinslyf. */
const STIG = [
  { ho: 0, be: 0, ek: 0, dr: 0, ri: 0, ly: 0, merki: 'Heilbrigður eitill', merki2: 'Heilbrigður eitill' },
  { ho: 0.13, be: 0.1, ek: 0.05, dr: 0, ri: 0, ly: 0, merki: 'Fyrsta risafruman', merki2: 'Ein B-fruma breytist' },
  { ho: 0.55, be: 0.6, ek: 0.5, dr: 0, ri: 0, ly: 0, merki: 'Laðar að heilar frumur', merki2: 'Frumurnar eru allar eins' },
  { ho: 1, be: 1, ek: 1, dr: 0.45, ri: 0, ly: 0, merki: 'Fáar risafrumur, margar heilar', merki2: 'Eitillinn er fullur' },
  { ho: 1, be: 1, ek: 1, dr: 1, ri: 0, ly: 0, merki: 'Fer frá eitli til eitils', merki2: 'Finnst á mörgum stöðum' },
  { ho: 1, be: 1, ek: 0.1, dr: 0.45, ri: 1, ly: 0, merki: 'Risafrumur bera sjaldan CD20', merki2: 'Mótefni sest á B-frumur' },
  { ho: 0.1, be: 0.25, ek: 0.12, dr: 0.05, ri: 0, ly: 1, merki: 'Risafrumurnar hverfa', merki2: 'Frumur í skiptingu drepast' },
]
type P2 = [number, number]
const VX = -1.25, HX = 2.35, EY = 0.45, RX = 0.82, RY = 1.22
/** Risafrumurnar með tvo spegilkjarna. */
const RISAR: P2[] = [[0.05, 0.12], [-0.42, 0.62], [0.4, 0.72], [-0.45, -0.42], [0.42, -0.4], [0.02, -0.88], [-0.05, 0.98], [0.62, 0.15]]
/** Frumur í þéttum breiðum: byrja í miðju og fylla eitilinn. */
const thekja = (n: number, m: number, k: number) => { const u: { x: number; y: number; d: number }[] = []; for (let i = 0; i < n * 14 && u.length < n; i++) { const x = (slembi(i, k) * 2 - 1) * RX, y = (slembi(i, k + 1) * 2 - 1) * RY, d = Math.hypot(x / RX, y / RY); if (d < 1 && !(x > 0.6 && Math.abs(y + 0.05) < 0.55) && u.every((q) => Math.hypot(q.x - x, q.y - y) > m)) u.push({ x, y, d }) } return u.sort((a, b) => a.d - b.d) }
const EINS = thekja(430, 0.08, 1), BLANDA = thekja(210, 0.115, 5).filter((q) => RISAR.every((r) => Math.hypot(r[0] - q.x, r[1] - q.y) > 0.235))
/** Eitlakeðjurnar fyrir neðan. rod er röðin sem eitlarnir sýkjast í. */
const KEDJA = [0, 1, 2, 3, 4].map((i) => [-1.32 + 0.66 * i, -1.62 - 0.12 * Math.sin(i * 1.4)] as P2), ROD_H = [0.1, 0.3, 0.55, 0.78, 0.95], ROD_E = [0.6, 0.12, 0.9, 0.3, 0.15]
export function Eitillinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), ei = useNet('eitill'), sj = useNet('sjuk'), bf = useNet('blodfrumur')
  const HO = useMjukt(a.ho, a.ho < 0.2 ? 1.2 : 0.5), BE = useMjukt(a.be, a.be < 0.3 ? 1.2 : 0.5), EK = useMjukt(a.ek, a.ek < 0.2 ? 1.2 : 0.45), DR = useMjukt(a.dr, a.dr < 0.1 ? 2 : 0.5), RI = useMjukt(a.ri, 1), LY = useMjukt(a.ly, 1), v1 = useRef<THREE.Group>(null), v2 = useRef<THREE.Group>(null)
  const bu = useVef({ a: '#b89aa8', b: '#7c5c74', tid: 5, hryf: 0.03, gljai: 0.4 }), para = useVef({ a: '#9a86a8', b: '#64507a', tid: 5, hryf: 0.03, gljai: 0.4 }), mergur = useVef({ a: '#a86a74', b: '#6c3a48', tid: 5, hryf: 0.03, gljai: 0.4 }), hylki = useVef({ a: '#c0a090', b: '#8c6a5c', tid: 3, hryf: 0.015, gljai: 0.5, tvihlida: true }), illt = useVef({ a: '#9a58b0', b: '#5c2c78', tid: 3, hryf: 0.04, gljai: 0.5 }), t4 = useVef({ a: '#5a8ae0', b: '#2e4c9a', tid: 5, hryf: 0.04, gljai: 0.4 }), eos = useVef({ a: '#d88848', b: '#9a5220', tid: 5, hryf: 0.04, gljai: 0.4 }), smatt = useVef({ a: '#ffffff', b: '#a08898', tid: 4, hryf: 0.03, gljai: 0.4 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4, ...x }); return { umfrymi: m('#d09aa8', { transparent: true, opacity: 0.72 }), kj: m('#7a3a98'), hnoda: m('#c82860', { emissive: '#5a0c28', emissiveIntensity: 0.4 }), sogaed: m('#88a878', { transparent: true, opacity: 0.6 }), moti: m('#48c890', { emissive: '#0c5a38', emissiveIntensity: 0.3 }) } }, [])
  const G = useMemo(() => { const arm = (h: number) => new THREE.CapsuleGeometry(0.17, 0.7, 5, 10).translate(0, 0.45, 0).rotateZ(h), ker = (x: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(x + 0.05, EY - 1.15, -0.2), new THREE.Vector3(x - 0.5, EY - 1.65, -0.1), new THREE.Vector3(x - 1.32, -1.5, -0.05), ...KEDJA.map((p) => new THREE.Vector3(x + p[0], p[1], -0.02)), new THREE.Vector3(x + 1.65, -1.5, -0.02)], false, 'centripetal'), 120, 0.045, 12); return { kula: new THREE.SphereGeometry(1, 30, 22), moti: mergeGeometries([arm(0.75), arm(-0.75), arm(Math.PI)]), ker: [ker(VX), ker(HX)] } }, [])
  const LIT = useMemo(() => ({ heill: new THREE.Color('#a890a8'), sykt: new THREE.Color('#9038b0') }), [])
  useFrame(() => { v1.current?.scale.setScalar(0.72 * (1 + 0.14 * Math.max(HO.current, BE.current))); v2.current?.scale.setScalar(0.72 * (1 + 0.14 * EK.current)) })
  const st = (b: number) => (0.72 * (1 + 0.14 * b)) / 0.82, virk = stig || s, risi = (i: number) => mjuk(i / 8 - 0.02, i / 8 + 0.12, HO.current * 1.02), hnutur = (rod: number) => mjuk(rod - 0.1, rod + 0.05, DR.current)
  const eitill = <><mesh geometry={ei.eitill_hylki} material={hylki} raycast={() => null} /><mesh geometry={ei.eitill_bu} material={bu} raycast={() => null} /><mesh geometry={ei.eitill_para} material={para} raycast={() => null} /><mesh geometry={ei.eitill_mergur} material={mergur} raycast={() => null} /></>
  return <group position={sima ? [-0.28, 1, 0] : [0.6, 0.2, 0]} rotation={[0.05, -0.05, 0]} scale={sima ? 0.52 : 1.1}>
    <group ref={v1} position={[VX, EY, -0.2]}>{eitill}</group><group ref={v2} position={[HX, EY, -0.2]}>{eitill}</group>
    {/* Hodgkin: fáar risafrumur með tvo kjarna innan um margar heilar */}
    <Eintok n={8} geo={G.kula} efni={e.umfrymi} rod={3} f={(i, o, t) => { const k = risi(i), q = st(HO.current); if (k < 0.02) return false; o.position.set(VX + RISAR[i][0] * q, EY + RISAR[i][1] * q, 0.12); o.scale.set(0.185, 0.175 + 0.006 * Math.sin(t * 1.5 + i), 0.12).multiplyScalar(k) }} />
    <Eintok n={16} geo={G.kula} efni={e.kj} f={(i, o) => { const j = i % 8, k = risi(j), q = st(HO.current), h = i < 8 ? -1 : 1, w = j * 0.7; if (k < 0.02) return false; o.position.set(VX + RISAR[j][0] * q + h * 0.066 * Math.cos(w), EY + RISAR[j][1] * q + h * 0.066 * Math.sin(w), 0.2); o.rotation.z = w; o.scale.set(0.056, 0.092, 0.05).multiplyScalar(k) }} />
    <Eintok n={16} geo={G.kula} efni={e.hnoda} f={(i, o) => { const j = i % 8, k = risi(j), q = st(HO.current), h = i < 8 ? -1 : 1, w = j * 0.7; if (k < 0.02) return false; o.position.set(VX + RISAR[j][0] * q + h * 0.066 * Math.cos(w), EY + RISAR[j][1] * q + h * 0.066 * Math.sin(w), 0.245); o.scale.setScalar(0.026 * k) }} />
    {[0, 1].map((g) => <Eintok key={g} n={BLANDA.length} geo={g ? bf.eosinofill : bf.eitilfruma} efni={g ? eos : t4} f={(i, o, t) => { if ((i % 4 === 0) !== (g === 1)) return false; const c = BLANDA[i], k = mjuk(c.d * 0.85, c.d * 0.85 + 0.15, BE.current * 1.02), q = st(BE.current); if (k < 0.02) return false; o.position.set(VX + c.x * q + 0.012 * Math.sin(t + i), EY + c.y * q + 0.012 * Math.cos(t * 0.8 + i), 0.12); o.rotation.set(i, t * 0.15 + i, 0); o.scale.setScalar((g ? 0.075 : 0.063) * k) }} />)}
    {/* Hin eitilkrabbameinin: breiða af eins B-frumum */}
    <Eintok n={EINS.length} geo={sj.krabbi0} efni={illt} f={(i, o, t) => { const c = EINS[i], hv = EK.current < 0.3 && (RI.current > 0.2 || LY.current > 0.2) ? slembi(i, 9) * 0.9 : i / EINS.length, k = mjuk(hv - 0.02, hv + 0.06, EK.current * 1.06); if (k < 0.02) return false; const q = st(EK.current); o.position.set(HX + c.x * q, EY + c.y * q, 0.12 + 0.02 * slembi(i, 10)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.072 * k * (1 + 0.05 * Math.sin(t * 2 + i))) }} />
    <Eintok n={90} geo={G.moti} efni={e.moti} f={(i, o, t) => { if (slembi(i, 11) > RI.current) return false; const c = EINS[(i * 7) % EINS.length], u = Math.min(1, (slembi(i, 12) + t * 0.16) % 1.6), w = slembi(i, 13) * 6.283; o.position.set(HX + lerp(c.x + 1.3 * Math.cos(w), c.x, u), EY + lerp(c.y + 1.1 * Math.sin(w), c.y, u), lerp(0.7, 0.25, u)); o.rotation.set(0, 0, w + t * 0.3 * (1 - u)); o.scale.setScalar(0.065 * Math.min(1, u * 6)) }} />
    <Agnir n={100} litur="#4ad8b0" ljos={0.25} f={(i, t, o) => { if (slembi(i, 14) > LY.current) return false; const u = (slembi(i, 15) + t * 0.13) % 1, w = slembi(i, 16) * 6.283, x = i % 2 ? VX : HX, r = lerp(1.5, 0.15, u); o.position.set(x + r * 0.8 * Math.cos(w), EY + r * Math.sin(w), lerp(0.6, 0.25, u)); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><octahedronGeometry args={[0.042, 0]} /></Agnir>
    {/* Eitlakeðjurnar: Hodgkin fer í röð en hin hoppa á milli */}
    {G.ker.map((q, i) => <mesh key={i} geometry={q} material={e.sogaed} raycast={() => null} />)}
    <Eintok n={10} geo={G.kula} efni={smatt} lita={(i, c) => { c.copy(LIT.heill).lerp(LIT.sykt, hnutur((i < 5 ? ROD_H : ROD_E)[i % 5])) }} f={(i, o) => { const h = i < 5, p = KEDJA[i % 5], k = hnutur((h ? ROD_H : ROD_E)[i % 5]); o.position.set((h ? VX : HX) + p[0], p[1], 0); o.rotation.z = 0.3 * Math.sin(i * 2); o.scale.set(0.13, 0.18, 0.12).multiplyScalar(1 + 0.35 * k) }} />
    <Agnir n={26} litur="#b060c8" ljos={0.2} f={(i, t, o) => { if (DR.current < 0.1) return false; const h = i % 2 === 0, u = (slembi(i, 17) + t * 0.1) % 1, m = 5 * DR.current * u; if (!h && i % 4 !== 1) return false; const j = Math.min(3, Math.floor(m)), f = Math.min(1, m - j); o.position.set((h ? VX : HX) + lerp(KEDJA[j][0], KEDJA[j + 1][0], f), lerp(KEDJA[j][1], KEDJA[j + 1][1], f) + 0.02, 0.1); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[0.03, 12, 10]} /></Agnir>
    <Merki position={[VX, 2.08, 0]} texti="Hodgkin-eitilkrabbamein" flokkur="daufur" /><Merki position={[HX, sima ? 2.6 : 2.08, 0]} texti="Önnur eitilkrabbamein" flokkur="daufur" />
    <Merki position={sima ? [VX + 0.3, -2.25, 0.2] : [VX, -1.05, 0.3]} texti={a.merki} flokkur={virk ? 'fremst' : ''} /><Merki position={sima ? [HX - 0.6, -3.1, 0.2] : [HX, -1.05, 0.3]} texti={a.merki2} flokkur={virk ? 'fremst' : ''} />
  </group>
}

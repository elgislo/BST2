import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Kjarni, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** fj: lítil eggbú sem stöðvast. st: stærð eggjastokksins. ri: ríkjandi eggbú og egglos. lh, ins, an: styrkur hormóna. to: LH-toppur í miðjum hring. */
const STIG = [
  { fj: 0, st: 1, ri: 1, lh: 0.25, ins: 0.2, an: 0.2, to: 1, merki: 'Eitt eggbú tekur forystuna', fr: 'Lítið af andrógenum' },
  { fj: 0, st: 1, ri: 1, lh: 0.4, ins: 0.75, an: 0.4, to: 0.75, merki: 'Enn verður egglos', fr: 'Insúlín hækkar' },
  { fj: 0.4, st: 1.08, ri: 0.55, lh: 0.75, ins: 0.9, an: 0.75, to: 0.4, merki: 'Eggbúið stækkar illa', fr: 'Meira af andrógenum' },
  { fj: 0.8, st: 1.16, ri: 0, lh: 0.9, ins: 0.95, an: 0.95, to: 0, merki: 'Ekkert egglos', fr: 'Mikið af andrógenum' },
  { fj: 1, st: 1.26, ri: 0, lh: 0.95, ins: 1, an: 1, to: 0, merki: 'Mörg smá eggbú', fr: 'Mikið af andrógenum' },
]
const RX = 2.15, RY = 1.5, NF = 13, NK = 24, TIMI = 11, N = 300, ADAL: P3 = [0.55, 0.2, 0]
/** Smá eggbú raðast í boga undir yfirborðinu eins og perlur á bandi. k: hvenær þau birtast. */
const BU = Array.from({ length: NF }, (_, i) => { const w = 0.35 + (i / NF) * 6.283, q = 0.71 + 0.05 * slembi(i, 1), r = 0.27 + 0.09 * slembi(i, 2); return { p: [Math.cos(w) * RX * q, Math.sin(w) * RY * (q - 0.02), 0] as P3, r, heil: i % 3 === 0 ? 0.5 : 0, k: slembi(i, 3) * 0.75 } })
export function Eggjastokkur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 4 : stig], sima = useThree((q) => q.size.width < q.size.height), FJ = useMjukt(a.fj, 0.5), ST = useMjukt(a.st, 0.5), RI = useMjukt(a.ri, 0.8), LH = useMjukt(a.lh, 0.8), INS = useMjukt(a.ins, 0.8), AN = useMjukt(a.an, 0.8), TO = useMjukt(a.to, 0.8), T = useRef(0), skel = useRef<THREE.Group>(null), egg = useRef<THREE.Group>(null), adal = useRef<THREE.Group>(null), eggid = useRef<THREE.Mesh>(null)
  const st = useVef({ a: '#cf8a74', b: '#8e4c40', tid: 1.8, hryf: 0.04, tvihlida: true }), innra = useVef({ a: '#9c5c50', b: '#6e3430', tid: 3.4, hryf: 0.035, gljai: 0.4 }), hvit = useVef({ a: '#b09a8c', b: '#84695e', tid: 2.4, hryf: 0.03 }), fruma = useVef({ a: '#c07a52', b: '#8a4a34', tid: 2.2, hryf: 0.03, gljai: 0.5 })
  const e = useMemo(() => ({ korn: new THREE.MeshPhysicalMaterial({ color: '#a878b8', roughness: 0.5, clearcoat: 0.4 }), hjupur: new THREE.MeshPhysicalMaterial({ color: '#c8706a', roughness: 0.5, clearcoat: 0.4 }), vokvi: new THREE.MeshPhysicalMaterial({ color: '#d8a860', roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.1 }), egg: new THREE.MeshPhysicalMaterial({ color: '#f0a030', emissive: '#c86a10', emissiveIntensity: 0.35, roughness: 0.4 }), gulbu: new THREE.MeshPhysicalMaterial({ color: '#dca428', roughness: 0.55, clearcoat: 0.3 }), vidtaki: new THREE.MeshPhysicalMaterial({ color: '#7a8ad8', roughness: 0.4, clearcoat: 0.5 }), vidtaki2: new THREE.MeshPhysicalMaterial({ color: '#58a868', roughness: 0.4, clearcoat: 0.5 }) }), [])
  const F = useMemo(() => ({ kula: new THREE.SphereGeometry(1, 28, 20), hringur: new THREE.TorusGeometry(1, 0.07, 12, 56), y: new THREE.TorusGeometry(0.1, 0.035, 10, 20, Math.PI) }), [])
  const fas = (t: number) => (((t / TIMI) % 1) + 1) % 1
  /** Stærð eggbús i: lítil og fá í heilbrigðum eggjastokki, öll jafn stór og kyrr í hinum. */
  const vidd = (i: number) => { const b = BU[i], h = b.heil * (0.75 + 0.35 * mjuk(0, 0.3, fas(T.current)) - 0.3 * mjuk(0.35, 0.6, fas(T.current))); return b.r * lerp(h, 1 + 0.02 * Math.sin(T.current * 1.4 + i), mjuk(b.k, b.k + 0.25, FJ.current)) }
  const ridd = () => { const f = fas(T.current); return RI.current * lerp(0.13, 0.78, mjuk(0, 0.46, f)) * (1 - mjuk(0.48, 0.53, f)) }
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); skel.current?.scale.setScalar(ST.current); const f = fas(T.current), R = ridd()
    if (adal.current) { adal.current.visible = R > 0.03; adal.current.scale.setScalar(Math.max(0.001, R)) }
    if (eggid.current) { const q = Math.min(1, 0.13 / Math.max(0.2, R)); eggid.current.scale.setScalar(q); eggid.current.position.set(-0.5, -0.45, 0.42) }
    if (egg.current) { const u = (f - 0.49) / 0.14; egg.current.visible = u > 0 && u < 1 && RI.current > 0.7; egg.current.position.set(lerp(ADAL[0] + 0.2, 3, u), lerp(ADAL[1] + 0.4, 2, Math.sin(Math.min(1, Math.max(0, u)) * 1.57)), 0.5); egg.current.scale.setScalar(Math.max(0.001, Math.min(1, u * 6, (1 - u) * 6))) }
  })
  const gb = () => { const f = fas(T.current); return mjuk(0.52, 0.62, f) * (1 - mjuk(0.9, 1, f)) * mjuk(0.45, 0.8, RI.current) }
  /** Styrkur hormóna yfir hringinn. */
  const kLH = (f: number) => 0.12 + 0.3 * LH.current + 1.05 * TO.current * mjuk(0.38, 0.46, f) * mjuk(0.54, 0.47, f) + 0.05 * LH.current * Math.sin(f * 56), kPR = (f: number) => 0.06 + 0.72 * mjuk(0.5, 0.72, f) * mjuk(1, 0.8, f) * mjuk(0.4, 0.8, RI.current), kAN = (f: number) => 0.09 + 0.62 * AN.current + 0.02 * Math.sin(f * 25)
  const X = (i: number) => -3.3 + (i * 7) / N, timi = (x: number) => T.current - ((3.7 - x) / 7) * TIMI * 1.9
  const lina = (o: THREE.Object3D, i: number, K: (f: number) => number) => { const x = X(i), br = 7 / N, y = K(fas(timi(x))), dy = K(fas(timi(x + br))) - y; if (Math.abs(dy) > 0.4) return false; o.position.set(x + br / 2, y + dy / 2, 0); o.rotation.z = Math.atan2(dy, br) - Math.PI / 2; o.scale.y = Math.hypot(br, dy) + 0.012 }
  const fr = sima ? [2.15, 0.2, 0.3] as P3 : [3.65, 0.55, 0.3] as P3, sjukt = stig > 0 || s > 0
  return <group position={sima ? [0, 1.5, 0] : [0.65, 0.6, 0]} scale={sima ? 0.5 : 0.94}>
    <group position={sima ? [-0.95, 1.15, 0] : [-0.15, 0.95, 0]} rotation={[-0.32, 0.22, 0]}><group ref={skel}>
      <mesh material={st} scale={[RX, 1.3, RY]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[1, 72, 44, 0, 6.2832, Math.PI / 2 - 0.001, Math.PI / 2]} /></mesh>
      <group scale={[RX, RY, 1]}><mesh material={hvit} raycast={() => null}><circleGeometry args={[1, 96]} /></mesh></group><group scale={[RX * 0.93, RY * 0.9, 1]} position={[0, 0, 0.012]}><mesh material={innra} raycast={() => null}><circleGeometry args={[1, 96]} /></mesh></group>
      {/* Lítil eggbú: hjúpur, kornafrumur, vökvi og eggfruma */}
      <Eintok n={NF} geo={F.kula} efni={e.vokvi} f={(i, o) => { const r = vidd(i); if (r < 0.03) return false; o.position.set(...BU[i].p); o.position.z = 0.02; o.scale.set(r * 0.82, r * 0.82, r * 0.4) }} />
      <Eintok n={NF} geo={F.hringur} efni={e.hjupur} f={(i, o) => { const r = vidd(i); if (r < 0.03) return false; o.position.set(...BU[i].p); o.position.z = 0.03; o.scale.set(r * 1.06, r * 1.06, r) }} />
      <Eintok n={NF * NK} geo={F.kula} efni={e.korn} f={(i, o) => { const j = Math.floor(i / NK), r = vidd(j), w = ((i % NK) / NK) * 6.283; if (r < 0.03) return false; o.position.set(BU[j].p[0] + Math.cos(w) * r * 0.9, BU[j].p[1] + Math.sin(w) * r * 0.9, 0.06); o.scale.setScalar(r * 0.115) }} />
      <Eintok n={NF} geo={F.kula} efni={e.egg} f={(i, o) => { const r = vidd(i); if (r < 0.06) return false; const w = i * 2.4; o.position.set(BU[i].p[0] + Math.cos(w) * r * 0.55, BU[i].p[1] + Math.sin(w) * r * 0.55, 0.02 + r * 0.32); o.scale.setScalar(0.062) }} />
      {/* Eggbúið sem nær fullum þroska */}
      <group ref={adal} position={[ADAL[0], ADAL[1], 0.04]}><mesh geometry={F.kula} material={e.vokvi} scale={[0.84, 0.84, 0.42]} raycast={() => null} /><mesh geometry={F.hringur} material={e.hjupur} raycast={() => null} /><Eintok n={92} geo={F.kula} efni={e.korn} f={(i, o) => { const k = i % 2, w = (i / 92) * 6.283, q = 0.93 - 0.085 * k; o.position.set(Math.cos(w) * q, Math.sin(w) * q, 0.07 + 0.05 * k); o.scale.setScalar(0.05) }} /><mesh ref={eggid} geometry={F.kula} material={e.egg} raycast={() => null} /></group>
      <Eintok n={70} geo={F.kula} efni={e.gulbu} f={(i, o) => { const q = gb(), r = Math.sqrt((i + 0.5) / 70) * 0.6 * q, w = i * 2.4; if (q < 0.04) return false; o.position.set(ADAL[0] + Math.cos(w) * r, ADAL[1] + Math.sin(w) * r, 0.05 + 0.12 * Math.cos(Math.min(1.5, r * 2.4))); o.scale.setScalar(0.105 * q) }} />
      <group ref={egg}><mesh geometry={F.kula} material={e.egg} scale={0.13} raycast={() => null} /><Agnir n={26} litur="#a878b8" ljos={0.1} r={0.045} f={(i, _t, o) => { const y = 1 - (2 * i + 1) / 26, r = Math.sqrt(1 - y * y); o.position.set(Math.cos(i * 2.4) * r * 0.21, y * 0.21, Math.sin(i * 2.4) * r * 0.21) }} /></group>
      {/* Andrógen frá hjúpnum utan um eggbúin */}
      <Agnir n={120} litur="#ff7a4a" ljos={0.6} r={0.042} f={(i, t, o) => { if (slembi(i, 4) > AN.current * 0.95) return false; const j = i % NF, u = (slembi(i, 5) + t * 0.12) % 1, w = slembi(i, 6) * 6.283, r = vidd(j) + 0.05 + u * 0.9; o.position.set(BU[j].p[0] + Math.cos(w) * r, BU[j].p[1] + Math.sin(w) * r, 0.25 + 0.4 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    </group></group>
    <Merki position={sima ? [-0.95, -0.95, 0.6] : [-0.15, -0.95, 0.6]} hlid={0} texti={a.merki} flokkur={sjukt ? 'fremst' : ''} />{!sima && <Merki position={[-1.95, 1.95, 0.2]} hlid={-46} texti="Eggjastokkur" flokkur="lina daufur" />}
    {/* Fruma í hjúpnum: LH og insúlín ýta undir andrógen */}
    <group position={fr} scale={sima ? 0.86 : 0.92}>
      <mesh material={fruma} scale={[0.98, 0.78, 0.5]} raycast={() => null}><sphereGeometry args={[1, 56, 40]} /></mesh><Kjarni p={[0.1, -0.05, 0.36]} r={0.3} />
      <Eintok n={5} geo={F.y} efni={e.vidtaki} kyrr f={(i, o) => { const w = 2.35 + i * 0.32; o.position.set(Math.cos(w) * 0.99, Math.sin(w) * 0.8, 0.12); o.rotation.z = w + Math.PI / 2 }} />
      <Eintok n={5} geo={F.y} efni={e.vidtaki2} kyrr f={(i, o) => { const w = 0.6 + i * 0.3; o.position.set(Math.cos(w) * 0.99, Math.sin(w) * 0.8, 0.12); o.rotation.z = w + Math.PI / 2 }} />
      <Agnir n={34} litur="#7a9aff" ljos={0.6} r={0.06} f={(i, t, o) => { if (slembi(i, 7) > LH.current) return false; const u = (slembi(i, 8) + t * 0.16) % 1, w = 2.35 + (i % 5) * 0.32; o.position.set(Math.cos(w) * lerp(2.1, 1.05, mjuk(0, 0.75, u)), Math.sin(w) * lerp(1.75, 0.86, mjuk(0, 0.75, u)), 0.16); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
      <Agnir n={34} litur="#6ad08a" ljos={0.5} r={0.055} f={(i, t, o) => { if (slembi(i, 9) > INS.current) return false; const u = (slembi(i, 10) + t * 0.16) % 1, w = 0.6 + (i % 5) * 0.3; o.position.set(Math.cos(w) * lerp(2, 1.05, mjuk(0, 0.75, u)), Math.sin(w) * lerp(1.75, 0.86, mjuk(0, 0.75, u)), 0.16); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }}><octahedronGeometry args={[0.075, 1]} /></Agnir>
      <Agnir n={56} litur="#ff7a4a" ljos={0.6} r={0.055} f={(i, t, o) => { if (slembi(i, 11) > AN.current) return false; const u = (slembi(i, 12) + t * 0.13) % 1, w = 4 + 1.45 * slembi(i, 13), r = lerp(0.25, 1.85, u); o.position.set(Math.cos(w) * r, Math.sin(w) * r * 0.85, 0.5 - 0.3 * u); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
      {!sima && <><Merki position={[-1.35, 1.45, 0.2]} texti="LH" flokkur="daufur" /><Merki position={[1, 1.75, 0.2]} texti="Insúlín" flokkur="daufur" /></>}
    </group>
    <Merki position={sima ? [2.15, -1.6, 0.4] : [3.65, -1.15, 0.4]} texti={a.fr} flokkur={a.an > 0.5 ? '' : 'daufur'} />
    {/* Hormónin yfir tíðahringinn */}
    <group position={sima ? [-0.2, -3.9, 0.5] : [0.35, -2.9, 0.5]}>
      <Agnir n={N} litur="#7a9aff" ljos={0.5} f={(i, _t, o) => lina(o, i, kLH)}><cylinderGeometry args={[0.028, 0.028, 1, 8]} /></Agnir>
      <Agnir n={N} litur="#f0c040" ljos={0.4} f={(i, _t, o) => lina(o, i, kPR)}><cylinderGeometry args={[0.024, 0.024, 1, 8]} /></Agnir>
      <Agnir n={N} litur="#ff7a4a" ljos={0.5} f={(i, _t, o) => lina(o, i, kAN)}><cylinderGeometry args={[0.024, 0.024, 1, 8]} /></Agnir>
      <Merki position={[-2.4, 1.72, 0]} texti={a.to > 0.6 ? 'LH-toppur kveikir egglos' : a.to > 0.1 ? 'Lágur LH-toppur' : 'Enginn LH-toppur'} flokkur={a.to < 0.6 ? 'fremst' : 'daufur'} />
    </group>
  </group>
}

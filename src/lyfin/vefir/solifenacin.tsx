import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { grein, lerp, type P3 } from './sameiginlegt/grunnur'

const LYF = '#7ad8ff', ACH = '#ffd24a', THVAG = '#f0cc3a', BOD = '#ff7a9a'
const useSima = () => useThree((q) => q.size.width < q.size.height)

/* ---------- Blaðran: ótímabærir samdrættir meðan hún fyllist ---------- */
const HRING = 16, BAND = 6, THRAD = 8
export function Bladran({ lyf }: Senueigindi) {
  const sima = useSima(), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 0.8)
  const vegg = useVef({ a: '#eaa894', b: '#9e5850', tid: 5, hryf: 0.035, gljai: 0.3, tvihlida: true }), vodvi = useVef({ a: '#d2707a', b: '#7e3038', tid: 4, hryf: 0.03, gljai: 0.35, tvihlida: true }), rasin = useVef({ a: '#e8a898', b: '#b06860', tid: 5, hryf: 0.03, tvihlida: true }), taug = useVef({ a: '#f0d890', b: '#b08c44', tid: 4, hryf: 0.02 })
  const thvag = useMemo(() => new THREE.MeshPhysicalMaterial({ color: THVAG, transparent: true, opacity: 0.34, roughness: 0.1, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), [])
  const V = useRef(0.2), KR = useRef(0), BU = useRef(0), [stig, setStig] = useState(0), sid = useRef(-1)
  const TAUG: P3[] = [[-0.5, 1, -0.3], [-0.95, 1.55, -0.2], [-1.3, 2.05, -0.1], [-1.5, 2.5, 0]]
  const taugin = useMemo(() => grein(TAUG, 0.075, 0.05), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), t = T.current % HRING, k = L.current
    // Blaðran fyllist jafnt og þétt og tæmist þegar þörfin verður óviðráðanleg
    const mark = lerp(0.52, 1, k), bunan = t > lerp(7.5, 12.5, k)
    V.current = bunan ? Math.max(0.12, V.current - d * 0.55) : Math.min(mark, 0.2 + t * 0.1)
    // Ótímabærir samdrættir: snöggar bylgjur sem hefjast þegar blaðran er hálffull
    const p = (t * 1.35) % 1, virk = V.current > 0.34 && !bunan ? lerp(1, 0.18, k) : 0
    KR.current = virk * Math.pow(Math.sin(Math.PI * p), 8) * mjuk(0.34, 0.5, V.current)
    BU.current = bunan ? 1 : 0
    const n = bunan ? 2 : KR.current > 0.35 ? 1 : 0; if (n !== sid.current) { sid.current = n; setStig(n) }
  })
  const r = () => 0.85 + 0.75 * Math.cbrt(V.current) - 0.12 * KR.current
  const hopur = useRef<THREE.Group>(null)
  useFrame(() => { const R = r(); hopur.current?.scale.set(R * (1 + 0.06 * KR.current), R * (1 - 0.1 * KR.current), R * (1 + 0.06 * KR.current)) })
  return <group position={sima ? [0.05, 1.3, 0] : [1.05, 0.15, 0]} rotation={[0.1, sima ? -0.1 : -0.18, 0]} scale={sima ? 0.62 : 1.05}>
    {/* Blaðran er skorin í tvennt: helmingurinn sem snýr að okkur er tekinn burt */}
    <group ref={hopur}>
      <mesh material={vegg} raycast={() => null}><sphereGeometry args={[1, 56, 36, Math.PI, Math.PI]} /></mesh>
      <mesh material={vodvi} raycast={() => null}><torusGeometry args={[1, 0.032, 8, 64]} /></mesh>
      {/* Vöðvaþræðir liggja í allar áttir í veggnum */}
      {Array.from({ length: BAND }, (_, i) => <mesh key={i} material={vodvi} raycast={() => null}><sphereGeometry args={[0.993, 44, 3, Math.PI, Math.PI, 0.35 + (i / BAND) * 2.35 + 0.1 * slembi(i, 1769), 0.05 + 0.055 * slembi(i, 1770)]} /></mesh>)}
      {Array.from({ length: THRAD }, (_, j) => <mesh key={j} material={vodvi} raycast={() => null}><sphereGeometry args={[0.988, 3, 36, Math.PI + ((j + 0.35 + 0.3 * slembi(j, 1768)) / THRAD) * Math.PI, 0.03 + 0.035 * slembi(j, 1771), 0.2 + 0.25 * slembi(j, 1767), Math.PI - 0.5 - 0.3 * slembi(j, 1766)]} /></mesh>)}
      {/* Þvagið fyllir út í vegginn */}
      <mesh material={thvag} renderOrder={2} raycast={() => null}><sphereGeometry args={[0.95, 44, 28, Math.PI, Math.PI]} /></mesh>
      <mesh material={thvag} renderOrder={2} raycast={() => null}><circleGeometry args={[0.95, 48]} /></mesh>
    </group>
    <mesh material={rasin} position={[0, -1.85, -0.1]} raycast={() => null}><cylinderGeometry args={[0.14, 0.14, 1.5, 20, 1, true]} /></mesh>
    {/* Asetýlkólín á vöðvanum og lyfið sem situr fyrir því */}
    <Agnir n={40} litur={ACH} ljos={0.55} f={(i, t, o) => { const u = (slembi(i, 1772) + t * 0.26) % 1, a = Math.PI + slembi(i, 1773) * Math.PI, b = (slembi(i, 1774) - 0.5) * 2.2, R = r() * lerp(1.5, 1.03, u); o.position.set(Math.cos(a) * Math.cos(b) * R, Math.sin(b) * R, Math.sin(a) * Math.cos(b) * R); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * 0.9) }}><icosahedronGeometry args={[0.055, 2]} /></Agnir>
    <Agnir n={28} litur={LYF} ljos={0.5} f={(i, t, o) => { const k = mjuk(slembi(i, 1775) * 0.5, slembi(i, 1775) * 0.5 + 0.4, L.current); if (k < 0.03) return false; const a = Math.PI + slembi(i, 1776) * Math.PI, b = (slembi(i, 1777) - 0.5) * 2.2, R = r() * 1.05; o.position.set(Math.cos(a) * Math.cos(b) * R, Math.sin(b) * R, Math.sin(a) * Math.cos(b) * R); o.scale.setScalar(0.8 * k * (1 + 0.04 * Math.sin(t * 2 + i))) }}><icosahedronGeometry args={[0.075, 2]} /></Agnir>
    {/* Taugin sem ber þörfina upp í mænu */}
    <mesh geometry={taugin} material={taug} raycast={() => null} />
    <Agnir n={14} litur={BOD} ljos={0.9} f={(i, t, o) => { const k = Math.max(KR.current, BU.current * 0.8); if (k < 0.12 || slembi(i, 1778) > k) return false; const u = (t * 0.5 + i / 14) % 1, j = Math.min(2, Math.floor(u * 3)), q = u * 3 - j; o.position.set(lerp(TAUG[j][0], TAUG[j + 1][0], q), lerp(TAUG[j][1], TAUG[j + 1][1], q), lerp(TAUG[j][2], TAUG[j + 1][2], q)); o.scale.setScalar(0.85) }}><sphereGeometry args={[0.085, 14, 10]} /></Agnir>
    {/* Bunan */}
    <Agnir n={50} litur={THVAG} ljos={0.4} f={(i, t, o) => { if (BU.current < 0.5) return false; const u = (slembi(i, 1779) + t * 0.9) % 1; o.position.set((slembi(i, 1780) - 0.5) * 0.16, lerp(-1.3, -3.1, u), (slembi(i, 1781) - 0.5) * 0.16 - 0.1); o.scale.set(1, 1.5, 1).multiplyScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><sphereGeometry args={[0.06, 12, 9]} /></Agnir>
    <Merki position={sima ? [0.1, 2.9, 0.6] : [-1.55, 2.8, 0]} hlid={sima ? 0 : -60} texti={stig === 2 ? 'Blaðran tæmist' : stig === 1 ? 'Bráð þörf' : lyf ? 'Róleg fylling' : 'Blaðran fyllist'} flokkur="lina fremst" />
    <Merki position={sima ? [-1.5, -2.2, 0.6] : [1.9, -1.2, 0.3]} hlid={sima ? 0 : 50} texti={lyf ? 'Vöðvinn heldur ró sinni' : 'Vöðvinn kippist við'} flokkur={sima ? '' : 'lina'} />
    <Merki position={sima ? [-1.15, 1.6, 0.6] : [2, 1, 0.3]} hlid={sima ? 0 : 55} texti="Vöðvi í blöðruvegg" flokkur={sima ? 'daufur' : 'lina daufur'} />
    <Merki position={sima ? [-1.45, -0.85, 0.6] : [-2, -0.1, 0.3]} hlid={sima ? 0 : -125} texti="Þvag" flokkur={sima ? 'daufur' : 'lina daufur'} />
  </group>
}

/* ---------- Munnvatnskirtillinn: sami viðtaki, minna munnvatn ---------- */
const KER = 7, KFRUM = 9
const kerp = (i: number): P3 => { const a = (i / KER) * Math.PI * 2; return i === 0 ? [0, 0, 0] : [Math.cos(a) * 1.5, Math.sin(a) * 1.05, 0.1 * Math.sin(a * 2)] }
export function Munnvatnid({ lyf }: Senueigindi) {
  const sima = useSima(), L = useMjukt(lyf ? 1 : 0, 0.8)
  const fruma = useVef({ a: '#f0c0a8', b: '#b06a58', tid: 5, hryf: 0.04, gljai: 0.5 }), gangur = useVef({ a: '#e8b8d0', b: '#a05878', tid: 6, hryf: 0.03, tvihlida: true }), taug = useVef({ a: '#f0d890', b: '#b08c44', tid: 4, hryf: 0.02 })
  const rorid = useMemo(() => grein([[0, -0.15, 0], [-0.6, -1.3, 0], [-1.3, -2.4, 0], [-2.6, -3.1, 0]] as P3[], 0.22, 0.3), [])
  const taugin = useMemo(() => grein([[2.3, 2.1, -0.3], [1.5, 1.95, 0], [0.6, 1.65, 0.2], [-0.4, 1.5, 0.3]] as P3[], 0.075, 0.05), [])
  const vatn = (i: number, t: number, o: THREE.Object3D) => {
    const hradi = lerp(1, 0.22, L.current); if (slembi(i, 1785) > hradi) return false
    const u = (slembi(i, 1786) + t * 0.3) % 1, j = i % KER, p = kerp(j)
    if (u < 0.45) { const q = u / 0.45; o.position.set(lerp(p[0], 0, q), lerp(p[1], -0.15, q), lerp(p[2], 0, q) + 0.2) }
    else { const q = (u - 0.45) / 0.55, P: P3[] = [[0, -0.15, 0], [-0.6, -1.3, 0], [-1.3, -2.4, 0], [-2.6, -3.1, 0]], k = Math.min(2, Math.floor(q * 3)), w = q * 3 - k; o.position.set(lerp(P[k][0], P[k + 1][0], w), lerp(P[k][1], P[k + 1][1], w), lerp(P[k][2], P[k + 1][2], w) + 0.05) }
    o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 8) * 0.95)
  }
  return <group position={sima ? [0.05, 1.3, 0] : [1.05, 0.55, 0]} rotation={[0.08, sima ? -0.1 : -0.2, 0]} scale={sima ? 0.52 : 0.95}>
    <mesh geometry={rorid} material={gangur} raycast={() => null} />
    {/* Kirtilberin: hringur af frumum um lítið hólf */}
    {Array.from({ length: KER }, (_, i) => <group key={i} position={kerp(i)}>
      {Array.from({ length: KFRUM }, (_, j) => { const a = (j / KFRUM) * Math.PI * 2; return <mesh key={j} material={fruma} position={[Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0]} scale={[1, 1, 0.8]} raycast={() => null}><sphereGeometry args={[0.28, 20, 14]} /></mesh> })}
    </group>)}
    <mesh geometry={taugin} material={taug} raycast={() => null} />
    {/* Asetýlkólín frá tauginni og lyfið á viðtökunum */}
    <Agnir n={34} litur={ACH} ljos={0.55} f={(i, t, o) => { const u = (slembi(i, 1790) + t * 0.3) % 1, j = i % KER, p = kerp(j), a = slembi(i, 1791) * 6.283; o.position.set(lerp(-0.4 + 0.6 * slembi(i, 1792), p[0] + Math.cos(a) * 0.72, u), lerp(1.5, p[1] + Math.sin(a) * 0.72, u), lerp(0.3, p[2] + 0.2, u)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * 0.85) }}><icosahedronGeometry args={[0.05, 2]} /></Agnir>
    <Agnir n={KER * 5} litur={LYF} ljos={0.5} f={(i, _t, o) => { const k = mjuk(slembi(i, 1793) * 0.5, slembi(i, 1793) * 0.5 + 0.4, L.current); if (k < 0.03) return false; const j = i % KER, p = kerp(j), a = (Math.floor(i / KER) / 5) * 6.283 + j; o.position.set(p[0] + Math.cos(a) * 0.74, p[1] + Math.sin(a) * 0.74, p[2] + 0.25); o.scale.setScalar(0.8 * k) }}><icosahedronGeometry args={[0.07, 2]} /></Agnir>
    <Agnir n={46} litur="#e2f2ff" ljos={0.3} f={vatn}><sphereGeometry args={[0.085, 12, 9]} /></Agnir>
    <Merki position={sima ? [0.2, 3, 0.6] : [2.45, 2.1, 0]} hlid={sima ? 0 : 50} texti="Taug að kirtlinum" flokkur={sima ? 'daufur' : 'lina daufur'} />
    <Merki position={sima ? [-1.3, -3.6, 0.6] : [-3, -3.3, 0.4]} hlid={sima ? 0 : -125} texti={lyf ? 'Minna munnvatn' : 'Munnvatn rennur fram'} flokkur="lina fremst" />
    <Merki position={sima ? [1.5, 1.3, 0.6] : [2.2, 0.2, 0.5]} hlid={sima ? 0 : 60} texti="Kirtilber" flokkur={sima ? '' : 'lina'} />
  </group>
}

/* ---------- Tölur: bráðaköst og þurr munnur ---------- */
const KOST: [string, number, string][] = [['Lyfleysa', 1.41, '#6c7690'], ['Minni skammtur', 2.85, LYF], ['Stærri skammtur', 3.07, '#b7a4ff']]
export function Bradakost() {
  return <svg viewBox="0 0 340 112" className="ferilgraf" role="img" aria-label="Bráðaköstum fækkaði um 1,41 á sólarhring á lyfleysu, 2,85 á minni skammti og 3,07 á þeim stærri.">
    <text x="14" y="14" style={{ fill: '#fff' }}>Hve mörgum bráðaköstum fækkaði á sólarhring</text>
    {KOST.map(([n, v, l], i) => <g key={n}>
      <text x="14" y={38 + i * 21}>{n}</text>
      <rect x="150" y={28 + i * 21} width={v * 48} height="9" rx="4" style={{ fill: l }} />
      <text x={156 + v * 48} y={38 + i * 21} style={{ fill: l }}>{v.toFixed(2).replace('.', ',')}</text>
    </g>)}
    <text x="14" y="104" style={{ fill: '#9aa4b8' }}>1.077 manns í 12 vikur</text>
  </svg>
}

const THURR: [string, number, string][] = [['Lyfleysa', 1, '#6c7690'], ['Lyf við ofvirkri blöðru', 3.5, LYF]]
export function Munnurinn() {
  return <svg viewBox="0 0 340 104" className="ferilgraf" role="img" aria-label="Þurr munnur var 3,5 sinnum algengari á lyfi en á lyfleysu.">
    <text x="14" y="14" style={{ fill: '#fff' }}>Hve miklu algengari er þurr munnur</text>
    {THURR.map(([n, v, l], i) => <g key={n}>
      <text x="14" y={42 + i * 24}>{n}</text>
      <rect x="170" y={32 + i * 24} width={v * 38} height="10" rx="5" style={{ fill: l }} />
      <text x={176 + v * 38} y={42 + i * 24} style={{ fill: l }}>{v === 1 ? '1×' : '3,5×'}</text>
    </g>)}
    <text x="14" y="96" style={{ fill: '#9aa4b8' }}>66 rannsóknir, 38.368 þátttakendur. Öryggisbil 3,3 til 3,8.</text>
  </svg>
}

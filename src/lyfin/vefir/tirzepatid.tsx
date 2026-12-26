import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../../hormon/Ahrif'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { type P3, lerp, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'

const LYF = '#b38aff', SEMA = '#ff7ad0', GIP = '#ffc46a', GLP = '#8fd0ff', CAMP = '#ffe27a', ARR = '#ff6a8a'
const useSima = () => useThree((q) => q.size.width < q.size.height)

/* ---------- Ójafnvægið: tveir viðtakar, eitt lyf ---------- */
const RS = 0.6, GX = -2.6, PX = 2.6
/** Vasarnir á viðtökunum tveimur, færðir með kvarðanum. */
const VG: P3 = [0, 1.677 * RS, 0.249 * RS], VP: P3 = [0, 1.761 * RS, 0.121 * RS]
/** Tirzepatíð heldur ekki jafn fast í GLP-1-viðtakann: það sleppir og grípur aftur. */
const laust = (t: number) => { const w = (t * 0.13) % 1; return 1 - 0.74 * mjuk(0.34, 0.5, w) * (1 - mjuk(0.7, 0.86, w)) }
const saeti = (x: number, V: P3, u: number): P3 => [x + V[0], lerp(V[1] + 1.7, V[1], u), lerp(V[2] + 1, V[2], u)]

export function Ojafnvaegi({ lyf }: Senueigindi) {
  const sima = useSima(), gl = useNet('mark-semaglutid'), gp = useNet('mark-tirzepatid'), L = useMjukt(lyf ? 1 : 0, 1.4), T = useTimi(lyf)
  const eGlp = useVef({ a: '#d98a5a', b: '#7a3f22', tid: 2.6, hryf: 0.03 }), eGip = useVef({ a: '#5aa88c', b: '#1f4a3a', tid: 2.8, hryf: 0.03 })
  const [sloppid, setSloppid] = useState(false), sid = useRef(false)
  useFrame(({ clock }) => { const n = lyf && laust(clock.elapsedTime) < 0.55; if (n !== sid.current) { sid.current = n; setSloppid(n) } })
  /** Hve upptekinn hvor viðtaki er. Semaglútíð nær aðeins í þann vinstri; tirzepatíð situr fast hægra megin. */
  const vinstri = (t: number) => (lyf ? mjuk(0.4, 1.4, T.current) * laust(t) : mjuk(0.3, 1.3, T.current))
  const haegri = () => (lyf ? mjuk(0.9, 2, T.current) : 0)
  return <group position={sima ? [0.05, 0.75, 0] : [0.9, 0.2, 0]} rotation={[0.06, 0, 0]} scale={sima ? 0.56 : 0.86}>
    <Fitulag w={sima ? 7.8 : 9.4} d={1.5} k={0.95} gat={(x, z) => (Math.abs(x - GX) < 0.95 || Math.abs(x - PX) < 0.95) && z > -1.4} />
    <group position={[GX, 0, 0]} scale={RS}><mesh geometry={gl.mark} material={eGlp} raycast={() => null} /><Skurdur g={gl.mark_flotur} litur="#f4c9a8" /></group>
    <group position={[PX, 0, 0]} scale={RS}><mesh geometry={gp.mark} material={eGip} raycast={() => null} /><Skurdur g={gp.mark_flotur} litur="#a8dcc8" /></group>
    {/* Lyfið í vinstri vasanum: semaglútíð situr fast, tirzepatíð laust */}
    <Agnir n={1} litur={lyf ? LYF : SEMA} ljos={0.85} f={(i, t, o) => {
      const u = vinstri(t); if (u < 0.04) return false
      const s = saeti(GX, VG, u); o.position.set(s[0] - (1 - u) * 0.5, s[1], s[2])
      o.rotation.set(0, 0, (1 - u) * 2.6); o.scale.setScalar(Math.min(1, u * 3))
    }}><capsuleGeometry args={[0.1, 0.4, 8, 14]} /></Agnir>
    {/* Hægri vasinn fyllist aðeins af tirzepatíði */}
    <Agnir n={1} litur={LYF} ljos={0.85} f={(i, t, o) => {
      const u = haegri(); if (u < 0.04) return false
      const s = saeti(PX, VP, u); o.position.set(s[0] + (1 - u) * 0.5, s[1], s[2])
      o.rotation.set(0, 0, -(1 - u) * 2.6); o.scale.setScalar(Math.min(1, u * 3))
    }}><capsuleGeometry args={[0.1, 0.4, 8, 14]} /></Agnir>
    {/* cAMP inni í frumunni, sitt hvorum megin */}
    <Agnir n={56} litur={CAMP} ljos={0.9} f={(i, t, o) => {
      const h = i % 2 === 1, u = h ? haegri() : vinstri(t)
      if (slembi(i, 2071) > u * 0.95) return false
      const w = (slembi(i, 2072) + t * 0.22) % 1, x = h ? PX : GX
      o.position.set(x + (slembi(i, 2073) - 0.5) * 1.5 * w, -0.55 - w * 1.6, 0.2)
      o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, w * 8, (1 - w) * 4) * 0.95)
    }}><octahedronGeometry args={[0.075, 0]} /></Agnir>
    {/* Lyfið á floti fyrir ofan himnuna */}
    <Agnir n={16} litur={lyf ? LYF : SEMA} ljos={0.45} f={(i, t, o) => {
      const u = (slembi(i, 2074) + t * 0.05) % 1
      o.position.set((u - 0.5) * 9 + 0.2 * Math.sin(t * 0.7 + i), 2.5 + slembi(i, 2075) * 1.1, 1 + slembi(i, 2076) * 0.8)
      o.rotation.set(0, 0, i + t * 0.4); o.scale.setScalar(0.75 * Math.min(1, u * 10, (1 - u) * 10))
    }}><capsuleGeometry args={[0.08, 0.3, 8, 12]} /></Agnir>
    <Merki position={[GX - 0.2, 2.25, 0.4]} hlid={-60} texti="GLP-1-viðtaki" flokkur="lina" />
    <Merki position={[PX + 0.2, 2.25, 0.4]} hlid={60} texti="GIP-viðtaki" flokkur={lyf ? 'lina fremst' : 'lina daufur'} />
    <Merki position={sima ? [-2.1, -2.9, 0.4] : [GX - 0.6, -2.5, 0.4]} hlid={-40} texti={lyf ? (sloppid ? 'Slakar á takinu' : 'Grípur aftur') : 'Situr fast'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={sima ? [2.2, -2.9, 0.4] : [PX + 0.6, -2.5, 0.4]} hlid={40} texti={lyf ? 'Fullsetinn' : 'Ósnertur'} flokkur={lyf ? 'fremst' : 'daufur'} />
  </group>
}

/* ---------- Dregið inn: β-arrestín og viðtakinn sem hverfur ---------- */
const HS = 0.66
const VH: P3 = [0, 1.677 * HS, 0.249 * HS]
/** Einn hringur tekur um þrettán sekúndur. */
const hring = (t: number) => (t * 0.11) % 1

export function Dregidinn({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-semaglutid'), L = useMjukt(lyf ? 1 : 0, 1.4)
  const e = useVef({ a: '#d98a5a', b: '#7a3f22', tid: 2.6, hryf: 0.03 }), bl = useGler('#cfd8f0', 0.5)
  const vid = useRef<THREE.Group>(null), bla = useRef<THREE.Mesh>(null), nidur = useRef(0)
  const [stada, setStada] = useState(0), sid = useRef(0)
  useFrame(({ clock }) => {
    const w = hring(clock.elapsedTime)
    // Án lyfs sekkur viðtakinn inn í frumuna á seinni hluta hringsins. Með lyfinu haggast hann ekki.
    const d = (1 - L.current) * mjuk(0.55, 0.84, w) * (1 - mjuk(0.9, 0.97, w))
    nidur.current = d
    if (vid.current) { vid.current.position.y = -d * 2.5; vid.current.scale.setScalar(HS * (1 - 0.55 * d)) }
    if (bla.current) { const s = d * 1.45; bla.current.visible = s > 0.05; bla.current.position.y = -d * 2.5 + 0.2; bla.current.scale.setScalar(s) }
    const n = L.current > 0.5 ? 2 : w < 0.42 ? 0 : 1
    if (n !== sid.current) { sid.current = n; setStada(n) }
  })
  return <group position={sima ? [0.05, 0.6, 0] : [0.9, 0.1, 0]} rotation={[0.06, 0, 0]} scale={sima ? 0.6 : 0.95}>
    <Fitulag w={sima ? 7 : 8.4} d={1.5} k={0.95} gat={(x, z) => Math.abs(x) < 1 && z > -1.4} />
    <group ref={vid} scale={HS}><mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#f4c9a8" /></group>
    {/* Blaðran sem lokast um viðtakann */}
    <mesh ref={bla} material={bl} raycast={() => null}><sphereGeometry args={[0.95, 24, 18]} /></mesh>
    {/* Boðefnið eða lyfið í vasanum */}
    <Agnir n={1} litur={lyf ? LYF : GLP} ljos={0.85} f={(i, t, o) => {
      const w = hring(t), u = Math.max(L.current, lyf ? 0 : mjuk(0.02, 0.22, w))
      const s: P3 = [VH[0], VH[1] - nidur.current * 2.5, VH[2]]
      o.position.set(s[0], lerp(s[1] + 1.8, s[1], u), lerp(s[2] + 1, s[2], u))
      o.rotation.set(0, 0, (1 - u) * 2.4); o.scale.setScalar(Math.min(1, u * 3) * (1 - nidur.current * 0.6))
    }}><capsuleGeometry args={[0.1, 0.4, 8, 14]} /></Agnir>
    {/* cAMP: streymir allan tímann með lyfinu, stöðvast þegar viðtakinn er dreginn inn */}
    <Agnir n={60} litur={CAMP} ljos={0.9} f={(i, t, o) => {
      const w = hring(t), k = lyf ? 1 : mjuk(0.08, 0.26, w) * (1 - mjuk(0.32, 0.44, w))
      if (slembi(i, 2077) > k * 0.95) return false
      const u = (slembi(i, 2078) + t * 0.22) % 1
      o.position.set((slembi(i, 2079) - 0.5) * 2.4 * u, -0.6 - u * 1.9, 0.2)
      o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4) * 0.95)
    }}><octahedronGeometry args={[0.075, 0]} /></Agnir>
    {/* β-arrestín: grípur halann án lyfs, nær ekki taki með lyfinu */}
    <Agnir n={3} litur={ARR} ljos={0.8} f={(i, t, o) => {
      const w = hring(t), kemur = mjuk(0.36, 0.54, w), fer = 1 - mjuk(0.86, 0.95, w)
      const naer = (1 - L.current) * kemur * fer, reynir = L.current * mjuk(0.36, 0.5, w) * (1 - mjuk(0.5, 0.66, w))
      const k = Math.max(naer, reynir * 0.55); if (k < 0.05) return false
      const b = (i - 1) * 0.42
      o.position.set(b, lerp(-2.6, -0.5 - nidur.current * 2.5, k), 0.15 + (i % 2) * 0.1)
      o.rotation.set(0, 0, b); o.scale.setScalar(0.85 * Math.min(1, k * 2.5))
    }}><icosahedronGeometry args={[0.2, 2]} /></Agnir>
    <Merki position={sima ? [-1.8, 2.6, 0.4] : [-2.7, 2.3, 0.4]} texti={lyf ? 'Tirzepatíð' : 'GLP-1'} flokkur="fremst" />
    <Merki position={[-0.6, -2.1, 0.2]} hlid={-50} texti="β-arrestín" flokkur="lina daufur" />
    <Merki position={sima ? [0, -3.5, 0.4] : [2.9, -2.4, 0.4]} hlid={sima ? 0 : 40}
      texti={stada === 2 ? 'Viðtakinn situr kyrr og boðið heldur áfram' : stada === 1 ? 'Viðtakinn er dreginn inn og boðið stöðvast' : 'Boðið fer af stað'}
      flokkur={stada === 2 ? 'fremst' : stada === 1 ? '' : 'daufur'} />
  </group>
}

/* ---------- Magn í blóði með sprautu einu sinni í viku ---------- */
/** Á viku: helmingunartími 5,4 dagar og hámark eftir um sólarhring. Uppsöfnunin verður um 1,7-föld. */
const KE = Math.LN2 / (5.4 / 7), KA = 25, TOPP = 1.49
const einn = (w: number) => (w < 0 ? 0 : (KA / (KA - KE)) * (Math.exp(-KE * w) - Math.exp(-KA * w)))
const MAGN = (w: number) => { let s = 0; for (let k = 0; k <= w; k++) s += einn(w - k); return Math.min(1, s / TOPP) }
export function Blodlina({ gildi: v }: Hlutaeigindi) {
  const X = (w: number) => 12 + (w / 8) * 316, Y = (y: number) => 104 - y * 76
  return <svg viewBox="0 0 340 126" className="ferilgraf" role="img" aria-label="Magn tirzepatíðs í blóði með sprautu einu sinni í viku. Það safnast upp og verður stöðugt eftir um fjórar vikur.">
    <text x="12" y="12" style={{ fill: LYF }}>Tirzepatíð í blóði</text><path className="as" d="M12 104H328" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${X(i)} 111l-3.5 -6h7z`} fill={LYF} opacity={i <= v ? 1 : 0.35} />)}
    <path d={`M${X(4)} 20V104`} stroke="#fff" strokeOpacity=".2" strokeDasharray="4 4" /><text x={X(4)} y="18" textAnchor="middle">Jafnvægi</text>
    <path d={Array.from({ length: 641 }, (_, i) => `${i ? 'L' : 'M'}${X((i / 640) * 8).toFixed(1)},${Y(MAGN((i / 640) * 8)).toFixed(1)}`).join('')} fill="none" stroke={LYF} strokeWidth="2.4" />
    <circle cx={X(v)} cy={Y(MAGN(v))} r="6" fill={LYF} stroke="#120a14" strokeWidth="2" />
    <text x="12" y="124">Fyrsta sprautan</text><text x="328" y="124" textAnchor="end">8 vikur</text>
  </svg>
}

/* ---------- Höfuð í höfuð við semaglútíð ---------- */
export function Vigtin() {
  const L: [string, number, string][] = [['Tirzepatíð', 20.2, LYF], ['Semaglútíð', 13.7, SEMA]]
  return <svg viewBox="0 0 340 100" className="ferilgraf" role="img" aria-label="Eftir 72 vikur léttist hópurinn á tirzepatíði um 20,2% en hópurinn á semaglútíði um 13,7%.">
    {L.map(([n, v, c], i) => <g key={n}><text x="104" y={26 + i * 32} textAnchor="end">{n}</text><rect x="112" y={12 + i * 32} width={v * 9.5} height="20" rx="5" style={{ fill: c }} /><text x={120 + v * 9.5} y={26 + i * 32} style={{ fill: c }}>{v.toString().replace('.', ',')}%</text></g>)}
    <text x="112" y="95">Þyngdartap eftir 72 vikur</text>
  </svg>
}

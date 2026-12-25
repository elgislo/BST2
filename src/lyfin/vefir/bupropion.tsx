import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { lerp, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Tharmaveggur } from './sameiginlegt/tharmur'
import { type Taug, Tveir } from './sameiginlegt/upptaka'

const DOP = '#ff9ad0', NOR = '#7fd4ff', LYF = '#c9a0ff', NIK = '#ffd24a', NA = '#7ee0a0'
const taugar = (d: number, n: number, m: string): [Taug, Taug] => [{ litur: DOP, a: '#b4708e', b: '#642e4a', f: d, n: 'Dópamíntaug', m }, { litur: NOR, a: '#5f8fb4', b: '#294a6c', f: n, n: 'Noradrenalíntaug', m }]
export const Tvoendar = ({ lyf }: Senueigindi) => <Tveir lyfl={LYF} mark="mark-bupropion" t={lyf ? taugar(0.2, 0.4, 'Hluti ferjanna lokaður') : taugar(0, 0, 'Ferjurnar opnar')} />

/* ---------- Nikótínviðtakar á dópamíntaug ---------- */
const VX = [-3.5, 0, 3.5], HIMNA = -0.95, SK = 0.62
export function Nikotin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), g = useNet('mark-nikotin'), e = useVef({ a: '#7fa6d8', b: '#34517f', tid: 2.4, hryf: 0.03 })
  const st = useMemo(() => { const u: P3[] = []; for (let x = -7.2; x <= 7.2; x += 0.3) for (let z = -2; z <= 0.01; z += 0.3) if (VX.every((v) => Math.abs(x - v) > 1 || z < -1)) u.push([x + (slembi(u.length) - 0.5) * 0.07, 0.05 * Math.sin(x), z]); return u }, []), n = st.length
  /** Lyfið situr í fyrstu tveimur göngunum. */
  const opid = (k: number) => k === 2 ? 1 : 1 - L.current
  return <group position={sima ? [0, 1.4, 0] : [0.85, 0.3, 0]} scale={sima ? 0.4 : 0.74}>
    <Agnir n={n * 2} litur="#b08a68" ljos={0.03} f={(i, t, o) => { const p = st[i % n]; o.position.set(p[0], HIMNA + p[1] + (i < n ? 0.75 : -0.75) + 0.02 * Math.sin(t + i), p[2]) }}><sphereGeometry args={[0.17, 14, 10]} /></Agnir>
    <Agnir n={n * 2} litur="#7d5c40" ljos={0.02} f={(i, _t, o) => { const p = st[i % n]; o.position.set(p[0], HIMNA + p[1] + (i < n ? 0.36 : -0.36), p[2]) }}><cylinderGeometry args={[0.035, 0.035, 0.68, 6]} /></Agnir>
    {VX.map((x) => <group key={x} position={[x, 0, 0]}><mesh geometry={g.mark} material={e} scale={SK} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#b4c8e6" scale={SK} /></group>)}
    {/* Nikótín úr reyk: flýtur um og situr í viðtökunum */}
    <Agnir n={46} litur={NIK} ljos={0.7} r={0.1} f={(i, t, o) => { if (i < 6) { const x = VX[Math.floor(i / 2)]; o.position.set(x + (i % 2 ? 0.78 : -0.78), 1.05 + 0.03 * Math.sin(t * 2 + i), 0.45); o.scale.setScalar(1.35); return } const u = (slembi(i, 1000) + t * 0.03) % 1; o.position.set(-7 + u * 14, 2.7 + slembi(i, 1001) * 1.6 + 0.2 * Math.sin(t + i), -0.4 + slembi(i, 1002)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    {/* Jónir streyma inn um opin göng */}
    <Agnir n={96} litur={NA} ljos={0.6} r={0.085} f={(i, t, o) => { const k = i % 3, u = (slembi(i, 1003) + t * 0.3) % 1, x = VX[k]; if (slembi(i, 1004) > opid(k)) { const w = 2.2 + slembi(i, 1005) * 0.9; o.position.set(x + (slembi(i, 1006) - 0.5) * 2.4 + 0.1 * Math.sin(t + i), w + 0.1 * Math.cos(t * 1.2 + i), 0.4); return } const s = Math.abs(u - 0.5) * 2; o.position.set(x + (slembi(i, 1006) - 0.5) * lerp(0.12, 1.7, s * s), lerp(2.8, -3.4, u), 0.35); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    {lyf && <Agnir n={16} litur={LYF} ljos={0.6} f={(i, t, o) => { if (i < 2) { o.position.set(VX[i], lerp(1.6, HIMNA + 0.1, L.current), 0.4); o.scale.setScalar(2 * L.current) } else { o.position.set(-6 + slembi(i, 1007) * 12 + 0.2 * Math.sin(t * 0.7 + i), 1.9 + slembi(i, 1008) * 1.8, 0.4); o.scale.setScalar(1.3 * L.current) } o.rotation.set(0.4, t * 0.5 + i, 0) }}><octahedronGeometry args={[0.13, 0]} /></Agnir>}
    {/* Boð inni í tauginni */}
    <Agnir n={70} litur="#fff3b0" ljos={1.1} f={(i, t, o) => { if (slembi(i, 1009) > lerp(0.95, 0.3, L.current)) return false; const u = (slembi(i, 1010) + t * 0.32) % 1; o.position.set(-7 + u * 14, -3.9 + (slembi(i, 1011) - 0.5) * 0.7, 0.2); o.scale.setScalar(0.65 * Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[0.1, 14, 10]} /></Agnir>
    <Merki position={[VX[0] - 0.7, 1.05, 0.5]} hlid={sima ? 60 : 90} texti="Nikótín" flokkur="lina" />
    {lyf && <Merki position={[VX[1], HIMNA + 0.1, 0.6]} hlid={sima ? 40 : 70} texti="Lyfið stíflar göngin" flokkur="lina fremst" />}
    <Merki position={[3, -3.3, 0.4]} texti={lyf ? 'Færri boð í dópamíntauginni' : 'Mörg boð í dópamíntauginni'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/** Hve margir voru reyklausir ári seinna í rannsókn frá 1999. */
export function Reyklaus() {
  const L: [string, number, string][] = [['Lyfleysa', 15.6, '#8a7a90'], ['Nikótínplástur', 16.4, NIK], ['Búprópíón', 30.3, LYF]]
  return <svg viewBox="0 0 340 122" className="ferilgraf" role="img" aria-label="Reyklausir eftir ár: 16 af 100 á lyfleysu, 16 á plástri og 30 á búprópíóni">
    {L.map(([n, v, c], i) => <g key={n}><text x="96" y={26 + i * 32} textAnchor="end">{n}</text><rect x="104" y={12 + i * 32} width={v * 6} height="20" rx="5" fill={c} /><text x={112 + v * 6} y={26 + i * 32} style={{ fill: c }}>{Math.round(v)}</text></g>)}
    <text x="104" y="117">Reyklausir eftir ár, af hverjum 100</text>
  </svg>
}

/* ---------- Venjuleg tafla og forðatafla í þörmum ---------- */
const HT = 14, NT = 96, TP: P3 = [-0.6, 1.75, 0.35], TR = 1.15
export function Toflur({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf ? 1 : 0), tafla = useRef<THREE.Mesh>(null), hlaup = useRef<THREE.Mesh>(null), [stig, setStig] = useState(0), sidast = useRef(0)
  const e = useVef({ a: '#cfc4e4', b: '#8d7fae', tid: 3, hryf: 0.03, gljai: 0.4 }), gel = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b99cf0', transparent: true, opacity: 0.2, roughness: 0.2, clearcoat: 0.8, depthWrite: false }), [])
  const c = () => T.current % HT
  /** Hvenær ögn i losnar. Forðataflan tæmist utan frá og inn. */
  const los = (i: number) => lyf ? 0.9 + 11.2 * (1 - Math.sqrt(slembi(i, 1862))) ** 0.8 : 1.5 + 1.2 * slembi(i, 1862)
  useFrame(() => {
    const q = c(), m = lyf ? (q < 1 ? 0 : 1) : q < 1.5 ? 0 : q < 5 ? 2 : 3; if (m !== sidast.current) { sidast.current = m; setStig(m) }
    const byrja = mjuk(0, 0.4, q), k = byrja * (lyf ? 1 - 0.4 * mjuk(2, 13, q) : 1 - mjuk(1.4, 2.9, q)) * (1 - mjuk(13.4, 13.95, q)); if (tafla.current) { tafla.current.visible = k > 0.03; tafla.current.scale.setScalar(Math.max(0.01, k)) } hlaup.current?.scale.setScalar(Math.max(0.01, lyf ? byrja * (1 + 0.22 * mjuk(0.6, 3, q)) * (1 - mjuk(13.4, 13.95, q)) : 0.01))
  })
  return <group position={sima ? [0, 1.15, 0] : [0.9, 0.2, 0]} scale={sima ? 0.5 : 0.84}>
    <group position={[0, 0.35, -0.35]} scale={[1.28, 1.05, 1]}><Tharmaveggur /></group>
    <mesh ref={tafla} position={TP} rotation={[Math.PI / 2, 0, 0]} material={e} raycast={() => null}><cylinderGeometry args={[TR, TR, 0.55, 64]} /></mesh>
    <mesh ref={hlaup} position={TP} material={gel} raycast={() => null} renderOrder={3}><sphereGeometry args={[TR * 1.05, 44, 32]} /></mesh>
    {/* Molar úr venjulegu töflunni */}
    {!lyf && <Agnir n={26} litur="#b4a6d0" ljos={0.05} f={(i, _t, o) => { const u = (c() - 1.5) / 2.2; if (u < 0 || u > 1) return false; const a = slembi(i, 1863) * 6.283, r = 0.4 + 1.5 * mjuk(0, 1, u) * slembi(i, 1864) + 0.4 * u; o.position.set(TP[0] + Math.cos(a) * r, TP[1] + Math.sin(a) * r * 0.8 - 0.5 * u * u, TP[2] + 0.2); o.rotation.set(i, u * 3 + i, 0); o.scale.setScalar(0.24 * (1 - u) * (0.6 + 0.6 * slembi(i, 1865))) }}><dodecahedronGeometry args={[1, 0]} /></Agnir>}
    <Agnir n={NT} litur={LYF} ljos={0.5} r={0.085} f={(i, t, o) => {
      const q = c(), a = i * 2.39996, r = Math.sqrt(slembi(i, 1862)) * TR * 0.88, x0 = TP[0] + Math.cos(a) * r, y0 = TP[1] + Math.sin(a) * r, s = q - los(i), hv = 1 - mjuk(13.3, 13.9, q)
      if (s < 0) { o.position.set(x0, y0, TP[2] + 0.32); o.scale.setScalar(mjuk(0, 0.4, q) * hv); return }
      const x1 = (slembi(i, 1866) - 0.5) * 6 + TP[0], ut = mjuk(0, 1.3, s), nid = mjuk(1.1, 2.4, s), burt = Math.max(0, s - 2.4) * 1.25, x = lerp(x0, x1, ut) + burt; if (x > 7.1) return false
      o.position.set(x + 0.08 * Math.sin(t * 1.4 + i), lerp(lerp(y0, 0.35 + 0.8 * slembi(i, 1867), ut), -3 + (slembi(i, 1868) - 0.5) * 0.5, nid), lerp(TP[2] + 0.4, 0.55, nid)); o.scale.setScalar(Math.min(1, (7.1 - x) * 2) * hv)
    }} />
    <Merki position={[TP[0], 3.35, 0.3]} texti={['Taflan er komin í þarma', 'Losnar smám saman', 'Allt losnar í einu', 'Lítið er eftir'][stig]} flokkur="fremst" />
    <Merki position={[3.6, -2.3, 0.8]} texti={lyf ? 'Jafnt streymi í blóðið' : 'Hár toppur í blóðinu'} />
    {!sima && <Merki position={[-4.4, 0.1, 0.8]} texti="Þarmaveggur" flokkur="daufur" />}
  </group>
}

/** Hve oft á sólarhring hver gerð af töflu var tekin. */
export function Toflurnar() {
  const r: [string, number, string][] = [['Venjuleg tafla', 3, '#8a7a90'], ['Forðatafla, SR', 2, '#a99ad0'], ['Forðatafla, XL', 1, LYF]]
  return <svg viewBox="0 0 340 122" className="ferilgraf" role="img" aria-label="Venjuleg tafla er tekin þrisvar á sólarhring, forðataflan SR tvisvar og forðataflan XL einu sinni.">
    {r.map(([n, k, c], i) => <g key={n}><text x="100" y={26 + i * 32} textAnchor="end">{n}</text>{Array.from({ length: k }, (_, j) => <rect key={j} x={108 + (j * 222) / k} y={12 + i * 32} width={222 / k - 5} height="20" rx="10" style={{ fill: c }} />)}</g>)}
    <text x="108" y="117">Einn sólarhringur</text>
  </svg>
}

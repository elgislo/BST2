import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Lag } from './sameiginlegt/pipa'

/** c: þykkt brjósks. tr: trosnun. bl: blöðrur í beini. na: beinnabbar. th: þétting beins. bi: lausir bitar. himna: bólga í liðhimnu. */
const STIG = [
  { c: 1, tr: 0, bl: 0, na: 0, th: 0, bi: 0, himna: 0, merki: 'Þykkt og slétt brjósk' },
  { c: 0.92, tr: 0.25, bl: 0, na: 0, th: 0.1, bi: 0, himna: 0, merki: 'Mýkra brjósk' },
  { c: 0.6, tr: 1, bl: 0, na: 0.15, th: 0.35, bi: 0.7, himna: 0.2, merki: 'Trosnað yfirborð' },
  { c: 0.14, tr: 0.6, bl: 0.8, na: 0.5, th: 1, bi: 1, himna: 0.4, merki: 'Bert bein' },
  { c: 0.05, tr: 0.3, bl: 1, na: 1, th: 1, bi: 0.7, himna: 0.6, merki: 'Beinnabbi' },
]
/** Ásinn liggur niður á myndinni. Lærleggurinn endar í XF og sköflungurinn byrjar í XS. */
const XF = -0.34, XS = 0.34, L = 4.6, TH = 0.31
const kula = (d: number) => (d <= 0 ? 0 : d < 1.3 ? 2.02 * Math.sqrt(Math.max(0, 1 - (1 - d / 1.3) ** 2)) : lerp(2.02, 1.05, mjuk(1.3, 3.5, d)))
const flot = (d: number) => (d <= 0 ? 0 : d < 0.42 ? 1.98 * Math.pow(d / 0.42, 0.2) : lerp(1.98, 0.95, mjuk(0.42, 2.7, d)))
const BL: [number, number, number][] = [[-0.62, -0.75, 0.2], [-0.8, 0.55, 0.15], [0.72, -0.9, 0.17], [0.66, 0.35, 0.21], [0.95, -0.25, 0.12]]
export function Slit({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), C = useMjukt(a.c, 0.7), T = useMjukt(a.tr, 0.7), B = useMjukt(a.bl, 0.7), O = useMjukt(a.na, 0.6), D = useMjukt(a.th, 0.7), F = useMjukt(a.bi, 0.7), H = useMjukt(a.himna, 0.7), nedri = useRef<THREE.Group>(null), alag = useRef(0)
  const be = useVef({ a: '#d8c394', b: '#8f6f3e', tid: 5, hryf: 0.05, gljai: 0.2, tvihlida: true }), pl = useVef({ a: '#efe6cc', b: '#b8a880', tid: 3, hryf: 0.008, gljai: 0.7, tvihlida: true }), br = useVef({ a: '#6fb4d2', b: '#397a98', tid: 2, hryf: 0.008, gljai: 0.85, tvihlida: true }), hi = useVef({ a: '#d99a8c', b: '#8a3a40', tid: 3, hryf: 0.03, gljai: 0.6, tvihlida: true }), po = useVef({ a: '#bfa595', b: '#7a5d52', tid: 2.4, hryf: 0.02, gljai: 0.3, tvihlida: true }), va = useVef({ a: '#a83a4a', b: '#5a1826', tid: 4, hryf: 0.02, gljai: 0.9 })
  const lit = useMemo(() => [new THREE.Color('#d99a8c'), new THREE.Color('#d8524a')], [])
  /** Sköflungurinn færist upp þegar brjóskið þynnist og fjaðrar undir álagi. */
  useFrame(({ clock }) => { alag.current = 0.5 - 0.5 * Math.cos(clock.elapsedTime * 1.3); if (nedri.current) nedri.current.position.x = -2 * TH * (1 - C.current) - 0.05 * alag.current * C.current; hi.color.copy(lit[0]).lerp(lit[1], H.current) })
  /** Slitið er mest öðrum megin og yfirborðið trosnar í sprungur. */
  const thykk = (k: number, f: number) => TH * Math.max(0.015, C.current * (1 - 0.55 * (1 - C.current) * Math.sin(k * 3 + f)) + 0.2 * T.current * C.current * Math.sin(k * 47 + f) * Math.sin(k * 19)), sprunga = (d: number, k: number) => 0.2 * T.current * Math.min(1, C.current * 3) * Math.max(0, Math.sin(d * 24 + k * 31)) ** 2
  const nabbi = (d: number, m: number) => O.current * (0.5 * Math.exp(-(((d - m) / 0.2) ** 2)) + 0.16 * Math.exp(-(((d - m - 0.3) / 0.3) ** 2)))
  const lyk = () => C.current * 3 + T.current * 5 + O.current * 7 + D.current * 2
  const bein = (g: (d: number) => number, m: number, u: number) => g(u) + nabbi(u, m)
  const X = (u: number, p: number, q: number) => lerp(p, q, u)
  /** Eitt beinhöfuð með beinplötu og brjóski. d er fjarlægð frá beinendanum. */
  const endi = (g: (d: number) => number, m: number, f: number) => <>
    <Lag x0={L} x1={0} n={130} inn={() => 0} ut={(u) => bein(g, m, X(u, L, 0)) - 0.02} efni={be} lykill={lyk} />
    <Lag x0={1.7} x1={0} n={90} inn={(u) => g(Math.max(0, X(u, 1.7, 0) - 0.07 - 0.26 * D.current)) } ut={(u) => bein(g, m, X(u, 1.7, 0))} efni={pl} lykill={lyk} />
    <Lag x0={1.25} x1={-0.44} n={120} m={110} inn={(u) => (X(u, 1.25, -0.44) > 0 ? bein(g, m, X(u, 1.25, -0.44)) : 0)} ut={(u, k) => { const d = X(u, 1.25, -0.44), t = thykk(k, f) * mjuk(1.25, 0.8, d); return Math.max(d > 0 ? bein(g, m, d) : 0, g(d + t) - sprunga(d, k) * mjuk(1.25, 0.9, d)) }} efni={br} lykill={lyk} />
  </>
  const poki = (x: number) => 2.14 + 0.36 * Math.sin(Math.PI * Math.min(1, Math.max(0, (x + 2.1) / 4.2))) + 0.34 * O.current * Math.exp(-(((Math.abs(x) - 0.85) / 0.5) ** 2)), tykkt = (x: number) => (0.08 + 0.1 * H.current) * (1 + 0.2 * H.current * Math.sin(x * 13)), lh = () => O.current * 3 + H.current * 5
  /** Staður í liðbilinu. Bilið er þrengst í miðjunni og víðast við jaðrana. */
  const bilX = (r: number, i: number) => { const v = 0.5 * Math.pow(Math.min(1, Math.abs(r) / 2.2), 2.4); return -TH * (1 - C.current) + (slembi(i, 40) - 0.5) * (0.06 + 1.6 * v) }
  return <group position={sima ? [0.1, 0.85, 0] : [0.75, 0.3, 0]} rotation={[0.05, -0.16, 0]} scale={sima ? 0.44 : 0.86}>
    <group rotation={[0, 0, -Math.PI / 2]}>
      <group position={[XF, 0, 0]} scale={[-1, 1, 1]}>{endi(kula, 0.62, 0)}</group>
      <group ref={nedri}><group position={[XS, 0, 0]}>{endi(flot, 0.34, 1.4)}</group></group>
      <Lag x0={-2.1} x1={2.1} n={70} inn={(u) => poki(X(u, -2.1, 2.1)) - tykkt(X(u, -2.1, 2.1))} ut={(u) => poki(X(u, -2.1, 2.1))} efni={hi} lykill={lh} />
      <Lag x0={-2.3} x1={2.3} n={70} inn={(u) => poki(X(u, -2.3, 2.3))} ut={(u) => poki(X(u, -2.3, 2.3)) + 0.16} efni={po} lykill={lh} />
      {/* Blöðrur í beininu undir liðfletinum */}
      <Blodrur n={BL.length} e={va} f={(i, _t, o) => { const [x, y, r] = BL[i], k = B.current; o.position.set(x + (x > 0 ? -2 * TH * (1 - C.current) : 0), y, -0.02); o.scale.set(Math.max(0.001, (r / 0.24) * k), Math.max(0.001, (r / 0.24) * 1.15 * k), Math.max(0.001, (r / 0.24) * 0.5 * k)) }} />
      {/* Vatn þrýstist út úr brjóskinu undir álagi og sogast inn aftur */}
      <Agnir n={120} litur="#bfe8ff" ljos={0.6} r={0.03} f={(i, t, o) => { if (slembi(i, 1) > Math.min(1, C.current * 1.2)) return false; const e = i % 2 ? 1 : -1, r = (slembi(i, 2) - 0.5) * 3.4, g = e < 0 ? kula : flot, q = 0.5 - 0.5 * Math.cos(t * 1.3), d0 = (() => { for (let d = 0; d < 1.4; d += 0.04) if (g(d) > Math.abs(r)) return d; return 1.3 })(), ut = 0.06 + slembi(i, 3) * TH * C.current; o.position.set(e * (0.34 + d0 - lerp(ut, TH * C.current + 0.05, q * slembi(i, 4))) + (e > 0 ? -2 * TH * (1 - C.current) : 0), r, 0.06) }} />
      {/* Liðvökvi */}
      <Agnir n={70} litur="#ffe9b0" ljos={0.35} r={0.028} f={(i, t, o) => { const h = i % 2 ? 1 : -1, r = h * lerp(1.1, 2.15, slembi(i, 41)); o.position.set(bilX(r, i) + 0.05 * Math.sin(t + i), r + 0.05 * Math.cos(t * 1.1 + i), 0.05) }} />
      {/* Lausir brjósk- og beinbitar */}
      <Agnir n={11} litur="#a8d0de" ljos={0.12} f={(i, t, o) => { const k = mjuk(slembi(i, 42) * 0.7, slembi(i, 42) * 0.7 + 0.3, F.current), h = i % 2 ? 1 : -1, r = h * lerp(1.75, 2.2, slembi(i, 43)); if (k < 0.03) return false; o.position.set(bilX(r, i + 60) + 0.07 * Math.sin(t * 0.7 + i), r, 0.14); o.rotation.set(i, t * 0.2 + i, i * 2); o.scale.set(k * 1.3, k * 0.7, k) }}><dodecahedronGeometry args={[0.1, 0]} /></Agnir>
    </group>
    <Merki position={a.na === 1 ? [2.35, 0.75, 0.3] : [0.5, 0.05, 0.4]} hlid={sima ? (a.na === 1 ? -60 : -110) : 70} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} />
    <Merki position={[0, 3.2, 0.3]} texti="Lærleggur" flokkur="daufur" /><Merki position={[0, -3.2, 0.3]} texti="Sköflungur" flokkur="daufur" />{!sima && <Merki position={[-2.4, 0.2, 0.2]} hlid={-50} texti="Liðpoki" flokkur="lina daufur" />}
    {a.bl > 0.5 && <Merki position={[-0.75, 0.62, 0.3]} hlid={-90} texti="Blaðra í beini" flokkur="lina" />}
  </group>
}

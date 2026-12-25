import { useMemo, type RefObject } from 'react'
import { useThree } from '@react-three/fiber'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { Blodrur, Kjarni, lerp, type P3, Skurdur } from './sameiginlegt/grunnur'
import { FYRRI, SEINNI, Skel } from './sameiginlegt/taugaendi'

const SER = '#ffc24a', NOR = '#7fd4ff', LYF = '#8ee06a', BREMSA = '#ff5a5a', HR = 0.13

/* ---------- Bremsan á taugaendanum ---------- */
/** Tveir bremsuviðtakar á jaðri taugaendans þar sem hann er skorinn. */
const BR: P3[] = [[-1.92, 0.8, 0.86], [1.92, 0.8, 0.86]]
/** heima: taugin losar sjálf noradrenalínið sem kveikir á bremsunni. Annars kemur það frá nágrannanum. */
function Endi({ x, litur, a, b, k, L, heima }: { x: number; litur: string; a: string; b: string; k: number; L: RefObject<number>; heima?: boolean }) {
  const g = useNet('mark-sumatriptan'), vi = useVef({ a: '#c96a6a', b: '#6a2430', tid: 2.4, hryf: 0.03 }), eb = useVef({ a: litur, b: '#4a3a30', tid: 3, hryf: 0.02, gljai: 0.5 }), ev = useVef({ a: '#a884d8', b: '#4c3470', tid: 3, hryf: 0.02 })
  const w = (t: number) => (t * HR + k * 0.31) % 1, heim = (i: number): P3 => i < 6 ? [-1.3 + i * 0.52, 0.85, -0.3 + 0.3 * slembi(i, k + 1020)] : [(slembi(i, k + 1021) - 0.5) * 2.2, 1.35 + slembi(i, k + 1022), -0.5 + 0.4 * slembi(i, k + 1023)]
  /** Hve margar blöðrur tæmast í hverju boði: tvær með bremsu, allar sex án hennar. */
  const fer = (i: number) => Math.min(1, Math.max(0, lerp(2, 6, L.current) - i))
  return <group position={[x, 0, 0]}>
    <Skel pk={FYRRI} a={a} b={b} /><Skel pk={SEINNI} a="#8d86a8" b="#3f3a5e" /><Kjarni p={[-0.5, -2.05, -0.8]} r={0.6} />
    {BR.map((p, i) => <group key={i} position={p} rotation={[0, 0, i ? 1.05 : -1.05]}><mesh geometry={g.mark} material={vi} scale={0.3} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#f0b0b0" scale={0.3} /></group>)}
    {[-1.5, -0.75, 0, 0.75, 1.5].map((q) => <mesh key={q} position={[q, -0.66 - 0.05 * Math.abs(q), 0.2]} material={ev} raycast={() => null}><capsuleGeometry args={[0.12, 0.2, 12, 20]} /></mesh>)}
    {/* Bremsuboð frá viðtakanum að blöðrunum */}
    <Agnir n={36} litur={BREMSA} ljos={0.9} r={0.055} f={(i, t, o) => { if (slembi(i, k + 1024) > 1 - L.current) return false; const u = (slembi(i, k + 1025) + t * 0.28) % 1, p = BR[i % 2]; o.position.set(lerp(p[0] * 0.9, (slembi(i, k + 1026) - 0.5) * 2.4, u), lerp(p[1] + 0.1, 0.75 + slembi(i, k + 1027) * 0.5, u) + 0.25 * Math.sin(Math.PI * u), lerp(0.6, 0.1, u)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* Noradrenalín eða lyf í bremsunni */}
    <Agnir n={2} litur={NOR} ljos={0.7} r={0.13} f={(i, t, o) => { const s = 1 - L.current; if (s < 0.05) return false; const p = BR[i]; o.position.set(p[0] * 1.1, p[1] - 0.22 + 0.02 * Math.sin(t * 3 + i), p[2] + 0.2); o.scale.setScalar(s) }} />
    <Agnir n={2} litur={LYF} ljos={0.6} f={(i, t, o) => { if (L.current < 0.05) return false; const p = BR[i]; o.position.set(p[0] * 1.1, p[1] - 0.22, p[2] + 0.24); o.rotation.set(0.4, t * 0.5 + i, 0); o.scale.setScalar(1.6 * L.current) }}><octahedronGeometry args={[0.12, 0]} /></Agnir>
    <Blodrur n={12} e={eb} f={(i, t, o) => { const h = heim(i), u = w(t), s = i < 6 ? fer(i) : 0, q = s * mjuk(0.28, 0.39, u); o.position.set(h[0] + 0.03 * Math.sin(t * 1.4 + i), lerp(h[1], 0.48, q) + 0.03 * Math.cos(t * 1.1 + i), h[2] + q * 0.2); o.scale.setScalar(Math.max(0.001, 0.66 * (1 - s * (mjuk(0.39, 0.45, u) - mjuk(0.8, 0.97, u))))) }} />
    <Agnir n={72} litur={litur} ljos={0.6} r={0.07} f={(i, t, o) => { const u = w(t), j = i % 6; if (u < 0.4 || slembi(i, k + 1028) > fer(j)) return false; const h = heim(j), m = mjuk(0.41, 0.54, u); o.position.set(lerp(h[0], (slembi(i, k + 1029) - 0.5) * 3.7, m) + 0.05 * Math.sin(t * 4 + i), lerp(0.3, -0.12 - 0.32 * slembi(i, k + 1030), m) + 0.04 * Math.sin(t * 5 + i * 2), 0.4 + 0.25 * slembi(i, k + 1031)); o.scale.setScalar(Math.min(1, (u - 0.4) * 30, (0.92 - u) * 9)) }} />
    {!heima && <Agnir n={9} litur={NOR} ljos={0.6} r={0.075} f={(i, t, o) => { const u = (i / 9 + t * 0.07) % 1; o.position.set(lerp(-3.6, -2.15, u) + 0.1 * Math.sin(t + i), lerp(-0.2 + slembi(i, 1032) * 0.7, 0.62, u), 1.05); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />}
    <Agnir n={34} litur="#fff3b0" ljos={1.2} f={(i, t, o) => { const u = w(t), q = (u - 0.56 - 0.1 * slembi(i, k + 1033)) / 0.33; if (q < 0 || q > 1 || slembi(i, k + 1034) > lerp(0.2, 0.95, L.current)) return false; const y = -1.1 - q * 4.6, h = slembi(i, k + 1035) * 6.283, r = (y < -3.6 ? 0.34 : 0.34 + (y + 3.6) * 0.5) * Math.sqrt(slembi(i, k + 1036)); o.position.set(Math.cos(h) * r, y, Math.sin(h) * r * 0.6 + 0.1); o.scale.setScalar(0.6 * Math.min(1, q * 8)) }}><sphereGeometry args={[0.1, 14, 10]} /></Agnir>
  </group>
}
export function Bremsan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7)
  return <group position={sima ? [0, 1.35, 0] : [0.85, 0.15, 0]} scale={sima ? 0.42 : 0.72}>
    <Endi x={-2.95} litur={NOR} a="#5f8fb4" b="#294a6c" k={0} L={L} heima /><Endi x={2.95} litur={SER} a="#b88a4a" b="#6a4520" k={20} L={L} />
    <Merki position={[-2.95, 3.5, 0.3]} texti="Noradrenalíntaug" flokkur="daufur" /><Merki position={[2.95, 3.5, 0.3]} texti="Serótóníntaug" flokkur="daufur" />
    <Merki position={[-2.95 + BR[1][0], BR[1][1], 1]} hlid={sima ? 14 : 24} texti={lyf ? 'Bremsan er af' : 'Bremsa'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[-2.95, -3.3, 0.8]} texti={lyf ? 'Meira losnar' : 'Lítið losnar'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Fjórir serótónínviðtakar: einn opinn, þrír lokaðir ---------- */
const VX = [-4.35, -1.45, 1.45, 4.35], HEITI = ['Skap', 'Matarlyst', 'Svefn og kynlíf', 'Ógleði'], BOD = ['#ffe9a0', '#ffb070', '#ff8fc0', '#a0e0a0']
export function Vidtakar({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), gp = useNet('mark-sumatriptan'), jo = useNet('mark-ondansetron')
  const e1 = useVef({ a: '#5fa8c8', b: '#22536e', tid: 2.4, hryf: 0.03 }), e2 = useVef({ a: '#9a86c8', b: '#43306e', tid: 2.4, hryf: 0.03 }), e3 = useVef({ a: '#c08a5a', b: '#5f3a1e', tid: 2.4, hryf: 0.03 })
  const st = useMemo(() => { const u: P3[] = []; for (let x = -7.4; x <= 7.4; x += 0.3) for (let z = -2; z <= 0.01; z += 0.3) if (VX.every((v) => Math.abs(x - v) > 0.95 || z < -0.9)) u.push([x + (slembi(u.length) - 0.5) * 0.07, 0.05 * Math.sin(x), z]); return u }, []), n = st.length
  const opid = (i: number) => i ? 1 - L.current : 1
  return <group position={sima ? [0, 1.5, 0] : [0.85, 0.25, 0]} scale={sima ? 0.38 : 0.68}>
    <Agnir n={n * 2} litur="#b08a68" ljos={0.03} f={(i, t, o) => { const p = st[i % n]; o.position.set(p[0], p[1] + (i < n ? 0.85 : -0.85) + 0.02 * Math.sin(t + i), p[2]) }}><sphereGeometry args={[0.17, 14, 10]} /></Agnir>
    <Agnir n={n * 2} litur="#7d5c40" ljos={0.02} f={(i, _t, o) => { const p = st[i % n]; o.position.set(p[0], p[1] + (i < n ? 0.42 : -0.42), p[2]) }}><cylinderGeometry args={[0.035, 0.035, 0.78, 6]} /></Agnir>
    {VX.slice(0, 3).map((x, i) => <group key={x} position={[x, 0, 0]}><mesh geometry={gp.mark} material={i ? e2 : e1} scale={0.85} raycast={() => null} /><Skurdur g={gp.mark_flotur} litur={i ? '#cfc4ea' : '#bfe4f4'} scale={0.85} /></group>)}
    <group position={[VX[3], 0.55, 0]}><mesh geometry={jo.mark} material={e3} scale={0.55} raycast={() => null} /><Skurdur g={jo.mark_flotur} litur="#e2c09c" scale={0.55} /></group>
    {/* Serótónín: situr í opnum viðtökum, hin fljóta frá */}
    <Agnir n={44} litur={SER} ljos={0.65} r={0.12} f={(i, t, o) => { if (i < 4) { const s = opid(i); if (s < 0.05) return false; o.position.set(VX[i], i === 3 ? 1.5 : 0.75, 0.75); o.scale.setScalar(1.25 * s); return } const u = (slembi(i, 1040) + t * 0.03) % 1; o.position.set(-7.4 + u * 14.8, 2.5 + slembi(i, 1041) * 1.9 + 0.2 * Math.sin(t + i), 0.2 + 0.6 * slembi(i, 1042)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    {lyf && <Agnir n={12} litur={LYF} ljos={0.6} f={(i, t, o) => { if (i < 3) { o.position.set(VX[i + 1], lerp(3, i === 2 ? 1.5 : 0.75, L.current), 0.8); o.scale.setScalar(1.8 * L.current) } else { o.position.set(-6 + slembi(i, 1043) * 12 + 0.2 * Math.sin(t * 0.7 + i), 2.2 + slembi(i, 1044) * 1.8, 0.4); o.scale.setScalar(1.2 * L.current) } o.rotation.set(0.4, t * 0.5 + i, 0) }}><octahedronGeometry args={[0.14, 0]} /></Agnir>}
    {/* Boð inn í frumuna */}
    <Agnir n={96} litur="#fff" ljos={0.7} r={0.08} lita={(i, o) => { o.set(BOD[i % 4]) }} f={(i, t, o) => { const k = i % 4; if (slembi(i, 1045) > opid(k)) return false; const u = (slembi(i, 1046) + t * 0.22) % 1; o.position.set(VX[k] + (slembi(i, 1047) - 0.5) * (0.4 + 1.5 * u), lerp(-1.4, -3.3, u), 0.3); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    {VX.map((x, i) => <Merki key={x} position={[x, -3.75, 0.4]} texti={(sima ? ['Skap', 'Lyst', 'Svefn', 'Ógleði'] : HEITI)[i]} flokkur={!i ? 'fremst' : lyf ? 'daufur' : ''} />)}
  </group>
}

/* ---------- Hve margir ná bata, viku fyrir viku ---------- */
const VIKA = [0, 1, 2, 4, 6], MIR = [0, 3.4, 13, 33.1, 43.4], SSRI = [0, 1.6, 7.8, 25.1, 37.5]
const milli = (Y: number[], v: number) => { let i = 0; while (i < 3 && v > VIKA[i + 1]) i++; return lerp(Y[i], Y[i + 1], (v - VIKA[i]) / (VIKA[i + 1] - VIKA[i])) }
export function Batagraf({ gildi: v }: Hlutaeigindi) {
  const X = (w: number) => 30 + w * 49, Y = (y: number) => 112 - y * 1.95
  return <svg viewBox="0 0 340 140" className="ferilgraf" role="img" aria-label="Bati eftir viku 1, 2, 4 og 6: mirtazapín 3, 13, 33 og 43 af 100, SSRI-lyf 2, 8, 25 og 38 af 100">
    <path className="as" d="M30 14V112H330" />{[20, 40].map((q) => <g key={q}><path d={`M30 ${Y(q)}H330`} stroke="#fff" strokeOpacity=".1" /><text x="24" y={Y(q) + 4} textAnchor="end">{q}</text></g>)}
    {([[SSRI, '#8fb8ff'], [MIR, LYF]] as const).map(([q, c]) => <g key={c}><path d={VIKA.map((w, i) => `${i ? 'L' : 'M'}${X(w)},${Y(q[i])}`).join('')} fill="none" stroke={c} strokeWidth="3" />{VIKA.slice(1).map((w, i) => <circle key={w} cx={X(w)} cy={Y(q[i + 1])} r="3" fill={c} />)}<circle cx={X(v)} cy={Y(milli([...q], v))} r="6" fill={c} stroke="#120a14" strokeWidth="2" /></g>)}
    <text x="168" y="34" textAnchor="end" style={{ fill: LYF }}>Mirtazapín</text><text x="262" y="86" style={{ fill: '#8fb8ff' }}>SSRI-lyf</text><text x="30" y="132">Byrjun</text><text x="326" y="132" textAnchor="end">6 vikur</text>
  </svg>
}

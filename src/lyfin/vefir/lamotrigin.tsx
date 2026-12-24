import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { grein, type P3, lerp, Skurdur } from './sameiginlegt/grunnur'

const NA = '#6fb7ff', BOD = '#fff3b0', LYF = '#ff8fa8'

/* ---------- Boðbylgjur eftir taugahimnu með natríumgöngum ---------- */
const XK = [-4.6, -2.3, 0, 2.3, 4.6], HRING = 10, FYRSTA = 0.7, BIL = 0.66, FJB = 11, HR = 9, X0 = -7.5
/** Hve langt boð k kemst með lyfi. */
const NAR = [99, 99, 1.4, -2, -3.6], naer = (k: number, lyf: boolean) => lyf ? NAR[k] ?? -4.2 : 99
/** Síðasta boð sem kom að stað x og tíminn síðan. */
const sidasta = (T: number, x: number): [number, number] => { const s = T - FYRSTA - (x - X0) / HR, k = Math.floor(s / BIL); return s < 0 ? [-1, 9] : k >= FJB ? [FJB - 1, s - (FJB - 1) * BIL] : [k, s - k * BIL] }
export function Natriumbylgjur({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf ? 1 : 0), L = useMjukt(lyf ? 1 : 0, 0.5), g = useNet('mark-lamotrigin'), [stig, setStig] = useState(0), sidast = useRef(0)
  const e = useVef({ a: '#7f86d0', b: '#363c86', tid: 2.4, hryf: 0.03 })
  const st = useMemo(() => { const u: P3[] = []; for (let x = -7.4; x <= 7.4; x += 0.3) for (let z = -2.4; z <= 0.01; z += 0.3) if (z < -0.95 || XK.every((k) => Math.abs(x - k) > 0.78)) u.push([x + (slembi(u.length) - 0.5) * 0.06, 0, z]); return u }, []), n = st.length
  const s = () => T.current % HRING, stifla = () => L.current * mjuk(1.7, 3, s()) * (1 - mjuk(8.6, 9.6, s()))
  useFrame(() => { const q = s(), m = !lyf ? (q < 8.4 ? 0 : 1) : q < 2.2 ? 2 : q < 8.6 ? 3 : 1; if (m !== sidast.current) { sidast.current = m; setStig(m) } })
  return <group position={sima ? [0, 1.5, 0] : [0.9, 0.2, 0]} scale={sima ? 0.52 : 0.84}>
    <Agnir n={n * 2} litur="#a87f58" ljos={0.03} f={(i, t, o) => { const p = st[i % n]; o.position.set(p[0], (i < n ? 0.4 : -0.4) + 0.025 * Math.sin(t + i), p[2]) }}><sphereGeometry args={[0.16, 14, 10]} /></Agnir>
    <Agnir n={n * 2} litur="#7d5c40" ljos={0.02} f={(i, _t, o) => { const p = st[i % n]; o.position.set(p[0], i < n ? 0.18 : -0.18, p[2]) }}><cylinderGeometry args={[0.032, 0.032, 0.34, 6]} /></Agnir>
    {XK.map((x) => <group key={x} position={[x, 0, -0.1]} scale={0.24}><mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#a9b0ea" /></group>)}
    {/* Natríum bíður fyrir utan */}
    <Agnir n={70} litur={NA} ljos={0.4} r={0.075} f={(i, t, o) => { o.position.set((slembi(i, 830) - 0.5) * 14 + 0.15 * Math.sin(t + i), 1.15 + slembi(i, 831) * 1.8 + 0.1 * Math.cos(t * 1.3 + i), -1.2 + slembi(i, 832) * 1.5) }} />
    {/* Natríum streymir inn þegar bylgjan kemur að göngunum */}
    <Agnir n={XK.length * 18} litur={NA} ljos={0.7} r={0.075} f={(i, _t, o) => { const x = XK[i % 5], [k, d] = sidasta(s(), x); if (k < 0 || x > naer(k, lyf)) return false; const u = (d - slembi(i, 833) * 0.22) / 0.42; if (u < 0 || u > 1) return false; const y = lerp(1.35, -1.7, u), b = mjuk(0.45, 1.5, Math.abs(y)); o.position.set(x + (slembi(i, 834) - 0.5) * (0.1 + 1.5 * b), y, 0.12 + 0.3 * b * slembi(i, 835)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* Boðið ferðast innan í tauginni */}
    <Agnir n={FJB * 26} litur={BOD} ljos={1.1} r={0.06} f={(i, _t, o) => { const k = Math.floor(i / 26), x = X0 + (s() - FYRSTA - k * BIL) * HR + (slembi(i, 836) - 0.5) * 1.1, e2 = naer(k, lyf); if (x < X0 || x > 7.5 || x > e2 + 0.6) return false; o.position.set(x, -1.15 - slembi(i, 837) * 1.1, -1.4 + slembi(i, 838) * 1.6); o.scale.setScalar(Math.min(1, (e2 + 0.6 - x) * 1.4)) }} />
    {/* Lyfið sest í göngin þegar þau hafa verið notuð */}
    {lyf && <Agnir n={5 + 16} litur={LYF} ljos={0.6} f={(i, t, o) => { if (i < 5) { const f = stifla(); if (f < 0.02) return false; o.position.set(XK[i], lerp(-1.6, -0.12, f), 0.14); o.scale.setScalar(1.25 * Math.min(1, f * 4)) } else { o.position.set((slembi(i, 839) - 0.5) * 12 + 0.3 * Math.sin(t * 0.7 + i), -2.6 - slembi(i, 840) * 0.7 + 0.12 * Math.cos(t + i), -0.4 + slembi(i, 841) * 0.6); o.scale.setScalar(0.85 * L.current) } o.rotation.set(t * 0.5 + i, i, 0) }}><octahedronGeometry args={[0.12, 0]} /></Agnir>}
    <Merki position={[0, 2.75, 0.3]} texti={['Boðin koma hvert á eftir öðru', 'Hvíld', 'Fyrstu boðin sleppa í gegn', 'Göngin eru stífluð'][stig]} flokkur="fremst" />
    <Merki position={[-3.3, 1.75, 0.3]} texti="Utan við taugina" flokkur="daufur" />
    <Merki position={[2.4, -2.1, 0.3]} texti="Inni í tauginni" flokkur="daufur" />
  </group>
}

/** Himnuspenna á tíma: hvert boð er einn toppur. Með lyfi þagnar hrinan eftir nokkur boð. */
export function Skothrina() {
  const toppur = (s: number) => s < 0 || s > 1 ? 0 : s < 0.22 ? mjuk(0, 0.22, s) : (1 - mjuk(0.22, 0.6, s)) - 0.12 * Math.sin(Math.PI * Math.min(1, Math.max(0, (s - 0.5) / 0.5)))
  const lina = (fj: number, y0: number, had: (k: number) => number) => Array.from({ length: 700 }, (_, i) => { const x = (i / 699) * 13; let v = 0; for (let k = 0; k < fj; k++) v += toppur((x - 0.6 - k) / 0.8) * had(k); return `${i ? 'L' : 'M'}${(14 + (x / 13) * 312).toFixed(1)} ${(y0 - v * 34).toFixed(1)}` }).join('')
  return <svg viewBox="0 0 340 130" className="ferilgraf" role="img" aria-label="Án lyfs skýtur taugin tólf boðum í röð. Með lyfi koma þrjú boð og svo þögn.">
    <path d={lina(12, 56, () => 1)} fill="none" stroke={BOD} strokeWidth="2.2" /><path d={lina(4, 114, (k) => [1, 1, 0.72, 0.22][k])} fill="none" stroke={LYF} strokeWidth="2.2" />
    <text x={14} y={13} style={{ fill: BOD }}>Án lyfs</text><text x={326} y={106} textAnchor="end" style={{ fill: LYF }}>Með lyfi</text>
  </svg>
}

/* ---------- Flogahrina breiðist út um net taugafruma ---------- */
const NET: P3[] = Array.from({ length: 28 }, (_, i) => { const d = i % 7, r = Math.floor(i / 7); return [(d - 3) * 1.42 + (r % 2 ? 0.55 : -0.2) + (slembi(i, 842) - 0.5) * 0.7, (r - 1.5) * 1.55 + (slembi(i, 843) - 0.5) * 0.75, (slembi(i, 844) - 0.5) * 2.2] as P3 })
const UPP = NET[8], FJARL = NET.map((p) => Math.hypot(p[0] - UPP[0], (p[1] - UPP[1]) * 1.1)), TAKT = 1.15, HRI = 13 // hægur taktur og dauf birta: síðan má ekki blikka hjá fólki með ljósnæm flog
const TENGI = NET.flatMap((p, i) => NET.map((q, j) => [i, j, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])] as const).filter(([a, b]) => b !== a).sort((a, b) => a[2] - b[2]).slice(0, 3)).filter(([a, b], k, u) => !u.slice(0, k).some(([c, d]) => (c === a && d === b) || (c === b && d === a)))
export function Stormur({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf ? 1 : 0), [stig, setStig] = useState(0), sidast = useRef(0), e = useVef({ a: '#8c7ac0', b: '#3d2f70', tid: 2.6, hryf: 0.05, gljai: 0.4 }), es = useVef({ a: '#8c7ac0', b: '#3d2f70', tid: 2.4, hryf: 0.02 })
  const { ferlar, thraedir, bolur } = useMemo(() => {
    const ferlar = TENGI.map(([a, b], k) => { const p = new THREE.Vector3(...NET[a]), q = new THREE.Vector3(...NET[b]), m = p.clone().lerp(q, 0.5); m.x += (slembi(k, 845) - 0.5) * 0.9; m.y += (slembi(k, 846) - 0.5) * 0.9; m.z += (slembi(k, 847) - 0.5) * 0.6; return new THREE.QuadraticBezierCurve3(p, m, q) })
    // Griplur og sími þykkna við frumubolinn
    const thraedir = ferlar.map((c) => { const N = 44, M = 12, g = new THREE.TubeGeometry(c, N, 1, M), a = g.attributes.position, q = new THREE.Vector3(), w = new THREE.Vector3(); for (let i = 0; i <= N; i++) { c.getPointAt(i / N, q); const u = Math.abs(i / N - 0.5) * 2, r = 0.035 + 0.2 * u ** 7; for (let j = 0; j <= M; j++) { const h = i * (M + 1) + j; w.fromBufferAttribute(a, h).sub(q).multiplyScalar(r).add(q); a.setXYZ(h, w.x, w.y, w.z) } } g.computeVertexNormals(); return g })
    // Stuttar griplur sem enda út í loftið, og bolir sem eru ekki alveg kringlóttir
    const lausar = NET.flatMap((p, i) => Array.from({ length: 4 }, (_, k) => { const h = (k + slembi(i * 4 + k, 850) * 0.8) * 1.57, l = 0.55 + 0.35 * slembi(i * 4 + k, 851), z = (slembi(i * 4 + k, 852) - 0.5) * 0.7, x = Math.cos(h), y = Math.sin(h); return grein([[p[0] + x * 0.15, p[1] + y * 0.15, p[2]], [p[0] + x * l * 0.6 - y * 0.08, p[1] + y * l * 0.6 + x * 0.08, p[2] + z * 0.5], [p[0] + x * l + y * 0.05, p[1] + y * l - x * 0.05, p[2] + z]], 0.15, 0.02, 0.6) }))
    const bolur = new THREE.SphereGeometry(0.3, 40, 30), a = bolur.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), f = 1 + 0.12 * Math.sin(x * 7 + 1) * Math.cos(y * 6) + 0.08 * Math.sin(z * 8); a.setXYZ(i, x * f * 1.08, y * f * 0.95, z * f) } bolur.computeVertexNormals()
    return { ferlar, thraedir: [...thraedir, ...lausar], bolur }
  }, [])
  const s = () => T.current % HRI
  /** Hve langt hrinan nær frá upptökunum. */
  const radius = () => { const q = s(); return lyf ? 2.1 * mjuk(1, 2.4, q) * (1 - mjuk(3.6, 6, q)) : 11 * mjuk(1, 7, q) * (1 - mjuk(10.6, 11.6, q)) }
  /** Birta frumu i, frá 0 upp í 1. Í hrinunni skjóta þær í takt, annars stöku sinnum. */
  const birta = (i: number) => { const q = s(), inni = FJARL[i] < radius(), f = inni ? ((q - FJARL[i] * 0.03) / TAKT) % 1 : ((T.current + slembi(i, 848) * 9) / (4 + slembi(i, 849) * 5)) % 1 * 9; return f < 0 ? 0 : Math.min(1, f * 5) * Math.exp(-f * (inni ? 1.6 : 4)) }
  useFrame(() => { const q = s(), r = radius(), m = r < 0.4 ? (lyf && q > 5 ? 2 : 0) : lyf ? 1 : r > 6 ? 4 : 3; if (m !== sidast.current) { sidast.current = m; setStig(m) } })
  return <group position={sima ? [0, 1.5, 0] : [0.95, 0.35, 0]} scale={sima ? 0.6 : 0.88}>
    {NET.map((p, i) => <mesh key={i} geometry={bolur} material={e} position={p} rotation={[i, i * 2, i * 3]} raycast={() => null} />)}{thraedir.map((q, i) => <mesh key={i} geometry={q} material={es} raycast={() => null} />)}
    <Agnir n={NET.length} litur="#d8b850" ljos={0.12} f={(i, _t, o) => { const b = birta(i); if (b < 0.06) return false; o.position.set(...NET[i]); o.scale.setScalar(0.9 + 0.32 * b); if (b < 0.35) o.scale.setScalar(0.9 * b / 0.35) }}><sphereGeometry args={[0.32, 32, 24]} /></Agnir>
    {/* Boð eftir þráðunum út frá frumum sem skjóta */}
    <Agnir n={TENGI.length * 4} litur={BOD} ljos={1.1} r={0.055} f={(i, _t, o) => { const k = i % TENGI.length, [a, b] = TENGI[k], h = Math.floor(i / TENGI.length), ut = h % 2 === 0, m = ut ? a : b, inni = FJARL[m] < radius(); if (!inni && h > 1) return false; const f = inni ? ((s() - FJARL[m] * 0.03) / TAKT) % 1 : ((T.current + slembi(m, 848) * 9) / (4 + slembi(m, 849) * 5)) % 1 * 9, u = f - (h > 1 ? 0.12 : 0); if (u < 0.02 || u > 1) return false; ferlar[k].getPoint(ut ? u : 1 - u, o.position); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <Merki position={UPP} hlid={sima ? -40 : -80} texti="Upptök" flokkur="lina" />
    <Merki position={[0.4, 3.2, 0.3]} texti={['Eðlileg boð', 'Hrinan kemst ekki lengra', 'Hrinan er dáin út', 'Hrinan breiðist út', 'Allt netið skýtur í takt'][stig]} flokkur="fremst" />
  </group>
}

import { useMemo, useRef, type ReactNode, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useVef } from '../../../sjukdomar/Senur'
import { Agnir } from '../../../svid/Agnir'
import { slembi } from '../../../svid/Leiksvid'
import { Merki } from '../../../svid/Merki'
import { lerp, type P2, type P3 } from './grunnur'

/* ---------- Hnúi með liðagigt, skorinn langsum ---------- */
/** Punktar eru [x, r]: x eftir fingrinum, r frá miðlínu. Allt er snúningsbolur um x-ásinn sem er opinn að framan. */
const SN = 40
type Lina = (n: number) => P2[]
const lina = (q: P2[]): Lina => (n) => new THREE.CatmullRomCurve3(q.map(([x, r]) => new THREE.Vector3(x, r, 0)), false, 'centripetal').getPoints(n - 1).map((v) => [v.x, Math.max(0, v.y)])
/** Bolur milli tveggja lína. Fyrsta ástandið er grunnlögun og hin eru formhvörf. holt: innri línan er líka veggur. */
function bolur(ast: [P2[], P2[]][], holt = true) {
  const n = ast[0][0].length, ix: number[] = [], net = (o: number, m: number, v: boolean) => { for (let j = 0; j < m; j++) for (let i = 0; i < n - 1; i++) { const a = o + j * n + i, b = a + 1, c = a + n, d = c + 1; if (v) ix.push(a, c, b, b, c, d); else ix.push(a, b, c, b, d, c) } }
  const bua = ([ut, inn]: [P2[], P2[]]) => { const p: number[] = [], pt = ([x, r]: P2, a: number) => p.push(x, Math.cos(a) * r, -Math.sin(a) * r)
    for (const l of holt ? [ut, inn] : [ut]) for (let j = 0; j <= SN; j++) for (const q of l) pt(q, (j / SN) * Math.PI)
    for (const a of [0, Math.PI]) for (const l of [ut, inn]) for (const q of l) pt(q, a)
    return p }
  let o = 0; for (let k = 0; k < (holt ? 2 : 1); k++) { net(o, SN, k === 1); o += n * (SN + 1) } net(o, 1, true); net(o + 2 * n, 1, false)
  const gera = (a: [P2[], P2[]]) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(bua(a), 3)); g.setIndex(ix); g.computeVertexNormals(); return g }
  const g = gera(ast[0]), h = ast.slice(1).map(gera); g.morphAttributes.position = h.map((q) => q.attributes.position); g.morphAttributes.normal = h.map((q) => q.attributes.normal); return g
}
/** Lagið utan á línu, t er þykktin eftir lengdinni. */
const lag = (l: P2[], t: (u: number) => number, s: number): P2[] => l.map(([x, r], i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], dx = b[0] - a[0], dr = b[1] - a[1], m = Math.hypot(dx, dr) || 1, k = t(i / (l.length - 1)) * s; return [x - (dr / m) * k, Math.max(0, r + (dx / m) * k)] })
const V0: P2[] = [[-8, 0.82], [-4.2, 0.82], [-3.2, 0.88], [-2.5, 1.04], [-2, 1.28], [-1.7, 1.4], [-1.35, 1.42], [-1.02, 1.32], [-0.72, 1.1], [-0.48, 0.78], [-0.35, 0.4], [-0.31, 0]]
const V1: P2[] = [[-8, 0.82], [-4.2, 0.82], [-3.2, 0.87], [-2.5, 1], [-2.05, 1.16], [-1.78, 0.98], [-1.45, 0.86], [-1.12, 0.99], [-0.8, 0.98], [-0.5, 0.73], [-0.36, 0.38], [-0.31, 0]]
const H0: P2[] = [[8, 0.78], [3.6, 0.78], [2.3, 0.84], [1.3, 1.06], [0.6, 1.31], [0.1, 1.4], [-0.17, 1.32], [-0.16, 1.05], [-0.04, 0.78], [0.06, 0.4], [0.1, 0]]
const H1: P2[] = [[8, 0.78], [3.6, 0.78], [2.3, 0.84], [1.3, 1.04], [0.8, 1.14], [0.42, 0.96], [0.14, 0.98], [0, 1.0], [0, 0.76], [0.08, 0.4], [0.1, 0]]
const BRV0: P2[] = [[-1.3, 1.41], [-1.02, 1.32], [-0.72, 1.1], [-0.48, 0.78], [-0.35, 0.4], [-0.31, 0]], BRV1: P2[] = [[-0.86, 1.0], [-0.78, 0.97], [-0.64, 0.87], [-0.48, 0.7], [-0.36, 0.38], [-0.31, 0]]
const BRH0: P2[] = [[-0.12, 1.35], [-0.17, 1.2], [-0.13, 0.98], [-0.04, 0.74], [0.06, 0.4], [0.1, 0]], BRH1: P2[] = [[0, 0.98], [0, 0.94], [0, 0.84], [0.02, 0.68], [0.08, 0.38], [0.1, 0]]
/** Liðpokinn (ytri lína) og liðhimnan innan á honum, róleg og bólgin. */
const NB = 90, XB = (u: number) => -2.15 + u * 3.35, bogi = (u: number) => Math.sin(Math.PI * u) ** 0.8
export const poki = (u: number, b: number) => 1.27 + 0.03 * Math.cos(u * 3) + lerp(0.42, 1.12, b) * bogi(u)
const fylla = lina([[0, 1.24], [0.1, 1.12], [0.2, 0.96], [0.3, 1.02], [0.42, 1.12], [0.5, 1.05], [0.56, 1.02], [0.63, 1.12], [0.72, 1.08], [0.8, 1.02], [0.9, 1.12], [1, 1.24]])(NB)
/** Innri brún liðhimnunnar. Bólgin fyllir hún liðinn og leggst yfir brjóskið. */
export const himna = (u: number, b: number) => lerp(poki(u, 0) - 0.03 - 0.12 * bogi(u) - 0.02 * Math.sin(u * 60) * bogi(u), fylla[Math.round(u * (NB - 1))][1] + 0.035 * Math.sin(u * 47) * bogi(u), b)
/** Staður í liðhimnunni: u eftir lengd, k frá innri brún út að poka, s er +1 ofan við og -1 neðan við. */
export const iHimnu = (u: number, k: number, s: number, b: number, z = 0.1): P3 => [XB(u), s * lerp(himna(u, b), poki(u, b) - 0.06, k), z]
/** Holurnar í jaðri beinsins þar sem liðhimnan nagar það. */
export const HOLUR: P3[] = [[-1.45, 0.98, 0.12], [-1.45, -0.98, 0.12], [0.42, 1.06, 0.12], [0.42, -1.06, 0.12]]

const T_FRUMA = '#8f7ae8', STOR = '#e8a04a', B_FRUMA = '#5fb8d8'
const FR = Array.from({ length: 110 }, (_, i) => ({ u: 0.09 + 0.82 * slembi(i, 1050), k: slembi(i, 1051), s: i % 2 ? 1 : -1, g: i % 5 < 2 ? 0 : i % 5 < 4 ? 1 : 2 }))
/** b: bólga 0 til 1. e: skemmd á brjóski og beini 0 til 1. boð: litur bólguboðanna. */
export function Lidur({ b, e, bod = '#eaff9a', children }: { b: RefObject<number>; e: RefObject<number>; bod?: string; children?: ReactNode }) {
  const be = useVef({ a: '#dccba4', b: '#a5875a', tid: 2, hryf: 0.012, gljai: 0.25, tvihlida: true }), br = useVef({ a: '#a9cfe0', b: '#5f90ad', tid: 1.6, hryf: 0.005, gljai: 0.8, tvihlida: true }), po = useVef({ a: '#bfa595', b: '#7a5d52', tid: 2.4, hryf: 0.02, gljai: 0.3, tvihlida: true }), hi = useVef({ a: '#e0564e', b: '#8a2230', tid: 3, hryf: 0.03, gljai: 0.6, tvihlida: true })
  const R = useRef<THREE.Group>(null), lit = useMemo(() => [new THREE.Color('#d99a8c'), new THREE.Color('#df4f48')], [])
  const g = useMemo(() => {
    const N = 80, mid = (l: P2[], x: number): P2[] => l.map(() => [x, 0]), T = (l: P2[], t: number, s: number) => lag(l, (u) => t * Math.min(1, u * 5 + 0.1), s)
    const v = lina(V0)(N), v1 = lina(V1)(N), h = lina(H0)(N), h1 = lina(H1)(N), a = lina(BRV0)(50), a1 = lina(BRV1)(50), c = lina(BRH0)(50), c1 = lina(BRH1)(50), us = Array.from({ length: NB }, (_, i) => i / (NB - 1)), X = (f: (u: number) => number): P2[] => us.map((u) => [XB(u), f(u)])
    const P = (q: number): [P2[], P2[]] => [X((u) => poki(u, q) + 0.13), X((u) => poki(u, q))], H = (q: number): [P2[], P2[]] => [X((u) => poki(u, q) - 0.004), X((u) => himna(u, q))]
    return { v: bolur([[v, mid(v, -1.6)], [v1, mid(v1, -1.6)]], false), h: bolur([[h, mid(h, 1.6)], [h1, mid(h1, 1.6)]], false), a: bolur([[T(a, 0.14, 1), a], [T(a1, 0.05, 1), a1]]), c: bolur([[T(c, 0.14, -1), c], [T(c1, 0.05, -1), c1]]), p: bolur([P(0), P(1)]), s: bolur([H(0), H(1)]) }
  }, [])
  useFrame(() => { R.current?.children.forEach((m) => { const q = (m as THREE.Mesh).morphTargetInfluences; if (q) q[0] = m.name === 'bolga' ? b.current : e.current }); hi.color.copy(lit[0]).lerp(lit[1], b.current) })
  const holur = useMemo(() => Array.from({ length: 300 }, (_, i): P3 => { const s = i % 2, x = s ? 0.55 + slembi(i, 1052) * 4.6 : -0.75 - slembi(i, 1052) * 4.6, m = s ? (x < 1.3 ? 0.9 : 0.66) : (x > -2.3 ? 0.84 : 0.7); return [x, (slembi(i, 1053) - 0.5) * 2 * m, 0.03 + slembi(i, 1054) * 0.045] }), [])
  const sest = (i: number) => slembi(i, 1055) < 0.14 + 0.9 * b.current
  const flokkur = (q: number, litur: string, r: number) => <Agnir n={FR.length} litur={litur} ljos={0.14} f={(i, t, o) => { const f = FR[i]; if (f.g !== q || !sest(i)) return false; const p = iHimnu(f.u + 0.006 * Math.sin(t * 0.8 + i), 0.12 + 0.76 * f.k, f.s, b.current, 0.07); o.position.set(...p); o.scale.set(r * (1 + 0.06 * Math.sin(t * 2 + i)), r, r * 0.8) }}><sphereGeometry args={[1, 22, 16]} /></Agnir>
  return <group>
    <group ref={R}>
      <mesh args={[g.v, be]} raycast={() => null} /><mesh args={[g.h, be]} raycast={() => null} />
      <mesh args={[g.a, br]} position={[0, 0, 0.012]} raycast={() => null} /><mesh args={[g.c, br]} position={[0, 0, 0.012]} raycast={() => null} />
      <mesh name="bolga" args={[g.p, po]} position={[0, 0, 0.02]} raycast={() => null} /><mesh name="bolga" args={[g.s, hi]} position={[0, 0, 0.03]} raycast={() => null} />
    </group>
    <Agnir n={300} litur="#8a5040" ljos={0.04} f={(i, _t, o) => { const [x, y, r] = holur[i]; o.position.set(x, y, 0.004); o.rotation.z = slembi(i, 1056) * 3; o.scale.set(r * 1.5, r, 0.015) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
    {/* Æðar í liðhimnunni, frumurnar og bólguboðin */}
    <Agnir n={16} litur="#b81c2a" ljos={0.15} f={(i, t, o) => { const q = lerp(0.5, 1.05, b.current) * (1 + 0.05 * Math.sin(t * 4 + i)); o.position.set(...iHimnu(0.16 + ((i >> 1) / 7) * 0.68, 0.72, i % 2 ? 1 : -1, b.current, 0.06)); o.scale.set(q, q, 0.6) }}><torusGeometry args={[0.095, 0.034, 14, 28]} /></Agnir>
    {flokkur(0, T_FRUMA, 0.085)}{flokkur(1, STOR, 0.125)}{flokkur(2, B_FRUMA, 0.09)}
    <Agnir n={110} litur={bod} ljos={0.7} r={0.032} f={(i, t, o) => { if (slembi(i, 1057) > b.current * 1.05 - 0.04) return false; const f = FR[i], u = (slembi(i, 1058) + t * 0.13) % 1, [x, y] = iHimnu(f.u, 0.4 + 0.4 * f.k, f.s, b.current); o.position.set(x + (slembi(i, 1059) - 0.5) * 0.7 * u, y - f.s * u * 0.5, 0.2); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    {/* Beinætur í holunum */}
    <Agnir n={4} litur="#c65aa8" ljos={0.12} f={(i, t, o) => { const k = Math.min(1, e.current * 1.6) * (0.35 + 0.65 * b.current), p = HOLUR[i]; if (k < 0.06) return false; o.position.set(p[0] + 0.04 * Math.sin(t * 0.7 + i), p[1] + 0.02 * Math.sin(t * 1.3 + i), p[2]); o.scale.set(0.3 * k, 0.17 * k * (1 + 0.08 * Math.sin(t * 2 + i)), 0.16 * k) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    {children}
  </group>
}
/** Skemmdin vex hægt á meðan bólgan er mikil og stendur í stað annars. Hún gengur ekki til baka. */
export function useSkemmd(virk: boolean, upphaf = 0.3, hradi = 0.055) {
  const r = useRef(upphaf), s = useRef(virk)
  useFrame((_, dt) => { if (s.current !== virk) { s.current = virk; r.current = upphaf } if (virk) r.current = Math.min(1, r.current + Math.min(dt, 0.05) * hradi) }); return r
}
/** Hnúinn án lyfs og með því. bolga er hve mikil bólga er eftir með lyfinu, frá 0 til 1. */
export function Hnuaskref({ lyf, texti, bolga = 0.4, children }: { lyf: boolean; texti: string; bolga?: number; children?: ReactNode }) {
  const sima = useThree((q) => q.size.width < q.size.height), b = useMjukt(lyf ? bolga : 1, 0.6), e = useSkemmd(!lyf)
  return <group position={sima ? [0, 0.95, 0] : [0.75, 0.1, 0]} rotation={[0.12, -0.18, 0]} scale={sima ? 0.52 : 1.05}>
    <Lidur b={b} e={e} />
    <Merki position={[-3.4, 0, 0.3]} texti="Bein" flokkur="daufur" />
    <Merki position={[sima ? -0.5 : -1.1, lyf ? 1.7 : 2.05, 0.2]} hlid={sima ? -20 : -60} texti={lyf ? texti : 'Bólgin liðhimna'} flokkur="lina fremst" />{children}
  </group>
}

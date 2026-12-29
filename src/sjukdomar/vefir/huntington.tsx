import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi, hreint, mjoslanga } from './sameiginlegt/gluggi'

/** ry: rýrnun heilans. am: styrkur rykkjanna. bh: styrkur ætlaðra hreyfinga. he: hömlun frá rákakjarna. ag: huntingtin í kekkjum. da: hlutfall frumna sem er dáið. le: lengd CAG-kaflans. dp: dópamín. aso og gen: meðferð. */
const STIG = [
  { ry: 0, am: 0, bh: 1, he: 1, ag: 0, da: 0, le: 0.22, dp: 1, aso: 0, gen: 0, merki: 'Rákakjarninn hamlar', nar: 'Heilbrigð fruma' },
  { ry: 0.07, am: 0, bh: 1, he: 0.95, ag: 0.12, da: 0, le: 0.45, dp: 1, aso: 0, gen: 0, merki: 'Hömlunin heldur', nar: 'Lengri CAG-kafli' },
  { ry: 0.3, am: 0.35, bh: 0.9, he: 0.65, ag: 0.5, da: 0.25, le: 0.65, dp: 1, aso: 0, gen: 0, merki: 'Rákakjarninn byrjar að rýrna', nar: 'Kekkir í kjarnanum' },
  { ry: 0.64, am: 1, bh: 0.75, he: 0.3, ag: 0.8, da: 0.55, le: 0.85, dp: 1, aso: 0, gen: 0, merki: 'Hömlunin dofnar', nar: 'Frumur deyja' },
  { ry: 1, am: 0.45, bh: 0.35, he: 0.08, ag: 1, da: 0.85, le: 1, dp: 1, aso: 0, gen: 0, merki: 'Rófukjarninn er þunn rönd', nar: 'Fáar frumur eftir' },
  { ry: 0.64, am: 0.42, bh: 0.75, he: 0.3, ag: 0.8, da: 0.55, le: 0.85, dp: 0.2, aso: 0, gen: 0, merki: 'Færri rykkir, sama rýrnun', nar: 'Minna dópamín' },
  { ry: 0.64, am: 1, bh: 0.75, he: 0.3, ag: 0.45, da: 0.55, le: 0.85, dp: 1, aso: 1, gen: 0, merki: 'Rýrnunin er enn til staðar', nar: 'Minna huntingtin' },
  { ry: 0.64, am: 1, bh: 0.75, he: 0.3, ag: 0.45, da: 0.55, le: 0.85, dp: 1, aso: 0, gen: 1, merki: 'Veiran fer í rákakjarna', nar: 'Minna huntingtin' },
  { ry: 0.64, am: 1, bh: 1.1, he: 0.3, ag: 0.8, da: 0.55, le: 0.85, dp: 1, aso: 0, gen: 0, merki: 'Sama rýrnun', nar: 'Frumurnar breytast ekki' },
]
type P2 = [number, number]
const NU = 1080, HR = 16, TAU = Math.PI * 2, HOML = '#46d8bc', BOD = '#ffb03a', HTT = '#ff4f86'
/** Skorurnar í heilaberkinum: horn í gráðum, dýpt og breidd. Speglaðar yfir á hina hliðina. */
const SKOR = [[77, 0.13, 0.8], [66, 0.25, 1], [55, 0.1, 0.7], [44, 0.29, 1.1], [31, 0.2, 0.9], [21, 0.09, 0.7], [11, 0.22, 1], [-8, 0.18, 1.8], [-23, 0.11, 0.8], [-33, 0.25, 1], [-45, 0.13, 0.8], [-56, 0.27, 1.1], [-67, 0.12, 0.8]].flatMap(([h, d, b]) => [[h, d, b], [180 - h, d, b]]).map(([h, d, b]) => ({ h: (h * Math.PI) / 180, d, b }))
const munur = (a: number, b: number) => Math.abs(((a - b + Math.PI * 3) % TAU) - Math.PI)
const SIN = Array.from({ length: 81 }, (_, j) => Math.sin(((j - 40) / NU) * TAU)), COS = Array.from({ length: 81 }, (_, j) => Math.cos(((j - 40) / NU) * TAU))
/** Útlína heilans í sneiðinni og mörkin á milli barkar og hvíta efnisins. */
function utlina(A: number, r: Float32Array, w: Float32Array) {
  for (let i = 0; i < NU; i++) {
    const h = (i / NU) * TAU, c = Math.cos(h), s = Math.sin(h); let q = 1 / (Math.abs(c / 2.32) ** 2.3 + Math.abs(s / (s > 0 ? 2.06 : 1.78)) ** 2.3) ** (1 / 2.3), d = 0
    for (const k of SKOR) { const m = munur(h, k.h), b = (0.014 + 0.034 * A) * k.b; d += k.d * Math.exp(-((m / b) ** 2)) + 0.03 * Math.exp(-((m / 0.055) ** 2)) }
    q *= (1 - 0.055 * A) * (1 - d) + 0.012 * Math.sin(h * 11 + 1)
    const t = munur(h, Math.PI / 2), n = munur(h, -Math.PI / 2)
    q = lerp(q, 0.98, Math.exp(-((t / (0.018 + 0.04 * A)) ** 2))); q = lerp(q, 0.95, Math.exp(-((n / 0.24) ** 4)))
    r[i] = q
  }
  const t = 0.18 - 0.06 * A
  for (let i = 0; i < NU; i++) { let m = r[i] - t; for (let j = -40; j <= 40; j++) { const q = r[(i + j + NU) % NU], sv = q * SIN[j + 40]; if (Math.abs(sv) < t) m = Math.min(m, q * COS[j + 40] - Math.sqrt(t * t - sv * sv)) } w[i] = Math.max(0.3, m) }
}
function hringnet(n: number, h: number) { const ix: number[] = []; for (let j = 0; j < h - 1; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + ((i + 1) % n), c = a + n, d = b + n; ix.push(a, c, b, b, c, d) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * h * 3), 3)); g.setIndex(ix); return g }
/** Hálfur heili með skurðfleti að áhorfandanum. Börkurinn þynnist og skorurnar víkka með rýrnuninni. */
function Heilasneid({ A, borkur, hvitt }: { A: { current: number }; borkur: THREE.Material; hvitt: THREE.Material }) {
  const G = useMemo(() => ({ b: hringnet(NU, HR + 4), h: hringnet(NU, 4), r: new Float32Array(NU), w: new Float32Array(NU) }), []), sidast = useRef(-1)
  useFrame(() => {
    if (Math.abs(A.current - sidast.current) < 0.003) return; sidast.current = A.current; utlina(A.current, G.r, G.w)
    const B = G.b.attributes.position, H = G.h.attributes.position
    for (let i = 0; i < NU; i++) {
      const h = (i / NU) * TAU, c = Math.cos(h), s = Math.sin(h), r = G.r[i], w = G.w[i], set = (P: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, j: number, q: number, z: number) => P.setXYZ(j * NU + i, c * q, s * q, z)
      ;[0.001, 0.4, 0.8, 1].forEach((k, j) => set(H, j, w * k + (j === 3 ? 0.01 : 0), 0.02))
      set(B, 0, w, 0.02); set(B, 1, lerp(w, r, 0.35), 0.05); set(B, 2, lerp(w, r, 0.75), 0.04); set(B, 3, r, -0.02)
      for (let j = 1; j <= HR; j++) { const f = (j / HR) * Math.PI / 2, k = Math.cos(f) ** 0.75; set(B, 3 + j, lerp(r, 2, 0.25 * Math.sin(f)) * k * (1 + 0.02 * Math.sin(f * 14 + h * 9)), -0.02 - 1.7 * Math.sin(f)) }
    }
    for (const g of [G.b, G.h]) { g.attributes.position.needsUpdate = true; g.computeVertexNormals() }
  })
  return <><mesh geometry={G.b} material={borkur} frustumCulled={false} raycast={() => null} /><mesh geometry={G.h} material={hvitt} frustumCulled={false} raycast={() => null} /></>
}
/** Kjarni eða heilahol í sneiðinni. Formið færist á milli tveggja útlína. Neikvæð hæð gerir skál inn í flötinn. */
function Kjarni({ a, b, haed, A, efni, rod = 2 }: { a: P2[]; b: P2[]; haed: number; A: { current: number }; efni: THREE.Material; rod?: number }) {
  const n = 72, h = 12, g = useMemo(() => { const g = hringnet(n, h); return g }, []), sidast = useRef(-1)
  useFrame(() => {
    if (Math.abs(A.current - sidast.current) < 0.002) return; sidast.current = A.current
    const p = a.map((q, i) => new THREE.Vector3(lerp(q[0], b[i][0], A.current), lerp(q[1], b[i][1], A.current), 0)), m = p.reduce((s, q) => s.add(q), new THREE.Vector3()).divideScalar(p.length), K = new THREE.CatmullRomCurve3(p, true, 'centripetal').getPoints(n), P = g.attributes.position
    for (let j = 0; j < h; j++) { const f = (j / (h - 1)) * Math.PI / 2, k = Math.sin(f) ** 0.8, z = 0.02 + haed * Math.cos(f); for (let i = 0; i < n; i++) P.setXYZ(j * n + i, m.x + (K[i].x - m.x) * Math.max(k, 0.002), m.y + (K[i].y - m.y) * Math.max(k, 0.002), z) }
    P.needsUpdate = true; g.computeVertexNormals()
  })
  return <mesh geometry={g} material={efni} renderOrder={rod} frustumCulled={false} raycast={() => null} />
}
// Punktarnir ganga rangsælis svo fletirnir snúi að áhorfandanum.
const HOL: [P2[], P2[]] = [[[0.07, 0.3], [0.28, 0.4], [0.44, 0.5], [0.6, 0.66], [0.32, 0.68], [0.07, 0.63]], [[0.07, 0.17], [0.55, 0.14], [0.88, 0.28], [1.02, 0.68], [0.5, 0.79], [0.07, 0.72]]]
const HOL3: [P2[], P2[]] = [[[0, -0.55], [0.035, -0.25], [0, 0.06], [-0.035, -0.25]], [[0, -0.6], [0.13, -0.25], [0, 0.08], [-0.13, -0.25]]]
const CAUD: [P2[], P2[]] = [[[0.6, 0.1], [0.86, 0.14], [1.02, 0.4], [0.94, 0.66], [0.68, 0.7], [0.53, 0.5], [0.45, 0.3]], [[0.86, 0.05], [1.02, 0.18], [1.13, 0.42], [1.13, 0.68], [1.05, 0.71], [1.01, 0.48], [0.92, 0.26]]]
const PUT: [P2[], P2[]] = [[[1.36, -0.54], [1.6, -0.4], [1.73, 0], [1.6, 0.4], [1.36, 0.5], [1.29, 0.2], [1.31, -0.12]], [[1.4, -0.4], [1.53, -0.32], [1.6, 0], [1.53, 0.31], [1.4, 0.37], [1.4, 0.15], [1.42, -0.1]]]
const GP: [P2[], P2[]] = [[[0.96, -0.4], [1.2, -0.46], [1.25, -0.1], [1.17, 0.16], [0.92, -0.04], [0.76, -0.28]], [[0.99, -0.38], [1.22, -0.42], [1.28, -0.12], [1.2, 0.08], [0.98, -0.08], [0.83, -0.27]]]
const STUKA: [P2[], P2[]] = [[[0.2, -0.42], [0.48, -0.34], [0.64, -0.06], [0.42, 0.16], [0.13, 0.12], [0.09, -0.16]], [[0.26, -0.45], [0.5, -0.38], [0.64, -0.14], [0.46, 0.04], [0.22, 0.03], [0.18, -0.2]]]
const leid = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((v) => new THREE.Vector3(...v)))
const L1 = [leid([[0.76, 0.42, 0.3], [0.86, 0.12, 0.34], [1.02, -0.18, 0.28]]), leid([[1.5, 0.05, 0.3], [1.3, -0.02, 0.36], [1.08, -0.2, 0.28]])], L2 = leid([[1.02, -0.22, 0.28], [0.7, -0.3, 0.3], [0.4, -0.12, 0.28], [0.62, 0.02, 0.3], [1.1, 0.42, 0.32], [1.15, 0.95, 0.24], [1.28, 1.42, 0.2]])
/** Taugafrumur í glugganum: x, y, stærð, hvenær hún deyr. Sú fyrsta lifir lengst. */
const FR = [[0, 0.16, 1, 2], [-0.58, 0.42, 0.62, 0.7], [0.6, 0.4, 0.6, 0.35], [-0.6, -0.16, 0.58, 0.2], [0.62, -0.18, 0.62, 0.8], [0.02, 0.74, 0.52, 0.5]] as const, KEK = 9, PER = 34, NP = 170

/** Heilinn skorinn þvert um djúpkjarnana, frumur úr rákakjarna stækkaðar og mæling á hreyfingum. */
export function Djupkjarnasneid({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), virk = stig || s
  const RY = useMjukt(a.ry, 0.8), AM = useMjukt(a.am, 0.8), BH = useMjukt(a.bh, 0.8), HE = useMjukt(a.he, 0.8), AG = useMjukt(a.ag, 0.7), DA = useMjukt(a.da, 0.6), LE = useMjukt(a.le, 0.9), DP = useMjukt(a.dp, 0.7), AS = useMjukt(a.aso, 0.8), GE = useMjukt(a.gen, 0.8)
  const borkur = useVef({ a: '#a87a78', b: '#74484c', tid: 5, hryf: 0.02, gljai: 0.4 }), hvitt = useVef({ a: '#cbb89c', b: '#a8906f', tid: 3, hryf: 0.008, gljai: 0.35 }), str = useVef({ a: '#8a5fc0', b: '#583a86', tid: 7, hryf: 0.025, gljai: 0.5 }), gp = useVef({ a: '#4f8f86', b: '#2e5e58', tid: 7, hryf: 0.02, gljai: 0.45 }), st = useVef({ a: '#a8805a', b: '#74543a', tid: 6, hryf: 0.02, gljai: 0.4 })
  const M = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.5, clearcoat: 0.4, envMapIntensity: 0.35, ...x })
    // Skálin er teiknuð yfir hvíta efnið svo hún sjáist sem hola í því.
    return { hol: m('#3a5f92', { depthFunc: THREE.AlwaysDepth, roughness: 0.3, clearcoat: 0.8 }), fr: m('#7a56a8'), kj: m('#b79ad8', { roughness: 0.6 }), kjk: m('#4a3270'), perla: m('#c8a24a'), perla2: m('#ff4f86'), skjar: m('#141b26', { roughness: 0.9 }), rammi: m('#8a96a8', { metalness: 0.3 }), net: new THREE.MeshBasicMaterial({ color: '#2c3a4c' }), lina: new THREE.MeshBasicMaterial({ color: '#ffb03a', side: THREE.DoubleSide }) }
  }, [])
  const G = useMemo(() => {
    const lina = new THREE.BufferGeometry(), ix: number[] = []; for (let i = 0; i < NP - 1; i++) { const k = i * 2; ix.push(k, k + 2, k + 1, k + 1, k + 2, k + 3) } lina.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 6), 3)); lina.setIndex(ix)
    const hlutar: THREE.BufferGeometry[] = [hreint(new THREE.SphereGeometry(0.2, 32, 22))]
    for (let i = 0; i < 7; i++) { const h = (i / 7) * TAU + 0.35 * (slembi(i, 1) - 0.5), l = 0.36 + 0.1 * slembi(i, 2), b = 0.35 * (slembi(i, 3) - 0.5), p = (q: number, v: number, z: number) => new THREE.Vector3(Math.cos(h + v) * q, Math.sin(h + v) * q, z); hlutar.push(hreint(mjoslanga(new THREE.CatmullRomCurve3([p(0.12, 0, 0), p(0.22, b * 0.4, 0.01), p(l * 0.75, b, 0), p(l, b * 0.6, -0.02)]), 24, (u) => lerp(0.055, 0.011, u ** 0.6) * (1 + 0.16 * Math.sin(u * 60)), 10))) }
    return { lina, kula: new THREE.SphereGeometry(1, 22, 16), taugafr: mergeGeometries(hlutar)!, perla: new THREE.CylinderGeometry(1, 1, 1, 14).rotateZ(Math.PI / 2) }
  }, [])
  const q = useRef({ t: 0, x: 0, v: 0, na: 0.6, k: 0 }), saga = useRef<number[]>(Array.from({ length: NP }, () => 0)), sT = useRef(0), sidn = useRef(n)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), o = q.current; o.t += dt; o.na -= dt
    // Rykkirnir koma óreglulega og ofan á ætluðu hreyfinguna sem er mjúk og taktföst.
    if (o.na < 0) { const w = Math.random(); o.na = 0.22 + 0.75 * w; const st = AM.current * (0.45 + 0.75 * Math.random()); o.v += (Math.random() < 0.5 ? -1 : 1) * st * 8.5; o.k = Math.max(o.k, st) }
    for (let i = 0; i < 4; i++) { const d = dt / 4; o.v += (-150 * o.x - 9 * o.v) * d; o.x += o.v * d } o.k *= Math.exp(-dt * 1.8)
    const p = (o.t % 3.4) / 3.4, y = 0.24 * BH.current * Math.sin(Math.PI * Math.min(1, p * 2)) ** 2 - 0.1 + THREE.MathUtils.clamp(o.x * 0.95, -0.33, 0.33) + 0.006 * Math.sin(o.t * 9)
    // Nýtt stig byrjar með hreina línu svo rykkir frá öðru stigi sjáist ekki á heilbrigðu.
    if (sidn.current !== n) { sidn.current = n; saga.current.fill(y); o.v = 0 }
    sT.current += dt; while (sT.current > 0.03) { sT.current -= 0.03; saga.current.push(THREE.MathUtils.clamp(y, -0.45, 0.45)); saga.current.shift() }
    const P = G.lina.attributes.position, S = saga.current, dx = 1.84 / (NP - 1)
    for (let i = 0; i < NP; i++) { const x = -0.92 + i * dx, hl = (S[Math.min(NP - 1, i + 1)] - S[Math.max(0, i - 1)]) / (2 * dx), l = Math.hypot(1, hl), nx = (-hl / l) * 0.015, ny = 0.015 / l; P.setXYZ(i * 2, x - nx, S[i] - ny, 0.06); P.setXYZ(i * 2 + 1, x + nx, S[i] + ny, 0.06) } P.needsUpdate = true
  })
  const IP: P3 = sima ? [-0.88, -2.3, 0] : [3.98, 0.95, 0], IK = sima ? 0.92 : 1.2, TP: P3 = sima ? [1.02, -2.22, 0] : [3.98, -1.95, 0], TK = sima ? 0.8 : 1.15
  const blot = (u: number) => Math.min(1, u * 9, (1 - u) * 9), lif = (i: number) => 1 - mjuk(FR[i][3] - 0.08, FR[i][3] + 0.08, DA.current), cx = () => lerp(0.75, 1.02, RY.current)
  return <group>
    <group position={sima ? [0.05, 1.02, 0] : [-0.85, -0.2, 0]} rotation={[0.04, sima ? -0.06 : -0.12, 0]} scale={sima ? 0.8 : 1.24}>
      <Heilasneid A={RY} borkur={borkur} hvitt={hvitt} />
      {[1, -1].map((m) => <group key={m} scale={[m, 1, 1]}><Kjarni a={HOL[0]} b={HOL[1]} haed={-0.3} A={RY} efni={M.hol} rod={1} /><Kjarni a={CAUD[0]} b={CAUD[1]} haed={0.13} A={RY} efni={str} /><Kjarni a={PUT[0]} b={PUT[1]} haed={0.13} A={RY} efni={str} /><Kjarni a={GP[0]} b={GP[1]} haed={0.09} A={RY} efni={gp} /><Kjarni a={STUKA[0]} b={STUKA[1]} haed={0.09} A={RY} efni={st} /></group>)}
      <Kjarni a={HOL3[0]} b={HOL3[1]} haed={-0.2} A={RY} efni={M.hol} rod={1} />
      <group renderOrder={3}>
        {/* Hamlandi boð úr rákakjarna og boð úr stúku upp í heilabörk */}
        <Agnir n={48} litur={HOML} ljos={0.45} f={(i, t, o) => { if (slembi(i, 4) > HE.current) return false; const m = i % 2 ? 1 : -1, j = (i >> 1) % 2, u = (slembi(i, 5) + t * 0.32) % 1; L1[j].getPointAt(u, o.position); if (j === 0) o.position.x += (cx() - 0.75) * (1 - u); o.position.x *= m; o.position.y += 0.05 * (slembi(i, 6) - 0.5); o.scale.setScalar(0.042 * blot(u)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
        <Agnir n={80} litur={BOD} ljos={0.45} f={(i, t, o) => { if (slembi(i, 7) > 0.1 + 0.9 * Math.min(1, q.current.k * 1.5)) return false; const m = i % 2 ? 1 : -1, u = (slembi(i, 8) + t * 0.42) % 1; L2.getPointAt(u, o.position); o.position.x = m * (o.position.x + 0.12 * (slembi(i, 9) - 0.5) * u); o.position.z += 0.05; o.scale.setScalar(0.04 * blot(u)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
        <Agnir n={56} litur="#e8ecf4" ljos={0.25} f={(i, t, o) => { if (slembi(i, 10) > GE.current) return false; const m = i % 2 ? 1 : -1, j = (i >> 1) % 2, h = slembi(i, 11) * TAU, r = Math.sqrt(slembi(i, 12)); o.position.set(m * (j ? 1.5 + 0.1 * r * Math.cos(h) : cx() + 0.06 + 0.09 * r * Math.cos(h)), (j ? 0 : 0.42) + 0.26 * r * Math.sin(h), 0.24); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(0.036) }}><icosahedronGeometry args={[1, 0]} /></Agnir>
      </group>
      <Merki position={[0, 2.3, 0.2]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      {!sima && <><Merki position={[-lerp(0.8, 1.06, a.ry), 0.45, 0.2]} hlid={-70} texti="Rófukjarni" flokkur="lina daufur" /><Merki position={[-1.52, 0.02, 0.2]} hlid={-36} texti="Gráhýði" flokkur="lina daufur" /><Merki position={[-1.1, -0.68, 0.2]} texti="Bleikhnöttur" flokkur="daufur" /></>}
      <Merki position={sima ? [0, 1.02, 0.1] : [0.35, 0.62, 0.1]} hlid={sima ? 0 : 150} texti="Heilahol" flokkur={sima ? 'daufur' : 'lina daufur'} />
    </group>
    <Gluggi p={IP} k={IK} sima={sima} botn="#2a2438">
      <Eintok n={FR.length} geo={G.taugafr} efni={M.fr} f={(i, o, t) => { const [x, y, k] = FR[i], l = lif(i); if (l < 0.03) return false; o.position.set(x, y, 0.05); o.rotation.z = i * 1.3 + 0.03 * Math.sin(t * 0.7 + i); o.scale.setScalar(k * 0.92 * lerp(0.35, 1, l)) }} />
      <Eintok n={FR.length} geo={G.kula} efni={M.kj} f={(i, o) => { const [x, y, k] = FR[i], l = lif(i); if (l < 0.03) return false; const r = k * 0.92 * lerp(0.35, 1, l); o.position.set(x, y, 0.05 + 0.15 * r); o.scale.set(0.125 * r, 0.125 * r, 0.08 * r) }} />
      <Eintok n={FR.length} geo={G.kula} efni={M.kjk} f={(i, o) => { const [x, y, k] = FR[i], l = lif(i); if (l < 0.03) return false; const r = k * 0.92 * lerp(0.35, 1, l); o.position.set(x - 0.05 * r, y + 0.05 * r, 0.05 + 0.215 * r); o.scale.set(0.032 * r, 0.032 * r, 0.02 * r) }} />
      <Agnir n={FR.length * KEK} litur={HTT} ljos={0.3} f={(i, t, o) => { const j = Math.floor(i / KEK), e = i % KEK, [x, y, k] = FR[j], l = lif(j), g = mjuk(e / KEK + 0.02, e / KEK + 0.12, AG.current); if (l < 0.1 || g < 0.02) return false; const r = k * 0.92 * lerp(0.35, 1, l), h = e * 2.4 + 0.1 * Math.sin(t + e), d = 0.028 * Math.sqrt(e); o.position.set(x + (0.03 + Math.cos(h) * d) * r, y + (-0.02 + Math.sin(h) * d) * r, 0.05 + 0.225 * r); o.scale.setScalar(0.026 * r * g) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      {/* Dópamín sem berst að frumunum */}
      <Agnir n={46} litur="#ffd24a" ljos={0.35} f={(i, t, o) => { if (slembi(i, 13) > DP.current * 0.8) return false; const u = (slembi(i, 14) + t * 0.11) % 1, x = -0.75 + 1.5 * slembi(i, 15); o.position.set(x + 0.05 * Math.sin(t + i), lerp(0.85, -0.35, u), 0.3); if (Math.hypot(o.position.x, o.position.y) > 0.88) return false; o.scale.setScalar(0.019 * blot(u)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Agnir n={16} litur="#7ad8ff" ljos={0.4} f={(i, t, o) => { if (slembi(i, 16) > AS.current) return false; const h = i * 2.4 + t * 0.25, r = 0.12 + 0.2 * slembi(i, 17); o.position.set(Math.cos(h) * r, 0.16 + Math.sin(h) * r, 0.32); o.rotation.z = h * 2; o.scale.set(0.05, 0.013, 0.013) }}><capsuleGeometry args={[0.7, 1.2, 6, 10]} /></Agnir>
      <Agnir n={12} litur="#e8ecf4" ljos={0.25} f={(i, t, o) => { if (slembi(i, 18) > GE.current) return false; const h = i * 2.4 + t * 0.2, r = 0.2 + 0.18 * slembi(i, 19); o.position.set(Math.cos(h) * r, 0.16 + Math.sin(h) * r, 0.32); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.036) }}><icosahedronGeometry args={[1, 0]} /></Agnir>
      {/* CAG-kaflinn í geninu, hver kubbur er nokkrar endurtekningar */}
      <Eintok n={PER} geo={G.perla} efni={M.perla2} f={(i, o) => { const m = i - (PER - 1) / 2, k = mjuk(Math.abs(m) - 0.5, Math.abs(m) + 0.5, (LE.current * PER) / 2); if (k < 0.02) return false; o.position.set(m * 0.036, -0.62 + 0.012 * Math.sin(m * 0.8), 0.2); o.scale.set(0.028, 0.052 * k, 0.052 * k) }} />
      <mesh material={M.perla} position={[0, -0.62, 0.18]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.018, 0.018, 1.46, 10]} /></mesh>
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.2 : 1.17) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
    <group position={TP} scale={TK} rotation={[0, sima ? 0 : -0.15, 0]}>
      <mesh material={M.rammi} position={[0, 0, -0.06]} raycast={() => null}><boxGeometry args={[2.08, 1.16, 0.08]} /></mesh><mesh material={M.skjar} position={[0, 0, -0.01]} raycast={() => null}><boxGeometry args={[1.96, 1.04, 0.04]} /></mesh>
      {[-0.35, -0.1, 0.15, 0.4].map((k) => <mesh key={k} material={M.net} position={[0, k, 0.02]} raycast={() => null}><planeGeometry args={[1.86, 0.008]} /></mesh>)}
      <mesh geometry={G.lina} material={M.lina} frustumCulled={false} raycast={() => null} />
    </group>
    <Merki position={[TP[0], TP[1] - 0.76 * TK, 0.4]} texti="Hreyfing handar" flokkur="daufur" />
  </group>
}

import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Hvekkur } from '../../sjukdomar/vefir/blodruhals'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { grein, lerp, type P3 } from './sameiginlegt/grunnur'

const LYF = '#3fe0c8', NA = '#ff8fb0', THVAG = '#f0cc3a', TAU = Math.PI * 2
const useSima = () => useThree((q) => q.size.width < q.size.height)

/** Hringlaga net sem breytir um lögun. radir gefur geisla og dýpt hverrar raðar. */
function hringnet(ns: number, nr: number) {
  const g = new THREE.BufferGeometry(), ix: number[] = []
  for (let j = 0; j < nr; j++) for (let i = 0; i < ns; i++) { const q = j * (ns + 1) + i; ix.push(q, q + ns + 1, q + 1, q + 1, q + ns + 1, q + ns + 2) }
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((ns + 1) * (nr + 1) * 3), 3)); g.setIndex(ix); return g
}
function motahring(g: THREE.BufferGeometry, ns: number, nr: number, f: (a: number, j: number) => [number, number]) {
  const P = g.attributes.position
  for (let j = 0; j <= nr; j++) for (let i = 0; i <= ns; i++) { const a = (i / ns) * TAU, [r, z] = f(a, j); P.setXYZ(j * (ns + 1) + i, Math.cos(a) * r, Math.sin(a) * r, z) }
  P.needsUpdate = true; g.computeVertexNormals()
  // Saumurinn: fyrsti og síðasti punktur fá sama þvervigur
  const N = g.attributes.normal; for (let j = 0; j <= nr; j++) { const p = j * (ns + 1), q = p + ns, x = N.getX(p) + N.getX(q), y = N.getY(p) + N.getY(q), z = N.getZ(p) + N.getZ(q), l = Math.hypot(x, y, z) || 1; N.setXYZ(p, x / l, y / l, z / l); N.setXYZ(q, x / l, y / l, z / l) }
}

/* ---------- Þversnið af þvagrásinni í kirtlinum: vöðvinn herpist eða slaknar ---------- */
const RY = 2.12, HRINGIR = [8, 11, 14, 17], FRUMUR = HRINGIR.flatMap((n, h) => Array.from({ length: n }, (_, i) => ({ h, a: ((i + (h % 2) * 0.5 + 0.12 * (slembi(i + h * 40, 1711) - 0.5)) / n) * TAU, n, z: 0.05 * (slembi(i + h * 40, 1712) - 0.5) })))
/** Hve opin þvagrásin er, 0 til 1. */
const rop = (k: number) => lerp(0.24, 0.74, k), slim = (k: number) => rop(k) + lerp(0.36, 0.24, k)
const rasin = (a: number, k: number) => rop(k) * (1 + lerp(0.62, 0.14, k) * Math.cos(a * 6 + 0.4) * (1 + 0.25 * Math.sin(a * 2)))
const hgeisli = (h: number, k: number) => lerp(slim(k) + 0.16, RY - 0.13, h / 3)
const KIRTLAR = Array.from({ length: 15 }, (_, i) => ({ a: (i / 15) * TAU + 0.12 * (slembi(i, 1713) - 0.5), r: 2.62 + 0.1 * (slembi(i, 1714) - 0.5), s: 0.2 + 0.08 * slembi(i, 1715) }))
/** Taugaþræðirnir liggja ofan á vöðvanum. Hnúðarnir á þeim losa noradrenalín. */
const TAUGAR: P3[][] = [[[-3.5, 2.3, 0.5], [-2.3, 1.75, 0.5], [-1.45, 1.55, 0.44], [-0.6, 1.72, 0.44], [0.3, 1.7, 0.42], [1.1, 1.3, 0.4]], [[-3.5, -1.9, 0.5], [-2.4, -1.5, 0.5], [-1.5, -1.15, 0.44], [-0.7, -1.5, 0.44], [0.2, -1.72, 0.42], [1.05, -1.4, 0.4]]]
const NAG = 84
export function Klemman({ lyf }: Senueigindi) {
  const sima = useSima(), K = useMjukt(lyf ? 1 : 0, 0.75), L = useMjukt(lyf ? 1 : 0, 0.9), sid = useRef(NaN)
  const e = { slim: useVef({ a: '#e8a898', b: '#a85c58', tid: 5, hryf: 0.03, gljai: 0.6, tvihlida: true }), bakgr: useVef({ a: '#7c3a44', b: '#4a1e2a', tid: 4, hryf: 0.04, tvihlida: true }), kirtill: useVef({ a: '#c98a72', b: '#8a4a40', tid: 5, hryf: 0.04, tvihlida: true }), vodvi: useVef({ a: '#ffffff', b: '#c89098', tid: 2.5, hryf: 0.008, gljai: 0.5 }), taug: useVef({ a: '#f0d890', b: '#b08c44', tid: 4, hryf: 0.02 }), epli: useVef({ a: '#f0c8b0', b: '#b47a68', tid: 6, hryf: 0.03 }) }
  const M = useMemo(() => {
    const spola = new THREE.SphereGeometry(1, 20, 14), P = spola.attributes.position
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), w = Math.pow(Math.max(0, 1 - x * x), 0.18); P.setXYZ(i, x, P.getY(i) * w, P.getZ(i) * w) } spola.computeVertexNormals()
    const kj = new THREE.MeshPhysicalMaterial({ color: '#6a3a8a', roughness: 0.5, clearcoat: 0.3 }), hola = new THREE.MeshStandardMaterial({ color: '#3a1820', roughness: 0.9 })
    return { slim: hringnet(144, 4), bakgr: hringnet(96, 1), kirtill: hringnet(96, 5), spola, kj, hola, taug: TAUGAR.map((p) => grein(p, 0.085, 0.045)), hnudar: TAUGAR.flatMap((p) => { const c = new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))); return [0.38, 0.52, 0.66, 0.8, 0.94].map((u) => c.getPointAt(u)) }) }
  }, [])
  const rau = useMemo(() => new THREE.Color('#e0506a'), []), bl = useMemo(() => new THREE.Color('#d890a0'), [])
  /** Vöðvarnir titra aðeins meðan þeir halda spennu. */
  const spenna = useRef(0)
  useFrame((_, dt) => {
    spenna.current += Math.min(dt, 0.05); const k = K.current + 0.035 * Math.sin(spenna.current * 1.7) * (1 - K.current); if (Math.abs(k - sid.current) < 0.0015) return; sid.current = k
    motahring(M.slim, 144, 4, (a, j) => { const i = rasin(a, k), u = slim(k); return j === 0 ? [i, -2.1] : j === 1 ? [i, 0.02] : j === 2 ? [i + 0.05, 0.12] : j === 3 ? [u - 0.03, 0.1] : [u, -0.3] })
    motahring(M.bakgr, 96, 1, (_a, j) => (j ? [RY + 0.05, -0.12] : [slim(k) - 0.05, -0.12]))
    motahring(M.kirtill, 96, 5, (a, j) => { const u = 3.02 + 0.06 * Math.sin(a * 5 + 1) + 0.04 * Math.sin(a * 11); return j === 0 ? [RY, -1.2] : j === 1 ? [RY, 0] : j === 2 ? [RY + 0.07, 0.08] : j === 3 ? [u - 0.08, 0.08] : j === 4 ? [u, 0] : [u, -1.2] })
  })
  const stad = (i: number, o: THREE.Object3D) => { const f = FRUMUR[i], r = hgeisli(f.h, sid.current || 0); o.position.set(Math.cos(f.a) * r, Math.sin(f.a) * r, f.z + 0.06); return { f, r } }
  /** Á hverri frumu er viðtaki sem snýr að áhorfanda. */
  const vidt = (i: number, o: THREE.Object3D) => { const { f, r } = stad(i, o), a = f.a + 0.22 / r; o.position.set(Math.cos(a) * r, Math.sin(a) * r, f.z + lerp(0.24, 0.2, K.current)) }
  const h0 = useMemo(() => new THREE.Object3D(), [])
  return <group position={sima ? [0.05, 1.35, 0] : [1.05, 0.05, 0]} rotation={[0.1, sima ? -0.18 : -0.3, 0]} scale={sima ? 0.5 : 0.9}>
    <mesh geometry={M.kirtill} material={e.kirtill} frustumCulled={false} raycast={() => null} /><mesh geometry={M.bakgr} material={e.bakgr} frustumCulled={false} raycast={() => null} /><mesh geometry={M.slim} material={e.slim} frustumCulled={false} raycast={() => null} />
    {KIRTLAR.map((k, i) => <group key={i} position={[Math.cos(k.a) * k.r, Math.sin(k.a) * k.r, 0.09]} rotation={[0, 0, k.a]}><mesh material={e.epli} scale={[1, 1.25, 1]} raycast={() => null}><torusGeometry args={[k.s * 0.78, k.s * 0.24, 10, 26]} /></mesh><mesh material={M.hola} scale={[1, 1.25, 1]} position={[0, 0, 0.015]} raycast={() => null}><circleGeometry args={[k.s * 0.75, 24]} /></mesh></group>)}
    <Eintok n={FRUMUR.length} geo={M.spola} efni={e.vodvi} f={(i, o) => { const { f, r } = stad(i, o), k = K.current; o.rotation.z = f.a + Math.PI / 2; o.scale.set((Math.PI * r / f.n) * lerp(1.04, 1.2, k), lerp(0.2, 0.115, k), lerp(0.19, 0.13, k)) }} lita={(i, c) => { c.copy(rau).lerp(bl, Math.min(1, K.current * 1.1 + 0.1 * slembi(i, 1716))) }} />
    <Eintok n={FRUMUR.length} geo={M.spola} efni={M.kj} f={(i, o) => { const { f, r } = stad(i, o), a = f.a - 0.1 / r; o.position.set(Math.cos(a) * r, Math.sin(a) * r, f.z + lerp(0.17, 0.12, K.current)); o.rotation.z = f.a + Math.PI / 2; o.scale.set(0.13, 0.06, 0.09) }} />
    {/* α1A-viðtakar og lyfið sem lokar þeim */}
    <Agnir n={FRUMUR.length} litur="#b7a4ff" ljos={0.25} f={(i, _t, o) => { vidt(i, o); o.rotation.x = Math.PI / 2 }}><cylinderGeometry args={[0.055, 0.042, 0.1, 12]} /></Agnir>
    <Agnir n={FRUMUR.length} litur={LYF} ljos={0.55} f={(i, _t, o) => { const k = mjuk(slembi(i, 1717) * 0.55, slembi(i, 1717) * 0.55 + 0.35, L.current); if (k < 0.02) return false; vidt(i, o); o.position.z += 0.07 + 0.9 * (1 - k); o.scale.setScalar(k) }}><icosahedronGeometry args={[0.062, 2]} /></Agnir>
    {/* Taugaþræðir og noradrenalín */}
    {M.taug.map((g, i) => <mesh key={i} geometry={g} material={e.taug} raycast={() => null} />)}
    {M.hnudar.map((p, i) => <mesh key={i} position={p} material={e.taug} scale={[1.25, 1, 1]} raycast={() => null}><sphereGeometry args={[0.11, 22, 16]} /></mesh>)}
    <Agnir n={NAG} litur={NA} ljos={0.6} f={(i, t, o) => {
      const H = M.hnudar[i % M.hnudar.length], u = (slembi(i, 1718) + t * 0.22) % 1; let b = 0, d = 1e9; const v = (i * 7) % 9
      for (let j = 0, m = 0; j < FRUMUR.length && m < 9; j++) { vidt(j, h0); const q = h0.position.distanceTo(H); if (q < 1.15 && q > 0.1) { if (m === v % 9) { b = j; d = q; break } m++; b = j; d = q } } if (d > 2) return false
      vidt(b, h0); const s = mjuk(0, 0.45, u), kast = L.current > 0.5 ? mjuk(0.45, 1, u) : 0; o.position.set(lerp(H.x, h0.position.x, s), lerp(H.y, h0.position.y, s), lerp(H.z + 0.1, h0.position.z + (kast || L.current > 0.5 ? 0.2 : 0.07), s) + 0.18 * Math.sin(s * Math.PI))
      if (kast) { o.position.x += kast * (slembi(i, 1719) - 0.5) * 1.3; o.position.y += kast * (slembi(i, 1720) - 0.5) * 1.3; o.position.z += kast * 0.9 } o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7))
    }}><icosahedronGeometry args={[0.052, 2]} /></Agnir>
    {/* Þvagið kemur á móti áhorfanda */}
    <Agnir n={130} litur={THVAG} ljos={0.35} f={(i, t, o) => { if (slembi(i, 1721) > lerp(0.16, 1, K.current)) return false; const u = (slembi(i, 1722) + t * lerp(0.22, 0.42, K.current)) % 1, a = slembi(i, 1723) * TAU, r = Math.sqrt(slembi(i, 1724)) * (rasin(a, K.current) - 0.09); o.position.set(Math.cos(a) * Math.max(0, r), Math.sin(a) * Math.max(0, r), lerp(-2, 1.5, u)); o.scale.set(1, 1, 1.7).multiplyScalar(Math.min(1, u * 8, (1 - u) * 5) * lerp(0.75, 1, K.current)) }}><sphereGeometry args={[0.075, 14, 10]} /></Agnir>
    <Merki position={sima ? [0, -0.05, 0.3] : [0.35, -0.2, 0.3]} hlid={sima ? 0 : 150} texti={lyf ? 'Þvagrásin rýmkar' : 'Þröng þvagrás'} flokkur={sima ? 'fremst' : 'lina fremst'} />
    <Merki position={sima ? [1.55, -2.55, 0.3] : [1.3, 1.2, 0.3]} hlid={sima ? 0 : 120} texti={lyf ? 'Vöðvinn slakar á' : 'Vöðvinn er spenntur'} flokkur={sima ? '' : 'lina'} />
    <Merki position={sima ? [-1.9, 2.75, 0.5] : [-2.6, 1.85, 0.5]} hlid={sima ? 0 : -50} texti="Taugaþráður" flokkur={sima ? 'daufur' : 'lina daufur'} />
  </group>
}

/* ---------- Bunan: blaðran og kirtillinn í heild ---------- */
export const Bunan = ({ lyf }: Senueigindi) => <Hvekkur s={0} stig={lyf ? 5 : 3} />

/** 30 karlar sem höfðu tekið lyfið í ár eða lengur fengu lyf og lyfleysu til skiptis. */
export function Svorun() {
  const F: [string, number, string][] = [['Mikil áhrif', 4, LYF], ['Nokkur áhrif', 11, '#2f9c94'], ['Lítil eða engin', 11, '#6c7690'], ['Þoldu ekki viku án lyfs', 4, '#ffb45a']]
  return <svg viewBox="0 0 340 112" className="ferilgraf" role="img" aria-label="30 karlar: 4 fundu mikil áhrif, 11 nokkur áhrif, 11 lítil eða engin og 4 þoldu ekki viku á lyfleysu.">
    <text x="14" y="14" style={{ fill: '#fff' }}>30 karlar, lyf og lyfleysa til skiptis</text>
    {F.map(([n, v, l], i) => <g key={n}><text x="14" y={38 + i * 21}>{n}</text>{Array.from({ length: v }, (_, j) => <circle key={j} cx={166 + j * 13} cy={34 + i * 21} r="5" style={{ fill: l }} />)}<text x={168 + v * 13} y={38 + i * 21} style={{ fill: l }}>{v}</text></g>)}
  </svg>
}

/* ---------- Lithimnan í augasteinsaðgerð ---------- */
const IR = 2.25, NS = 220, NR = 26, THR = 54
export function Lithimnan({ lyf }: Senueigindi) {
  const sima = useSima(), K = useMjukt(lyf ? 1 : 0, 0.8), L = useMjukt(lyf ? 1 : 0, 0.9), T = useRef(0)
  const M = useMemo(() => {
    const g = hringnet(NS, NR), c = new Float32Array((NS + 1) * (NR + 1) * 3), a = new THREE.Color('#2f6f86'), b = new THREE.Color('#7cc0c8'), d = new THREE.Color('#16384a'), q = new THREE.Color()
    for (let j = 0; j <= NR; j++) for (let i = 0; i <= NS; i++) { const s = i % NS, k = 0.5 + 0.3 * Math.sin(s * 1.7 + 2 * slembi(s, 1725)) + 0.35 * (slembi(s, 1726) - 0.5), v = j / NR; q.copy(a).lerp(b, k * (0.55 + 0.45 * Math.sin(v * 3))).lerp(d, v < 0.08 ? 0.7 : v > 0.9 ? 0.45 : 0); c.set([q.r, q.g, q.b], (j * (NS + 1) + i) * 3) }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3))
    return { iris: g, efni: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.4, side: THREE.DoubleSide }), linsa: new THREE.MeshPhysicalMaterial({ color: '#a07c48', roughness: 0.55, clearcoat: 0.5, clearcoatRoughness: 0.3 }), stal: new THREE.MeshPhysicalMaterial({ color: '#b8c4d0', metalness: 0.75, roughness: 0.3 }), geisli: new THREE.CapsuleGeometry(1, 2, 6, 10) }
  }, [])
  const hvita = useVef({ a: '#a89c90', b: '#7a6a62', tid: 4, hryf: 0.02, gljai: 0.35 }), dil = useVef({ a: '#e8788a', b: '#983848', tid: 5, hryf: 0.03, gljai: 0.4 })
  const ljosop = (a: number, k: number) => lerp(1.55, 0.92, k) + 0.05 * k * Math.sin(a * 3 + T.current * 1.3)
  /** Slök lithimna blaktir í vökvanum sem streymir um augað og dregst að skurðinum hægra megin. */
  const alda = (a: number, v: number, k: number) => { const n = Math.sin(Math.min(1, v) * Math.PI), sk = Math.exp(-((Math.atan2(Math.sin(a - 0.32), Math.cos(a - 0.32)) / 0.4) ** 2)); return k * (0.24 * n * Math.sin(v * 7 - T.current * 2.6 + 1.6 * Math.sin(a * 2 + 0.6)) + 0.42 * sk * mjuk(0.1, 0.9, v) + 0.06 * Math.sin(a * 5 + T.current * 3) * (1 - v)) }
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const k = K.current; motahring(M.iris, NS, NR, (a, j) => { const v = j / NR; return [lerp(ljosop(a, k), IR, v), 0.05 + 0.1 * Math.sin(v * Math.PI) + alda(a, v, k)] }) })
  const thr = (i: number, u: number): P3 => { const a = (i / THR) * TAU, k = K.current, v = 0.24 + 0.68 * u, r = lerp(ljosop(a, k), IR, v), z = 0.09 + 0.1 * Math.sin(v * Math.PI) + alda(a, v, k); return [Math.cos(a) * r, Math.sin(a) * r, z] }
  return <group position={sima ? [0.05, 1.35, 0] : [1.05, 0.05, 0]} rotation={[-0.34, sima ? -0.16 : -0.24, 0]} scale={sima ? 0.58 : 0.94}>
    <mesh material={hvita} raycast={() => null}><torusGeometry args={[IR + 0.22, 0.24, 30, 120]} /></mesh>
    <mesh position={[0, 0, -0.75]} raycast={() => null}><circleGeometry args={[IR + 0.1, 64]} /><meshStandardMaterial color="#1a0c10" roughness={1} /></mesh>
    <mesh position={[0, 0, -0.52]} scale={[1.75, 1.75, 0.42]} material={M.linsa} raycast={() => null}><sphereGeometry args={[1, 56, 36]} /></mesh>
    <mesh geometry={M.iris} material={M.efni} frustumCulled={false} raycast={() => null} />
    {/* Vöðvaþræðirnir sem víkka ljósopið */}
    <Eintok n={THR} geo={M.geisli} efni={dil} f={(i, o) => { const p = thr(i, 0), q = thr(i, 1), dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2], l = Math.hypot(dx, dy, dz), m = thr(i, 0.5), k = K.current; o.position.set(m[0], m[1], m[2] + 0.015); o.quaternion.setFromUnitVectors(UPP.set(0, 1, 0), ATT.set(dx / l, dy / l, dz / l)); o.scale.set(lerp(0.036, 0.024, k), l / 4, lerp(0.036, 0.024, k)) }} />
    <Agnir n={THR} litur={LYF} ljos={0.55} f={(i, _t, o) => { const k = mjuk(slembi(i, 1727) * 0.5, slembi(i, 1727) * 0.5 + 0.4, L.current); if (k < 0.02) return false; o.position.set(...thr(i, 0.62)); o.position.z += 0.07 + 0.8 * (1 - k); o.scale.setScalar(k) }}><icosahedronGeometry args={[0.06, 2]} /></Agnir>
    <Agnir n={70} litur={NA} ljos={0.6} f={(i, t, o) => { const u = (slembi(i, 1728) + t * 0.2) % 1, j = (i * 11) % THR, p = thr(j, 0.62), a = (j / THR) * TAU, s = mjuk(0, 0.55, u), b = L.current > 0.5 ? mjuk(0.5, 1, u) : 0, r = lerp(IR + 0.25, Math.hypot(p[0], p[1]), s) + 0.35 * b; o.position.set(Math.cos(a) * r, Math.sin(a) * r, lerp(0.42, p[2] + 0.08 + 0.12 * L.current, s) + 0.55 * b); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }}><icosahedronGeometry args={[0.05, 2]} /></Agnir>
    {/* Áhaldið sem fjarlægir skýjaðan augastein og vökvinn frá því */}
    <group position={[0.42, 0.14, 0.12]} rotation={[0, 0, 0.32]}><mesh position={[1.75, 0, 0.3]} rotation={[0, -0.17, Math.PI / 2]} material={M.stal} raycast={() => null}><cylinderGeometry args={[0.13, 0.075, 3.5, 28]} /></mesh></group>
    <Agnir n={60} litur="#9fd4ff" ljos={0.2} f={(i, t, o) => { const u = (slembi(i, 1729) + t * 0.3) % 1, a = slembi(i, 1730) * TAU, r = u * 1.25; o.position.set(0.42 + Math.cos(a) * r, 0.14 + Math.sin(a) * r, 0.2 + 0.25 * Math.sin(u * 3)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4) * 0.9) }}><sphereGeometry args={[0.032, 10, 8]} /></Agnir>
    <Merki position={sima ? [0, -0.6, 0.4] : [-0.5, -0.45, 0.3]} hlid={sima ? 0 : -150} texti={lyf ? 'Ljósopið þrengist' : 'Vítt ljósop'} flokkur={sima ? 'fremst' : 'lina fremst'} />
    <Merki position={sima ? [-1.2, 2.95, 0.4] : [-1.5, 1.25, 0.3]} hlid={sima ? 0 : -60} texti={lyf ? 'Lithimnan blaktir' : 'Lithimnan er strekkt'} flokkur={sima ? '' : 'lina'} />
    <Merki position={sima ? [1.2, -2.85, 0.4] : [1.9, 0.72, 0.6]} hlid={sima ? 0 : 75} texti="Áhald í augasteinsaðgerð" flokkur={sima ? 'daufur' : 'lina daufur'} />
  </group>
}
const UPP = new THREE.Vector3(), ATT = new THREE.Vector3()

import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { lerp } from './sameiginlegt/grunnur'

/* ---------- Baktería byggir frumuvegg, skiptir sér eða springur ---------- */
const BR = 0.95, BLEN = 1.7, BNX = 116, BNA = 52, BHR = 24, BHS = 40, BTS = 20, BBIL = 0.155
const BUNGA = { y: 0.6, z: 0.8, a: Math.atan2(0.8, 0.6) }
interface Bakt { L: number; c: number; sep: number; rec: number; b: number; k: number; s: number }
/** Staða bakteríunnar á tíma T. Án lyfs lengist hún og skiptir sér, með lyfi bungast hún út og springur. */
function bakt(T: number, lyf: boolean, o: Bakt) {
  if (lyf) { const t = T % 15; o.L = BLEN + 1.05 * mjuk(0, 6, t); o.c = o.sep = o.rec = 0; o.b = 1.45 * mjuk(4.2, 9, t); o.k = mjuk(9.4, 10.1, t); o.s = (T < 15 ? 1 : mjuk(0, 0.8, t)) * (1 - mjuk(13.8, 14.8, t)) }
  else { const u = (T % 13) / 13; o.L = BLEN * (1 + mjuk(0, 0.58, u)); o.c = mjuk(0.5, 0.76, u); o.sep = 0.55 * mjuk(0.75, 0.88, u); o.rec = mjuk(0.87, 1, u); o.b = o.k = 0; o.s = 1 }
}
/** Punktur á yfirborði bakteríunnar. x er meðfram henni, a er hornið og ut fjarlægð út fyrir himnuna. */
function baktFlotur(B: Bakt, x: number, a: number, ut: number, o: THREE.Vector3, h = x >= 0 ? 1 : -1) {
  const ax = Math.min(B.L, Math.abs(x)), p = B.L - ax, bogi = (d: number) => Math.sqrt(Math.max(0, BR * BR - (BR - d) ** 2)), r = Math.min(p < BR ? bogi(p) : BR, ax < BR ? lerp(BR, bogi(ax), B.c) : BR)
  let da = a - BUNGA.a; da -= Math.PI * 2 * Math.round(da / (Math.PI * 2)); const e = B.b * Math.exp(-(x * x + (BR * da) ** 2) / 0.34), q = r + ut * Math.min(1, r / 0.3)
  o.set(x + h * (B.sep + 0) + (ut && p < BR ? h * ut * (1 - p / BR) : 0), Math.cos(a) * (q + e * 0.35) + BUNGA.y * e * 0.7, Math.sin(a) * (q + e * 0.35) + BUNGA.z * e * 0.7)
  if (h > 0) o.x -= B.rec * (BLEN + B.sep); else { o.multiplyScalar(1 - B.rec); o.x -= B.rec * 5; o.y += B.rec * 6 } return e
}
export function Veggur({ lyf }: { lyf: boolean }) {
  const T = useRef(0), sl = useRef(lyf), B = useRef<Bakt>({ L: BLEN, c: 0, sep: 0, rec: 0, b: 0, k: 0, s: 1 }), [fasi, setFasi] = useState(0), ff = useRef(0), hop = useRef<THREE.Group>(null), kj = useRef<(THREE.Mesh | null)[]>([])
  const v = useMemo(() => [0, 1, 2].map(() => new THREE.Vector3()), []), upp = useMemo(() => new THREE.Vector3(0, 1, 0), []), eDna = useVef({ a: '#9d7be8', b: '#54309c', tid: 4, hryf: 0.01, gljai: 0.5 }), litur = useMemo(() => ['#ffd9b0', '#f09a62', '#8ff0c4'].map((x) => new THREE.Color(x)), [])
  const { g, ef, dna, blob } = useMemo(() => {
    const g = new THREE.BufferGeometry(), n = 2 * (BNX / 2 + 1) * (BNA + 1), ix: number[] = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); const w = BNX / 2 + 1
    for (let h = 0; h < 2; h++) for (let i = 0; i < w - 1; i++) for (let j = 0; j < BNA; j++) { const a = h * w * (BNA + 1) + i * (BNA + 1) + j, b = a + BNA + 1; if (h) ix.push(a, a + 1, b, b, a + 1, b + 1); else ix.push(a, b, a + 1, b, b + 1, a + 1) } g.setIndex(ix)
    const ef = new THREE.MeshPhysicalMaterial({ color: '#e8a878', roughness: 0.35, transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide, emissive: '#6a2f1c', emissiveIntensity: 0.35, clearcoat: 0.5 })
    const dna = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 46 }, (_, i) => new THREE.Vector3((slembi(i, 81) - 0.5) * 1.35, (slembi(i, 82) - 0.5) * 0.8, (slembi(i, 83) - 0.5) * 0.8)), true, 'centripetal'), 520, 0.036, 8, true)
    const blob = new THREE.IcosahedronGeometry(0.15, 4), p = blob.attributes.position, q = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); q.multiplyScalar(1 + 0.22 * Math.sin(q.x * 24 + 1) * Math.sin(q.y * 21) + 0.1 * Math.sin(q.z * 40)); p.setXYZ(i, q.x, q.y, q.z) } blob.computeVertexNormals()
    return { g, ef, dna, blob }
  }, [])
  const korn = useMemo(() => Array.from({ length: 170 }, (_, i) => ({ s: slembi(i, 84) * 2 - 1, a: slembi(i, 85) * 6.283, r: Math.sqrt(slembi(i, 86)) * 0.85 })), [])
  /** Milli tveggja punkta á yfirborðinu. */
  const bjalki = (o: THREE.Object3D, l: number) => { v[2].subVectors(v[1], v[0]); const d = v[2].length(); o.position.addVectors(v[0], v[1]).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(upp, v[2].normalize()); o.scale.set(1, d / l, 1) }
  const nytt = () => B.current.L - BLEN + 0.1
  useFrame((_, dt) => {
    if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); bakt(T.current, lyf, B.current); const b = B.current, t = T.current % 15, f = lyf ? (t < 5 ? 0 : t < 9.4 ? 1 : 2) : 0; if (f !== ff.current) { ff.current = f; setFasi(f) }
    const p = g.attributes.position as THREE.BufferAttribute, w = BNX / 2 + 1; let n = 0
    for (let h = 0; h < 2; h++) for (let i = 0; i < w; i++) { const x = (b.L * (1 - Math.cos((Math.PI * i) / (w - 1)))) / 2; for (let j = 0; j <= BNA; j++) { baktFlotur(b, h ? -x : x, (j / BNA) * Math.PI * 2, 0, v[0], h ? -1 : 1); p.setXYZ(n++, v[0].x, v[0].y, v[0].z) } }
    p.needsUpdate = true; g.computeVertexNormals(); ef.opacity = 0.4 * (1 - 0.88 * b.k); if (hop.current) hop.current.scale.setScalar(Math.max(0.001, b.s))
    kj.current.forEach((m, i) => { if (!m) return; const h = i ? -1 : 1, u = (T.current % 13) / 13, d = lyf ? 0 : h * BLEN * mjuk(0.05, 0.6, u); baktFlotur({ ...b, b: 0, c: 0 }, d, 0, 0, v[0], h); m.position.set(v[0].x, (v[0].y - BR * (h < 0 ? 1 - b.rec : 1)), 0); m.scale.setScalar((h < 0 ? 1 - b.rec : 1) * (1 - b.k)); m.position.y += b.k * 1.2; m.position.z += b.k * 1.6 })
  })
  return <group position={[0.75, -0.05, 0]} rotation={[0.06, -0.22, 0.1]} scale={0.94}><group ref={hop}>
    <mesh geometry={g} material={ef} raycast={() => null} frustumCulled={false} renderOrder={2} />
    {[0, 1].map((i) => <mesh key={i} ref={(m) => { kj.current[i] = m }} geometry={dna} material={eDna} raycast={() => null} />)}
    <Agnir n={korn.length} litur="#f2c98a" ljos={0.25} f={(i, _t, o) => { const k = korn[i], b = B.current; baktFlotur(b, k.s * (b.L - 0.12), k.a, 0, o.position); const h = k.s >= 0 ? 1 : -1, x = o.position.x; if (h > 0 || !b.rec) { o.position.multiplyScalar(k.r); o.position.x = x } const f = b.k * (0.5 + 0.5 * slembi(i, 87)) * mjuk(9.4, 12.6, T.current % 15) * (lyf ? 1 : 0); if (f) { o.position.x = lerp(o.position.x, (slembi(i, 88) - 0.5) * 6, f); o.position.y = lerp(o.position.y, 1.4 + (slembi(i, 89) - 0.35) * 3.4, f); o.position.z = lerp(o.position.z, 1.5 + slembi(i, 90) * 2.5, f) } o.scale.setScalar((1 - 0.5 * f) * (h < 0 ? 1 - b.rec : 1)) }}><sphereGeometry args={[0.05, 10, 8]} /></Agnir>
    <Agnir n={BHR * BHS * 2} litur="#fff" ljos={0.12} lita={(i, c) => { const k = Math.floor((i % (BHR * BHS)) / BHS), x = B.current.L - 0.07 - k * BBIL; c.copy(x < nytt() - 0.12 ? litur[2] : litur[i % 2]) }} f={(i, _t, o) => { const h = i < BHR * BHS ? 1 : -1, m = i % (BHR * BHS), k = Math.floor(m / BHS), b = B.current, x = b.L - 0.07 - k * BBIL; if (x < 0.02) return false; const a = ((m % BHS) / BHS) * Math.PI * 2, e = baktFlotur(b, h * x, a, 0.09, v[0], h); if (lyf && e > 0.16 + 0.12 * slembi(i, 91)) return false; if (lyf && x < nytt() - 0.12 && slembi(i, 92) < 0.3) return false; baktFlotur(b, h * x, a + (Math.PI * 2) / BHS, 0.09, v[1], h); bjalki(o, 0.149) }}><capsuleGeometry args={[0.03, 0.1, 4, 8]} /></Agnir>
    <Agnir n={BHR * BTS * 2} litur="#4fd0e0" ljos={0.45} f={(i, _t, o) => { const h = i < BHR * BTS ? 1 : -1, m = i % (BHR * BTS), k = Math.floor(m / BTS), b = B.current, x = b.L - 0.07 - k * BBIL, y = x - BBIL; if (y < 0.02) return false; if (lyf && y < nytt()) return false; const a = (((m % BTS) + (k % 2) * 0.5) / BTS) * Math.PI * 2, e = baktFlotur(b, h * x, a, 0.09, v[0], h); if (lyf && e > 0.1) return false; baktFlotur(b, h * y, a, 0.09, v[1], h); bjalki(o, 0.16) }}><capsuleGeometry args={[0.018, 0.13, 4, 8]} /></Agnir>
    {[0, 1].map((e) => <Agnir key={e} n={12} litur={e ? '#ffe15a' : '#5fd07a'} ljos={e ? 0.9 : 0.35} f={(i, t, o) => { const b = B.current; if (b.c > 0.9 || b.k > 0.5) return false; if (e && !lyf) return false; const h = i % 2 ? 1 : -1, a = (i / 12) * Math.PI * 2 + (lyf ? 0 : t * 0.35 * h), x = h * (0.08 + slembi(i, 93) * Math.max(0.05, b.L - BLEN)); if (!e) baktFlotur(b, x, a, 0.02, o.position, h); else { const k = mjuk(0.2 + slembi(i, 94) * 1.6, 1.4 + slembi(i, 94) * 1.6, T.current); baktFlotur(b, x, a, lerp(2.2, 0.17, k), o.position, h) } o.rotation.set(i, i * 2 + (lyf ? 0 : t), 0); o.scale.setScalar(1 - mjuk(0.6, 0.9, b.c)) }}>{e ? <capsuleGeometry args={[0.055, 0.11, 6, 12]} /> : <primitive object={blob} attach="geometry" />}</Agnir>)}
  </group>
    <Agnir n={70} litur="#ffe15a" ljos={0.85} f={(i, t, o) => { if (!lyf) return false; const a = slembi(i, 95) * 6.283 + t * 0.06, q = (slembi(i, 96) - 0.5) * 7; o.position.set(q + 0.2 * Math.sin(t * 0.6 + i), Math.cos(a) * (1.5 + slembi(i, 97) * 1.1), Math.sin(a) * (1.5 + slembi(i, 97))); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.8 * mjuk(0, 1.2, T.current)) }}><capsuleGeometry args={[0.045, 0.09, 6, 12]} /></Agnir>
    <Agnir n={90} litur="#8fcfff" ljos={0.6} gegn={0.8} f={(i, t, o) => { const b = B.current; if (b.k > 0.3 || b.rec > 0.2) return false; const u = (slembi(i, 98) + t * 0.16) % 1, a = slembi(i, 99) * 6.283, x = (slembi(i, 100) * 2 - 1) * (b.L - 0.2); baktFlotur(b, x, a, lerp(1.3, 0.05, u), o.position); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 8)) }}><sphereGeometry args={[0.032, 10, 8]} /></Agnir>
    <Merki position={[-1.1, -0.95, 0.4]} hlid={-140} texti="Frumuveggur" flokkur="lina" />
    <Merki position={lyf && fasi ? [0.1, 1.5, 1.4] : [0.05, 1.05, 0.2]} hlid={50} texti={!lyf ? 'Nýr veggur bætist við' : ['Krosstengin vantar', 'Himnan bungast út', 'Bakterían springur'][fasi]} flokkur="lina fremst" />
  </group>
}
/* ---------- Ónæmi: þær sem lifa af fjölga sér ---------- */
const STOFN = (() => {
  const u: { x: number; y: number; z: number; h: number; f: number; d: number }[] = []
  for (let i = 0; u.length < 78 && i < 4000; i++) { const x = (slembi(i, 101) - 0.5) * 8.4, y = (slembi(i, 102) - 0.5) * 5.6; if ((x / 4.2) ** 2 + (y / 2.8) ** 2 > 1 || u.some((q) => Math.hypot(q.x - x, q.y - y) < 0.68)) continue; u.push({ x, y, z: (slembi(i, 103) - 0.5) * 1.6, h: slembi(i, 104) * 3.14, f: -1, d: 0 }) }
  const fr = [[-1.7, 0.7], [1.9, -0.9]].map(([x, y]) => u.reduce((m, q, i) => (Math.hypot(q.x - x, q.y - y) < Math.hypot(u[m].x - x, u[m].y - y) ? i : m), 0))
  const inni = new Set(fr); while (inni.size < u.length) { let b = [9e9, 0, 0]; for (const j of inni) u.forEach((q, i) => { if (inni.has(i)) return; const d = Math.hypot(q.x - u[j].x, q.y - u[j].y) + u[j].d * 0.55; if (d < b[0]) b = [d, i, j] }); u[b[1]].f = b[2]; u[b[1]].d = u[b[2]].d + 1; inni.add(b[1]) } return u })()
const STFRAE = STOFN.flatMap((q, i) => (q.f < 0 ? [i] : [])), STMAX = Math.max(...STOFN.map((q) => q.d)), STNAEM = STOFN.reduce((m, q, i) => (q.f >= 0 && Math.hypot(q.x - 0.6, q.y - 1.5) < Math.hypot(STOFN[m].x - 0.6, STOFN[m].y - 1.5) ? i : m), STOFN.findIndex((q) => q.f >= 0))
export function Stofninn({ lyf }: { lyf: boolean }) {
  const T = useRef(0), sl = useRef(lyf), litir = useMemo(() => ['#ffe15a', '#77727f'].map((x) => new THREE.Color(x)), []), lifir = useRef(new Float32Array(STOFN.length))
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); STOFN.forEach((q, i) => { lifir.current[i] = q.f < 0 ? 1 : lyf ? mjuk(5 + (q.d / STMAX) * 8 - 0.9, 5 + (q.d / STMAX) * 8 + 0.4, T.current) : 0 }) })
  const deyr = (i: number) => 1.4 + slembi(i, 105) * 3, sveifla = (i: number, t: number, o: THREE.Object3D) => { const q = STOFN[i]; o.position.set(q.x + 0.05 * Math.sin(t * 0.8 + i), q.y + 0.05 * Math.cos(t * 0.7 + i * 2), q.z); o.rotation.set(0.25 * Math.sin(t * 0.5 + i), 0, q.h + 0.12 * Math.sin(t * 0.6 + i * 3)) }
  const nalaegt = (x: number, y: number) => STOFN.some((q, j) => lifir.current[j] > 0.6 && Math.hypot(q.x - x, q.y - y) < 0.52)
  const lyfid = (i: number, t: number) => [((slembi(i, 106) + t * 0.012 * (0.4 + slembi(i, 107))) % 1 - 0.5) * 8.6 + 0.2 * Math.sin(t * 0.7 + i), (slembi(i, 108) - 0.5) * 5.8 + 0.25 * Math.cos(t * 0.5 + i)]
  const tt = useRef(0)
  return <group position={[0.8, -0.1, 0]} rotation={[-0.18, -0.12, 0]}>
    <Agnir n={STOFN.length} litur="#f0a566" ljos={0.12} f={(i, t, o) => { if (STOFN[i].f < 0) return false; const k = lyf ? T.current - deyr(i) : -1; if (k > 0.55) return false; sveifla(i, t, o); o.scale.setScalar(lyf ? 1 : mjuk(0, 0.8, T.current)); if (k > 0) o.scale.set(1 + 1.1 * mjuk(0, 0.55, k), 1 + 0.4 * mjuk(0, 0.55, k), 1 + 1.1 * mjuk(0, 0.55, k)) }}><capsuleGeometry args={[0.15, 0.36, 12, 24]} /></Agnir>
    <Agnir n={STOFN.length * 9} litur="#f7c79a" ljos={0.3} f={(i, _t, o) => { const j = Math.floor(i / 9), q = STOFN[j]; if (!lyf || q.f < 0) return false; const k = (T.current - deyr(j) - 0.5) / 1.6; if (k < 0 || k > 1) return false; const a = slembi(i, 109) * 6.283, r = 0.15 + 0.6 * mjuk(0, 1, k); o.position.set(q.x + Math.cos(a) * r, q.y + Math.sin(a) * r, q.z + (slembi(i, 110) - 0.3) * r); o.rotation.set(i, i * 2, 0); o.scale.setScalar(1 - k) }}><icosahedronGeometry args={[0.06, 1]} /></Agnir>
    <Agnir n={STOFN.length} litur="#a86cf2" ljos={0.22} f={(i, t, o) => { const k = lifir.current[i], q = STOFN[i]; if (k <= 0.01) return false; sveifla(i, t, o); if (q.f >= 0) { const m = STOFN[q.f]; o.position.x = lerp(m.x, o.position.x, k); o.position.y = lerp(m.y, o.position.y, k); o.position.z = lerp(m.z, o.position.z, k); o.scale.setScalar(0.55 + 0.45 * k) } }}><capsuleGeometry args={[0.15, 0.36, 12, 24]} /></Agnir>
    <Agnir n={STOFN.length * 3} litur="#4fe0c8" ljos={0.6} f={(i, t, o) => { const j = Math.floor(i / 3), q = STOFN[j]; if (lifir.current[j] < 0.95) return false; const a = t * (0.5 + 0.4 * slembi(i, 111)) + i * 2.1; o.position.set(q.x + Math.cos(a) * 0.42, q.y + Math.sin(a) * 0.42, q.z + 0.15 * Math.sin(a * 1.7)); o.rotation.set(a, i, 0) }}><icosahedronGeometry args={[0.048, 2]} /></Agnir>
    <Agnir n={150} litur="#fff" ljos={0.6} lita={(i, c) => { const [x, y] = lyfid(i, tt.current); c.copy(litir[nalaegt(x, y) ? 1 : 0]) }} f={(i, t, o) => { tt.current = t; if (!lyf) return false; const [x, y] = lyfid(i, t); o.position.set(x, y + 3 * (1 - mjuk(0, 1.3, T.current)), (slembi(i, 112) - 0.3) * 1.8); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(mjuk(0, 0.8, T.current)) }}><capsuleGeometry args={[0.036, 0.07, 6, 10]} /></Agnir>
    <Merki position={[STOFN[STFRAE[0]].x, STOFN[STFRAE[0]].y, STOFN[STFRAE[0]].z + 0.2]} hlid={-130} texti={lyf ? 'Þær ónæmu fjölga sér' : 'Ónæm baktería'} flokkur="lina fremst" />{!lyf && <Merki position={[STOFN[STNAEM].x, STOFN[STNAEM].y, STOFN[STNAEM].z + 0.2]} hlid={50} texti="Næmar bakteríur" flokkur="lina" />}
  </group>
}

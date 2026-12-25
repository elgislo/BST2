import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ka: kalk. op: hve mikið lokan opnast. p: hæsti þrýstingur í vinstri slegli. v: þykkt veggjar. h: holið. kr: hve mikið slegillinn dregst saman. ny: ný loka. */
const STIG = [
  { ka: 0, op: 1, p: 120, v: 0.3, h: 0.5, kr: 0.45, ny: 0, merki: 'Lokan opnast vel' },
  { ka: 0.35, op: 0.88, p: 125, v: 0.3, h: 0.5, kr: 0.45, ny: 0, merki: 'Kalk á lokublöðum' },
  { ka: 0.7, op: 0.5, p: 165, v: 0.42, h: 0.46, kr: 0.45, ny: 0, merki: 'Opið þrengist' },
  { ka: 0.95, op: 0.3, p: 200, v: 0.6, h: 0.38, kr: 0.45, ny: 0, merki: 'Stíf lokublöð' },
  { ka: 1, op: 0.24, p: 200, v: 0.52, h: 0.66, kr: 0.16, ny: 0, merki: 'Mjótt op' },
  { ka: 0, op: 1, p: 120, v: 0.5, h: 0.42, kr: 0.45, ny: 1, merki: 'Ný loka' },
]
const R = 1.75, NU = 30, NV = 16, NW = 150, NP = 34, HRINGUR = 1.15, N = 300, TAU = Math.PI * 2
/** Ósæðin bungar út á bak við hverja blöðku. */
const bunga = (w: number) => 1 + 0.13 * Math.abs(Math.sin(1.5 * (w - Math.PI / 6))) ** 0.9
/** Þrír þríhyrndir vasar: grunnlínan liggur í boga á veggnum og frjálsa brúnin mætist í miðjunni. */
function blada(c: number, u: number, v: number, op: number, o: THREE.Vector3) {
  const w0 = Math.PI / 6 + (c * TAU) / 3, w = w0 + (u * TAU) / 3, s = Math.sin(Math.PI * u), rb = R * (1 + (bunga(w) - 1) * 0.5), wm = w0 + TAU / 6
  const bx = Math.cos(w) * rb, bz = Math.sin(w) * rb, by = 0.2 - 1.2 * s ** 0.75
  const k = u < 0.5 ? 1 - u * 2 : u * 2 - 1, wk = u < 0.5 ? w0 : w0 + TAU / 3, lx = Math.cos(wk) * R * k + Math.cos(wm) * 0.035 * s, lz = Math.sin(wk) * R * k + Math.sin(wm) * 0.035 * s, ly = 0.2 - 0.3 * s
  const ro = R * lerp(1, 0.86, s), ox = Math.cos(w) * ro, oz = Math.sin(w) * ro, oy = 0.28 + 0.12 * s
  const ex = lerp(lx, ox, op), ez = lerp(lz, oz, op), ey = lerp(ly, oy, op), b = Math.sin(Math.PI * v) * s
  o.set(lerp(bx, ex, v) - Math.cos(wm) * 0.1 * b * op, lerp(by, ey, v) - 0.38 * b * (1 - op) + 0.02, lerp(bz, ez, v) - Math.sin(wm) * 0.1 * b * op)
}
const KALK = Array.from({ length: 78 }, (_, i) => ({ c: i % 3, u: 0.5 + (slembi(i, 1) - 0.5) * 0.74, v: 0.1 + 0.78 * slembi(i, 2), s: 0.55 + 0.9 * slembi(i, 3), m: slembi(i, 4) }))
const slag = (f: number) => mjuk(0.05, 0.13, f) - mjuk(0.4, 0.49, f)
export function Lokan({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), KA = useMjukt(a.ka, 0.6), OP = useMjukt(a.op, 0.8), P = useMjukt(a.p, 0.8), V = useMjukt(a.v, 0.6), H = useMjukt(a.h, 0.6), KR = useMjukt(a.kr, 0.7), NY = useMjukt(a.ny, 1), T = useRef(0), ferd = useRef(0), opid = useRef(0), grind = useRef<THREE.Group>(null), blod = useRef<THREE.Mesh>(null), v = useMemo(() => new THREE.Vector3(), [])
  const veggur = useVef({ a: '#e88a78', b: '#a84440', tid: 2.4, hryf: 0.015, gljai: 0.55, tvihlida: true }), vodvi = useVef({ a: '#c4524a', b: '#7e2428', tid: 4, hryf: 0.035, gljai: 0.45 }), kalk = useVef({ a: '#efdfb4', b: '#a88c58', tid: 6, hryf: 0.05, gljai: 0.35 })
  const e = useMemo(() => ({ blada: new THREE.MeshPhysicalMaterial({ color: '#dc9c86', roughness: 0.5, clearcoat: 0.35, side: THREE.DoubleSide }), blod: new THREE.MeshPhysicalMaterial({ color: '#c8242e', roughness: 0.25, clearcoat: 0.8 }), rk: new THREE.MeshPhysicalMaterial({ color: '#dc2a32', emissive: '#7a1018', emissiveIntensity: 0.4, roughness: 0.4, clearcoat: 0.5 }), malmur: new THREE.MeshPhysicalMaterial({ color: '#c8d4e4', metalness: 0.85, roughness: 0.25 }) }), []), gul = useMemo(() => new THREE.Color('#c4a070'), []), ljos = useMemo(() => new THREE.Color('#dc9c86'), [])
  const steinn = useMemo(() => { const g = new THREE.IcosahedronGeometry(0.17, 5), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.16 * Math.sin(x * 31 + y * 17) + 0.13 * Math.sin(y * 37 - z * 23); p.setXYZ(i, x * k, y * k * 0.8, z * k) } g.computeVertexNormals(); return g }, [])
  /** Ósæðarrótin. Veggurinn er skorinn lægri að framan svo sjáist niður í lokuna. */
  const rot = useMemo(() => {
    const p: number[] = [], ix: number[] = [], M = 30, W = NW + 1
    for (let j = 0; j <= M; j++) for (let i = 0; i <= NW; i++) {
      const w = (i / NW) * TAU, aftan = mjuk(0.55, -0.75, Math.sin(w)), hatt = lerp(0.42, 2.1, aftan), nidur = -1.75, k = j / M, inn = k < 0.5, q = inn ? k * 2 : 2 - k * 2, y = lerp(nidur, hatt, q)
      const bu = lerp(1, bunga(w), mjuk(-1.25, -0.4, y) * mjuk(1.3, 0.3, y)), r = R * bu * lerp(1, 0.9, mjuk(0.9, 2, y)) + (inn ? 0 : 0.2); p.push(Math.cos(w) * r, y, Math.sin(w) * r)
    }
    for (let j = 0; j < M; j++) for (let i = 0; i < NW; i++) { const q = j * W + i; ix.push(q, q + 1, q + W, q + 1, q + W + 1, q + W) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g
  }, [])
  const blodkur = useMemo(() => [0, 1, 2].map(() => { const g = new THREE.BufferGeometry(), W = NU + 1, ix: number[] = []; for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const q = j * W + i; ix.push(q, q + 1, q + W, q + 1, q + W + 1, q + W) } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(W * (NV + 1) * 3), 3)); g.setIndex(ix); return g }), [])
  /** Þversnið af vinstri slegli: hringur úr vöðva með breytilegri þykkt. */
  const hringur = useMemo(() => { const g = new THREE.BufferGeometry(), W = 73, ix: number[] = []; for (let j = 0; j < 24; j++) for (let i = 0; i < 72; i++) { const q = j * W + i; ix.push(q, q + 1, q + W, q + 1, q + W + 1, q + W) } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(W * 25 * 3), 3)); g.setIndex(ix); return g }, [])
  const fas = (t: number) => (((t / HRINGUR) % 1) + 1) % 1
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const f = fas(T.current), k = slag(f); opid.current = k * OP.current; ferd.current += d * k * lerp(1.15, 0.62, OP.current)
    blodkur.forEach((g, c) => { const p = g.attributes.position.array as Float32Array; let q = 0; for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { blada(c, i / NU, j / NV, opid.current, v); p[q++] = v.x; p[q++] = v.y; p[q++] = v.z } g.attributes.position.needsUpdate = true; g.computeVertexNormals() })
    e.blada.color.copy(ljos).lerp(gul, KA.current * 0.8)
    const sl = (mjuk(0.02, 0.3, f) - mjuk(0.45, 0.75, f)) * KR.current, h = H.current * (1 - sl), vg = V.current * (1 + 0.45 * sl), p = hringur.attributes.position.array as Float32Array; let q = 0
    for (let j = 0; j <= 24; j++) for (let i = 0; i <= 72; i++) { const w = (i / 72) * TAU, z = (j / 24) * TAU, cs = Math.cos(z), sn = Math.sin(z), r = h * (1 + (cs < 0 ? 0.05 * Math.sin(w * 7) : 0)) + vg / 2 + (vg / 2) * Math.sign(cs) * Math.abs(cs) ** 0.6; p[q++] = Math.cos(w) * r; p[q++] = Math.sin(w) * r; p[q++] = 0.42 * Math.sign(sn) * Math.abs(sn) ** 0.6 }
    hringur.attributes.position.needsUpdate = true; hringur.computeVertexNormals(); blod.current?.scale.set(h * 1.05, h * 1.05, 0.26)
    if (grind.current) { grind.current.visible = NY.current > 0.03; const g = lerp(0.35, 1, NY.current); grind.current.scale.set(g, 1, g) }
  })
  /** Þrýstingur í slegli og ósæð í mmHg eftir stað í hjartslættinum. */
  const slegill = (f: number) => 8 + (P.current - 8) * slag(f) * (0.86 + 0.14 * Math.sin(Math.PI * mjuk(0.1, 0.42, f)))
  const osaed = (f: number) => { const tregt = 1 - OP.current, topp = lerp(118, 112, tregt); return f > 0.085 && f < 0.46 ? lerp(80, topp, mjuk(0.085, lerp(0.24, 0.36, tregt), f)) : lerp(topp - 6, 80, (((f - 0.46 + 1) % 1) / 0.625)) }
  const X = (i: number) => -3.3 + (i * 7) / N, timi = (x: number) => T.current - (3.7 - x) / 2.5, HAED = (p: number) => (p / 200) * 1.45
  const lina = (o: THREE.Object3D, i: number, F: (f: number) => number) => { const x = X(i), br = 7 / N, y = HAED(F(fas(timi(x)))), dy = HAED(F(fas(timi(x + br)))) - y; o.position.set(x + br / 2, y + dy / 2, 0); o.rotation.z = Math.atan2(dy, br) - Math.PI / 2; o.scale.y = Math.hypot(br, dy) + 0.012 }
  const mj = !(sima && (stig || s))
  return <group position={sima ? [0, 1.05, 0] : [0.65, 0.45, 0]} scale={sima ? 0.5 : 0.94}>
    <group position={sima ? [-0.5, 1.45, 0] : [0.25, 1, 0]} rotation={[0.86, 0.12, 0]} scale={sima ? 0.98 : 1}>
      <mesh geometry={rot} material={veggur} raycast={() => null} />
      {blodkur.map((g, i) => <mesh key={i} geometry={g} material={e.blada} frustumCulled={false} raycast={() => null} />)}
      <Eintok n={KALK.length} geo={steinn} efni={kalk} f={(i, o) => { const c = KALK[i], k = mjuk(c.m * 0.75, c.m * 0.75 + 0.25, KA.current); if (k < 0.03) return false; blada(c.c, c.u, c.v, opid.current, o.position); o.position.y += 0.05; const w = Math.PI / 6 + ((c.c + 0.5) * TAU) / 3; o.position.x += Math.cos(w) * 0.05; o.position.z += Math.sin(w) * 0.05; o.rotation.set(i, i * 2, 0); o.scale.setScalar(k * c.s * (0.55 + 0.6 * KA.current)) }} />
      {/* Grind nýju lokunnar */}
      <group ref={grind}><Eintok n={72} geo={useMemo(() => new THREE.CapsuleGeometry(0.03, 0.56, 6, 10), [])} efni={e.malmur} f={(i, o) => { const r = i % 3, k = Math.floor(i / 3), w = (k + 0.5) * (TAU / 24), h = (k + r) % 2 ? 1 : -1; o.position.set(Math.cos(w) * R * 0.99, -0.85 + r * 0.46, Math.sin(w) * R * 0.99); o.rotation.set(0, -w + Math.PI / 2, 0); o.rotateZ(h * 0.72) }} /></group>
      {/* Rauðkorn þrýstast í gegnum opið þegar slegillinn slær */}
      <Eintok n={150} geo={bf.raudkorn_ein} efni={e.rk} f={(i, o, t) => { const u = (slembi(i, 5) + ferd.current * (0.9 + 0.2 * slembi(i, 6))) % 1, y = lerp(-2.6, 3.1, u), w = slembi(i, 7) * TAU, op = Math.max(0.05, opid.current), n = Math.sqrt(slembi(i, 8)), g = y < 0 ? lerp(op, 0.8, mjuk(0, -1.7, y)) : lerp(op * 0.95, lerp(0.42, 0.8, OP.current), mjuk(0.2, 2.6, y)); if (y > -1.1 && y < 0.35 && opid.current < 0.12) return false; o.position.set(Math.cos(w) * n * g * R * 0.82, y, Math.sin(w) * n * g * R * 0.82); o.rotation.set(t * 2 + i, i, t); o.scale.setScalar(0.105 * Math.min(1, u * 8, (1 - u) * 5)) }} />
    </group>
    <Merki position={sima ? [-0.5, 0.5, 1.7] : [0.25, 0.1, 1.7]} hlid={0} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} />{!sima && <Merki position={[-1.35, 2.35, 0]} hlid={-60} texti="Ósæð" flokkur="lina daufur" />}
    {/* Vinstri slegill í þversniði */}
    <group position={sima ? [2.35, -0.15, 0] : [3.85, 0.75, 0]} rotation={[-0.35, -0.3, 0]} scale={sima ? 0.95 : 1.05}>
      <mesh geometry={hringur} material={vodvi} frustumCulled={false} raycast={() => null} /><mesh ref={blod} rotation={[0, 0, 0]} material={e.blod} raycast={() => null}><sphereGeometry args={[1, 34, 24]} /></mesh>
    </group>
    <Merki position={sima ? [2.35, -1.35, 0.3] : [3.85, -0.62, 0.3]} texti={a.kr < 0.3 ? 'Slegillinn þreytist' : a.v > 0.4 ? (sima ? 'Þykkur slegill' : 'Þykkur slegilveggur') : 'Vinstri slegill'} flokkur={a.v > 0.4 ? '' : 'daufur'} />
    {/* Þrýstingur */}
    <group position={sima ? [-0.2, -3.45, 0.5] : [0.35, -2.75, 0.5]}>
      <Agnir n={N / 2} litur="#ffb04a" ljos={0.35} gegn={0.45} f={(i, _t, o) => { const x = X(i * 2 + 1), f = fas(timi(x)), y0 = HAED(osaed(f)), y1 = HAED(slegill(f)); if (y1 - y0 < 0.05) return false; o.position.set(x, (y0 + y1) / 2, -0.05); o.scale.y = y1 - y0 }}><boxGeometry args={[14 / N, 1, 0.02]} /></Agnir>
      <Agnir n={N} litur="#ff7a6a" ljos={0.5} f={(i, _t, o) => lina(o, i, slegill)}><cylinderGeometry args={[0.028, 0.028, 1, 8]} /></Agnir>
      <Agnir n={N} litur="#8ad0ff" ljos={0.5} f={(i, _t, o) => lina(o, i, osaed)}><cylinderGeometry args={[0.024, 0.024, 1, 8]} /></Agnir>
      <Merki position={[-2.4, 1.72, 0]} texti={a.op < 0.7 ? 'Þrýstingsmunur' : 'Þrýstingur'} flokkur={a.op < 0.7 ? 'fremst' : 'daufur'} />{mj && <><Merki position={[4.25, 0.72, 0]} texti="Ósæð" flokkur="daufur" /><Merki position={[4.25, 0.1, 0]} texti="Slegill" flokkur="daufur" /></>}
    </group>
  </group>
}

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
import { Bordi } from './sameiginlegt/bordi'

/** ga: hálf hæð gatsins í kviðveggnum. sk: stærð sekksins. ly: hve langt lykkjan nær út. sv: lykkjan rennur út og inn. bj: þroti í lykkjunni. ky: blóðið stöðvast. ne: net. */
const STIG = [
  { ga: -0.07, sk: 0, ly: 0, sv: 0, bj: 0, ky: 0, ne: 0, merki: 'Veggurinn heldur' },
  { ga: 0.2, sk: 0.22, ly: 0, sv: 0, bj: 0, ky: 0, ne: 0, merki: 'Lífhimnan smeygir sér út' },
  { ga: 0.36, sk: 0.8, ly: 0.8, sv: 1, bj: 0, ky: 0, ne: 0, merki: 'Lykkjan rennur út og inn' },
  { ga: 0.3, sk: 0.95, ly: 1, sv: 0, bj: 0.7, ky: 0, ne: 0, merki: 'Lykkjan er föst' },
  { ga: 0.27, sk: 1.05, ly: 1, sv: 0, bj: 1, ky: 1, ne: 0, merki: 'Blóðið kemst ekki að' },
  { ga: 0.1, sk: 0.02, ly: 0, sv: 0, bj: 0, ky: 0, ne: 1, merki: 'Net styrkir vegginn' },
]
const GY = -0.45, TAU = Math.PI * 2, K = 90, M = 20
const kr = (p: [number, number, number?][], lokad = false) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], q[2] ?? 0)), lokad, 'centripetal')
/** Kyrrar garnalykkjur inni í kviðarholinu. */
const GARNIR = [
  kr([[-3.35, 3, -0.5], [-2.6, 2.75, -0.35], [-1.6, 2.9, -0.5], [-0.75, 2.6, -0.45], [-0.95, 1.95, -0.35], [-1.9, 1.9, -0.45], [-2.9, 1.85, -0.35], [-3.35, 1.3, -0.5]]),
  kr([[-3.35, 0.55, -0.45], [-2.6, 0.95, -0.35], [-1.75, 1.05, -0.45], [-0.75, 1.25, -0.4], [-0.6, 0.72, -0.5]]),
  kr([[-3.35, -1.55, -0.45], [-2.5, -1.5, -0.35], [-1.5, -1.65, -0.4], [-0.62, -1.75, -0.45], [-0.75, -2.35, -0.4], [-1.8, -2.4, -0.35], [-2.8, -2.35, -0.45], [-3.35, -2.75, -0.45]]),
]
export function Narinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 4 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), GA = useMjukt(a.ga, 0.8), SK = useMjukt(a.sk, 1.1), LY = useMjukt(a.ly, 0.8), SV = useMjukt(a.sv, 1.2), BJ = useMjukt(a.bj, 0.5), KY = useMjukt(a.ky, 0.45), NET = useMjukt(a.ne, 0.7), T = useRef(0), ut = useRef(0), sekk = useRef(0), blod = useRef(0)
  const vodvi = useVef({ a: '#a8483e', b: '#6e2622', tid: 6, hryf: 0.01, gljai: 0.5, tvihlida: true }), fell = useVef({ a: '#c0b8a4', b: '#8a8070', tid: 7, hryf: 0.01, gljai: 0.7, tvihlida: true }), fita = useVef({ a: '#c89a48', b: '#94682a', tid: 5, hryf: 0.018, gljai: 0.5, tvihlida: true }), hud = useVef({ a: '#c88e74', b: '#96604c', tid: 4, hryf: 0.01, gljai: 0.3, tvihlida: true }), lifh = useVef({ a: '#c8a0a8', b: '#986878', tid: 4, hryf: 0.004, gljai: 1, tvihlida: true }), gorn = useVef({ a: '#c87a70', b: '#985048', tid: 2.6, hryf: 0.012, gljai: 0.9 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.8, envMapIntensity: 0.4, ...x }); return { lykkja: m('#ffffff', { vertexColors: true, roughness: 0.3, clearcoat: 1 }), hol: m('#4a1c24', { roughness: 0.8, clearcoat: 0, side: THREE.DoubleSide }), bak: m('#3a141c', { roughness: 0.9, clearcoat: 0 }), hengi: m('#b88450', { roughness: 0.5, side: THREE.DoubleSide }), net: m('#8ab8e0', { emissive: '#2a5a88', emissiveIntensity: 0.5, roughness: 0.3 }) } }, [])
  const LIT = useMemo(() => ({ heil: new THREE.Color('#c4766c'), bolgin: new THREE.Color('#c0303a'), dau: new THREE.Color('#2e1226'), c: new THREE.Color() }), [])
  const G = useMemo(() => {
    const g = new THREE.BufferGeometry(), ix: number[] = []; for (let i = 0; i < K; i++) for (let j = 0; j < M; j++) { const p = i * (M + 1) + j; ix.push(p, p + 1, p + M + 1, p + 1, p + M + 2, p + M + 1) }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((K + 1) * (M + 1) * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array((K + 1) * (M + 1) * 3), 3)); g.setIndex(ix)
    const garnir = GARNIR.map((c, k) => { const q = new THREE.TubeGeometry(c, 160, 0.3, 24), P = q.attributes.position, N = q.attributes.normal; for (let i = 0; i < P.count; i++) { const u = Math.floor(i / 25) / 160, w = 0.022 * Math.sin(u * 95 + k); P.setXYZ(i, P.getX(i) + N.getX(i) * w, P.getY(i) + N.getY(i) * w, P.getZ(i) + N.getZ(i) * w) } q.computeVertexNormals(); return q })
    return { g, garnir, kula: new THREE.SphereGeometry(1, 18, 14), thrad: new THREE.CylinderGeometry(0.014, 0.014, 1, 8), bak: new THREE.PlaneGeometry(3.6, 6.4) }
  }, [])
  const v = useMemo(() => new THREE.Vector3(), []), t0 = useMemo(() => new THREE.Vector3(), []), n0 = useMemo(() => new THREE.Vector3(), []), b0 = useMemo(() => new THREE.Vector3(), []), Z = useMemo(() => new THREE.Vector3(0, 0, 1), [])
  /** Miðlína lykkjunnar. Báðir armar fara út um gatið, annar fyrir ofan hinn. */
  const midja = useRef(kr([[0, 0], [1, 0], [2, 0]])), aed = useRef(kr([[0, 0], [1, 0], [2, 0]]))
  /** Bunga á fitu og húð yfir sekknum. */
  const bunga = (y: number) => 0.95 * sekk.current * Math.exp(-(((y - GY + 0.3 * sekk.current) / 0.95) ** 2))
  const hol = (y: number) => 0.12 * Math.cos(y * 0.5)
  /** Lífhimnan: niður innan á veggnum, út í sekkinn og aftur inn. */
  const himna = useRef<THREE.Vector3[]>([])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const w = 0.5 - 0.5 * Math.cos(T.current * 1.1), k = mjuk(0.12, 0.88, w); ut.current = LY.current * lerp(1, k, SV.current); sekk.current = SK.current * lerp(1, 0.55 + 0.45 * k, SV.current); blod.current += d * 0.16 * (1 - 0.35 * BJ.current) * (1 - KY.current)
    const S = sekk.current, g = Math.max(0, GA.current), R = 0.14 + 0.72 * S, cx = 0.9 + 0.62 * S, cy = GY - 0.28 * S, P: [number, number][] = [[hol(3.2), 3.2], [hol(1.6), 1.6], [hol(GY + g + 0.5), GY + g + 0.5], [hol(GY) + 0.1, GY + g + 0.04]]
    if (S > 0.04) { P.push([0.55, GY + g * 0.86]); for (let i = 0; i <= 8; i++) { const h = lerp(2.35, -2.35, i / 8); P.push([cx + Math.cos(h) * R * 1.02, cy + Math.sin(h) * R * 0.96]) } P.push([0.55, GY - g * 0.86]) } else P.push([hol(GY) + 0.1, GY])
    P.push([hol(GY) + 0.1, GY - g - 0.04], [hol(GY - g - 0.5), GY - g - 0.5], [hol(-2), -2], [hol(-3.2), -3.2]); himna.current = kr(P).getSpacedPoints(120)
    // Lykkjan
    const L = ut.current, br = lerp(0.42, g * 0.5, mjuk(0.15, 0.5, L)), tip = lerp(-0.42, cx + R * 0.52, L), q = R * 0.6 * mjuk(0.35, 1, L)
    midja.current = kr([[-3.3, 0.1, -0.3], [-2.3, 0.22, -0.1], [-1.35, 0.12, 0], [lerp(-0.85, -0.35, L), lerp(0.05, GY + 0.32, L), 0.05], [lerp(-0.62, 0.42, L), lerp(-0.12, GY + br, L), 0.08], [lerp(-0.5, 1.05 + 0.2 * S, L), lerp(-0.28, cy + q, L), 0.1], [tip, lerp(GY, cy, L), 0.1], [lerp(-0.5, 1.05 + 0.2 * S, L), lerp(-0.62, cy - q, L), 0.1], [lerp(-0.62, 0.42, L), lerp(-0.8, GY - br, L), 0.08], [lerp(-0.85, -0.35, L), lerp(-0.92, GY - 0.35, L), 0.05], [-1.35, -0.95, 0], [-2.3, -0.75, -0.1], [-3.3, -0.85, -0.3]])
    aed.current = kr([[-3.2, -0.4, 0.2], [-1.5, -0.42, 0.24], [lerp(-0.95, -0.2, L), GY, 0.26], [lerp(-0.85, 0.42, L), GY, 0.26], [lerp(-0.75, 0.95, L), lerp(GY, (GY + cy) / 2, L), 0.28], [lerp(-0.66, tip - 0.28, L), lerp(GY, cy, L), 0.3]])
    const pos = G.g.attributes.position.array as Float32Array, col = G.g.attributes.color.array as Float32Array, c = midja.current; let m = 0
    for (let i = 0; i <= K; i++) {
      const u = i / K; c.getPointAt(u, v); c.getTangentAt(u, t0); n0.crossVectors(Z, t0).normalize(); b0.crossVectors(t0, n0)
      const uti = mjuk(0.7, 1.05, v.x), ihals = Math.exp(-(((v.x - 0.42) / 0.34) ** 2)) * mjuk(0.2, 0.6, L), r = lerp(lerp(0.3, 0.235 + 0.07 * BJ.current, uti), Math.max(0.08, g * 0.46), ihals) + 0.016 * Math.sin(u * 130 - T.current * 1.5 * (1 - KY.current)) * (1 - ihals), innan = mjuk(0.1, -0.5, v.x) * BJ.current * 0.07
      LIT.c.copy(LIT.heil).lerp(LIT.bolgin, BJ.current * Math.max(uti, ihals * 0.7)).lerp(LIT.dau, KY.current * mjuk(0.5, 0.95, v.x) * 0.92)
      for (let j = 0; j <= M; j++) { const h = (j / M) * TAU, x = Math.cos(h) * (r + innan), y = Math.sin(h) * (r + innan); pos[m] = v.x + n0.x * x + b0.x * y; col[m++] = LIT.c.r; pos[m] = v.y + n0.y * x + b0.y * y; col[m++] = LIT.c.g; pos[m] = v.z + n0.z * x + b0.z * y; col[m++] = LIT.c.b }
    }
    G.g.attributes.position.needsUpdate = true; G.g.attributes.color.needsUpdate = true; G.g.computeVertexNormals()
  })
  const lk = () => sekk.current * 7 + GA.current * 11, hreyf = () => sekk.current * 7 + GA.current * 11 + ut.current * 0.01
  /** Lag í veggnum fyrir ofan (h = 1) og neðan (h = −1) gatið, ávalt við endann. */
  const lagid = (h: 1 | -1, x0: number, x1: number, auka = 0) => (u: number): [number, number, number, number] => { const e0 = GY + h * (GA.current + auka), q = h > 0 ? 1 - u : u, y = lerp(e0, h * 3.2, q), k = Math.sqrt(Math.min(1, Math.abs(y - e0) / 0.24 + 0.002)), m = (x0 + x1) / 2 + hol(y), b = ((x1 - x0) / 2) * k; return [m - b, y, m + b, y] }
  const H = (i: number) => himna.current[Math.max(0, Math.min(120, i))] ?? v.set(0, 0, 0)
  const virk = stig || s
  return <group position={sima ? [-0.12, 0.72, 0] : [0.95, 0.15, 0]} scale={sima ? 0.52 : 1}>
    <group rotation={[0.03, sima ? -0.08 : -0.14, 0]}>
      <mesh geometry={G.bak} material={e.bak} position={[-1.75, 0, -1]} raycast={() => null} />
      {G.garnir.map((g, i) => <mesh key={i} geometry={g} material={gorn} raycast={() => null} />)}
      {/* Endar lykkjanna sem sjást */}
      <Eintok n={8} geo={G.kula} efni={gorn} kyrr f={(i, o) => { if (i < 6) GARNIR[i >> 1].getPoint(i % 2, o.position); else o.position.set(-3.3, i === 6 ? 0.1 : -0.85, -0.3); o.scale.set(0.2, 0.3, 0.3) }} />
      {/* Kviðveggurinn: vöðvi og sinafell með gati, svo fita og húð */}
      {([1, -1] as const).map((h) => <group key={h}><Bordi n={70} m={10} dypt={1.1} bunga={0.05} f={lagid(h, 0.12, 0.62)} efni={vodvi} lykill={lk} /><Bordi n={70} m={6} dypt={1.1} bunga={0.03} f={lagid(h, 0.62, 0.78, 0.02)} efni={fell} lykill={lk} /></group>)}
      <group position={[0, 0, -0.06]}><Bordi n={110} m={12} dypt={1.05} bunga={0.06} f={(u) => { const y = lerp(3.2, -3.2, u); return [0.74 + hol(y), y, 1.4 + hol(y) + bunga(y), y] }} efni={fita} lykill={lk} /></group>
      <Bordi n={110} m={6} dypt={1.1} bunga={0.03} f={(u) => { const y = lerp(3.2, -3.2, u), x = 1.4 + hol(y) + bunga(y); return [x, y, x + 0.14, y] }} efni={hud} lykill={lk} />
      {/* Sekkurinn úr lífhimnunni */}
      <group position={[0, 0, 0.0]}><Bordi n={50} m={2} dypt={0} bunga={0} f={(u) => { const p = H(Math.round(lerp(28, 60, u))), q = H(Math.round(lerp(92, 60, u))); return sekk.current < 0.05 ? [0, 0, 0, 0] : [q.x, q.y, p.x, p.y] }} efni={e.hol} lykill={hreyf} /></group>
      <group position={[0, 0, 0.09]}><Bordi n={120} m={4} dypt={0.3} bunga={0.03} f={(u) => { const i = Math.round(u * 120), p = H(i), q = H(i - 1), r = H(i + 1), dx = r.x - q.x, dy = r.y - q.y, L = Math.hypot(dx, dy) || 1, w = 0.045; return [p.x + (dy / L) * w * 0.2, p.y - (dx / L) * w * 0.2, p.x - (dy / L) * w, p.y + (dx / L) * w] }} efni={lifh} lykill={hreyf} /></group>
      {/* Hengið með æðunum og lykkjan sjálf */}
      <mesh geometry={G.g} material={e.lykkja} frustumCulled={false} raycast={() => null} />
      <Bordi n={60} m={4} dypt={0.05} bunga={0.02} f={(u) => { aed.current.getPointAt(u, v); const w = lerp(0.24, Math.max(0.05, GA.current * 0.22), mjuk(-0.6, 0.3, v.x)) * (1 - 0.6 * mjuk(0.8, 1, u)); return [v.x, v.y - w, v.x, v.y + w] }} efni={e.hengi} lykill={() => T.current} />
      <Agnir n={38} litur="#ff3a3a" ljos={0.35} f={(i, _t, o) => { const w = slembi(i, 1) + blod.current, u = w - Math.floor(w), st = KY.current > 0.3 && slembi(i, 2) < KY.current; aed.current.getPointAt(st ? u * 0.5 : u, o.position); o.position.y += 0.07 * (GA.current > 0.2 ? 1 : 0.7); o.position.z += 0.2; o.rotation.set(i, u * 9, 0); o.scale.setScalar(0.075 * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
      <Agnir n={34} litur="#6a5ad8" ljos={0.3} f={(i, _t, o) => { const w = slembi(i, 3) - blod.current * (1 - 0.7 * BJ.current), u = w - Math.floor(w), f = BJ.current > 0.4 && slembi(i, 4) < 0.75 ? lerp(0.62, 1, u) : u; aed.current.getPointAt(f, o.position); o.position.y -= 0.07 * (GA.current > 0.2 ? 1 : 0.7); o.position.z += 0.2; o.rotation.set(i, u * 9, 0); o.scale.setScalar(0.07 * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
      {/* Net */}
      <Eintok n={11} geo={G.thrad} efni={e.net} f={(i, o) => { const k = mjuk(i * 0.05, i * 0.05 + 0.4, NET.current); if (k < 0.03) return false; const y = GY + (i - 5) * 0.21; o.position.set(0.86 + hol(y), y, -0.45); o.rotation.x = Math.PI / 2; o.scale.set(2.6, 1.15 * k, 2.6) }} />
      <Eintok n={6} geo={G.thrad} efni={e.net} f={(i, o) => { const k = mjuk(0.3, 1, NET.current); if (k < 0.03) return false; o.position.set(0.87 + hol(GY), GY, 0.1 - i * 0.22); o.scale.set(2.6, 2.15 * k, 2.6) }} />
      <Merki position={a.ne ? [0.9, 0.35, 0.3] : [[0.55, GY, 0.3], [1.02, -0.52, 0.3], [1.5, -0.65, 0.5], [0.45, -0.42, 0.5], [1.55, -0.7, 0.55], [0, 0, 0]][s === 1 && stig === 1 ? 4 : stig] as [number, number, number]} hlid={sima ? 0 : 150} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${virk ? 'fremst' : ''}`} />
      {!sima && <><Merki position={[-2.1, 2.35, 0.3]} texti="Kviðarhol" flokkur="daufur" /><Merki position={[0.48, 2.5, 0.2]} hlid={150} texti="Vöðvi" flokkur="lina daufur" /><Merki position={[1.1, 1.95, 0.2]} hlid={110} texti="Fita" flokkur="lina daufur" /><Merki position={[1.5, 1.4, 0.2]} hlid={90} texti="Húð" flokkur="lina daufur" /></>}
      {!sima && a.sv === 1 && <Merki position={[-1.6, -0.5, 0.4]} texti="Þrýstingur" flokkur="daufur" />}
    </group>
  </group>
}

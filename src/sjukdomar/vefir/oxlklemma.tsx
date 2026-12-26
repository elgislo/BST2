import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { um } from '../../stodkerfi/lidir/beinasafn'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** bo: vökvi í hálabelg. sw: þykk sin. ri: rifa í sininni. ve: verkur. ly: steri. op: fræst neðan af axlarhyrnunni. ha: hve hátt handleggurinn fer. */
const STIG = [
  { bo: 0, sw: 0, ri: 0, ve: 0, ly: 0, op: 0, ha: 1, merki: 'Sinin rennur frjálst', nar: 'Lyftir án verks' },
  { bo: 0.3, sw: 0.15, ri: 0, ve: 0.3, ly: 0, op: 0, ha: 1, merki: 'Þrýst aftur og aftur', nar: 'Þreyta í öxlinni' },
  { bo: 1, sw: 0.45, ri: 0, ve: 0.9, ly: 0, op: 0, ha: 0.95, merki: 'Belgurinn er þrútinn', nar: 'Sárt um miðja leið' },
  { bo: 0.75, sw: 1, ri: 0.35, ve: 1, ly: 0, op: 0, ha: 0.86, merki: 'Sinin er þykk og slitin', nar: 'Sárt um miðja leið' },
  { bo: 0.6, sw: 0.75, ri: 1, ve: 0.8, ly: 0, op: 0, ha: 0.5, merki: 'Rifa í sininni', nar: 'Kemst ekki hærra' },
  { bo: 0.2, sw: 0.3, ri: 0, ve: 0.15, ly: 0, op: 0, ha: 1, merki: 'Minni þrýstingur', nar: 'Kemst hærra' },
  { bo: 0.12, sw: 0.4, ri: 0, ve: 0.15, ly: 1, op: 0, ha: 0.98, merki: 'Belgurinn hjaðnar', nar: 'Minni verkur í bili' },
  { bo: 0.35, sw: 0.7, ri: 0.25, ve: 0.4, ly: 0, op: 1, ha: 0.95, merki: 'Bilið er víðara', nar: 'Lítill munur á verk' },
]
const CX = 0.55, CY = -1, RK = 1.4, YA = CY + RK + 0.62, HX = 0.94, TUB = 0.92, NS = 72, NM = 44, MIN = new THREE.Vector3(-0.03, 2.79, 0)
type Snid = { x: number; y: number; h: number }
/** Slanga með sporöskjulaga þversnið sem er reiknuð upp á nýtt í hverjum ramma. */
function slanga() { const g = new THREE.BufferGeometry(), ix: number[] = [], W = NM + 1; for (let i = 0; i < NS; i++) for (let j = 0; j < NM; j++) { const a = i * W + j; ix.push(a, a + 1, a + W, a + 1, a + W + 1, a + W) } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NS + 1) * W * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array((NS + 1) * W * 3).fill(1), 3)); g.setIndex(ix); return g }
function fylla(g: THREE.BufferGeometry, f: (u: number) => Snid, d: (u: number) => number, litur?: (u: number, w: number, c: THREE.Color) => void) {
  const P = g.attributes.position.array as Float32Array, C = g.attributes.color.array as Float32Array, c = new THREE.Color(); let q = 0, r = 0
  for (let i = 0; i <= NS; i++) { const u = i / NS, a = f(Math.max(0, u - 0.008)), b = f(Math.min(1, u + 0.008)), m = f(u), dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, e = d(u); for (let j = 0; j <= NM; j++) { const w = (j / NM) * Math.PI * 2, k = Math.cos(w) * m.h; P[q++] = m.x - (dy / l) * k; P[q++] = m.y + (dx / l) * k; P[q++] = Math.sin(w) * e; if (litur) { litur(u, w, c); C[r++] = c.r; C[r++] = c.g; C[r++] = c.b } } }
  g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals()
}
const form = (p: [number, number][], d: number, bev = 0.05) => { const c = new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getSpacedPoints(110).map((v) => new THREE.Vector2(v.x, v.y)); return new THREE.ExtrudeGeometry(new THREE.Shape(c), { depth: d, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 4 }).translate(0, 0, -d) }
const minnka = (p: [number, number][], k: number): [number, number][] => { const n = p.length, F = p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % n]; return s + x * b - a * y }, 0) > 0 ? 1 : -1; return p.map(([x, y], i) => { const [ax, ay] = p[(i + n - 1) % n], [bx, by] = p[(i + 1) % n], dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy); return [x - (dy / l) * k * F, y + (dx / l) * k * F] }) }
/** Upphandleggsbeinið miðað við miðju kúlunnar. Hnjóturinn þar sem sinin festist er utan við kúluna. */
const KULA: [number, number][] = Array.from({ length: 13 }, (_, i) => { const w = 0.95 + (i / 12) * 2.75; return [Math.cos(w + 0.12) * RK, Math.sin(w + 0.12) * RK] as [number, number] })
const BEIN: [number, number][] = [...KULA, [-0.55, -1.5], [-0.28, -2.2], [-0.2, -3], [-0.16, -3.5], [0.8, -3.5], [0.86, -3], [0.98, -2.2], [1.24, -1.2], [1.47, -0.3], [1.5, 0.35], [1.34, 0.72], [1.1, 0.94]]
const HYRNA: [number, number][] = [[-1.35, YA + 0.62], [-0.9, YA + 0.2], [-0.3, YA + 0.04], [0.4, YA], [1.1, YA - 0.02], [1.55, YA + 0.06], [1.72, YA + 0.3], [1.5, YA + 0.56], [0.8, YA + 0.68], [0, YA + 0.76], [-0.8, YA + 1]]
const SKAL: [number, number][] = [[CX - RK - 0.2, CY + 0.95], [CX - RK - 0.34, CY + 0.3], [CX - RK - 0.34, CY - 0.4], [CX - RK - 0.14, CY - 1.02], [CX - RK - 0.6, CY - 1.12], [CX - RK - 1.25, CY - 1.7], [CX - RK - 2.3, CY - 3], [CX - RK - 2.75, CY - 3], [CX - RK - 2.55, CY - 1.4], [CX - RK - 2.4, CY + 0.2], [CX - RK - 2.3, CY + 0.95], [CX - RK - 1.3, CY + 0.72], [CX - RK - 0.6, CY + 0.95]]
/** Öxlin í lóðréttum skurði, horft framan á hana, og handleggurinn allur til hliðar. */
export function Bilid({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 2 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), g = useNet('stod-armur'), T = useRef(0), TH = useRef(0), KR = useRef(0), arm = useRef<THREE.Group>(null), litill = useRef<THREE.Group>(null), hyrna = useRef<THREE.Group>(null), W = useMemo(() => ({ q: new THREE.Quaternion(), Z: new THREE.Vector3(0, 0, 1), A: new THREE.Color(), B: new THREE.Color() }), [])
  const BO = useMjukt(a.bo, 0.7), SW = useMjukt(a.sw, 0.7), RI = useMjukt(a.ri, 0.6), VE = useMjukt(a.ve, 0.9), LY = useMjukt(a.ly, 0.8), OP = useMjukt(a.op, 0.6), HA = useMjukt(a.ha, 0.7)
  const bork = useVef({ a: '#c8b48e', b: '#94805a', tid: 5, hryf: 0.02, gljai: 0.3 }), svamp = useVef({ a: '#a86c58', b: '#6c3a30', tid: 8, hryf: 0.015, gljai: 0.2 }), litid = useVef({ a: '#c8b48e', b: '#94805a', tid: 5, hryf: 0.01, gljai: 0.3 }), hold = useVef({ a: '#b07c66', b: '#805040', tid: 4, hryf: 0.01, gljai: 0.4 })
  const M = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.55, clearcoat: 0.25, envMapIntensity: 0.35, side: THREE.DoubleSide, ...x }); return { vod: m('#ffffff', { vertexColors: true }), del: m('#ffffff', { vertexColors: true }), belg: m('#6cb4d8', { transparent: true, opacity: 0.75, clearcoat: 0.9, roughness: 0.2 }), brj: m('#9cb8c8', { clearcoat: 0.8 }), bogi: m('#ff5a3c', { transparent: true, opacity: 0, emissive: '#ff3a20', emissiveIntensity: 0.6, depthWrite: false }) } }, [])
  const G = useMemo(() => {
    const bogi = (r: number, r2: number, a0: number, a1: number, d: number) => { const sh = new THREE.Shape(); sh.absarc(0, 0, r2, a0, a1, false); sh.absarc(0, 0, r, a1, a0, true); return new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 50 }).translate(0, 0, -d) }
    return { bein: form(BEIN, 1), beinI: form(minnka(BEIN, 0.13), 0.1, 0.02), hyrna: form(HYRNA, 1.1), hyrnaI: form(minnka(HYRNA, 0.12), 0.1, 0.02), skal: form(SKAL, 0.9), skalI: form(minnka(SKAL, 0.12), 0.1, 0.02), brjosk: bogi(RK + 0.02, RK + 0.12, 1.12, 3.65, 0.9), sin: slanga(), belgur: slanga(), delta: slanga(), sarsauki: new THREE.RingGeometry(0.55, 2.3, 40, 1, -0.62, 0.8) }
  }, [])
  const LI = useMemo(() => ({ vod: new THREE.Color('#a03a34'), vod2: new THREE.Color('#7a2826'), sin: new THREE.Color('#cdb88c'), sin2: new THREE.Color('#a08a5c'), sar: new THREE.Color('#c8483c'), del: new THREE.Color('#983630'), blar: new THREE.Color('#5ca8d0'), raud: new THREE.Color('#d46a60') }), [])
  /** Neðra borð axlarhyrnunnar sem fjarlægð frá miðju kúlunnar í stefnu w (0 er beint upp, jákvætt út á við). */
  const thak = (w: number) => { const v = Math.min(w, 0.5), op = OP.current * 0.24; return (YA + op - CY) / Math.cos(v) - 0.07 + Math.max(0, w - 0.5) * 0.9 }
  const festa = () => 0.86 - TH.current
  const sinH = () => 0.15 + 0.07 * SW.current
  const midja = (u: number): Snid => {
    const f = festa(), w0 = Math.min(-0.78, f - 0.12), sk = 0.52, h = sinH();
    if (u < sk) { const k = u / sk, x1 = CX + Math.sin(w0) * (RK + 0.12 + h), y1 = CY + Math.cos(w0) * (RK + 0.12 + h), k2 = k * k * (3 - 2 * k); return { x: lerp(-4.1, x1, k), y: lerp(0.78, y1, k2) + 0.16 * Math.sin(k * Math.PI), h: lerp(0.16, h, k) + 0.34 * Math.sin(Math.PI * Math.min(1, k * 1.12)) ** 1.5 } }
    const k = (u - sk) / (1 - sk), w = lerp(w0, f, k), rif = RI.current * Math.exp(-(((k - 0.72) / 0.13) ** 2)), hh = h * (1 - 0.72 * rif) * lerp(1, 0.75, k), r = RK + 0.12 + hh * 0.96 - 0.16 * mjuk(0.72, 1, k); return { x: CX + Math.sin(w) * r, y: CY + Math.cos(w) * r, h: hh }
  }
  const belgur = (u: number): Snid => { const w = lerp(-0.72, 1.02, u), r0 = RK + 0.14 + 2 * sinH() * (w < festa() + 0.05 ? 1 : 0.55), e = Math.sin(Math.PI * u) ** 0.5, th = 0.05 + 0.26 * BO.current * (0.75 + 0.25 * Math.sin(u * 9 + 1)) + 0.1 * BO.current * KR.current * mjuk(0.62, 0.9, u), h = Math.max(0.025, Math.min(th, (thak(w) - r0) / 2)) * e; return { x: CX + Math.sin(w) * (r0 + h), y: CY + Math.cos(w) * (r0 + h), h } }
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = (T.current + 0.9) % 7.5, l = mjuk(0.3, 3, t) * mjuk(6.9, 4.2, t), th = 0.06 + l * 1.62 * HA.current; TH.current = th; KR.current = mjuk(0.75, 1.25, th)
    if (arm.current) arm.current.rotation.z = th; if (litill.current) um(litill.current, MIN.toArray(), W.q.setFromAxisAngle(W.Z, th))
    if (hyrna.current) { const k = OP.current; hyrna.current.scale.y = 1 - 0.3 * k; hyrna.current.position.y = (YA + 0.76) * 0.3 * k }
    const spenna = 1 - 0.12 * l
    fylla(G.sin, midja, (u) => lerp(0.62, 0.42, mjuk(0.3, 0.6, u)) * spenna, (u, w, c) => { const m = mjuk(0.3, 0.46, u), rond = 0.5 + 0.5 * Math.sin(w * 14 + u * 3); W.A.copy(LI.vod).lerp(LI.vod2, rond * 0.8); W.B.copy(LI.sin).lerp(LI.sin2, rond * 0.8); c.copy(W.A).lerp(W.B, m); const k = (u - 0.52) / 0.48; if (k > 0) c.lerp(LI.sar, Math.min(1, (0.55 * SW.current + 0.8 * RI.current) * Math.exp(-(((k - 0.62) / 0.3) ** 2)))) })
    fylla(G.belgur, belgur, () => 0.36)
    // Axlarvöðvinn frá brún hyrnunnar út fyrir hnjótinn og niður á legginn
    const cx = CX + Math.sin(th) * 3 + Math.cos(th) * 0.92, cy = CY - Math.cos(th) * 3 + Math.sin(th) * 0.92, hx = Math.cos(th * 0.55 + 0.12), hy = Math.sin(th * 0.55 + 0.12)
    const del = (u: number): Snid => { const p: [number, number] = [1.78, YA + 0.34], q: [number, number] = [CX + hx * 2.75, CY + hy * 2.75 + 0.35], v = 1 - u; return { x: v * v * p[0] + 2 * v * u * q[0] + u * u * cx, y: v * v * p[1] + 2 * v * u * q[1] + u * u * cy, h: 0.1 + (0.2 + 0.12 * l) * Math.sin(Math.PI * u) ** 0.7 } }
    fylla(G.delta, del, (u) => 0.3 + 0.3 * Math.sin(Math.PI * u), (u, w, c) => { c.copy(LI.del).lerp(LI.vod2, 0.5 + 0.5 * Math.sin(w * 13 + u * 2)) })
    M.belg.color.copy(LI.blar).lerp(LI.raud, BO.current * 0.75); M.bogi.opacity = VE.current * (0.08 + 0.2 * KR.current * (th < 1.55 ? 1 : 0.6))
  })
  const virk = stig || s, IP: [number, number, number] = sima ? [0.3, 2.35, 0] : [3.6, 0.7, 0], IK = sima ? 0.5 : 0.6
  return <group>
    <group position={sima ? [0.1, -1.45, 0] : [-0.35, 0.3, 0]} scale={sima ? 0.62 : 0.9} rotation={[0.06, -0.14, 0]}>
      <mesh geometry={G.skal} material={bork} raycast={() => null} /><mesh geometry={G.skalI} material={svamp} position={[0, 0, 0.09]} raycast={() => null} />
      <group ref={hyrna}><mesh geometry={G.hyrna} material={bork} position={[0, 0, 0.05]} raycast={() => null} /><mesh geometry={G.hyrnaI} material={svamp} position={[0, 0, 0.14]} raycast={() => null} /></group>
      <group ref={arm} position={[CX, CY, 0]}><mesh geometry={G.bein} material={bork} raycast={() => null} /><mesh geometry={G.beinI} material={svamp} position={[0, 0, 0.09]} raycast={() => null} /><mesh geometry={G.brjosk} material={M.brj} position={[0, 0, 0.06]} raycast={() => null} /></group>
      <mesh geometry={G.sin} material={M.vod} position={[0, 0, -0.18]} frustumCulled={false} raycast={() => null} /><mesh geometry={G.belgur} material={M.belg} position={[0, 0, -0.1]} frustumCulled={false} renderOrder={4} raycast={() => null} /><mesh geometry={G.delta} material={M.del} position={[0, 0, -0.35]} frustumCulled={false} raycast={() => null} />
      {/* Verkur þegar þrýst er á sin og belg */}
      <Agnir n={46} litur="#ff5a3a" ljos={0.9} f={(i, t, o) => { if (slembi(i, 1) > VE.current * (0.12 + 0.88 * KR.current)) return false; const u = (slembi(i, 2) + t * 0.6) % 1, w = lerp(-0.45, 0.6, slembi(i, 3)), v = slembi(i, 4) * 6.283, r = RK + 0.45; o.position.set(CX + Math.sin(w) * r + Math.cos(v) * 0.6 * u, CY + Math.cos(w) * r + Math.sin(v) * 0.5 * u, 0.4 + 0.3 * u); o.scale.setScalar(0.04 * (1 - u)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Agnir n={46} litur="#ffd24a" ljos={0.5} f={(i, t, o) => { if (slembi(i, 5) > LY.current) return false; const p = belgur(0.06 + 0.88 * slembi(i, 6)); o.position.set(p.x + 0.03 * Math.sin(t + i), p.y + p.h * (slembi(i, 7) - 0.5) * 1.6, 0.3); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(0.045) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Merki position={[0.3, YA + (sima ? 1.45 : 1.25), 0.4]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      <Merki position={[0.1, YA + 0.36 + (a.op ? 0.12 : 0), 0.4]} texti="Axlarhyrna" flokkur="daufur" />
      {!sima && <><Merki position={[-2.3, 0.9, 0.5]} texti="Ofankambsvöðvi" flokkur="daufur" /><Merki position={[1.45, YA - 0.12, 0.4]} hlid={70} texti="Hálabelgur" flokkur="lina daufur" /></>}
    </group>
    {/* Handleggurinn allur og svæðið þar sem verkurinn kemur */}
    <group position={IP} scale={IK}><group position={[0, -2.79, 0]}>
      <mesh geometry={g.herdablad} material={litid} raycast={() => null} /><mesh geometry={g.vidbein} material={litid} raycast={() => null} />
      <group ref={litill}><mesh geometry={g.upparmsbein} material={litid} raycast={() => null} /><group rotation={[-1.35, 0, 0]}><mesh geometry={g.oln} material={litid} raycast={() => null} /><mesh geometry={g.sveif} material={litid} raycast={() => null} /><mesh geometry={g.hond} material={hold} raycast={() => null} /></group></group>
      <mesh geometry={G.sarsauki} material={M.bogi} position={[-0.03, 2.79, 0.55]} renderOrder={5} raycast={() => null} />
    </group></group>
    <Merki position={sima ? [-0.9, 3.05, 0.3] : [3.9, 1.75, 0.3]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}

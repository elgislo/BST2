import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** lo: hve lokað kokið er. bo: taugaboð til tungunnar. hr: hrotur. lota: hlé og örvökun skiptast á. gr: gríma. mu: munnstykki. */
const STIG = [
  { lo: 0, bo: 1, hr: 0, lota: 0, gr: 0, mu: 0, merki: 'Kokið er opið', tunga: 'Tungan er spennt' },
  { lo: 0.42, bo: 0.4, hr: 0, lota: 0, gr: 0, mu: 0, merki: 'Kokið þrengist', tunga: 'Tungan slaknar' },
  { lo: 0.74, bo: 0.25, hr: 1, lota: 0, gr: 0, mu: 0, merki: 'Gómurinn titrar', tunga: 'Tungan sígur aftur' },
  { lo: 1, bo: 0.12, hr: 0, lota: 0, gr: 0, mu: 0, merki: 'Kokið er lokað', tunga: 'Tungan liggur aftur' },
  { lo: 1, bo: 0.12, hr: 0, lota: 1, gr: 0, mu: 0, merki: 'Lokast og opnast', tunga: 'Slaknar og spennist' },
  { lo: 0.12, bo: 0.3, hr: 0, lota: 0, gr: 1, mu: 0, merki: 'Loftið heldur opnu', tunga: 'Tungan er slök' },
  { lo: 0.2, bo: 0.3, hr: 0, lota: 0, gr: 0, mu: 1, merki: 'Meira pláss í kokinu', tunga: 'Tungan færist fram' },
]
const TAU = Math.PI * 2, RAMMI = 14, V2 = (p: number[][]) => p.map((q) => new THREE.Vector2(q[0], q[1])), lokud = (p: number[][]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], 0)), true, 'centripetal')
const UTLINA = [[-1.88, 2.3], [-1.7, 3.05], [-0.9, 3.85], [0.4, 4.15], [1.75, 3.8], [2.55, 2.8], [2.55, 1.5], [2.12, 0.4], [1.95, -0.7], [2, -2], [2.1, -2.95], [1.9, -3], [0.8, -3], [-0.4, -3], [-0.5, -2.9], [-0.42, -2.1], [-0.65, -1.6], [-1.5, -1.38], [-2.1, -1.2], [-2.25, -0.8], [-2.08, -0.42], [-2.33, -0.12], [-2.14, 0.08], [-2.38, 0.32], [-2.18, 0.6], [-2.68, 0.76], [-2.62, 0.98], [-2.2, 1.55], [-1.92, 1.95]]
const HOLID = [[-2.42, 0.86], [-2.05, 1.32], [-1.2, 1.62], [-0.2, 1.46], [0.42, 1.18], [0.68, 0.62], [0.71, -0.2], [0.67, -1.1], [0.58, -1.75], [0.5, -2.2], [0.5, -2.9], [0.44, -2.96], [0.1, -2.96], [0.04, -2.9], [0.04, -2.1], [-0.06, -1.65], [-0.2, -1.42], [-0.75, -1.12], [-1.5, -0.78], [-1.86, -0.35], [-1.88, 0.3], [-1.6, 0.5], [-0.9, 0.53], [-0.32, 0.51], [-0.24, 0.61], [-0.32, 0.72], [-1, 0.76], [-1.9, 0.74]]
const KUPA = [[-1.4, 2.3], [-1.25, 2.95], [-0.5, 3.5], [0.45, 3.75], [1.5, 3.45], [2.15, 2.7], [2.16, 1.8], [1.75, 1.3], [1.2, 1.05], [1.15, 0.75], [0.68, 0.8], [0.62, 1.35], [0, 1.72], [-0.9, 1.9]]
const TV = lokud([[-1.72, 0.04], [-1.3, 0.38], [-0.62, 0.43], [-0.12, 0.2], [0.1, -0.35], [0.07, -0.95], [-0.14, -1.36], [-0.72, -1.08], [-1.42, -0.72], [-1.72, -0.3]]).getPoints(72), TL = lokud([[-1.55, -0.02], [-1.12, 0.28], [-0.42, 0.36], [0.14, 0.2], [0.56, -0.3], [0.62, -0.92], [0.12, -1.4], [-0.6, -1.1], [-1.3, -0.74], [-1.6, -0.36]]).getPoints(72)
const kr = (p: number[][]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], q[2] ?? 0)))
const GV = kr([[-0.38, 0.61], [0, 0.54], [0.18, 0.24], [0.22, -0.1]]).getPoints(26), GL = kr([[-0.38, 0.61], [0.18, 0.66], [0.52, 0.34], [0.63, -0.1]]).getPoints(26), SV = kr([[-0.06, -1.5], [0.14, -1.22], [0.3, -0.92]]).getPoints(26), SL = kr([[0, -1.5], [0.36, -1.35], [0.6, -1.12]]).getPoints(26)
const LOFT = kr([[-3.2, 0.55], [-2.5, 0.86], [-1.3, 1.16], [-0.2, 1.1], [0.38, 0.75], [0.47, 0.1], [0.44, -0.7], [0.4, -1.35], [0.27, -2.1], [0.27, -2.9]]), TAUG = kr([[0.95, 1.25, 0.3], [0.85, 0.5, 0.45], [0.5, -0.9, 0.5], [-0.2, -1.1, 0.5], [-0.7, -0.6, 0.42]])
const N = 150
/** Aflöng lögun með mjúka bungu að framan, t.d. gómfilla. */
function slongunet(m = 14) { const g = new THREE.BufferGeometry(), ix: number[] = []; for (let j = 0; j < 26; j++) for (let i = 0; i < m; i++) { const q = j * (m + 1) + i; ix.push(q, q + 1, q + m + 1, q + 1, q + m + 2, q + m + 1) } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(27 * (m + 1) * 3), 3)); g.setIndex(ix); return g }
function setjaSlongu(g: THREE.BufferGeometry, p: (i: number) => [number, number], r: (u: number) => number, d: number, m = 14) {
  const P = g.attributes.position.array as Float32Array; let q = 0
  for (let j = 0; j <= 26; j++) { const a = p(Math.max(0, j - 1)), b = p(Math.min(26, j + 1)), c = p(j), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, R = r(j / 26); for (let i = 0; i <= m; i++) { const w = (i / m) * TAU; P[q++] = c[0] + nx * Math.cos(w) * R; P[q++] = c[1] + ny * Math.cos(w) * R; P[q++] = Math.sin(w) * Math.min(d, R * 3) } }
  g.attributes.position.needsUpdate = true; g.computeVertexNormals()
}
export function Kokid({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), HR = useMjukt(a.hr, 0.9), GR = useMjukt(a.gr, 1), MU = useMjukt(a.mu, 1), BO = useMjukt(a.bo, 0.9), T = useRef(0), LO = useRef(a.lo), VK = useRef(0), and = useRef(0), ferd = useRef(0), O2 = useRef(0.97), byrjun = useRef(0), fyrra = useRef(stig), kjalki = useRef<THREE.Group>(null), grima = useRef<THREE.Group>(null), skinna = useRef<THREE.Group>(null)
  const saga = useRef({ f: Float32Array.from({ length: N + 1 }, (_, i) => Math.sin(1.5 * (i - N) * (RAMMI / N)) * Math.min(1, 2 * (1 - (a.lo === 1 ? 0 : a.lo)))), o: new Float32Array(N + 1).fill(0.97), t: 0 })
  const kjot = useVef({ a: '#b87a66', b: '#8a4a42', tid: 2.2, hryf: 0.012, gljai: 0.35 }), slim = useVef({ a: '#b85a5c', b: '#7c3038', tid: 3, hryf: 0.015, gljai: 0.7, tvihlida: true }), bein = useVef({ a: '#c4ae8c', b: '#8c7452', tid: 5, hryf: 0.04, gljai: 0.3 }), tungav = useVef({ a: '#c85a5e', b: '#8c3038', tid: 7, hryf: 0.02, gljai: 0.75, tvihlida: true }), gomur = useVef({ a: '#d07a74', b: '#98444a', tid: 5, hryf: 0.012, gljai: 0.75, tvihlida: true }), heili = useVef({ a: '#c8908c', b: '#8c4c54', tid: 7, hryf: 0.012, gljai: 0.55 }), brjosk = useVef({ a: '#90a8b4', b: '#5c7480', tid: 4, hryf: 0.01, gljai: 0.5 })
  const e = useMemo(() => ({ glaer: new THREE.MeshPhysicalMaterial({ color: '#5c9cc0', roughness: 0.25, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }), slanga: new THREE.MeshPhysicalMaterial({ color: '#4c7c98', roughness: 0.45, clearcoat: 0.4 }), tonn: new THREE.MeshPhysicalMaterial({ color: '#c8c0ac', roughness: 0.3, clearcoat: 0.6 }), skinna: new THREE.MeshPhysicalMaterial({ color: '#3c8cc0', roughness: 0.3, clearcoat: 0.6 }), taug: new THREE.MeshPhysicalMaterial({ color: '#a88a3c', emissive: '#6a5010', emissiveIntensity: 0.4, roughness: 0.5 }) }), [])
  const form = useMemo(() => {
    const ut = new THREE.Shape(V2(lokud(UTLINA).getPoints(260).map((p) => [p.x, p.y]))), gat = (p: number[][]) => new THREE.Path(V2(lokud(p).getPoints(220).map((q) => [q.x, q.y]))), DYPT = 0.75
    ut.holes.push(gat(HOLID), gat(KUPA)); const sneid = new THREE.ExtrudeGeometry(ut, { depth: DYPT, bevelEnabled: false }); sneid.translate(0, 0, -DYPT)
    const bak = new THREE.ShapeGeometry(new THREE.Shape(V2(lokud(UTLINA).getPoints(200).map((p) => [p.x, p.y])))); bak.translate(0, 0, -DYPT + 0.02)
    const stort = new THREE.Shape(V2(lokud(KUPA.map(([x, y]) => [0.38 + (x - 0.38) * 1.09, 2.3 + (y - 2.3) * 1.1])).getPoints(200).map((p) => [p.x, p.y]))); stort.holes.push(gat(KUPA)); const kupa = new THREE.ExtrudeGeometry(stort, { depth: 0.05, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.03, bevelSegments: 3 })
    const M = 72, R = 12, tunga = new THREE.BufferGeometry(), ix: number[] = []; for (let j = 0; j < R; j++) for (let i = 0; i < M; i++) { const q = j * (M + 1) + i; ix.push(q, q + 1, q + M + 1, q + 1, q + M + 2, q + M + 1) } tunga.setAttribute('position', new THREE.BufferAttribute(new Float32Array((R + 1) * (M + 1) * 3), 3)); tunga.setIndex(ix)
    return { sneid, bak, kupa, tunga, gomur: slongunet(), speldi: slongunet(), taug: new THREE.TubeGeometry(TAUG, 60, 0.028, 8), slanga: new THREE.TubeGeometry(kr([[-2.95, 0.85, 0.1], [-3.3, 0.7, 0.2], [-3.35, 0, 0.3], [-3, -1.2, 0.4], [-3, -2.6, 0.4]]), 60, 0.13, 14) }
  }, [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const t = T.current; if (fyrra.current !== stig) { fyrra.current = stig; byrjun.current = t }
    const f = (t - byrjun.current) % 13, vaknar = a.lota && f > 7.5 ? 1 : 0, mark = vaknar ? 0.02 : a.lo; LO.current += (mark - LO.current) * (1 - Math.exp(-d * (vaknar ? 5 : 1.4))); VK.current += (vaknar - VK.current) * (1 - Math.exp(-d * 5))
    const lo = LO.current, opid = 1 - mjuk(0.45, 0.97, lo); and.current += d * lerp(1.5, 2.6, VK.current); const fl = Math.sin(and.current) * opid * lerp(1, 1.5, VK.current); ferd.current += fl * d * 0.42; O2.current += ((opid > 0.25 ? lerp(0.94, 0.97, opid) : 0.78) - O2.current) * (1 - Math.exp(-d * (opid > 0.25 ? 0.75 : 0.16)))
    const S = saga.current; S.t += d; while (S.t > RAMMI / N) { S.t -= RAMMI / N; S.f.copyWithin(0, 1); S.o.copyWithin(0, 1); S.f[N] = fl + HR.current * 0.13 * Math.sin(t * 47) * Math.max(0, Math.sin(and.current)); S.o[N] = O2.current }
    const tit = HR.current * 0.05 * Math.sin(t * 30) * (0.35 + 0.65 * Math.max(0, Math.sin(and.current))), P = form.tunga.attributes.position.array as Float32Array, fram = -0.17 * MU.current; let q = 0
    const cx = lerp(-0.8, -0.5, lo) + fram, cy = -0.4; for (let j = 0; j <= 12; j++) for (let i = 0; i <= 72; i++) { const r = Math.sin((j / 12) * Math.PI / 2), A = TV[i], B = TL[i]; P[q++] = cx + (lerp(A.x, B.x, lo) + fram - cx) * r; P[q++] = cy + (lerp(A.y, B.y, lo) - cy) * r; P[q++] = -0.25 + 0.52 * Math.cos((j / 12) * Math.PI / 2) ** 0.8 }
    form.tunga.attributes.position.needsUpdate = true; form.tunga.computeVertexNormals()
    setjaSlongu(form.gomur, (i) => [lerp(GV[i].x, GL[i].x, lo) + tit * (i / 26) ** 2 * (0.7 + 0.5 * Math.sin(i * 0.4 - t * 30)), lerp(GV[i].y, GL[i].y, lo)], (u) => lerp(0.12, 0.085, u) * Math.sqrt(Math.max(0, 1 - Math.max(0, (u - 0.88) / 0.12) ** 2)), 0.26)
    setjaSlongu(form.speldi, (i) => [lerp(SV[i].x, SL[i].x, lo) + fram * 0.3, lerp(SV[i].y, SL[i].y, lo)], (u) => 0.065 * Math.sqrt(Math.max(0, 1 - Math.max(0, (u - 0.8) / 0.2) ** 2)), 0.2)
    if (kjalki.current) kjalki.current.position.x = -0.13 * MU.current; if (grima.current) { grima.current.visible = GR.current > 0.03; grima.current.position.x = -0.9 * (1 - GR.current) } if (skinna.current) { skinna.current.visible = MU.current > 0.03; skinna.current.scale.setScalar(Math.max(0.001, MU.current)) }
  })
  const lina = (o: THREE.Object3D, i: number, F: (i: number) => number, br: number) => { const x = i * br, y = F(i), dy = F(i + 1) - y; o.position.set(x + br / 2, y + dy / 2, 0); o.rotation.z = Math.atan2(dy, br) - Math.PI / 2; o.scale.y = Math.hypot(br, dy) + 0.01 }
  const BR = (sima ? 6 : 3) / N, sjukt = stig > 0 || s > 0
  return <group position={sima ? [0.1, 0.8, 0] : [-0.15, -0.35, 0]} scale={sima ? 0.38 : 0.8}>
    <group rotation={[0, 0.1, 0]}>
      <mesh geometry={form.sneid} material={[kjot, slim]} raycast={() => null} /><mesh geometry={form.bak} material={slim} raycast={() => null} /><mesh geometry={form.kupa} material={bein} raycast={() => null} />
      {/* Heilinn frá hlið, ennið til vinstri */}
      <group position={[0.42, 2.62, -0.42]} rotation={[0, -Math.PI / 2, 0]} scale={[0.75, 1.78, 1.78]}><group position={[0, -7.22, 0.1]}>{['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'bru', 'maenukylfa'].map((n) => h[n] && <mesh key={n} geometry={h[n]} material={heili} raycast={() => null} />)}</group></group>
      {/* Hálsliðir, barkabrjósk, kjálki og tennur */}
      {[0.28, -0.24, -0.76, -1.28, -1.8, -2.32, -2.78].map((y, i) => <mesh key={i} position={[1.18 + 0.05 * Math.sin(i), y, 0.02]} rotation={[0, 0, 0.12]} scale={[0.3, 0.19, 0.12]} material={bein} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /></mesh>)}
      {[-2.15, -2.4, -2.65, -2.9].map((y) => <mesh key={y} position={[-0.09, y, 0.02]} scale={[0.07, 0.085, 0.07]} material={brjosk} raycast={() => null}><sphereGeometry args={[1, 18, 14]} /></mesh>)}
      <mesh position={[-1.1, 0.625, 0.02]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.8]} material={bein} raycast={() => null}><capsuleGeometry args={[0.062, 1.4, 8, 18]} /></mesh><mesh position={[-1.93, 0.27, 0.02]} rotation={[0, 0, 0.12]} material={e.tonn} raycast={() => null}><capsuleGeometry args={[0.065, 0.2, 6, 14]} /></mesh>
      <group ref={kjalki}><mesh position={[-1.95, -0.7, 0.02]} rotation={[0, 0, 0.25]} scale={[0.16, 0.36, 0.1]} material={bein} raycast={() => null}><sphereGeometry args={[1, 26, 20]} /></mesh><mesh position={[-1.9, -0.17, 0.02]} rotation={[0, 0, -0.1]} material={e.tonn} raycast={() => null}><capsuleGeometry args={[0.06, 0.18, 6, 14]} /></mesh></group>
      <mesh geometry={form.tunga} material={tungav} frustumCulled={false} raycast={() => null} /><mesh geometry={form.gomur} material={gomur} position={[0, 0, -0.08]} frustumCulled={false} raycast={() => null} /><mesh geometry={form.speldi} material={gomur} position={[0, 0, -0.14]} frustumCulled={false} raycast={() => null} />
      {/* Taug úr heilastofni í tunguna */}
      <mesh geometry={form.taug} material={e.taug} raycast={() => null} />
      <Agnir n={18} litur="#ffd45a" ljos={1.1} r={0.055} f={(i, t, o) => { if (slembi(i, 1) > Math.max(BO.current, VK.current)) return false; const u = (slembi(i, 2) + t * lerp(0.25, 0.6, VK.current)) % 1; TAUG.getPoint(u, o.position); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
      <Agnir n={40} litur="#ffb04a" ljos={1} r={0.05} f={(i, t, o) => { if (VK.current < 0.1) return false; const u = (slembi(i, 3) + t * 0.5) % 1, w = slembi(i, 4) * TAU; o.position.set(0.55 + Math.cos(w) * 1.35 * u, 2.65 + Math.sin(w) * 0.85 * u, 0.3); o.scale.setScalar(VK.current * Math.sin(Math.PI * u)) }} />
      {/* Loftið um nef og kok */}
      <Agnir n={170} litur="#7cd0ff" ljos={0.55} r={0.042} f={(i, _t, o) => { const u = (((slembi(i, 5) + ferd.current) % 1) + 1) % 1, lo = LO.current, k = mjuk(0.4, 0.5, u) * mjuk(0.84, 0.76, u); if (k > 0.35 && lo > 0.93) return false; LOFT.getPoint(u, o.position); const vid = lerp(u < 0.12 ? 0.1 : u < 0.4 ? 0.24 : 0.17, 0.13 * (1 - lo) + 0.015, k); o.position.x = lerp(o.position.x, lerp(o.position.x, 0.665, mjuk(0.1, 0.95, lo)), k); const n = slembi(i, 6) * 2 - 1; if (u < 0.42) o.position.y += n * vid; else o.position.x += n * vid; o.position.z = lerp(-0.45, -0.05, slembi(i, 7)); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }} />
      {/* Gríma með loftþrýstingi */}
      <group ref={grima}><mesh position={[-2.62, 0.92, 0.05]} rotation={[0, 0, -0.42]} scale={[0.36, 0.62, 0.42]} material={e.glaer} renderOrder={6} raycast={() => null}><sphereGeometry args={[1, 36, 26]} /></mesh><mesh position={[-2.5, 0.92, 0.05]} rotation={[0, Math.PI / 2, 0]} scale={[0.42, 0.6, 0.5]} material={e.slanga} raycast={() => null}><torusGeometry args={[1, 0.09, 14, 50]} /></mesh><mesh geometry={form.slanga} material={e.slanga} raycast={() => null} /></group>
      <group ref={skinna} position={[-1.92, 0.06, 0.1]}><mesh rotation={[0, 0, 0.05]} material={e.skinna} raycast={() => null}><capsuleGeometry args={[0.12, 0.16, 8, 20]} /></mesh></group>
    </group>
    <Merki position={[0.72, 0.1, 0.5]} hlid={sima ? 62 : 74} texti={a.merki} flokkur={sjukt ? 'lina fremst' : 'lina'} />
    {!sima && <Merki position={[-0.9, -0.35, 0.6]} hlid={0} texti={a.tunga} flokkur={sjukt ? '' : 'daufur'} />}{a.gr > 0 && <Merki position={[-2.6, 1.75, 0.3]} hlid={0} texti="Loft undir þrýstingi" />}{a.mu > 0 && <Merki position={[-2.35, -1.6, 0.3]} hlid={0} texti="Munnstykki" />}{!!a.lota && <Merki position={[0.6, 3.3, 0.6]} hlid={0} texti="Heilinn vaknar í stutta stund" />}
    {/* Loftflæði og súrefni síðustu sekúndurnar */}
    <group position={sima ? [-2, -4.45, 0.2] : [3.35, 0.35, 0]}>
      <Agnir n={N} litur="#7cd0ff" ljos={0.5} f={(i, _t, o) => lina(o, i, (j) => (sima ? 0.9 : 1.35) + saga.current.f[j] * 0.4, BR)}><cylinderGeometry args={[0.026, 0.026, 1, 8]} /></Agnir>
      <Agnir n={N} litur="#ff7a6a" ljos={0.5} f={(i, _t, o) => lina(o, i, (j) => (saga.current.o[j] - 0.97) * (sima ? 4 : 6) + (sima ? 0.1 : -0.35), BR)}><cylinderGeometry args={[0.028, 0.028, 1, 8]} /></Agnir>
      <Merki position={sima ? [-2.1, 0.9, 0] : [1.5, 2.2, 0]} hlid={0} texti={!sima && a.lo === 1 ? 'Loftflæðið stöðvast' : 'Loftflæði'} flokkur={a.lo === 1 ? '' : 'daufur'} /><Merki position={sima ? [-2.1, 0, 0] : [1.5, 0.12, 0]} hlid={0} texti={sima ? 'Súrefni' : a.lo === 1 ? 'Súrefni í blóði fellur' : 'Súrefni í blóði'} flokkur={a.lo === 1 ? '' : 'daufur'} />
    </group>
  </group>
}

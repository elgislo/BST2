import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useSkot } from '../Mark'
import { type P3, grein, skot, lerp, type P2 } from './sameiginlegt/grunnur'

/* ---------- Flog: frumur í heilaberki skjóta í takt ---------- */
const FLOGF: P3[] = Array.from({ length: 17 }, (_, i) => { const r = i < 6 ? 0 : i < 11 ? 1 : 2, k = r === 0 ? i : r === 1 ? i - 6 : i - 11, n = r === 1 ? 5 : 6; return [(k - (n - 1) / 2) * 1.42 + (slembi(i, 360) - 0.5) * 0.4, (r === 0 ? 1.7 : r === 1 ? 0.35 : 0.95) + (slembi(i, 361) - 0.5) * 0.5, [0, 0.75, -1.3][r] + (slembi(i, 362) - 0.5) * 0.3] })
const FLOGT = FLOGF.flatMap((a, i) => FLOGF.map((b, j) => ({ i, j, d: Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) })).filter((q) => q.j !== i).sort((x, y) => x.d - y.d).slice(0, 2)).filter((q, k, L) => L.findIndex((w) => w.i === q.j && w.j === q.i) < k)
const LINA = 230, RITTID = 5.2
export function Flogid({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 1.3), T = useRef(0), nu = useRef({ s: FLOGF.map(() => -9), n: FLOGF.map((_, i) => 0.5 + slembi(i, 363) * 2), takt: 0.4 }), rit = useRef({ v: new Float32Array(LINA), i: 0, t: 0 })
  const ef = useMemo(() => FLOGF.map(() => new THREE.MeshPhysicalMaterial({ color: '#8f7bd0', roughness: 0.42, clearcoat: 0.6, emissive: '#ffb040', emissiveIntensity: 0 })), []), th = useVef({ a: '#8c86b8', b: '#4c4478', tid: 3, hryf: 0.02, gljai: 0.3 })
  const net = useMemo(() => {
    const bol = new THREE.IcosahedronGeometry(0.3, 12), p = bol.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 0.3, k = 1.12 - 0.42 * y; p.setXYZ(i, p.getX(i) * k, p.getY(i) * 1.25, p.getZ(i) * k) } bol.computeVertexNormals()
    const ang = (a: number, l: number, n: number): P3[] => [[Math.cos(a) * 0.2, n, Math.sin(a) * 0.2], [Math.cos(a) * l * 0.6, n * 1.6, Math.sin(a) * l * 0.6], [Math.cos(a + 0.4) * l, n * 2.4, Math.sin(a + 0.4) * l]]
    const bitar = [[[0, 0.25, 0], [0.03, 0.62, 0], [-0.03, 1.05, 0.03]] as P3[], [[0, 0.8, 0], [0.16, 1.05, 0.06], [0.3, 1.25, 0.05]] as P3[], ...[0.3, 1.9, 3.5, 5.1].map((a) => ang(a, 0.55, -0.2))].map((k, i) => grein(k, i ? 0.075 : 0.12, 0.025))
    return { fruma: mergeGeometries([bol.index ? bol.toNonIndexed() : bol, ...bitar.map((g) => (g.index ? g.toNonIndexed() : g))].map((g) => { const h = g.clone(); Object.keys(h.attributes).forEach((k) => { if (k !== 'position' && k !== 'normal') h.deleteAttribute(k) }); return h })) }
  }, [])
  const kv = useMemo(() => FLOGT.map(({ i, j }, k) => { const a = FLOGF[i], b = FLOGF[j]; return new THREE.QuadraticBezierCurve3(new THREE.Vector3(...a), new THREE.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.35 - 0.3 * slembi(k, 364), (a[2] + b[2]) / 2), new THREE.Vector3(...b)) }), []), tg = useMemo(() => kv.map((c) => new THREE.TubeGeometry(c, 24, 0.03, 8)), [kv]), v = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), n = nu.current; T.current += d; const t = T.current
    if (L.current < 0.5) { if (t > n.takt) { n.takt = t + 0.46; FLOGF.forEach((_, i) => { n.s[i] = t + slembi(i, 365) * 0.05; n.n[i] = t + 0.8 + slembi(i, 366) * 3 }) } } else FLOGF.forEach((_, i) => { if (t > n.n[i]) { n.s[i] = t; n.n[i] = t + 1.7 + 2.6 * slembi(Math.floor(t * 9) + i, 367) } })
    let s = 0; FLOGF.forEach((_, i) => { const k = skot(t - n.s[i]); s += k; ef[i].emissiveIntensity = 1.5 * k })
    const r = rit.current; r.t += d; while (r.t > RITTID / LINA) { r.t -= RITTID / LINA; r.i = (r.i + 1) % LINA; const w = t - r.t; r.v[r.i] = lerp((s / FLOGF.length) * 1.15 - 0.22 - 0.16 * Math.sin((w % 0.46) * 13.6), (s / FLOGF.length) * 0.35 + 0.07 * Math.sin(w * 9.1) + 0.05 * Math.sin(w * 15.7 + 1) + 0.03 * Math.sin(w * 23.3) - 0.05, L.current) }
  })
  return <group position={sima ? [0.3, 1.05, 0] : [0.75, 0.2, 0]} rotation={[0.1, -0.1, 0]} scale={sima ? 0.6 : 0.88}>
    {FLOGF.map((p, i) => <mesh key={i} geometry={net.fruma} material={ef[i]} position={p} rotation={[0, i * 1.3, (slembi(i, 368) - 0.5) * 0.3]} raycast={() => null} />)}{tg.map((g, i) => <mesh key={i} geometry={g} material={th} raycast={() => null} />)}
    <Agnir n={kv.length * 3} litur="#ffcf5a" ljos={1.2} r={0.06} f={(i, _t, o) => { const k = i % kv.length, u = (T.current - nu.current.s[FLOGT[k].i] - Math.floor(i / kv.length) * 0.03) / 0.4; if (u < 0 || u > 1) return false; kv[k].getPoint(u, v); o.position.copy(v); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Agnir n={102} litur="#6fe08a" ljos={0.45} r={0.055} f={(i, t, o) => { if (slembi(i, 369) > L.current) return false; const p = FLOGF[i % FLOGF.length], u = (slembi(i, 370) + t * 0.16) % 1, a = slembi(i, 371) * 6.283, b = Math.acos(2 * slembi(i, 372) - 1), q = lerp(0.95, 0.3, u); o.position.set(p[0] + Math.cos(a) * Math.sin(b) * q, p[1] + Math.cos(b) * q, p[2] + Math.sin(a) * Math.sin(b) * q); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <group position={[0, -2.15, 0.6]}><mesh raycast={() => null} position={[0, 0, -0.12]}><boxGeometry args={[7.9, 1.75, 0.12]} /><meshPhysicalMaterial color="#1d1a33" roughness={0.4} clearcoat={0.6} /></mesh>
      <Agnir n={LINA} litur={lyf ? '#7fe0b0' : '#ffb050'} ljos={0.7} r={0.036} f={(i, _t, o) => { const r = rit.current, q = (r.i + 1 + i) % LINA; o.position.set(-3.75 + (i / (LINA - 1)) * 7.5, r.v[q] * 1.25 - 0.1, 0.02); const p = r.v[(q + LINA - 1) % LINA], h = i ? Math.abs(r.v[q] - p) * 1.25 : 0; o.position.y = ((r.v[q] + (i ? p : r.v[q])) / 2) * 1.25 - 0.1; o.scale.set(1, 1 + h / 0.072, 1) }} /></group>
    <Merki position={[-2.7, -1.12, 0.8]} texti="Heilarit" flokkur="daufur" />
    <Merki position={[1.9, 3.15, 0]} texti={lyf ? 'Hver fruma á sínum tíma' : 'Allar skjóta í einu'} flokkur="fremst" />
  </group>
}
/* ---------- Teygjuviðbragð: skynfruma, hreyfifruma og vöðvi ---------- */
const MX = -2.35, VX = 3.05
const SKYN: P3[] = [[VX - 0.55, 0.35, 0.5], [2, 1.35, 0.5], [0.9, 1.95, 0.4], [-0.15, 1.75, 0.35], [-1.1, 0.95, 0.3], [-1.42, 0.2, 0.32], [-1.36, -0.32, 0.34]], HREYFI: P3[] = [[-1.3, -0.72, 0.34], [-0.7, -1.3, 0.38], [0.3, -1.65, 0.45], [1.3, -1.35, 0.5], [2.1, -0.75, 0.55], [VX - 0.45, -0.5, 0.65]]
const MILLI: P3[] = [[-1.95, 0.42, 0.34], [-1.75, 0.22, 0.36], [-1.56, 0.02, 0.36]]
function maenuform() {
  const hv = new THREE.Shape(), n = 90; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, s = Math.sin(a), c = Math.cos(a), k = 1 - 0.16 * Math.exp(-((c / 0.09) ** 2)) * (s < 0 ? 1.35 : 0.7), x = c * 1.78 * k, y = s * 1.42 * k; if (i) hv.lineTo(x, y); else hv.moveTo(x, y) }
  const g = new THREE.Shape(), h: P2[] = [[0, 0.17], [0.3, 0.24], [0.55, 0.62], [0.72, 1.02], [0.93, 0.98], [0.88, 0.5], [0.84, 0.1], [1.18, -0.22], [1.26, -0.66], [0.96, -0.94], [0.62, -0.72], [0.36, -0.26], [0, -0.17]]
  const k = new THREE.SplineCurve([...h, ...h.slice(1, -1).reverse().map(([x, y]) => [-x, y] as P2)].map(([x, y]) => new THREE.Vector2(x, y))); k.getPoints(120).forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); const o = new THREE.Path(); o.absarc(0, 0, 0.07, 0, Math.PI * 2, true); g.holes.push(o)
  const f = { bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 20 }
  return { hvitt: new THREE.ExtrudeGeometry(hv, { ...f, depth: 1.5 }), gratt: new THREE.ExtrudeGeometry(g, { ...f, depth: 0.22, bevelSize: 0.03, bevelThickness: 0.03 }) }
}
/** Vöðvi sem knippi af þráðum. Sinar í báðum endum. */
function vodvaform() {
  const H = 1.75, bung = (y: number) => 0.26 + 0.74 * Math.pow(Math.cos((y / H) * Math.PI * 0.5), 0.8), stadir: P2[] = [[0, 0]]; for (let i = 0; i < 6; i++) stadir.push([0.31 * Math.cos(i * 1.047), 0.31 * Math.sin(i * 1.047)]); for (let i = 0; i < 12; i++) stadir.push([0.6 * Math.cos(i * 0.5236 + 0.2), 0.6 * Math.sin(i * 0.5236 + 0.2)])
  const thr = stadir.map(([x, z]) => { const m = 40, r = 14, g = new THREE.CylinderGeometry(1, 1, 2 * H, r, m, true), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) * 0.999, b = bung(y); p.setXYZ(i, x * b + p.getX(i) * 0.168 * b, y, z * b + p.getZ(i) * 0.168 * b) } g.computeVertexNormals(); return g })
  const sin = [1, -1].map((s) => { const g = new THREE.CylinderGeometry(s > 0 ? 0.1 : 0.24, s > 0 ? 0.24 : 0.1, 0.95, 24, 6); g.translate(0, s * (H + 0.36), 0); return g })
  return { thraedir: mergeGeometries(thr), sinar: mergeGeometries(sin) }
}
export function Vidbragd({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 1.1), form = useMemo(() => ({ ...maenuform(), ...vodvaform() }), []), vo = useRef<THREE.Group>(null), sp = useRef(1)
  const hv = useVef({ a: '#cdb9a4', b: '#94806f', tid: 2, hryf: 0.012, gljai: 0.3 }), gr = useVef({ a: '#b0788e', b: '#74465e', tid: 3, hryf: 0.012, gljai: 0.3 }), rau = useVef({ a: '#c0443e', b: '#741e22', tid: 9, hryf: 0.012, gljai: 0.5 }), si = useVef({ a: '#c9bda4', b: '#8f836c', tid: 3, hryf: 0.01, gljai: 0.4 })
  const skm = useVef({ a: '#4f9fd8', b: '#24588c', tid: 3, hryf: 0.01, gljai: 0.5 }), hrm = useVef({ a: '#e08a4a', b: '#98481e', tid: 3, hryf: 0.01, gljai: 0.5 }), gam = useVef({ a: '#4fb07a', b: '#22643e', tid: 3, hryf: 0.01, gljai: 0.5 })
  const net = useMemo(() => ({ sk: grein(SKYN, 0.075, 0.055), hr: grein(HREYFI, 0.09, 0.06), mi: grein(MILLI, 0.06, 0.045), ang: ([[[-1.4, -0.6, 0.34], [-1.75, -0.35, 0.36], [-1.95, -0.3, 0.36]], [[-1.45, -0.72, 0.34], [-1.8, -0.75, 0.36], [-2, -0.95, 0.36]], [[-1.35, -0.75, 0.34], [-1.45, -1, 0.36], [-1.7, -1.12, 0.36]]] as P3[][]).map((k) => grein(k, 0.085, 0.03)) }), [])
  const kv = useMemo(() => [SKYN, HREYFI].map((k) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))), []), v = useMemo(() => new THREE.Vector3(), []), s = useSkot(() => lerp(0.42, 2.5, L.current)), kl = useSkot(() => lerp(3, 0.6, L.current))
  const gormur = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 90 }, (_, i) => { const a = i * 0.45; return new THREE.Vector3(Math.cos(a) * 0.15, -0.42 + (i / 89) * 0.84, Math.sin(a) * 0.15) })), 260, 0.026, 8), [])
  useFrame((q, dt) => { sp.current = lerp(sp.current, lerp(1, 0.12, L.current) + (1 - L.current) * 0.07 * Math.sin(q.clock.elapsedTime * 21), Math.min(1, dt * 6)); const k = sp.current; vo.current?.scale.set(1 + 0.24 * k, 1 - 0.17 * k, 1 + 0.24 * k) })
  return <group position={sima ? [0.15, 0.95, 0] : [0.6, 0.1, 0]} rotation={[0.08, -0.12, 0]} scale={sima ? 0.6 : 1.02}>
    <group position={[MX, 0, 0]}><mesh geometry={form.hvitt} material={hv} position={[0, 0, -1.5]} raycast={() => null} /><mesh geometry={form.gratt} material={gr} position={[0, 0, 0]} raycast={() => null} /></group>
    <mesh geometry={net.sk} material={skm} raycast={() => null} /><mesh geometry={net.hr} material={hrm} raycast={() => null} /><mesh geometry={net.mi} material={gam} raycast={() => null} />{net.ang.map((g, i) => <mesh key={i} geometry={g} material={hrm} raycast={() => null} />)}
    <mesh position={[0.35, 1.98, 0.38]} rotation={[0, 0, -0.1]} material={skm} raycast={() => null}><sphereGeometry args={[0.22, 28, 20]} /></mesh>
    <mesh position={[-1.4, -0.68, 0.34]} material={hrm} raycast={() => null}><sphereGeometry args={[0.2, 28, 20]} /></mesh><mesh position={MILLI[0]} material={gam} raycast={() => null}><sphereGeometry args={[0.14, 24, 18]} /></mesh>
    <group position={[VX, 0, 0]}><group ref={vo}><mesh geometry={form.thraedir} material={rau} raycast={() => null} /><mesh geometry={form.sinar} material={si} raycast={() => null} /></group><mesh geometry={gormur} material={skm} position={[-0.34, 0.3, 0.86]} rotation={[0, 0, 0.12]} raycast={() => null} /></group>
    <Agnir n={26} litur="#9fdcff" ljos={1.1} r={0.075} f={(i, t, o) => { const u = (i / 26 + t * 0.26) % 1; kv[0].getPointAt(u, v); o.position.set(v.x, v.y, v.z + 0.09); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={36} litur="#ffcf5a" ljos={1.3} r={0.085} f={(i, _t, o) => { const k = i % 6, u = (s.current.t - s.current.a[k] - Math.floor(i / 6) * 0.03) / 0.85; if (u < 0 || u > 1) return false; kv[1].getPointAt(u, v); o.position.set(v.x, v.y, v.z + 0.1); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={48} litur="#6fe08a" ljos={0.6} r={0.045} f={(i, _t, o) => { const k = i % 6, u = (kl.current.t - kl.current.a[k] - slembi(i, 373) * 0.35) / 1; if (u < 0 || u > 1) return false; const a = slembi(i, 374) * 6.283, q = lerp(0.1, 0.42, u); o.position.set(-1.45 + Math.cos(a) * q, -0.12 + Math.sin(a) * q * 0.8, 0.52); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Merki position={[-1.85, 0.42, 0.5]} hlid={125} texti={lyf ? 'GABA hemur meira' : 'GABA-fruma'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[0.35, 2.15, 0.4]} hlid={70} texti="Skynboð inn" flokkur="lina" /><Merki position={[0.4, -1.75, 0.5]} hlid={-110} texti={lyf ? 'Fá hreyfiboð út' : 'Hreyfiboð út'} flokkur="lina" />
    <Merki position={[VX - 1.25, -2.05, 0.4]} texti={lyf ? 'Vöðvinn slaknar' : 'Vöðvinn er stífur'} flokkur="fremst" />
  </group>
}

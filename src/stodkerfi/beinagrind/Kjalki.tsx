import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { efni } from '../sameiginlegt/Eintok'
import { V, pipa, type P3 } from '../sameiginlegt/form'
import { grindefni, sameina } from '../sameiginlegt/grindefni'
import { Knippi } from '../sameiginlegt/Knippi'
import GR from './grind.json'

/** Kjálkaliðurinn. op 0–1, lom: aðeins lömhreyfing, tyggja og bita eru rofar. snert er hve fast kjálkahornið þrýstir á æðarnar. */
export const KJ = { op: 0, lom: 0, tyggja: 0, bita: 0, glaer: 0, snert: 0 }
const L0: P3 = [0.419, -0.36, 0.147], AS: P3 = [0, -0.72, 0.3]
export function Kjalki() {
  const { nodes: K } = useLikanskra('./models/stod-kupa.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: H } = useLikanskra('./models/stod-hryggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const G = useMemo(() => {
    const kupa = sameina(['enni', 'hvirfilV', 'hvirfilH', 'hnakki', 'gagnV', 'gagnH', 'fleyg', 'andlit'].map((n) => K[n].geometry)), kjalki = K.kjalki.geometry
    const mesh = kupa, kj = kjalki
    /** Ysti staður beinsins til hliðar í hæð y og dýpt z. */
    const yst = (g: THREE.BufferGeometry, y: number, z: number, s: number) => {
      const p = g.attributes.position, ix = g.index, n = ix ? ix.count : p.count; let m = -Infinity
      for (let t = 0; t + 2 < n; t += 3) {
        const a = ix ? ix.getX(t) : t, b = ix ? ix.getX(t + 1) : t + 1, c = ix ? ix.getX(t + 2) : t + 2, ay = p.getY(a) - y, by = p.getY(b) - y, cy = p.getY(c) - y; if ((ay > 0 && by > 0 && cy > 0) || (ay < 0 && by < 0 && cy < 0)) continue
        const az = p.getZ(a) - z, bz = p.getZ(b) - z, cz = p.getZ(c) - z, d = (by - ay) * (cz - az) - (bz - az) * (cy - ay); if (!d) continue
        const u = (az * (cy - ay) - ay * (cz - az)) / d, v = (ay * (bz - az) - az * (by - ay)) / d
        if (u >= -1e-6 && v >= -1e-6 && u + v <= 1 + 1e-6) m = Math.max(m, s * (p.getX(a) + u * (p.getX(b) - p.getX(a)) + v * (p.getX(c) - p.getX(a))))
      }
      return m
    }
    const yf = (m: THREE.BufferGeometry, y: number, z: number, s: number, ut: number, vara: number): P3 => { const h = yst(m, y, z, s); return [(h > -Infinity ? Math.abs(h) + ut : vara) * s, y, z] }
    const voðvar = ([1, -1] as const).map((s) => {
      const gA: P3[] = [], gB: P3[] = []
      for (let i = 0; i < 24; i++) { const u = i / 23, w = Math.PI * (1.02 - 0.98 * u), z = 0.1 + 0.44 * Math.cos(w), y = 0.0 + 0.36 * Math.sin(w); gA.push(yf(mesh, y, z, s, 0.015, 0.68)); gB.push([(0.435 + 0.01 * (i % 2)) * s, -0.5 - 0.03 * Math.abs(u - 0.6), 0.47 + 0.11 * u]) }
      const mA: P3[] = [], mB: P3[] = []
      for (let i = 0; i < 9; i++) { const u = i / 8; mA.push([(0.605 - 0.03 * u) * s, -0.37 - 0.02 * u, 0.3 + 0.32 * u]); mB.push(yf(kj, -0.92 + 0.02 * u, 0.27 + 0.2 * u, s, 0.02, 0.46)) }
      const pA: P3[] = [], pB: P3[] = []
      for (let i = 0; i < 6; i++) { const u = i / 5; pA.push([(0.2 + 0.05 * (i % 2)) * s, -0.38 - 0.16 * u, 0.5]); pB.push([0.38 * s, -0.4 - 0.05 * u, 0.2]) }
      const dA: P3[] = [], dB: P3[] = []
      for (let i = 0; i < 4; i++) { dA.push([(0.05 + 0.035 * i) * s, -1.42, 0.42]); dB.push([(0.04 + 0.03 * i) * s, -1.13, 0.84]) }
      return { s, gA, gB, mA, mB, pA, pB, dA, dB }
    })
    const hals = sameina(['c1', 'c2', 'c3', 'c4', 'c5', 'd_c2', 'd_c3', 'd_c4', 'd_c5'].map((n) => H[n].geometry))
    const tunga = new THREE.TorusGeometry(0.2, 0.035, 10, 30, Math.PI); tunga.rotateX(Math.PI / 2 + 0.1); tunga.translate(0, -1.45, 0.22)
    return { kupa, kjalki, voðvar, hals, tunga }
  }, [K, H])
  const E = useMemo(() => ({ kupa: grindefni({ litur: '#c0a97e' }), kjalki: grindefni({ litur: '#d3b679' }), tonn: efni('#cfc9b8', { roughness: 0.25 }), hals: grindefni({ litur: '#94866f' }), lidur: efni('#7fd4ee', { emissiveIntensity: 0.5 }), aed: efni('#b3202c'), blaaed: efni('#3a4f9a') }), [])
  const kj = useRef<THREE.Group>(null), M = useMemo(() => new THREE.Matrix4(), []), M1 = useMemo(() => new THREE.Matrix4(), []), M2 = useMemo(() => new THREE.Matrix4(), []), s = useRef({ o: 0, lom: 0, t: 0, yaw: 0, op: 0, lok: 0, b: 0 }), dis = useRef<(THREE.Mesh | null)[]>([]), ae = useRef<(THREE.Group | null)[]>([])
  const hr = useMemo(() => GR.kjalkalidur as P3[], []), v = useMemo(() => V(0, 0, 0), [])
  const aedar = useMemo(() => [1, -1].map((q) => ({ q, a: pipa([V(0.4 * q, -1.75, 0.0), V(0.4 * q, -1.2, -0.03), V(0.395 * q, -0.85, -0.02), V(0.34 * q, -0.6, 0.02)], 0.045, 26, 12), b: pipa([V(0.48 * q, -1.75, -0.08), V(0.47 * q, -1.2, -0.11), V(0.45 * q, -0.85, -0.1), V(0.36 * q, -0.6, -0.04)], 0.055, 26, 12) })), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), c = s.current, k = 1 - Math.exp(-dt * 7); c.t += dt; c.lom += (KJ.lom - c.lom) * k; c.b += (KJ.bita - c.b) * k
    const fa = c.t * 5.2, hlid = Math.floor(fa / (Math.PI * 2) / 3) % 2 ? 1 : -1
    const mark = KJ.tyggja ? 0.2 + 0.2 * Math.sin(fa) : KJ.op * (1 - KJ.bita), o0 = c.o; c.o += (mark - c.o) * k * (KJ.tyggja ? 1.6 : 1); c.yaw += ((KJ.tyggja ? 0.12 * hlid * (0.5 + 0.5 * Math.cos(fa - 0.6)) : 0) - c.yaw) * k
    const vel = (c.o - o0) / Math.max(dt, 0.001); c.lok += ((vel < -0.05 ? 1 : 0) - c.lok) * k; c.op += (((vel > 0.05 ? 1 : 0.55 * mjuk(0.06, 0.3, c.o)) * (vel < -0.05 ? 0 : 1)) - c.op) * k
    // Venjuleg opnun snýst um punkt neðar í kjálkanum svo liðhausinn rennur fram. Lömhreyfing snýst um liðhausinn sjálfan.
    const th = c.o * 0.56, py = AS[1] + (L0[1] - AS[1]) * c.lom, pz = AS[2] + (L0[2] - AS[2]) * c.lom, nidur = -0.06 * c.o * (1 - c.lom)
    M.makeTranslation(0, py + nidur, pz).multiply(M1.makeRotationX(th)).multiply(M2.makeTranslation(0, -py, -pz))
    if (Math.abs(c.yaw) > 0.0005) { const px = -0.42 * Math.sign(c.yaw); M.premultiply(M2.makeTranslation(-px, 0, -L0[2])).premultiply(M1.makeRotationY(c.yaw)).premultiply(M2.makeTranslation(px, 0, L0[2])) }
    kj.current!.matrix.copy(M)
    hr.forEach((p, i) => { v.set(p[0], p[1], p[2]).applyMatrix4(M); const d = dis.current[i]!; d.position.set(p[0] + (v.x - p[0]) * 0.55, p[1] + 0.035 + (v.y - p[1]) * 0.7, p[2] + 0.02 + (v.z - p[2]) * 0.6); d.rotation.x = 0.2 + c.o * 0.5 })
    v.set(0.42, -0.86, 0.17).applyMatrix4(M); KJ.snert = mjuk(0.05, -0.04, v.z); E.aed.emissiveIntensity = 0.08 + 1.2 * KJ.snert * (0.6 + 0.4 * Math.sin(c.t * 9)); ae.current.forEach((a) => { a!.position.z = -0.1 * KJ.snert })
    const g = KJ.glaer ? 0.28 : 1; for (const m of [E.kupa, E.kjalki]) { m.opacity += (g - m.opacity) * k; const t = m.opacity < 0.985; if (m.transparent !== t) { m.transparent = t; m.depthWrite = !t; m.needsUpdate = true } }
  })
  const fB = (q: THREE.Vector3) => { q.applyMatrix4(M) }
  const lokar = () => Math.max(s.current.b, s.current.lok), opna = () => s.current.op * (1 - s.current.b)
  return <group position={[0.85, 0.75, 0]} rotation={[0.04, 1.02, 0]} scale={1.8}>
    <mesh geometry={G.kupa} material={E.kupa} raycast={() => null} renderOrder={3} /><mesh geometry={K.tennurU.geometry} material={E.tonn} raycast={() => null} />
    <group ref={kj} matrixAutoUpdate={false}><mesh geometry={G.kjalki} material={E.kjalki} raycast={() => null} renderOrder={2} /><mesh geometry={K.tennurN.geometry} material={E.tonn} raycast={() => null} /></group>
    <mesh geometry={G.hals} material={E.hals} position={[0, -5.4, -0.8]} raycast={() => null} /><mesh geometry={G.tunga} material={E.hals} raycast={() => null} />
    {hr.map((_, i) => <mesh key={i} ref={(e) => { dis.current[i] = e }} material={E.lidur} scale={[0.12, 0.022, 0.075]} raycast={() => null}><sphereGeometry args={[1, 24, 14]} /></mesh>)}
    {aedar.map((a, i) => <group key={i} ref={(e) => { ae.current[i] = e }}><mesh geometry={a.a} material={E.aed} raycast={() => null} /><mesh geometry={a.b} material={E.blaaed} raycast={() => null} /></group>)}
    {G.voðvar.map((q) => <group key={q.s}>
      <Knippi fra={q.gA} til={q.gB} mid={[0.03 * q.s, -0.02, 0]} r={0.034} fB={fB} virkni={lokar} sin={0.2} sinA={0} bunga={0.35} />
      <Knippi fra={q.mA} til={q.mB} mid={[0.05 * q.s, 0, 0]} r={0.036} fB={fB} virkni={lokar} sin={0.1} bunga={0.4} />
      <Knippi fra={q.pA} til={q.pB} r={0.03} fB={fB} virkni={opna} litur="#8f4a2a" virkur="#ffb04a" sin={0.12} />
      <Knippi fra={q.dA} til={q.dB} mid={[0, -0.04, 0.02]} r={0.028} fB={fB} virkni={opna} litur="#8f4a2a" virkur="#ffb04a" sin={0.12} />
    </group>)}
    <Merki position={[-0.7, 0.28, 0.05]} texti="Gagnaugavöðvi" hlid={-150} flokkur="lina" /><Merki position={[-0.58, -0.66, 0.4]} texti="Tyggivöðvi" hlid={-170} flokkur="lina" breyta={(e) => { e.style.opacity = KJ.glaer && innerWidth < 760 ? '0' : '1' }} /><Merki position={[-0.45, -0.33, 0.12]} texti="Liðdiskur" hlid={-120} flokkur="lina" /><Merki position={[-0.3, -0.5, 0.4]} texti="Hliðlægur vængvöðvi" hlid={150} flokkur="lina" breyta={(e) => { e.style.opacity = KJ.glaer ? '1' : '0' }} /><Merki position={[-0.42, -1.3, -0.03]} texti="Æðar á hálsi" hlid={-90} flokkur="lina" />
  </group>
}

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Slanga, mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { efni } from '../sameiginlegt/Eintok'
import type { P3 } from '../sameiginlegt/form'
import { grindefni, sameina } from '../sameiginlegt/grindefni'
import { um } from './beinasafn'
import J from './lidir.json'

/** Beygisin vísifingurs. tog 0–1, bond: hringböndin heil, bolga: hnúður á sininni. beygt og skagar eru mæld. */
export const SI = { tog: 0, bond: 1, bolga: 0, beygt: 0, skagar: 0 }
const V = (p: number[]) => new THREE.Vector3(...(p as P3)), Q = J.fingur[1].map(V)
const AFTUR = V(J.hond.m2).multiplyScalar(2).sub(Q[0])
const AX = Q[1].clone().sub(Q[0]).cross(Q[2].clone().sub(Q[1])).normalize()
const upph = [AFTUR, ...Q], st = [0, 1, 2, 3].map((i) => upph[i + 1].clone().sub(upph[i]).normalize())
const H0 = [0, 1, 2].map((i) => Math.atan2(st[i].clone().cross(st[i + 1]).dot(AX), st[i].dot(st[i + 1])))
const MAX = [1.35, 1.7, 1.05]
// Festipunktar sinarinnar: bein, hlutfall eftir beininu og bil frá yfirborði þess.
const FEST: [number, number, number][] = [[0, 0.05, 0.035], [0, 0.45, 0.03], [0, 0.85, 0.032], [1, 0.32, 0.03], [1, 0.66, 0.028], [2, 0.5, 0.027], [3, 0.5, 0.008]]
const HRINGIR: [number, number][] = [[0, 0.87], [1, 0.3], [1, 0.68], [2, 0.5]]
const LOFI = st.map((s) => AX.clone().cross(s).normalize())
/** Yfirborð beins lófamegin við hlutfallið u: hæð, hliðrun til hliðar og hálf breidd. */
function yfirbord(g: THREE.BufferGeometry, b: number, u: number) {
  const p = g.attributes.position, o = upph[b].clone().lerp(upph[b + 1], u), v = new THREE.Vector3(); let h = 0, x0 = 1, x1 = -1
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p as THREE.BufferAttribute, i).sub(o); if (Math.abs(v.dot(st[b])) > 0.035) continue; const x = v.dot(AX); x0 = Math.min(x0, x); x1 = Math.max(x1, x); h = Math.max(h, v.dot(LOFI[b])) }
  return { h, x: (x0 + x1) / 2, b: (x1 - x0) / 2 }
}
const BLATT = new THREE.Color('#4fa8e0'), RAUTT = new THREE.Color('#ff6a4a')
export function Sina() {
  const { nodes: A } = useLikanskra('./models/stod-hond.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const rest = useMemo(() => sameina(['batur', 'mani', 'thristrendingur', 'baun', 'stortrapisa', 'litlatrapisa', 'kollur', 'krokur', 'm1', 'm3', 'm4', 'm5', 'p1', 'p3', 'p4', 'p5', 'q3', 'q4', 'q5', 'd1', 'd3', 'd4', 'd5'].map((n) => A[n].geometry)), [A])
  const Y = useMemo(() => { const n = ['m2', 'p2', 'q2', 'd2']; return { fest: FEST.map(([b, u, d]) => { const y = yfirbord(A[n[b]].geometry, b, u); return upph[b].clone().lerp(upph[b + 1], u).addScaledVector(LOFI[b], y.h + d).addScaledVector(AX, y.x) }), hr: HRINGIR.map(([b, u]) => { const y = yfirbord(A[n[b]].geometry, b, u), m = y.h * 0.35; return { p: upph[b].clone().lerp(upph[b + 1], u).addScaledVector(LOFI[b], m).addScaledVector(AX, y.x), d: y.h - m + 0.075, b: y.b * 0.96 } }) } }, [A])
  const E = useMemo(() => ({ bein: grindefni({ litur: '#d0ae6c' }), rest: grindefni({ litur: '#8f8474', gegn: 0.35, lykill: 'g' }), sin: efni('#c9b78f', { emissiveIntensity: 0.12 }), slidur: new THREE.MeshPhysicalMaterial({ color: '#4fa8e0', transparent: true, opacity: 0.32, roughness: 0.1, clearcoat: 1, depthWrite: false }), band: new THREE.MeshPhysicalMaterial({ color: '#d98a6a', roughness: 0.4, clearcoat: 0.4, transparent: true, side: THREE.DoubleSide }), hnu: efni('#ff5a3a', { emissiveIntensity: 0.4 }) }), [])
  const S = useMemo(() => ({ sin: new Slanga(70, 12), sl: new Slanga(52, 14) }), []), rot = useRef<THREE.Group>(null), g = useRef<(THREE.Group | null)[]>([]), hr = useRef<(THREE.Mesh | null)[]>([]), hn = useRef<THREE.Mesh>(null), s = useRef({ f: 0, b: 1, bo: 0, eff: 0, gl: 0 }), q = useMemo(() => new THREE.Quaternion(), []), v = useMemo(() => new THREE.Vector3(), [])
  const P = useMemo(() => FEST.map(() => new THREE.Vector3()), []), R = useMemo(() => FEST.map(() => new THREE.Vector3()), []), ferill = useMemo(() => new THREE.CatmullRomCurve3(P, false, 'centripetal'), [P])
  const hringG = useMemo(() => new THREE.CylinderGeometry(1, 1, 0.075, 36, 1, true), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), c = s.current, k = 1 - Math.exp(-dt * 7); c.b += (SI.bond - c.b) * k; c.bo += (SI.bolga - c.bo) * k
    // Bólginn hnúður festist við fyrsta hringbandið og losnar svo með smelli.
    if (SI.bolga && SI.bond) { if (Math.abs(SI.tog - c.eff) > 0.42 || (SI.tog < 0.02 && c.eff > 0.05 && c.eff < 0.42)) { c.eff = SI.tog; c.gl = 1 } } else c.eff = SI.tog
    c.gl *= Math.exp(-dt * 4); c.f += (c.eff - c.f) * (1 - Math.exp(-dt * (c.gl > 0.05 ? 22 : 8)))
    const f = c.f * (0.52 + 0.48 * c.b); SI.beygt = f
    MAX.forEach((m, i) => { const w = mjuk(i === 0 ? 0.15 : 0, i === 0 ? 1 : 0.9, f) * m; q.setFromAxisAngle(AX, w - H0[i]); um(g.current[i]!, Q[i].toArray() as P3, q); g.current[i]!.updateMatrix() })
    rot.current!.updateWorldMatrix(true, true)
    FEST.forEach(([b], i) => { v.copy(Y.fest[i]); if (b) { g.current[b - 1]!.localToWorld(v); rot.current!.worldToLocal(v) } R[i].copy(v) })
    // Án hringbanda fer sinin stystu leið frá lófa að fingurgómi.
    const a = R[2], z = R[R.length - 1]; let sk = 0
    P.forEach((p, i) => { p.copy(R[i]); if (i > 2 && i < R.length - 1) { v.copy(a).lerp(z, (i - 2) / (R.length - 3)); const e = (1 - c.b) * 0.92; sk = Math.max(sk, v.distanceTo(R[i]) * e); p.lerp(v, e) } }); SI.skagar = sk * 100
    for (let i = 0; i < 70; i++) { ferill.getPoint(i / 69, v); v.toArray(S.sin.p, i * 3) } S.sin.uppfaera((u) => 0.027 - 0.012 * mjuk(0.93, 1, u))
    for (let i = 0; i < 52; i++) { ferill.getPoint(0.17 + (0.76 * i) / 51, v); v.toArray(S.sl.p, i * 3) } S.sl.uppfaera((u) => 0.037 + 0.012 * c.bo + 0.004 * Math.sin(u * 40) * c.bo)
    E.band.opacity = c.b; E.slidur.color.copy(BLATT).lerp(RAUTT, c.bo * 0.7)
    hr.current.forEach((m, i) => { if (!m) return; const o = 1 + 0.8 * (1 - c.b), y = Y.hr[i]; m.scale.set(y.b * o, 1, y.d * o); m.visible = c.b > 0.03 })
    const h = hn.current!; h.visible = c.bo > 0.03; ferill.getPoint(0.4 - 0.17 * mjuk(0.05, 0.7, c.f), h.position); h.scale.setScalar(0.046 * c.bo * (1 + 0.5 * c.gl)); E.hnu.emissiveIntensity = 0.4 + 2.5 * c.gl
  })
  const hringur = (i: number) => { const [b] = HRINGIR[i], p = Y.hr[i].p, x = AX.clone(), y = st[b].clone(), z = x.clone().cross(y); return <mesh key={i} ref={(e) => { hr.current[i] = e }} geometry={hringG} material={E.band} position={p} quaternion={new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z))} raycast={() => null} /> }
  const bein = (n: string) => <mesh geometry={A[n].geometry} material={E.bein} raycast={() => null} frustumCulled={false} />
  const mid = Q[0].clone().lerp(Q[2], 0.2)
  return <group position={[0.95, 0.25, 0]} rotation={[0.1, -1.15, 0.12]} scale={3.7}><group ref={rot} position={[-mid.x, -mid.y, -mid.z]}>
    <mesh geometry={rest} material={E.rest} raycast={() => null} renderOrder={2} />{bein('m2')}{hringur(0)}
    <group ref={(e) => { g.current[0] = e }}>{bein('p2')}{hringur(1)}{hringur(2)}<group ref={(e) => { g.current[1] = e }}>{bein('q2')}{hringur(3)}<group ref={(e) => { g.current[2] = e }}>{bein('d2')}</group></group></group>
    <mesh geometry={S.sin.geo} material={E.sin} frustumCulled={false} raycast={() => null} /><mesh geometry={S.sl.geo} material={E.slidur} frustumCulled={false} raycast={() => null} renderOrder={4} /><mesh ref={hn} material={E.hnu} raycast={() => null}><sphereGeometry args={[1, 18, 14]} /></mesh>
    <Merki position={R0(0, 0.3)} texti="Beygisin" hlid={70} /><Merki position={R0(0, 0.87)} texti="Hringband" hlid={-90} breyta={(e) => { e.style.opacity = SI.bond ? '1' : '0' }} />
  </group></group>
}
const R0 = (b: number, u: number) => upph[b].clone().lerp(upph[b + 1], u).addScaledVector(LOFI[b], 0.12).toArray() as P3

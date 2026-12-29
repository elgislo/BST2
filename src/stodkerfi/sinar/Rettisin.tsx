import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Slanga, mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { efni } from '../sameiginlegt/Eintok'
import type { P3 } from '../sameiginlegt/form'
import { grindefni, sameina } from '../sameiginlegt/grindefni'
import { um } from '../lidir/beinasafn'
import { AX, H0, LOFI, Q, V, st, upph } from '../lidir/fingur'

export type Fingurmein = 'heil' | 'hamar' | 'hnapp' | 'svanur'
/** kreppt 0–1: hve mikið er reynt að kreppa fingurinn. */
export const RE = { kreppt: 0, mein: 'heil' as Fingurmein }
/** Horn hnúa, miðliðar og ysta liðar í radíönum. */
function horn(m: Fingurmein, f: number, ut: number[]) {
  ut[0] = f * 1.25; ut[1] = f * 1.65; ut[2] = f * 1.0
  if (m === 'hamar') ut[2] = Math.max(0.78, f)
  if (m === 'hnapp') { ut[1] = Math.max(1.15, f * 1.65); ut[2] = f * 0.55 }
  if (m === 'svanur') { ut[1] = -0.6 + f * 0.95; ut[2] = 0.85 }
  return ut
}
type Pt = [number, number, number, number] // bein, hlutfall, til hliðar, hæð ofan á beini (mínus er lófamegin)
const MIDJA: Pt[] = [[0, 0.02, 0, 0.03], [0, 0.45, 0, 0.026], [0, 0.88, 0, 0.026], [1, 0.12, 0, 0.026], [1, 0.45, 0, 0.022], [1, 0.8, 0, 0.022], [2, 0.03, 0, 0.022], [2, 0.16, 0, 0.012]]
const YTRA = (h: number): Pt[] => [[1, 0.3, h * 0.028, 0.02], [1, 0.52, h * 0.062, 0.012], [1, 0.82, h * 0.082, -0.03], [2, 0.08, h * 0.076, -0.028], [2, 0.4, h * 0.05, 0.004], [2, 0.75, h * 0.02, 0.014], [3, 0.03, h * 0.008, 0.018], [3, 0.16, h * 0.004, 0.012]]
const BEYGI: Pt[] = [[0, 0.02, 0, -1], [0, 0.45, 0, -1], [0, 0.86, 0, -1], [1, 0.35, 0, -1], [1, 0.72, 0, -1], [2, 0.45, 0, -1], [3, 0.12, 0, -1], [3, 0.34, 0, -1]]
const N1 = 60
/** Handarbakshlið beinsins við u: hæð þess mæld frá línunni á milli liðanna. */
function yfir(g: THREE.BufferGeometry, b: number, u: number, x: number, lofi: boolean) {
  const p = g.attributes.position, o = upph[b].clone().lerp(upph[b + 1], u), v = new THREE.Vector3(); let h = -1, m = 0, n = 0
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p as THREE.BufferAttribute, i).sub(o); if (Math.abs(v.dot(st[b])) > 0.04) continue; const s = v.dot(AX); m += s; n++; if (Math.abs(s - x) > 0.05) continue; h = Math.max(h, v.dot(LOFI[b]) * (lofi ? 1 : -1)) }
  return { h: h < -0.5 ? 0.03 : h, m: n ? m / n : 0 }
}
export function Rettisin() {
  const A = useLikanskra('./models/stod-hond.glb').nodes as Record<string, THREE.Mesh>
  const D = useMemo(() => {
    const B = ['m2', 'p2', 'q2', 'd2'].map((n) => A[n].geometry)
    const setja = (L: Pt[]) => L.map(([b, u, x, d]) => { const lofi = d === -1, y = yfir(B[b], b, u, x, lofi), hlid = Math.abs(x) > 0.055; return { b, p: upph[b].clone().lerp(upph[b + 1], u).addScaledVector(AX, y.m + x).addScaledVector(LOFI[b], lofi ? y.h + 0.02 : hlid ? -(0.045 + d) : -(y.h + d)) } })
    const sin = () => efni('#d8d2c4', { emissiveIntensity: 0.12 })
    return { L: [setja(MIDJA), setja(YTRA(1)), setja(YTRA(-1)), setja(BEYGI)], S: Array.from({ length: 4 }, () => [new Slanga(N1, 10), new Slanga(N1, 10)]), M: [sin(), sin(), sin(), efni('#7d6a52', { emissiveIntensity: 0.08 })], bein: grindefni({ litur: '#a5834c' }), rest: grindefni({ litur: '#8f8474', gegn: 0.3, lykill: 'g' }), sar: efni('#ff4a30', { emissiveIntensity: 0.9 }),
      aflettad: sameina(['batur', 'mani', 'thristrendingur', 'baun', 'stortrapisa', 'litlatrapisa', 'kollur', 'krokur', 'm1', 'm3', 'm4', 'm5', 'p1', 'p3', 'p4', 'p5', 'q3', 'q4', 'q5', 'd1', 'd3', 'd4', 'd5'].map((n) => A[n].geometry)) }
  }, [A])
  const rot = useRef<THREE.Group>(null), g = useRef<(THREE.Group | null)[]>([]), sar = useRef<(THREE.Mesh | null)[]>([]), w = useRef([0, 0, 0]), bil = useRef([0, 0, 0, 0]), T = useMemo(() => ({ q: new THREE.Quaternion(), v: new THREE.Vector3(), h: [0, 0, 0], R: Array.from({ length: 8 }, () => new THREE.Vector3()), f: new THREE.CatmullRomCurve3([], false, 'centripetal'), beygi: new THREE.Color('#7d6a52'), gull: new THREE.Color('#ffb347'), sin: new THREE.Color('#d8d2c4') }), [])
  useFrame((s, dt0) => {
    const dt = Math.min(dt0, 0.05), k = 1 - Math.exp(-dt * 7), { q, v, h, R, f } = T, m = RE.mein; horn(m, RE.kreppt, h)
    for (let i = 0; i < 3; i++) { w.current[i] += (h[i] - w.current[i]) * k; q.setFromAxisAngle(AX, w.current[i] - H0[i]); um(g.current[i]!, Q[i].toArray() as P3, q); g.current[i]!.updateMatrix() }
    rot.current!.updateWorldMatrix(true, true)
    // Hvar hver sin er slitin á leið sinni (0–1).
    const slit = [m === 'hnapp' ? 0.86 : 0, m === 'hamar' ? 0.9 : 0, m === 'hamar' ? 0.9 : 0, m === 'svanur' ? 0.84 : 0]
    D.L.forEach((L, j) => {
      bil.current[j] += ((slit[j] ? 1 : 0) - bil.current[j]) * k; const b = bil.current[j], at = slit[j] || 0.86
      L.forEach((p, i) => { v.copy(p.p); if (p.b) { g.current[p.b - 1]!.localToWorld(v); rot.current!.worldToLocal(v) } R[i].copy(v) })
      // Í hnappagatsfingri renna ytri böndin niður með liðnum.
      if ((j === 1 || j === 2) && bil.current[0] > 0.01) for (const i of [2, 3]) { v.copy(LOFI[1]).applyQuaternion(g.current[0]!.quaternion).multiplyScalar(0.07 * bil.current[0]); R[i].add(v) }
      f.points = R.slice(0, L.length)
      const r = j === 0 ? 0.023 : j === 3 ? 0.021 : 0.014, [S1, S2] = D.S[j], e1 = b > 0.02 ? at - 0.1 * b : 0.5, e2 = b > 0.02 ? at + 0.03 * b : 0.5
      for (let i = 0; i < N1; i++) { f.getPoint((i / (N1 - 1)) * e1, v); v.toArray(S1.p, i * 3); f.getPoint(e2 + (i / (N1 - 1)) * (1 - e2), v); v.toArray(S2.p, i * 3) }
      S1.uppfaera(r); S2.uppfaera(r)
      const a = sar.current[j]; if (a) { a.visible = b > 0.05; f.getPoint(e1, a.position); a.scale.setScalar(r * 1.1 * b * (1 + 0.15 * Math.sin(s.clock.elapsedTime * 5))) }
      const toga = j === 3 ? RE.kreppt * (1 - bil.current[3]) : (1 - RE.kreppt) * (slit[j] ? 0.15 : 1); D.M[j].color.copy(j === 3 ? T.beygi : T.sin).lerp(T.gull, mjuk(0.3, 1, toga) * 0.75); D.M[j].emissiveIntensity = 0.05 + 0.16 * mjuk(0.3, 1, toga); D.M[j].emissive.copy(D.M[j].color)
    })
  })
  const bein = (n: string) => <mesh geometry={A[n].geometry} material={D.bein} raycast={() => null} frustumCulled={false} />
  const mid = Q[0].clone().lerp(Q[2], 0.25), P = (b: number, u: number, d: number) => V([0, 0, 0]).copy(upph[b]).lerp(upph[b + 1], u).addScaledVector(LOFI[b], -d).toArray() as P3
  return <group position={[0.35, 0.1, 0]} rotation={[0, 0, 0.36]}><group rotation={[0, -2.45, 0]} scale={3.7}><group ref={rot} position={[-mid.x, -mid.y, -mid.z]}>
    <mesh geometry={D.aflettad} material={D.rest} raycast={() => null} renderOrder={2} />{bein('m2')}
    <group ref={(e) => { g.current[0] = e }}>{bein('p2')}<Merki position={P(1, 0.62, -0.02)} texti="Ytra band" hlid={-90} flokkur="lina" /><Merki position={P(1, 0.3, 0.09)} texti="Miðband" hlid={90} flokkur="lina" /><group ref={(e) => { g.current[1] = e }}>{bein('q2')}<group ref={(e) => { g.current[2] = e }}>{bein('d2')}</group></group></group>
    {D.S.flatMap((x, j) => x.map((y, i) => <mesh key={`${j}${i}`} geometry={y.geo} material={D.M[j]} frustumCulled={false} raycast={() => null} />))}
    {D.S.map((_, j) => <mesh key={j} ref={(e) => { sar.current[j] = e }} material={D.sar} raycast={() => null}><sphereGeometry args={[1, 16, 12]} /></mesh>)}
    <Merki position={P(0, 0.72, 0.1)} texti="Réttisin" hlid={90} flokkur="lina" /><Merki position={P(0, 0.8, -0.085)} texti="Beygisin" hlid={-90} flokkur="lina" />
  </group></group></group>
}

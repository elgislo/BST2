import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { glerefni } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import type { P3 } from '../sameiginlegt/form'
import { brjoskbein, grindefni, merkjaBrjosk, sameina } from '../sameiginlegt/grindefni'
import J from './lidir.json'

export type Gerd = 'hjor' | 'snun' | 'renni' | 'egg' | 'sodull' | 'kula'
/** Sex gerðir liðvökvaliða. v er staða á ásunum þremur frá -1 til 1. */
export const LI = { v: [0, 0, 0] as P3, last: [0, 0, 0] as P3 }
export const ASLITIR = ['#ffab40', '#4fe0b0', '#b48cff']
const HOND = ['batur', 'mani', 'thristrendingur', 'baun', 'stortrapisa', 'litlatrapisa', 'kollur', 'krokur', 'm2', 'm3', 'm4', 'm5', 'p2', 'p3', 'p4', 'p5', 'q2', 'q3', 'q4', 'q5', 'd2', 'd3', 'd4', 'd5'], THUM = ['m1', 'p1', 'd1']
const T = J.thumall, tu = new THREE.Vector3(T.n[0] - T.l[0], T.n[1] - T.l[1], T.n[2] - T.l[2]).normalize(), tz = new THREE.Vector3(0.25, 0, 1).addScaledVector(tu, -new THREE.Vector3(0.25, 0, 1).dot(tu)).normalize(), tx = tu.clone().cross(tz).normalize()
/** as: ásarnir þrír; bil: gráður í neikvæða og jákvæða átt, 0 er læst. */
export const LIDIR: Record<Gerd, { c: P3; as: P3[]; bil: [number, number][]; renna?: number; sn: P3; sk: number; hr: number; m: string; p: P3; hl: number }> = {
  hjor: { c: J.olnbogi.c as P3, as: [J.olnbogi.a as P3, [0, 0, 1], [0, 1, 0]], bil: [[0, -140], [0, 0], [0, 0]], sn: [0.05, -0.75, 0], sk: 0.74, hr: 1.05, m: 'Olnbogi', p: [0.1, 0, 0], hl: 90 },
  snun: { c: [0, 4.68, 0.76], as: [[1, 0, 0], [0, 0, 1], [0, 1, 0]], bil: [[0, 0], [0, 0], [42, -42]], sn: [0.55, -0.45, 0], sk: 1.85, hr: 0.7, m: 'Banakringla og banadýla', p: [0.35, -0.02, 0.1], hl: 70 },
  renni: { c: J.axlarhyrna.l as P3, as: [[1, 0, 0], [0, 0, 1], [0, 1, 0]], bil: [[-1, 1], [-1, 1], [0, 0]], renna: 0.055, sn: [0.45, 0.35, 0], sk: 2.7, hr: 0.5, m: 'Axlarhyrna og viðbein', p: [0, 0.12, 0], hl: 80 },
  egg: { c: J.ulnlidur.c as P3, as: [[1, 0, 0], [0, 0, 1], [0, 1, 0]], bil: [[65, -70], [-28, 18], [0, 0]], sn: [0.05, -0.55, 0], sk: 1.75, hr: 0.68, m: 'Úlnliður', p: [0.2, 0.05, 0], hl: 80 },
  sodull: { c: T.l as P3, as: [tz.toArray() as P3, tx.toArray() as P3, tu.toArray() as P3], bil: [[22, -46], [12, -50], [0, 0]], sn: [0.05, -0.35, 0], sk: 2.2, hr: 0.48, m: 'Stórtrapisa og miðhandarbein', p: [0.05, 0.08, 0], hl: 70 },
  kula: { c: J.mjodm.c as P3, as: [[1, 0, 0], [0, 0, 1], [0, 1, 0]], bil: [[18, -105], [-18, 42], [-38, 38]], sn: [0.05, -0.35, 0], sk: 1.2, hr: 0.85, m: 'Mjöðm', p: [0.35, 0.2, 0], hl: 100 },
}
export function Asar({ gerd }: { gerd: Gerd }) {
  const { nodes: A } = useLikanskra('./models/stod-hond.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: H } = useLikanskra('./models/stod-hryggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: K } = useLikanskra('./models/stod-kupa.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: L } = useLikanskra('./models/stod-leggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const G = useMemo(() => {
    const a = (n: string[]) => sameina(n.map((x) => A[x].geometry)), par = (f: THREE.BufferGeometry, h: THREE.BufferGeometry, d = 0.09) => ({ f: merkjaBrjosk(f, [h], d), h: merkjaBrjosk(h, [f], d) })
    return { hjor: () => par(a(['upphandleggur']), a(['oln', 'geislabein', ...HOND, ...THUM]), 0.1), snun: () => par(sameina(['c2', 'c3', 'c4', 'd_c2', 'd_c3', 'd_c4'].map((n) => H[n].geometry)), H.c1.geometry, 0.07), renni: () => par(a(['herdablad']), a(['vidbein']), 0.09), egg: () => par(a(['oln', 'geislabein']), a([...HOND, ...THUM]), 0.09), sodull: () => par(a(HOND), a(THUM), 0.05), kula: () => par(H.mjodmV.geometry, L.laerleggur.geometry, 0.1) }[gerd]()
  }, [gerd, A, H, L])
  const D = LIDIR[gerd], E = useMemo(() => ({ f: brjoskbein('#a8997e'), h: brjoskbein('#d0ae6c'), gler: glerefni('#cfe0f2', 0.5), band: grindefni({ litur: '#a86a5a' }) }), [])
  const kupa = useMemo(() => sameina(Object.values(K).filter((m) => m.isMesh).map((m) => m.geometry)), [K])
  const hr = useRef<THREE.Group>(null), v = useRef<P3>([0, 0, 0]), bl = useRef([0, 0, 0]), kul = useRef<(THREE.Mesh | null)[]>([])
  const as = useMemo(() => D.as.map((x) => new THREE.Vector3(...x)), [D]), q = useMemo(() => [0, 1, 2].map(() => new THREE.Quaternion()), [])
  const M = useMemo(() => ASLITIR.map((l) => ({ a: new THREE.MeshBasicMaterial({ color: new THREE.Color(l).multiplyScalar(1.2), transparent: true, depthTest: false }), h: new THREE.MeshBasicMaterial({ color: l, transparent: true, opacity: 0.5 }) })), [])
  // Boginn sýnir allt hreyfisviðið um hvern ás og kúlan stöðuna núna.
  const bogar = useMemo(() => as.map((a, i) => {
    const [n, p] = D.bil[i]; if ((!n && !p) || D.renna) return null
    const vis = i === 2 ? new THREE.Vector3(0, 0, 1) : gerd === 'sodull' ? tu.clone() : new THREE.Vector3(0, -1, 0), u = vis.addScaledVector(a, -vis.dot(a)).normalize(), pt = Array.from({ length: 41 }, (_, k) => u.clone().applyAxisAngle(a, ((n + ((p - n) * k) / 40) * Math.PI) / 180).multiplyScalar(D.hr))
    return { u, g: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt), 60, 0.011 * (2.2 / D.sk + 0.4), 8) }
  }), [as, D, gerd])
  const stong = useMemo(() => new THREE.CylinderGeometry(0.009, 0.009, 1, 8), []), kg = useMemo(() => new THREE.SphereGeometry(1, 16, 12), []), Y = useMemo(() => new THREE.Vector3(0, 1, 0), []), w = useMemo(() => new THREE.Vector3(), [])
  const aq = useMemo(() => as.map((a) => new THREE.Quaternion().setFromUnitVectors(Y, a)), [as, Y])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = 1 - Math.exp(-dt * 9), o = hr.current!; o.quaternion.identity(); o.position.set(...D.c)
    const horn = [0, 1, 2].map((i) => {
      v.current[i] += (LI.v[i] - v.current[i]) * k; const [n, p] = D.bil[i], x = v.current[i], laest = !n && !p; bl.current[i] += ((laest ? Math.min(1, Math.abs(LI.v[i]) * 3) : 0) - bl.current[i]) * k * 1.5; LI.last[i] = bl.current[i]
      const m = M[i]; m.a.opacity = laest ? 0.12 + 0.75 * bl.current[i] : 0.95; m.a.color.set(laest ? '#ff4a3a' : ASLITIR[i]).multiplyScalar(laest ? 1.4 : 1.2)
      return laest ? Math.tanh(x * 2) * 0.035 : D.renna ? 0 : ((x < 0 ? n * -x : p * x) * Math.PI) / 180
    })
    if (D.renna) { o.position.x += 0; o.position.addScaledVector(w.set(0, 0, 1), v.current[0] * D.renna).addScaledVector(w.set(0, 1, 0), v.current[1] * D.renna * 0.8) }
    for (let i = 0; i < 3; i++) { q[i].setFromAxisAngle(as[i], horn[i]); const b = bogar[i], m = kul.current[i]; if (b && m) { m.position.copy(b.u).applyAxisAngle(as[i], horn[i]).multiplyScalar(D.hr).add(w.set(...D.c)); m.scale.setScalar(0.03 * (2.2 / D.sk + 0.35)) } }
    o.quaternion.copy(q[0]).multiply(q[1]).multiply(q[2])
  })
  const c = D.c
  return <group position={[0.85, gerd === 'kula' ? 0.95 : gerd === 'egg' ? 0.75 : gerd === 'hjor' ? -0.35 : gerd === 'snun' ? -0.85 : gerd === 'sodull' ? 0.6 : 0.15, 0]} rotation={D.sn} scale={D.sk}><group position={[-c[0], -c[1], -c[2]]}>
    <mesh geometry={G.f} material={E.f} raycast={() => null} />
    <group ref={hr}><group position={[-c[0], -c[1], -c[2]]}><mesh geometry={G.h} material={E.h} raycast={() => null} frustumCulled={false} />{gerd === 'snun' && <mesh geometry={kupa} material={E.gler} position={[0, 5.4, 0.8]} renderOrder={4} raycast={() => null} />}</group></group>
    {gerd === 'snun' && <mesh material={E.band} position={[0, 4.7, 0.755]} rotation={[Math.PI / 2, 0, Math.PI]} raycast={() => null}><torusGeometry args={[0.085, 0.018, 10, 30, Math.PI]} /></mesh>}
    {as.map((_, i) => <mesh key={i} geometry={stong} material={M[i].a} position={c} quaternion={aq[i]} scale={[1.5 / D.sk + 0.5, D.hr * 2.3, 1.5 / D.sk + 0.5]} renderOrder={6} raycast={() => null} />)}
    {bogar.map((b, i) => b && <group key={i}><mesh geometry={b.g} material={M[i].h} position={c} raycast={() => null} /><mesh ref={(e) => { kul.current[i] = e }} geometry={kg} material={M[i].a} renderOrder={7} raycast={() => null} /></group>)}
    <Merki position={[c[0] + D.p[0], c[1] + D.p[1], c[2] + D.p[2]]} texti={D.m} hlid={D.hl} flokkur="lina" />
  </group></group>
}

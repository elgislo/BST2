import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'

/** m: boð með serótóníni og noradrenalíni. k: kortisól. d: drekinn. */
const STIG = [
  { m: 1, k: 0.12, d: 1, merki: 'Boð um allan heilann' },
  { m: 0.85, k: 0.75, d: 0.9, merki: 'Kortisól helst hátt' },
  { m: 0.4, k: 0.9, d: 0.6, merki: 'Boðskiptin raskast' },
  { m: 0.32, k: 1, d: 0.3, merki: 'Drekinn getur rýrnað' },
  { m: 0.92, k: 0.25, d: 0.9, merki: 'Jafnvægi næst á ný' },
]
/** Brautir frá heilastofni. Fyrstu fimm flytja serótónín og hinar noradrenalín. */
const R: P3 = [0.02, 6.66, -0.17], L: P3 = [0.07, 6.74, -0.24]
const BRAUTIR: P3[][] = [
  [R, [0.05, 6.88, 0.02], [0.1, 6.9, 0.34], [0.2, 7.08, 0.62], [0.24, 7.42, 0.6]],
  [R, [0.1, 6.8, -0.12], [0.22, 6.87, -0.08], [0.3, 6.9, -0.06]],
  [R, [0.07, 6.84, 0], [0.18, 6.88, 0.08], [0.3, 6.89, 0.1]],
  [R, [0.05, 6.9, 0.1], [0.07, 7.08, 0.5], [0.08, 7.4, 0.36], [0.1, 7.54, -0.1], [0.12, 7.38, -0.6]],
  [R, [0.01, 6.84, -0.02], [0.02, 6.92, 0.1]],
  [L, [0.08, 6.98, -0.06], [0.12, 7.14, 0.28], [0.26, 7.32, 0.5], [0.34, 7.5, 0.32]],
  [L, [0.12, 7, -0.24], [0.28, 7.3, -0.3], [0.4, 7.52, -0.24]],
  [L, [0.16, 6.92, -0.42], [0.26, 7.06, -0.7]],
]
const KORT: P3[][] = [[[0.3, 6.28, 0.66], [0.34, 6.55, 0.42], [0.34, 6.75, 0.12], [0.3, 6.9, -0.05]], [[0.3, 6.28, 0.66], [0.34, 6.6, 0.62], [0.3, 6.9, 0.55], [0.26, 7.3, 0.62]]]
const kurva = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))
/** Heilinn frá hlið með brautum frá heilastofni upp í börk, dreka og möndlu. */
export function Skapnet({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), M = useMjukt(a.m, 0.8), K = useMjukt(a.k, 0.8), D = useMjukt(a.d, 0.6), dr = useRef<THREE.Mesh>(null)
  const stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 }), dreki = useVef({ a: '#6fd08a', b: '#2f7a4c', tid: 9, hryf: 0.004, gljai: 0.5 }), mandla = useVef({ a: '#e07a6a', b: '#8a3a3a', tid: 9, hryf: 0.004, gljai: 0.5 }), st = useVef({ a: '#e8a0c8', b: '#8a4a78', tid: 9, hryf: 0.004, gljai: 0.5 })
  const e = useMemo(() => ({ gler: new THREE.MeshPhysicalMaterial({ color: '#c79ab8', transparent: true, opacity: 0.06, roughness: 0.4, clearcoat: 0.5, depthWrite: false }), ennis: new THREE.MeshPhysicalMaterial({ color: '#e8b0d0', transparent: true, opacity: 0.11, roughness: 0.4, clearcoat: 0.5, depthWrite: false }), s: new THREE.MeshStandardMaterial({ color: '#a07428', roughness: 0.6 }), n: new THREE.MeshStandardMaterial({ color: '#35708e', roughness: 0.6 }), gr: [new THREE.Color('#7c8a80'), new THREE.Color('#6fd08a')] }), [])
  const f = useMemo(() => { const b = BRAUTIR.map(kurva); return { b, k: KORT.map(kurva), g: b.map((c) => new THREE.TubeGeometry(c, 70, 0.009, 10)) } }, [])
  useFrame(() => { dreki.color.copy(e.gr[0]).lerp(e.gr[1], D.current); const k = lerp(0.88, 1, D.current); dr.current?.scale.setScalar(k); dr.current?.position.set(0, 6.9 * (1 - k), -0.1 * (1 - k)) })
  return <group position={sima ? [0, 0.75, 0] : [0.75, 0.55, 0]} rotation={[0.05, -1.12, 0]} scale={sima ? 2 : 3.7}><group position={[0, -6.98, 0.05]}>
    {['hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((k) => <mesh key={k} geometry={h[k]} material={e.gler} raycast={() => null} renderOrder={3} />)}
    <mesh geometry={h.ennisblad} material={e.ennis} raycast={() => null} renderOrder={3} />
    {['bru', 'midheili', 'maenukylfa'].map((k) => <mesh key={k} geometry={h[k]} material={stofn} raycast={() => null} />)}
    <mesh ref={dr} geometry={h.dreki} material={dreki} raycast={() => null} /><mesh geometry={h.mandla} material={mandla} raycast={() => null} /><mesh geometry={h.undirstuka} material={st} raycast={() => null} /><mesh geometry={h.heiladingull} material={st} raycast={() => null} />
    {f.g.map((g, i) => <mesh key={i} geometry={g} material={i < 5 ? e.s : e.n} raycast={() => null} />)}
    {[0, 1].map((q) => <Agnir key={q} n={q ? 60 : 100} litur={q ? '#6fc4f0' : '#ffc24a'} ljos={1.1} r={0.02} f={(i, t, o) => { if (slembi(i, 1 + q) > M.current) return false; const c = f.b[q ? 5 + (i % 3) : i % 5], u = (slembi(i, 3 + q) + t * 0.13) % 1; c.getPointAt(u, o.position); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />)}
    {/* Kortisól berst með blóðinu að drekanum og framheilaberkinum */}
    <Agnir n={70} litur="#ff5f8f" ljos={0.7} f={(i, t, o) => { if (slembi(i, 7) > K.current) return false; const u = (slembi(i, 8) + t * 0.1) % 1; f.k[i % 2].getPointAt(u, o.position); o.position.x += (slembi(i, 9) - 0.5) * 0.12; o.position.y += (slembi(i, 10) - 0.5) * 0.12; o.position.z += (slembi(i, 11) - 0.5) * 0.12; o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }}><octahedronGeometry args={[0.024, 0]} /></Agnir>
    <Merki position={[0.24, 7.42, 0.6]} hlid={-130} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} /><Merki position={[0.32, 6.9, -0.12]} hlid={20} texti="Dreki" flokkur="lina" /><Merki position={[0.32, 6.88, 0.1]} hlid={-150} texti="Mandla" flokkur="lina" /><Merki position={[0.02, 6.62, -0.2]} hlid={60} texti="Heilastofn" flokkur="lina daufur" />
    {a.k > 0.5 && <Merki position={[0.33, 6.5, 0.45]} hlid={-120} texti="Kortisól" flokkur="lina" />}
  </group></group>
}

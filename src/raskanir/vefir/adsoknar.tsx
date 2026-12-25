import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Heili, lysa, Manneskja, stada, Svid } from './sameiginlegt/Heilanet'

/** te: tengingar milli punkta, au: hve margir punktar horfa á mann, fj: fjarlægð punktanna, ro: staða á geðrofsrófi. */
const STIG = [
  { te: 0, au: 0, fj: 1, ro: 0.06, t: 'Bara tilviljun' },
  { te: 0.25, au: 1, fj: 0.92, ro: 0.32, t: 'Af hverju horfa þau?' },
  { te: 0, au: 0, fj: 1.35, ro: 0.22, t: 'Gott að vera í friði' },
  { te: 1, au: 0.2, fj: 1, ro: 0.62, t: 'Þetta er skilaboð' },
  { te: 0.25, au: 0.05, fj: 1, ro: 0.4, t: 'Gæti líka verið tilviljun' },
]
type P3 = [number, number, number]
const N = 40, R = 1.75
const PUNKTAR: P3[] = Array.from({ length: N }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), q = i * 2.39996, s = 0.86 + 0.22 * slembi(i, 1); return [r * Math.cos(q) * R * s, y * R * 1.08 * s, r * Math.sin(q) * R * s * 0.75] })
const LINUR = (() => { const l: [number, number][] = []; for (let i = 0; i < N; i++) { const d = PUNKTAR.map((p, j) => ({ j, d: Math.hypot(p[0] - PUNKTAR[i][0], p[1] - PUNKTAR[i][1], p[2] - PUNKTAR[i][2]) })).sort((a, b) => a.d - b.d); for (const q of d.slice(1, 4)) if (q.j > i) l.push([i, q.j]) } return l })()
const PR = 26
/** Punktar í kringum manneskjuna. Þeir verða að augum eða tengjast í mynstur. */
export function Mynstur(e: Senueigindi) {
  const a = stada(STIG, e, 3), TE = useMjukt(a.te, 1), AU = useMjukt(a.au, 0.7), FJ = useMjukt(a.fj, 0.6), RO = useMjukt(a.ro, 0.8), k = useRef<THREE.Mesh>(null), aug = useRef<THREE.InstancedMesh>(null), o2 = useMemo(() => new THREE.Object3D(), []), auga = useMemo(() => new THREE.SphereGeometry(0.052, 20, 14), [])
  const m = useMemo(() => ({ a: new THREE.MeshPhysicalMaterial({ color: '#7a1420', roughness: 0.2, clearcoat: 1 }), k: lysa('#fff0d0', 0.6), r: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, clearcoat: 0.6 }), g: new THREE.MeshPhysicalMaterial({ color: '#33264a', roughness: 0.75 }) }), [])
  const rof = useMemo(() => { const g = new THREE.CapsuleGeometry(0.1, 7.2, 12, 24, 60), p = g.attributes.position, c = new Float32Array(p.count * 3), A = new THREE.Color('#4f8f78'), B = new THREE.Color('#8a68c0'), C = new THREE.Color('#c8485a'), q = new THREE.Color(); for (let i = 0; i < p.count; i++) { const u = THREE.MathUtils.clamp((p.getY(i) + 3.7) / 7.4, 0, 1); if (u > 0.5) q.lerpColors(B, A, (u - 0.5) * 2); else q.lerpColors(C, B, u * 2); q.toArray(c, i * 3) } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g }, [])
  const stadur = (i: number, t: number): P3 => { const p = PUNKTAR[i], f = FJ.current, h = 1 - 0.6 * TE.current; return [p[0] * f + 0.09 * h * Math.sin(t * 0.7 + i * 1.7), p[1] * Math.min(f, 1.12) + 0.09 * h * Math.cos(t * 0.6 + i * 2.3), p[2] * f] }
  useFrame(({ clock }) => {
    const t = clock.elapsedTime; if (k.current) k.current.position.x = -3.6 + 7.2 * RO.current + 0.04 * Math.sin(t); const q = aug.current; if (!q) return
    for (let i = 0; i < N; i++) { const p = stadur(i, t), l = Math.hypot(...p) || 1, s = slembi(i, 6) < AU.current ? 1 : 0.0001; o2.position.set(p[0] * (1 - 0.085 / l), p[1] * (1 - 0.085 / l), p[2] * (1 - 0.085 / l) + 0.05); o2.scale.setScalar(s); o2.updateMatrix(); q.setMatrixAt(i, o2.matrix) } q.instanceMatrix.needsUpdate = true
  })
  return <Svid>
    <Heili p={[-2.75, 1.45, 0]} s={1.75} ljos={{ gagnaugablad: ['#c79aff', 0.25 + 0.5 * a.te], djupkjarnar: ['#ffcf6a', 0.2 + 0.7 * a.te], mandla: ['#ff7a7a', a.au], ennisblad: ['#8fb8ff', 0.6] }} merki={[{ p: [0.15, 7.5, 0.6], t: 'Getur efast', hlid: -70 }, { p: [0.12, 6.92, 0.3], t: a.te > 0.8 ? 'Allt fær vægi' : 'Umbunarkjarni', hlid: 95, f: a.te > 0.8 ? 'fremst' : 'daufur' }]} />
    <group position={[1.95, 0.3, 0]}>
      <Manneskja p={[0, 0, 0]} s={0.135} litur="#c4b0dc" stelling={(t) => ({ hofud: a.au > 0.8 ? 0.25 : 0.05 * Math.sin(t), armarU: 0.05, armarF: a.au > 0.8 ? 0.35 : 0.1 })} hreyfa={(g, t) => { g.rotation.y = a.au > 0.8 ? 0.7 * Math.sin(t * 1.4) : 0.25 * Math.sin(t * 0.5) }} />
      <Agnir n={N} litur="#ffcf6a" ljos={0.35} f={(i, t, o) => { const p = stadur(i, t); o.position.set(...p); o.scale.setScalar(0.75 + 0.35 * AU.current + 0.1 * Math.sin(t * 2 + i)) }}><sphereGeometry args={[0.1, 24, 18]} /></Agnir>
      <instancedMesh ref={aug} args={[auga, m.a, N]} raycast={ekki} frustumCulled={false} />
      <Agnir n={LINUR.length * PR} litur="#c79aff" ljos={0.5} f={(i, t, o) => { const l = Math.floor(i / PR), u = (i % PR) / (PR - 1); if (slembi(l, 7) > TE.current) return false; const p = stadur(LINUR[l][0], t), q = stadur(LINUR[l][1], t); o.position.set(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u); o.scale.setScalar(0.8 + 0.5 * Math.max(0, Math.sin(t * 2.5 - u * 5 + l))) }}><sphereGeometry args={[0.02, 8, 6]} /></Agnir>
      <Merki position={[0, 2.2, 0]} texti={a.t} flokkur={a.te > 0.8 || a.au > 0.8 ? 'fremst' : ''} />
    </group>
    <group position={[0, -2.75, 0.2]}><mesh geometry={rof} material={m.r} rotation={[0, 0, Math.PI / 2]} raycast={ekki} /><mesh ref={k} material={m.k} position={[0, 0, 0.12]} raycast={ekki}><sphereGeometry args={[0.2, 36, 26]} /></mesh>
      <Merki position={[-3, 0.45, 0]} texti="Venjulegur breytileiki" flokkur="daufur" /><Merki position={[3.4, 0.45, 0]} texti="Geðklofi" flokkur="daufur" /></group>
  </Svid>
}

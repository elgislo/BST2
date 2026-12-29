import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, grein, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** lif: hlutfall frumna á lífi í sortukjarna. lewy: útfellingar í þeim. nedar og ofar: útfellingar í mænukylfu og heilaberki. */
const STIG = [
  { lif: 1, lewy: 0, nedar: 0, ofar: 0, merki: 'Nóg af dópamíni' },
  { lif: 0.96, lewy: 0, nedar: 1, ofar: 0, merki: 'Enn nóg af dópamíni' },
  { lif: 0.62, lewy: 0.6, nedar: 1, ofar: 0, merki: 'Dópamín minnkar' },
  { lif: 0.26, lewy: 1, nedar: 1, ofar: 0, merki: 'Of lítið dópamín' },
  { lif: 0.14, lewy: 1, nedar: 1, ofar: 1, merki: 'Nær ekkert dópamín' },
]
const N = 11, FR = Array.from({ length: N }, (_, i) => ({ x: -4 + i * 0.68 + (slembi(i, 1) - 0.5) * 0.25, y: -2.35 + (i % 2 ? 0.5 : -0.35) + (slembi(i, 2) - 0.5) * 0.3, z: i % 2 ? -0.6 : 0.25, deyr: ((i * 5) % N) / N + 0.04 }))
const TAKA = [-3.5, -1.75, 0, 1.75, 3.5], KYLFA: P3[] = [[4.2, -2.75, 0.2], [4.95, -2.05, -0.2]], TOPP = 1.15
/** Taugafrumur í sortukjarna senda síma upp í rákakjarna og losa þar dópamín. */
export function Sortukjarni({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), A = useMjukt(a.lif, 0.6), W = useMjukt(a.lewy, 0.7), M = useMjukt(a.nedar, 0.7), O = useMjukt(a.ofar, 0.7), hop = useRef<(THREE.Group | null)[]>([])
  const fr = useVef({ a: '#8a6a9a', b: '#4a3058', tid: 3, hryf: 0.03, gljai: 0.5 }), tk = useVef({ a: '#6f9ac0', b: '#2f4d74', tid: 2.4, hryf: 0.02, gljai: 0.5 }), kyl = useVef({ a: '#8fb09a', b: '#476a58', tid: 3, hryf: 0.03, gljai: 0.4 }), hjup = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffd9e6', roughness: 0.3, transparent: true, opacity: 0.45, depthWrite: false }), [])
  const g = useMemo(() => {
    const ferlar = FR.map((f, i) => { const tx = TAKA[i % 5] + (i > 4 ? 0.5 : -0.35) * (i > 9 ? 0 : 1), k: P3[] = [[f.x, f.y + 0.3, f.z], [f.x + 0.12, f.y + 1.2, f.z], [lerp(f.x, tx, 0.6), -0.1, f.z * 0.5], [tx, TOPP - 0.2, 0.1]]; return { c: new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p))), simi: grein(k, 0.1, 0.055) } })
    return { ferlar, stubbar: [grein([[0, 0, 0], [-0.4, -0.3, 0.1], [-0.65, -0.75, 0.15]], 0.13, 0.03), grein([[0, 0, 0], [0.4, -0.25, 0.1], [0.75, -0.6, 0]], 0.13, 0.03), grein([[0, 0, 0], [0.05, -0.5, 0.15], [-0.05, -0.95, 0.2]], 0.12, 0.03)] }
  }, [])
  const lif = (i: number) => mjuk(FR[i].deyr - 0.05, FR[i].deyr + 0.05, A.current * 1.02)
  useFrame(() => hop.current.forEach((m, i) => { if (m) { const k = lif(i); m.visible = k > 0.02; m.children[0].scale.setScalar(Math.max(0.001, k)); m.children[1].visible = k > 0.5 } }))
  return <group position={sima ? [0.1, 1.15, 0] : [0.95, 0.35, 0]} scale={sima ? 0.56 : 0.86}>
    {FR.map((f, i) => <group key={i} ref={(m) => { hop.current[i] = m }}><group position={[f.x, f.y, f.z]}><mesh material={fr} scale={[1, 1.25, 0.95]} raycast={() => null}><sphereGeometry args={[0.36, 36, 26]} /></mesh>{g.stubbar.map((q, j) => <mesh key={j} geometry={q} material={fr} raycast={() => null} />)}</group><mesh geometry={g.ferlar[i].simi} material={fr} raycast={() => null} /></group>)}
    {/* Dökkt litarefni í frumunum */}
    <Agnir n={N * 16} litur="#1d1016" ljos={0} r={0.05} f={(i, _t, o) => { const j = Math.floor(i / 16), k = lif(j), f = FR[j], w = slembi(i, 3) * 6.283, r = 0.3 * Math.sqrt(slembi(i, 4)); if (k < 0.1) return false; o.position.set(f.x + Math.cos(w) * r * k, f.y - 0.05 + Math.sin(w) * r * 1.15 * k, f.z + Math.sqrt(Math.max(0, 0.36 ** 2 - r * r)) * 0.96 * k); o.scale.setScalar(k) }} />
    {/* Lewy-korn: þéttur kjarni með ljósum hjúp */}
    {[[hjup, 0.72] as const, [null, 0.4] as const].map(([e, st], m) => { const f = (i: number, _t: number, o: THREE.Object3D) => { let p: P3, k: number; if (i < N) { k = lif(i) * mjuk(slembi(i, 5) * 0.6, slembi(i, 5) * 0.6 + 0.4, W.current); p = [FR[i].x + 0.08, FR[i].y + 0.1, FR[i].z + 0.36] } else if (i < N + 2) { k = M.current; const q = KYLFA[i - N]; p = [q[0], q[1], q[2] + 0.42] } else { k = O.current * (i % 2 ? 1 : 0.8); p = [TAKA[i - N - 2] + 0.2, TOPP + 1.05, 0.62] } o.position.set(...p); o.scale.setScalar(Math.max(0.001, k * st)) }
      return e ? <Blodrur key={m} n={N + 7} e={e} f={f} /> : <Agnir key={m} n={N + 7} litur="#ff5a92" ljos={0.35} r={0.24} f={(i, t, o) => { f(i, t, o); if (o.scale.x < 0.02) return false }} /> })}
    {KYLFA.map((p, i) => <group key={i} position={p}><mesh material={kyl} raycast={() => null}><sphereGeometry args={[0.42, 36, 26]} /></mesh>{g.stubbar.map((q, j) => <mesh key={j} geometry={q} material={kyl} rotation={[0, 0, i * 2 + j]} scale={0.8} raycast={() => null} />)}</group>)}
    {/* Frumur í rákakjarna sem taka við dópamíni */}
    {TAKA.map((x) => <group key={x} position={[x, TOPP + 1.05, -0.1]}><mesh material={tk} scale={[1.15, 0.95, 1]} raycast={() => null}><sphereGeometry args={[0.6, 40, 28]} /></mesh>{[-0.42, 0, 0.42].map((d) => <mesh key={d} material={tk} position={[d, -0.6 + Math.abs(d) * 0.25, 0.1]} raycast={() => null}><capsuleGeometry args={[0.075, 0.24, 8, 16]} /></mesh>)}{g.stubbar.map((q, j) => <mesh key={j} geometry={q} material={tk} rotation={[Math.PI, 0, j * 0.3]} position={[0, 0.3, 0]} raycast={() => null} />)}</group>)}
    {/* Boð upp eftir símunum og dópamín við endana */}
    <Agnir n={N * 5} litur="#fff3b0" ljos={1.2} r={0.055} f={(i, t, o) => { const j = i % N; if (lif(j) < 0.6) return false; const u = (slembi(j, 6) + t * 0.32 - Math.floor(i / N) * 0.025) % 1; if (u < 0) return false; g.ferlar[j].c.getPoint(u, o.position); o.position.z += 0.1; o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10)) }} />
    <Agnir n={N * 16} litur="#ff9ad0" ljos={0.8} r={0.055} f={(i, t, o) => { const j = i % N; if (lif(j) < 0.6) return false; const u = (slembi(i, 7) + t * 0.3) % 1; g.ferlar[j].c.getPoint(1, o.position); o.position.x += (slembi(i, 8) - 0.5) * (0.2 + 1.3 * u); o.position.y += lerp(0.02, 0.52, u); o.position.z += 0.15 + 0.3 * slembi(i, 9); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Merki position={[-1.75, TOPP + 1.95, 0.2]} texti="Rákakjarni" flokkur="daufur" /><Merki position={[2.65, TOPP - 0.15, 0.4]} hlid={0} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} /><Merki position={[-3.6, -1.2, 0.5]} hlid={sima ? 0 : -10} texti="Sortukjarni" flokkur="daufur" /><Merki position={[4.3, -3.45, 0.4]} texti={a.nedar ? 'Lewy-korn í mænukylfu' : 'Mænukylfa'} flokkur={a.nedar ? '' : 'daufur'} />
  </group>
}

import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import type { P3 } from '../sameiginlegt/form'
import { grindefni, hlid } from '../sameiginlegt/grindefni'

export type Svaedi = 'hofudkupa' | 'hryggur' | 'brjostkassi' | 'axlargrind' | 'armleggir' | 'hendur' | 'mjadmagrind' | 'laerleggir' | 'fotleggir' | 'faetur'
/** Ásinn og útlimirnir. sundur 0–1 dregur útlimina frá ásnum. */
export const AS = { sundur: 0, valid: '' as Svaedi | '' }
const OF: P3 = [0, 1.5, -0.9]
// Hve langt hver hluti fer: [út til hliðar, upp].
const UT: Record<Svaedi, [number, number]> = { hofudkupa: [0, 0.55], hryggur: [0, 0], brjostkassi: [0, 0], axlargrind: [0.75, 0.3], armleggir: [1.35, 0.1], hendur: [1.75, -0.35], mjadmagrind: [0.55, -0.15], laerleggir: [0.75, -0.55], fotleggir: [0.75, -1.05], faetur: [0.75, -1.5] }
const HLIDAR = ['axlargrind', 'armleggir', 'hendur', 'mjadmagrind', 'laerleggir', 'fotleggir', 'faetur'] as const
export function As({ onVal, nofn = true, children }: { onVal: (s: Svaedi) => void; nofn?: boolean; children?: ReactNode }) {
  const { scene } = useLikanskra('./models/stod-heim.glb'), H = useLikanskra('./models/stod-hryggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const B = useMemo(() => {
    const o: Record<string, THREE.BufferGeometry> = {}; scene.traverse((x) => { if ((x as THREE.Mesh).isMesh) o[x.name] = (x as THREE.Mesh).geometry })
    const L: { n: Svaedi; s: 1 | 0 | -1; g: THREE.BufferGeometry; p: P3 }[] = [{ n: 'hofudkupa', s: 0, g: o.hofudkupa, p: [0, 0, 0] }, { n: 'hryggur', s: 0, g: o.hryggur, p: [0, 0, 0] }, { n: 'hryggur', s: 0, g: H.nodes.spjald.geometry, p: OF }, { n: 'brjostkassi', s: 0, g: o.brjostkassi, p: [0, 0, 0] }]
    for (const n of HLIDAR) for (const s of [1, -1] as const) L.push(n === 'mjadmagrind' ? { n, s, g: H.nodes[s > 0 ? 'mjodmV' : 'mjodmH'].geometry, p: OF } : { n, s, g: hlid(o[n], s), p: [0, 0, 0] })
    // Innri endi viðbeinsins er sá hluti axlargrindar sem er næst miðlínu.
    const p = o.axlargrind.attributes.position; let b = 9, sc: P3 = [0.2, 4.6, 0.4]; for (let i = 0; i < p.count; i++) { const x = p.getX(i); if (x > 0 && x < b) { b = x; sc = [x, p.getY(i), p.getZ(i)] } }
    return { L, sc }
  }, [scene, H])
  const M = useMemo(() => B.L.map(({ n }) => { const as = n === 'hofudkupa' || n === 'hryggur' || n === 'brjostkassi', m = grindefni({ litur: as ? '#c99a4a' : '#7f97ad' }); m.userData.u.gL.value.set(as ? '#ffc05a' : '#8ccaff'); return m }), [B])
  const R = useRef<(THREE.Mesh | null)[]>([]), S = useRef(0), t = useRef(0), hop = useRef<THREE.Group>(null)
  const TE = useMemo(() => ([[B.sc, 'axlargrind'], [[0.5, 0.42, -0.5], 'mjadmagrind']] as [P3, Svaedi][]).flatMap(([p, n]) => [1, -1].map((s) => ({ p: new THREE.Vector3(p[0] * s, p[1], p[2]), n, s }))), [B])
  const kula = useMemo(() => new THREE.SphereGeometry(0.1, 18, 14), []), stong = useMemo(() => new THREE.CylinderGeometry(0.022, 0.022, 1, 8), []), mL = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff7a5a').multiplyScalar(1.3), transparent: true, opacity: 0.9, depthTest: false }), [])
  const K = useRef<(THREE.Mesh | null)[]>([]), w = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), d: new THREE.Vector3(), y: new THREE.Vector3(0, 1, 0) }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = 1 - Math.exp(-dt * 5); S.current += (AS.sundur - S.current) * k; t.current += dt
    hop.current!.scale.setScalar(0.385 - 0.06 * S.current)
    B.L.forEach((b, i) => { const o = R.current[i]!, u = UT[b.n]; o.position.set(b.p[0] + b.s * u[0] * S.current, b.p[1] + u[1] * S.current, b.p[2]); const g = M[i].userData.u.gM; g.value += ((AS.valid === b.n ? 0.85 : 0) - g.value) * k * 1.6 })
    mL.opacity = 0.9 * mjuk(0.02, 0.25, S.current) * (0.72 + 0.28 * Math.sin(t.current * 4))
    TE.forEach((q, i) => {
      const u = UT[q.n]; w.a.copy(q.p); w.b.copy(q.p); w.b.x += q.s * u[0] * S.current; w.b.y += u[1] * S.current
      const [a, b, c] = [K.current[i * 3]!, K.current[i * 3 + 1]!, K.current[i * 3 + 2]!]; a.position.copy(w.a); b.position.copy(w.b); a.scale.setScalar(0.8); b.scale.setScalar(0.8)
      c.position.copy(w.a).add(w.b).multiplyScalar(0.5); w.d.copy(w.b).sub(w.a); c.scale.set(1, Math.max(0.001, w.d.length()), 1); c.quaternion.setFromUnitVectors(w.y, w.d.normalize())
    })
  })
  const synt = (e: HTMLElement) => { e.style.opacity = S.current > 0.4 ? '1' : '0' }
  return <group ref={hop} position={[0.9, 0.5, 0]} rotation={[0, -0.3, 0]}>
    {B.L.map((b, i) => <mesh key={i} ref={(e) => { R.current[i] = e }} geometry={b.g} material={M[i]} onClick={(e) => { if (e.delta < 6) { e.stopPropagation(); onVal(b.n) } }} />)}
    {TE.flatMap((_, i) => [0, 1, 2].map((j) => <mesh key={`${i}${j}`} ref={(e) => { K.current[i * 3 + j] = e }} geometry={j === 2 ? stong : kula} material={mL} renderOrder={6} raycast={() => null} frustumCulled={false} />))}
    {children}{nofn && <><Merki position={[B.sc[0] + 0.4, B.sc[1] + 0.12, B.sc[2]]} texti="Bringu- og viðbeinsliður" hlid={70} flokkur="lina" breyta={synt} /><Merki position={[0.8, 0.35, -0.4]} texti="Spjald- og mjaðmarliður" hlid={90} flokkur="lina" breyta={synt} /></>}
  </group>
}

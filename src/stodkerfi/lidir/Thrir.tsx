import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { brjoskbein, grindefni, merkjaBrjosk, sameina } from '../sameiginlegt/grindefni'
import J from './lidir.json'

/** Þrjár gerðir liða undir sama krafti. kraftur er -1 til 1. */
export const TH = { kraftur: 0 }
const simi = matchMedia('(max-width: 760px)').matches
export function Thrir() {
  const { nodes: K } = useLikanskra('./models/stod-kupa.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: H } = useLikanskra('./models/stod-hryggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: A } = useLikanskra('./models/stod-hond.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const G = useMemo(() => ({
    V: sameina(['hvirfilV', 'gagnV'].map((n) => K[n].geometry)), H: sameina(['hvirfilH', 'gagnH'].map((n) => K[n].geometry)), A: sameina(['enni', 'hnakki', 'fleyg', 'andlit', 'tennurU'].map((n) => K[n].geometry)),
    uh: merkjaBrjosk(A.upphandleggur.geometry, [A.oln.geometry, A.geislabein.geometry], 0.1), fram: merkjaBrjosk(sameina([A.oln.geometry, A.geislabein.geometry]), [A.upphandleggur.geometry], 0.1),
  }), [K, A])
  const thof = useMemo(() => H.d_l3.geometry.clone(), [H]), grunnur = useMemo(() => (H.d_l3.geometry.attributes.position.array as Float32Array).slice(), [H])
  const E = useMemo(() => ({ kupa: grindefni({ litur: '#c4ad82' }), lid: grindefni({ litur: '#c4a573' }), thof: grindefni({ litur: '#4d7f99' }), bein: brjoskbein('#c4ad82') }), [])
  const kV = useRef<THREE.Mesh>(null), kH = useRef<THREE.Mesh>(null), l3 = useRef<THREE.Group>(null), fr = useRef<THREE.Group>(null), hop = useRef<(THREE.Group | null)[]>([]), s = useRef(0), t = useRef(0)
  const M = useMemo(() => new THREE.Matrix4(), []), v = useMemo(() => new THREE.Vector3(), []), ax = useMemo(() => new THREE.Vector3(...(J.olnbogi.a as [number, number, number])), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); s.current += (TH.kraftur - s.current) * (1 - Math.exp(-dt * 6)); t.current += dt; const k = s.current, titr = Math.abs(k) > 0.05 ? Math.sin(t.current * 40) * 0.0016 * Math.abs(k) : 0
    kV.current!.position.x = titr; kH.current!.position.x = -titr
    // Þófinn aflagast milli liðanna: efri hlutinn fylgir efri liðnum.
    const th = 0.15 * k; M.makeRotationX(th); l3.current!.rotation.x = th
    const p = thof.attributes.position, g = grunnur; for (let i = 0; i < p.count; i++) { const y = g[i * 3 + 1], w = mjuk(-0.36, -0.2, y); v.set(g[i * 3], y + 0.28, g[i * 3 + 2] - 0.94).applyMatrix4(M); p.setXYZ(i, g[i * 3], y + (v.y - 0.28 - y) * w, g[i * 3 + 2] + (v.z + 0.94 - g[i * 3 + 2]) * w) } p.needsUpdate = true
    fr.current!.quaternion.setFromAxisAngle(ax, -0.95 - 0.95 * k)
  })
  const c = J.olnbogi.c, X = simi ? [-1.2, 0.35, 1.75] : [-2.45, 0.4, 2.75], S = simi ? 0.88 : 1
  return <group>
    <group ref={(e) => { hop.current[0] = e }} position={[X[0], simi ? -0.55 : 0.35, 0]} rotation={[0.5, 0.35, 0]} scale={1.05 * S}>
      <mesh geometry={G.A} material={E.kupa} raycast={() => null} /><mesh ref={kV} geometry={G.V} material={E.kupa} raycast={() => null} /><mesh ref={kH} geometry={G.H} material={E.kupa} raycast={() => null} />
      <Merki position={[0, 1.02, 0]} texti="Saumur" hlid={simi ? 0 : 60} flokkur="lina" />
    </group>
    <group position={[X[1], simi ? 0.9 : 0.35, 0]} rotation={[0.12, -0.95, 0]} scale={1.75 * S}><group position={[0, 0.58, -0.83]}>
      {['l4', 'l5', 'd_l4', 'd_l5'].map((n) => <mesh key={n} geometry={H[n].geometry} material={n[0] === 'd' ? E.thof : E.lid} raycast={() => null} />)}<mesh geometry={thof} material={E.thof} raycast={() => null} frustumCulled={false} />
      <group position={[0, -0.28, 0.94]}><group ref={l3}><group position={[0, 0.28, -0.94]}>{['l3', 'l2', 'd_l2'].map((n) => <mesh key={n} geometry={H[n].geometry} material={n[0] === 'd' ? E.thof : E.lid} raycast={() => null} />)}</group></group></group>
      <Merki position={[0, -0.28, 1.25]} texti="Hryggþófi" hlid={-50} flokkur="lina" />
    </group></group>
    <group position={[X[2], simi ? 0.2 : 0, 0]} rotation={[0.1, -0.9, 0]} scale={0.88 * S}><group position={[-c[0], -c[1], -c[2]]}>
      <mesh geometry={G.uh} material={E.bein} raycast={() => null} /><group position={c as [number, number, number]}><group ref={fr}><mesh geometry={G.fram} material={E.bein} position={[-c[0], -c[1], -c[2]]} raycast={() => null} /></group></group>
      <Merki position={c as [number, number, number]} texti="Olnbogi" hlid={simi ? 1 : 46} flokkur="lina" />
    </group></group>
  </group>
}

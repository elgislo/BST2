import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { lerp, type P3, Skurdur } from './sameiginlegt/grunnur'
import d2 from '../../data/mork/haloperidol.json'

const LYF = '#f09a1e', DOP = '#ffe27a'
/** Fjórir staðir þar sem dópamín sest á D2-viðtaka. Lyfið lokar þeim öllum, ekki bara þar sem það á að virka. */
const STADIR = [
  { n: 'Randkerfið', a: 'Ofskynjanir dvína', s: 'Ofskynjanir dvína', gott: true },
  { n: 'Rákakjarninn', a: 'Stirðleiki og skjálfti', s: 'Stirðleiki', gott: false },
  { n: 'Heiladingullinn', a: 'Meira prólaktín', s: 'Prólaktín', gott: false },
  { n: 'Heilastofninn', a: 'Minni ógleði', s: 'Minni ógleði', gott: true },
]
const V = d2.vasi as unknown as P3, K = d2.kassi, SK = 1.7 / (K[1][1] - K[0][1])

/** Sameind sem fellur ofan í vasann. Dópamín kemur og fer þegar lyfið er ekki þar, lyfið situr kyrrt. */
function Sameind({ litur, f, r }: { litur: string; r: number; f: (t: number, o: THREE.Object3D) => boolean }) {
  const m = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { if (m.current) m.current.visible = f(clock.elapsedTime, m.current) })
  return <mesh ref={m} raycast={() => null}>{litur === LYF ? <octahedronGeometry args={[r, 0]} /> : <sphereGeometry args={[r, 16, 12]} />}<meshStandardMaterial color={litur} emissive={litur} emissiveIntensity={0.55} roughness={0.4} /></mesh>
}

export function Brautir({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8), g = useNet('mark-haloperidol')
  const e = useVef({ a: '#8f8ad8', b: '#3a3478', tid: 2.4, hryf: 0.03 })
  const p = (i: number): [number, number] => [(i % 2 - 0.5) * 3.4, i < 2 ? 2.1 : sima ? -1.5 : -2.5]
  const vas: P3 = [V[0] * SK, V[1] * SK, V[2] * SK + 0.45]
  return <group position={sima ? [0, 2.6, 0] : [2.2, 0.2, 0]} scale={sima ? 0.62 : 0.78}>
    {STADIR.map((s, i) => { const [x, y] = p(i); return <group key={s.n} position={[x, y, 0]}>
      <group scale={SK}><mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#cfccf4" /></group>
      <Sameind litur={DOP} r={0.13} f={(t, o) => { const u = (t * 0.5 + i * 0.3) % 1, inni = (1 - L.current) * (u < 0.6 ? 1 : 0); o.position.set(vas[0], lerp(vas[1] + 1.4, vas[1], inni), vas[2]); return 1 - L.current > 0.05 }} />
      <Sameind litur={LYF} r={0.2} f={(t, o) => { o.position.set(vas[0], lerp(vas[1] + 2.2, vas[1], L.current), vas[2] + 0.05); o.rotation.set(0.4, t * 0.6 + i, 0); o.scale.setScalar(L.current); return L.current > 0.03 }} />
      <Merki position={[0, 1.4, 0.4]} texti={s.n} flokkur="daufur" />
      <Merki position={[0, -1.55, 0.4]} texti={lyf ? (sima ? s.s : s.a) : 'Dópamín virkar'} flokkur={lyf ? (s.gott ? 'fremst' : '') : 'daufur'} />
    </group> })}
  </group>
}

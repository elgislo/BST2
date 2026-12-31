import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { lerp, type P3, Skurdur } from './sameiginlegt/grunnur'
import ser from '../../data/mork/escitalopram.json'
import nor from '../../data/mork/amitriptylin.json'
import h1 from '../../data/mork/loratadin.json'
import mus from '../../data/mork/solifenacin.json'
import alfa from '../../data/mork/tamsulosin.json'
import na from '../../data/mork/lamotrigin.json'

const LYF = '#8ee06a'
/** Sex prótein sem amitriptýlín sest á. Tvö þau fyrstu skýra áhrifin, hin fjögur aukaverkanirnar. */
const SEX = [
  { skra: 'escitalopram', d: ser, n: 'Serótónínferja', a: 'Skap', s: 'Skap', l: ['#b88a4a', '#6a4520', '#ecd2a8'], gott: true },
  { skra: 'amitriptylin', d: nor, n: 'Noradrenalínferja', a: 'Skap og verkir', s: 'Skap, verkir', l: ['#5f8fb4', '#294a6c', '#bcd6ee'], gott: true },
  { skra: 'loratadin', d: h1, n: 'H1-viðtaki', a: 'Syfja', s: 'Syfja', l: ['#6fae8a', '#2c5e44', '#bfe2cc'], gott: false },
  { skra: 'solifenacin', d: mus, n: 'Múskarínviðtaki', a: 'Munnþurrkur og hægðatregða', s: 'Munnþurrkur', l: ['#c08a5a', '#5f3a1e', '#e8cba8'], gott: false },
  { skra: 'tamsulosin', d: alfa, n: 'α1-viðtaki', a: 'Svimi við að standa upp', s: 'Svimi', l: ['#9a86c8', '#43306e', '#d2c8ee'], gott: false },
  { skra: 'lamotrigin', d: na, n: 'Natríumgöng', a: 'Hjartsláttur í ofskammti', s: 'Hjartsláttur', l: ['#c86a7a', '#6a2434', '#f0c0c8'], gott: false },
] as const

/** Lyfið fellur ofan í vasann þegar kveikt er á því. */
function Lyfid({ V, L, i }: { V: P3; L: { current: number }; i: number }) {
  const m = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { const o = m.current; if (!o) return; o.visible = L.current > 0.03; o.position.set(V[0], lerp(2.4, V[1], L.current), V[2]); o.scale.setScalar(L.current); o.rotation.set(0.4, clock.elapsedTime * 0.6 + i, 0) })
  return <mesh ref={m} raycast={() => null}><octahedronGeometry args={[0.2, 0]} /><meshStandardMaterial color={LYF} emissive={LYF} emissiveIntensity={0.5} roughness={0.4} /></mesh>
}
function Prot({ i, x, y, L }: { i: number; x: number; y: number; L: { current: number } }) {
  const s = SEX[i], g = useNet(`mark-${s.skra}`), e = useVef({ a: s.l[0], b: s.l[1], tid: 2.4, hryf: 0.03 })
  const k = s.d.kassi, sk = 1.5 / (k[1][1] - k[0][1]), V = s.d.vasi as unknown as P3
  return <group position={[x, y, 0]}>
    <group scale={sk}><mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur={s.l[2]} /></group>
    <Lyfid V={[V[0] * sk, V[1] * sk, V[2] * sk + 0.45]} L={L} i={i} />
    <Merki position={[0, 1.55, 0.4]} texti={s.n} flokkur="daufur" />
  </group>
}

export function Skotmork({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8)
  const stad = (i: number): [number, number] => [(i % 3 - 1) * 2.7, i < 3 ? 2.2 : -2.4]
  return <group position={sima ? [0, 1.4, 0] : [2.4, 0.1, 0]} scale={sima ? 0.62 : 0.68}>
    {SEX.map((s, i) => { const [x, y] = stad(i); return <group key={s.skra}>
      <Prot i={i} x={x} y={y} L={L} />
      <Merki position={[x, y - 1.6, 0.4]} texti={sima ? s.s : s.a} flokkur={lyf ? (s.gott ? 'fremst' : '') : 'daufur'} />
    </group> })}
  </group>
}

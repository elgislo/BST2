import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { type P3, lerp } from './sameiginlegt/grunnur'

const FITA = '#ffd36a'
/* ---------- Fitan: nýjar fitufrumur draga fitusýrur úr blóðinu svo minna fer í vöðva og lifur ---------- */
/** Fitufrumur: fyrstu fjórar eru til fyrir, hinar verða til með lyfinu. */
const FRUMUR: [number, number, number][] = [[-3.6, -1.6, 0.95], [-1.6, -2.1, 0.9], [-2.7, -3.3, 0.8], [-0.4, -3.5, 0.75], [0.5, -1.7, 0.55], [-4.3, -3.1, 0.5], [1.4, -3, 0.5], [-0.9, -0.9, 0.45], [-2.6, -0.8, 0.45], [2.2, -1.5, 0.45]]
const VODVI: P3 = [3.7, -1.9, 0]
export function Fitan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 0.6)
  const fruma = useVef({ a: '#e8c48a', b: '#9a7040', tid: 3, hryf: 0.02, gljai: 0.5 }), vodvi = useVef({ a: '#a0404a', b: '#4a1420', tid: 3, hryf: 0.03 })
  const refs = useRef<(THREE.Mesh | null)[]>([]), vref = useRef<THREE.Mesh>(null), gul = new THREE.Color('#e0b040'), rau = new THREE.Color('#a0404a')
  /** Hve mikið hver fruma hefur vaxið. */
  const staerd = (i: number) => (i < 4 ? 1 : mjuk(0.4 + (i - 4) * 0.35, 1.6 + (i - 4) * 0.35, T.current) * L.current)
  useFrame(() => {
    refs.current.forEach((m, i) => { if (m) { const s = staerd(i); m.scale.setScalar(Math.max(0.001, s)); m.visible = s > 0.01 } })
    // Vöðvinn verður gulleitur af fitu án lyfs, og jafnar sig með lyfinu.
    if (vref.current) (vref.current.material as THREE.MeshStandardMaterial).color.copy(rau).lerp(gul, 0.45 * (1 - mjuk(1.5, 4.5, T.current) * L.current))
  })
  return <group position={sima ? [0.6, 1.6, 0] : [0.7, 1.2, 0]} scale={sima ? 0.5 : 0.78}>
    <group position={[0, 2.6, -0.6]}><Aedabutur y={0} r={0.95} l={15} korn={18} /></group>
    {FRUMUR.map(([x, y, r], i) => <mesh key={i} ref={(m) => { refs.current[i] = m }} position={[x, y, -0.3]} material={fruma} raycast={() => null}><sphereGeometry args={[r, 32, 24]} /></mesh>)}
    <mesh ref={vref} position={VODVI} rotation={[0, 0, Math.PI / 2]} material={vodvi} raycast={() => null}><capsuleGeometry args={[0.9, 1.6, 16, 32]} /></mesh>
    {/* Fitusýrur: koma með blóðinu og fara annaðhvort í fitufrumu eða í vöðvann */}
    <Agnir n={70} litur={FITA} ljos={0.5} f={(i, t, o) => {
      const u = (slembi(i, 2120) + t * 0.09) % 1, x0 = -6 + slembi(i, 2121) * 5
      const iFitu = slembi(i, 2122) < 0.35 + 0.55 * mjuk(1, 4, T.current) * L.current
      const mark = iFitu ? FRUMUR[Math.floor(slembi(i, 2123) * (L.current > 0.5 && T.current > 2 ? 10 : 4))] : [VODVI[0] - 0.3 + slembi(i, 2124) * 0.6, VODVI[1], 0.5]
      const k = mjuk(0.35, 0.95, u); o.position.set(lerp(x0 + u * 4, mark[0] + (slembi(i, 2125) - 0.5) * 0.5, k), lerp(2.6 + (slembi(i, 2126) - 0.5) * 1.2, mark[1] + (slembi(i, 2127) - 0.5) * 0.5, k), lerp(0.4, 0.7, k))
      o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10))
    }}><capsuleGeometry args={[0.045, 0.22, 6, 10]} /></Agnir>
    <Merki position={[-2.4, -4.7, 0.4]} texti={lyf ? 'Nýjar fitufrumur taka upp fitusýrur' : 'Fáar fitufrumur'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[VODVI[0], VODVI[1] - 1.6, 0.4]} texti={lyf ? 'Minni fita í vöðvanum' : 'Fita safnast í vöðvann'} flokkur={lyf ? 'fremst' : 'lina'} />
    <Merki position={[VODVI[0], VODVI[1] + 1.25, 0.4]} hlid={60} texti="Vöðvi" flokkur="lina daufur" />
  </group>
}

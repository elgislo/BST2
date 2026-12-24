import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { type P3, lerp, OpinFruma, Kjarni } from './sameiginlegt/grunnur'

/* ---------- Skjaldkirtilshormón í líkamsfrumu ---------- */
const JOD: P3[] = [[0.13, 0.1, 0], [0.13, -0.1, 0], [-0.13, -0.1, 0], [-0.13, 0.1, 0]], DEI: P3 = [-1.7, -0.35, -0.1], KJ: P3 = [1.7, -1.35, -0.5], HVB: P3[] = [[-3, -2.75, -0.5], [-0.9, -3.05, -0.35], [3.4, 0.1, -0.7], [3.6, -3, -0.5]]
/** T4 kemur úr blóðinu, missir eitt joðatóm og verður T3. T3 fer í kjarnann og fruman brennir meiru. */
export function Bruni({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 0.6), ens = useVef({ a: '#6fa8d8', b: '#2f5a8a', tid: 3, hryf: 0.04 }), hv = useVef({ a: '#ffffff', b: '#c98a5a', tid: 4, hryf: 0.03 }), li = useMemo(() => [new THREE.Color('#6a4a48'), new THREE.Color('#ff9448')], [])
  useFrame(() => { hv.color.copy(li[0]).lerp(li[1], mjuk(0.35, 1, L.current)) })
  // Staða hormónsins i á tíma t. Skilar u, eða -1 ef það sést ekki.
  const stad = (i: number, t: number, p: THREE.Vector3) => {
    if (slembi(i, 6) > 0.16 + 0.84 * L.current) return -1; const u = (slembi(i) + t * 0.07) % 1, x0 = -3.4 + slembi(i, 1) * 3.6
    if (u < 0.42) { const k = mjuk(0.02, 0.42, u); p.set(lerp(x0, DEI[0], k), lerp(2.7 - slembi(i, 2) * 0.6, DEI[1], k), 0.35) } else { const k = mjuk(0.5, 0.95, u), a = slembi(i, 3) * 6.28; p.set(lerp(DEI[0], KJ[0] + Math.cos(a) * 0.45, k), lerp(DEI[1], KJ[1] + Math.sin(a) * 0.45, k) + 0.4 * Math.sin(k * Math.PI), lerp(0.35, 0.5, k)) }
    return u
  }
  const v = useMemo(() => new THREE.Vector3(), []), til = (u: number) => Math.min(1, u * 12, (1 - u) * 14)
  return <group position={[0.7, 0.15, 0]}>
    <group position={[0, 2.55, -0.6]}><Aedabutur y={0} r={0.95} l={15} korn={26} /></group>
    <OpinFruma x={0} y={-1.35} w={9.2} h={5} a="#8a5a68" b="#4c2a44" himna="#d9a0a8" />{[-8.3, 8.3].map((x) => <OpinFruma key={x} x={x} y={-1.35} w={6.8} h={5} a="#8a5a68" b="#4c2a44" himna="#c98f9c" />)}
    <Kjarni p={[KJ[0], KJ[1], -0.75]} r={0.98} />
    <mesh position={[DEI[0], DEI[1], -0.45]} material={ens} raycast={() => null}><icosahedronGeometry args={[0.55, 5]} /></mesh>
    {HVB.map((p, i) => <group key={i} position={p} rotation={[0, 0, [1.3, 1.75, 0.35, 1.2][i]]}><mesh material={hv} raycast={() => null}><capsuleGeometry args={[0.36, 0.95, 14, 32]} /></mesh></group>)}
    {/* Sameindin sjálf og joðatómin á henni */}
    <Agnir n={46} litur="#a9d43a" ljos={0.2} f={(i, t, o) => { const u = stad(i, t, v); if (u < 0) return false; o.position.copy(v); o.scale.setScalar(til(u)) }}><capsuleGeometry args={[0.085, 0.16, 8, 14]} /></Agnir>
    <Agnir n={184} litur="#9a5cff" ljos={0.3} r={0.068} f={(i, t, o) => {
      const h = i >> 2, j = i & 3, u = stad(h, t, v); if (u < 0) return false; const s = til(u); o.position.set(v.x + JOD[j][0] * s, v.y + JOD[j][1] * s, v.z + 0.02); o.scale.setScalar(s)
      if (j === 3 && u > 0.46) { const k = mjuk(0.46, 0.72, u); o.position.set(DEI[0] - 0.13 - k * 1.5, DEI[1] + 0.1 + k * 0.5, 0.4); o.scale.setScalar(s * (1 - mjuk(0.55, 0.72, u))) }
    }} />
    {/* Varmi frá hvatberunum */}
    <Agnir n={90} litur="#ffb04a" ljos={1} r={0.05} f={(i, t, o) => { if (slembi(i, 6) > 0.1 + 0.9 * mjuk(0.4, 1, L.current)) return false; const p = HVB[i % 4], u = (slembi(i) + t * 0.22) % 1; o.position.set(p[0] + (slembi(i, 1) - 0.5) * 1.3 + 0.12 * Math.sin(t * 2 + i), p[1] + 0.2 + u * 1.5, p[2] + 0.5); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 3)) }} />
    <Merki position={[-3.2, 3.35, 0]} texti={lyf ? 'T4 úr töflunni' : 'Lítið af T4 í blóðinu'} flokkur={lyf ? 'fremst' : ''} /><Merki position={[-1.7, -1.2, 0.2]} texti="T4 verður T3" flokkur="daufur" /><Merki position={[KJ[0] + 0.7, KJ[1] + 0.6, 0]} hlid={50} texti="Kjarni" flokkur="lina" /><Merki position={[-0.9, -3.55, 0.3]} texti={lyf ? 'Hvatberar á fullu' : 'Hvatberar hægja á sér'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

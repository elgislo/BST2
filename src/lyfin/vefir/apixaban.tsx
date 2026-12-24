import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Tappinn } from './sameiginlegt/tappi'
import { type P3, Skurdur, lerp } from './sameiginlegt/grunnur'

export const TappiApi = ({ lyf }: { lyf: boolean }) => <Tappinn lyf={lyf} vorn="lok" />
/* ---------- Móteitur: tál sem fangar lyfið ---------- */
const XAP: P3[] = [[-2.35, -0.75, 0], [0.35, -1.25, 0.3], [2.9, -0.7, 0]], TALP: P3[] = [[-3.1, 1.85, -0.4], [-1.55, 1.3, 0.2], [0, 1.85, -0.2], [1.55, 1.3, 0.2], [3.1, 1.85, -0.4]]
const XK = 0.5, XV: P3 = [0, -0.494 * XK, 1.052 * XK + 0.06]
export function Talbeita({ lyf }: { lyf: boolean }) {
  const g = useNet('mark-apixaban'), T = useRef(0), sl = useRef(lyf), e1 = useVef({ a: '#8f7ae0', b: '#44308f', tid: 2.4, hryf: 0.03 }), e2 = useVef({ a: '#4d9a9a', b: '#1d4a52', tid: 2.4, hryf: 0.03 }), mjor = useThree((q) => q.size.width < q.size.height), tal = useRef<(THREE.Group | null)[]>([]), v = useMemo(() => new THREE.Vector3(), [])
  const kom = (i: number) => mjuk(0.3 + i * 0.45, 2 + i * 0.45, T.current) * (sl.current ? 1 : 0), laust = (i: number) => (sl.current ? mjuk(3.2 + i * 0.7, 5 + i * 0.7, T.current) : 0)
  const talstad = (i: number, o: THREE.Vector3) => o.set(TALP[i][0], TALP[i][1] + 4.5 * (1 - kom(i)), TALP[i][2])
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); tal.current.forEach((m, i) => { if (!m) return; talstad(i, m.position); m.position.y += 0.05 * Math.sin(T.current * 1.4 + i); m.visible = kom(i) > 0.01 }) })
  return <group position={mjor ? [0.35, 0.75, 0] : [0.65, 0.05, 0]} scale={mjor ? 0.6 : 1}>
    {XAP.map((p, i) => <group key={i} position={p} scale={XK}><mesh geometry={g.mark} material={e1} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#cbbef6" /></group>)}
    {TALP.map((p, i) => <group key={i} ref={(m) => { tal.current[i] = m }} position={p} scale={XK * 0.86}><mesh geometry={g.mark} material={e2} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#a9d6d2" /></group>)}
    <Agnir n={3} litur="#ffe15a" ljos={0.4} f={(i, t, o) => { const k = laust(i), q = XAP[i]; talstad(i + 1, v); o.position.set(lerp(q[0] + XV[0], v.x, k), lerp(q[1] + XV[1], v.y + XV[1] * 0.86, k), lerp(q[2] + XV[2], v.z + XV[2] * 0.86, k) + 0.7 * Math.sin(k * Math.PI)); o.rotation.set(0, 0, 1.3 + 0.05 * Math.sin(t)) }}><capsuleGeometry args={[0.07, 0.24, 8, 16]} /></Agnir>
    <Agnir n={26} litur="#ffe15a" ljos={0.35} f={(i, t, o) => { const j = i % 5, k = i < 15 && sl.current ? mjuk(2 + j * 0.45 + slembi(i, 180) * 2, 3.6 + j * 0.45 + slembi(i, 180) * 2, T.current) : 0, fast = i < 2, x = (slembi(i, 181) - 0.5) * 8.4 + 0.25 * Math.sin(t * 0.5 + i), y = (slembi(i, 182) - 0.5) * 4.6 + 0.2 * Math.cos(t * 0.6 + i), z = 0.7 + slembi(i, 183) * 0.6; if (fast) { talstad(i ? 4 : 0, v); o.position.set(lerp(x, v.x, k), lerp(y, v.y + XV[1] * 0.86, k), lerp(z, v.z + XV[2] * 0.86, k)) } else { o.position.set(x, y, z); if (k > 0) o.scale.setScalar(1 - k) } o.rotation.set(t * 0.3 * (1 - k), i * (1 - k), 1.3 + i * (1 - k)) }}><capsuleGeometry args={[0.055, 0.18, 8, 14]} /></Agnir>
    {[0, 1].map((e) => <Agnir key={e} n={36} litur={e ? '#ff8a3c' : '#c49bff'} ljos={e ? 0.75 : 0.4} f={(i, t, o) => { const j = i % 3, q = XAP[j], u = (slembi(i, 184) + t * 0.1) % 1, virkt = laust(j) > 0.85, inn = mjuk(0, 0.48, u), ut = mjuk(0.52, 1, u), a = slembi(i, 185) * 6.283, x0 = q[0] - 1.6 + 0.6 * slembi(i, 186), y0 = -2.4 + 0.5 * slembi(i, 187), na = virkt ? 1 : 0.62; if (e ? u < 0.5 || !virkt : u >= 0.5 && virkt) return false; const px = q[0] + XV[0], py = q[1] + XV[1], pz = q[2] + XV[2] + 0.15; o.position.set(lerp(lerp(x0, px, inn * na), q[0] + 1.5 + 0.4 * Math.cos(a), ut), lerp(lerp(y0, py, inn * na), -2.2 + 0.6 * Math.sin(a), ut), lerp(1.2, pz, inn * na) + 0.5 * ut); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}>{e ? <octahedronGeometry args={[0.125, 0]} /> : <icosahedronGeometry args={[0.1, 2]} />}</Agnir>)}
    <Merki position={[XAP[0][0] - 0.3, XAP[0][1] - 0.4, 0.4]} hlid={-130} texti="Þáttur Xa" flokkur="lina" />
    <Merki position={lyf ? [TALP[2][0], TALP[2][1] + 0.62, 0.3] : [XAP[1][0], XAP[1][1] + XV[1], 0.8]} hlid={50} texti={lyf ? 'Tálið fangar lyfið' : 'Lyfið situr fast'} flokkur="lina fremst" />
  </group>
}

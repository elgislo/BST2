import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, grein, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ab: laust beta-amýlóíð. skella: skellur milli frumna. tau: flækjur inni í frumum. mot: taugamót sem virka. lif: frumur á lífi. */
const STIG = [
  { ab: 0.08, skella: 0, tau: 0, mot: 1, lif: 1, merki: 'Þétt net taugamóta' },
  { ab: 1, skella: 0.25, tau: 0, mot: 0.85, lif: 1, merki: 'Beta-amýlóíð safnast fyrir' },
  { ab: 1, skella: 0.65, tau: 0.6, mot: 0.55, lif: 1, merki: 'Tau-flækjur inni í frumum' },
  { ab: 0.9, skella: 1, tau: 1, mot: 0.28, lif: 0.62, merki: 'Taugamót hverfa' },
  { ab: 0.8, skella: 1, tau: 1, mot: 0.1, lif: 0.36, merki: 'Frumur deyja' },
]
const TF: P3[] = [[-3.7, -0.9, 0], [-1.25, 0.35, -0.7], [1.05, -0.9, 0.1], [3.5, 0.3, -0.5], [4.9, -1.5, -1.2]], DAUDI = [0.5, 0.9, 0.2, 0.7, 0.3], SK: P3[] = [[-2.45, -1.9, 0.5], [2.35, -2.15, 0.4], [-0.1, 1.95, 0.2], [2.5, 1.75, 0]]
export function Heilaborkur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), AB = useMjukt(a.ab, 0.7), P = useMjukt(a.skella, 0.6), T = useMjukt(a.tau, 0.6), M = useMjukt(a.mot, 0.6), A = useMjukt(a.lif, 0.5), hop = useRef<(THREE.Group | null)[]>([])
  const e = useVef({ a: '#b088c8', b: '#55357a', tid: 2.4, hryf: 0.025, gljai: 0.4 }), sk = useVef({ a: '#d88a48', b: '#7a4218', tid: 5, hryf: 0.12, gljai: 0.15 }), tau = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#4ad8e8', emissive: '#1a7a94', emissiveIntensity: 0.7, roughness: 0.35 }), []), mg = useVef({ a: '#8fd08a', b: '#3e7a48', tid: 4, hryf: 0.04, gljai: 0.4 })
  const g = useMemo(() => {
    const pk = new THREE.CatmullRomCurve3(([[0, -0.72, 0], [0.3, -0.7, 0], [0.64, -0.5, 0], [0.6, -0.1, 0], [0.38, 0.4, 0], [0.2, 0.85, 0], [0.12, 1.15, 0]] as P3[]).map((q) => new THREE.Vector3(...q)))
    const ferlar: P3[][] = [[[0, 1, 0], [0.05, 1.7, 0], [-0.06, 2.5, 0]], [[0.03, 1.4, 0], [0.45, 1.9, 0.1], [0.75, 2.6, 0.1]], [[0, 1.2, 0], [-0.45, 1.65, 0.1], [-0.85, 2.2, 0]], [[0.45, -0.45, 0.1], [0.95, -0.6, 0.2], [1.45, -1, 0.2]], [[-0.45, -0.45, 0.1], [-0.95, -0.65, 0.15], [-1.4, -1.1, 0.1]], [[0.55, -0.2, 0], [1, 0.05, 0.2], [1.5, 0.15, 0.2]], [[-0.55, -0.2, 0], [-1, 0, 0.2], [-1.45, 0.2, 0.2]], [[0, -0.6, 0], [0.04, -1.5, 0], [-0.05, -2.8, 0], [0, -5, -0.2]]]
    const hn = (f: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 26 }, (_, i) => new THREE.Vector3(Math.sin(i * 0.9 + f) * (0.26 - i * 0.003), (i / 25 - 0.5) * 0.85, Math.cos(i * 1.3 + f) * 0.09))), 160, 0.028, 10)
    return { bolur: new THREE.LatheGeometry(pk.getPoints(50).map((q) => new THREE.Vector2(Math.max(0, q.x), q.y)), 48), greinar: ferlar.map((k, i) => grein(k, i < 1 ? 0.13 : i === 7 ? 0.1 : 0.09, 0.03)), endar: ferlar.slice(0, 7).map((k) => k[k.length - 1]), hnutar: [hn(0), hn(2), hn(4)], simi: new THREE.CatmullRomCurve3(ferlar[7].map((q) => new THREE.Vector3(...q))) }
  }, [])
  const lif = (i: number) => (DAUDI[i] < 0.4 ? mjuk(DAUDI[i] + 0.1, DAUDI[i] + 0.42, A.current) : mjuk(DAUDI[i] - 0.55, DAUDI[i] - 0.1, A.current))
  useFrame(() => hop.current.forEach((m, i) => { if (m) { const k = lif(i); m.visible = k > 0.03; m.scale.setScalar(Math.max(0.001, 0.55 + 0.45 * k) * Math.min(1, k * 8)); m.children[m.children.length - 1].scale.setScalar(Math.max(0.001, mjuk(i * 0.12, i * 0.12 + 0.5, T.current))) } }))
  return <group position={sima ? [0, 1.35, 0] : [0.75, 0.35, 0]} scale={sima ? 0.56 : 0.92}>
    {TF.map((p, i) => <group key={i} position={p} ref={(m) => { hop.current[i] = m }}><mesh geometry={g.bolur} material={e} raycast={() => null} />{g.greinar.map((q, j) => <mesh key={j} geometry={q} material={e} raycast={() => null} />)}<mesh geometry={g.hnutar[i % 3]} material={tau} position={[0, -0.12, 0.62]} raycast={() => null} /></group>)}
    {/* Taugamót á endum greinanna og boðin sem fara um þau */}
    <Agnir n={35} litur="#ffe27a" ljos={0.9} f={(i, t, o) => { const j = i % 5, k = lif(j); if (slembi(i, 1) > M.current || k < 0.5) return false; const q = g.endar[Math.floor(i / 5)], w = 0.7 + 0.5 * Math.max(0, Math.sin(t * 2.2 + i * 1.7)); o.position.set(TF[j][0] + q[0], TF[j][1] + q[1], TF[j][2] + q[2] + 0.06); o.scale.setScalar(0.1 * w) }}><sphereGeometry args={[1, 18, 14]} /></Agnir>
    <Agnir n={40} litur="#fff3b0" ljos={1.2} r={0.05} f={(i, t, o) => { const j = i % 5; if (slembi(i, 2) > M.current || lif(j) < 0.5) return false; const u = (slembi(i, 3) + t * 0.28) % 1; g.simi.getPoint(u, o.position); o.position.x += TF[j][0]; o.position.y += TF[j][1]; o.position.z += TF[j][2] + 0.11; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    {/* Beta-amýlóíð, laust og í skellum */}
    <Agnir n={150} litur="#ffae5a" ljos={0.55} f={(i, t, o) => { if (slembi(i, 4) > AB.current) return false; const u = (slembi(i, 5) + t * 0.05) % 1, c = SK[i % 4], w = slembi(i, 6) * 6.283, r = lerp(2.4, 0.35, u * (0.4 + 0.6 * P.current)); o.position.set(c[0] + Math.cos(w) * r, c[1] + Math.sin(w) * r * 0.8, c[2] + (slembi(i, 7) - 0.3) * 0.8); o.rotation.set(t * 0.5 + i, i, i * 2); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><capsuleGeometry args={[0.032, 0.12, 6, 10]} /></Agnir>
    <Blodrur n={96} e={sk} f={(i, _t, o) => { const c = SK[i % 4], k = mjuk((i % 4) * 0.14, (i % 4) * 0.14 + 0.55, P.current), y = slembi(i, 9) * 2 - 1, w = slembi(i, 8) * 6.283, r = 0.52 * Math.cbrt(slembi(i, 10)), q = Math.sqrt(1 - y * y); o.position.set(c[0] + Math.cos(w) * q * r * k, c[1] + y * r * k, c[2] + Math.sin(w) * q * r * k); o.rotation.set(i, i * 2, 0); o.scale.set(Math.max(0.001, 0.85 * k), Math.max(0.001, 0.5 * k), Math.max(0.001, 0.6 * k)) }} />
    {/* Örtróð safnast að skellunum */}
    <Blodrur n={12} e={mg} f={(i, t, o) => { const c = SK[i % 4], k = mjuk(0.5 + 0.02 * i, 0.75 + 0.02 * i, P.current), w = i * 2.2 + 0.1 * Math.sin(t * 0.5 + i); o.position.set(c[0] + Math.cos(w) * 0.92, c[1] + Math.sin(w) * 0.82, c[2] + 0.2); o.rotation.set(0, 0, w); o.scale.set(Math.max(0.001, 0.55 * k), Math.max(0.001, 1.15 * k), Math.max(0.001, 0.6 * k)) }} />
    <Merki position={stig === 1 && s < 1 ? [2.35, -2.15, 1] : a.skella && a.tau < 1 ? [1.05, -0.9, 0.9] : [0.1, -0.1, 0.9]} hlid={a.skella ? 70 : 0} texti={a.merki} flokkur={a.skella ? 'lina fremst' : ''} />{a.skella > 0.3 && <Merki position={[-0.1, 1.95, 0.8]} texti="Skella" />}
  </group>
}

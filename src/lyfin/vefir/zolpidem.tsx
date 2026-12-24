import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useSkot } from '../Mark'
import { type P3, grein, lerp, Kjarni, Skurdur } from './sameiginlegt/grunnur'

const BOLX = -0.9, ANGAR: P3[][] = [[[-1.7, 0.6, 0], [-2.6, 1.5, -0.1], [-3.5, 1.9, -0.4], [-4.6, 2.9, -0.7]], [[-1.9, -0.2, 0], [-3, -0.4, 0.1], [-4, -0.2, -0.2], [-5.2, -0.7, -0.5]], [[-1.5, -0.8, 0], [-2.1, -1.8, -0.1], [-2.9, -2.4, -0.3], [-3.6, -3.4, -0.5]], [[-0.6, 0.9, 0], [-0.4, 1.9, -0.1], [-0.8, 2.7, -0.4], [-0.5, 3.8, -0.7]]]
const GREINAR: P3[][] = [[[-3, 1.72, -0.2], [-3.3, 2.4, -0.3], [-3.2, 3.2, -0.5]], [[-3.6, -0.3, -0.1], [-4.1, -1, -0.3], [-4.8, -1.5, -0.6]], [[-0.62, 2.35, -0.2], [0.1, 2.9, -0.3], [0.4, 3.6, -0.6]]]
const SIMI: P3[] = [[-0.1, -0.15, 0], [0.9, -0.35, 0], [2.4, 0.1, 0], [4, -0.25, -0.2], [6.4, 0.2, -0.6]], GABAV: [number, number][] = [[0.62, 0.55], [2.35, 0.5], [-1.15, 0.5], [3.7, 0.45]]
export function Rofrumur({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8), g = useNet('mark-zolpidem'), ev = useVef({ a: '#7fa6d8', b: '#39588c', tid: 2.4, hryf: 0.03 })
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c78bd8', roughness: 0.35, transparent: true, opacity: 0.42, clearcoat: 0.7, side: THREE.DoubleSide, depthWrite: false }), []), sl = useVef({ a: '#f0d9b0', b: '#b08a5a', tid: 2, hryf: 0.02, gljai: 0.4 })
  const net = useMemo(() => { const bol = new THREE.IcosahedronGeometry(1.05, 24); bol.scale(1.12, 0.98, 0.9); bol.translate(BOLX, 0, 0); return { bol, ang: [...ANGAR.map((k) => grein(k, 0.42, 0.1, 0.55)), ...GREINAR.map((k) => grein(k, 0.15, 0.07))], simi: grein(SIMI, 0.34, 0.15, 0.4) } }, [])
  const kv = useMemo(() => ({ ang: ANGAR.map((k) => new THREE.CatmullRomCurve3([...k].reverse().map((p) => new THREE.Vector3(...p)))), simi: new THREE.CatmullRomCurve3(SIMI.map((p) => new THREE.Vector3(...p))) }), []), v = useMemo(() => new THREE.Vector3(), [])
  const s = useSkot(() => lerp(0.85, 3.6, L.current)), kl = useSkot(() => lerp(2.6, 0.7, L.current))
  const vid = GABAV.map(([a, z]) => { const x = BOLX + Math.cos(a) * 1.15, y = Math.sin(a) * 1.02; return { x, y, z: 0.35, a, k: z } })
  return <group position={sima ? [0.5, 0.95, 0] : [0.7, 0, 0]} scale={sima ? 0.62 : 1}>
    <mesh geometry={net.bol} material={e} raycast={() => null} renderOrder={3} />{net.ang.map((x, i) => <mesh key={i} geometry={x} material={e} raycast={() => null} renderOrder={3} />)}<mesh geometry={net.simi} material={e} raycast={() => null} renderOrder={3} />
    {[0.3, 0.52, 0.74].map((u) => { kv.simi.getPointAt(u, v); const d = kv.simi.getTangentAt(u); return <mesh key={u} position={[v.x, v.y, v.z]} rotation={[0, 0, Math.atan2(d.y, d.x) + Math.PI / 2]} material={sl} raycast={() => null}><capsuleGeometry args={[0.3, 0.75, 16, 28]} /></mesh> })}
    <Kjarni p={[BOLX, 0, -0.1]} r={0.42} />
    {vid.map((q, i) => <group key={i} position={[q.x, q.y, q.z]} rotation={[0, 0, q.a - Math.PI / 2]} scale={0.17}><mesh geometry={g.mark} material={ev} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#dbe8fa" /></group>)}
    {/* Hvatning berst inn eftir gripluöngunum, jafnt með og án lyfs */}
    <Agnir n={56} litur="#fff0a8" ljos={1.1} r={0.06} f={(i, t, o) => { const k = i % 4, u = (Math.floor(i / 28) * 0.5 + k * 0.23 + t * 0.42 + slembi(i, 200) * 0.09) % 1; kv.ang[k].getPointAt(u, v); const b = 0.08 + 0.14 * u; o.position.set(v.x + (slembi(i, 201) - 0.5) * b, v.y + (slembi(i, 202) - 0.5) * b, v.z + 0.1); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    {/* Taugaboðið út eftir símanum */}
    <Agnir n={6 * 22} litur="#ffd24a" ljos={1.5} r={0.085} f={(i, _t, o) => { const k = i % 6, u = (s.current.t - s.current.a[k] - slembi(i, 203) * 0.13) / 1.25; if (u < 0 || u > 1) return false; kv.simi.getPointAt(u, v); const a = slembi(i, 204) * 6.283, r = 0.24; o.position.set(v.x, v.y + Math.cos(a) * r, v.z + Math.sin(a) * r + 0.15); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 10)) }} />
    {/* Klóríð inn um viðtakana */}
    <Agnir n={72} litur="#6fe08a" ljos={0.5} r={0.06} f={(i, t, o) => { const k = i % 6, q = vid[(i * 5 + k) % 4], u = (kl.current.t - kl.current.a[k] - slembi(i, 205) * 0.5) / 1.6; if (u < 0 || u > 1) return false; const d = lerp(1.1, -0.62, u), b = 0.1 + 0.5 * mjuk(0.15, 0.9, Math.abs(d)); o.position.set(q.x + Math.cos(q.a) * d + (slembi(i, 206) - 0.5) * b, q.y + Math.sin(q.a) * d + (slembi(i, 207) - 0.5) * b, q.z + 0.12); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * (0.9 + 0.1 * Math.sin(t + i))) }} />
    <Agnir n={40} litur="#6fe08a" ljos={0.35} r={0.06} f={(i, t, o) => { if (slembi(i, 208) > 0.12 + 0.88 * L.current) return false; const a = slembi(i, 209) * 6.283, r = 0.5 + 0.36 * slembi(i, 210); o.position.set(BOLX + Math.cos(a) * r + 0.04 * Math.sin(t * 1.3 + i), Math.sin(a) * r * 0.9 + 0.04 * Math.cos(t + i), 0.35 * slembi(i, 211)) }} />
    <Agnir n={8} litur="#ffe15a" ljos={0.4} f={(i, t, o) => { if (L.current < 0.05) return false; const q = vid[i % 4]; if (i < 4) { o.position.set(q.x + Math.cos(q.a) * 0.42 - Math.sin(q.a) * 0.2, q.y + Math.sin(q.a) * 0.42 + Math.cos(q.a) * 0.2, q.z + 0.12); o.rotation.set(0, 0, q.a) } else { o.position.set(q.x + Math.cos(q.a) * 1.3 + 0.3 * Math.sin(t * 0.6 + i), q.y + Math.sin(q.a) * 1.2 + 0.2 * Math.cos(t * 0.7 + i), 0.6); o.rotation.set(t, i, 0) } o.scale.setScalar(L.current) }}><capsuleGeometry args={[0.05, 0.12, 8, 14]} /></Agnir>
    <Merki position={[-0.75, 2.75, 0.2]} hlid={60} texti="Hvatning frá öðrum frumum" flokkur="lina" />
    <Merki position={[vid[1].x, vid[1].y + 0.3, 0.6]} hlid={90} texti={lyf ? 'Meira klóríð inn' : 'GABA-viðtaki'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[3.2, -0.9, 0.2]} texti={lyf ? 'Fá taugaboð út' : 'Tíð taugaboð út'} flokkur="fremst" />
  </group>
}
/* ---------- Nóttin: lyfið í blóði frá háttatíma til morguns ---------- */
/** Mesti styrkur í ng/ml og hve hratt hann fellur á klukkustund. Fellur saman við mæld meðaltöl eftir 8 tíma. */
const NOTT = { kk: [154, 0.297], kvk: [173, 0.267] } as const, NST = 72, NTM = 12
const nstyrkur = (h: number, [c, k]: readonly [number, number]) => { const ka = 4, f = (x: number) => Math.exp(-k * x) - Math.exp(-ka * x), tm = Math.log(ka / k) / (ka - k); return h <= 0 ? 0 : (c * f(h)) / f(tm) }
const LSOL = new THREE.Color('#ffc845'), nx = (h: number) => -3.6 + (h / NTM) * 7.4
export function Nottin({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useRef(0), sl = useRef(lyf), [st, setSt] = useState(0), sf = useRef(0), hn = useRef<THREE.Group>(null), sol = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d9e0f5', emissive: '#d9e0f5', emissiveIntensity: 0.35, roughness: 0.9 }), [])
  const h = () => Math.min(NTM, Math.max(0, T.current - 0.6) * 1.35), A = lyf ? NOTT.kvk : NOTT.kk, B = lyf ? NOTT.kk : NOTT.kvk
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); const n = h(), i = Math.floor(n); if (i !== sf.current) { sf.current = i; setSt(i) } const d = mjuk(7.2, 9.5, n); if (hn.current) hn.current.position.set(nx(n), 2.2 + 0.55 * Math.sin((n / NTM) * Math.PI), -0.6); sol.color.set('#d9e0f5').lerp(LSOL, d); sol.emissive.copy(sol.color); sol.emissiveIntensity = 0.35 + 0.75 * d })
  const klst = (23 + st) % 24
  return <group position={sima ? [0.45, 0.95, 0] : [0.75, -0.1, 0]} rotation={[0.16, -0.2, 0]} scale={sima ? 0.6 : 1}>
    <mesh position={[0.1, -1.76, 0]} raycast={() => null}><boxGeometry args={[7.9, 0.1, 1.9]} /><meshPhysicalMaterial color="#2c2440" roughness={0.45} clearcoat={0.5} /></mesh>
    {[A, B].map((k, j) => <Agnir key={j} n={NST} litur={(j === 0) === lyf ? '#ff9ac0' : '#7fb8ff'} ljos={j ? 0.03 : 0.3} f={(i, _t, o) => { const t = ((i + 0.5) / NST) * NTM, u = mjuk(t - 0.1, t + 0.35, h()); if (u <= 0) return false; const y = Math.max(0.02, (nstyrkur(t, k) / 173) * 3.1) * u; o.position.set(nx(t), -1.7 + y / 2, j ? -0.45 : 0.4); o.scale.set(1, y, 1) }}><boxGeometry args={[0.084, 1, 0.55]} /></Agnir>)}
    <group ref={hn}><mesh material={sol} raycast={() => null}><sphereGeometry args={[0.34, 36, 24]} /></mesh></group>
    {[0, 4, 8, 12].map((t) => <Merki key={t} position={[nx(t), -2.1, 0.9]} texti={`kl. ${String((23 + t) % 24).padStart(2, '0')}`} flokkur="daufur" />)}
    <Merki position={[nx(5.2), 1.2, 0.4]} texti={`kl. ${String(klst).padStart(2, '0')}: ${Math.round(nstyrkur(st, A))} ng/ml`} flokkur="fremst" />
  </group>
}

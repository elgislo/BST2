import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { grein, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'

/** m: dópamín og noradrenalín í framheila. b: boðið sem skiptir máli. h: truflun sem kemst í gegn. r: hreyfibörkur. */
const STIG = [
  { m: 0.6, b: 1, h: 0.08, r: 0.1, merki: 'Rétta boðið kemst í gegn' },
  { m: 0.2, b: 0.45, h: 0.75, r: 0.15, merki: 'Truflun kemst líka í gegn' },
  { m: 0.18, b: 0.4, h: 0.85, r: 1, merki: 'Bremsan er veik' },
  { m: 1, b: 0.35, h: 0.8, r: 0.35, merki: 'Of mikið truflar líka' },
]
/** Brautir frá heilastofni fram í ennisblað. Fyrstu þrjár flytja dópamín og hinar noradrenalín. */
const D: P3 = [0.04, 6.87, -0.06], L: P3 = [0.07, 6.72, -0.24]
const BR: P3[][] = [[D, [0.06, 6.92, 0.2], [0.16, 7.02, 0.6], [0.24, 7.3, 0.66]], [D, [0.08, 6.96, 0.25], [0.2, 7.2, 0.45], [0.34, 7.5, 0.42]], [D, [0.12, 6.95, 0.1], [0.18, 7.04, 0.2]], [L, [0.05, 6.9, 0.05], [0.12, 7.1, 0.5], [0.28, 7.2, 0.62]], [L, [0.08, 7, -0.1], [0.12, 7.3, 0.2], [0.24, 7.6, 0.4]]]
/** Taugafruma í framheilaberki: griplur vinstra megin, bolur í miðju og sími til hægri. */
const GRIP: P3[][] = [[[-4.6, 1.15, 0.1], [-3.2, 0.95, 0.2], [-1.6, 0.45, 0.1], [-0.3, 0.1, 0]], [[-5, 0.5, 0.3], [-3.4, 0.45, 0.1], [-1.8, 0.12, 0.2], [-0.3, 0.02, 0]], [[-4.9, -0.25, 0.1], [-3.3, -0.3, 0.3], [-1.7, -0.18, 0.1], [-0.3, -0.05, 0]], [[-4.4, -0.95, 0.2], [-3, -0.85, 0], [-1.5, -0.5, 0.1], [-0.3, -0.12, 0]]]
const ANGAR: P3[][] = [[[-3.2, 0.95, 0.2], [-3.9, 1.5, 0], [-4.4, 1.75, 0.1]], [[-3, -0.85, 0], [-3.7, -1.35, 0.1], [-4.1, -1.5, 0]], [[-3.4, 0.45, 0.1], [-4.1, 0.05, 0.4], [-4.7, 0.12, 0.5]]], SIMI: P3[] = [[0.3, 0, 0], [1.6, -0.12, 0.1], [3.2, 0.14, 0], [5.4, -0.05, 0.1]]
const kurva = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))
/** Framheilinn fær boðefni frá heilastofni. Þau stilla hvaða boð taugafruman hleypir áfram. */
export function Athygli({ v }: Pick<Senueigindi, 'v'>) {
  const a = STIG[v], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), M = useMjukt(a.m, 0.7), B = useMjukt(a.b, 0.7), H = useMjukt(a.h, 0.7), R = useMjukt(a.r, 0.7)
  const stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 }), fr = useVef({ a: '#c9a8e0', b: '#7a5a9e', tid: 3, hryf: 0.03, gljai: 0.6 })
  const e = useMemo(() => { const gl = (c: string, o: number) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0, transparent: true, opacity: o, roughness: 0.4, clearcoat: 0.5, depthWrite: false }); return { gler: gl('#c79ab8', 0.045), ennis: gl('#e8b0e0', 0.11), hreyfi: gl('#f0a080', 0.12), d: new THREE.MeshStandardMaterial({ color: '#8a3f74', roughness: 0.6 }), n: new THREE.MeshStandardMaterial({ color: '#35708e', roughness: 0.6 }) } }, [])
  const f = useMemo(() => { const b = BR.map(kurva); return { b, g: b.map((c) => new THREE.TubeGeometry(c, 60, 0.016, 10)), gr: GRIP.map(kurva), gg: [...GRIP.map((k) => grein(k, 0.09, 0.2)), ...ANGAR.map((k) => grein(k, 0.11, 0.05)), grein(SIMI, 0.15, 0.1)], si: kurva(SIMI) } }, [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; e.ennis.emissiveIntensity = 0.5 * B.current * (1 - 0.6 * H.current) * (0.8 + 0.2 * Math.sin(t * 2)); e.hreyfi.emissiveIntensity = 1.2 * R.current * Math.max(0, Math.sin(t * 5.3) * Math.sin(t * 3.1)); e.hreyfi.opacity = 0.1 + 0.2 * R.current })
  return <group position={sima ? [0.1, 0.95, 0] : [0.85, 0.15, 0]} scale={sima ? 0.5 : 0.93}>
    <group position={[-0.1, 1.35, 0]} rotation={[0.05, -1.15, 0]} scale={2.85}><group position={[0, -7.02, 0.05]}>
      {['skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((k) => <mesh key={k} geometry={h[k]} material={e.gler} raycast={() => null} renderOrder={3} />)}<mesh geometry={h.ennisblad} material={e.ennis} raycast={() => null} renderOrder={3} /><mesh geometry={h.hreyfiborkur} material={e.hreyfi} raycast={() => null} renderOrder={3} />
      {['bru', 'midheili', 'maenukylfa', 'djupkjarnar'].map((k) => <mesh key={k} geometry={h[k]} material={stofn} raycast={() => null} />)}{f.g.map((g, i) => <mesh key={i} geometry={g} material={i < 3 ? e.d : e.n} raycast={() => null} />)}
      {[0, 1].map((q) => <Agnir key={q} n={90} litur={q ? '#6fc4f0' : '#ff7ad0'} ljos={1.1} r={0.02} f={(i, t, o) => { if (slembi(i, 1 + q) > M.current) return false; const c = f.b[q ? 3 + (i % 2) : i % 3], u = (slembi(i, 3 + q) + t * 0.14) % 1; c.getPointAt(u, o.position); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />)}
      <Merki position={[0.26, 7.3, 0.72]} hlid={sima ? 0 : -60} texti="Framheilabörkur" flokkur={sima ? 'daufur' : 'lina'} />{a.r > 0.8 && <Merki position={[0.4, 7.72, 0]} hlid={sima ? 0 : -60} texti="Hreyfibörkur" flokkur={sima ? '' : 'lina fremst'} />}{!sima && <Merki position={[0.05, 6.6, -0.25]} hlid={-70} texti="Heilastofn" flokkur="lina daufur" />}
    </group></group>
    <group position={[0, -2, 0.6]}>
      {f.gg.map((g, i) => <mesh key={i} geometry={g} material={fr} raycast={() => null} />)}<mesh material={fr} scale={[0.72, 0.58, 0.55]} raycast={() => null}><sphereGeometry args={[1, 48, 34]} /></mesh>
      {/* Dópamín og noradrenalín í kringum griplurnar */}
      {[0, 1].map((q) => <Agnir key={q} n={80} litur={q ? '#6fc4f0' : '#ff7ad0'} ljos={0.8} r={0.05} f={(i, t, o) => { if (slembi(i, 5 + q) > M.current) return false; o.position.set(lerp(-4.8, 0.7, slembi(i, 7 + q)) + 0.12 * Math.sin(t * 0.8 + i), lerp(-1.3, 1.5, slembi(i, 9 + q)) + 0.12 * Math.cos(t * 0.7 + i), 0.35 + 0.4 * slembi(i, 11 + q)) }} />)}
      {/* Boðin berast að. Truflunin stöðvast við bolinn þegar sían virkar. */}
      <Agnir n={46} litur="#ffd84a" ljos={1.2} r={0.11} f={(i, t, o) => { const u = (i / 46 + t * 0.16) % 1; if (u < 0.55) f.gr[1].getPointAt(u / 0.55, o.position); else { if (slembi(i, 13) > B.current) return false; f.si.getPointAt((u - 0.55) / 0.45, o.position) } o.position.z += 0.2; o.scale.setScalar((0.55 + 0.45 * B.current) * Math.min(1, u * 9, (1 - u) * 9)) }} />
      <Agnir n={110} litur="#b4c2d8" ljos={0.25} f={(i, t, o) => { const u = (slembi(i, 14) + t * (0.1 + 0.08 * slembi(i, 15))) % 1; if (u < 0.55) f.gr[[0, 2, 3][i % 3]].getPointAt(u / 0.55, o.position); else { if (slembi(i, 16) > H.current) return false; f.si.getPointAt((u - 0.55) / 0.45, o.position) } o.position.y += 0.1 * Math.sin(i * 7 + t * 3); o.position.z += 0.2; o.rotation.set(t * 2 + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><tetrahedronGeometry args={[0.15, 0]} /></Agnir>
      <Merki position={[0.2, 0.5, 0.5]} hlid={sima ? 0 : 60} texti={a.merki} flokkur={v ? 'lina fremst' : 'lina'} /><Merki position={[-4, 1.95, 0.4]} texti="Boð úr umhverfinu" flokkur="daufur" />{!sima && <Merki position={[4.4, 0.4, 0.4]} texti="Boð áfram" flokkur="daufur" />}
    </group>
  </group>
}
/** Sama mynd án lyfs og með því. */
export const Lyfin = ({ v }: Senueigindi) => <Athygli v={v ? 0 : 1} />

/* ---------- Einkennin með árunum ---------- */
/** 25 línur í hlutföllunum úr rannsókninni: 1 sveiflast, 2 stöðugt, 3 hvarf, 0 annað mynstur. */
const HOPUR = [16, 3, 2, 4].flatMap((n, i) => Array.from({ length: n }, () => [1, 2, 3, 0][i])), LINUR = HOPUR.map((h, i) => ({ h, r: slembi(i, 21) })).sort((a, b) => a.r - b.r).map((q) => q.h)
const haed = (h: number, i: number, u: number) => {
  const a = slembi(i, 22), b = slembi(i, 23), f = 0.05 * Math.sin(u * 23 + i * 5)
  if (h === 1) return Math.max(0.06, 0.5 + 0.38 * Math.cos(u * (7 + 11 * a) + (b - 0.5) * 0.9) + f)
  if (h === 2) return 0.86 + 0.08 * Math.sin(u * 8 + b * 6) + f * 0.6
  if (h === 3) return 0.06 + 0.82 / (1 + Math.exp((u - 0.35 - 0.3 * a) * 16)) + f * 0.3
  return 0.85 - 0.45 * u * (0.7 + 0.6 * a) + f
}
const LITHOPS = ['#8b8196', '#ffb84a', '#ff7a6a', '#7fe0b0'], BREIDD = 7.6
/** Hver lína er ein manneskja frá 8 til 25 ára. v = 0 sýnir allar, annars er einn hópur dreginn fram. */
export function Sveiflur({ v }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), hopur = useRef<THREE.Group>(null), t0 = useRef(0)
  const e = useMemo(() => LITHOPS.map((c) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.2, roughness: 0.4, clearcoat: 0.5, transparent: true })), [])
  const g = useMemo(() => LINUR.map((h, i) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 41 }, (_, j) => new THREE.Vector3((j / 40 - 0.5) * BREIDD, haed(h, i, j / 40) * 2.7 - 1.5, 2.2 - i * 0.18))), 120, 0.036, 8)), [])
  const punktur = useMemo(() => LITHOPS.map((c) => new THREE.Color(c)), [])
  useFrame((_, dt) => {
    t0.current += Math.min(dt, 0.05); const u = Math.min(1, t0.current / 3)
    hopur.current?.children.forEach((m) => { const q = (m as THREE.Mesh).geometry; q.setDrawRange(0, Math.floor(120 * u) * 48) })
    e.forEach((m, i) => { const a = v === 0 || v === i ? 1 : 0.1; m.opacity += (a - m.opacity) * Math.min(1, dt * 4); m.depthWrite = m.opacity > 0.6; m.emissiveIntensity = v === i && v ? 0.3 : 0.15 })
  })
  return <group position={sima ? [0, 1.2, 0] : [1.1, 0.35, 0]} scale={sima ? 0.46 : 0.8} rotation={[0.32, 0, 0]}>
    <group ref={hopur}>{g.map((x, i) => <mesh key={i} geometry={x} material={e[LINUR[i]]} raycast={() => null} />)}</group>
    <Agnir n={LINUR.length} litur="#fff" r={0.085} ljos={0.4} lita={(i, c) => { c.copy(punktur[LINUR[i]]) }} f={(i, t, o) => { const u = (t * 0.09 + slembi(i, 24) * 0.08) % 1; if (v && LINUR[i] !== v) return false; o.position.set((u - 0.5) * BREIDD, haed(LINUR[i], i, u) * 2.7 - 1.5, 2.2 - i * 0.18); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }} />
    <mesh position={[0, -1.62, 0]} raycast={() => null}><boxGeometry args={[BREIDD + 0.5, 0.06, 4.9]} /><meshPhysicalMaterial color="#3a2a48" roughness={0.5} clearcoat={0.4} /></mesh>
    <Merki position={[-BREIDD / 2, -1.95, 2.4]} texti="8 ára" flokkur="daufur" /><Merki position={[BREIDD / 2 - 0.2, -1.95, 2.4]} texti="25 ára" flokkur="daufur" />{!sima && <Merki position={[-BREIDD / 2, 1.9, 2.2]} texti="Mikil einkenni" flokkur="daufur" />}
  </group>
}

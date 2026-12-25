import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { HR } from '../svid/hradi'
import { useLikanskra } from '../svid/net'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'

export type P3 = [number, number, number]
export const lerp = THREE.MathUtils.lerp
/** Sömu litir á sama hlut í öllum flipum kaflans. */
export const L = { vaki: '#f0b030', ige: '#7fd0ff', annad: '#8a93b5', his: '#ff8a5c', leu: '#c88cff', eos: '#ff7f8c', th2: '#e88a4a', treg: '#7ed87a', b: '#c878c8', leki: '#f0cf7a', igg: '#5f9cff', th1: '#58c9c0', frumubod: '#ffe27a' }
export function useNet(skra: string) {
  const { scene } = useLikanskra(`./models/${skra}.glb`)
  return useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene])
}
export const useVef = (v: Vefjagerd) => useMemo(() => vefjaefni(v), [])
/** Gildi sem eltir markgildi mjúklega, líka í pásu. */
export function useMjukt(mark: number, hradi = 1.4) { const r = useRef(mark); useFrame((_, dt) => { r.current += (mark - r.current) * Math.min(1, Math.min(HR.stopp ? HR.raun : dt, 0.05) * hradi) }); return r }
/** Tími síðan lykill breyttist. */
export function useTimi(lykill: unknown) { const r = useRef(0), s = useRef(lykill); useFrame((_, dt) => { if (s.current !== lykill) { s.current = lykill; r.current = 0 } r.current += Math.min(dt, 0.05) }); return r }
export const gull = (n: number) => Array.from({ length: n }, (_, i) => { const y = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - y * y); return new THREE.Vector3(Math.cos(i * 2.399963) * r, y, Math.sin(i * 2.399963) * r) })
/** Minnkar senu sem er b á breidd svo hún rúmist á mjóum skjá. d er fjarlægð myndavélar. */
export function Passa({ b, d, y = 0, children }: { b: number; d: number; y?: number; children: ReactNode }) {
  const { size } = useThree(), mjo = size.width < 760, s = mjo ? Math.min(1, (0.86 * d * (size.width / size.height)) / b) : 1
  return <group scale={s} position={[0, mjo ? y : 0, 0]}>{children}</group>
}
export const ror = (p: P3[], r: number, n = 60, h = 14) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), n, r, h)

/** Bandvefsþræðir í bakgrunni svo vefurinn fái dýpt. */
export function Thraedir({ y = [-3.6, 1], b = 8, z = -2.2, n = 26, litur = '#7d4656' }: { y?: [number, number]; b?: number; z?: number; n?: number; litur?: string }) {
  const g = useMemo(() => mergeGeometries(Array.from({ length: n }, (_, i) => { const h = lerp(y[0], y[1], slembi(i, 301)), a = (slembi(i, 302) - 0.5) * 2.4, q = z - slembi(i, 303) * 1.6; return ror([-1, -0.5, 0, 0.5, 1].map((x, j) => [x * b, h + a * x + 0.35 * Math.sin(j * 2 + i), q + 0.25 * Math.cos(j + i)] as P3), 0.05 + 0.07 * slembi(i, 304), 40, 8) })), [n, b, z, y[0], y[1]])
  return <mesh geometry={g} raycast={() => null}><meshPhysicalMaterial color={litur} roughness={0.6} envMapIntensity={0.25} /></mesh>
}
/** Bifhærð þekja öndunarvegar með slímfrumum. lyfta() hækkar hana þar sem vefurinn bólgnar og slim() þykkir slímið. */
export function Thekja({ y = 2, b = 6.6, lyfta, slim }: { y?: number; b?: number; lyfta?: () => number; slim?: () => number }) {
  const n = Math.floor((b * 2) / 0.62), N = n * 3, ly = () => lyfta?.() ?? 0, him = useRef<THREE.Mesh>(null)
  useFrame(() => { if (him.current) him.current.position.y = y - 0.8 + ly() })
  return <group>
    <Agnir n={N} litur="#fff" lita={(i, c) => { c.set(i % 7 === 3 ? '#a9cf7e' : slembi(i, 311) < 0.5 ? '#e09c92' : '#d68d88') }} f={(i, _t, o) => { const r = Math.floor(i / n); o.position.set(-b + (i % n) * 0.62 + (r % 2) * 0.31, y + ly() - r * 0.03, -r * 0.55) }}><capsuleGeometry args={[0.29, 0.86, 10, 22]} /></Agnir>
    <Agnir n={n} litur="#7b4a8c" f={(i, _t, o) => { o.position.set(-b + i * 0.62, y - 0.28 + ly(), 0.19); o.scale.set(0.15, 0.2, 0.13) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    <Agnir n={n * 9} litur="#f6d5cb" ljos={0.12} f={(i, t, o) => { const k = Math.floor(i / 9), r = Math.floor((i % 9) / 3), j = i % 3; if ((k + r * n) % 7 === 3) return false; const x = -b + k * 0.62 + (r % 2) * 0.31 + (j - 1) * 0.15; o.position.set(x, y + 0.84 + ly(), -r * 0.55); o.rotation.z = 0.38 * Math.sin(t * 4 - x * 1.5) }}><cylinderGeometry args={[0.012, 0.022, 0.32, 6]} /></Agnir>
    {slim && <Slim y={y} b={b} ly={ly} magn={slim} />}
    <mesh ref={him} position={[0, y - 0.8, -0.6]} raycast={() => null}><boxGeometry args={[b * 2 + 0.6, 0.07, 2]} /><meshPhysicalMaterial color="#9a5f8a" roughness={0.5} /></mesh>
  </group>
}
function Slim({ y, b, ly, magn }: { y: number; b: number; ly: () => number; magn: () => number }) {
  const g = useMemo(() => { const q = new THREE.CapsuleGeometry(0.34, b * 2, 16, 40); q.rotateZ(Math.PI / 2); return q }, [b]), r = useRef<THREE.Mesh>(null)
  useFrame(() => { const k = magn(); if (r.current) { r.current.visible = k > 0.02; r.current.scale.set(1, 0.15 + 0.95 * k, 2.6); r.current.position.y = y + 1.02 + ly() + 0.18 * k } })
  return <mesh ref={r} geometry={g} position={[0, y, -0.5]} raycast={() => null} renderOrder={4}><meshPhysicalMaterial color="#dfe59a" transparent opacity={0.5} roughness={0.08} clearcoat={1} depthWrite={false} /></mesh>
}
/** Opin mastfruma. losun() 0..1 tæmir kornin. ige() er hlutfall setinna viðtaka. */
export function Mast({ p, k = 0.55, losun, ige = () => 1, iges = L.ige, korn = 74, vid: synaVid = true }: { p: P3; k?: number; losun?: () => number; ige?: () => number; iges?: string; korn?: number; vid?: boolean }) {
  const g = useNet('sjuk'), o = useNet('ofnaemi'), h = useVef({ a: '#b48ad0', b: '#6f4a94', tid: 2, hryf: 0.03, gljai: 0.4, tvihlida: true }), kj = useVef({ a: '#5f4aa8', b: '#33246a', tid: 3, hryf: 0.02 }), R = 2.7, los = () => losun?.() ?? 0
  const kn = useMemo(() => Array.from({ length: korn }, (_, i) => [1.15 + Math.sqrt(slembi(i, 322)) * 1.25, slembi(i, 321) * 6.283, -0.05 - slembi(i, 323) * 0.5] as const), [korn])
  const vid = (i: number, q: THREE.Object3D) => { const a = (i / 24) * 6.283 + 0.1; q.position.set(Math.cos(a) * R, Math.sin(a) * R, 0.02); q.rotation.z = a - Math.PI / 2; q.scale.setScalar(0.115) }
  return <group position={p} scale={k}>
    <mesh geometry={g.mast_opin} material={h} raycast={() => null} /><mesh geometry={g.mast_kjarni} material={kj} scale={0.92} position={[0, 0, -0.35]} raycast={() => null} />
    <Agnir n={korn} litur="#ffcf5a" ljos={0.22} r={0.17} f={(i, t, q) => { const [r, a, z] = kn[i], u = mjuk(slembi(i, 324) * 0.75, slembi(i, 324) * 0.75 + 0.25, los()), b = lerp(r, 2.62, u); q.position.set(Math.cos(a) * b + 0.02 * Math.sin(t + i), Math.sin(a) * b + 0.02 * Math.cos(t + i), z); q.scale.setScalar(1 - 0.9 * mjuk(0.6, 1, u)) }} />
    <Agnir n={24} litur={iges} ljos={0.18} f={(i, _t, q) => { if ((i * 7) % 24 >= ige() * 24) return false; vid(i, q) }}><primitive object={o.ige_litid} attach="geometry" /></Agnir>
    {synaVid && <Agnir n={24} litur="#e8a35a" ljos={0.1} f={(i, _t, q) => vid(i, q)}><primitive object={o.fceri_litid} attach="geometry" /></Agnir>}
  </group>
}
/** Æð sem er opin að framan, úr æðaþelsfrumum. vidd() breytir vídd og bil() opnar glufur milli frumna. */
export function Aed({ y, r = 0.85, b = 7.4, vidd, bil, korn = 60 }: { y: number; r?: number; b?: number; vidd: () => number; bil: () => number; korn?: number }) {
  const W = 1.5, n = Math.ceil((b * 2) / W), bl = useNet('blodfrumur'), v = useVef({ a: '#dd8d86', b: '#8a3f44', tid: 2, hryf: 0.02, gljai: 0.5, tvihlida: true }), G = useRef<THREE.Group>(null), M = useRef<(THREE.Mesh | null)[]>([])
  const g = useMemo(() => { const O = Math.PI * 0.3, s = new THREE.Shape(); s.absarc(0, 0, r + 0.12, O, 2 * Math.PI - O, false); s.absarc(0, 0, r, 2 * Math.PI - O, O, true); s.closePath(); const w = new THREE.ExtrudeGeometry(s, { depth: W - 0.1, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 44 }); w.translate(0, 0, -(W - 0.1) / 2); w.rotateY(-Math.PI / 2); return w }, [r])
  useFrame(() => { const k = vidd(); G.current?.scale.set(1, k, k); M.current.forEach((m) => { if (m) m.scale.x = 1 - 0.24 * bil() }) })
  return <group position={[0, y, 0]}><group ref={G}>{Array.from({ length: n }, (_, i) => <mesh key={i} ref={(m) => { M.current[i] = m }} geometry={g} material={v} position={[(i - (n - 1) / 2) * W, 0, 0]} raycast={() => null} />)}</group>
    <Agnir n={korn} litur="#c0242e" ljos={0.14} f={(i, t, o) => { const u = (slembi(i, 331) + t * (0.035 + 0.02 * slembi(i, 332))) % 1, a = slembi(i, 333) * 6.283, q = Math.sqrt(slembi(i, 334)) * (r * vidd() - 0.28); o.position.set((u - 0.5) * b * 2, Math.sin(a) * q, Math.cos(a) * q * 0.8 - 0.05); o.rotation.set(t * 0.5 + i, i * 2, 0); o.scale.setScalar(0.2 * Math.min(1, u * 20, (1 - u) * 20)) }}><primitive object={bl.raudkorn_ein} attach="geometry" /></Agnir>
  </group>
}

/** Klæddar fígúrur, barn og fullorðinn, úr einföldum formum. Notaðar þar sem börn koma við sögu í stað líkamslíkansins í folk.glb, sem er óklætt. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ekki, type P3, type Stelling } from './Heilanet'

const efni = (c: string, r = 0.6) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.04, roughness: r, clearcoat: 0.25 })
const BOLUR = [[0, 0.78], [0.045, 0.775], [0.075, 0.755], [0.125, 0.72], [0.14, 0.66], [0.135, 0.55], [0.15, 0.42], [0.155, 0.4], [0, 0.4]].map(([x, y]) => new THREE.Vector2(x, y))
/** Barnið er um 1,15 einingar á hæð og fullorðinn um 1,75. Iljarnar eru í y = 0. s er stærð. */
export function Barn({ fullord = false, sofandi = false, stelling, p = [0, 0, 0], snun = [0, 0, 0], s = 1.5, bolur = '#d8905a', buxur = '#4a5a8a', har = '#5a3a28', hud = '#e2b48c', hreyfa }: { stelling?: (t: number) => Stelling; p?: P3; snun?: P3; s?: number; bolur?: string; buxur?: string; har?: string; hud?: string; fullord?: boolean; /** Lokuð augu. */ sofandi?: boolean; hreyfa?: (g: THREE.Group, t: number, dt: number) => void }) {
  const e = useMemo(() => ({ b: efni(bolur), x: efni(buxur), k: efni('#e8e0d4', 0.5) }), [bolur, buxur]), f = useMemo(() => ({ h: efni(har, 0.75), s: efni(hud, 0.5), a: efni('#2a1c22', 0.3) }), [har, hud])
  const M = fullord ? { mj: 0.86, b: [1.3, 1.52, 1.12], hof: 0.98, ax: 0.165, axy: 0.48, fo: 0.095, fl: 0.68, fb: 1.25, al: 1.75, ab: 1.1 } : { mj: 0.42, b: [1, 1, 0.78], hof: 1, ax: 0.12, axy: 0.28, fo: 0.075, fl: 0.26, fb: 1, al: 1, ab: 1 }
  const r = useRef<THREE.Group>(null), hof = useRef<THREE.Group>(null), fot = useRef<(THREE.Group | null)[]>([]), arm = useRef<(THREE.Group | null)[]>([]), T = useRef(0)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = Math.min(1, dt * 9); T.current += dt; const m = stelling?.(T.current) ?? {}
    if (hof.current) hof.current.rotation.x += ((m.hofud ?? 0) - hof.current.rotation.x) * k
    fot.current.forEach((q, i) => { if (q) q.rotation.x += ((i ? m.haegri ?? 0 : m.vinstri ?? 0) - q.rotation.x) * k })
    arm.current.forEach((q, i) => { if (q) { q.rotation.x += (-(m.armarF ?? 0) - q.rotation.x) * k; const z = (i ? 1 : -1) * (0.16 + (m.armarU ?? 0)); q.rotation.z += (z - q.rotation.z) * k } })
    if (r.current) hreyfa?.(r.current, T.current, dt)
  })
  return <group position={p} rotation={snun} scale={s}><group ref={r}>
    <mesh material={e.b} raycast={ekki} position={[0, M.mj - 0.42 * M.b[1], 0]} scale={[M.b[0], M.b[1], fullord ? 0.95 : 0.78]}><latheGeometry args={[BOLUR, 48]} /></mesh>
    <group ref={hof} position={[0, M.mj + 0.35 * M.b[1], 0]} scale={M.hof}>
      <mesh material={f.s} position={[0, 0.02, 0]} raycast={ekki}><cylinderGeometry args={[0.04, 0.045, 0.08, 20]} /></mesh>
      <mesh material={f.s} position={[0, 0.2, 0]} scale={[0.94, 1.03, 0.95]} raycast={ekki}><sphereGeometry args={[0.165, 44, 32]} /></mesh>
      <mesh material={f.h} position={[0, 0.215, -0.012]} rotation={[-0.42, 0, 0]} raycast={ekki}><sphereGeometry args={[0.176, 44, 24, 0, Math.PI * 2, 0, Math.PI * 0.53]} /></mesh>
      {[-1, 1].map((h) => <group key={h}><mesh material={f.a} position={[h * 0.055, 0.195, sofandi ? 0.155 : 0.15]} scale={sofandi ? [2, 0.3, 0.6] : 1} raycast={ekki}><sphereGeometry args={[0.015, 16, 12]} /></mesh><mesh material={f.s} position={[h * 0.155, 0.185, 0]} raycast={ekki}><sphereGeometry args={[0.03, 18, 14]} /></mesh></group>)}
    </group>
    {[-1, 1].map((h, i) => <group key={h}>
      <group ref={(q) => { fot.current[i] = q }} position={[h * M.fo, M.mj, 0]}><mesh material={e.x} position={[0, -0.04 - M.fl / 2, 0]} raycast={ekki}><capsuleGeometry args={[0.062 * M.fb, M.fl, 10, 22]} /></mesh><mesh material={e.k} position={[0, 0.045 - M.mj, 0.03]} scale={[0.8, 0.6, 1.35]} raycast={ekki}><sphereGeometry args={[0.07, 24, 18]} /></mesh></group>
      <group ref={(q) => { arm.current[i] = q }} position={[h * M.ax, M.mj + M.axy, 0]} scale={[M.ab, M.al, M.ab]}><mesh material={e.b} position={[0, -0.09, 0]} raycast={ekki}><capsuleGeometry args={[0.046, 0.14, 10, 20]} /></mesh><mesh material={f.s} position={[0, -0.24, 0]} raycast={ekki}><capsuleGeometry args={[0.032, 0.13, 10, 18]} /></mesh><mesh material={f.s} position={[0, -0.34, 0]} raycast={ekki}><sphereGeometry args={[0.04, 20, 14]} /></mesh></group>
    </group>)}
  </group></group>
}

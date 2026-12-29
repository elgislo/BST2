import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { beygjuefni } from '../sameiginlegt/beinefni'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { pipa, saman, V } from '../sameiginlegt/form'

/** Beygjupróf: k kalk, c kollagen, P álag miðað við heilbrigt bein sem gefur sig við 1. */
export const BP = { k: 1, c: 1, P: 0, brotid: 0, b: 0, r: 0, t: 0, d: 0 }
export const nyttBein = () => Object.assign(BP, { brotid: 0, r: 0, t: 0, P: 0 })
export const stifni = (k: number) => 0.045 + 0.955 * Math.pow(k, 1.5)
export const togthol = (c: number) => 0.08 + 0.92 * Math.pow(c, 1.15)
const HL = 1.85
export function Prof({ rofna }: { rofna: () => void }) {
  const { nodes } = useLikanskra('./models/stod-bein.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const geo = useMemo(() => nodes.laerleggur.geometry, [nodes]), mB = useMemo(() => beygjuefni(HL, [0, 0, -1]), [])
  const F = useMemo(() => {
    const D = (r: number, h: number) => new THREE.CylinderGeometry(r, r, h, 48, 1), ol = new THREE.TorusGeometry(0.21, 0.035, 12, 40); ol.rotateY(Math.PI / 2)
    const thr = Array.from({ length: 3 }, (_, k) => pipa(Array.from({ length: 50 }, (_, i) => { const w = i * 0.42 + k * 2.094; return V(-1.25 + i * 0.051, 0.05 * Math.cos(w), 0.05 * Math.sin(w)) }), 0.036, 140, 8))
    return { lod: D(0.5, 0.17), ol, stong: D(0.03, 1), stod: saman([new THREE.CylinderGeometry(0.13, 0.13, 1.1, 30).rotateX(Math.PI / 2), new THREE.BoxGeometry(0.3, 1.7, 0.9).translate(0, -0.95, 0)]), thr: saman(thr), kr: new THREE.BoxGeometry(0.17, 0.035, 0.1), brot: new THREE.TetrahedronGeometry(1, 0) }
  }, [])
  const mL = useMemo(() => efni('#3a4048', { metalness: 0.75, roughness: 0.32 }), []), mS = useMemo(() => efni('#544a52', { roughness: 0.6 }), []), mK = useMemo(() => efni('#e98a86'), []), mKr = useMemo(() => efni('#8fa9bd', { emissiveIntensity: 0.05, roughness: 0.25 }), []), mBr = useMemo(() => efni('#eadcc0'), []), mO = useMemo(() => efni('#8b5a3a', { roughness: 0.8 }), [])
  const lod = useRef<THREE.Group>(null), fall = useRef(0), hradi = useRef(0), kk = useRef(1), cc = useRef(1)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), u = mB.userData.u, s = stifni(BP.k)
    // Beinið rofnar bara ef það er nógu stíft. Mjúkt bein bognar undan.
    if (!BP.brotid && BP.P > togthol(BP.c) && BP.k > 0.3) { BP.brotid = 1; BP.t = 0; rofna() }
    const mb = BP.brotid ? 0.62 : Math.min(1.5, (0.13 * BP.P) / s), hr = BP.brotid ? 9 : 4 + 3 * s
    BP.b += (mb - BP.b) * (1 - Math.exp(-dt * hr)); BP.r += (BP.brotid - BP.r) * (1 - Math.exp(-dt * (BP.brotid ? 22 : 30))); if (BP.brotid) BP.t += dt
    if (BP.brotid) { hradi.current += dt * 9; fall.current = Math.min(4.6, fall.current + hradi.current * dt) } else { hradi.current = 0; fall.current *= Math.exp(-dt * 6) }
    u.uB.value = BP.b; u.uR.value = BP.r; u.uS.value = Math.min(1, BP.b * 2.2) * (1 - BP.r); u.uG.value = (1 - BP.k) * 0.55
    mB.roughness = 0.55 - 0.25 * (1 - BP.k); lod.current!.position.y = -BP.b - fall.current
    kk.current += (BP.k - kk.current) * Math.min(1, dt * 7); cc.current += (BP.c - cc.current) * Math.min(1, dt * 7)
  })
  const nr = [[0, 0.52], [0, 0], [0, -0.52], [-0.35, 0.26], [-0.35, -0.26]]
  return (
    <group position={[0.35, 0.15, 0]}>
      {/* Lærleggur liggur á tveimur stoðum og snýr framhliðinni upp */}
      <group rotation={[0, 0, Math.PI / 2]}><group rotation={[0, Math.PI / 2, 0]} position={[0, 0, 0]}><mesh geometry={geo} material={mB} raycast={() => null} /></group></group>
      {[-HL, HL].map((x) => <mesh key={x} geometry={F.stod} material={mS} position={[x, -0.31, 0]} raycast={() => null} />)}
      <group ref={lod}><mesh geometry={F.ol} material={mO} position={[0, 0, 0]} /><mesh geometry={F.stong} material={mL} position={[0, -0.7, 0]} scale={[1, 1, 1]} />
        <Eintok n={10} geo={F.lod} efni={mL} f={(i, o) => { const s = Math.min(1, Math.max(0, BP.P * 10 - i)); if (s < 0.02) return false; o.position.set(0, -1.22 + i * 0.172 - (Math.ceil(BP.P * 10) - 1) * 0.086 - 0.25, 0); o.scale.set(s, 1, s) }} /></group>
      <Eintok n={26} geo={F.brot} efni={mBr} f={(i, o) => { if (!BP.brotid || i > 4 + 22 * (1 - BP.c)) return false; const t = BP.t, a = slembi(i) * 6.28, v = 0.8 + 2.2 * slembi(i, 1); o.position.set(Math.cos(a) * v * t * 0.8, -0.3 + (slembi(i, 2) * 2.6) * t - 4.9 * t * t, Math.sin(a) * v * t); o.rotation.set(t * 6 * slembi(i, 3), t * 5, i); o.scale.setScalar(0.03 + 0.06 * slembi(i, 4)) }} />
      {/* Efnið í beininu, margfalt stækkað */}
      <group position={[0.2, 2.02, 0]} rotation={[0.25, -0.3, 0]} scale={1.18}>
        {nr.map(([z, y], j) => <Trefill key={j} geo={F.thr} efni={mK} p={[(j % 2) * 0.12, y, z]} j={j} c={cc} />)}
        <Eintok n={170} geo={F.kr} efni={mKr} f={(i, o) => { const j = i % 5, r = Math.floor(i / 5), s = Math.min(1, Math.max(0, (kk.current - slembi(i, 5)) * 9)); if (s < 0.02) return false; const w = (r % 3) * 2.1 + j, d = Math.floor(r / 3); o.position.set(-1.18 + d * 0.215 + (r % 3) * 0.07 + (j % 2) * 0.12, nr[j][1] + 0.115 * Math.cos(w), nr[j][0] + 0.115 * Math.sin(w)); o.rotation.x = -w + Math.PI / 2 - 1.57; o.scale.setScalar(s) }} />
        <Merki position={[-1.15, 0.1, 0.1]} hlid={-44} flokkur="lina" texti="Kollagen" /><Merki position={[1.2, 0.36, 0.1]} hlid={44} flokkur="lina" texti="Kalksölt" />
      </group>
    </group>
  )
}
function Trefill({ geo, efni, p, j, c }: { geo: THREE.BufferGeometry; efni: THREE.Material; p: [number, number, number]; j: number; c: React.RefObject<number> }) {
  const r = useRef<THREE.Mesh>(null)
  useFrame(() => { const s = Math.min(1, Math.max(0.0001, c.current * 5.2 - j * 0.98)); r.current!.scale.set(1, s, s) })
  return <mesh ref={r} geometry={geo} material={efni} position={p} raycast={() => null} />
}

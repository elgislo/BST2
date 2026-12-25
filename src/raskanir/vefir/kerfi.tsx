/** Heilinn í miðju og ein kúla fyrir hverja röskun sem kerfið kemur við sögu í. */
import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Vissa } from '../../heilkenni/gerd'
import { Merki } from '../../svid/Merki'
import { Braut, Heili, kurva, useSima, type P3 } from './sameiginlegt/Heilanet'

export interface Kula { id: string; n: string; litur: string; vissa?: Vissa }
const S = 2.15, HP: P3 = [0, 0.1, 0], SN = new THREE.Euler(0.05, -1.15, 0), STAERD: Record<Vissa, number> = { stadfest: 0.2, liklegt: 0.155, ovist: 0.115 }
/** Úr hnitum heili.glb yfir í hnit senunnar. */
const ut = (p: P3) => new THREE.Vector3(p[0], p[1] - 7.02, p[2] + 0.05).multiplyScalar(S).applyEuler(SN).add(new THREE.Vector3(...HP))
function Rosk({ k, i, n, fra, valin, velja }: { k: Kula; i: number; n: number; fra: THREE.Vector3; valin: boolean; velja: () => void }) {
  const [yfir, setYfir] = useState(false), m = useRef<THREE.Group>(null), T = useRef(0), a = Math.PI / 2 - ((i + 0.5) / n) * Math.PI * 2, r = STAERD[k.vissa ?? 'liklegt'], til = useMemo(() => new THREE.Vector3(3.75 * Math.cos(a), 0.05 + 2.35 * Math.sin(a), 0.55 * Math.sin(a * 2)), [a])
  const g = useMemo(() => new THREE.TubeGeometry(kurva([fra.toArray() as P3, fra.clone().lerp(til, 0.5).add(new THREE.Vector3(0, 0, 0.7)).toArray() as P3, til.toArray() as P3]), 40, 0.012, 8), [fra, til])
  const [e, l] = useMemo(() => [new THREE.MeshPhysicalMaterial({ color: k.litur, emissive: k.litur, emissiveIntensity: 0.1, roughness: 0.3, clearcoat: 0.7, transparent: k.vissa === 'ovist', opacity: k.vissa === 'ovist' ? 0.6 : 1 }), new THREE.MeshStandardMaterial({ color: k.litur, transparent: true, opacity: 0.2, depthWrite: false })], [k.litur, k.vissa])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const v = valin ? 1 : yfir ? 0.6 : 0; e.emissiveIntensity += (0.08 + 0.4 * v - e.emissiveIntensity) * 0.12; l.opacity += (0.16 + 0.6 * v - l.opacity) * 0.12; if (m.current) { m.current.position.set(til.x, til.y + 0.05 * Math.sin(T.current * 1.1 + i), til.z); const s = Math.min(1, Math.max(0.001, T.current * 2.2 - i * 0.05)) * (1 + 0.35 * v); m.current.scale.setScalar(s) } })
  const h = Math.cos(a) >= 0 ? 1 : -1
  return <>{valin && <Braut l={{ k: [fra.toArray() as P3, fra.clone().lerp(til, 0.5).add(new THREE.Vector3(0, 0, 0.7)).toArray() as P3, til.toArray() as P3], litur: k.litur, magn: 0.8, n: 26, hradi: 0.4 }} r={0.04} rorR={0} />}
    <mesh geometry={g} material={l} raycast={() => null} renderOrder={2} />
    <group ref={m} position={til}><mesh material={e} onClick={(x) => { x.stopPropagation(); velja() }} onPointerOver={(x) => { x.stopPropagation(); setYfir(true); document.body.style.cursor = 'pointer' }} onPointerOut={() => { setYfir(false); document.body.style.cursor = '' }}><sphereGeometry args={[r, 36, 26]} /></mesh>
      <mesh onClick={(x) => { x.stopPropagation(); velja() }} visible={false}><sphereGeometry args={[0.34, 12, 8]} /></mesh>
      {(valin || yfir) && <Merki position={[0, 0, 0.2]} texti={k.n} hlid={-h * 16} flokkur={valin ? 'fremst' : ''} />}</group></>
}
export function Kerfin({ litur, net, leidir, p, kulur, valin, velja, n }: { litur: string; net: string[]; leidir: P3[][]; p: P3; kulur: Kula[]; valin: string | null; velja: (id: string) => void; n: string }) {
  const sima = useSima(), fra = useMemo(() => ut(p), [p])
  return <group position={sima ? [0.05, 0.95, 0] : [0.85, 0.15, 0]} scale={sima ? 0.52 : 0.94}>
    <Heili p={HP} s={S} blik={0.25} ljos={Object.fromEntries(net.map((x) => [x, [litur, 0.55]]))} leidir={leidir.map((k) => ({ k, litur, magn: 0.9, n: 40 }))} merki={valin ? [] : [{ p, t: n, hlid: -90, f: 'fremst', sima: true }]}>
      {!net.length && <mesh position={p} raycast={() => null}><sphereGeometry args={[0.08, 32, 24]} /><meshPhysicalMaterial color={litur} emissive={litur} emissiveIntensity={0.5} roughness={0.35} clearcoat={0.5} /></mesh>}
    </Heili>
    {kulur.map((k, i) => <Rosk key={k.id} k={k} i={i} n={kulur.length} fra={fra} valin={k.id === valin} velja={() => velja(k.id)} />)}
  </group>
}

/** Erfðir með X-litningi: móðir ber breytt gen á öðrum X-litningnum og hvert barn fær annan þeirra. Notað í wiskottaldrich og leschnyhan. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../sjukdomar/Senur'
import { Merki } from '../svid/Merki'
import { litningsnet } from './Litningar'
import { Rammi, S, slanga, type P3 } from './Rammi'

const BILAD = '#f0a040', XL = '#c87aa8', YL = '#6aa8d8'
/** Litningur með geninu merktu. */
function Litn({ g, c, h, gen }: { g: THREE.BufferGeometry; c: string; h?: number; gen?: 'heilt' | 'breytt' }) {
  const e = useRef<THREE.MeshPhysicalMaterial>(null)
  useFrame(({ clock }) => { if (e.current && gen === 'breytt') e.current.emissiveIntensity = 0.35 + 0.15 * Math.sin(clock.elapsedTime * 3) })
  return <group><mesh geometry={g} raycast={() => null}><meshPhysicalMaterial color={c} vertexColors roughness={0.5} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
    {gen && <mesh position={[0, h ?? 0, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[0.145, 0.05, 14, 36]} /><meshPhysicalMaterial ref={e} color={gen === 'breytt' ? BILAD : '#e8dcf0'} emissive={gen === 'breytt' ? BILAD : '#000'} emissiveIntensity={0.3} roughness={0.5} /></mesh>}</group>
}
const LINA = [[-1.85, -1.75], [-1.45, 1.75]]
/** v: 0 sonur, 1 dóttir. haed er staður gensins á litningnum. merki: texti fyrir heilt og breytt gen. */
export function Xerfdir({ v, haed, merki }: { v: number; haed: number; merki: [[string, string], [string, string]] }) {
  const X = useMemo(() => litningsnet(23, 0.0078), []), Y = useMemo(() => litningsnet(24, 0.0078), []), k = useMjukt(v, 2), hopar = useRef<(THREE.Group | null)[]>([]), pabbi = useRef<THREE.Group>(null), leidir = useMemo(() => LINA.map(([a, b]) => slanga([[a, 0.55, -0.1], [a, 0.05, -0.1], [b, -0.15, -0.1], [b, -0.55, -0.1]] as P3[], 0.018, 60)), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; hopar.current.forEach((m, i) => { if (m) { m.rotation.y = 0.4 * Math.sin(t * 0.8 + i * 1.3); m.position.y = (i < 4 ? 1.35 : -1.15) + 0.03 * Math.sin(t * 1.2 + i) } }); if (pabbi.current) pabbi.current.position.y = 0.12 * (1 - S(k.current, 0, 1)) })
  const L = (i: number, x: number, b: React.ReactNode) => <group key={i} ref={(m) => { hopar.current[i] = m }} position={[x, 0, 0]}>{b}</group>
  const fra = v ? <Litn g={X} c={XL} h={haed} gen="heilt" /> : <Litn g={Y} c={YL} />
  return <Rammi y={0.35} snu={[0.05, -0.1, 0]}>
    {L(0, -2.05, <Litn g={X} c={XL} h={haed} gen="heilt" />)}{L(1, -1.45, <Litn g={X} c={XL} h={haed} gen="breytt" />)}
    {L(2, 1.45, <Litn g={X} c={XL} h={haed} gen="heilt" />)}{L(3, 2.05, <Litn g={Y} c={YL} />)}
    {leidir.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><meshBasicMaterial color={i ? BILAD : '#a898c0'} transparent opacity={0.55} /></mesh>)}
    <group ref={pabbi}>{L(4, -2.05, <Litn g={X} c={XL} h={haed} gen="heilt" />)}{L(5, -1.45, fra)}{L(6, 1.45, <Litn g={X} c={XL} h={haed} gen="breytt" />)}{L(7, 2.05, fra)}</group>
    <Merki position={[-1.75, 2.35, 0]} texti="Móðir" flokkur="daufur" /><Merki position={[1.75, 2.35, 0]} texti="Faðir" flokkur="daufur" />
    <Merki key={`a${v}`} position={[-1.75, -2.2, 0]} texti={merki[v][0]} flokkur="daufur" /><Merki key={`b${v}`} position={[1.75, -2.2, 0]} texti={merki[v][1]} flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Helmingslíkur hjá hverri dóttur' : 'Helmingslíkur hjá hverjum syni'} flokkur="fremst" />
  </Rammi>
}

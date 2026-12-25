/** Víkjandi erfðir: báðir foreldrar bera eitt breytt gen. v velur barn: 0 tvö heil, 1 arfberi, 2 tvö breytt. Notað í chediakhigashi.
    Með rik eru erfðirnar ríkjandi: aðeins móðirin ber breytinguna og v er 0 tvö heil, 1 eitt breytt. Notað í osler. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Merki } from '../svid/Merki'
import { litningsnet } from './Litningar'
import { Rammi, slanga, type P3 } from './Rammi'

const BILAD = '#f0a040', HEILT = '#e8dcf0', LITIR = ['#c87aa8', '#6aa8d8']
function Litn({ g, c, h, bilad, ljos = 1 }: { g: THREE.BufferGeometry; c: string; h: number; bilad: boolean; ljos?: number }) {
  const e = useRef<THREE.MeshPhysicalMaterial>(null)
  useFrame(({ clock }) => { if (e.current && bilad) e.current.emissiveIntensity = ljos * (0.4 + 0.15 * Math.sin(clock.elapsedTime * 3)) })
  return <group><mesh geometry={g} raycast={() => null}><meshPhysicalMaterial color={c} vertexColors roughness={0.5} clearcoat={0.3} envMapIntensity={0.3} transparent={ljos < 1} opacity={ljos} /></mesh>
    <mesh position={[0, h, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[0.15, 0.055, 14, 36]} /><meshPhysicalMaterial ref={e} color={bilad ? BILAD : HEILT} emissive={bilad ? BILAD : '#000'} emissiveIntensity={0} roughness={0.5} transparent={ljos < 1} opacity={ljos} /></mesh></group>
}
/** Börnin fjögur: [frá móður breytt, frá föður breytt] */
const BORN: [boolean, boolean][] = [[false, false], [true, false], [false, true], [true, true]], RIK: [boolean, boolean][] = [[false, false], [true, false], [false, false], [true, false]], X = [-2.4, -0.8, 0.8, 2.4]
export function Vikjandi({ v, nr, haed, merki, rik }: { v: number; nr: number; haed: number; merki: string[]; rik?: boolean }) {
  const born = rik ? RIK : BORN
  const g = useMemo(() => litningsnet(nr, 0.0066), [nr]), hopar = useRef<(THREE.Group | null)[]>([])
  const leidir = useMemo(() => [-1.4, 1.4].flatMap((a) => X.map((b) => slanga([[a, 0.55, -0.15], [a, 0.1, -0.15], [b, -0.05, -0.15], [b, -0.4, -0.15]] as P3[], 0.014, 50))), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; hopar.current.forEach((m, i) => { if (m) { m.rotation.y = 0.35 * Math.sin(t * 0.8 + i * 1.3); m.position.y = (i < 2 ? 1.4 : -1.15) + 0.03 * Math.sin(t * 1.2 + i) } }) })
  const valid = (i: number) => (rik ? i % 2 === v : v === 0 ? i === 0 : v === 1 ? i === 1 || i === 2 : i === 3)
  return <Rammi y={0.35} snu={[0.05, -0.1, 0]}>
    {[-1.4, 1.4].map((x, i) => <group key={i} ref={(m) => { hopar.current[i] = m }} position={[x, 1.4, 0]}><group position={[-0.25, 0, 0]}><Litn g={g} c={LITIR[i]} h={haed} bilad={false} /></group><group position={[0.25, 0, 0]}><Litn g={g} c={LITIR[i]} h={haed} bilad={!rik || i === 0} /></group></group>)}
    {leidir.map((q, i) => <mesh key={i} geometry={q} raycast={() => null}><meshBasicMaterial color={born[i % 4][i < 4 ? 0 : 1] ? BILAD : '#a898c0'} transparent opacity={valid(i % 4) ? 0.75 : 0.12} /></mesh>)}
    {born.map((b, i) => <group key={i} ref={(m) => { hopar.current[i + 2] = m }} position={[X[i], -1.15, 0]} scale={valid(i) ? 1.08 : 0.86}>{b.map((q, j) => <group key={j} position={[j ? 0.24 : -0.24, 0, 0]}><Litn key={String(valid(i))} g={g} c={LITIR[j]} h={haed} bilad={q} ljos={valid(i) ? 1 : 0.22} /></group>)}</group>)}
    <Merki position={[-1.4, 2.4, 0]} texti="Móðir" flokkur="daufur" /><Merki position={[1.4, 2.4, 0]} texti="Faðir" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={merki[v]} flokkur="fremst" />
  </Rammi>
}

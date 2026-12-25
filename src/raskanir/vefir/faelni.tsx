import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, kurva, lysa, stada, Svid, toppur } from './sameiginlegt/Heilanet'

/** hr: hraða leiðin, ha: hæga leiðin, na: hve nærri og stór köngulóin virðist, bl: blóðdropi í stað köngulóar. */
const STIG = [
  { hr: 0.25, ha: 0.9, na: 0.55, bl: 0, t: 'Lítil könguló', m: 'Ótti', f: (u: number) => 0.1 + 0.3 * toppur(u, 0.2, 0.06) },
  { hr: 0.95, ha: 0.35, na: 0.8, bl: 0, t: 'Eitthvað hreyfðist', m: 'Ótti', f: (u: number) => 0.1 + (u > 0.2 ? 0.75 * (1 - Math.exp(-(u - 0.2) * 14)) * Math.exp(-(u - 0.2) * 1.4) : 0) },
  { hr: 1, ha: 0.2, na: 1.25, bl: 0, t: 'Virðist risastór', m: 'Ótti', f: (u: number) => 0.1 + (u > 0.15 ? 0.85 * (1 - Math.exp(-(u - 0.15) * 14)) * (u > 0.62 ? Math.exp(-(u - 0.62) * 9) : 1) : 0) },
  { hr: 0.9, ha: 0.3, na: 0, bl: 1, t: 'Blóð', m: 'Blóðþrýstingur', f: (u: number) => 0.55 + 0.32 * toppur(u, 0.25, 0.08) - 0.47 * (u > 0.35 ? 1 - Math.exp(-(u - 0.35) * 12) : 0) * (u > 0.78 ? Math.exp(-(u - 0.78) * 9) : 1) },
  { hr: 0.35, ha: 0.95, na: 0.7, bl: 0, t: 'Sama könguló', m: 'Ótti', f: (u: number) => 0.1 + 0.8 * toppur(u, 0.12, 0.07) + 0.55 * toppur(u, 0.36, 0.07) + 0.32 * toppur(u, 0.6, 0.07) + 0.14 * toppur(u, 0.84, 0.07) },
]
/** Könguló úr einföldum formum. Fæturnir hreyfast til skiptis. */
function Kongulo({ m }: { m: { b: THREE.Material; f: THREE.Material; a: THREE.Material } }) {
  const r = useRef<(THREE.Group | null)[]>([]), g = useMemo(() => new THREE.TubeGeometry(kurva([[0, 0, 0], [0.35, 0.42, 0], [0.75, 0.3, 0], [1.05, -0.32, 0]]), 40, 0.035, 10), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; r.current.forEach((q, i) => { if (!q) return; const h = i < 4 ? 1 : -1, j = i % 4; q.rotation.y = (h > 0 ? 0 : Math.PI) + h * (-0.75 + j * 0.5) + 0.12 * Math.sin(t * 6 + j * 1.6 + (h > 0 ? 0 : 3)); q.rotation.z = 0.09 * Math.max(0, Math.sin(t * 6 + j * 1.6 + 1 + (h > 0 ? 0 : 3))) }) })
  return <group>
    <mesh position={[0, 0.12, -0.52]} scale={[0.85, 0.8, 1.08]} material={m.b} raycast={ekki}><sphereGeometry args={[0.46, 48, 34]} /></mesh><mesh position={[0, 0.06, 0.08]} scale={[1, 0.8, 1.1]} material={m.b} raycast={ekki}><sphereGeometry args={[0.27, 40, 30]} /></mesh>
    {[-0.09, 0.09, -0.17, 0.17].map((x, i) => <mesh key={x} position={[x, 0.17, i < 2 ? 0.34 : 0.27]} material={m.a} raycast={ekki}><sphereGeometry args={[i < 2 ? 0.045 : 0.03, 20, 14]} /></mesh>)}
    {Array.from({ length: 8 }, (_, i) => <group key={i} position={[i < 4 ? 0.14 : -0.14, 0.04, 0.12 - (i % 4) * 0.09]}><group ref={(q) => { r.current[i] = q }}><mesh geometry={g} material={m.f} raycast={ekki} /></group></group>)}
  </group>
}
/** Tvær leiðir frá auga að möndlu: hröð um stúku og hæg um heilabörk. */
export function Leidirnar(e: Senueigindi) {
  const a = stada(STIG, e, 2), NA = useMjukt(a.na, 1), BL = useMjukt(a.bl, 1), k = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null), m = useMemo(() => ({ b: new THREE.MeshPhysicalMaterial({ color: '#4a3550', roughness: 0.55, clearcoat: 0.5 }), f: new THREE.MeshPhysicalMaterial({ color: '#6a4a68', roughness: 0.6, clearcoat: 0.3 }), a: lysa('#ffb8b8', 0.4), bl: new THREE.MeshPhysicalMaterial({ color: '#c81e2c', roughness: 0.12, clearcoat: 1 }), gl: new THREE.MeshPhysicalMaterial({ color: '#cfe4ff', transparent: true, opacity: 0.32, roughness: 0.1, clearcoat: 1, depthWrite: false }), st: new THREE.MeshPhysicalMaterial({ color: '#d8dde6', roughness: 0.25, metalness: 0.7 }) }), [])
  const dropi = useMemo(() => new THREE.LatheGeometry(Array.from({ length: 40 }, (_, i) => { const u = i / 39; return new THREE.Vector2(0.34 * Math.sin(Math.PI * u) * (1 - 0.72 * u), -0.32 + u * 0.95) }), 48), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (k.current) { k.current.visible = NA.current > 0.03; k.current.scale.setScalar(Math.max(0.001, NA.current)); k.current.position.y = 0.95 + 0.04 * Math.sin(t * 1.5) } if (b.current) { b.current.visible = BL.current > 0.03; b.current.scale.setScalar(Math.max(0.001, BL.current)) } })
  return <Svid>
    <Heili p={[-1.6, 1.3, 0]} s={2.45} ljos={{ mandla: ['#ff5a5a', a.hr], stuka: ['#ffb8a0', 0.45], hnakkablad: ['#8fd0ff', a.ha], ennisblad: ['#8fd0ff', a.ha * 0.8] }}
      leidir={[
        { k: [[0.12, 6.72, 0.98], [0.06, 6.78, 0.5], [0.08, 7.02, -0.02]], litur: '#ffd8b0', magn: 0.7 },
        { k: [[0.08, 7.02, -0.02], [0.2, 7, 0.06], [0.25, 6.87, 0.1]], litur: '#ff5a5a', magn: a.hr, n: 50, hradi: 0.9 },
        { k: [[0.08, 7.02, -0.02], [0.12, 7.05, -0.5], [0.1, 6.98, -0.9], [0.2, 7.4, -0.6], [0.18, 7.68, 0], [0.18, 7.45, 0.55], [0.24, 7.1, 0.35], [0.25, 6.9, 0.12]], litur: '#8fd0ff', magn: a.ha, n: 110, hradi: 0.16 },
      ]}
      merki={[{ p: [0.25, 6.87, 0.1], t: a.hr > 0.8 ? 'Mandla: hætta!' : 'Mandla', hlid: 80, f: a.hr > 0.8 ? 'fremst' : 'daufur', sima: true }, { p: [0.18, 7.68, -0.05], t: 'Hæga leiðin', hlid: 60 }, { p: [0.08, 7.03, -0.03], t: 'Stúka', hlid: -120 }]} />
    <group ref={k} position={[2.9, 0.95, 0.3]} rotation={[0.55, -0.5, 0]}><Kongulo m={m} /></group>
    <group ref={b} position={[2.8, 0.9, 0.3]} rotation={[0, 0, -0.35]}><mesh material={m.gl} raycast={ekki} position={[0, 1, 0]}><cylinderGeometry args={[0.24, 0.24, 1.25, 48, 1, true]} /></mesh><mesh material={m.bl} raycast={ekki} position={[0, 0.72, 0]}><cylinderGeometry args={[0.21, 0.21, 0.62, 48]} /></mesh><mesh material={m.st} raycast={ekki} position={[0, 1.7, 0]}><cylinderGeometry args={[0.05, 0.05, 0.5, 20]} /></mesh><mesh material={m.st} raycast={ekki} position={[0, 1.96, 0]}><cylinderGeometry args={[0.24, 0.24, 0.06, 32]} /></mesh><mesh material={m.st} raycast={ekki} position={[0, 0.02, 0]}><cylinderGeometry args={[0.018, 0.012, 0.75, 14]} /></mesh><mesh geometry={dropi} material={m.bl} scale={0.62} position={[-0.02, -0.72, 0]} raycast={ekki} /></group>
    <Merki position={[2.9, -0.55, 0.4]} texti={a.t} flokkur="daufur" />
    <Ferill y={-2.95} h={1.75} lit={a.bl ? '#ff8a5a' : '#ffb347'} kula="#fff0c8" lota={8} f={a.f} /><Grunnlina y={-2.95} /><Merki position={[-3.7, -1.2, 0.2]} texti={a.m} flokkur="daufur" />
  </Svid>
}

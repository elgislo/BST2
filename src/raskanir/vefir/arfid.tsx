import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Heili, stada, Svid } from './sameiginlegt/Heilanet'

/** a: hvaða matur er á disknum (röð í MATUR), st: stærð skammtanna. sk: skynjun, ly: matarlyst, ot: ótti. */
const STIG = [
  { a: [0, 1, 2, 3, 4, 5], st: 1, sk: 0.25, ly: 0.7, ot: 0.05, t: 'Fjölbreyttur matur', u: '#8fd9a8' },
  { a: [3, 5], st: 1, sk: 1, ly: 0.5, ot: 0.3, t: 'Aðeins þurrt og alltaf eins', u: '#ff9ad0' },
  { a: [0, 1, 3, 4], st: 0.42, sk: 0.25, ly: 0.06, ot: 0.05, t: 'Örlitlir skammtar', u: '#ffb347' },
  { a: [2], st: 0.9, sk: 0.35, ly: 0.35, ot: 1, t: 'Ekkert sem gæti staðið í hálsi', u: '#ff6a6a' },
  { a: [0, 1, 3, 4, 5], st: 0.9, sk: 0.4, ly: 0.6, ot: 0.12, t: 'Eitt í einu bætist við', u: '#8fd9a8' },
]
const e = (c: string, r = 0.55) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: 0.35, transparent: true })
const M = (p: { g: ReactNode; m: THREE.Material; at?: [number, number, number]; r?: [number, number, number] }) => <mesh position={p.at} rotation={p.r} material={p.m} raycast={ekki}>{p.g}</mesh>
/** Sex réttir úr einföldum formum. */
function Matur({ i, m }: { i: number; m: THREE.MeshPhysicalMaterial[] }) {
  if (i === 0) return <>{Array.from({ length: 11 }, (_, k) => <M key={k} m={m[0]} at={[(slembi(k, 1) - 0.5) * 0.5, 0.42 + slembi(k, 3) * 0.18, (slembi(k, 2) - 0.5) * 0.45]} g={<icosahedronGeometry args={[0.15, 2]} />} />)}<M m={m[1]} at={[0, 0.2, 0]} g={<cylinderGeometry args={[0.09, 0.12, 0.38, 20]} />} /></>
  if (i === 1) return <>{[0, 1].map((k) => <group key={k} position={[0, 0.13, k * 0.27 - 0.13]} rotation={[0, k * 0.35, Math.PI / 2]}><M m={m[2]} g={<coneGeometry args={[0.13, 0.85, 28]} />} /><M m={m[0]} at={[0, -0.48, 0]} g={<coneGeometry args={[0.06, 0.2, 10]} />} /></group>)}</>
  if (i === 2) return <><M m={m[3]} at={[0, 0.16, 0]} g={<cylinderGeometry args={[0.42, 0.26, 0.32, 40, 1, true]} />} /><M m={m[4]} at={[0, 0.27, 0]} g={<cylinderGeometry args={[0.385, 0.385, 0.03, 40]} />} /></>
  if (i === 3) return <>{Array.from({ length: 9 }, (_, k) => <M key={k} m={m[5]} at={[(slembi(k, 4) - 0.5) * 0.55, 0.08 + 0.1 * (k % 3), (slembi(k, 5) - 0.5) * 0.5]} r={[slembi(k, 6) * 3, slembi(k, 7) * 3, 0]} g={<torusGeometry args={[0.13, 0.045, 12, 26, 4.4]} />} />)}</>
  if (i === 4) return <><M m={m[6]} at={[0, 0.27, 0]} g={<sphereGeometry args={[0.29, 36, 26]} />} /><M m={m[7]} at={[0.02, 0.6, 0]} r={[0, 0, -0.2]} g={<cylinderGeometry args={[0.018, 0.024, 0.18, 10]} />} /></>
  return <>{[0, 1].map((k) => <group key={k} position={[0.05 * k, 0.09 + 0.16 * k, 0.05 * k]} rotation={[-Math.PI / 2, 0, k * 0.4]}><M m={m[8]} g={<boxGeometry args={[0.62, 0.56, 0.12]} />} /><M m={m[9]} g={<boxGeometry args={[0.52, 0.46, 0.13]} />} /></group>)}</>
}
/** Diskurinn með því sem gengur. Hitt víkur út á borðið og dofnar. */
export function Diskurinn(s: Senueigindi) {
  const a = stada(STIG, s, 1), g = useRef<(THREE.Group | null)[]>([]), d = useMemo(() => ({ disk: new THREE.MeshPhysicalMaterial({ color: '#7d7391', roughness: 0.6, clearcoat: 0.35 }), bord: new THREE.MeshPhysicalMaterial({ color: '#33244a', roughness: 0.8, clearcoat: 0.1 }), m: Array.from({ length: 6 }, () => [e('#5fae52'), e('#a9cf7e'), e('#f08a3c'), e('#7fa4d8', 0.3), e('#e8b45a', 0.3), e('#f0d488'), e('#d8433e', 0.25), e('#6a4a30'), e('#b9814a'), e('#f0dcb4')]) }), [])
  useFrame(({ clock }, dt) => { const k = Math.min(1, dt * 3); g.current.forEach((q, i) => {
    if (!q) return; const n = a.a.indexOf(i), a1 = (i / 6) * Math.PI * 2 + 0.3, r = n >= 0 ? (a.a.length === 1 ? 0 : 0.98) : 2.6, x = Math.cos(a1) * r * (n >= 0 ? 1 : 1.06), z = Math.sin(a1) * r * (n >= 0 ? 1 : 0.72)
    const st = n >= 0 ? a.st * 1.25 : 0.8; q.position.x += (x - q.position.x) * k; q.position.z += (z - q.position.z) * k; q.position.y += ((n >= 0 ? 0.12 + 0.02 * Math.sin(clock.elapsedTime * 1.6 + i) : -0.02) - q.position.y) * k; q.scale.setScalar(q.scale.x + (st - q.scale.x) * k)
    d.m[i].forEach((m) => { m.opacity += ((n >= 0 ? 1 : 0.2) - m.opacity) * k; m.depthWrite = m.opacity > 0.6 })
  }) })
  return <Svid>
    <Heili p={[-0.4, 1.75, 0]} s={2} ljos={{ skynborkur: ['#ff9ad0', a.sk], undirstuka: ['#ffb347', a.ly], mandla: ['#ff6a6a', a.ot] }}
      merki={[{ p: [0.35, 7.55, -0.1], t: 'Skynjun', hlid: 80, f: a.sk > 0.8 ? 'fremst' : 'daufur', sima: a.sk > 0.8 }, { p: [0.05, 6.92, 0.11], t: a.ly < 0.1 ? 'Hungrið vantar' : 'Matarlyst', hlid: 95, f: a.ly < 0.1 ? 'fremst' : 'daufur', sima: a.ly < 0.1 }, { p: [0.25, 6.87, 0.1], t: 'Ótti', hlid: -95, f: a.ot > 0.8 ? 'fremst' : 'daufur', sima: a.ot > 0.8 }]} />
    <group position={[0, -1.6, 0]} rotation={[0.55, 0, 0]}>
      <mesh position={[0, -0.16, 0]} material={d.bord} raycast={ekki}><cylinderGeometry args={[3.35, 3.35, 0.16, 90]} /></mesh>
      <mesh material={d.disk} raycast={ekki} position={[0, -0.06, 0]}><latheGeometry args={[[[0, 0], [1.25, 0], [1.5, 0.05], [1.95, 0.2], [2, 0.23], [1.95, 0.25], [1.48, 0.12], [1.2, 0.07], [0, 0.07]].map(([x, y]) => new THREE.Vector2(x, y)), 96]} /></mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => <group key={i} ref={(q) => { g.current[i] = q }}><Matur i={i} m={d.m[i]} /></group>)}
    </group>
    <Merki position={[2.7, 0.35, 0]} texti={a.t} flokkur={a.u === '#8fd9a8' ? '' : 'fremst'} />
  </Svid>
}

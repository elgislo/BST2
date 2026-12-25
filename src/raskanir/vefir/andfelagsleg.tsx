import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Braut, ekki, Heili, Manneskja, stada, Svid, useSima } from './sameiginlegt/Heilanet'

/** sk: skilningur, fi: tilfinning, bl: stærð sjálfsmatsblöðrunnar, br: hve brothætt hún er, lj: athygli annarra. */
const STIG = [
  { sk: 0.9, fi: 0.95, bl: 0.6, br: 0, lj: 0, t: 'Æ, meiddirðu þig?', b: 'Sjálfsmat' },
  { sk: 0.75, fi: 0.06, bl: 0.7, br: 0.1, lj: 0, t: 'Sér en finnur ekki', b: 'Sjálfsmat' },
  { sk: 0.7, fi: 0.3, bl: 1.35, br: 1, lj: 0, t: 'Hvað með mig?', b: 'Stórt en brothætt' },
  { sk: 0.6, fi: 0.45, bl: 0.95, br: 0.6, lj: 1, t: 'Horfið á mig', b: 'Þarf athygli' },
  { sk: 0.85, fi: 0.6, bl: 0.65, br: 0.1, lj: 0, t: 'Æfir að staldra við', b: 'Stöðugra' },
]
/** Tvær manneskjur og tvær leiðir samkenndar á milli þeirra. Blaðran er sjálfsmatið. */
export function Samkennd(e: Senueigindi) {
  const a = stada(STIG, e, 1), sima = useSima(), BL = useMjukt(a.bl, 0.8), BR = useMjukt(a.br, 0.8), LJ = useMjukt(a.lj, 0.8), b = useRef<THREE.Group>(null)
  const m = useMemo(() => ({ g: new THREE.MeshPhysicalMaterial({ color: '#33264a', roughness: 0.75 }), b: new THREE.MeshPhysicalMaterial({ color: '#d89a30', roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.85 }), s: new THREE.MeshPhysicalMaterial({ color: '#5a3a18', roughness: 0.5, transparent: true, opacity: 0 }), l: new THREE.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), v: new THREE.MeshPhysicalMaterial({ color: '#ff6a6a', emissive: '#ff6a6a', emissiveIntensity: 0.6 }) }), [])
  const sprungur = useMemo(() => Array.from({ length: 9 }, (_, i) => { const q = i * 2.4, y = 0.75 - (i / 9) * 1.5, r = Math.sqrt(1 - y * y), n = new THREE.Vector3(r * Math.cos(q), y, r * Math.sin(q)), p = Array.from({ length: 5 }, (_, j) => n.clone().add(new THREE.Vector3(0.16 * (j - 2) * Math.sin(i * 3), 0.16 * (j - 2) * Math.cos(i * 3) + 0.09 * (j % 2), 0.1 * (j - 2) * Math.cos(i))).normalize().multiplyScalar(0.505)); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, false, 'catmullrom', 0), 20, 0.009, 6) }), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (b.current) { b.current.scale.setScalar(BL.current * (1 + 0.03 * Math.sin(t * 1.6))); b.current.position.set(0.04 * Math.sin(t * 0.8) + 0.03 * BR.current * Math.sin(t * 17), 0.05 * Math.sin(t * 1.1), 0) } m.s.opacity = BR.current; m.l.opacity = 0.1 * LJ.current; m.v.emissiveIntensity = 0.45 + 0.35 * Math.sin(t * 4) })
  return <Svid>
    <Heili p={[-2.8, 1.55, 0]} s={1.7} ljos={{ ennisblad: ['#8fc0ff', a.sk], hvirfilblad: ['#8fc0ff', a.sk * 0.6], djupkjarnar: ['#ff7a8a', a.fi], mandla: ['#ff7a8a', a.fi] }} merki={[{ p: [0.15, 7.5, 0.6], t: 'Skilur', hlid: -70 }, { p: [0.42, 7.1, 0.15], t: a.fi < 0.1 ? 'Finnur lítið' : 'Finnur til', hlid: 95, f: a.fi < 0.1 ? 'fremst' : 'daufur' }]} />
    <group position={[0.75, -1.3, 0]}>
      <mesh material={m.g} position={[0, -1.72, 0]} raycast={ekki}><cylinderGeometry args={[3.5, 3.55, 0.1, 100]} /></mesh>
      <Manneskja p={[-1.75, -0.05, 0]} s={0.17} snun={[0, 0.9, 0]} litur="#d8b8a4" stelling={(t) => ({ armarF: a.fi > 0.5 ? 0.7 + 0.1 * Math.sin(t * 2) : a.lj ? 0.4 : 0.1, armarU: a.lj ? 1.3 + 0.3 * Math.sin(t * 3) : a.bl > 1 ? 0.35 : 0.06, hofud: a.bl > 1 ? -0.2 : 0 })} />
      <mesh material={m.l} position={[-1.75, 1, 0]} raycast={ekki} renderOrder={6}><cylinderGeometry args={[0.15, 0.95, 5.2, 60, 1, true]} /></mesh>
      <group position={[-1.75, 2.25, 0]}><group ref={b}><mesh material={m.b} raycast={ekki}><sphereGeometry args={[0.5, 60, 44]} /></mesh>{sprungur.map((g, i) => <mesh key={i} geometry={g} material={m.s} raycast={ekki} />)}</group>{!sima && <Merki position={[-1, 0.35, 0]} texti={a.b} flokkur={a.br > 0.9 ? 'fremst' : 'daufur'} />}</group>
      <Manneskja p={[1.75, -0.35, 0]} s={0.155} snun={[0, -0.9, 0]} litur="#a4b0dc" stelling={(t) => ({ armarF: 1.1, hofud: 0.6, titr: 0.15 + 0.1 * Math.sin(t * 3) })} />
      <mesh material={m.v} position={[1.5, 0.05, 0.42]} raycast={ekki}><sphereGeometry args={[0.09, 24, 18]} /></mesh>
      <Braut l={{ k: [[1.4, 0.75, 0.1], [0.6, 1.3, 0.1], [-0.6, 1.3, 0.1], [-1.45, 0.95, 0.1]], litur: '#8fc0ff', magn: a.sk, n: 90, dreif: 0.07, hradi: 0.25 }} i={1} r={0.045} rorR={0.014} />
      <Braut l={{ k: [[1.4, 0.1, 0.3], [0.6, 0.35, 0.3], [-0.6, 0.35, 0.3], [-1.45, 0.2, 0.3]], litur: '#ff7a8a', magn: a.fi, n: 90, dreif: 0.07, hradi: 0.25 }} i={2} r={0.05} rorR={0.014} />
      <Merki position={[0, 1.58, 0.1]} texti="Skilningur" flokkur="daufur" /><Merki position={[0, -0.05, 0.3]} texti="Tilfinning" flokkur="daufur" />
      <Merki position={[1.9, 1.7, 0]} texti={a.t} flokkur={a.fi < 0.35 || a.lj ? 'fremst' : ''} />
    </group>
  </Svid>
}

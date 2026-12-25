import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Agnir } from '../../svid/Agnir'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { ekki, Grunnlina, Heili, lysa, Manneskja, stada, Svid, useSima } from './sameiginlegt/Heilanet'

/** otti: mandla, fram: framheili, dr: draumakúlan sést, sk: skugginn (0 enginn, 1 ógn, 2 breyttur), nott: staður á svefnritinu, vaki: liggur vakandi. */
const STIG = [
  { otti: 0.05, fram: 0.1, dr: 0.12, sk: 0, nott: [0.06, 0.1], titr: 0, vaki: 0, t: 'Sefur vært', d: '', f: '' },
  { otti: 1, fram: 0.12, dr: 1, sk: 1, nott: [0.91, 0.08], titr: 0.5, vaki: 0, t: 'Draumurinn vekur', d: 'Ógn sem eltir', f: 'fremst' },
  { otti: 0.75, fram: 0.3, dr: 0.45, sk: 1, nott: [0, 0.02], titr: 0, vaki: 1, t: 'Þorir ekki að sofna', d: 'Óttast drauminn', f: 'fremst' },
  { otti: 0.3, fram: 0.9, dr: 1, sk: 2, nott: [0, 0.01], titr: 0, vaki: 1, t: 'Æfir nýjan endi í vöku', d: 'Nýr endir', f: '' },
  { otti: 0.12, fram: 0.4, dr: 0.8, sk: 2, nott: [0.91, 0.08], titr: 0, vaki: 0, t: 'Sefur til morguns', d: 'Friðsælli draumur', f: '' },
]
/** Svefnlotur: [byrjun, lengd draumsvefns] sem hluti af nóttinni. Þær koma á um 90 mínútna fresti og lengjast. */
const REM = [[0.17, 0.02], [0.36, 0.04], [0.55, 0.06], [0.73, 0.085], [0.91, 0.09]], X0 = -4.3, BR = 4.1
/** Sofandi manneskja, draumurinn í kúlu fyrir ofan og nóttin sem svefnrit. */
export function Draumurinn(e: Senueigindi) {
  const a = stada(STIG, e, 1), sima = useSima(), K = useMjukt(a.dr, 1), OG = useMjukt(a.sk === 1 ? 1 : 0, 1.2), kula = useRef<THREE.Group>(null), nal = useRef<THREE.Mesh>(null), n = useRef(a.nott[0])
  const g = useMemo(() => ({ dyna: new RoundedBoxGeometry(3.1, 0.26, 1.3, 4, 0.12), koddi: new RoundedBoxGeometry(0.55, 0.2, 0.85, 4, 0.09), d: lysa('#5d6fa8', 0.08), k: lysa('#d4d8ee', 0.08), nal: lysa('#fff0c8', 0.6), bola: new THREE.MeshPhysicalMaterial({ color: '#b9a8ff', emissive: '#7a4a9a', emissiveIntensity: 0.1, transparent: true, opacity: 0.13, roughness: 0.15, clearcoat: 1, depthWrite: false }), jord: lysa('#4a3a68', 0.05) }), [])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime, [b, l] = a.nott; n.current += (b + ((t * 0.09) % 1) * l - n.current) * Math.min(1, dt * 3)
    if (kula.current) kula.current.scale.setScalar(Math.max(0.001, K.current * (1 + 0.025 * Math.sin(t * 1.3) + 0.03 * OG.current * Math.sin(t * 9))))
    g.bola.emissive.set(a.sk === 1 ? '#a02a4a' : a.sk === 2 ? '#c08a3a' : '#7a4a9a'); g.bola.emissiveIntensity = 0.1 + 0.12 * OG.current; if (nal.current) nal.current.position.x = X0 + BR * n.current
  })
  return <Svid>
    <Heili p={[-2.35, 1.35, 0]} s={1.95} blik={a.otti > 0.7 ? 1 : 0.2} ljos={{ mandla: ['#ff6a6a', a.otti], ennisblad: ['#ffd27a', a.fram * 0.7], bru: ['#ff9ad0', a.nott[0] > 0.5 ? 0.7 : 0.05] }}
      leidir={[{ k: [[0.15, 7.35, 0.55], [0.2, 7.08, 0.4], [0.25, 6.87, 0.1]], litur: '#ffd27a', magn: a.fram, n: 34 }]}
      merki={[{ p: [0.25, 6.87, 0.1], t: a.otti > 0.7 ? 'Mandlan ofvirk' : 'Mandla', hlid: sima ? -30 : -100, f: a.otti > 0.7 ? 'fremst' : 'daufur', sima: a.otti > 0.7 }, { p: [0.15, 7.5, 0.6], t: 'Framheili', hlid: 60, f: a.fram > 0.8 ? 'fremst' : 'daufur' }]} />
    <group ref={kula} position={[1.75, 1.2, 0]}>
      <mesh material={g.bola} raycast={ekki} renderOrder={5}><sphereGeometry args={[1.62, 64, 44]} /></mesh>
      <mesh material={g.jord} position={[0, -0.98, 0]} scale={[1.25, 0.12, 0.8]} raycast={ekki}><sphereGeometry args={[1, 40, 24]} /></mesh>
      <Manneskja p={[0.55, -0.02, 0.15]} s={0.093} snun={[0, 1.25, 0]} litur="#e8c8a0" hreyfa={(m, t) => { m.position.y = (a.sk === 1 ? 0.5 : 0.15) * Math.abs(Math.sin(t * (a.sk === 1 ? 7 : 2.6))) }} stelling={(t) => { const h = a.sk === 1 ? 7 : 2.6, v = a.sk === 1 ? 0.85 : 0.4; return { haegri: v * Math.sin(t * h), vinstri: -v * Math.sin(t * h), armarF: 0.5 * v, armarU: 0.15 } }} />
      {a.sk > 0 && <Manneskja key={a.sk} net="stor" p={a.sk === 1 ? [-0.55, 0.32, -0.35] : [-0.35, -0.1, 0.05]} s={a.sk === 1 ? 0.135 : 0.085} snun={[0, 1.25, 0]} litur={a.sk === 1 ? '#1c1230' : '#8fd0b0'} glod={a.sk === 1 ? '#5a1030' : '#000000'} hreyfa={(m, t) => { if (a.sk === 1) m.position.z = 1.2 * Math.sin(t * 1.4) }} stelling={(t) => a.sk === 1 ? { armarF: 1.4 + 0.2 * Math.sin(t * 3), armarU: 0.5, haegri: 0.5 * Math.sin(t * 5), vinstri: -0.5 * Math.sin(t * 5) } : { haegri: 0.4 * Math.sin(t * 2.6 + 0.6), vinstri: -0.4 * Math.sin(t * 2.6 + 0.6), armarF: 0.25 }} />}
      {a.d && <Merki position={[0, 1.8, 0]} texti={a.d} flokkur={a.sk === 1 ? 'fremst' : ''} />}
    </group>
    <Agnir n={3} litur="#b9a8ff" ljos={0.15} gegn={0.35} f={(i, t, o) => { o.position.set(1.05 - 0.12 * i, -1.35 + 0.42 * i, 0.2); o.scale.setScalar(K.current * (0.7 + 0.35 * i) * (1 + 0.08 * Math.sin(t * 2 + i))) }}><sphereGeometry args={[0.14, 24, 18]} /></Agnir>
    <group position={[2.05, -2.05, 0]} rotation={[0.12, -0.2, 0]}>
      <mesh geometry={g.dyna} material={g.d} position={[0, -0.32, 0]} raycast={ekki} /><mesh geometry={g.koddi} material={g.k} position={[-1.2, -0.12, 0]} raycast={ekki} />
      <Manneskja p={[0.1, 0.02, 0]} s={0.172} snun={[-Math.PI / 2, 0, Math.PI / 2]} litur={a.vaki ? '#d8b48c' : '#a9a3cf'} stelling={(t) => ({ titr: a.titr, armarF: a.sk === 1 && !a.vaki ? 0.35 * Math.max(0, Math.sin(t * 4)) : 0.05, hofud: a.titr * 0.3 * Math.sin(t * 5) })} />
    </group>
    <Agnir n={96} litur="#7f8fe8" ljos={0.15} f={(i, _t, o) => { const u = (i + 0.5) / 96, d = Math.max(0.12, (0.95 - 0.85 * u) * (0.45 + 0.55 * Math.abs(Math.sin(u * Math.PI * 5.3)))); if (REM.some(([b, l]) => u >= b && u < b + l)) return false; o.position.set(X0 + BR * u, -2.6 + d / 2, 0); o.scale.set(1, d, 1) }}><boxGeometry args={[(BR / 96) * 0.9, 1, 0.22]} /></Agnir>
    {REM.map(([b, l], i) => <mesh key={i} position={[X0 + BR * (b + l / 2), -2, 0.02]} raycast={ekki}><boxGeometry args={[BR * l, 1.2, 0.26]} /><meshPhysicalMaterial color="#e07ab4" emissive="#e07ab4" emissiveIntensity={0.18} roughness={0.4} clearcoat={0.5} /></mesh>)}
    <Grunnlina x={[X0, X0 + BR]} y={-2.62} />
    <mesh ref={nal} position={[X0, -1.95, 0.2]} material={g.nal} raycast={ekki}><capsuleGeometry args={[0.03, 1.45, 8, 16]} /></mesh>
    <Merki position={[X0 + 0.45, -2.88, 0]} texti="Kvöld" flokkur="daufur" /><Merki position={[X0 + BR - 0.5, -2.88, 0]} texti="Undir morgun" flokkur="daufur" /><Merki position={[X0 + BR * 0.77, -1.12, 0]} texti="Draumsvefn" flokkur={a.nott[0] > 0.5 ? 'fremst' : 'daufur'} />
    <Merki position={[2.2, -2.85, 0.4]} texti={a.t} flokkur={a.f} />
  </Svid>
}

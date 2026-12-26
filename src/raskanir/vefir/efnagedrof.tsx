import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBox } from '@react-three/drei'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { ekki, Ferill, Grunnlina, Heili, kurva, lysa, stada, Svid, toppur, useSima, type P3 } from './sameiginlegt/Heilanet'

const smatt = (u: number) => 0.12 + 0.1 * toppur(u, 0.3, 0.02) + 0.07 * toppur(u, 0.74, 0.02)
/** vit: hve margir þræðir liggja að hlutum sem skipta ekki máli. net: þræðir milli hlutanna sjálfra. dop: dópamín. folk: sýna fjóra í stað götunnar. */
const STIG = [
  { vit: 0, net: 0, dop: 0.25, folk: false, t: 'Síminn hringir, hitt má bíða', d: 'Dópamín', f: smatt },
  { vit: 0.35, net: 0, dop: 0.75, folk: false, t: 'Fleira grípur athyglina', d: 'Víman eykur dópamín', f: (u: number) => 0.12 + 0.5 * toppur(u, 0.35, 0.09) },
  { vit: 0.55, net: 0.15, dop: 0.85, folk: false, t: 'Hlutir fara að virðast mikilvægir', d: 'Sama magn, meira svar', f: (u: number) => 0.12 + [0.3, 0.41, 0.53, 0.66, 0.8].reduce((s, h, i) => s + h * toppur(u, 0.12 + i * 0.19, 0.035), 0) },
  { vit: 1, net: 1, dop: 1, folk: false, t: 'Allt virðist tengjast', d: 'Of sterk boð', f: (u: number) => 0.76 + 0.12 * Math.sin(u * 37) + 0.06 * Math.sin(u * 91) },
  { vit: 0.18, net: 0, dop: 0.4, folk: false, t: 'Þræðirnir slakna', d: 'Boðin róast', f: (u: number) => 0.13 + 0.75 * Math.exp(-u * 4.2) + 0.04 * Math.sin(u * 40) * Math.exp(-u * 3) },
  { vit: 0, net: 0, dop: 0.3, folk: true, t: 'Einn af hverjum fjórum', d: 'Dópamín', f: smatt },
]
const GOLF = -1.45, MIDJA: P3 = [2.05, 0.42, 0.62]
/** Hvar þræðirnir festast. Sá fyrsti er síminn, sem skiptir máli. */
const HLUTIR: P3[] = [[0.95, -0.62, 1.05], [0.2, 1.42, -0.5], [3.35, -0.95, -0.72], [3.95, 0.35, 0.35], [1.75, 0.95, -1.62], [2.72, 1.72, -1.6]]
const MILLI: [number, number][] = [[1, 4], [4, 5], [5, 3], [3, 2], [2, 4], [1, 5], [0, 1]]
const bogi = (a: P3, b: P3, h: number) => kurva([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + h, (a[2] + b[2]) / 2 + 0.25], b])
const BRAUT: P3[] = [[0.04, 6.72, -0.12], [0.08, 6.85, 0.05], [0.12, 6.92, 0.3]]

const hus = lysa('#54486a', 0.03), staur = lysa('#3f4a63', 0.03), lakk = lysa('#7a6a9a', 0.04), dekk = lysa('#241c2c', 0.02), rud = lysa('#2f3d5c', 0.08), vidur = lysa('#7d5a48', 0.04), jord = lysa('#3a3048', 0.03)
const YFIRB = (() => { const s = new THREE.Shape(); s.moveTo(-0.95, 0.18); s.lineTo(-0.95, 0.42); s.quadraticCurveTo(-0.93, 0.5, -0.8, 0.52); s.lineTo(-0.52, 0.55); s.quadraticCurveTo(-0.34, 0.86, -0.18, 0.87); s.lineTo(0.3, 0.87); s.quadraticCurveTo(0.44, 0.86, 0.6, 0.56); s.lineTo(0.84, 0.51); s.quadraticCurveTo(0.96, 0.48, 0.96, 0.36); s.lineTo(0.96, 0.18); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.62, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 5, curveSegments: 20 }).translate(0, 0, -0.31) })()
const GLUGGI = (() => { const s = new THREE.Shape(); s.moveTo(-0.44, 0.57); s.quadraticCurveTo(-0.3, 0.81, -0.17, 0.81); s.lineTo(0.28, 0.81); s.quadraticCurveTo(0.38, 0.8, 0.51, 0.57); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.76, bevelEnabled: false, curveSegments: 16 }).translate(0, 0, -0.38) })()

function Thradur({ a, b, h, m, litur, i }: { a: P3; b: P3; h: number; m: number; litur: string; i: number }) {
  const k = useMemo(() => bogi(a, b, h), [a, b, h]), g = useMemo(() => new THREE.TubeGeometry(k, 48, 0.014, 10), [k]), M = useMjukt(m, 0.8), v = useMemo(() => new THREE.Vector3(), [])
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: litur, emissive: litur, emissiveIntensity: 0.35, transparent: true, opacity: 0, roughness: 0.4, depthWrite: false }), [litur]), net = useRef<THREE.Mesh>(null)
  useFrame(() => { e.opacity = 0.75 * M.current; if (net.current) net.current.visible = M.current > 0.02 })
  return <><mesh ref={net} geometry={g} material={e} raycast={ekki} />
    <Agnir n={9} r={0.032} litur={litur} ljos={0.4} f={(j, t, o) => { if (M.current < 0.12) return false; const u = (j / 9 + t * 0.16 + i * 0.13) % 1; k.getPoint(u, v); o.position.copy(v); o.scale.setScalar(Math.sin(Math.PI * u) * M.current) }} /></>
}

/** Götumynd þar sem þræðir sýna hvað virðist skipta máli. Dópamín er merkið um að eitthvað sé mikilvægt og í geðrofi liggur þráður að öllu. */
export function Thraedir(e: Senueigindi) {
  const a = stada(STIG, e, 3), sima = useSima(), V = useMjukt(a.vit, 0.8), T = useRef(0)
  const l = useMemo(() => ({ simi: lysa('#7fc4ff', 0.5), ljos: lysa('#ffe2a8', 0.2), glug: lysa('#ffd9a0', 0.15), luktir: lysa('#fff0d0', 0.15) }), [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const t = T.current, p = V.current * (0.35 + 0.2 * Math.sin(t * 5)); l.simi.emissiveIntensity = 0.35 + 0.3 * Math.max(0, Math.sin(t * 6)) * (1 - V.current); l.ljos.emissiveIntensity = 0.2 + p; l.glug.emissiveIntensity = 0.12 + p; l.luktir.emissiveIntensity = 0.12 + p })
  const styrkur = (i: number) => (a.folk ? 0 : i === 0 ? 1 - 0.55 * a.vit : THREE.MathUtils.clamp(a.vit * 5 - (i - 1), 0, 1))
  return <Svid>
    <Heili p={[-2.15, 1.75, 0]} s={1.9} ljos={{ djupkjarnar: ['#ffd24a', a.dop], midheili: ['#ffd24a', a.dop * 0.8], ennisblad: ['#6fb8ff', 1 - a.dop * 0.75] }} leidir={[{ k: BRAUT, litur: '#ffd24a', magn: a.dop, n: 90, hradi: 0.15 + 0.45 * a.dop }]}
      merki={[{ p: BRAUT[2], t: a.d, hlid: sima ? -40 : -90, f: a.dop > 0.7 ? 'fremst' : 'daufur', sima: true }]} />
    <mesh material={jord} position={[2.1, GOLF - 0.06, -0.3]} scale={[1.2, 1, 1]} raycast={ekki}><cylinderGeometry args={[2.1, 2.16, 0.12, 80]} /></mesh>
    <group visible={!a.folk}>
      <RoundedBox args={[2.3, 2.75, 0.7]} radius={0.05} smoothness={4} position={[2.1, GOLF + 1.375, -1.95]} material={hus} raycast={ekki} />
      {[[1.75, 0.95], [2.72, 1.72 - 0.82], [1.75, -0.25]].map(([x, y], i) => <RoundedBox key={i} args={[0.5, 0.6, 0.06]} radius={0.02} position={[x, y, -1.59]} material={i ? rud : l.glug} raycast={ekki} />)}
      <mesh material={staur} position={[0.2, GOLF + 1.45, -0.5]} raycast={ekki}><cylinderGeometry args={[0.035, 0.06, 2.9, 24]} /></mesh><mesh material={staur} position={[0.2, 1.62, -0.5]} raycast={ekki}><coneGeometry args={[0.24, 0.2, 40]} /></mesh><mesh material={l.ljos} position={[0.2, 1.46, -0.5]} raycast={ekki}><sphereGeometry args={[0.14, 32, 24]} /></mesh>
      <group position={[3.35, GOLF - 0.02, -0.95]} scale={0.98}><mesh geometry={YFIRB} material={lakk} raycast={ekki} /><mesh geometry={GLUGGI} material={rud} raycast={ekki} />
        {[-0.56, 0.58].map((x) => [-0.3, 0.3].map((z) => <mesh key={`${x}${z}`} material={dekk} position={[x, 0.2, z]} rotation={[Math.PI / 2, 0, 0]} raycast={ekki}><cylinderGeometry args={[0.18, 0.18, 0.2, 36]} /></mesh>))}
        <mesh material={l.luktir} position={[-0.97, 0.4, 0.2]} raycast={ekki}><sphereGeometry args={[0.075, 24, 18]} /></mesh></group>
      <mesh material={vidur} position={[0.95, -0.72, 1.05]} raycast={ekki}><cylinderGeometry args={[0.3, 0.3, 0.05, 48]} /></mesh><mesh material={vidur} position={[0.95, -1.08, 1.05]} raycast={ekki}><cylinderGeometry args={[0.035, 0.05, 0.7, 20]} /></mesh>
      <group position={[0.95, -0.67, 1.05]} rotation={[-0.9, 0.3, 0]}><RoundedBox args={[0.19, 0.36, 0.03]} radius={0.014} material={dekk} raycast={ekki} /><RoundedBox args={[0.165, 0.32, 0.01]} radius={0.004} position={[0, 0, 0.018]} material={l.simi} raycast={ekki} /></group>
      <Barn fullord s={0.98} p={[2.05, GOLF, 0.6]} snun={[0, -0.25, 0]} bolur="#4a8fb8" stelling={(t) => (a.net > 0.5 ? { hofud: 0.08 * Math.sin(t * 6), armarF: 0.7 + 0.1 * Math.sin(t * 7), armarU: 0.25 } : { hofud: 0.12, armarF: 0.12 + 0.05 * Math.sin(t) })} hreyfa={(q, t) => { q.rotation.y = a.net > 0.5 ? 0.9 * Math.sin(t * 1.9) : -0.25 }} />
      <Barn fullord s={0.92} p={[3.95, GOLF, 0.35]} snun={[0, 0.9, 0]} bolur="#8a7a6a" buxur="#4a4454" har="#7a5a3a" stelling={(t) => ({ vinstri: 0.25 * Math.sin(t * 2), haegri: -0.25 * Math.sin(t * 2), armarF: 0.2 * Math.sin(t * 2) })} />
    </group>
    {HLUTIR.map((h, i) => <Thradur key={i} i={i} a={MIDJA} b={h} h={0.35} m={styrkur(i)} litur={i ? '#ff6a7a' : '#7fc4ff'} />)}
    {MILLI.map(([p, q], i) => <Thradur key={`m${i}`} i={i} a={HLUTIR[p]} b={HLUTIR[q]} h={0.5 + 0.15 * slembi(i, 1)} m={a.net > 0.5 ? 0.6 : 0} litur="#ff9aa6" />)}
    {a.folk && [0.55, 1.6, 2.65, 3.7].map((x, i) => <Barn key={i} fullord s={0.98} p={[x, GOLF, 0.2 + 0.25 * (i % 2)]} snun={[0, 0.1 - 0.12 * i, 0]} bolur={i === 2 ? '#ff6a7a' : '#5f7f9c'} har={['#5a3a28', '#2e2228', '#8a6238', '#4a3028'][i]} stelling={(t) => ({ armarF: 0.1 * Math.sin(t * 1.2 + i), hofud: 0.05 * Math.sin(t * 0.9 + i * 2) })} />)}
    <Merki position={[2.1, 2.15, 0.2]} texti={a.t} flokkur={a.vit > 0.5 || a.folk ? 'fremst' : ''} />
    <Ferill y={-3.15} h={1.2} lit="#ffd24a" f={a.f} kula="#fff0c8" lota={12} n={220} r={0.045} /><Grunnlina y={-3.15} />{!sima && <Merki position={[-4.1, -1.75, 0.2]} texti="Dópamín" flokkur="daufur" />}
  </Svid>
}

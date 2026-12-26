import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { ekki, Heili, Hjarta, lysa, stada, Svid, useSima, type P3 } from './sameiginlegt/Heilanet'

/** g: GABA-kúlur, a: áfengi, b: bensódíazepín, l: glútamat. org: hve ofvirkur heilinn er, tho: þoka, pu: púls. */
const STIG = [
  { g: 4, a: 0, b: 0, l: 4, org: 0.15, sam: 0, tho: 0, pu: 1.05, m: 'Jafnvægi', h: 'Rólegur púls' },
  { g: 2, a: 4, b: 0, l: 6, org: 0.15, sam: 0, tho: 0, pu: 1.05, m: 'Áfengið heldur voginni jafnri', h: 'Rólegur púls' },
  { g: 2, a: 0, b: 0, l: 6, org: 0.6, sam: 0, tho: 0, pu: 1.9, m: 'Áfengið er farið', h: 'Hraður púls' },
  { g: 2, a: 0, b: 0, l: 7, org: 0.95, sam: 1, tho: 0, pu: 2.2, m: 'Margar frumur kveikja í einu', h: 'Hraður púls' },
  { g: 1, a: 0, b: 0, l: 7, org: 0.9, sam: 0, tho: 1, pu: 2.4, m: 'Örvunin ræður öllu', h: 'Mjög hraður púls' },
  { g: 4, a: 0, b: 0, l: 4, org: 0.2, sam: 0, tho: 0, pu: 1.1, m: 'Heilinn jafnar sig', h: 'Rólegur púls' },
  { g: 2, a: 0, b: 4, l: 6, org: 0.25, sam: 0, tho: 0, pu: 1.2, m: 'Lyfið kemur í stað áfengisins', h: 'Hægari púls' },
]
/** Hrúga af kúlum í skál: sex neðst, þrjár ofan á þeim. */
const HRUGA: P3[] = [...Array.from({ length: 6 }, (_, i): P3 => [0.4 * Math.cos(i * 1.047), 0.33, 0.4 * Math.sin(i * 1.047)]), ...Array.from({ length: 3 }, (_, i): P3 => [0.23 * Math.cos(i * 2.094 + 0.5), 0.66, 0.23 * Math.sin(i * 2.094 + 0.5)])]
const SKAL = [[0, 0], [0.3, 0.01], [0.55, 0.1], [0.72, 0.28], [0.76, 0.28], [0.58, 0.05], [0.3, -0.05], [0, -0.06]].map(([x, y]) => new THREE.Vector2(x, y)), B = 2.15

/** Kúlur sem falla ofan í skálina eða gufa upp úr henni. fra er fyrsta sætið í hrúgunni. */
function Lod({ n, fra, litur, gufar = false }: { n: number; fra: number; litur: string; gufar?: boolean }) {
  const e = useMemo(() => lysa(litur, 0.22), [litur]), r = useRef<(THREE.Mesh | null)[]>([]), K = useRef(new Float32Array(9)), T = useRef(0)
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); T.current += d; r.current.forEach((m, i) => { if (!m) return; const inni = i < n, k = (K.current[i] += ((inni ? 1 : 0) - K.current[i]) * Math.min(1, d * (2.6 - 0.18 * i))), q = HRUGA[(fra + i) % 9]; m.visible = k > 0.02; m.position.set(q[0], q[1] + (1 - k) * (gufar || !inni ? 1.5 : 1.1), q[2]); m.scale.setScalar(gufar ? k : Math.min(1, k * 1.4)) }) })
  return <>{Array.from({ length: 9 }, (_, i) => <mesh key={i} ref={(m) => { r.current[i] = m }} material={e} visible={false} raycast={ekki}><sphereGeometry args={[0.2, 32, 24]} /></mesh>)}</>
}

/** Heilinn, hjartað og vogin á milli róandi og örvandi boða. */
export function Vogin(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), O = useMjukt(a.org, 1.1), S = useMjukt(a.sam, 1), TH = useMjukt(a.tho, 0.9), as = useRef<THREE.Group>(null), vi = useRef<THREE.Group>(null), ha = useRef<THREE.Group>(null), z = useRef(0), T = useRef(0)
  const efni = useMemo(() => ({ as: lysa('#d8cfe8', 0.05), f: lysa('#6a5a7a', 0.05), v: new THREE.MeshPhysicalMaterial({ color: '#3a5a66', roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide }), h: new THREE.MeshPhysicalMaterial({ color: '#6a3a48', roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide }) }), [])
  const skal = useMemo(() => new THREE.LatheGeometry(SKAL, 56), []), halli = THREE.MathUtils.clamp((a.l - a.g - a.a - a.b) / 6, -1, 1)
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; z.current += (-0.27 * halli + 0.012 * O.current * Math.sin(T.current * 9) - z.current) * Math.min(1, d * 2.4)
    if (as.current) as.current.rotation.z = z.current; const c = Math.cos(z.current) * B, s = Math.sin(z.current) * B
    vi.current?.position.set(-c, -s - 1.12, 0); ha.current?.position.set(c, s - 1.12, 0)
  })
  const l = (k: number) => ['#ff7a5c', a.org * k] as [string, number]
  return <Svid>
    <Heili p={[-0.75, 1.85, 0]} s={2.15} blik={a.sam ? 0.5 : 0.3} ljos={{ ennisblad: l(0.7), hreyfiborkur: l(0.8), skynborkur: l(0.7), hvirfilblad: l(0.7), gagnaugablad: l(0.6), hnakkablad: l(0.75), stuka: l(0.8) }}
      merki={a.tho ? [{ p: [0.2, 7.45, 0.6], t: 'Óráð', hlid: sima ? 40 : -70, f: 'fremst', sima: true }] : a.sam ? [{ p: [0.2, 7.55, 0.1], t: 'Krampi', hlid: sima ? 40 : -70, f: 'fremst', sima: true }] : []}>
      {/* Boð í berkinum. Í krampa fara þau öll af stað í sama takti, hægt og mjúkt. */}
      <Agnir n={130} litur="#ffcf9a" ljos={0.7} r={0.017} f={(i, t, o) => { if (slembi(i, 1) > 0.12 + 0.88 * O.current) return false; const w = slembi(i, 2) * 6.28, v = Math.acos(1 - 1.5 * slembi(i, 3)), takt = 0.5 + 0.5 * Math.sin(t * (3 + 2 * O.current * (1 - S.current)) + slembi(i, 4) * 6.28 * (1 - S.current)); o.position.set(0.5 * Math.sin(v) * Math.cos(w), 7.08 + 0.52 * Math.cos(v), -0.08 + 0.72 * Math.sin(v) * Math.sin(w)); o.scale.setScalar(0.25 + 1.1 * takt) }} />
    </Heili>
    <Agnir n={40} litur="#b4aacb" ljos={0.22} gegn={0.07} f={(i, t, o) => { const k = slembi(i, 1) * 6.28 + t * (0.05 + 0.06 * slembi(i, 2)), v = TH.current * (0.75 + 0.25 * Math.sin(t * 0.5 + i)); if (v < 0.02) return false; o.position.set(-0.75 + Math.cos(k) * (0.5 + 1.4 * slembi(i, 3)), 1.9 + (slembi(i, 4) - 0.5) * 2 + 0.1 * Math.sin(t * 0.6 + i), 0.5 + Math.sin(k) * 1.1); o.scale.set(1.4 * v, 0.8 * v, v) }}><sphereGeometry args={[0.58, 24, 18]} /></Agnir>
    <Hjarta p={[2.35, 1.75, 0]} s={1.15} pu={a.pu} merki={a.h} />
    <group position={[0, -0.75, 0.3]}>
      <mesh position={[0, -1.08, 0]} material={efni.f} raycast={ekki}><cylinderGeometry args={[0.07, 0.1, 2.1, 28]} /></mesh><mesh position={[0, -2.15, 0]} material={efni.f} raycast={ekki}><cylinderGeometry args={[0.55, 0.72, 0.16, 48]} /></mesh><mesh material={efni.as} raycast={ekki}><sphereGeometry args={[0.15, 28, 20]} /></mesh>
      <group ref={as}><mesh rotation={[0, 0, Math.PI / 2]} material={efni.as} raycast={ekki}><capsuleGeometry args={[0.055, B * 2, 10, 24]} /></mesh></group>
      {([[vi, efni.v], [ha, efni.h]] as const).map(([r, m], i) => <group key={i} ref={r}>
        <mesh geometry={skal} material={m} raycast={ekki} />
        {[0, 1, 2].map((q) => { const w = q * 2.094 + 0.52, x = 0.74 * Math.cos(w), y = 0.74 * Math.sin(w), L = Math.hypot(0.74, 0.84); return <mesh key={q} position={[x / 2, 0.7, y / 2]} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-x, 0.84, -y).normalize())} material={efni.as} raycast={ekki}><cylinderGeometry args={[0.012, 0.012, L, 8]} /></mesh> })}
        {i ? <Lod n={a.l} fra={0} litur="#ff7a5c" /> : <><Lod n={a.g} fra={0} litur="#7fd0a8" /><Lod n={a.a} fra={a.g} litur="#ffd27a" gufar /><Lod n={a.b} fra={a.g} litur="#8fb6ff" /></>}
        <Merki position={[0, -0.38, 0]} texti={i ? 'Örvar' : 'Róar'} />
      </group>)}
      <Merki position={[0, 0.42, 0]} texti={a.m} flokkur={a.org > 0.5 ? 'fremst' : ''} />
    </group>
  </Svid>
}

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { ekki, kurva, lysa, stada, Svid, toppur, useSima, type P3 } from './sameiginlegt/Heilanet'
import { Slanga } from './sameiginlegt/Slanga'

/** matur, is og mold: hve mikið er af hverju. upp: jórtur, spenna: kviðvöðvar, jarn: rauð blóðkorn, bly: eitur, stifla, ondun: þindin. */
const STIG = [
  { matur: 1, is: 0, mold: 0, upp: 0, spenna: 0, jarn: 1, bly: 0, stifla: 0, ondun: 0, t: 'Matur fer niður', f: '' },
  { matur: 0.12, is: 1, mold: 1, upp: 0, spenna: 0, jarn: 0.32, bly: 0, stifla: 0, ondun: 0, t: 'Ís, mold og krít', f: 'fremst' },
  { matur: 0.1, is: 0, mold: 1, upp: 0, spenna: 0, jarn: 0.32, bly: 1, stifla: 1, ondun: 0, t: 'Eitrun eða stífla', f: 'fremst' },
  { matur: 1, is: 0, mold: 0, upp: 1, spenna: 1, jarn: 0.85, bly: 0, stifla: 0, ondun: 0, t: 'Matur kemur aftur upp', f: 'fremst' },
  { matur: 1, is: 0, mold: 0, upp: 0, spenna: 0, jarn: 0.95, bly: 0, stifla: 0, ondun: 1, t: 'Maturinn helst niðri', f: '' },
]
const VEL: P3[] = [[-0.35, 3.05, 0], [-0.35, 2.1, 0], [-0.25, 1.35, 0], [0.25, 0.92, 0]], MAGI: P3[] = [[1.15, 1.75, 0], [1.2, 1, 0], [1.05, 0.1, 0], [0.45, -0.75, 0], [-0.6, -1.02, 0], [-1.45, -0.85, 0], [-2.15, -1.15, 0]]
const maga = (u: number) => u < 0.1 ? 0.95 * Math.sqrt(Math.max(0, 1 - ((0.1 - u) / 0.1) ** 2)) : u < 0.78 ? 0.95 - 0.42 * ((u - 0.1) / 0.68) ** 1.5 : u < 0.86 ? 0.53 - 0.36 * ((u - 0.78) / 0.08) : 0.17 + 0.16 * Math.min(1, (u - 0.86) / 0.08)
/** Magi og vélinda þar sem sést hvað fer niður og hvað kemur upp. Neðst er æð með rauðum blóðkornum. */
export function Maginn(e: Senueigindi) {
  const a = stada(STIG, e, 1), sima = useSima(), M = useMjukt(a.matur, 1), IS = useMjukt(a.is, 1), MO = useMjukt(a.mold, 1), U = useMjukt(a.upp, 1.4), S = useMjukt(a.spenna, 1.4), J = useMjukt(a.jarn, 0.8), B = useMjukt(a.bly, 1), ST = useMjukt(a.stifla, 1), O = useMjukt(a.ondun, 1.2), T = useRef(0)
  const m = useMemo(() => ({ vel: kurva(VEL), magi: kurva(MAGI), v: new THREE.Vector3(), is: new RoundedBoxGeometry(0.24, 0.24, 0.24, 3, 0.05), vodvi: new RoundedBoxGeometry(0.28, 0.62, 0.7, 4, 0.12), ve: lysa('#b0483e', 0.08), hr: lysa('#d0705e', 0.1), thind: new THREE.MeshPhysicalMaterial({ color: '#6fb890', emissive: '#6fb890', emissiveIntensity: 0.05, transparent: true, opacity: 0.4, roughness: 0.45, clearcoat: 0.4, side: THREE.DoubleSide, depthWrite: false }), rv: [new THREE.Color('#c9808a'), new THREE.Color('#c8303a')] }), [])
  const kv = useRef<(THREE.Mesh | null)[]>([]), hr = useRef<THREE.Mesh>(null), th = useRef<THREE.Mesh>(null), kreista = () => S.current * Math.max(0, Math.sin(T.current * 1.7)) ** 2
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const k = kreista(); kv.current.forEach((q, i) => { if (q) { q.position.x = i < 4 ? -2.75 + 0.38 * k : 2.55 - 0.3 * k; q.scale.set(1 + 0.35 * k, 1, 1) } }); m.ve.emissiveIntensity = 0.06 + 0.4 * k
    if (hr.current) hr.current.scale.setScalar(1 + 0.55 * k); if (th.current) { th.current.position.y = 1.45 - 0.24 * O.current * (0.5 + 0.5 * Math.sin(T.current * 1.1)); m.thind.opacity = 0.1 + 0.28 * O.current }
  })
  /** Ein ögn: fer niður vélindað, velkist í maganum og fer áfram. Í jórtri fer hluti hennar til baka upp. */
  const ferd = (i: number, o: THREE.Object3D, k: number, f: number, afram = 1) => {
    const t = T.current, u = (slembi(i, 11 + k) + t * 0.055) % 1
    if (u < 0.2) { m.vel.getPointAt(u / 0.2, m.v); o.position.copy(m.v); o.position.x += (slembi(i, 3 + k) - 0.5) * 0.12 }
    else {
      const q = (u - 0.2) / 0.8, s = afram ? 0.16 + 0.8 * q ** 1.6 : 0.2 + 0.5 * slembi(i, 9 + k); m.magi.getPointAt(Math.min(0.995, s), m.v); const r = Math.max(0.05, maga(s) - 0.17) * 0.8, h = slembi(i, 4 + k) * 6.28 + t * 0.5
      o.position.set(m.v.x + Math.cos(h) * r * slembi(i, 5 + k), m.v.y + Math.sin(h) * r * 0.8 * slembi(i, 6 + k), m.v.z + (slembi(i, 7 + k) - 0.5) * r)
      const upp = kreista() * U.current; if (upp > 0.02 && slembi(i, 8 + k) < 0.42) { m.vel.getPointAt(Math.max(0, 1 - upp * (0.55 + 0.45 * slembi(i, 12 + k))), m.v); o.position.lerp(m.v, Math.min(1, upp * 2.2)) }
    }
    o.rotation.set(i + t * 0.4, i * 2, 0); o.scale.setScalar(f * Math.min(1, u * 14, (1 - u) * 12))
  }
  return <Svid y={0.15}>
    <Slanga k={VEL} litur="#d98a94" gegn={0.24} n={44} vidd={(u, t) => 0.17 + 0.05 * toppur(u, S.current > 0.3 ? 1 - ((t * 0.27) % 1) : (t * 0.4) % 1, 0.12)} />
    <Slanga k={MAGI} litur="#d98a94" gegn={0.2} n={90} vidd={(u, t) => maga(u) * (1 + 0.035 * Math.sin(u * 22 - t * 2.2) - 0.1 * kreista())} />
    <mesh ref={hr} position={[0.18, 0.98, 0]} rotation={[0, 1.15, 0.4]} material={m.hr} raycast={ekki}><torusGeometry args={[0.2, 0.055, 16, 40]} /></mesh>
    <mesh ref={th} position={[0, 1.45, 0]} material={m.thind} raycast={ekki} renderOrder={4} scale={[1, 0.36, 0.55]}><sphereGeometry args={[2.6, 60, 24, 0, Math.PI * 2, 0, Math.PI / 2.4]} /></mesh>
    {Array.from({ length: 8 }, (_, i) => <mesh key={i} ref={(q) => { kv.current[i] = q }} geometry={m.vodvi} material={m.ve} position={[i < 4 ? -2.75 : 2.55, 0.95 - 0.68 * (i % 4), 0]} raycast={ekki} />)}
    <Agnir n={44} litur="#e0a04a" ljos={0.12} f={(i, _t, o) => { if (slembi(i, 1) > M.current) return false; ferd(i, o, 0, 0.75 + 0.4 * slembi(i, 2)) }}><icosahedronGeometry args={[0.11, 2]} /></Agnir>
    <Agnir n={22} litur="#7fae5a" ljos={0.1} f={(i, _t, o) => { if (slembi(i, 1) > M.current) return false; ferd(i, o, 20, 0.8) }}><capsuleGeometry args={[0.05, 0.13, 8, 14]} /></Agnir>
    <Agnir n={13} litur="#a8d8f0" ljos={0.12} gegn={0.72} f={(i, _t, o) => { if (slembi(i, 1) > IS.current) return false; ferd(i, o, 40, 0.95) }}><primitive object={m.is} attach="geometry" /></Agnir>
    <Agnir n={34} litur="#7a5232" ljos={0.05} f={(i, _t, o) => { if (slembi(i, 1) > MO.current) return false; ferd(i, o, 60, 0.7 + 0.6 * slembi(i, 2), 1 - a.stifla) }}><dodecahedronGeometry args={[0.1, 0]} /></Agnir>
    <Agnir n={15} litur="#8d99a8" ljos={0.06} f={(i, _t, o) => { if (slembi(i, 1) > B.current) return false; ferd(i, o, 80, 1) }}><boxGeometry args={[0.2, 0.03, 0.15]} /></Agnir>
    <Agnir n={70} litur="#4a3428" ljos={0.05} f={(i, t, o) => { if (ST.current < 0.03) return false; m.magi.getPointAt(0.72, m.v); const h = slembi(i, 1) * 6.28, p = Math.acos(2 * slembi(i, 2) - 1), r = 0.34 * ST.current; o.position.set(m.v.x + r * Math.sin(p) * Math.cos(h), m.v.y + r * Math.sin(p) * Math.sin(h) + 0.02 * Math.sin(t), m.v.z + r * Math.cos(p)); o.rotation.set(h, p, i); o.scale.setScalar(ST.current) }}><torusGeometry args={[0.15, 0.018, 8, 26, 4.2]} /></Agnir>
    <Slanga k={[[-3.6, -2.3, 0], [0, -2.2, 0], [3.6, -2.3, 0]]} litur="#c04a54" gegn={0.2} n={40} vidd={() => 0.4} />
    <Agnir n={60} litur="#fff" f={(i, t, o) => { if (slembi(i, 1) > J.current) return false; const u = (slembi(i, 2) + t * 0.08) % 1; o.position.set(-3.5 + 7 * u, -2.25 + (slembi(i, 3) - 0.5) * 0.48, (slembi(i, 4) - 0.5) * 0.5); o.rotation.set(1.2 + i, t * 0.7 + i, 0); o.scale.setScalar((0.72 + 0.28 * J.current) * Math.min(1, u * 14, (1 - u) * 14)) }} lita={(_i, c) => { c.lerpColors(m.rv[0], m.rv[1], J.current) }}><torusGeometry args={[0.085, 0.052, 14, 30]} /></Agnir>
    <Merki position={[-2.4, -2.8, 0.2]} texti={a.jarn < 0.5 ? 'Fá og föl blóðkorn' : 'Rauð blóðkorn'} flokkur={a.jarn < 0.5 ? 'fremst' : 'daufur'} />
    <Merki position={[1.9, 0.75, 0.4]} texti="Magi" flokkur="lina daufur" hlid={sima ? 20 : 90} /><Merki position={[-0.35, 2.75, 0]} texti="Vélinda" flokkur="lina daufur" hlid={sima ? -20 : -80} />
    {a.spenna > 0 && <Merki position={[-2.75, -0.1, 0.3]} texti="Kviðvöðvar" flokkur="lina fremst" hlid={sima ? -10 : -50} />}{a.ondun > 0 && <Merki position={[-1.7, 1.9, 0.3]} texti="Þindin" flokkur="lina fremst" hlid={sima ? -20 : -70} />}
    {a.bly > 0 && <Merki position={[-0.5, -1.05, 0.4]} texti="Hárbolti" flokkur="lina" hlid={sima ? -20 : -90} />}
    <Merki position={[1.9, -2.8, 0.2]} texti={a.t} flokkur={a.f} />
  </Svid>
}

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { ekki, Heili, lysa, stada, Svid } from './sameiginlegt/Heilanet'

/** fj: fjarlægð foreldris, vi: viðvörun, te: styrkur tengslanna, ta: hve mikið af orðum kemst út. */
const STIG = [
  { fj: 1.7, vi: 0.05, te: 1, ta: 0.8, fry: 0, t: 'Öruggt', f: 'Foreldri' },
  { fj: 3.1, vi: 0.5, te: 0.7, ta: 0.4, fry: 0.3, t: 'Hvert ertu að fara?', f: 'Kveður' },
  { fj: 5, vi: 1, te: 0.3, ta: 0.1, fry: 0.6, t: 'Ekki fara', f: 'Farið' },
  { fj: 5, vi: 0.85, te: 0.35, ta: 0, fry: 1, t: 'Röddin festist', f: 'Kennari spyr' },
  { fj: 5, vi: 0.15, te: 1, ta: 0.75, fry: 0, t: 'Ég get þetta', f: 'Kemur aftur' },
]
/** Barn og fullorðinn með streng á milli. Strengurinn slitnar ekki en getur orðið þunnur. */
export function Strengurinn(e: Senueigindi) {
  const a = stada(STIG, e, 2), i = STIG.indexOf(a), FJ = useMjukt(a.fj, 0.8), TE = useMjukt(a.te, 0.8), VI = useMjukt(a.vi, 1), TA = useMjukt(a.ta, 1), fo = useRef<THREE.Group>(null), B = -2.6, m = useMemo(() => ({ g: new THREE.MeshPhysicalMaterial({ color: '#33264a', roughness: 0.75, clearcoat: 0.2 }), v: new THREE.MeshPhysicalMaterial({ color: '#ff6a7a', emissive: '#ff6a7a', emissiveIntensity: 0.5, transparent: true, depthWrite: false }), l: lysa('#ff6a7a', 0.4) }), []), v = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime; fo.current?.position.set(B + FJ.current, 0, 0); if (v.current) { const u = (t * 0.7) % 1; v.current.scale.setScalar(0.4 + 0.9 * u); m.v.opacity = VI.current * 0.6 * (1 - u) } })
  return <Svid>
    <Heili p={[0.1, 1.75, -0.3]} s={1.65} ljos={{ mandla: ['#ff6a7a', a.vi], gyrdill: ['#ffd28a', a.te * 0.3], midheili: ['#ff6a7a', a.fry] }} leidir={[{ k: [[0.25, 6.87, 0.1], [0.12, 6.82, 0], [0.04, 6.72, -0.15]], litur: '#ff6a7a', magn: a.fry }]} merki={[{ p: [0.25, 6.87, 0.1], t: a.vi > 0.6 ? 'Viðvörun' : 'Mandla', hlid: -80, f: a.vi > 0.6 ? 'fremst' : 'daufur' }, { p: [0.04, 6.72, -0.15], t: a.fry > 0.5 ? 'Líkaminn frýs' : 'Miðheili', hlid: 80, f: a.fry > 0.8 ? 'fremst' : 'daufur' }]} />
    <mesh position={[0, -3.02, 0]} material={m.g} raycast={ekki}><cylinderGeometry args={[4.6, 4.65, 0.12, 110]} /></mesh>
    <mesh ref={v} position={[B, -1.65, 0.3]} material={m.v} raycast={ekki}><torusGeometry args={[0.95, 0.03, 14, 80]} /></mesh>
    <Barn p={[B, -2.95, 0]} s={1.9} snun={[0, 0.6, 0]} stelling={(t) => (a.fry > 0.8 ? { armarU: 0.02, hofud: 0.35 } : { armarF: i === 1 || i === 2 ? 1.25 + 0.1 * Math.sin(t * 5) : 0.15 + 0.15 * Math.sin(t * 2), haegri: i === 0 || i === 4 ? 0.25 * Math.sin(t * 3) : 0, vinstri: i === 0 || i === 4 ? -0.25 * Math.sin(t * 3) : 0, titr: a.vi > 0.9 ? 0.4 : 0 })} />
    <group ref={fo}><Barn fullord p={[0, -2.95, 0]} s={1.85} snun={[0, i === 2 ? 0.5 : -0.7, 0]} bolur="#8a78c0" buxur="#3d4666" har="#4a3040" stelling={(t) => ({ armarF: 0.12, armarU: i === 1 ? 0.9 + 0.25 * Math.sin(t * 6) : 0.05, haegri: i === 2 ? 0.3 * Math.sin(t * 3.4) : 0, vinstri: i === 2 ? -0.3 * Math.sin(t * 3.4) : 0 })} /><Merki position={[0, 0.65, 0]} texti={a.f} flokkur="daufur" /></group>
    <Agnir n={150} litur="#ffd28a" ljos={0.5} r={0.05} f={(k, t, o) => { const u = k / 149; if (slembi(k, 2) > 0.25 + 0.75 * TE.current) return false; const x1 = B + 0.12, x2 = B + FJ.current - 0.12, s = (0.45 + 0.35 * TE.current) * Math.sin(Math.PI * u) * (0.35 + 0.5 / FJ.current); o.position.set(x1 + (x2 - x1) * u, -1.4 + 0.35 * u - s + 0.03 * Math.sin(t * 4 + u * 14), 0.12); o.scale.setScalar(0.55 + 0.6 * TE.current + 0.25 * Math.sin(t * 3 - u * 12)) }} />
    {/* Orðin sem barnið ætlar að segja: þau komast út eða stöðvast við hálsinn */}
    <Agnir n={34} litur="#8fc0ff" ljos={0.6} f={(k, t, o) => { const u = (slembi(k, 1) + t * 0.3) % 1, ut = slembi(k, 2) < TA.current; if (ut) { o.position.set(B + 0.12 + u * 0.9, -0.95 + u * 0.75 + 0.06 * Math.sin(t * 3 + k), 0.35); o.scale.setScalar(Math.sin(Math.PI * u) * 1.1) } else { if (slembi(k, 5) > VI.current) return false; const q = k * 2.4 + t * 0.8; o.position.set(B + 0.07 * Math.cos(q), -0.99 + 0.05 * Math.sin(q * 1.3), 0.14 + 0.03 * Math.sin(q)); o.scale.setScalar(0.42) } }}><sphereGeometry args={[0.085, 22, 16]} /></Agnir>
    <Merki position={[B, -0.12, 0.3]} texti={a.t} flokkur={a.vi > 0.8 ? 'fremst' : ''} />
  </Svid>
}

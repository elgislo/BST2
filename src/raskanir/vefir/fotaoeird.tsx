import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { ekki, Heili, lysa, stada, Svid, toppur, useFaetur, useSima, type P3 } from './sameiginlegt/Heilanet'

/** o: óþægindi 0 til 1, jarn: hlutfall járns, ganga: fæturnir ganga, kippir: kippast í hvíld. */
const STIG = [
  { o: 0, jarn: 0.45, ganga: 1, kippir: 0, merki: 'Á hreyfingu' },
  { o: 0.45, jarn: 0.45, ganga: 0, kippir: 0.25, merki: 'Skrið og tog' },
  { o: 1, jarn: 0.45, ganga: 0, kippir: 1, merki: 'Óþægindi í hvíld' },
  { o: 0.12, jarn: 0.45, ganga: 1, kippir: 0, merki: 'Hreyfing slær á' },
  { o: 0.15, jarn: 0.95, ganga: 0, kippir: 0.05, merki: 'Rólegri fætur' },
]
const DK: P3 = [0.15, 7.05, 0.1], FR = gull(60)
/** Fætur sem fá ekki frið í hvíld og járnagnir í djúpkjörnum heilans. */
export function Faeturnir(e: Senueigindi) {
  const heilt = e.s === 0 && e.stig === 0 && !('n' in e), a = stada(STIG, e, 2), sima = useSima(), [h, v] = useFaetur(-0.6), O = useMjukt(a.o, 1.2), J = useMjukt(a.jarn, 0.8), G = useMjukt(a.ganga, 1.2), K = useMjukt(a.kippir, 1.2), rh = useRef<THREE.Group>(null), rv = useRef<THREE.Group>(null), T = useRef(0)
  const teppi = useMemo(() => new RoundedBoxGeometry(1.5, 1.8, 3.1, 8, 0.5), []), tefni = useMemo(() => lysa('#4a5a96', 0.08), [])
  const efni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8a08c', emissive: '#ff7a3a', emissiveIntensity: 0, roughness: 0.55, clearcoat: 0.3 }), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current; efni.emissiveIntensity = 0.6 * O.current * (0.7 + 0.3 * Math.sin(t * 3))
    ;[rh, rv].forEach((r, i) => { if (!r.current) return; const q = (t * 0.55 + i * 0.5) % 1, k = K.current * (toppur(q, 0.2, 0.06) + 0.6 * toppur(q, 0.42, 0.05)); r.current.rotation.x = -(0.28 * G.current * Math.max(0, Math.sin(t * 3.4 + i * Math.PI)) + 0.2 * k); r.current.rotation.z = 0.05 * O.current * Math.sin(t * 6 + i * 2) })
  })
  const skrid = (i: number, _t: number, o: THREE.Object3D) => { if (slembi(i, 4) > O.current) return false; const hl = i % 2 ? 1 : -1, u = (slembi(i, 1) + T.current * 0.05 * (i % 3 ? 1 : -1) + 9) % 1, w = slembi(i, 2) * 6.28 + T.current * 0.9 * (i % 5 ? 1 : -1), r = 0.84 - 0.42 * u; o.position.set(hl * (0.98 + 0.05 * u) + r * Math.cos(w), -1.2 - 4.9 * u, 0.02 + r * Math.sin(w)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }
  return <Svid>
    <Heili s={2.2} p={[0, 1.95, 0]} ljos={{ djupkjarnar: ['#c98a5a', 0.15 + 0.3 * a.jarn] }} leidir={[{ k: [DK, [0.08, 6.8, -0.05], [0.03, 6.3, -0.15]], litur: '#8f7aff', magn: 0.15 + 0.85 * a.o, n: 50 }]} merki={[{ p: DK, t: heilt ? 'Djúpkjarnar' : a.jarn > 0.8 ? 'Járn bætist við' : 'Lítið járn', hlid: sima ? 60 : 130, f: 'fremst', sima: true }]}>
      <Agnir n={60} litur="#e0935a" ljos={0.6} r={0.016} f={(i, t, o) => { if (i > 60 * J.current) return false; const q = FR[i], hl = i % 2 ? 1 : -1; o.position.set(hl * (DK[0] + q.x * 0.1), DK[1] + q.y * 0.13, DK[2] + q.z * 0.2); o.scale.setScalar(1 + 0.2 * Math.sin(t * 2 + i)) }} />
    </Heili>
    <group position={[-3, -1.75, 0.3]} rotation={[0.12, -0.18, 0]}><mesh geometry={teppi} material={tefni} position={[0.75, 0.02, 0]} raycast={ekki} /><group rotation={[0, Math.PI / 2, 0]}><group rotation={[-Math.PI / 2, 0, 0]} scale={0.7}>
      {([[h, rh], [v, rv]] as const).map(([g, r], i) => <group key={i} ref={r}><mesh geometry={g} material={efni} raycast={ekki} /></group>)}
      <Agnir n={170} litur="#ffcf6a" ljos={0.8} r={0.075} f={skrid} />
    </group></group></group>
    <Merki position={[0.4, sima ? -3.1 : -3.05, 0.8]} texti={a.merki} flokkur={a.o > 0.3 ? 'fremst' : ''} />
  </Svid>
}

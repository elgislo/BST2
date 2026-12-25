import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Heili, Manneskja, stada, Svid } from './sameiginlegt/Heilanet'

/** sp: sviðsljós, do: hve mikið salurinn virðist dæma, ro: roði, sk: skjálfti, br: mat framheila. */
const STIG = [
  { sp: 0.15, dom: 0, ro: 0, sk: 0, br: 0.7, hof: 0, t: 'Fólk í eigin heimi' },
  { sp: 0.45, dom: 0.45, ro: 0.2, sk: 0.1, br: 0.4, hof: 0.1, t: 'Hvað ef ég roðna?' },
  { sp: 1, dom: 1, ro: 1, sk: 0.5, br: 0.12, hof: 0.15, t: 'Allir virðast dæma' },
  { sp: 0.75, dom: 0.8, ro: 0.55, sk: 0.2, br: 0.25, hof: 0.75, t: 'Horft niður, talað lágt' },
  { sp: 0.4, dom: 0.08, ro: 0.2, sk: 0.04, br: 0.9, hof: -0.05, t: 'Sér salinn eins og hann er' },
]
const N = 11, HVITT = new THREE.Color('#7d86b8'), RAUTT = new THREE.Color('#ff6a7a')
/** Salurinn: líkin litast eftir því hvernig þau eru upplifð. */
function Salur({ dom }: { dom: number }) {
  const g = useNet('folk').litil, r = useRef<THREE.InstancedMesh>(null), D = useMjukt(dom, 0.8), o = useMemo(() => new THREE.Object3D(), []), c = useMemo(() => new THREE.Color(), []), m = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.55, clearcoat: 0.3 }), [])
  useFrame(({ clock }) => { const q = r.current; if (!q) return; const t = clock.elapsedTime; for (let i = 0; i < N; i++) { const a = Math.PI * (0.06 + (0.88 * i) / (N - 1)), d = 2.75 + 0.35 * (i % 2); o.position.set(Math.cos(a) * d, 0.04 * Math.sin(t * 1.1 + i * 2), -Math.sin(a) * d * 0.62); o.rotation.set(0, Math.atan2(-o.position.x, -o.position.z) * D.current + (1 - D.current) * ((i * 1.7) % 3 - 1.5), 0); o.scale.setScalar(0.118 + 0.006 * Math.sin(i * 5)); o.updateMatrix(); q.setMatrixAt(i, o.matrix); q.setColorAt(i, c.lerpColors(HVITT, RAUTT, D.current)) } q.instanceMatrix.needsUpdate = true; if (q.instanceColor) q.instanceColor.needsUpdate = true })
  return <instancedMesh ref={r} args={[g, m, N]} raycast={ekki} frustumCulled={false} />
}
export function Svidsljos(e: Senueigindi) {
  const a = stada(STIG, e, 2), SP = useMjukt(a.sp, 0.8), l = useRef<THREE.SpotLight>(null), m = useMemo(() => ({ k: new THREE.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), g: new THREE.MeshPhysicalMaterial({ color: '#3a2a52', roughness: 0.7, clearcoat: 0.2 }), p: new THREE.MeshPhysicalMaterial({ color: '#6a4f86', roughness: 0.5, clearcoat: 0.4 }), h: new THREE.MeshPhysicalMaterial({ color: '#2c2438', roughness: 0.4, metalness: 0.4 }) }), [])
  useFrame(({ clock }) => { m.k.opacity = 0.02 + 0.075 * SP.current * (1 + 0.04 * Math.sin(clock.elapsedTime * 3)); if (l.current) l.current.intensity = 6 * SP.current })
  return <Svid>
    <Heili p={[-2.7, 1.75, 0]} s={1.55} ljos={{ mandla: ['#ff7a8a', a.dom], ennisblad: ['#8fd0ff', a.br], gyrdill: ['#ffe08a', a.sp * 0.4] }} leidir={[{ k: [[0.2, 7.45, 0.62], [0.24, 7.2, 0.42], [0.25, 6.9, 0.12]], litur: '#8fd0ff', magn: a.br }]} merki={[{ p: [0.25, 6.87, 0.1], t: a.dom > 0.6 ? 'Hætta í hverju andliti' : 'Mandla', hlid: 70, f: a.dom > 0.6 ? 'fremst' : 'daufur' }]} />
    <group position={[0.9, -1.55, 0]} rotation={[0.16, 0, 0]}>
      <mesh position={[0, -1.3, 0]} material={m.g} raycast={ekki}><cylinderGeometry args={[3.7, 3.75, 0.12, 110]} /></mesh><mesh position={[0, -1.08, 0.3]} material={m.p} raycast={ekki}><cylinderGeometry args={[1.05, 1.15, 0.36, 80]} /></mesh>
      <group position={[0, -0.2, 0]}><Salur dom={a.dom} /></group>
      <Manneskja p={[0, 0.82, 0.3]} s={0.187} litur="#a98a80" stelling={(t) => ({ armarU: 0.06, armarF: a.hof > 0.5 ? 0.35 : 0.12 + 0.06 * Math.sin(t * 1.4), hofud: a.hof, titr: a.sk })} hreyfa={(g, t) => { g.position.x = 0.02 * Math.sin(t * 0.8) }} />
      {/* Roði í andlitinu */}
      <Agnir n={26} litur="#ff4a5a" ljos={0.55} r={0.045} gegn={0.6} f={(i, t, o) => { if (i / 26 > a.ro) return false; const s = i % 2 ? 1 : -1, q = i * 2.4; o.position.set(s * 0.085 + 0.045 * Math.cos(q), 2.12 - 0.2 * Math.max(0, a.hof) * 0.4 + 0.045 * Math.sin(q), 0.45 + 0.1 * Math.max(0, a.hof)); o.scale.setScalar(0.55 + 0.1 * Math.sin(t * 3 + i)) }} />
      <mesh position={[0, 1.75, 0.3]} material={m.k} raycast={ekki} renderOrder={6}><cylinderGeometry args={[0.2, 1.15, 5.3, 64, 1, true]} /></mesh>
      <mesh position={[0, 4.4, 0.3]} material={m.h} raycast={ekki}><cylinderGeometry args={[0.2, 0.3, 0.45, 40]} /></mesh>
      <spotLight ref={l} position={[0, 4.6, 0.8]} angle={0.35} penumbra={0.7} color="#ffe9a8" />
    </group>
    <Merki position={[3.1, 1.35, 0]} texti={a.t} flokkur={a.dom > 0.7 ? 'fremst' : ''} />
  </Svid>
}

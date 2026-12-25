import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Heili, Manneskja, stada, Svid } from './sameiginlegt/Heilanet'

/** bil: fjarlægð milli fólks, ve: glerveggur, ha: hve fast er haldið, ro: röðun kubbanna. */
const STIG = [
  { bil: 1.9, ve: 0, ha: 0, ro: 0.35, sv: 0.4, t: 'Nær og fjær' },
  { bil: 3.7, ve: 1, ha: 0, ro: 0.35, sv: 0, t: 'Þau vilja mig ekki' },
  { bil: 0.85, ve: 0, ha: 1, ro: 0.25, sv: 0, t: 'Hvað á ég að gera?' },
  { bil: 3, ve: 0, ha: 0, ro: 1, sv: 0, t: 'Aðeins svona er rétt' },
  { bil: 1.8, ve: 0, ha: 0, ro: 0.55, sv: 0.35, t: 'Nógu gott' },
]
const N = 64, LITIR = ['#ffd24a', '#e0a83a', '#c98a5a', '#8fa8d8', '#7f8fc0'].map((c) => new THREE.Color(c))
/** Kubbar á borði sem raðast í fullkomið net eða liggja í óreglu. */
function Kubbar({ ro }: { ro: number }) {
  const R = useMjukt(ro, 1.1), r = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), g = useMemo(() => new THREE.BoxGeometry(0.2, 0.2, 0.2), []), m = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.45, clearcoat: 0.6 }), [])
  useFrame(({ clock }) => { const q = r.current; if (!q) return; const t = clock.elapsedTime, k = THREE.MathUtils.smoothstep(R.current, 0.3, 1); for (let i = 0; i < N; i++) { const gx = ((i % 16) - 7.5) * 0.27, gz = (Math.floor(i / 16) - 1.5) * 0.27, sx = (slembi(i, 1) - 0.5) * 4.7, sz = (slembi(i, 2) - 0.5) * 1.25; o.position.set(sx + (gx - sx) * k, 0.11 + 0.012 * Math.sin(t * 1.5 + i) * (1 - k), sz + (gz - sz) * k); o.rotation.set(0, (1 - k) * slembi(i, 3) * 6.28, 0); o.updateMatrix(); q.setMatrixAt(i, o.matrix); q.setColorAt(i, LITIR[k > 0.6 ? Math.floor((i % 16) / 3.3) % 5 : Math.floor(slembi(i, 4) * 5)]) } q.instanceMatrix.needsUpdate = true; if (q.instanceColor) q.instanceColor.needsUpdate = true })
  return <instancedMesh ref={r} args={[g, m, N]} raycast={ekki} frustumCulled={false} />
}
export function Bilid(e: Senueigindi) {
  const a = stada(STIG, e, 1), i = STIG.indexOf(a), BIL = useMjukt(a.bil, 0.8), VE = useMjukt(a.ve, 0.8), HA = useMjukt(a.ha, 1), SV = useMjukt(a.sv, 0.8), g1 = useRef<THREE.Group>(null), g2 = useRef<THREE.Group>(null), v = useRef<THREE.Mesh>(null), bil = useRef(1.9)
  const m = useMemo(() => ({ g: new THREE.MeshPhysicalMaterial({ color: '#33264a', roughness: 0.75 }), v: new THREE.MeshPhysicalMaterial({ color: '#8fc0ff', transparent: true, opacity: 0, roughness: 0.08, clearcoat: 1, depthWrite: false }), b: new THREE.MeshPhysicalMaterial({ color: '#463660', roughness: 0.55, clearcoat: 0.3 }) }), [])
  useFrame(({ clock }) => { const b = BIL.current + SV.current * Math.sin(clock.elapsedTime * 0.9); bil.current = b; g1.current?.position.set(-b / 2, 0, 0); g2.current?.position.set(b / 2, 0, 0); m.v.opacity = 0.3 * VE.current; if (v.current) { v.current.scale.y = Math.max(0.01, VE.current); v.current.position.x = -b / 2 + 0.85 } })
  return <Svid>
    <Heili p={[-2.9, 1.75, 0]} s={1.55} ljos={{ mandla: ['#8fc0ff', i === 1 ? 1 : i === 2 ? 0.8 : 0.25], ennisblad: ['#ffd24a', i === 3 ? 1 : 0.35], gyrdill: ['#ffd24a', i === 3 ? 0.5 : 0.1] }} merki={[{ p: [0.25, 6.87, 0.1], t: i === 1 ? 'Ótti við höfnun' : i === 2 ? 'Ótti við að vera einn' : 'Mandla', hlid: 80, f: i === 1 || i === 2 ? 'fremst' : 'daufur' }, { p: [0.15, 7.5, 0.6], t: i === 3 ? 'Reglan ræður' : 'Framheili', hlid: -70, f: i === 3 ? 'fremst' : 'daufur' }]} />
    <group position={[1.05, 0.05, 0]} scale={0.9}>
      <mesh material={m.g} position={[0, -2.05, 0.2]} raycast={ekki}><cylinderGeometry args={[2.95, 3, 0.1, 100]} /></mesh>
      <group ref={g1}><Manneskja p={[0, -0.1, 0]} s={0.205} snun={[0, i === 3 ? 0.2 : 0.9, 0]} litur="#d8b0b4" stelling={(t) => ({ armarF: a.ha ? 1.25 : i === 3 ? 0.75 + 0.1 * Math.sin(t * 2) : 0.15, armarU: a.ha ? 0.02 : 0.06, hofud: i === 1 ? 0.45 : i === 3 ? 0.5 : 0, titr: i === 1 ? 0.15 : 0 })} /></group>
      <group ref={g2}><Manneskja p={[0, -0.1, 0]} s={0.205} snun={[0, i === 3 ? -1.9 : -0.9, 0]} litur="#a4b0dc" stelling={(t) => ({ armarF: 0.15 + 0.08 * Math.sin(t), armarU: i === 1 ? 0.7 + 0.2 * Math.sin(t * 4) : 0.06 })} /></group>
      <mesh ref={v} material={m.v} position={[0, -0.35, 0.1]} rotation={[0, Math.PI / 2 - 0.35, 0]} raycast={ekki} renderOrder={6}><boxGeometry args={[2.3, 3.3, 0.07]} /></mesh>
      <Agnir n={90} litur="#ff9ac0" ljos={0.5} r={0.04} f={(k, t, o) => { if (k / 90 > HA.current) return false; const u = k / 90, q = u * Math.PI * 2 * 3 + t * 1.2; o.position.set(0.72 * Math.cos(q), 0.15 + 0.5 * (u - 0.5), 0.38 * Math.sin(q)); o.scale.setScalar(0.8 + 0.3 * Math.sin(t * 3 + k)) }} />
      <group position={[0, -1.65, 1.35]}><mesh material={m.b} position={[0, -0.05, 0]} raycast={ekki}><boxGeometry args={[4.7, 0.1, 1.5]} /></mesh><Kubbar ro={a.ro} /></group>
      <Merki position={[0, 2.15, 0]} texti={a.t} flokkur={i > 0 && i < 4 ? 'fremst' : ''} />
    </group>
  </Svid>
}

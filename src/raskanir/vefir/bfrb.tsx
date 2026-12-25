import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, stada, Svid } from './sameiginlegt/Heilanet'

/** be: stærð hárlausa blettsins, va: vanalykkjan, to: togar höndin? bo: bolti í hendinni. */
const tog = (n: number, h: number) => (u: number) => { const q = (u * n) % 1; return 0.12 + h * (q < 0.62 ? (q / 0.62) ** 1.5 : Math.exp(-(q - 0.62) * 16)) }
const STIG = [
  { be: 0, va: 0.15, to: 0.25, bo: 0, t: 'Lagar hárið', f: (u: number) => 0.12 + 0.05 * Math.sin(u * 24) },
  { be: 0.35, va: 0.5, to: 1, bo: 0, t: 'Spenna, tog, léttir', f: tog(2, 0.5) },
  { be: 0.8, va: 1, to: 1, bo: 0, t: 'Tekur ekki eftir tímanum', f: tog(4, 0.8) },
  { be: 1, va: 0.9, to: 0.7, bo: 0, t: 'Bletturinn falinn', f: tog(3, 0.75) },
  { be: 0.2, va: 0.3, to: 0, bo: 1, t: 'Höndin fær annað verkefni', f: (u: number) => 0.12 + 0.75 * Math.exp(-(((u - 0.2) / 0.12) ** 2)) + 0.35 * Math.exp(-(((u - 0.55) / 0.12) ** 2)) + 0.12 * Math.exp(-(((u - 0.85) / 0.1) ** 2)) },
]
const N = 520, R = 3.4
/** Lítill flötur af hársverði með hárum. Tveir fingur grípa og toga. */
export function Harsvordur(e: Senueigindi) {
  const a = stada(STIG, e, 2), BE = useMjukt(a.be, 0.6), TO = useMjukt(a.to, 1), BO = useMjukt(a.bo, 1), har = useRef<THREE.InstancedMesh>(null), hond = useRef<THREE.Group>(null), f1 = useRef<THREE.Group>(null), f2 = useRef<THREE.Group>(null), eitt = useRef<THREE.Group>(null), bolti = useRef<THREE.Mesh>(null)
  const o = useMemo(() => new THREE.Object3D(), []), S = useMemo(() => Array.from({ length: N }, (_, i) => { const q = i * 2.39996, r = Math.sqrt((i + 0.5) / N) * 0.62; return { v: new THREE.Vector3(Math.sin(r) * Math.cos(q), Math.cos(r), Math.sin(r) * Math.sin(q)), d: Math.hypot(Math.sin(r) * Math.cos(q) - 0.16, Math.sin(r) * Math.sin(q) - 0.2) } }), [])
  const g = useMemo(() => { const k = new THREE.CatmullRomCurve3([[0, 0, 0], [0.02, 0.4, 0.02], [0.12, 0.8, 0.05], [0.32, 1.1, 0.08]].map((p) => new THREE.Vector3(...(p as [number, number, number])))); const q = new THREE.TubeGeometry(k, 18, 0.017, 7), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const h = Math.min(1, Math.max(0, p.getY(i) / 1.1)), c = k.getPoint(h); p.setXYZ(i, c.x + (p.getX(i) - c.x) * (1 - 0.75 * h), p.getY(i), c.z + (p.getZ(i) - c.z) * (1 - 0.75 * h)) } return q }, [])
  const m = useMemo(() => ({ hud: new THREE.MeshPhysicalMaterial({ color: '#c08a78', roughness: 0.6, clearcoat: 0.25 }), har: new THREE.MeshPhysicalMaterial({ color: '#8a5230', roughness: 0.4, clearcoat: 0.7 }), fi: new THREE.MeshPhysicalMaterial({ color: '#e0ab95', roughness: 0.5, clearcoat: 0.35 }), n: new THREE.MeshPhysicalMaterial({ color: '#f0c8ba', roughness: 0.2, clearcoat: 0.9 }), b: new THREE.MeshPhysicalMaterial({ color: '#4fa878', roughness: 0.45, clearcoat: 0.6 }), saer: new THREE.MeshPhysicalMaterial({ color: '#d8604e', roughness: 0.7, transparent: true, opacity: 0, depthWrite: false }) }), [])
  const upp = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, q = har.current, u = (t * 0.32) % 1, gr = THREE.MathUtils.smoothstep(u, 0.05, 0.3), drag = THREE.MathUtils.smoothstep(u, 0.35, 0.6), laus = u > 0.6, burt = THREE.MathUtils.smoothstep(u, 0.7, 0.98), T = TO.current
    if (q) { S.forEach((s, i) => { const l = THREE.MathUtils.clamp((s.d - 0.32 * BE.current) * 14 + 0.02 + 0.5 * slembi(i, 4) * (BE.current > 0.05 ? 1 : 2), BE.current > 0.05 ? 0.06 : 1, 1); o.position.copy(s.v).multiplyScalar(R); o.quaternion.setFromUnitVectors(upp, s.v); o.rotateY(0.5 * slembi(i, 2) - 0.25); o.rotateZ(0.09 * Math.sin(t * 1.2 + i * 0.7)); o.scale.set(1, (0.75 + 0.45 * slembi(i, 3)) * l, 1); o.updateMatrix(); q.setMatrixAt(i, o.matrix) }); q.instanceMatrix.needsUpdate = true }
    const hy = 1.05 - 0.25 * gr + (drag * 0.35 + burt * 0.9) * T; hond.current?.position.set(0.75 + 0.5 * (1 - T) * (1 - gr) + 0.45 * BO.current, R + hy - 0.15 + 0.45 * BO.current, 0.95); const kl = 0.2 - 0.13 * gr * (1 - burt * 0.6) * (1 - BO.current) + 0.12 * BO.current * (1 + 0.3 * Math.sin(t * 3)); if (f1.current) f1.current.position.x = -kl; if (f2.current) f2.current.position.x = kl
    if (eitt.current) { eitt.current.visible = T > 0.5 && u > 0.2 && BO.current < 0.3; eitt.current.position.y = laus ? 0 : -(drag * 0.35) * T; eitt.current.scale.y = laus ? 1 : 1 + drag * 0.3 } if (bolti.current) { bolti.current.visible = BO.current > 0.05; const z = 0.33 * BO.current; bolti.current.scale.set(z * (1 + 0.12 * Math.sin(t * 3)), z * (1 - 0.06 * Math.sin(t * 3)), z) }
    m.saer.opacity = 0.35 * BE.current
  })
  const Fingur = ({ h }: { h: number }) => <group rotation={[-0.25, 0, h * 0.28]}><mesh position={[0, 0.42, 0]} material={m.fi} raycast={ekki}><capsuleGeometry args={[0.17, 0.62, 16, 32]} /></mesh><mesh position={[h * 0.06, 1.12, -0.06]} rotation={[0, 0, h * -0.3]} material={m.fi} raycast={ekki}><capsuleGeometry args={[0.19, 0.62, 16, 32]} /></mesh><mesh position={[0, 0.2, 0.13]} scale={[1, 1.4, 0.35]} material={m.n} raycast={ekki}><sphereGeometry args={[0.105, 24, 18]} /></mesh></group>
  return <Svid>
    <Heili p={[-2.7, 1.55, 0]} s={1.7} ljos={{ djupkjarnar: ['#c98aff', a.va], hreyfiborkur: ['#c98aff', a.to * 0.6], ennisblad: ['#8fd9a8', a.bo] }} leidir={[{ k: [[0.12, 7.6, 0.05], [0.25, 7.3, 0.2], [0.15, 7.05, 0.15], [0.05, 7.3, 0], [0.1, 7.6, 0.02]], litur: '#c98aff', magn: a.va, n: 70, hradi: 0.35 }]} merki={[{ p: [0.15, 7.05, 0.15], t: a.va > 0.8 ? 'Vaninn keyrir' : 'Djúpkjarnar', hlid: 80, f: a.va > 0.8 ? 'fremst' : 'daufur' }]} />
    <group position={[1.35, -3.7, -0.4]} rotation={[0.42, 0, 0]} scale={0.9}>
      <mesh material={m.hud} raycast={ekki}><sphereGeometry args={[R, 110, 60, 0, Math.PI * 2, 0, 0.66]} /></mesh>
      <mesh material={m.saer} position={new THREE.Vector3(0.16, 0.97, 0.2).normalize().multiplyScalar(R + 0.012)} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0.16, 0.97, 0.2).normalize())} raycast={ekki}><circleGeometry args={[0.95, 60]} /></mesh>
      <instancedMesh ref={har} args={[g, m.har, N]} raycast={ekki} frustumCulled={false} />
      <group ref={hond}><group ref={f1}><Fingur h={-1} /></group><group ref={f2}><Fingur h={1} /></group><group ref={eitt}><mesh geometry={g} material={m.har} position={[-0.05, -0.75, 0.05]} raycast={ekki} /></group><mesh ref={bolti} material={m.b} position={[0, 0.12, 0.1]} raycast={ekki}><sphereGeometry args={[1, 40, 28]} /></mesh></group>
    </group>
    <Ferill x={[-4.5, -0.9]} y={-2.6} h={1.7} lit="#ffb347" kula="#fff0c8" lota={9} f={a.f} /><Grunnlina x={[-4.5, -0.9]} y={-2.6} /><Merki position={[-3.9, -0.65, 0.2]} texti="Spenna" flokkur="daufur" />
    <Merki position={[1.35, -2.15, 2]} texti={a.t} flokkur={a.va > 0.8 ? 'fremst' : ''} />
  </Svid>
}

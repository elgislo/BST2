import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Glerheili, Punktar, Undir } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'
import { FRUMA } from './wiskottaldrich'

const HIF = '#e8904a', VHL = '#5aa8c0', O2 = '#e86a6a', AED = '#c8505a'

/* ---------- Súrefnisskynjarinn ---------- */
/** v 0: nóg súrefni, 1: lítið súrefni, 2: nóg súrefni en ekkert VHL-prótein. */
export function Skynjarinn({ v }: Senueigindi) {
  const t0 = useTimi(v), eytt = v === 0, kj = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (kj.current) kj.current.rotation.y = 0.2 * Math.sin(clock.elapsedTime * 0.4) })
  const Y = (i: number) => 1.35 - (i % 3) * 1.25
  /* Hver HIF-sameind fer sína leið frá vinstri: að VHL og eyðist, eða áfram inn í kjarnann. */
  const u = (i: number, t: number) => (slembi(i, 841) + t * 0.09) % 1
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}>
    <mesh geometry={FRUMA} scale={[3.35, 2.25, 1.5]} renderOrder={6} raycast={() => null}><meshPhysicalMaterial color="#9a86b0" transparent opacity={0.16} depthWrite={false} roughness={0.6} side={THREE.DoubleSide} envMapIntensity={0.3} /></mesh>
    <group ref={kj} position={[1.95, 0.1, 0]}><mesh renderOrder={5} raycast={() => null}><sphereGeometry args={[1.08, 48, 36]} /><meshPhysicalMaterial color="#6a5a9a" transparent opacity={0.32} depthWrite={false} roughness={0.6} envMapIntensity={0.3} /></mesh>
      {[0, 1].map((r) => <Agnir key={r} n={22} litur={r ? '#c8a050' : '#5f86c0'} r={0.055} f={(i, t, o) => { const a = i * 0.5 + r * Math.PI + t * 0.3; o.position.set((i - 10.5) * 0.075, 0.2 * Math.cos(a), 0.2 * Math.sin(a)) }} />)}
    </group>
    {/* VHL-próteinin þrjú */}
    <Agnir n={3} litur={VHL} ljos={0.08} f={(i, t, o) => { if (v === 2) return false; o.position.set(-0.35, Y(i) - 0.05, 0); o.rotation.set(i, 0.2 * Math.sin(t + i), 0); o.scale.setScalar(0.42) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={12} litur={HIF} ljos={0.12} f={(i, t, o) => { const w = u(i, t), y = Y(i); if (eytt) { const f = S(w, 0, 0.55); o.position.set(-2.7 + 2 * f, y + 0.08 * Math.sin(t * 2 + i), 0.3); o.scale.setScalar(0.24 * Math.min(1, w * 8) * (1 - S(w, 0.6, 0.72))) } else { const f = S(w, 0, 0.8); o.position.set(-2.7 + 4.65 * f + (slembi(i, 842) - 0.5) * 1.1 * f, y * (1 - S(w, 0.3, 0.8)) + (0.1 + (slembi(i, 843) - 0.5) * 0.9) * S(w, 0.3, 0.8), 0.35 + 0.35 * f); o.scale.setScalar(0.24 * Math.min(1, w * 8, (1 - w) * 8)) } }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    {/* Brotin þegar HIF eyðist */}
    <Agnir n={60} litur={HIF} ljos={0.1} r={0.055} f={(i, t, o) => { if (!eytt) return false; const j = i % 12, w = u(j, t), b = S(w, 0.6, 0.95); if (w < 0.6) return false; const h = i * 2.4; o.position.set(-0.7 + Math.cos(h) * b * 0.9, Y(j) + Math.sin(h) * b * 0.7, 0.35); o.scale.setScalar(1 - b) }} />
    {/* Súrefni */}
    <Agnir n={40} litur={O2} ljos={0.12} r={0.07} f={(i, t, o) => { if (v === 1 && i > 4) return false; const p = i % 2, j = i >> 1; o.position.set(-3 + 4.2 * slembi(j, 844) + 0.1 * Math.sin(t + j) + (p ? 0.05 : -0.05), -1.7 + 3.4 * slembi(j, 845) + 0.1 * Math.cos(t * 1.2 + j) + (p ? 0.03 : -0.03), -0.4); o.scale.setScalar(Math.min(1, t0.current)) }} />
    {/* Boð um nýjar æðar streyma úr kjarnanum */}
    <Agnir n={26} litur="#e8d870" ljos={0.35} f={(i, t, o) => { if (eytt) return false; const w = (slembi(i, 846) + t * 0.16) % 1, h = -1.1 + 2.2 * slembi(i, 847); o.position.set(1.95 + Math.cos(h) * (0.5 + 2 * w), 0.1 + Math.sin(h) * (0.5 + 2.3 * w), 0.5); o.rotation.z = h; o.scale.setScalar(Math.min(1, w * 8, (1 - w) * 5) * S(t0.current, 1.5, 4)) }}><capsuleGeometry args={[0.045, 0.16, 8, 12]} /></Agnir>
    <Merki position={[1.95, 1.5, 0]} texti="Kjarni" flokkur="daufur" />
    <Merki key={v} position={[0, -2.9, 0]} texti={['VHL eyðir HIF', 'HIF fer inn í kjarnann', 'HIF starfar án stöðvunar'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Nýjar æðar ---------- */
const GREINAR: { g: THREE.TubeGeometry; d: number }[] = []
;(function vaxa(a: THREE.Vector3, h: number, l: number, d: number) {
  const b = a.clone().add(new THREE.Vector3(Math.cos(h) * l, Math.sin(h) * l, 0.25 * Math.sin(GREINAR.length * 1.7))), m = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0.12 * Math.sin(h * 3), 0.12 * Math.cos(h * 2), 0.1))
  GREINAR.push({ g: slanga([a.toArray() as P3, m.toArray() as P3, b.toArray() as P3], 0.13 * Math.pow(0.74, d), 18), d })
  if (d < 5) for (const k of [-0.62, 0.5]) vaxa(b, h + k * (1 + 0.25 * Math.sin(GREINAR.length * 2.1)), l * 0.76, d + 1)
})(new THREE.Vector3(0, -2, 0), Math.PI / 2, 1.05, 0)
export function Aedarnar({ v }: Senueigindi) {
  const k = useMjukt(v, 0.45), m = useRef<(THREE.Mesh | null)[]>([]), hop = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { m.current.forEach((o, i) => { if (!o) return; const d = GREINAR[i].d, s = d < 2 ? 1 : S(k.current, (d - 2) * 0.2, (d - 2) * 0.2 + 0.3); o.visible = s > 0.02; const l = s; o.scale.set(l, l, l); const q = GREINAR[i].g.parameters.path.getPoint(0); o.position.set(q.x * (1 - l), q.y * (1 - l), q.z * (1 - l)) }); if (hop.current) hop.current.rotation.y = 0.22 * Math.sin(clock.elapsedTime * 0.4) })
  return <Rammi y={0.35} snu={[0.06, -0.1, 0]}><group ref={hop}>
    {GREINAR.map((q, i) => <mesh key={i} ref={(o) => { m.current[i] = o }} geometry={q.g} raycast={() => null}><Mott c={AED} /></mesh>)}
    <Agnir n={70} litur="#d8b0b8" ljos={0.05} f={(i, t, o) => { const s = i < 7 ? 1 : S(k.current, 0.2 + (i / 70) * 0.5, 0.5 + (i / 70) * 0.5); if (s < 0.03) return false; const h = i * 2.4, r = Math.sqrt((i + 0.5) / 70) * 1.65; o.position.set(Math.cos(h) * r, 0.6 + Math.sin(h) * r * 0.92, -0.45 + 0.3 * slembi(i, 851)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.24 * s * (1 + 0.03 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={40} litur="#e8d870" ljos={0.35} r={0.05} f={(i, t, o) => { const u = (slembi(i, 852) + t * 0.2) % 1; if (slembi(i, 853) > k.current) return false; const h = i * 2.4, r = 0.3 + 2 * u; o.position.set(Math.cos(h) * r, 0.6 + Math.sin(h) * r * 0.9, 0.5); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
  </group>
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Þéttur hnútur úr fínum æðum' : 'Fáar og grannar æðar'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Litli heilinn ---------- */
export function Litliheili({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), hn = useRef<THREE.Mesh>(null), bl = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { const p = 1 + 0.03 * Math.sin(clock.elapsedTime * 3); hn.current?.scale.setScalar(0.055 * p); bl.current?.scale.setScalar(0.02 + 0.19 * k.current) })
  return <><Glerheili ljos={{ litliheili: [0.45, '#b8a0d0'] }}>
    <mesh ref={bl} position={[0.24, 6.66, -0.55]} renderOrder={7} raycast={() => null}><sphereGeometry args={[1, 40, 30]} /><meshPhysicalMaterial color="#7ab8d8" transparent opacity={0.55} depthWrite={false} roughness={0.3} envMapIntensity={0.4} /></mesh>
    <mesh ref={hn} position={[0.32, 6.7, -0.6]} renderOrder={8} geometry={FRUMA} raycast={() => null}><meshPhysicalMaterial color="#e05060" emissive="#c03040" emissiveIntensity={0.35} roughness={0.5} /></mesh>
  </Glerheili><Undir k={v} texti={v ? 'Vökvablaðra þrýstir á litla heilann' : 'Lítill hnútur í litla heila'} /></>
}

/* ---------- Belzutifan ---------- */
/** HIF-2 er úr tveimur hlutum sem þurfa að festast saman til að setjast á DNA. */
export function Lyfid({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null), l = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime, s = k.current; a.current?.position.set(-0.55 - 0.75 * s, 0.35 + 1.1 * s + 0.04 * Math.sin(t * 1.6), 0); if (a.current) a.current.rotation.z = 0.25 * s; b.current?.position.set(0.6 + 0.9 * s, 0.35 + 0.75 * s + 0.04 * Math.cos(t * 1.4), 0); if (b.current) b.current.rotation.z = -0.3 * s; if (l.current) { l.current.visible = s > 0.04; l.current.position.set(0.62 + 2.4 * (1 - S(s, 0, 0.6)), 0.12 + 1.6 * (1 - S(s, 0, 0.6)), 0.35); l.current.rotation.y = t * 0.5 } })
  return <Rammi y={0.35} snu={[0.1, -0.16, 0]}>
    {[0, 1].map((r) => <Agnir key={r} n={64} litur={r ? '#c8a050' : '#5f86c0'} r={0.1} f={(i, t, o) => { const q = i * 0.42 + r * Math.PI + t * 0.15; o.position.set((i - 31.5) * 0.105, -1.35 + 0.36 * Math.cos(q), 0.36 * Math.sin(q)) }} />)}
    <group ref={a}><mesh geometry={FRUMA} scale={[0.72, 0.95, 0.7]} raycast={() => null}><Mott c={HIF} /></mesh><mesh ref={l} raycast={() => null}><octahedronGeometry args={[0.26, 0]} /><meshPhysicalMaterial color="#6ad0a0" emissive="#40b080" emissiveIntensity={0.4} roughness={0.4} /></mesh></group>
    <group ref={b}><mesh geometry={FRUMA} scale={[0.66, 0.9, 0.66]} rotation={[0, 1, 0]} raycast={() => null}><Mott c="#a87ac0" /></mesh></group>
    <Agnir n={18} litur="#e8d870" ljos={0.35} f={(i, t, o) => { if (slembi(i, 861) < k.current * 1.1) return false; const u = (slembi(i, 862) + t * 0.2) % 1; o.position.set(1.2 + 2.2 * u, -1.1 + 1.4 * u + 0.4 * (slembi(i, 863) - 0.5), 0.5); o.rotation.z = 1 + i; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><capsuleGeometry args={[0.05, 0.18, 8, 12]} /></Agnir>
    <Merki position={[-2.6, 1.7, 0]} texti="HIF-2" flokkur="daufur" /><Merki position={[-2.7, -2.05, 0]} texti="DNA" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Hlutarnir ná ekki saman' : 'HIF-2 kveikir á genum'} flokkur="fremst" />
  </Rammi>
}
export const Arfur = () => <Hundrad hlutlaust fjoldi={50} lit={VHL} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={AED} merki="Um 1 af 40.000" />

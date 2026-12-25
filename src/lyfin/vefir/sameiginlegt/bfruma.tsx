import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useProtein } from '../../../melting/EnsimSenur'
import { useMjukt, useNet, useVef } from '../../../sjukdomar/Senur'
import { Agnir } from '../../../svid/Agnir'
import { mjuk, slembi } from '../../../svid/Leiksvid'
import { Merki } from '../../../svid/Merki'
import { lerp, type P3 } from './grunnur'

/* Senur fyrir mótefni gegn CD20: rítúxímab, ókrelízúmab og fleiri. */
type Eig = { lyf: boolean; lyflitur: string }
const CD20 = '#e8d060', kula = (i: number, n: number) => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r) }
const UPP = new THREE.Vector3(0, 1, 0)

/* ---------- B-fruman merkt og drepin ---------- */
const LOTA = 15, R = 1.55, BST: P3 = [-0.75, 0, 0], NM = 40, GOT: P3[] = [[-0.55, 0.75, 0.4], [-0.9, 0.1, 0.45], [-0.2, 0.35, 0.92], [-0.5, -0.5, 0.72]]
export function Frumudrap({ lyf, lyflitur }: Eig) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('sjuk'), m = useNet('mark-rituximab'), mot = useProtein('motefni'), L = useMjukt(lyf ? 1 : 0, 0.8), T = useRef(0), s = useRef({ mot: 0, nk: 0, got: 0, dau: 0 })
  const be = useVef({ a: '#5a9fd0', b: '#234a70', tid: 3, hryf: 0.05 }), te = useVef({ a: '#9a8af0', b: '#4e3fa0', tid: 3, hryf: 0.05 }), nk = useVef({ a: '#d08a4a', b: '#6e3c18', tid: 3, hryf: 0.05 }), ga = useVef({ a: '#d86a6a', b: '#6a2430', tid: 2, hryf: 0.02, tvihlida: true })
  const b = useRef<THREE.Group>(null), t1 = useRef<THREE.Group>(null), n1 = useRef<THREE.Group>(null), gr = useRef<THREE.Group>(null), pt = useMemo(() => Array.from({ length: NM }, (_, i) => kula(i, NM)), []), gq = useMemo(() => GOT.map((p) => new THREE.Quaternion().setFromUnitVectors(UPP, new THREE.Vector3(...p).normalize())), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current % LOTA, l = L.current, u = 1 - mjuk(14.2, 15, t), q = s.current
    q.mot = mjuk(0.2, 3, t) * l * u; q.nk = mjuk(3, 5.2, t) * l * (1 - mjuk(11, 13, t)); q.got = mjuk(5.4, 7.2, t) * l * u; q.dau = mjuk(8, 11, t) * l * u
    const o = b.current; if (o) { const a = q.dau; o.scale.setScalar(Math.max(0.001, R * (1 - 0.35 * mjuk(0, 0.5, a)) * (1 - mjuk(0.5, 0.95, a)))); o.rotation.y = T.current * 0.12 * (1 - l); o.position.x = 0.05 * Math.sin(T.current * 24) * mjuk(0.05, 0.3, a) * (1 - a) }
    t1.current?.position.set(1.62 + 3.6 * l, 0.25 + 0.06 * Math.sin(T.current), 0); n1.current?.position.set(lerp(6.4, 1.62, q.nk), 0.25 + 0.06 * Math.sin(T.current), 0)
    gr.current?.children.forEach((c) => c.scale.setScalar(Math.max(0.001, 0.055 * q.got * (1 - mjuk(0.35, 0.7, q.dau)))))
  })
  return <group position={sima ? [-0.2, 0.95, 0] : [0.75, 0.15, 0]} scale={sima ? 0.48 : 1.02}>
    <group position={BST}>
      <group ref={b}><mesh geometry={g.tfruma} material={be} raycast={() => null} /></group>
      {/* Mótefnin setjast á CD20 um alla frumuna */}
      <Agnir n={NM} litur={lyflitur} ljos={0.12} f={(i, t, o) => { const q = s.current, k = mjuk(slembi(i, 1160) * 0.6, slembi(i, 1160) * 0.6 + 0.4, q.mot), p = pt[i]; if (k < 0.02 || q.dau > 0.97) return false; const r = lerp(4.2, R * (1 - 0.35 * mjuk(0, 0.5, q.dau)) + 0.3, k) + 2.6 * mjuk(0.5, 1, q.dau); o.position.copy(p).multiplyScalar(r); o.quaternion.setFromUnitVectors(UPP, p); o.rotateX(Math.PI); o.rotateY(i + t * 0.2 * (1 - k)); o.scale.setScalar(0.045 * Math.min(1, k * 3) * (1 - mjuk(0.75, 0.97, q.dau))) }}><primitive object={mot} attach="geometry" /></Agnir>
      {/* CD20 á yfirborðinu */}
      <Agnir n={90} litur={CD20} ljos={0.25} f={(i, _t, o) => { const q = s.current; if (q.dau > 0.4) return false; o.position.copy(kula(i, 90)).multiplyScalar(R * (1 - 0.35 * mjuk(0, 0.5, q.dau)) * 1.0) }}><sphereGeometry args={[0.055, 10, 8]} /></Agnir>
      <group ref={gr}>{GOT.map((p, i) => <mesh key={i} geometry={m.c9} material={ga} position={new THREE.Vector3(...p).normalize().multiplyScalar(R + 0.18)} quaternion={gq[i]} raycast={() => null} />)}</group>
      {/* Fruman molnar í blöðrur */}
      <Agnir n={36} litur="#5a9fd0" ljos={0.06} f={(i, t, o) => { const a = s.current.dau; if (a < 0.45) return false; const p = kula(i, 36), v = mjuk(0.45, 1, a); o.position.copy(p).multiplyScalar(lerp(0.7, 1.9 + slembi(i, 1161), v)); o.position.y += 0.05 * Math.sin(t + i); o.scale.setScalar((0.18 + 0.2 * slembi(i, 1162)) * mjuk(0.45, 0.6, a) * (1 - 0.35 * v)) }}><sphereGeometry args={[1, 18, 14]} /></Agnir>
    </group>
    <group ref={t1}><mesh geometry={g.tfruma} material={te} scale={0.88} raycast={() => null} /></group>
    <group ref={n1}><mesh geometry={g.tfruma} material={nk} scale={0.98} raycast={() => null} /></group>
    {/* Boð milli B- og T-frumu, eða drápskorn frá NK-frumunni */}
    <Agnir n={40} litur="#ffd070" ljos={0.7} r={0.055} f={(i, t, o) => { if (L.current > 0.5 * slembi(i, 1163) + 0.1) return false; const u = (i / 40 + t * 0.16) % 1, a = slembi(i, 1164) * 6.283; o.position.set(lerp(0.3, 1.5, i % 2 ? u : 1 - u) + 0.1 * Math.cos(a), 0.15 + Math.sin(a) * 0.75 * (0.5 + Math.sin(Math.PI * u) * 0.5), 0.6 + 0.5 * Math.cos(a)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <Agnir n={26} litur="#ff7a4a" ljos={0.8} r={0.07} f={(i, t, o) => { const q = s.current; if (q.nk < 0.96 || q.dau > 0.55 || q.got < 0.05) return false; const u = (i / 26 + t * 0.35) % 1, a = slembi(i, 1165) * 6.283; o.position.set(lerp(1.2, -0.15, u), 0.2 + Math.sin(a) * 0.45, 0.75 * Math.sin(Math.PI * u) + 0.45 + 0.2 * Math.cos(a)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    <Merki position={[-2.0, 1.55, 0.4]} hlid={sima ? -10 : -40} texti="B-fruma" flokkur="lina" />
    <Merki position={[lyf ? 2.3 : 1.9, sima ? -1.25 : 1.6, 0.4]} texti={lyf ? 'NK-fruma drepur' : 'T-fruma ræsist'} flokkur="fremst" />
    {lyf ? <Merki position={[-1.7, -1.85, 0.6]} texti="Magnakerfið gerir göt" flokkur="lina fremst" hlid={sima ? -6 : -20} /> : <Merki position={[-0.75, -1.95, 0.6]} texti="CD20 á yfirborðinu" flokkur="daufur" />}
  </group>
}

/* ---------- Ætt B-frumunnar: hverjar hafa CD20 ---------- */
const AETT: { n: string; x: number; r: number; l: [string, string]; cd: boolean }[] = [
  { n: 'Stofnfruma', x: -3.3, r: 0.6, l: ['#c8788a', '#5e2c3a'], cd: false }, { n: 'Forstig', x: -1.7, r: 0.62, l: ['#7a9fc0', '#304a66'], cd: true }, { n: 'B-fruma', x: 0, r: 0.68, l: ['#5a9fd0', '#234a70'], cd: true }, { n: 'Minnisfruma', x: 1.7, r: 0.66, l: ['#4a8ad8', '#1c3c7c'], cd: true }, { n: 'Plasmafruma', x: 3.35, r: 0.82, l: ['#a87ad0', '#4c2e70'], cd: false }]
export function Aettin({ lyf, lyflitur }: Eig) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.32), mot = useProtein('motefni')
  return <group position={sima ? [0, 0.95, 0] : [0.7, 0.35, 0]} scale={sima ? 0.42 : 0.94}>
    {AETT.map((a, i) => <Lida key={a.n} a={a} i={i} L={L} sima={sima} lyf={lyf} />)}
    {/* Þroskinn: hver tegund verður til úr þeirri næstu á undan */}
    <Agnir n={48} litur="#d8d0e8" ljos={0.35} r={0.035} f={(i, t, o) => { const k = i % 4, u = (Math.floor(i / 4) / 12 + t * 0.12) % 1, a = AETT[k], b = AETT[k + 1]; if (L.current > 0.5 && k > 0) return false; o.position.set(lerp(a.x + a.r + 0.1, b.x - b.r - 0.1, u), 0, 0.1); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <Agnir n={54} litur={lyflitur} ljos={0.12} f={(i, t, o) => { const l = L.current, c = AETT[1 + (i % 3)], p = kula(Math.floor(i / 3), 18), k = mjuk(0.05, 0.4, l), d = mjuk(0.45, 0.8, l); if (k < 0.02 || d > 0.97) return false; o.position.copy(p).multiplyScalar(lerp(2.2, c.r + 0.14, k) + d * 0.5); o.position.x += c.x; o.quaternion.setFromUnitVectors(UPP, p); o.rotateX(Math.PI); o.rotateY(i + t * 0.1); o.scale.setScalar(0.026 * Math.min(1, k * 3) * (1 - d)) }}><primitive object={mot} attach="geometry" /></Agnir>
    {/* Plasmafruman losar mótefni líkamans áfram */}
    <Agnir n={22} litur="#f0c8a0" ljos={0.15} f={(i, t, o) => { const u = (i / 22 + t * 0.07) % 1, a = -1.2 + slembi(i, 1166) * 4.2, r = lerp(0.8, 2.3, u); o.position.set(3.35 + Math.cos(a) * r * 0.7, Math.sin(a) * r, 0.3 + slembi(i, 1167) * 0.6); o.rotation.set(t * 0.3 + i, t * 0.4 + i, 0); o.scale.setScalar(0.024 * Math.min(1, u * 6, (1 - u) * 4)) }}><primitive object={mot} attach="geometry" /></Agnir>
    <Merki position={[0, sima ? 1.1 : 1.6, 0.2]} texti={lyf ? 'Þessar þrjár hverfa' : 'Þessar þrjár hafa CD20'} flokkur="fremst" />
    {!sima && <Merki position={[3.35, 1.6, 0.4]} texti={lyf ? 'Mótefnin halda áfram' : 'Losar mótefni'} />}
  </group>
}
function Lida({ a, i, L, sima, lyf }: { a: (typeof AETT)[number]; i: number; L: { current: number }; sima: boolean; lyf: boolean }) {
  const g = useNet('sjuk'), e = useVef({ a: a.l[0], b: a.l[1], tid: 3, hryf: 0.05 }), r = useRef<THREE.Group>(null), t = useRef(i)
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); const o = r.current; if (!o) return; const d = a.cd ? mjuk(0.5, 0.85, L.current) : 0; o.position.y = 0.05 * Math.sin(t.current + i); o.rotation.y = t.current * 0.12; o.scale.setScalar(Math.max(0.001, 1 - d)) })
  return <group position={[a.x, 0, 0]}><group ref={r}><mesh geometry={g.tfruma} material={e} scale={a.r} raycast={() => null} />{a.cd && <Agnir n={44} litur={CD20} ljos={0.25} f={(j, _t, o) => { o.position.copy(kula(j, 44)).multiplyScalar(a.r) }}><sphereGeometry args={[0.035, 10, 8]} /></Agnir>}</group>
    <Merki position={[0, (sima && i % 2 ? -1.75 : -1.15), 0.2]} texti={a.n} flokkur={a.cd && !lyf ? undefined : 'daufur'} /></group>
}

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S, UPP, type P3 } from '../Rammi'
import { FRUMA } from './wiskottaldrich'

const LIFUR = '#8a4a40', BLA = '#6a80c8', TAPPI = '#7a1c28', VOKVI = '#d8c070', NET = '#b8c0cc', PORT = '#9a78c8'
const MIDJA: P3 = [-0.1, -0.05, -0.45]
/** Staðurinn þar sem lifrarbláæðarnar mætast og punktar í greinunum sem renna þangað. */
function useAedar() {
  const g = useNet('lifur')
  return useMemo(() => {
    const p = g.lifrarblaaedar.attributes.position, h = new THREE.Box3().setFromBufferAttribute(g.holaed.attributes.position as THREE.BufferAttribute), c = h.getCenter(new THREE.Vector3()), v = new THREE.Vector3(), allir: THREE.Vector3[] = []
    for (let i = 0; i < p.count; i += 3) allir.push(v.fromBufferAttribute(p, i).clone())
    allir.sort((a, b) => Math.hypot(a.x - c.x, a.z - c.z) - Math.hypot(b.x - c.x, b.z - c.z))
    const J = new THREE.Vector3(), m = Math.max(6, Math.floor(allir.length * 0.05)); for (let i = 0; i < m; i++) J.addScaledVector(allir[i], 1 / m)
    const fjar = allir.filter((q) => q.distanceTo(J) > 0.9), naer = allir.filter((q) => { const d = q.distanceTo(J); return d > 0.3 && d < 0.8 })
    const velja = (s: THREE.Vector3[], n: number, f: number) => Array.from({ length: n }, (_, i) => s[Math.floor(slembi(i, f) * s.length)] ?? J)
    const nedst = g.p0.attributes.position, P = new THREE.Box3().setFromBufferAttribute(nedst as THREE.BufferAttribute), pc = P.getCenter(new THREE.Vector3())
    /* Leiðin sem TIPS-rörið fer: úr portæðinni, gegnum lifrarvefinn og upp í holæð */
    const tips = new THREE.CatmullRomCurve3([new THREE.Vector3(pc.x, P.max.y - 0.15, pc.z), new THREE.Vector3((pc.x + J.x) / 2 - 0.25, (P.max.y + J.y) / 2 + 0.05, (pc.z + J.z) / 2 + 0.2), J.clone()])
    return { g, J, GR: velja(fjar, 150, 601), TA: velja(naer, 13, 602), c, tips, port: new THREE.Vector3(pc.x, P.min.y, pc.z), upp: h.max.y }
  }, [g])
}
type Hattur = 'opid' | 'stifla' | 'lyf' | 'stent' | 'tips' | 'ny'
const GILDI: Record<Hattur, { sti: number; fl: number; bo: number; vo: number }> = { opid: { sti: 0, fl: 1, bo: 0, vo: 0 }, stifla: { sti: 1, fl: 0.12, bo: 1, vo: 1 }, lyf: { sti: 0.75, fl: 0.3, bo: 0.8, vo: 0.55 }, stent: { sti: 0.12, fl: 0.95, bo: 0.3, vo: 0.1 }, tips: { sti: 1, fl: 0.15, bo: 0.3, vo: 0.1 }, ny: { sti: 0, fl: 1, bo: 0, vo: 0 } }
function Lifrin({ h, merki }: { h: Hattur; merki: string }) {
  const A = useAedar(), G = GILDI[h], sti = useMjukt(G.sti, 0.9), fl = useMjukt(G.fl, 0.9), bo = useMjukt(G.bo, 0.7), vo = useMjukt(G.vo, 0.8), te = useMjukt(h === 'stent' ? 1 : 0, 1), ti = useMjukt(h === 'tips' ? 1 : 0, 1), t0 = useTimi(h), hop = useRef<THREE.Group>(null), efni = useRef<THREE.MeshPhysicalMaterial>(null), T = useRef(0)
  const a = useMemo(() => new THREE.Color(LIFUR), []), b = useMemo(() => new THREE.Color('#5a2a50'), []), c = useMemo(() => new THREE.Color('#a86050'), []), snert = useMemo(() => new THREE.Vector3(), []), q = useMemo(() => new THREE.Quaternion(), []), Z = useMemo(() => new THREE.Vector3(0, 0, 1), []), botn = useMemo(() => { const p = A.g.heil.attributes.position; return Array.from({ length: 70 }, (_, i) => new THREE.Vector3().fromBufferAttribute(p, Math.floor(slembi(i, 603) * p.count))) }, [A])
  const grein = useMemo(() => A.GR.reduce((m, p) => (p.x < m.x ? p : m), A.GR[0]), [A])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) * fl.current; hop.current?.scale.setScalar(1.02 * (1 + 0.1 * bo.current)); efni.current?.color.copy(h === 'ny' ? c : a).lerp(b, 0.8 * bo.current) })
  return <Rammi y={0.35} snu={[0.12, -0.18, 0]}>
    <group ref={hop}><group position={MIDJA}>
      <mesh geometry={A.g.heil} renderOrder={5} raycast={() => null}><meshPhysicalMaterial ref={efni} color={LIFUR} transparent opacity={0.3} depthWrite={false} roughness={0.7} envMapIntensity={0.25} /></mesh>
      {[A.g.lifrarblaaedar, A.g.holaed].map((g, i) => <mesh key={i} geometry={g} renderOrder={3} raycast={() => null}><meshPhysicalMaterial color="#5a6cb0" transparent opacity={0.5} depthWrite={false} roughness={0.6} envMapIntensity={0.25} /></mesh>)}
      {h === 'tips' && <mesh geometry={A.g.p0} renderOrder={3} raycast={() => null}><meshPhysicalMaterial color={PORT} transparent opacity={0.45} depthWrite={false} roughness={0.6} /></mesh>}
      {/* Blóðið rennur úr greinunum, mætist og fer upp holæðina */}
      <Agnir n={150} litur={BLA} ljos={0.25} r={0.055} f={(i, t, o) => { const u = (slembi(i, 604) + T.current * 0.16) % 1, p = A.GR[i]; if (u < 0.78) { const s = u / 0.78; o.position.lerpVectors(p, A.J, s * s * 0.4 + s * 0.6) } else { const s = (u - 0.78) / 0.22; if (slembi(i, 605) > fl.current + 0.1) return false; o.position.set(A.J.x + (A.c.x - A.J.x) * s, A.J.y + (A.upp + 0.3 - A.J.y) * s, A.J.z + (A.c.z - A.J.z) * s) } const k = 0.05 * (1 - fl.current); o.position.x += k * Math.sin(t * 2 + i); o.position.y += k * Math.cos(t * 2.3 + i); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10)) }} />
      <Agnir n={13} litur={TAPPI} ljos={0.12} f={(i, t, o) => { const s = S(sti.current * 13 - i, 0, 2); if (s < 0.03) return false; o.position.copy(A.TA[i]); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.2 * s * (1 + 0.03 * Math.sin(t * 1.5 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
      {/* Stoðnet í lifrarbláæð */}
      <Agnir n={9} litur={NET} ljos={0.12} f={(i, _t, o) => { const s = S(te.current * 9 - i, 0, 1); if (s < 0.03) return false; const d = A.J.distanceTo(grein), u = 1 - (0.15 + 0.12 * i) / d; o.position.lerpVectors(grein, A.J, u); q.setFromUnitVectors(Z, snert.copy(A.J).sub(grein).normalize()); o.quaternion.copy(q); o.scale.setScalar(s) }}><torusGeometry args={[0.16, 0.028, 10, 30]} /></Agnir>
      {/* TIPS: rör beint í gegnum lifrina */}
      <Agnir n={22} litur={NET} ljos={0.12} f={(i, _t, o) => { const s = S(ti.current * S(t0.current, 0.2, 1.6) * 22 - i, 0, 1); if (s < 0.03) return false; const u = i / 21; A.tips.getPoint(u, o.position); q.setFromUnitVectors(Z, A.tips.getTangent(u, snert)); o.quaternion.copy(q); o.scale.setScalar(s) }}><torusGeometry args={[0.17, 0.028, 10, 30]} /></Agnir>
      <Agnir n={70} litur={PORT} ljos={0.3} r={0.06} f={(i, t, o) => { if (slembi(i, 606) > ti.current || t0.current < 1.6) return false; const u = (slembi(i, 607) + t * 0.2) % 1, w = 0.09; if (u < 0.3) o.position.lerpVectors(A.port, A.tips.points[0], u / 0.3); else if (u < 0.75) A.tips.getPoint((u - 0.3) / 0.45, o.position); else { const s = (u - 0.75) / 0.25; o.position.set(A.J.x + (A.c.x - A.J.x) * s, A.J.y + (A.upp + 0.3 - A.J.y) * s, A.J.z + (A.c.z - A.J.z) * s) } o.position.x += w * Math.sin(i * 7); o.position.z += w * Math.cos(i * 5); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
      {/* Vökvi sem síast út um yfirborð lifrarinnar */}
      <Agnir n={70} litur={VOKVI} ljos={0.2} r={0.055} f={(i, t, o) => { if (slembi(i, 608) > vo.current) return false; const u = (slembi(i, 609) + t * 0.12) % 1; o.position.copy(botn[i]); o.position.y -= 1.7 * u * u; o.position.x *= 1 + 0.06 * u; o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    </group></group>
    <Merki position={[1.5, 2.3, 0]} texti="Neðri holæð" flokkur="daufur" /><Merki position={[-2.9, 1.7, 0]} texti="Lifur" flokkur="daufur" />
    <Merki key={h} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Frarennslid = ({ v }: Senueigindi) => <Lifrin h={v ? 'stifla' : 'opid'} merki={v ? 'Blóðið kemst inn en ekki út' : 'Blóðið rennur út í holæðina'} />
export const Medferdin = ({ v }: Senueigindi) => <Lifrin h={(['lyf', 'stent', 'tips', 'ny'] as const)[v]} merki={['Tappinn stækkar síður', 'Æðin er opnuð aftur', 'Nýr farvegur í gegnum lifrina', 'Ný lifur með opnum æðum'][v]} />

/* ---------- Inni í lifrinni ---------- */
const RX = Array.from({ length: 8 }, (_, i) => -3.1 + i * 0.74)
/** Háræð á milli lifrarfrumna. Blóðið á að renna til hægri út í lifrarbláæð. */
export function Rumin({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), k = useMjukt(v, 0.7), T = useRef(0), a = useMemo(() => new THREE.Color('#a86a50'), []), b = useMemo(() => new THREE.Color('#5a5260'), []), dau = (i: number) => k.current * S(i % 8, 3.5, 6.5), w = () => 0.42 + 0.34 * k.current
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) * (1 - 0.94 * k.current) })
  return <Rammi y={0.35} snu={[0.14, -0.18, 0]}>
    <Agnir n={32} litur="#fff" ljos={0} lita={(i, c) => { c.copy(a).lerp(b, dau(i)) }} f={(i, t, o) => { const h = i < 16 ? 1 : -1, r = Math.floor((i % 16) / 8), s = 1 - 0.3 * dau(i); o.position.set(RX[i % 8] + (r ? 0.2 : 0), h * (w() + 0.42 + r * 0.8), -0.15 * r); o.rotation.set(i, i * 2, 0); o.scale.set(0.4 * s, 0.42 * s, 0.42 * s * (1 + 0.02 * Math.sin(t + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <mesh position={[3.05, 0, 0]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.42, 0.42, 3.9, 40, 1, true]} /><meshPhysicalMaterial color="#5a6cb0" transparent opacity={0.4} depthWrite={false} side={THREE.DoubleSide} roughness={0.6} /></mesh>
    <Agnir n={64} litur="#b03440" ljos={0.08} f={(i, t, o) => { if (i > 24 + 40 * k.current) return false; const u = (slembi(i, 611) + T.current * 0.12) % 1, x = -3.5 + 6.5 * u; o.position.set(x + 0.02 * Math.sin(t * 2 + i), (slembi(i, 612) - 0.5) * 1.5 * w(), 0.3 + 0.4 * (slembi(i, 613) - 0.5)); o.rotation.set(i, i * 2 + T.current, 0); o.scale.setScalar(0.24 * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={26} litur="#b03440" ljos={0.08} f={(i, _t, o) => { if (slembi(i, 614) > 1 - 0.8 * k.current) return false; const u = (slembi(i, 615) + T.current * 0.16) % 1; o.position.set(3.05 + 0.4 * (slembi(i, 616) - 0.5), -1.9 + 3.8 * u, 0.2 * Math.sin(i)); o.rotation.set(i, T.current + i, 0); o.scale.setScalar(0.22 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={70} litur={VOKVI} ljos={0.2} r={0.05} f={(i, t, o) => { if (slembi(i, 617) > k.current) return false; const u = (slembi(i, 618) + t * 0.14) % 1, h = i % 2 ? 1 : -1; o.position.set(-3 + 5.4 * slembi(i, 619), h * (0.7 + 1.7 * u), 0.55); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    <Merki position={[-2.7, 2.45, 0]} texti="Lifrarfrumur" flokkur="daufur" /><Merki position={[3, 2.35, 0]} texti="Lifrarbláæð" flokkur="daufur" />
    <Merki key={v} position={[0, -2.95, 0]} texti={v ? 'Blóðið stendur kyrrt og vökvi síast út' : 'Blóðið streymir hjá'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Rófublaðið ---------- */
const GEIRAR = [2, 3, 4, 5, 6, 7, 8]
/** Lifrin aftan frá. g1 er rófublaðið, sem hefur eigin æðar beint í holæðina. */
export function Rofublad({ v }: Senueigindi) {
  const g = useNet('lifur'), k = useMjukt(v, 0.8), hop = useRef<THREE.Group>(null), rof = useRef<THREE.Group>(null), c = useMemo(() => new THREE.Box3().setFromBufferAttribute(g.g1.attributes.position as THREE.BufferAttribute).getCenter(new THREE.Vector3()), [g])
  useFrame(({ clock }) => { if (hop.current) hop.current.rotation.y = Math.PI - 0.15 + 0.22 * Math.sin(clock.elapsedTime * 0.35); if (rof.current) { const s = 1 + 0.38 * k.current; rof.current.scale.setScalar(s); rof.current.position.copy(c).multiplyScalar(1 - s) } })
  return <Rammi y={0.35} snu={[0.1, 0, 0]}><group ref={hop}><group position={MIDJA}>
    {GEIRAR.map((n) => <mesh key={n} geometry={g[`g${n}`]} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#6a3a40" transparent opacity={0.5} depthWrite={false} roughness={0.75} envMapIntensity={0.25} /></mesh>)}
    <group ref={rof}><mesh geometry={g.g1} raycast={() => null}><Mott c="#c88048" /></mesh></group>
    <mesh geometry={g.holaed} raycast={() => null}><Mott c="#5a6cb0" /></mesh>
  </group></group>
    <Merki position={[0, 2.4, 0]} texti="Lifrin aftan frá" flokkur="daufur" />
    <Merki key={v} position={[0, -2.7, 0]} texti={v ? 'Rófublaðið stækkar' : 'Rófublaðið er lítið'} flokkur="fremst" />
  </Rammi>
}
export const Orsakir = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[84, 46, 49][v]} lit={['#c86a5a', '#c8904a', '#9a78c8'][v]} />
export const Horfur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[10, 87, 82][v]} lit={['#8a8298', '#5aa8c8', '#5aa8c8'][v]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c="#c86a5a" merki="Um 1 af 2,5 milljónum á ári" />

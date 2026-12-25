import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { bjarmi, type Gerd } from '../alag/Gigt'
import J from '../lidir/lidir.json'
import { efni } from '../sameiginlegt/Eintok'
import type { P3 } from '../sameiginlegt/form'
import { grindefni, sameina } from '../sameiginlegt/grindefni'

/** Hvar gigtin leggst á hendur og fætur. t er hve langt sjúkdómurinn er kominn, 0–1. */
export const HE = { gerd: 'slit' as Gerd, t: 0 }
const V = (p: number[]) => new THREE.Vector3(...(p as P3)), simi = matchMedia('(max-width: 760px)').matches
/** Rammi handarinnar: upp að fingrum, þumalmegin til hliðar og handarbakið fram. */
const UL = V(J.ulnlidur.c), Ey = V(J.fingur[2][0]).sub(UL).normalize(), Ex0 = V(J.fingur[4][0]).sub(V(J.fingur[1][0])), Ex = Ex0.addScaledVector(Ey, -Ex0.dot(Ey)).normalize()
const LOFI = V(J.fingur[2][3]).sub(V(J.fingur[2][0])), Ez = Ex.clone().cross(Ey).normalize(); if (Ez.dot(LOFI) > 0) { Ez.negate(); Ex.negate() }
const RAMMI = new THREE.Matrix4().makeBasis(Ex, Ey, Ez).transpose().multiply(new THREE.Matrix4().makeTranslation(-UL.x, -UL.y, -UL.z))
const ULNAR = Math.sign(V(J.fingur[4][0]).applyMatrix4(RAMMI).x - V(J.fingur[1][0]).applyMatrix4(RAMMI).x)
const baka = (g: THREE.BufferGeometry, m: THREE.Matrix4) => { const h = new THREE.BufferGeometry(); h.setAttribute('position', (g.attributes.position as THREE.BufferAttribute).clone()); h.setAttribute('normal', (g.attributes.normal as THREE.BufferAttribute).clone()); h.setIndex(g.index); h.applyMatrix4(m); return h }
interface Kjuka { g: THREE.BufferGeometry; naest: THREE.Vector3; hnu: number }
/** Fingurnir eru réttir úr náttúrulegri beygju svo handarbakið sjáist allt. */
function rettaFingur(A: Record<string, THREE.Mesh>) {
  return [1, 2, 3, 4].map((f) => {
    const L = J.fingur[f].map((p) => V(p).applyMatrix4(RAMMI)), n = f + 1, D = L[0].clone().setZ(0).normalize(), hall = (f - 2) * 0.045 * ULNAR
    const kj: Kjuka[] = ['p', 'q', 'd'].map((s, i) => {
      const a = L[i], b = L[i + 1], mark = new THREE.Vector3(D.x * 0.25 + hall, 1, -0.1 - 0.07 * i).normalize(), q = new THREE.Quaternion().setFromUnitVectors(b.clone().sub(a).normalize(), mark)
      const m = new THREE.Matrix4().makeRotationFromQuaternion(q).multiply(new THREE.Matrix4().makeTranslation(-a.x, -a.y, -a.z)).multiply(RAMMI)
      return { g: baka(A[s + n].geometry, m), naest: mark.multiplyScalar(b.distanceTo(a)), hnu: i }
    })
    return { mcp: L[0], kj }
  })
}
const LJOS = () => ({ bein: grindefni({ litur: '#cbb083' }), nabbi: efni('#d6bd8c', { roughness: 0.6, clearcoat: 0.15 }), ikt: bjarmi('#8c1e16'), slit: bjarmi('#5a3508'), urat: bjarmi('#8c2414'), bolga: new THREE.MeshPhysicalMaterial({ color: '#e8606a', transparent: true, opacity: 0.4, roughness: 0.25, clearcoat: 0.8, depthWrite: false }) })
const handform = (A: Record<string, THREE.Mesh>, armur = true) => ({
  hond: baka(sameina([...(armur ? ['oln', 'geislabein'] : []), 'batur', 'mani', 'thristrendingur', 'baun', 'stortrapisa', 'litlatrapisa', 'kollur', 'krokur', 'm1', 'm2', 'm3', 'm4', 'm5', 'p1', 'd1'].map((n) => A[n].geometry)), RAMMI), fingur: rettaFingur(A),
  thum: V(J.thumall.l).applyMatrix4(RAMMI), thumMcp: V(J.fingur[0][0]).applyMatrix4(RAMMI), kula: new THREE.SphereGeometry(1, 28, 20),
})
type Astand = { gerd: Gerd }
function Hond({ G, E, H, s, t }: { G: ReturnType<typeof handform>; E: ReturnType<typeof LJOS>; H: Astand; s: 1 | -1; t: React.RefObject<number> }) {
  return <group scale={[s, 1, 1]}>
    <mesh geometry={G.hond} material={E.bein} raycast={() => null} frustumCulled={false} />
    <Lidur H={H} p={[0, 0.03, 0.02]} r={0.27} ikt={0.75} s={s} t={t} E={E} k={G.kula} byrjar={0.3} />
    <Lidur H={H} p={G.thum.toArray() as P3} r={0.15} slit={1} s={s} t={t} E={E} k={G.kula} byrjar={0.05} />
    <Lidur H={H} p={G.thumMcp.toArray() as P3} r={0.14} ikt={0.7} s={s} t={t} E={E} k={G.kula} byrjar={0.2} />
    {G.fingur.map((f, i) => <Fingur key={i} H={H} f={f} i={i} s={s} t={t} E={E} k={G.kula} />)}
  </group>
}
/** Ein hönd án framhandleggs með sinn sjúkdóm, óháð HE. Sjúkdómurinn kemur og fer í hringrás. */
export function EinHond({ gerd }: { gerd: Gerd }) {
  const { nodes: A } = useLikanskra('./models/stod-hond.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, G = useMemo(() => handform(A, false), [A]), E = useMemo(LJOS, []), H = useMemo(() => ({ gerd }), [gerd]), t = useRef(0), s = useRef(0)
  useFrame((_, dt) => { s.current = (s.current + Math.min(dt, 0.05)) % 11; t.current = mjuk(0.5, 4.5, s.current) * (1 - mjuk(9.8, 10.8, s.current)) })
  return <Hond G={G} E={E} H={H} s={1} t={t} />
}
const FOT: { p: P3; r: number; m: number }[] = [{ p: [0.1, 0.13, 0.6], r: 0.27, m: 1 }, { p: [0.18, 0.42, 0.03], r: 0.2, m: 0.45 }, { p: [0.3, 0.68, -0.5], r: 0.26, m: 0.5 }, { p: [0.36, 0.2, -0.95], r: 0.2, m: 0.35 }]
export function Hendur() {
  const { nodes: A } = useLikanskra('./models/stod-hond.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: F } = useLikanskra('./models/stod-fotur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const G = useMemo(() => ({ ...handform(A), fotur: sameina(Object.keys(F).filter((n) => F[n].isMesh && n !== 'ta1' && n !== 'rist1').map((n) => F[n].geometry)) }), [A, F])
  const E = useMemo(() => ({ ...LJOS(), stor: grindefni({ litur: '#cbb083' }), hnutur: efni('#efe6c8', { roughness: 0.75, clearcoat: 0.1 }) }), [])
  const hendur = useRef<THREE.Group>(null), fot = useRef<THREE.Group>(null), t = useRef(HE.t), T = useRef(0), ta = useRef<THREE.Group>(null), hn = useRef<THREE.Mesh>(null)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); t.current += (HE.t - t.current) * (1 - Math.exp(-dt * 4)); T.current += dt
    hendur.current!.visible = HE.gerd !== 'urat'; fot.current!.visible = HE.gerd === 'urat'
    // Stóra táin skekkist undan hnútnum.
    const u = mjuk(0.35, 1, t.current); ta.current!.rotation.y = 0.22 * u; hn.current!.scale.set(0.12 * u + 0.0001, 0.1 * u + 0.0001, 0.15 * u + 0.0001)
  })
  const hond = (s: 1 | -1) => <Hond G={G} E={E} H={HE} s={s} t={t} />
  return <>
    <group ref={hendur} position={simi ? [0.25, -0.35, 0] : [0.35, -0.75, 0]} scale={simi ? 1.5 : 1.75} rotation={[-0.12, 0, 0]}>
      <group position={[0.74 * ULNAR * -1 * (simi ? 0.8 : 1), 0, 0]}>{hond(1)}</group><group position={[0.74 * ULNAR * (simi ? 0.8 : 1), 0, 0]}>{hond(-1)}</group>
    </group>
    <group ref={fot} position={simi ? [0.2, -0.7, 0] : [0.5, -1.1, 0]} scale={simi ? 1.7 : 2.3} rotation={[0.42, 0.75, 0]}>
      <mesh geometry={G.fotur} material={E.bein} raycast={() => null} frustumCulled={false} /><mesh geometry={F.rist1.geometry} material={E.stor} raycast={() => null} />
      <group ref={ta} position={[0.1, 0.13, 0.58]}><mesh geometry={F.ta1.geometry} material={E.stor} position={[-0.1, -0.13, -0.58]} raycast={() => null} /></group>
      <mesh ref={hn} geometry={G.kula} material={E.hnutur} position={[0.23, 0.17, 0.57]} raycast={() => null} />
      {FOT.map((f, i) => <Lidur key={i} H={HE} p={f.p} r={f.r} urat={f.m} s={1} t={t} E={E} k={G.kula} byrjar={i ? 0.35 : 0} />)}
      <Merki position={[0.24, 0.2, 0.62]} hlid={60} flokkur="lina" texti="Grunnliður stóru táar" /><Merki position={[0.3, 0.68, -0.4]} hlid={-60} flokkur="lina" texti="Ökkli" breyta={(e) => { e.style.opacity = t.current > 0.5 ? '1' : '0' }} />
    </group>
  </>
}
type Efni = Record<'ikt' | 'slit' | 'urat' | 'nabbi' | 'bolga', THREE.Material>
interface Lv { H: Astand; p: P3; r: number; ikt?: number; slit?: number; urat?: number; s: number; t: React.RefObject<number>; E: Efni; k: THREE.BufferGeometry; byrjar: number }
/** Einn liður: bjarmi þegar sjúkdómurinn nær til hans, þroti í iktsýki og beinnabbar í slitgigt. */
function Lidur({ H, p, r, ikt = 0, slit = 0, urat = 0, s, t, E, k, byrjar }: Lv) {
  const l = useRef<THREE.Mesh>(null), b = useRef<THREE.Mesh>(null), n = useRef<(THREE.Mesh | null)[]>([])
  useFrame(({ clock }) => {
    const g = H.gerd, m = g === 'ikt' ? ikt : g === 'slit' ? slit * (s > 0 ? 1 : 0.62) : urat, v = m * mjuk(byrjar, byrjar + 0.4, t.current + (g === 'urat' ? 0.25 : 0)), a = l.current!, sl = 1 + 0.05 * Math.sin(clock.elapsedTime * 3 + byrjar * 9)
    a.visible = v > 0.03; a.material = E[g]; a.scale.setScalar(r * (0.55 + (g === 'slit' ? 0.55 : 0.7) * v) * sl)
    b.current!.visible = g !== 'slit' && v > 0.03; b.current!.scale.setScalar(r * (g === 'urat' ? 0.75 : 0.62) * (0.5 + 0.5 * v))
    n.current.forEach((x, i) => { if (x) { x.visible = g === 'slit' && v > 0.08; const q = r * 0.4 * v; x.scale.set(q * 1.1, q * 0.85, q * (i ? 0.9 : 1.1)) } })
  })
  return <group position={p}><mesh ref={b} geometry={k} material={E.bolga} raycast={() => null} renderOrder={4} /><mesh ref={l} geometry={k} material={E.slit} raycast={() => null} renderOrder={6} />{slit > 0 && [-1, 1].map((x, i) => <mesh key={x} ref={(e) => { n.current[i] = e }} geometry={k} material={E.nabbi} position={[x * r * 0.46, 0, r * 0.24]} raycast={() => null} />)}</group>
}
function Fingur({ H, f, i, s, t, E, k }: { H: Astand; f: { mcp: THREE.Vector3; kj: Kjuka[] }; i: number; s: number; t: React.RefObject<number>; E: Efni & { bein: THREE.Material }; k: THREE.BufferGeometry }) {
  const g = useRef<(THREE.Group | null)[]>([]), a = useRef([0, 0, 0])
  useFrame((_, dt) => {
    const v = mjuk(0.45, 1, t.current), ik = H.gerd === 'ikt', sl = H.gerd === 'slit' ? v * (s > 0 ? 1 : 0.6) : 0
    // Iktsýki sveigir fingurna út að litla fingri um hnúana. Slitgigt skekkir ystu liðina.
    const M = [ik ? -ULNAR * v * (0.42 - 0.05 * i) : 0, ik ? ULNAR * v * 0.1 : sl * 0.06 * (i % 2 ? 1 : -1), sl * [0.26, -0.2, 0.24, -0.28][i]]
    M.forEach((m, j) => { a.current[j] += (m - a.current[j]) * (1 - Math.exp(-Math.min(dt, 0.05) * 5)); g.current[j]!.rotation.z = a.current[j] })
  })
  const kj = (j: number): React.ReactNode => <group ref={(e) => { g.current[j] = e }} position={j ? f.kj[j - 1].naest : f.mcp}>
    <mesh geometry={f.kj[j].g} material={E.bein} raycast={() => null} frustumCulled={false} />
    {j === 0 && <Lidur H={H} p={[0, 0, 0]} r={0.15} ikt={1} s={s} t={t} E={E} k={k} byrjar={0.02 + 0.05 * i} />}{j === 1 && <Lidur H={H} p={[0, 0, 0]} r={0.12} ikt={0.95} slit={0.7} s={s} t={t} E={E} k={k} byrjar={0.12 + 0.05 * i} />}{j === 2 && <Lidur H={H} p={[0, 0, 0]} r={0.105} slit={1} s={s} t={t} E={E} k={k} byrjar={0.02 + 0.07 * i} />}
    {j < 2 && kj(j + 1)}
  </group>
  return <>{kj(0)}</>
}

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Slanga, glerefni } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { grindefni, hlid, sameina } from '../sameiginlegt/grindefni'
import { stilla, nyStada, HNE, type Hopur, type Lidur, type Stada } from './beinasafn'
import J from './lidir.json'

/** heiti hreyfingar, hvaða liður vinnur og mark leiksins (skugginn). flatur: 0 fram og aftur, 1 til hliðar, 2 um lóðréttan ás. */
export const HRE = { stada: nyStada(), mark: null as Stada | null, flatur: 0, lidur: 'oxl' as string, fokus: 'oxl' as string }
// Smáar hreyfingar sjást aðeins úr návígi: miðja, stærð og hæð á skjánum.
const HEILL: [number, number, number, number, number] = [0, 0, 0, 0.3, 0.35]
const FOKUS: Record<string, [number, number, number, number, number]> = { okkli: [0.8, -8.6, 1, 0.95, 0.2], il: [0.8, -8.6, 1, 0.95, 0.2], ulnlidur: [2.4, -1.5, 1.1, 0.72, 0.2], velta: [1.7, 0.9, 1.3, 0.62, 0], olnbogi: [1.6, 0.8, 0.8, 0.46, 0.1], hne: [0.8, -5.2, 0.4, 0.44, 0.2] }
const HOND = ['batur', 'mani', 'thristrendingur', 'baun', 'stortrapisa', 'litlatrapisa', 'kollur', 'krokur', 'm1', 'm2', 'm3', 'm4', 'm5', 'p1', 'p2', 'p3', 'p4', 'p5', 'q2', 'q3', 'q4', 'q5', 'd1', 'd2', 'd3', 'd4', 'd5']
const nalgast = (a: Stada, b: Stada, k: number) => { for (const n of Object.keys(b) as (keyof Stada)[]) { const x = b[n]; if (typeof x === 'number') (a[n] as number) += (x - (a[n] as number)) * k; else x.forEach((v, i) => { const y = a[n] as number[]; y[i] += (v - y[i]) * k }) } }
function Limir({ G, efni, fa, rod = 0 }: { G: Record<string, THREE.BufferGeometry>; efni: (h: string) => THREE.Material; fa: (h: Hopur, e: THREE.Object3D | null) => void; rod?: number }) {
  const m = (n: string) => <mesh geometry={G[n]} material={efni(n)} raycast={() => null} frustumCulled={false} renderOrder={rod} />, r = (h: Hopur) => (e: THREE.Object3D | null) => fa(h, e)
  return <>
    <group ref={r('herda')}>{m('herda')}<group ref={r('oxl')}>{m('uh')}<group ref={r('olnbogi')}>{m('oln')}<group ref={r('velta')}>{m('geisli')}<group ref={r('ulnlidur')}>{m('hond')}</group></group></group></group></group>
    <group ref={r('mjodm')}>{m('laeri')}<group ref={r('hne')}>{m('leggur')}<group ref={r('okkli')}>{m('vala')}<group ref={r('il')}>{m('fotur')}</group></group></group></group>
  </>
}
const VIRKT: Record<string, string[]> = { oxl: ['uh', 'herda'], olnbogi: ['oln', 'geisli', 'hond'], velta: ['geisli', 'hond'], ulnlidur: ['hond'], mjodm: ['laeri'], hne: ['leggur'], okkli: ['vala', 'fotur'], il: ['fotur'] }
// Nöfnin á liðunum: miðja liðarins og hvorum megin nafnið stendur.
const NOFN: Partial<Record<Lidur, [string, number[], number]>> = { oxl: ['Öxl', J.oxl.c, 60], olnbogi: ['Olnbogi', J.olnbogi.c, 60], ulnlidur: ['Úlnliður', J.ulnlidur.c, 60], mjodm: ['Mjöðm', J.mjodm.c, -90], hne: ['Hné', HNE, -90] }
export function Hreyfing({ lidir = [], valinn, onLidur }: { lidir?: Lidur[]; valinn?: Lidur; onLidur?: (l: Lidur) => void }) {
  const { scene } = useLikanskra('./models/stod-heim.glb'), { nodes: A } = useLikanskra('./models/stod-hond.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: L } = useLikanskra('./models/stod-leggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const D = useMemo(() => {
    const o: Record<string, THREE.BufferGeometry> = {}; scene.traverse((x) => { if ((x as THREE.Mesh).isMesh) o[x.name] = (x as THREE.Mesh).geometry })
    const G: Record<string, THREE.BufferGeometry> = { herda: sameina([A.vidbein.geometry, A.herdablad.geometry]), uh: A.upphandleggur.geometry, oln: A.oln.geometry, geisli: A.geislabein.geometry, hond: sameina(HOND.map((n) => A[n].geometry)), laeri: sameina([L.laerleggur.geometry, L.hneskel.geometry]), leggur: sameina([L.skoflungur.geometry, L.dalkur.geometry]), vala: L.vala.geometry, fotur: L.fotur.geometry }
    return { G, bolur: ['hofudkupa', 'hryggur', 'brjostkassi', 'mjadmagrind'].map((n) => o[n]), haegri: ['axlargrind', 'armleggir', 'hendur', 'laerleggir', 'fotleggir', 'faetur'].map((n) => hlid(o[n], -1)) }
  }, [scene, A, L])
  const E = useMemo(() => { const m: Record<string, ReturnType<typeof grindefni>> = {}; for (const k of ['herda', 'uh', 'oln', 'geisli', 'hond', 'laeri', 'leggur', 'vala', 'fotur']) { m[k] = grindefni({ litur: '#c4ad82' }); m[k].userData.u.gL.value.set('#ffb14a') } return m }, []), mB = useMemo(() => grindefni({ litur: '#7d7365' }), []), mS = useMemo(() => glerefni('#5fd8ff', 1.5), [])
  const R = useRef<Partial<Record<Hopur, THREE.Object3D | null>>>({}), S = useRef<Partial<Record<Hopur, THREE.Object3D | null>>>({}), s = useRef(nyStada()), sk = useRef<THREE.Group>(null), hop = useRef<THREE.Group>(null), ytri = useRef<THREE.Group>(null), fok = useRef([...HEILL]), fl = useRef<THREE.Mesh>(null)
  const slod = useMemo(() => new Slanga(48, 6), []), fyrst = useRef(true), N = useRef<Partial<Record<Lidur, THREE.Group | null>>>({}), mSl = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb14a').multiplyScalar(1.2), transparent: true, opacity: 0.8 }), []), v = useMemo(() => new THREE.Vector3(), []), sidast = useRef('')
  const mF = useMemo(() => new THREE.MeshBasicMaterial({ color: '#7fc8ff', transparent: true, opacity: 0.05, side: THREE.DoubleSide, depthWrite: false }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = 1 - Math.exp(-dt * 8); nalgast(s.current, HRE.stada, k); stilla(R.current, s.current)
    for (const l of lidir) { const n = N.current[l], b = R.current[l], q = NOFN[l]; if (n && b && q) { b.updateWorldMatrix(true, false); n.position.set(q[1][0], q[1][1], q[1][2]); b.localToWorld(n.position); hop.current!.worldToLocal(n.position) } }
    const F = FOKUS[HRE.fokus] ?? HEILL, ff = fok.current; for (let i = 0; i < 5; i++) ff[i] += (F[i] - ff[i]) * k * 0.5; ytri.current!.scale.setScalar(ff[3]); ytri.current!.position.y = ff[4]; hop.current!.position.set(-ff[0], -ff[1], -ff[2])
    sk.current!.visible = !!HRE.mark; if (HRE.mark) stilla(S.current, HRE.mark)
    for (const [n, m] of Object.entries(E)) { const u = m.userData.u.gM; u.value += ((VIRKT[HRE.lidur]?.includes(n) ? 0.38 : 0) - u.value) * k }
    // Slóðin fylgir hönd eða fæti.
    const arm = HRE.lidur === 'oxl' || HRE.lidur === 'olnbogi' || HRE.lidur === 'velta' || HRE.lidur === 'ulnlidur', g = (arm ? R.current.ulnlidur : R.current.il)!
    g.updateWorldMatrix(true, false); if (arm) v.set(3.05, -2.75, 1.6); else v.set(1.2, -10.4, 2.2); g.localToWorld(v); hop.current!.worldToLocal(v)
    if (fyrst.current || sidast.current !== HRE.lidur) { fyrst.current = false; sidast.current = HRE.lidur; for (let i = 0; i < 48; i++) v.toArray(slod.p, i * 3) }
    slod.p.copyWithin(3, 0, 47 * 3); v.toArray(slod.p, 0); slod.uppfaera((u) => 0.045 * (1 - u))
    const f = fl.current!; f.visible = !HRE.mark; const ma = HRE.flatur === 0 ? [0, Math.PI / 2, 0] : HRE.flatur === 1 ? [0, 0, 0] : [Math.PI / 2, 0, 0]; f.rotation.set(ma[0], ma[1], ma[2]); f.position.set(HRE.flatur === 0 ? (arm ? 1.9 : 0.85) : 0, HRE.flatur === 2 ? (arm ? 0.4 : -6.1) : -2.4, 0.75); f.scale.set(HRE.flatur === 1 ? 8 : 7, HRE.flatur === 2 ? 7 : 16, 1)
  })
  return <group ref={ytri} position={[0.95, 0.35, 0]} rotation={[0, -0.55, 0]} scale={0.3}><group ref={hop}>
    <group position={[0, -1.5, 0.9]}>{[...D.bolur, ...D.haegri].map((g, i) => <mesh key={i} geometry={g} material={mB} raycast={() => null} />)}</group>
    <Limir G={D.G} efni={(h) => E[h]} fa={(h, e) => { R.current[h] = e }} /><group ref={sk}><Limir G={D.G} efni={() => mS} fa={(h, e) => { S.current[h] = e }} rod={5} /></group>
    {lidir.map((l) => NOFN[l] && <group key={l} ref={(e) => { N.current[l] = e }}><Merki position={[0, 0, 0]} texti={NOFN[l]![0]} hlid={NOFN[l]![2]} flokkur={l === valinn ? 'lina fremst' : 'lina'} onSmell={() => onLidur?.(l)} /></group>)}
    <mesh geometry={slod.geo} material={mSl} frustumCulled={false} raycast={() => null} /><mesh ref={fl} material={mF} renderOrder={6} raycast={() => null}><planeGeometry /></mesh>
  </group></group>
}

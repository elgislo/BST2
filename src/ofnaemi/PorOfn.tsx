import { useMemo, useRef, type ReactNode } from 'react'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { L, lerp, Mast, useNet, useVef } from './grunnur'
import { Tharmaofnaemi } from './Leidir'
import { Laktosi } from './Samanburdur'

export type ParIdOfn = 'ofngerd' | 'ofnothol'
const EITT = () => 1

/** Mastfruma með birkivaka á IgE og histamín á leiðinni út. */
function Strax({ leikur }: { leikur: boolean }) {
  const g = useNet('ofnaemi'), birki = useMemo(() => mergeGeometries([g.birki, g.birki_epi]), [g])
  return <group><Mast p={[0, 0, 0]} k={0.52} losun={() => 0.6} />
    <Agnir n={8} litur={L.vaki} ljos={0.15} f={(i, t, q) => { const a = ((i * 3 + 1) / 24) * 6.283 + 0.23; q.position.set(Math.cos(a) * 1.82, Math.sin(a) * 1.82, 0.1); q.rotation.set(0.1 * Math.sin(t + i), i, 0); q.scale.setScalar(0.1) }}><primitive object={birki} attach="geometry" /></Agnir>
    <Agnir n={90} litur={L.his} ljos={0.8} r={0.045} f={(i, t, q) => { const u = (slembi(i, 801) + t * 0.13) % 1, a = slembi(i, 802) * 6.283, r = lerp(1.4, 2.4, u); q.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.3 + 0.3 * slembi(i, 803)); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    {!leikur && <Merki position={[0, -2.2, 0.6]} texti="Mastfruma" flokkur="daufur" />}</group>
}
/** T-fruma sendir boðefni til átfrumna í kring. */
function Seint({ leikur }: { leikur: boolean }) {
  const sj = useNet('sjuk'), vk = useNet('vefjakubbar'), v = useVef({ a: '#7fdcd4', b: '#2c7f7c', tid: 2.4, hryf: 0.03 }), n = 5, st = (i: number) => (i / n) * 6.283 + 0.4
  return <group><mesh geometry={sj.tfruma} material={v} scale={0.72} raycast={() => null} />
    <Agnir n={n} litur="#c8a0d8" ljos={0.1} f={(i, t, q) => { const a = st(i); q.position.set(Math.cos(a) * 1.75, Math.sin(a) * 1.75 + 0.05 * Math.sin(t + i), 0); q.rotation.set(0, 0, i + 0.2 * Math.sin(t * 0.5 + i)); q.scale.setScalar(0.42) }}><primitive object={vk.atfruma} attach="geometry" /></Agnir>
    <Agnir n={70} litur={L.frumubod} ljos={0.8} r={0.04} f={(i, t, q) => { const u = (slembi(i, 804) + t * 0.14) % 1, a = st(i % n) + (slembi(i, 805) - 0.5) * 0.7, r = lerp(0.75, 1.55, u); q.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.5); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    {!leikur && <Merki position={[0, -2.35, 0.6]} texti="T-fruma og stórætur" flokkur="daufur" />}</group>
}
function Ofnaemid() { const V = useRef(1); return <group position={[0, -0.3, 0]} scale={0.54}><Tharmaofnaemi V={V} /></group> }
const Otholid = () => <group position={[0, -0.3, 0]} scale={0.54}><Laktosi V={EITT} laktasi={false} /></group>

const PAR: Record<ParIdOfn, [(p: { leikur: boolean }) => ReactNode, (p: { leikur: boolean }) => ReactNode]> = { ofngerd: [Strax, Seint], ofnothol: [Ofnaemid, Otholid] }
/** Merkin í senunni myndu gefa svörin í Flokkaðu, svo þau hverfa á meðan. */
export default function PorOfn({ id, hlid, leikur }: { id: ParIdOfn; hlid: number; leikur: boolean }) { const S = PAR[id][hlid]; return <S leikur={leikur} /> }

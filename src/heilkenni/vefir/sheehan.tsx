import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { useSima } from '../Litningar'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'
import { FRUMA } from './wiskottaldrich'

const FRAM = '#d88a70', AFTUR = '#c8b0d8', BLOD = '#c83840', DAUTT = '#6a6070', BEIN = '#c8b898'

/* ---------- Heiladingullinn í beinskálinni, séður frá hlið ---------- */
const N = 210
/** Frumur framhlutans, þétt í sporbaug. */
const FRUMUR = Array.from({ length: N }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / N, a = i * 2.39996, q = Math.sqrt(1 - y * y), r = 0.35 + 0.65 * Math.cbrt(((i * 53) % N) / N); return [Math.cos(a) * q * r, y * r, Math.sin(a) * q * r] as P3 })
interface Dingulstada { staerd: number; dautt: number; blod: number; lykill: string; merki: string }
function Dingull({ d }: { d: Dingulstada }) {
  const sima = useSima(), st = useMjukt(d.staerd, 0.7), da = useMjukt(d.dautt, 0.35), bl = useMjukt(d.blod, 0.8), lit = useMemo(() => ({ a: new THREE.Color(FRAM), b: new THREE.Color(DAUTT) }), []), fasi = useRef(0), w = useMemo(() => new THREE.Vector3(), [])
  const G = useMemo(() => {
    const skal = new THREE.Shape(); skal.moveTo(-2.7, 0.2); for (const [x, y] of [[-2.1, 0.35], [-1.75, 0.3], [-1.62, -0.35], [-1.3, -1.05], [-0.5, -1.42], [0.5, -1.42], [1.2, -1.05], [1.5, -0.3], [1.62, 0.55], [1.95, 0.6], [2.2, 0.1], [2.7, -0.4], [2.7, -2.0], [-2.7, -2.0]]) skal.lineTo(x, y)
    return { skal: new THREE.ExtrudeGeometry(skal, { depth: 0.9, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 5 }), stilkur: slanga([[0.35, 2.5, 0], [0.42, 1.7, 0], [0.55, 0.9, 0], [0.75, 0.3, 0]], 0.17, 40), aedar: [0, 1, 2].map((i) => new THREE.CatmullRomCurve3(([[-0.1 - i * 0.05, 2.6, 0.25], [0.1, 1.7, 0.32], [0.05 - i * 0.18, 0.95, 0.4], [-0.35 - i * 0.28, 0.3, 0.55], [-0.45 - i * 0.3, -0.5, 0.6 - i * 0.1]] as P3[]).map((p) => new THREE.Vector3(...p)))) }
  }, [])
  const ror = useMemo(() => G.aedar.map((c) => new THREE.TubeGeometry(c, 60, 0.085, 14)), [G])
  useFrame((_, dt) => { fasi.current += Math.min(dt, 0.05) * (0.05 + 0.27 * bl.current) })
  return <Rammi y={0.35} s={0.92} snu={[0.12, -0.28, 0]}>
    <mesh geometry={G.skal} position={[0, 0, -1.0]} raycast={() => null}><Mott c={BEIN} /></mesh>
    <mesh geometry={G.stilkur} raycast={() => null}><Mott c={AFTUR} /></mesh><mesh geometry={FRUMA} position={[0.92, -0.35, 0]} scale={[0.52, 0.78, 0.55]} raycast={() => null}><Mott c={AFTUR} /></mesh>
    {/* Framhlutinn: stækkar á meðgöngu, deyr og skreppur saman við blóðleysi */}
    <Agnir n={N} litur="#fff" lita={(i, c) => { c.copy(lit.a).lerp(lit.b, S(da.current * 1.15 - 0.75 * slembi(i, 2701) - 0.15 * (1 - FRUMUR[i][1]), 0, 0.12)) }} f={(i, t, o) => { const p = FRUMUR[i], s = st.current; o.position.set(-0.42 - 0.12 * s + p[0] * 0.92 * s, -0.95 + 0.72 * s + p[1] * 0.82 * s, p[2] * 0.62 * s); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.17 * (0.55 + 0.45 * s) * (1 + 0.03 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    {ror.map((g, i) => <mesh key={i} geometry={g} renderOrder={6} raycast={() => null}><meshPhysicalMaterial color="#e07880" transparent opacity={0.35} depthWrite={false} roughness={0.4} /></mesh>)}
    <Agnir n={48} litur={BLOD} ljos={0.12} f={(i, _t, o) => { if (slembi(i, 2702) > 0.12 + 0.88 * bl.current) return false; const u = (slembi(i, 2703) + fasi.current) % 1; G.aedar[i % 3].getPoint(u, w); o.position.copy(w); o.position.z += 0.06; o.rotation.set(i, i + u * 5, 0); const s = Math.min(1, u * 10, (1 - u) * 6); o.scale.set(s, s, s * 0.45) }}><sphereGeometry args={[0.085, 14, 10]} /></Agnir>
    {!sima && <><Merki position={[-2.35, 0.95, 0]} texti="Framhluti" flokkur="daufur" /><Merki position={[2.15, 1.05, 0]} texti="Afturhluti" flokkur="daufur" /></>}
    <Merki key={d.lykill} position={[0, -2.95, 0]} texti={d.merki} flokkur="fremst" />
  </Rammi>
}
const ST: [number, number, number, string][] = [[0.92, 0, 1, 'Fyrir meðgöngu'], [1.32, 0, 1, 'Framhlutinn stækkar á meðgöngu'], [0.42, 1, 0.45, 'Framhlutinn hefur rýrnað']]
export const Dingullinn = ({ v }: Senueigindi) => <Dingull d={{ staerd: ST[v][0], dautt: ST[v][1], blod: ST[v][2], lykill: 'd' + v, merki: ST[v][3] }} />
export const Blodid = ({ v }: Senueigindi) => <Dingull d={{ staerd: 1.32, dautt: v, blod: v ? 0 : 1, lykill: 'b' + v, merki: v ? 'Frumurnar fá ekki súrefni' : 'Nóg blóð berst niður' }} />

/* ---------- Hormónin og kirtlarnir sem þau stýra ---------- */
const HORM: { n: string; c: string; p: P3 }[] = [{ n: 'Skjaldkirtill', c: '#5a9ae0', p: [-2.3, 0.35, 0] }, { n: 'Nýrnahettur', c: '#e8b040', p: [-1.2, -1.25, 0] }, { n: 'Eggjastokkar', c: '#d878a8', p: [1.2, -1.25, 0] }, { n: 'Brjóst', c: '#e8e0d0', p: [2.3, 0.35, 0] }]
/** hvad 0: allt berst, 1: lítið berst, 2: lítið berst en lyf koma í staðinn. */
function Stjornin({ hvad, lykill, merki }: { hvad: 0 | 1 | 2; lykill: string; merki: string }) {
  const bod = useMjukt(hvad === 0 ? 1 : 0.1, 0.8), lyf = useMjukt(hvad === 2 ? 1 : 0, 0.8), kirtlar = useRef<(THREE.Mesh | null)[]>([]), ding = useRef<THREE.Mesh>(null)
  const C = useMemo(() => ({ gra: new THREE.Color('#5a5068'), l: HORM.map((h) => new THREE.Color(h.c)), f: new THREE.Color(FRAM), d: new THREE.Color(DAUTT) }), [])
  const leid = useMemo(() => HORM.map((h) => new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 1.55, 0.2), new THREE.Vector3(h.p[0] * 0.75, h.p[1] + 1.4, 0.5), new THREE.Vector3(...h.p))), []), w = useMemo(() => new THREE.Vector3(), [])
  /* Prólaktín er ekki gefið í lyfjameðferðinni, brjóstin lýsa því ekki aftur. */
  const vaki = (i: number) => Math.max(bod.current, i < 3 ? lyf.current * 0.9 : 0)
  useFrame(({ clock }) => { const t = clock.elapsedTime; kirtlar.current.forEach((m, i) => { if (!m) return; const k = vaki(i), e = m.material as THREE.MeshPhysicalMaterial; e.color.copy(C.gra).lerp(C.l[i], 0.15 + 0.75 * k); e.emissive.copy(C.l[i]); e.emissiveIntensity = 0.18 * k; m.scale.setScalar(0.52 * (0.85 + 0.15 * k + 0.03 * k * Math.sin(t * 2.5 + i))) }); if (ding.current) { const e = ding.current.material as THREE.MeshPhysicalMaterial, k = S(bod.current, 0.1, 1); e.color.copy(C.d).lerp(C.f, k); ding.current.scale.set(0.62 * (0.6 + 0.4 * k), 0.5 * (0.6 + 0.4 * k), 0.5 * (0.6 + 0.4 * k)) } })
  return <Rammi y={0.35} snu={[0.08, -0.12, 0]}>
    <mesh position={[0.12, 2.25, -0.1]} rotation={[0, 0, -0.1]} raycast={() => null}><capsuleGeometry args={[0.09, 0.8, 8, 20]} /><Mott c={AFTUR} /></mesh><mesh geometry={FRUMA} position={[0.42, 1.62, -0.1]} scale={[0.3, 0.42, 0.34]} raycast={() => null}><Mott c={AFTUR} /></mesh>
    <mesh ref={ding} geometry={FRUMA} position={[-0.12, 1.55, 0]} raycast={() => null}><meshPhysicalMaterial roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
    {HORM.map((h, i) => <group key={h.n}><mesh ref={(m) => { kirtlar.current[i] = m }} geometry={FRUMA} position={h.p} raycast={() => null}><meshPhysicalMaterial roughness={0.55} clearcoat={0.35} envMapIntensity={0.3} /></mesh><Merki position={[h.p[0], h.p[1] - 0.78, 0]} texti={h.n} flokkur="daufur" /></group>)}
    <Agnir n={96} litur="#fff" lita={(i, c) => { c.copy(C.l[i % 4]) }} r={0.075} f={(i, t, o) => { if (slembi(i, 2711) > bod.current) return false; const u = (slembi(i, 2712) + t * 0.16) % 1; leid[i % 4].getPoint(u, w); const j = i * 2.4; o.position.set(w.x + 0.13 * Math.cos(j), w.y + 0.13 * Math.sin(j), w.z); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    {/* Lyfin: hormónin sem kirtlarnir hefðu átt að mynda */}
    <Agnir n={18} litur="#fff" lita={(i, c) => { c.copy(C.l[i % 3]) }} f={(i, t, o) => { const k = lyf.current; if (k < 0.05) return false; const u = (slembi(i, 2713) + t * 0.12) % 1, h = HORM[i % 3], hlid = h.p[0] < 0 ? -1 : 1; o.position.set(h.p[0] + hlid * 1.1 * (1 - u) + 0.15 * Math.sin(i), h.p[1] - 1.1 * (1 - u) + 0.1 * Math.cos(i * 2), 0.65); o.rotation.set(t + i, 0, i); o.scale.setScalar(k * Math.min(1, u * 6, (1 - u) * 5)) }}><capsuleGeometry args={[0.07, 0.17, 10, 18]} /></Agnir>
    <Merki key={lykill} position={[0, -2.95, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Hormonin = ({ v }: Senueigindi) => <Stjornin hvad={v ? 1 : 0} lykill={'h' + v} merki={v ? 'Kirtlarnir fá litla örvun' : 'Framhlutinn stýrir kirtlunum'} />
export const Lyfin = ({ v }: Senueigindi) => <Stjornin hvad={v ? 2 : 1} lykill={'l' + v} merki={v ? 'Lyf koma í stað hormónanna' : 'Hormónin vantar'} />

/* ---------- Biðin eftir greiningu ---------- */
export function Timinn({ v }: Senueigindi) {
  const t0 = useTimi(v), n = v ? 20 : 21, b = 7, nu = () => (v ? 20.5 : 22) * S(t0.current % 9, 0.3, 6), c = useMemo(() => ({ a: new THREE.Color('#4a4468'), b: new THREE.Color(v ? '#e8b040' : FRAM), g: new THREE.Color('#78d0a8') }), [v])
  return <Rammi y={0.35} snu={[0.12, -0.16, 0]}>
    <Agnir key={v} n={n} litur="#fff" lita={(i, q) => { const k = S(nu() - i, 0, 0.9); q.copy(c.a).lerp(v ? (i === 19 ? c.g : c.b) : i < 16 ? c.b : new THREE.Color('#8a6a78'), k) }} f={(i, t, o) => { const k = S(nu() - i, 0, 0.9); o.position.set(((i % b) - 3) * 0.78, (1 - Math.floor(i / b)) * 1.05, 0.2 * k * Math.sin(Math.PI * Math.min(1, Math.max(0, nu() - i)))); o.rotation.y = v ? Math.PI * k : 0.15 * Math.sin(t + i); o.scale.setScalar(0.85 + 0.15 * k) }}>{v ? <boxGeometry args={[0.6, 0.78, 0.12]} /> : <capsuleGeometry args={[0.2, 0.36, 12, 24]} />}</Agnir>
    <Merki key={'m' + v} position={[0, -2.6, 0]} texti={v ? 'Nær 20 ár að meðaltali' : '16 af 21 innan 10 daga'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Tölur ---------- */
const TOL = [[85, 'Þreyta og máttleysi: 85 af 100', '#e8b040'], [73, 'Blæðingar byrja ekki aftur: 73 af 100', '#d878a8'], [65, 'Engin mjólk: 65 af 100', '#e0c8a8']] as const
export const Tolur = ({ v }: Senueigindi) => <Punktar key={v} n={100} b={20} lit={TOL[v][0]} c={TOL[v][2]} merki={TOL[v][1]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c="#d878a8" merki="Ein kona í 20 svona hópum" />

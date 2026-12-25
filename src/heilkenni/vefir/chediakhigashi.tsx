import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { FRUMA, Laekning } from './wiskottaldrich'

const KORN = '#b85ac0', FRUMULITUR = '#c8a8d0', KJARNI = '#6a4a98', BAKT = '#90b850', LITAREFNI = '#4a2a20', FLOGUKORN = '#f0a848'
const glaer = (c: string, o: number) => <meshPhysicalMaterial color={c} transparent opacity={o} depthWrite={false} roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} />
/** Korn i í frumu. k 0: mörg lítil og dreifð, 1: þau renna saman í fá stór. */
const RISAR: [number, number, number][] = [[-1.05, 0.75, 0.75], [0.95, 0.9, 0.7], [1.15, -0.55, 0.8], [-0.75, -0.95, 0.85], [0.2, -1.2, 0.8]]
function korn(i: number, n: number, k: number, t: number, o: THREE.Object3D, R = 1.55) {
  const w = i * 2.39996, y = 1 - (2 * (i + 0.5)) / n, h = Math.sqrt(1 - y * y), r = R * (0.72 + 0.28 * slembi(i, 1231)), q = RISAR[i % 5], s = S(k, 0.35 * slembi(i, 1232), 0.35 * slembi(i, 1232) + 0.6)
  const x = Math.cos(w) * h * r + 0.04 * Math.sin(t + i), z = Math.sin(w) * h * r
  o.position.set(x + (q[0] - x) * s, y * r + (q[1] - y * r) * s, z + (q[2] - z) * s)
  /* Fyrsta kornið í hverjum hópi stækkar, hin renna inn í það. */
  o.scale.setScalar(i < 5 ? 0.11 + 0.31 * S(k, 0.3, 1) : 0.11 * (1 - S(s, 0.8, 1)))
}
function Kjarni({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) { return <group position={[x, y, -0.15]} scale={s}>{[[-0.45, 0.2], [0.05, -0.18], [0.5, 0.2]].map(([a, b], i) => <mesh key={i} geometry={FRUMA} position={[a, b, 0]} scale={0.42} raycast={() => null}><Mott c={KJARNI} /></mesh>)}</group> }

export function Kornin({ v }: Senueigindi) {
  const k = useMjukt(v, 0.6), ref = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = 0.3 * Math.sin(clock.elapsedTime * 0.4) })
  return <Rammi y={0.35} snu={[0.08, -0.15, 0]}><group ref={ref}>
    <mesh geometry={FRUMA} scale={2.05} renderOrder={5} raycast={() => null}>{glaer(FRUMULITUR, 0.26)}</mesh><Kjarni />
    <Agnir n={120} litur={KORN} ljos={0.12} f={(i, t, o) => korn(i, 120, k.current, t, o)}><sphereGeometry args={[1, 28, 20]} /></Agnir>
  </group>
    <Merki position={[-2.2, 1.95, 0]} texti="Hvítfruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.8, 0]} texti={v ? 'Fá og risastór korn' : 'Mörg lítil korn'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Bakterían í átbólunni ---------- */
/** Lota: bakterían er gleypt, kornin nálgast og tæmast í bóluna. v 1: risakornin tæmast ekki. */
export function Drapid({ v }: Senueigindi) {
  const t0 = useTimi(v), g = useNet('sjuk'), L = 9, q = () => t0.current % L, bola = useRef<THREE.Mesh>(null), bakt = useRef<THREE.Group>(null), efni = useRef<THREE.MeshPhysicalMaterial>(null)
  const heil = useMemo(() => new THREE.Color(BAKT), []), daud = useMemo(() => new THREE.Color('#5a5548'), []), inn = () => S(q(), 0.2, 2), eyd = () => (v ? 0 : S(q(), 4.4, 6.8)), M: [number, number, number] = [0.55, 0.1, 0.55]
  useFrame(({ clock }) => { const t = clock.elapsedTime, a = inn(); bola.current?.scale.setScalar(0.78 * S(q(), 1.4, 2.1) * (1 + 0.03 * Math.sin(t * 2))); if (bakt.current) { bakt.current.position.set(M[0] + 3 * (1 - a), M[1] + 1.3 * (1 - a), M[2]); bakt.current.rotation.set(0.3 * t * (1 - eyd()), 0.4 * t, 0.6 + 0.15 * Math.sin(t * 2) * (1 - eyd())); bakt.current.scale.setScalar(0.42 * (1 - 0.65 * eyd()) * S(q(), 0, 0.3)) } if (efni.current) efni.current.color.copy(heil).lerp(daud, eyd()) })
  return <Rammi y={0.35} snu={[0.08, -0.15, 0]}>
    <mesh geometry={FRUMA} scale={[2.15, 2, 1.9]} renderOrder={5} raycast={() => null}>{glaer(FRUMULITUR, 0.24)}</mesh><Kjarni x={-0.95} y={0.45} s={0.95} />
    <mesh ref={bola} position={M} renderOrder={4} raycast={() => null}><sphereGeometry args={[1, 40, 30]} />{glaer('#90b8e0', 0.32)}</mesh>
    <group ref={bakt}><mesh geometry={g.bakt} raycast={() => null}><meshPhysicalMaterial ref={efni} color={BAKT} roughness={0.55} clearcoat={0.3} envMapIntensity={0.3} /></mesh></group>
    {v ? <Agnir n={4} litur={KORN} ljos={0.12} f={(i, t, o) => { const w = 0.7 + i * 1.57, r = 1.38 - 0.16 * S(q(), 2.2, 3.4) + 0.05 * Math.sin(t * 2 + i); o.position.set(M[0] + Math.cos(w) * r * (i === 1 || i === 2 ? 1.05 : 0.8), M[1] + Math.sin(w) * r * 0.95, 0.65); o.scale.setScalar(0.36) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
      : <Agnir n={34} litur={KORN} ljos={0.15} f={(i, t, o) => { const w = i * 2.4, a = S(q(), 2 + 1.6 * slembi(i, 1241), 3.4 + 1.6 * slembi(i, 1241)), r = 1.35 + 0.25 * slembi(i, 1242); o.position.set(M[0] + Math.cos(w) * (r - (r - 0.62) * a), M[1] + Math.sin(w) * (r - (r - 0.62) * a), 0.65 + 0.1 * Math.sin(t + i)); o.scale.setScalar(0.12 * (1 - S(a, 0.9, 1))) }}><sphereGeometry args={[1, 20, 16]} /></Agnir>}
    <Agnir n={70} litur="#c870d0" ljos={0.12} r={0.045} f={(i, t, o) => { const a = v ? 0 : S(q(), 3 + 1.4 * slembi(i, 1243), 3.6 + 1.4 * slembi(i, 1243)); if (a < 0.03) return false; const w = i * 2.4 + t * 0.6, r = 0.68 * Math.sqrt(slembi(i, 1244)); o.position.set(M[0] + Math.cos(w) * r, M[1] + Math.sin(w) * r, M[2] + 0.35); o.scale.setScalar(a) }} />
    <Merki position={[-2.3, 1.9, 0]} texti="Átfruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.8, 0]} texti={v ? 'Kornin tæmast illa og bakterían lifir' : 'Kornin tæmast og bakterían deyr'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Hárið ---------- */
export function Harid({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), efni = useRef<THREE.MeshPhysicalMaterial>(null), a = useMemo(() => new THREE.Color('#8a5a38'), []), b = useMemo(() => new THREE.Color('#b8b4bc'), []), ref = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { efni.current?.color.copy(a).lerp(b, k.current); if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.12 })
  return <Rammi y={0.35} snu={[0.12, -0.2, -0.32]}><group ref={ref}>
    <mesh renderOrder={5} raycast={() => null}><cylinderGeometry args={[1, 1, 5, 64, 1, true]} /><meshPhysicalMaterial ref={efni} color="#8a5a38" transparent opacity={0.42} depthWrite={false} roughness={0.35} clearcoat={0.6} side={THREE.DoubleSide} envMapIntensity={0.4} /></mesh>
    {/* Hreistur á yfirborði hársins */}
    <Agnir n={9} litur="#e0d0c0" ljos={0.05} f={(i, _t, o) => { o.position.y = -2.2 + i * 0.55; o.rotation.x = Math.PI / 2 + 0.08 * Math.sin(i * 3) }}><torusGeometry args={[1.01, 0.014, 8, 80]} /></Agnir>
    {/* Litarefni: jafnt dreift eða í kekkjum */}
    <Agnir n={420} litur={LITAREFNI} ljos={0.03} f={(i, _t, o) => { const w = i * 2.4, r = 0.86 * Math.sqrt(slembi(i, 1251)), y = -2.4 + 4.8 * slembi(i, 1252), j = i % 24, s = S(k.current, 0.3 * slembi(i, 1253), 0.3 * slembi(i, 1253) + 0.65), wj = j * 2.4, rj = 0.6 * Math.sqrt(slembi(j, 1254)), yj = -2.3 + 4.6 * ((j + 0.5) / 24), e = 0.1 * Math.cbrt(slembi(i, 1255)); const x1 = Math.cos(wj) * rj + Math.cos(w) * e, y1 = yj + Math.sin(i * 1.7) * e * 1.4, z1 = Math.sin(wj) * rj + Math.sin(w) * e; if (slembi(i, 1256) < 0.45 * k.current) return false; o.position.set(Math.cos(w) * r * (1 - s) + x1 * s, y * (1 - s) + y1 * s, Math.sin(w) * r * (1 - s) + z1 * s); o.scale.set(1, 1.7, 1) }}><sphereGeometry args={[0.042, 12, 10]} /></Agnir>
  </group>
    <Merki key={v} position={[-1.05, -3.35, 0]} texti={v ? 'Litarefnið í kekkjum, hárið silfrað' : 'Litarefnið dreifist jafnt'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Blóðflögurnar ---------- */
/** v 0: flögurnar losa boð og fleiri koma. v 1: kornin vantar og tappinn verður gisinn. */
export function Flogurnar({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), t0 = useTimi(v), k = useMjukt(v, 1), n = 40
  const saeti = (i: number) => [(slembi(i, 1261) - 0.5) * 1.9 * (1 - 0.5 * (i / n)), -1.05 + 1.35 * (i / n), 0.5 * (slembi(i, 1262) - 0.4)] as const
  const kemur = (i: number) => (v && i > 11 ? 0 : S(t0.current, 0.2 + i * 0.09, 1.2 + i * 0.09))
  return <Rammi y={0.35} snu={[0.14, -0.15, 0]}>
    {/* Æðaveggur með gati */}
    <Agnir n={20} litur="#b8606a" ljos={0.05} f={(i, _t, o) => { const r = i % 2, x = -3.1 + Math.floor(i / 2) * 0.69; if (Math.abs(x) < 0.7) return false; o.position.set(x, -1.35, r ? 0.45 : -0.35); o.scale.set(0.38, 0.15, 0.42) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={n} litur="#d8c0a0" ljos={0.06} f={(i, t, o) => { const p = saeti(i), a = kemur(i), u = (slembi(i, 1263) + t * 0.07) % 1; if (a > 0.02) { o.position.set(p[0] - 3 * (1 - a), p[1] + 1.8 * (1 - a), p[2]); o.scale.setScalar(0.27) } else { o.position.set(-3.6 + 7.2 * u, 0.3 + 1.5 * slembi(i, 1264), p[2]); o.scale.setScalar(0.25 * Math.min(1, u * 8, (1 - u) * 8)) } o.rotation.set(i, i * 2, 0.1 * Math.sin(t + i)) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
    {/* Boð úr kornum flagnanna */}
    <Agnir n={110} litur={FLOGUKORN} ljos={0.4} r={0.045} f={(i, t, o) => { if (slembi(i, 1265) > 1 - 0.95 * k.current || t0.current < 0.8) return false; const u = (slembi(i, 1266) + t * 0.22) % 1, w = Math.PI * slembi(i, 1267), r = 0.4 + 1.9 * u; o.position.set(Math.cos(w) * r * 1.2, -0.7 + Math.sin(w) * r, 0.6); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* Blóð sem sleppur út um gatið */}
    <Agnir n={26} litur="#c03038" ljos={0.08} f={(i, t, o) => { const lek = v ? 1 : 1 - S(t0.current, 1, 4); if (slembi(i, 1268) > lek) return false; const u = (slembi(i, 1269) + t * 0.13) % 1, x = (slembi(i, 1270) - 0.5) * 0.9; o.position.set(x * (1 + 1.6 * S(u, 0.5, 1)), 0.7 - 3.1 * u, 0.3 + 0.3 * slembi(i, 1271)); o.rotation.set(i, t + i, 0); o.scale.setScalar(0.17 * Math.min(1, u * 6, (1 - u) * 6)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki position={[-2.3, -2, 0]} texti="Æðaveggur" flokkur="daufur" />
    <Merki key={v} position={[0, -3, 0]} texti={v ? 'Kornin vantar og tappinn verður gisinn' : 'Boðin kalla á fleiri flögur'} flokkur="fremst" />
  </Rammi>
}

export const Erfdir = ({ v }: Senueigindi) => <Vikjandi v={v} nr={1} haed={-0.62} merki={['Tvö heil gen: 25% líkur', 'Eitt breytt gen, arfberi: 50% líkur', 'Tvö breytt gen: 25% líkur']} />
export const Medferdin = ({ v, ...a }: Senueigindi) => <Laekning v={v} {...a} smatt={1} merki={v ? undefined : 'Sýklalyf verja gegn bakteríum'} />
export const Fjoldinn = () => <Punktar n={500} b={25} lit={500} c="#b0a8c8" merki="Færri en 500 í öllum heiminum" />

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { litningsnet } from '../Litningar'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'
import { FRUMA } from './wiskottaldrich'

const VOKVI = '#4a90c8', VERM = '#e0a070', STOFN = '#c8b090', HVEL = '#9a8a98'
type P2 = [number, number]
const plata = (p: P2[], d: number) => new THREE.ExtrudeGeometry(new THREE.Shape(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(140).map((q) => new THREE.Vector2(q.x, q.y))), { depth: d, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 5 })

/* ---------- Sneið eftir miðju höfuðsins. Andlitið snýr til vinstri. ---------- */
interface Stada { x: number; y: number; r: number; s: number; f: number }
const HEILT: Stada = { x: 1.04, y: 0, r: 0, s: 1.28, f: 0.94 }, DW: Stada = { x: 0.52, y: 1.12, r: 0.95, s: 0.5, f: 1.24 }, BLAKE: Stada = { x: 1.02, y: 0.34, r: 0.32, s: 1.16, f: 1.14 }, MCM: Stada = { x: 1.02, y: 0.12, r: 0, s: 1.26, f: 1.26 }
function Sneidin({ a, lykill, merki }: { a: Stada; lykill: string; merki: string }) {
  const x = useMjukt(a.x, 0.9), y = useMjukt(a.y, 0.9), r = useMjukt(a.r, 0.9), s = useMjukt(a.s, 0.9), f = useMjukt(a.f, 0.9), ver = useRef<THREE.Group>(null), gróf = useRef<THREE.Group>(null)
  const G = useMemo(() => ({
    hvel: plata([[-2.5, 0.75], [-2.45, 1.7], [-1.5, 2.5], [0, 2.75], [1.5, 2.45], [2.55, 1.6], [2.45, 0.9], [1.2, 1.35], [0, 1.45], [-0.75, 1.05], [-1.5, 0.45]], 0.2),
    stofn: plata([[-0.85, 1.5], [-0.35, 1.55], [-0.2, 0.95], [-0.22, 0.3], [-0.32, -0.45], [-0.3, -1.4], [-0.3, -2.35], [-0.72, -2.35], [-0.78, -1.35], [-0.88, -0.6], [-1.3, -0.15], [-1.3, 0.45], [-0.9, 0.85]], 0.42),
    grof: plata([[0, 1.3], [0.9, 1.3], [1.75, 0.85], [2.05, 0.05], [1.75, -0.85], [1.0, -1.4], [0.15, -1.75], [-0.1, -1.0], [-0.02, 0]], 0.16),
    vermis: plata([[-0.78, 0.02], [-0.4, 0.62], [0.2, 0.86], [0.75, 0.5], [0.85, -0.1], [0.5, -0.7], [-0.1, -0.86], [-0.5, -0.5]], 0.26),
    tre: ([[[-0.6, 0.02], [0, 0.05], [0.65, 0.12]], [[-0.15, 0.04], [0.05, 0.4], [0.2, 0.7]], [[-0.1, 0.03], [0.1, -0.35], [0.1, -0.7]], [[0.15, 0.07], [0.4, 0.3], [0.58, 0.45]], [[0.15, 0.05], [0.38, -0.2], [0.55, -0.42]], [[-0.35, 0.03], [-0.3, 0.3], [-0.22, 0.52]], [[-0.3, 0.02], [-0.28, -0.25], [-0.25, -0.5]]] as P2[][]).map((p) => slanga(p.map(([a, b]): P3 => [a, b, 0.32]), 0.035, 30)),
    kupa: slanga(Array.from({ length: 40 }, (_, i): P3 => { const w = -2.05 + (i / 39) * 5.1; return [2.85 * Math.cos(w) * (w < -0.9 ? 1 - 0.28 * (-0.9 - w) : 1), 0.45 + 2.6 * Math.sin(w), 0] }), 0.1, 160),
  }), [])
  useFrame(({ clock }) => { if (ver.current) { ver.current.position.set(x.current, y.current, 0.2); ver.current.rotation.z = r.current; ver.current.scale.set(s.current, s.current, 1) } if (gróf.current) { const p = f.current + 0.008 * Math.sin(clock.elapsedTime * 5); gróf.current.scale.set(p, 0.75 * p + 0.25, 1) } })
  return <Rammi y={0.3} snu={[0.06, -0.16, 0]}>
    <mesh geometry={G.kupa} raycast={() => null}><Mott c="#b0a898" /></mesh>
    <mesh geometry={G.hvel} position={[0, 0.12, -0.25]} raycast={() => null}><Mott c={HVEL} /></mesh>
    <group ref={gróf} position={[-0.02, 0, 0]}><mesh geometry={G.grof} raycast={() => null}><meshPhysicalMaterial color={VOKVI} emissive={VOKVI} emissiveIntensity={0.12} roughness={0.35} clearcoat={0.5} envMapIntensity={0.3} /></mesh></group>
    <mesh geometry={G.stofn} raycast={() => null}><Mott c={STOFN} /></mesh>
    <group ref={ver}><mesh geometry={G.vermis} raycast={() => null}><Mott c={VERM} /></mesh>{G.tre.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><Mott c="#f0dcc0" /></mesh>)}</group>
    <Agnir n={34} litur="#a8d8f0" ljos={0.3} r={0.035} f={(i, t, o) => { const p = f.current, w = i * 2.4 + t * 0.12, q = Math.sqrt(slembi(i, 2501)); o.position.set((0.95 + Math.cos(w) * q * 0.85) * p, -0.15 + Math.sin(w) * q * 1.1 * p, 0.3) }} />
    <Merki key={lykill} position={[0, -2.95, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Myndin = ({ v }: Senueigindi) => <Sneidin a={v ? DW : HEILT} lykill={'m' + v} merki={v ? 'Vökvi fyllir upp í rýmið' : 'Hnykilormurinn lokar þakinu yfir hólfinu'} />
export const Rofid = ({ v }: Senueigindi) => <Sneidin a={[MCM, BLAKE, DW][v]} lykill={'r' + v} merki={['Hnykilormurinn heill, meira pláss fyrir aftan', 'Hnykilormurinn heill en ýtist upp', 'Hnykilormurinn lítill og snúinn'][v]} />

/* ---------- Þroskinn í fóstri, séð aftan frá ---------- */
export function Throskinn({ v }: Senueigindi) {
  const t0 = useTimi(v), H = useRef<(THREE.Mesh | null)[]>([]), bl = useRef<THREE.Mesh>(null), L = 9, u = () => Math.min(1, (t0.current % L) / 5.5)
  useFrame(({ clock }) => { const a = S(u(), 0, 0.7), t = clock.elapsedTime; H.current.forEach((m, i) => { if (m) { const h = i ? 1 : -1; m.position.set(h * (2.1 - (v ? 0.55 : 0.85) * a), v ? 0.25 * a : 0, 0); m.rotation.z = h * (v ? 0.35 : 0.1) * a; m.scale.set(0.75 + 0.42 * a, 0.7 + 0.35 * a, 0.75) } }); if (bl.current) { const s = v ? S(u(), 0.3, 1) : 0; bl.current.visible = s > 0.02; bl.current.scale.set(0.9 * s + 0.01, 1.05 * s + 0.01, 0.8 * s + 0.01); bl.current.scale.multiplyScalar(1 + 0.02 * Math.sin(t * 4)) } })
  return <Rammi y={0.35} snu={[0.1, -0.16, 0]}>
    {[0, 1].map((i) => <mesh key={i} ref={(m) => { H.current[i] = m }} geometry={FRUMA} raycast={() => null}><Mott c="#a898b0" /></mesh>)}
    {/* Hnykilormurinn myndast ofan frá og niður */}
    <Agnir n={9} litur={VERM} ljos={0.05} f={(i, t, o) => { if (v && i > 2) return false; const s = S(u(), 0.3 + i * 0.07, 0.5 + i * 0.07); if (s < 0.03) return false; o.position.set(0, (v ? 1.35 : 1.0) - i * 0.25, 0.42 - 0.02 * (i - 4) ** 2); o.scale.set((0.42 + 0.12 * Math.sin(i * 0.8)) * s, 0.16 * s, 0.35 * s * (1 + 0.02 * Math.sin(t * 2 + i))) }}><sphereGeometry args={[1, 28, 18]} /></Agnir>
    <mesh ref={bl} geometry={FRUMA} position={[0, -0.55, 0.35]} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color={VOKVI} transparent opacity={0.45} depthWrite={false} roughness={0.25} clearcoat={0.5} /></mesh>
    <mesh position={[0, -0.9, -0.75]} raycast={() => null}><capsuleGeometry args={[0.32, 2.2, 12, 28]} /><Mott c={STOFN} /></mesh>
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Neðri hlutinn myndast ekki' : 'Helmingarnir vaxa saman'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Vökvinn í heilahólfunum ---------- */
const HLID: P3[] = [[-0.38, 1.0, 0.95], [-0.5, 1.45, 0.45], [-0.68, 1.45, -0.5], [-1.05, 0.85, -0.95], [-1.2, 0.3, -0.4], [-1.12, 0.12, 0.35]]
const spegill = (p: P3[]): P3[] => p.map(([x, y, z]) => [-x, y, z])
/** Rör sem þenst út eftir normalvigrum sínum og lokast mjúklega í endana. */
function Hlidarholf({ p, k }: { p: P3[]; k: { current: number } }) {
  const [g, a, n, e] = useMemo(() => { const g = slanga(p, 1, 60), pos = g.attributes.position as THREE.BufferAttribute, n = (g.attributes.normal.array as Float32Array).slice(), a = (pos.array as Float32Array).slice(), e = new Float32Array(pos.count); for (let i = 0; i < pos.count; i++) { const u = Math.floor(i / 17) / 60; e[i] = Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 6)); for (let j = 0; j < 3; j++) a[i * 3 + j] -= n[i * 3 + j] } return [g, a, n, e] as const }, [p])
  useFrame(() => { const q = g.attributes.position as THREE.BufferAttribute, r = 0.15 + 0.27 * k.current; for (let i = 0; i < q.count; i++) q.setXYZ(i, a[i * 3] + n[i * 3] * r * e[i], a[i * 3 + 1] + n[i * 3 + 1] * r * e[i], a[i * 3 + 2] + n[i * 3 + 2] * r * e[i]); q.needsUpdate = true })
  return <mesh geometry={g} renderOrder={4} raycast={() => null}><Vatn /></mesh>
}
const Vatn = () => <meshPhysicalMaterial color={VOKVI} transparent opacity={0.42} depthWrite={false} roughness={0.3} clearcoat={0.5} side={THREE.DoubleSide} />
type Hattur = 'opid' | 'stifla' | 'slanga' | 'gat'
function Holfin({ h, merki }: { h: Hattur; merki: string }) {
  const k = useMjukt({ opid: 0, stifla: 1, slanga: 0.35, gat: 0.4 }[h], 0.5), bl = useMjukt(h === 'opid' ? 0 : h === 'stifla' ? 1 : 0.8, 0.6), hofud = useRef<THREE.Mesh>(null), th = useRef<THREE.Mesh>(null), fj = useRef<THREE.Mesh>(null), snu = useRef<THREE.Group>(null)
  const G = useMemo(() => { const v = spegill(HLID); return { v, tengi: [slanga([[-0.42, 1.12, 0.6], [-0.2, 0.95, 0.4], [0, 0.75, 0.25]], 0.06, 24), slanga([[0.42, 1.12, 0.6], [0.2, 0.95, 0.4], [0, 0.75, 0.25]], 0.06, 24), slanga([[0, 0.25, -0.1], [0, -0.2, -0.35], [0, -0.65, -0.5]], 0.07, 30)], leid: [HLID, v].map((q) => new THREE.CatmullRomCurve3([q[4], q[3], q[2], q[1], [0, 0.75, 0.25], [0, 0.3, -0.05], [0, -0.25, -0.38], [0, -0.9, -0.5]].map((r) => new THREE.Vector3(...(r as P3))))), ut: new THREE.CatmullRomCurve3([[0, -0.9, -0.5], [0, -1.5, -0.7], [0, -1.3, -1.6], [0, 0.4, -2.1], [0, 1.8, -1.3], [0, 2.1, 0.2]].map((r) => new THREE.Vector3(...(r as P3)))), slanga: new THREE.CatmullRomCurve3([[0.68, 1.4, -0.4], [1.35, 1.75, -0.4], [2.05, 1.1, -0.2], [2.2, -0.6, 0], [2.1, -2.3, 0.2]].map((r) => new THREE.Vector3(...(r as P3)))), gat: new THREE.CatmullRomCurve3([[0, 0.55, 0.3], [0, 0.05, 0.55], [0, -0.7, 0.75], [0, -1.8, 0.4]].map((r) => new THREE.Vector3(...(r as P3)))) } }, [])
  const ror = useMemo(() => new THREE.TubeGeometry(G.slanga, 90, 0.075, 14), [G])
  useFrame(({ clock }) => { const t = clock.elapsedTime, a = k.current, p = 1 + 0.012 * Math.sin(t * 5); if (hofud.current) hofud.current.scale.set(1.75 + 0.28 * a, 1.9 + 0.22 * a, 2.05 + 0.25 * a); if (th.current) th.current.scale.set((0.12 + 0.16 * a) * p, (0.4 + 0.1 * a) * p, 0.45 + 0.1 * a); if (fj.current) { const b = bl.current; fj.current.scale.set((0.28 + 0.62 * b) * p, (0.34 + 0.45 * b) * p, 0.22 + 0.5 * b); fj.current.position.set(0, -0.95 - 0.1 * b, -0.5 - 0.4 * b) } if (snu.current) snu.current.rotation.y = -0.6 + 0.35 * Math.sin(t * 0.35) })
  return <Rammi y={0.35} snu={[0.1, 0, 0]}>
    <group ref={snu}>
      <mesh ref={hofud} geometry={FRUMA} position={[0, 0.35, -0.05]} renderOrder={6} raycast={() => null}><meshPhysicalMaterial color="#c8a0b4" transparent opacity={0.13} depthWrite={false} roughness={0.7} /></mesh>
      <Hlidarholf p={HLID} k={k} /><Hlidarholf p={G.v} k={k} />
      <mesh ref={th} geometry={FRUMA} position={[0, 0.55, 0.12]} renderOrder={4} raycast={() => null}><Vatn /></mesh><mesh ref={fj} geometry={FRUMA} renderOrder={4} raycast={() => null}><Vatn /></mesh>
      {G.tengi.map((g, i) => <mesh key={i} geometry={g} renderOrder={4} raycast={() => null}><Vatn /></mesh>)}
      <Agnir n={110} litur="#a8dcf8" ljos={0.4} r={0.045} f={(i, t, o) => {
        const u = (slembi(i, 2511) + t * (h === 'opid' ? 0.07 : 0.035)) % 1, c = G.leid[i % 2], j = 0.06 + 0.12 * k.current, w = i * 2.4
        if (h === 'opid') { if (u < 0.6) c.getPoint(u / 0.6, o.position); else G.ut.getPoint((u - 0.6) / 0.4, o.position) }
        else if (h === 'slanga' && i % 2) { if (u < 0.35) G.leid[1].getPoint(0.4 * (u / 0.35), o.position); else { G.slanga.getPoint((u - 0.35) / 0.65, o.position); o.scale.setScalar(Math.min(1, (1 - u) * 10)); return } }
        else if (h === 'gat' && i % 3) { if (u < 0.55) c.getPoint(0.57 * (u / 0.55), o.position); else G.gat.getPoint((u - 0.55) / 0.45, o.position) }
        else { c.getPoint(Math.min(1, u * 1.3), o.position); if (u > 0.77) { const r = 0.5 * Math.sqrt(slembi(i, 2512)); o.position.x += Math.cos(w + t * 0.3) * r * S(u, 0.77, 0.85); o.position.y += Math.sin(w + t * 0.3) * r * 0.8 * S(u, 0.77, 0.85); o.position.z -= 0.35 } }
        o.position.x += j * Math.cos(w); o.position.y += j * Math.sin(w); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10))
      }} />
      {h === 'slanga' && <mesh geometry={ror} renderOrder={7} raycast={() => null}><meshPhysicalMaterial color="#e8e0c8" transparent opacity={0.45} depthWrite={false} roughness={0.4} /></mesh>}
      {h === 'gat' && <mesh position={[0, 0.1, 0.52]} rotation={[0.9, 0, 0]} raycast={() => null}><torusGeometry args={[0.15, 0.04, 14, 36]} /><Mott c="#f0c850" /></mesh>}
    </group>
    <Merki key={h} position={[0, -2.95, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Vokvinn = ({ v }: Senueigindi) => <Holfin h={v ? 'stifla' : 'opid'} merki={v ? 'Vökvinn safnast fyrir' : 'Vökvinn rennur út í kringum heilann'} />
export const Medferdin = ({ v }: Senueigindi) => <Holfin h={v ? 'gat' : 'slanga'} merki={v ? 'Nýtt op í þriðja heilahólfi' : 'Slanga leiðir vökvann niður í kvið'} />

/* ---------- Genin ---------- */
export function Genin({ v }: Senueigindi) {
  const t0 = useTimi(v), X = useMemo(() => [3, 6].map((n) => litningsnet(n, 0.0165)), []), hop = useRef<(THREE.Group | null)[]>([]), hr = useRef<(THREE.MeshPhysicalMaterial | null)[]>([])
  const HAED = useMemo(() => X.map((g, i) => { g.computeBoundingBox(); const h = g.boundingBox!.max.y; return i ? h - 1.6 * 0.0165 - 0.05 : h - 147 * 0.0165 }), [X])
  useFrame(({ clock }) => { const t = clock.elapsedTime; hop.current.forEach((m, i) => { if (m) { m.rotation.y = 0.5 * Math.sin(t * 0.5 + i); m.scale.setScalar(S(t0.current, 0, 0.6) * (i === v ? 1.08 : 0.92)) } }); hr.current.forEach((e, i) => { if (e) e.emissiveIntensity = i === v ? 0.4 + 0.2 * Math.sin(t * 3) : 0.03 }) })
  return <Rammi y={0.35} snu={[0.05, -0.1, 0]}>
    {X.map((g, i) => <group key={i} ref={(m) => { hop.current[i] = m }} position={[i ? 1.3 : -1.3, 0.1, 0]}><mesh geometry={g} raycast={() => null}><meshPhysicalMaterial color={i === v ? ['#c08a70', '#7a90c0'][i] : '#5a5468'} vertexColors roughness={0.5} clearcoat={0.3} envMapIntensity={0.3} /></mesh><mesh position={[0, HAED[i], 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[0.15, 0.05, 14, 36]} /><meshPhysicalMaterial ref={(m) => { hr.current[i] = m }} color="#f0a040" emissive="#f0a040" roughness={0.5} /></mesh></group>)}
    <Merki position={[-1.3, 2.15, 0]} texti="Litningur 3" flokkur="daufur" /><Merki position={[1.3, 2.15, 0]} texti="Litningur 6" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'FOXC1' : 'ZIC1 og ZIC4'} flokkur="fremst" />
  </Rammi>
}
export const Tolur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[80, 60, 23][v]} lit={[VOKVI, '#c8904a', '#b070c0'][v]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={VOKVI} merki="Einn í 10 til 35 svona hópum" />

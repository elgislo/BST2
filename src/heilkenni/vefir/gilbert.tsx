import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Glerheili, Punktar, Undir } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S, UPP } from '../Rammi'
import { RAUTT } from '../Sia'

const BILI = '#e8b030', BUID = '#8ac05a', ENS = '#4a9ab0', ALB = '#e0d8c0', LYF = '#b070d0'
const Gler = ({ c, o = 0.3 }: { c: string; o?: number }) => <meshPhysicalMaterial color={c} transparent opacity={o} depthWrite={false} roughness={0.55} envMapIntensity={0.3} side={THREE.DoubleSide} />

/** Frá rauðu blóðkorni út í gall: blóðæð til vinstri, lifrarfruma í miðju og gallgangur til hægri. */
export function Leidin({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), a = useMjukt(v, 1.2)
  return <Rammi y={0.35} snu={[0.1, -0.2, 0]}>
    <mesh position={[-2.4, 0, 0]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.95, 0.95, 4.2, 48, 1, true]} /><Gler c="#b04a50" /></mesh>
    <mesh position={[0.45, 0, 0]} scale={[1.35, 1.55, 1]} renderOrder={4} raycast={() => null}><icosahedronGeometry args={[1, 3]} /><Gler c="#b0604a" o={0.34} /></mesh>
    <mesh position={[0.35, -0.55, -0.1]} raycast={() => null}><sphereGeometry args={[0.38, 36, 28]} /><Mott c="#6a3a80" /></mesh>
    <mesh position={[2.75, 0, 0]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.45, 0.45, 4.2, 40, 1, true]} /><Gler c="#6a9a4a" /></mesh>
    <Agnir n={9} litur={RAUTT} ljos={0.1} f={(i, t, o) => { const u = (i / 9 + t * 0.05) % 1, k = 1 - S(u, 0.55, 0.7); if (k < 0.03) return false; o.position.set(-2.4 + (slembi(i, 1) - 0.5) * 0.9, 2.1 - u * 4.2, (slembi(i, 2) - 0.5) * 0.7); o.rotation.set(i, t * 0.5 + i, 0); o.scale.setScalar(0.42 * Math.min(1, u * 8) * k) }}><primitive object={g.raudkorn} attach="geometry" /></Agnir>
    {/* Albúmín með bilirúbíni á */}
    <Agnir n={16} litur={ALB} ljos={0.06} r={0.17} f={(i, t, o) => { const u = (i / 16 + t * 0.06) % 1; o.position.set(-2.4 + (slembi(i, 3) - 0.5) * 1.1, 2 - u * 4, 0.45 + (slembi(i, 4) - 0.5) * 0.5); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><icosahedronGeometry args={[0.17, 2]} /></Agnir>
    <Agnir n={16} litur={BILI} ljos={0.3} r={0.075} f={(i, t, o) => { const u = (i / 16 + t * 0.06) % 1; o.position.set(-2.4 + (slembi(i, 3) - 0.5) * 1.1 + 0.12, 2 - u * 4 + 0.1, 0.6 + (slembi(i, 4) - 0.5) * 0.5); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    {/* Yfir í lifrarfrumuna */}
    <Agnir n={34} litur={BILI} ljos={0.3} r={0.075} f={(i, t, o) => { const u = (slembi(i, 5) + t * 0.13) % 1; if (slembi(i, 6) > 0.4 + 0.6 * (1 - a.current)) return false; o.position.set(-1.9 + u * 2.2, (slembi(i, 7) - 0.5) * 1.5 * (1 - 0.6 * u), 0.5); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }} />
    <Agnir n={7} litur={ENS} ljos={0.12} f={(i, t, o) => { const w = (i / 7) * 6.283; o.position.set(0.5 + Math.cos(w) * 0.38, 0.35 + Math.sin(w) * 0.38, 0.45); o.rotation.set(t * 0.2 + i, i, 0); o.scale.setScalar(0.95) }}><torusGeometry args={[0.12, 0.055, 12, 20, 4.6]} /></Agnir>
    <Agnir n={60} litur={BUID} ljos={0.28} r={0.075} f={(i, t, o) => { const m = a.current; if (slembi(i, 8) > 0.25 + 0.75 * m) return false; const u = (slembi(i, 9) + t * 0.1) % 1, p = S(u, 0, 0.45); o.position.set(0.6 + 2.15 * p, 0.35 * (1 - p) + (slembi(i, 10) - 0.5) * 0.7 * p - 2 * S(u, 0.45, 1), 0.45 * (1 - 0.5 * p)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }} />
    <Merki position={[-2.4, 2.45, 0]} texti="Blóð" flokkur="daufur" /><Merki position={[0.45, 1.95, 0]} texti="Lifrarfruma" flokkur="daufur" /><Merki position={[2.75, 2.45, 0]} texti="Gall" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Leysist nú í vatni og fer út' : 'Albúmín ber bilirúbínið'} flokkur="fremst" />
  </Rammi>
}

/** Lifrarfruma með n virkum ensímum. inn er efnið sem kemur úr blóðinu, tappi er lyf á ensímunum. */
const ESTAD = Array.from({ length: 14 }, (_, i) => [((i % 5) - 2) * 0.62 + (i >= 10 ? 0.3 : 0), 0.75 - Math.floor(i / 5) * 0.72] as const)
function Frumuvinna({ n, blod, inn, buid = BUID, tappi = 0, merki, lykill, efni }: { n: number; blod: number; inn: string; buid?: string; tappi?: number; merki: string; lykill: number; efni: string }) {
  const m = useMjukt(n, 1.1), bl = useMjukt(blod, 0.7), ta = useMjukt(tappi, 1.2), lit = useMemo(() => new THREE.Color(inn), [inn])
  const vinnsla = () => m.current * (1 - 0.8 * ta.current)
  return <Rammi y={0.35} snu={[0.1, -0.16, 0]}>
    <mesh position={[0, 0, -0.1]} scale={[2.25, 1.65, 0.8]} renderOrder={4} raycast={() => null}><icosahedronGeometry args={[1, 4]} /><Gler c="#b0604a" o={0.32} /></mesh>
    <mesh position={[-3, 0, 0]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.6, 0.6, 4.2, 44, 1, true]} /><Gler c="#b04a50" /></mesh>
    <mesh position={[3, 0, 0]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.4, 0.4, 4.2, 40, 1, true]} /><Gler c="#6a9a4a" /></mesh>
    <Agnir n={110} litur="#fff" ljos={0.25} r={0.08} lita={(_i, c) => { c.copy(lit) }} f={(i, t, o) => { const k = S(bl.current * 110 - i, 0, 4); if (k < 0.03) return false; const w = slembi(i, 21) * 6.283, r = 0.5 * Math.sqrt(slembi(i, 22)); o.position.set(-3 + Math.cos(w) * r, ((slembi(i, 23) - t * 0.04 + 10) % 1) * 4 - 2, Math.sin(w) * r); o.scale.setScalar(k) }} />
    <Agnir n={14} litur={ENS} ljos={0.12} f={(i, t, o) => { const k = S(m.current * 14 - i, 0, 1); if (k < 0.03) return false; o.position.set(ESTAD[i][0], ESTAD[i][1], 0.55); o.rotation.set(0.25 * Math.sin(t + i), 0.25 * Math.cos(t * 0.8 + i), 0.9 + i); o.scale.setScalar(k) }}><torusGeometry args={[0.16, 0.075, 14, 24, 4.6]} /></Agnir>
    <Agnir n={14} litur="#d04a3c" ljos={0.12} f={(i, t, o) => { const k = S(ta.current, i * 0.03, i * 0.03 + 0.5) * S(m.current * 14 - i, 0, 1); if (k < 0.03) return false; o.position.set(ESTAD[i][0], ESTAD[i][1] + (1 - k) * 0.7, 0.62); o.rotation.set(0, t * 0.1 + i, 0); o.scale.setScalar(k) }}><icosahedronGeometry args={[0.12, 1]} /></Agnir>
    <Agnir n={56} litur="#fff" ljos={0.28} r={0.075} lita={(_i, c) => { c.copy(lit) }} f={(i, t, o) => { const e = i % 14, j = e < m.current * 14 ? e : -1, u = (slembi(i, 24) + t * 0.11) % 1; if (j < 0 && i % 3) return false; const x = j < 0 ? -1.2 + 0.4 * slembi(i, 26) : ESTAD[j][0], y = j < 0 ? (slembi(i, 25) - 0.5) * 1.6 : ESTAD[j][1]; o.position.set(-2.6 + (x + 2.6) * u, (slembi(i, 25) - 0.5) * 1.6 * (1 - u) + y * u, 0.6); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
    <Agnir n={70} litur={buid} ljos={0.28} r={0.075} f={(i, t, o) => { const e = i % 14; if (e + 0.5 >= m.current * 14 || slembi(i, 27) > vinnsla() / Math.max(0.05, m.current)) return false; const u = (slembi(i, 28) + t * 0.11) % 1, p = S(u, 0, 0.6), [x, y] = ESTAD[e]; o.position.set(x + (3 - x) * p, y * (1 - p) + (slembi(i, 29) - 0.5) * 0.8 * p - 1.8 * S(u, 0.6, 1), 0.6 * (1 - 0.8 * p)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }} />
    <Merki position={[-3, 2.4, 0]} texti="Blóð" flokkur="daufur" /><Merki position={[0, 2, 0]} texti={efni} flokkur="daufur" /><Merki position={[3, 2.4, 0]} texti="Gall" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Ensimid = ({ v }: Senueigindi) => <Frumuvinna n={[1, 0.43, 0.08, 0][v]} blod={[0.1, 0.24, 0.6, 1][v]} inn={BILI} lykill={v} efni="Lifrarfruma" merki={['Lifrin hefur við', 'Svolítið hægara', 'Aðeins ögn eftir', 'Ekkert ensím'][v]} />
export const Lyfin = ({ v }: Senueigindi) => <Frumuvinna n={0.43} blod={v ? 0.55 : 0.6} inn={v ? BILI : LYF} buid={v ? BUID : '#d8b8e8'} tappi={v} lykill={v} efni="Lifrarfruma í Gilbert" merki={v ? 'Lyfið situr á ensíminu' : 'Lyfið hverfur hægar úr blóðinu'} />

/** Auga þar sem hvítan gulnar. */
export function Augad({ v }: Senueigindi) {
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.4, clearcoat: 0.4, envMapIntensity: 0.35 }), []), mark = useMemo(() => ['#a5a29c', '#a59a5c', '#a87c18'].map((x) => new THREE.Color(x)), []), r = useRef<THREE.Group>(null), lok = useRef<THREE.Group>(null), hud = useVef({ a: '#c89880', b: '#a07060', tid: 6, hryf: 0.008, gljai: 0.2 })
  useFrame(({ clock }) => { const t = clock.elapsedTime; e.color.lerp(mark[v], 0.04); if (r.current) { r.current.rotation.y = 0.28 * Math.sin(t * 0.5); r.current.rotation.x = 0.1 * Math.sin(t * 0.37) } if (lok.current) { const b = Math.max(0, 1 - Math.abs(((t % 5) - 0.15) / 0.15)); lok.current.rotation.x = 1.02 * b } })
  return <Rammi y={0.35} snu={[0, 0, 0]}>
    <group ref={r}><mesh material={e} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[1.8, 72, 54, 0, Math.PI * 2, 0.44, Math.PI - 0.44]} /></mesh>
      <mesh position={[0, 0, 1.52]} raycast={() => null}><circleGeometry args={[0.8, 64]} /><meshBasicMaterial color="#0c0a0c" /></mesh>
      <Agnir n={150} litur="#6a8a78" ljos={0.05} lita={(i, c) => { c.set(['#5a7a6c', '#7a9a80', '#486458'][i % 3]) }} f={(i, _t, o) => { const w = (i / 150) * 6.283, q = 0.54 + 0.03 * slembi(i, 41); o.position.set(Math.cos(w) * q, Math.sin(w) * q, 1.56); o.rotation.z = w - Math.PI / 2; o.scale.set(1, 0.9 + 0.15 * slembi(i, 42), 1) }}><capsuleGeometry args={[0.02, 0.4, 4, 6]} /></Agnir>
      <mesh position={[0, 0, 1.05]} renderOrder={5} raycast={() => null}><sphereGeometry args={[1.02, 48, 32]} /><meshPhysicalMaterial color="#dff0ff" transparent opacity={0.1} roughness={0.08} clearcoat={1} depthWrite={false} /></mesh>
    </group>
    <group ref={lok}><mesh material={hud} rotation={[-0.5, 0, 0]} raycast={() => null}><sphereGeometry args={[1.97, 72, 30, 0, Math.PI * 2, 0, Math.PI * 0.4]} /></mesh></group>
    <mesh material={hud} rotation={[Math.PI + 0.42, 0, 0]} raycast={() => null}><sphereGeometry args={[1.96, 72, 30, 0, Math.PI * 2, 0, Math.PI * 0.38]} /></mesh>
    <Merki key={v} position={[0, -2.6, 0]} texti={['Hvítan er hvít', 'Vægur gulur blær', 'Sterk gula'][v]} flokkur="fremst" />
  </Rammi>
}

const HL = [[0.48, 1], [0.96, 0.22], [0.82, 1]]
export const Heilsan = ({ v }: Senueigindi) => <Sulur s={[{ n: ['Gilbert: 24', 'Aðrir: 10', 'Aðrir'][v], h: v === 1 ? 0.44 : HL[v][0], c: v === 0 ? BILI : '#7a7098' }, { n: ['Aðrir: 50', 'Afreksfólk: 22', 'Gilbert-gen'][v], h: v === 1 ? 0.96 : HL[v][1], c: v === 0 ? '#7a7098' : BILI }]} merki={['Látnir á ári af 10.000', 'Af hverjum 100 með hátt bilirúbín', 'Hlutfallsleg hætta á gallsteinum'][v]} />

/** Heili þar sem bilirúbín sest í djúpkjarna og heilastofn. */
export function Heilinn({ v }: Senueigindi) {
  const m = useMjukt(v ? 1 : 0, 0.7), l: Record<string, [number, string]> = { djupkjarnar: [v ? 1 : 0, BILI], bru: [v ? 0.6 : 0, BILI], maenukylfa: [v ? 0.6 : 0, BILI], midheili: [v ? 0.7 : 0, BILI] }
  return <group><Glerheili ljos={l} ytri={v ? '#c8b080' : '#c8a0b4'}>
    <Agnir n={70} litur={BILI} ljos={0.25} r={0.017} f={(i, t, o) => { const u = (slembi(i, 61) + t * 0.09) % 1; if (slembi(i, 62) > 0.25 + 0.75 * m.current) return false; const w = slembi(i, 63) * 6.283, r = 0.4 * S(u, 0.3, 1) * m.current * slembi(i, 64), top = 0.3 + 0.75 * m.current; o.position.set((slembi(i, 65) - 0.5) * 0.05 + Math.cos(w) * r, 6.1 + u * top, -0.12 + Math.sin(w) * r); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
  </Glerheili><Undir k={v} texti={v ? 'Bilirúbín sest í djúpkjarna' : 'Þröskuldurinn heldur'} /></group>
}

/** Húð í þversniði með blóðæð. Ljósið kemur að ofan og breytir bilirúbíninu í æðinni. */
export function Ljosid({ v }: Senueigindi) {
  const k = useMjukt(v ? 1 : 0, 0.9), geisli = useRef<(THREE.MeshBasicMaterial | null)[]>([]), lampi = useRef<THREE.MeshStandardMaterial>(null), T = useTimi(v)
  const a = useMemo(() => new THREE.Color(BILI), []), b = useMemo(() => new THREE.Color(BUID), [])
  useFrame(({ clock }) => { geisli.current.forEach((m, i) => { if (m) m.opacity = k.current * (0.1 + 0.03 * Math.sin(clock.elapsedTime * 2 + i)) }); if (lampi.current) lampi.current.emissiveIntensity = 0.8 * k.current })
  const x = (i: number, t: number) => ((slembi(i, 71) + t * 0.05) % 1) * 7 - 3.5
  return <Rammi y={0.3} snu={[0.14, -0.16, 0]}>
    <mesh position={[0, 2.25, 0]} raycast={() => null}><boxGeometry args={[5.4, 0.22, 1.3]} /><meshStandardMaterial ref={lampi} color="#5a6a90" emissive="#4a7ae0" emissiveIntensity={0} roughness={0.5} /></mesh>
    {[-2, -1, 0, 1, 2].map((d, i) => <mesh key={d} position={[d, 0.45, 0]} renderOrder={6} raycast={() => null}><cylinderGeometry args={[0.34, 0.6, 3.4, 32, 1, true]} /><meshBasicMaterial ref={(m) => { geisli.current[i] = m }} color="#6a9aff" transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} /></mesh>)}
    <mesh position={[0, 0.3, -0.1]} renderOrder={3} raycast={() => null}><boxGeometry args={[7, 0.36, 1.7]} /><Gler c="#d8a088" o={0.6} /></mesh>
    <mesh position={[0, -0.75, -0.1]} renderOrder={3} raycast={() => null}><boxGeometry args={[7, 1.72, 1.7]} /><Gler c="#b06a60" o={0.28} /></mesh>
    <mesh position={[0, -0.85, 0]} rotation={[0, 0, Math.PI / 2]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.5, 0.5, 7, 44, 1, true]} /><Gler c="#b04a50" /></mesh>
    <Agnir n={110} litur="#fff" ljos={0.28} r={0.085} lita={(i, c) => { c.copy(slembi(i, 72) < k.current * Math.min(1, T.current * 0.18) * 0.75 ? b : a) }} f={(i, t, o) => { const breytt = slembi(i, 72) < k.current * Math.min(1, T.current * 0.18) * 0.75, w = slembi(i, 73) * 6.283, r = 0.4 * Math.sqrt(slembi(i, 74)); if (breytt && i % 2) return false; const h = i % 4 === 0 && !breytt; o.position.set(x(i, h ? 0 : t * (breytt ? 2 : 1)), h ? -0.15 - 1.3 * slembi(i, 75) : -0.85 + Math.cos(w) * r, h ? 0.6 : Math.sin(w) * r); const q = 1 - Math.abs(o.position.x) / 3.5; o.rotation.set(0, 0, breytt ? 0.9 : 0); o.scale.setScalar(Math.min(1, q * 8)) }}><capsuleGeometry args={[0.05, 0.12, 8, 12]} /></Agnir>
    <Merki position={[-3, 0.75, 0.9]} texti="Húð" flokkur="daufur" /><Merki position={[3, -1.5, 0.7]} texti="Blóð" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Ljósið breytir löguninni' : 'Bilirúbín safnast fyrir'} flokkur="fremst" />
  </Rammi>
}

/** Lifur sem fær ensímið aftur, öll í einu eða fruma fyrir frumu. */
export function Laekning({ v }: Senueigindi) {
  const g = useNet('lifur'), t0 = useTimi(v), e = useVef({ a: '#b0624a', b: '#7a3a30', tid: 3, hryf: 0.012, gljai: 0.4 }), ref = useRef<THREE.Group>(null)
  const stadir = useMemo(() => { const p = g.heil.attributes.position, n = g.heil.attributes.normal, s: { p: THREE.Vector3; n: THREE.Vector3 }[] = []; for (let i = 0; s.length < 90 && i < 6000; i++) { const j = Math.floor(slembi(i, 81) * p.count), N = new THREE.Vector3().fromBufferAttribute(n, j); if (N.z > 0.25) s.push({ p: new THREE.Vector3().fromBufferAttribute(p, j), n: N }) } return s }, [g])
  useFrame(({ clock }) => { if (ref.current) { const k = v ? 1 : S(t0.current, 0, 1.6); ref.current.position.set(0, (1 - k) * 3, 0); ref.current.scale.setScalar(0.4 + 0.6 * k); ref.current.rotation.y = 0.18 * Math.sin(clock.elapsedTime * 0.5) } })
  const til = useMemo(() => new THREE.Vector3(), [])
  return <Rammi y={0.35} snu={[0.1, -0.1, 0]}><group ref={ref}>
    <mesh geometry={g.heil} material={e} raycast={() => null} />
    <Agnir n={stadir.length} litur={ENS} ljos={0.25} r={0.09} f={(i, t, o) => { const k = v ? S(t0.current, 1.8 + slembi(i, 82) * 4, 2.4 + slembi(i, 82) * 4) * (i % 3 === 2 ? 0 : 1) : 1; if (k < 0.03) return false; o.position.copy(stadir[i].p).addScaledVector(stadir[i].n, 0.04); o.scale.setScalar(k * (0.9 + 0.12 * Math.sin(t * 2 + i))) }} />
    {v === 1 && <Agnir n={60} litur="#c8c8e4" ljos={0.12} f={(i, t, o) => { const s = stadir[i], u = ((t0.current - slembi(i, 82) * 4) / 2.2) % 3; if (!s || u < 0 || u > 1) return false; til.copy(s.p).addScaledVector(s.n, 0.05 + 2.2 * (1 - u)).addScaledVector(UPP, 0.8 * (1 - u)); o.position.copy(til); o.rotation.set(t + i, t * 0.7, 0); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 6)) }}><icosahedronGeometry args={[0.13, 0]} /></Agnir>}
  </group>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Genið kemst í hluta frumnanna' : 'Ný lifur með heilu ensími'} flokkur="fremst" />
  </Rammi>
}

export const Fjoldinn = ({ v }: Senueigindi) => v ? <Punktar n={1000} b={40} lit={1} c={BILI} merki="Um 1 af milljón" /> : <Punktar n={100} b={20} lit={10} c={BILI} merki="Um 10 af 100" />

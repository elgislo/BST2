import { lazy, useMemo, useRef, type ReactNode, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { LIFFAERI } from '../liffaerin/gogn'
import { Eitt, useLikan } from '../liffaerin/Senur'
import { gull, useNet, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import type { ParId } from './gogn'
import type { ParIdStod } from './stodkerfi'
import type { ParIdOfn } from '../ofnaemi/PorOfn'

const PorStod = lazy(() => import('./PorStod')), PorOfn = lazy(() => import('../ofnaemi/PorOfn'))

const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches), X = MJO ? 1.95 : 3, YY = new THREE.Vector3(0, 1, 0)
export const HLID = ['#5ab8ff', '#ffb45a']
const gler = (c: string, s = 1) => glerefni(c, s)
const useGler = (c: string, s = 1) => useMemo(() => gler(c, s), [])

/** Líffæri úr líkaninu, fært í miðju og skalað svo stærsta hlið verði s. */
function Lif({ id, s = 3, r }: { id: string; s?: number; r?: RefObject<THREE.Group | null> }) {
  const m = useLikan(), l = LIFFAERI.find((x) => x.id === id)!, k = m.kassi[id], c = useMemo(() => k.getCenter(new THREE.Vector3()).negate(), [k]), d = useMemo(() => { const v = k.getSize(new THREE.Vector3()); return s / Math.max(v.x, v.y, v.z) }, [k, s])
  return <group ref={r}><group scale={d}><group position={c}><Eitt l={l} g={m.g} birta={1} valid={false} /></group></group></group>
}
const Neistar = ({ n, litur, h, f, r = 0.07 }: { n: number; litur: string; h: number; f: (u: number, i: number, o: THREE.Vector3) => void; r?: number }) => <Agnir n={n} litur={litur} ljos={1.5} r={r} f={(i, t, o) => { const u = (slembi(i) + t * h) % 1; f(u, i, o.position); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
/** Æðarbútur með blóðkornum. v er hraði, neikvæður fer niður. */
function Aed({ r = 0.42, l = 4.2, v = 0.2, litur = '#d02a30', x = 0, n = 26, slattur = 0, thykkt = 0.1, veggur = '#ff5a62' }: { r?: number; l?: number; v?: number; litur?: string; x?: number; n?: number; slattur?: number; thykkt?: number; veggur?: string }) {
  const a = useGler(veggur, 1), b = useGler(veggur, 0.8), g = useRef<THREE.Group>(null), s = useRef(0), fl = useRef(0)
  useFrame((_, dt) => { s.current += Math.min(dt, 0.05); const p = slattur ? Math.exp(-((((s.current * 1.2) % 1) - 0.15) ** 2) / 0.008) : 0; g.current?.scale.set(1 + slattur * p, 1, 1 + slattur * p); fl.current += Math.min(dt, 0.05) * v * (slattur ? 0.5 + 2.4 * p : 1) })
  return <group position={[x, 0, 0]}><group ref={g}><mesh material={a} renderOrder={6}><cylinderGeometry args={[r, r, l, 40, 1, true]} /></mesh><mesh material={b} renderOrder={5}><cylinderGeometry args={[r + thykkt, r + thykkt, l, 40, 1, true]} /></mesh>{[1, -1].map((h) => <mesh key={h} position={[0, (h * l) / 2, 0]} rotation={[-h * Math.PI / 2, 0, 0]} renderOrder={4}><ringGeometry args={[r, r + thykkt, 48]} /><meshPhysicalMaterial color={veggur} roughness={0.5} side={THREE.DoubleSide} /></mesh>)}</group>
    <Agnir n={n} litur={litur} ljos={0.25} f={(i, t, o) => { const u = (((i / n + fl.current * (0.8 + 0.4 * slembi(i, 3))) % 1) + 1) % 1, q = slembi(i, 1) * 6.283, d = Math.sqrt(slembi(i, 2)) * (r - 0.13); o.position.set(Math.cos(q) * d, (u - 0.5) * (l - 0.2), Math.sin(q) * d); o.rotation.set(t + i, i, 0); const k = 0.13 * Math.min(1, u * 9, (1 - u) * 9); o.scale.set(k, k * 0.42, k) }}><sphereGeometry args={[1, 16, 12]} /></Agnir></group>
}
/** Eitt tvískipt efni úr hud.glb, fært í miðju. */
function Kirtill({ hvad, a, b, s }: { hvad: string; a: string; b: string; s: number }) {
  const g = useNet('hud')[hvad], e = useVef({ a, b, tid: 6, hryf: 0.01, gljai: 0.8 }), c = useMemo(() => { g.computeBoundingBox(); return g.boundingBox!.getCenter(new THREE.Vector3()).negate() }, [g])
  return <group scale={s}><mesh geometry={g} material={e} position={c} /></group>
}
const Kula = ({ r, c, p = [0, 0, 0], k = 0.45, kc = '#6a3a9a', s = 0.9 }: { r: number; c: string; p?: [number, number, number]; k?: number; kc?: string; s?: number }) => { const g = useGler(c, s); return <group position={p}><mesh material={g} renderOrder={4}><sphereGeometry args={[r, 48, 32]} /></mesh>{k > 0 && <mesh><sphereGeometry args={[r * k, 32, 24]} /><meshPhysicalMaterial color={kc} roughness={0.5} clearcoat={0.4} /></mesh>}</group> }

/* ---------- Pörin ---------- */
function Hradur() { const r = useRef<THREE.Group>(null), t = useRef(0); useFrame((_, dt) => { t.current = (t.current + Math.min(dt, 0.05) * 2.4) % 1; r.current?.scale.setScalar(1 - 0.1 * Math.exp(-((t.current - 0.15) ** 2) / 0.007)) }); return <Lif id="hjarta" s={3.1} r={r} /> }
function Rolegur() { const r = useRef<THREE.Group>(null); useFrame(({ clock }) => { const s = Math.sin(clock.elapsedTime * 1.3); r.current?.scale.set(1 + 0.05 * s, 1 - 0.05 * s, 1) }); return <Lif id="magi" s={3.1} r={r} /> }
const Bogar = ({ litur, h }: { litur: string; h: number }) => <Neistar n={34} litur={litur} h={h} f={(u, i, o) => { const a = (i % 6) * 1.047, r = 2.3 - 1.7 * u; o.set(Math.cos(a + u * 0.8) * r, Math.sin(a + u * 0.8) * r, 0.7 + 0.5 * u) }} />
function Loftskipti({ innri }: { innri: boolean }) {
  const g = useGler('#ffb0a8', 1.1), v = useVef({ a: '#c8463c', b: '#8c2a26', tid: 14, hryf: 0.02 }), A = innri ? [1.45, -1.1] : [-1.45, 1.1]
  const spor = (u: number, i: number, o: THREE.Vector3, ut: boolean) => { const y = (slembi(i, 4) - 0.5) * 2.4, x = ut ? A[0] + (A[1] - A[0]) * u : A[1] + (A[0] - A[1]) * u; o.set(x + (slembi(i, 6) - 0.5) * 0.5, y * (0.7 + 0.3 * u), (slembi(i, 5) - 0.5) * 0.8 + 0.35) }
  return <group><Aed x={1.45} r={0.48} v={0.22} litur={innri ? '#c0303a' : '#d8262e'} />
    {innri ? <group position={[-0.75, 0, 0]}>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} material={v} position={[(i % 3) * 0.55 - 0.75, 0, i > 2 ? -0.5 : 0.1]}><capsuleGeometry args={[0.26, 3.2, 12, 28]} /></mesh>)}</group> : <group position={[-0.75, 0, 0]}><mesh material={g} renderOrder={5}><sphereGeometry args={[1.45, 64, 48]} /></mesh></group>}
    <Neistar n={22} litur="#ff4038" h={0.22} r={0.085} f={(u, i, o) => spor(u, i, o, true)} /><Neistar n={22} litur="#a8b8c8" h={0.22} r={0.085} f={(u, i, o) => spor(u, i + 40, o, false)} />
  </group>
}
const Yid = ({ n, c }: { n: number; c: string }) => <>{[[0, -0.09, 0, 0.17], [-0.07, 0.07, 0.6, 0.16], [0.07, 0.07, -0.6, 0.16]].map(([x, y, z, l], j) => <Agnir key={j} n={n} litur={c} ljos={0.6} f={(i, t, o) => { const u = (slembi(i) + t * 0.09) % 1, q = gull(n)[i], d = 1 + u * 1.6, a = t * 0.5 + i; const ca = Math.cos(a), sa = Math.sin(a); o.position.set(q.x * d - 0.5 + (x * ca - y * sa) * 1.3, q.y * d + (x * sa + y * ca) * 1.3, q.z * d + 0.3); o.rotation.z = a + z; o.scale.setScalar(1.3 * Math.min(1, u * 8, (1 - u) * 6)) }}><capsuleGeometry args={[0.028, l, 6, 10]} /></Agnir>)}</>
type Leik = { leikur: boolean } // merki sem gefa svarið hverfa í „Flokkaðu“
function Tfruma({ leikur }: Leik) {
  const r = useRef<THREE.Group>(null), s = useRef<THREE.Group>(null), t = useRef(0)
  useFrame((_, dt) => { t.current = (t.current + Math.min(dt, 0.05)) % 9; const k = mjuk(0.5, 2.5, t.current) * (1 - mjuk(7.6, 8.8, t.current)); r.current?.position.set(-1.7 + 0.75 * k, 0.2, 0); const d = mjuk(4, 6.6, t.current) * (1 - mjuk(8, 9, t.current)); s.current?.scale.setScalar(1 - 0.75 * d) })
  return <group><group ref={r}><Kula r={0.8} c="#5aa8ff" kc="#3a5ab8" k={0.62} /><Agnir n={26} litur="#8ed0ff" ljos={0.5} f={(i, _t, o) => { const q = gull(26)[i]; o.position.copy(q).multiplyScalar(0.86); o.quaternion.setFromUnitVectors(YY, q) }}><capsuleGeometry args={[0.03, 0.14, 6, 8]} /></Agnir></group>
    <group ref={s} position={[0.85, -0.1, 0]}><Kula r={1.05} c="#e8a05a" kc="#8a5a2a" /><Agnir n={16} litur="#7cff6a" ljos={0.8} r={0.08} f={(i, t, o) => { const q = gull(16)[i]; o.position.copy(q).multiplyScalar(0.72 + 0.05 * Math.sin(t * 2 + i)) }} /></group>
    <Agnir n={18} litur="#ff5ac8" ljos={1.4} r={0.05} f={(i, _t, o) => { const u = (t.current - 2.8 - slembi(i) * 1.2) / 1.1; if (u < 0 || u > 1) return false; o.position.set(-0.3 + u * 0.8, (slembi(i, 1) - 0.5) * 0.9, 0.3) }} />
    {!leikur && <><Merki position={[-1, 1.35, 0]} texti="T-drápsfruma" flokkur="daufur" /><Merki position={[0.95, -1.55, 0]} texti="Sýkt fruma" flokkur="daufur" /></>}</group>
}
const LITN = ['#ff6a5a', '#5aa8ff', '#ff6a5a', '#5aa8ff']
/** Fruma sem skiptist einu sinni eða tvisvar. */
function Skipting({ tvisvar }: { tvisvar: boolean }) {
  const t = useRef(0), N = tvisvar ? 4 : 2, st = (i: number, o: THREE.Vector3) => { const k = t.current, a = mjuk(1.4, 3, k) * (1 - mjuk(9, 9.8, k)), b = tvisvar ? mjuk(4.2, 5.8, k) * (1 - mjuk(9, 9.8, k)) : 0; o.set((i % 2 ? 1 : -1) * 1.05 * a, (i > 1 ? 1 : -1) * 0.95 * b, 0); return 1.35 - (tvisvar ? 0.28 : 0.4) * a - 0.24 * b }
  const e = useMemo(() => Array.from({ length: N }, () => gler('#b98aff', 0.9)), [N]), r = useRef<(THREE.Group | null)[]>([]), v = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => { t.current = (t.current + Math.min(dt, 0.05)) % 10; r.current.forEach((g, i) => { if (!g) return; const s = st(i, v); g.position.copy(v); g.scale.setScalar(s); g.visible = i < 2 ? i === 0 || t.current > 1.4 : t.current > 4.2 }) })
  const NL = tvisvar ? 8 : 8
  return <group>{e.map((m, i) => <group key={i} ref={(g) => { r.current[i] = g }}><mesh material={m} renderOrder={4}><sphereGeometry args={[1, 48, 32]} /></mesh></group>)}
    <Agnir n={NL} litur="#fff" lita={(i, c) => { c.set(LITN[i % 4]) }} f={(i, _t, o) => { const f = tvisvar ? Math.floor(i / 2) : i >> 2, m = tvisvar ? i % 2 : i % 4, s = st(f, v), a = mjuk(1.2, 2.4, t.current), k = tvisvar ? 2 : 4; if (!tvisvar && i > 3 && t.current < 0.9) return false; o.position.copy(v); const q = (m / k) * 6.283 + (tvisvar ? f * 1.57 * (1 - a) + 0.5 : 0.6) + (!tvisvar && f ? 0.16 * (1 - a) : 0); o.position.x += Math.cos(q) * s * 0.42; o.position.y += Math.sin(q) * s * 0.42; o.rotation.set(0, 0, q); o.scale.setScalar(0.75 + s * 0.35) }}><capsuleGeometry args={[0.085, 0.36, 8, 14]} /></Agnir>
  </group>
}
function Eyja({ leikur }: Leik) {
  const P = useMemo(() => gull(30), [])
  return <group><Agnir n={30} litur="#fff" lita={(i, c) => { c.set(slembi(i, 3) < 0.85 ? '#4a3f48' : '#f0c06a') }} f={(i, t, o) => { const d = slembi(i, 3) < 0.85; o.position.copy(P[i]).multiplyScalar(1.15); o.scale.setScalar(d ? 0.27 + 0.03 * Math.sin(t + i) : 0.42) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    <Agnir n={14} litur="#5aa8ff" ljos={0.4} f={(i, t, o) => { const q = gull(14)[i], a = t * 0.25; o.position.set(q.x * Math.cos(a) - q.z * Math.sin(a), q.y, q.x * Math.sin(a) + q.z * Math.cos(a)).multiplyScalar(1.85 + 0.12 * Math.sin(t * 2 + i)) }}><icosahedronGeometry args={[0.2, 2]} /></Agnir>
    <Agnir n={5} litur="#7fe0b0" ljos={1} r={0.07} f={(i, t, o) => { const u = (i / 5 + t * 0.08) % 1; o.position.copy(P[(i * 7) % 30]).multiplyScalar(1.2 + u * 1.2); o.scale.setScalar(Math.min(1, (1 - u) * 5)) }} />{!leikur && <Merki position={[0, -2, 0.6]} texti="Fáar betafrumur eftir" flokkur="daufur" />}</group>
}
function Onaem({ leikur }: Leik) {
  const P = useMemo(() => gull(22), []), G = useMemo(() => gull(60), [])
  return <group><Kula r={1.3} c="#ff9a8a" kc="#a85a6a" k={0.36} /><Agnir n={22} litur="#8a7a9a" f={(i, _t, o) => { o.position.copy(P[i]).multiplyScalar(1.34); o.quaternion.setFromUnitVectors(YY, P[i]) }}><cylinderGeometry args={[0.12, 0.06, 0.2, 12]} /></Agnir>
    <Agnir n={22} litur="#7fe0b0" ljos={1} r={0.075} f={(i, t, o) => { o.position.copy(P[i]).multiplyScalar(1.56 + 0.08 * Math.abs(Math.sin(t * 2.4 + i))) }} />
    <Agnir n={60} litur="#ffe06a" ljos={0.6} f={(i, t, o) => { const q = G[i], a = t * 0.12 + slembi(i); o.position.set(q.x * Math.cos(a) - q.z * Math.sin(a), q.y, q.x * Math.sin(a) + q.z * Math.cos(a)).multiplyScalar(1.85 + 0.45 * slembi(i, 2)); o.rotation.set(t + i, i, 0) }}><cylinderGeometry args={[0.08, 0.08, 0.04, 6]} /></Agnir>{!leikur && <Merki position={[0, -2.35, 0.6]} texti="Glúkósi kemst illa inn" flokkur="daufur" />}</group>
}
const nidur = (litur: string, h: number) => <Neistar n={26} litur={litur} h={h} f={(u, i, o) => { o.set((slembi(i, 1) - 0.5) * 0.5 * (1 + u), -0.9 - u * 1.5, 0.3) }} />
const PAR: Record<Exclude<ParId, ParIdStod | ParIdOfn>, [(p: Leik) => ReactNode, (p: Leik) => ReactNode]> = {
  stjorn: [() => <><group position={[0, 0.5, 0]}><Lif id="heili" s={2.6} /></group>{nidur('#ffd84a', 1.3)}</>, () => <><group position={[-0.5, 0.2, 0]}><Lif id="heiladingull" s={2.3} /></group><Aed x={1.4} v={-0.1} /><Neistar n={16} litur="#d884ff" h={0.1} f={(u, i, o) => { const k = mjuk(0, 0.4, u); o.set(-0.4 + 1.8 * k + (slembi(i, 1) - 0.5) * 0.3, 0.2 - (u - 0.3) * 2.6 * mjuk(0.3, 0.5, u), 0.4) }} /></>],
  kirtlar: [() => <><Kirtill hvad="svitakirtill" a="#8cc8f0" b="#4a86c0" s={0.92} /><Neistar n={12} litur="#9fe0ff" h={0.3} f={(u, i, o) => { o.set(-0.15 + (slembi(i, 1) - 0.5) * 0.9 * u, 1.85 + u * 0.55, 0.15) }} /></>, () => <><group position={[-0.55, 0, 0]}><Lif id="skjaldkirtill" s={2.6} /></group><Aed x={1.4} v={0.12} /><Neistar n={18} litur="#d884ff" h={0.16} f={(u, i, o) => { o.set(-0.4 + 1.8 * mjuk(0, 0.5, u), (slembi(i, 1) - 0.5) + 1.5 * mjuk(0.4, 1, u), 0.45) }} /></>],
  ans: [() => <><Hradur /><Bogar litur="#ffd84a" h={0.7} /></>, () => <><Rolegur /><Bogar litur="#7fe0b0" h={0.22} /></>],
  aedar: [() => <Aed r={0.62} v={0.32} slattur={0.09} thykkt={0.42} n={40} />, () => <><Aed r={0.92} v={0.1} thykkt={0.09} litur="#a02032" veggur="#c86a9a" n={54} />{[-1, 0.9].map((y) => [1, -1].map((h) => <Lokublad key={`${y}${h}`} y={y} h={h} />))}</>],
  ondun: [() => <Loftskipti innri={false} />, () => <Loftskipti innri />],
  onaemi: [(p) => <Tfruma {...p} />, ({ leikur }) => <><group position={[-0.5, 0, 0.3]}><Kula r={0.95} c="#e07ae0" kc="#7a2a8a" /></group><Yid n={30} c="#ffd86a" />{!leikur && <Merki position={[-0.5, -1.4, 0]} texti="Plasmafruma" flokkur="daufur" />}</>],
  skipting: [() => <Skipting tvisvar={false} />, () => <Skipting tvisvar />],
  sykur: [(p) => <Eyja {...p} />, (p) => <Onaem {...p} />],
  sviti: [() => <><Kirtill hvad="svitakirtill" a="#8cc8f0" b="#4a86c0" s={0.92} /><Neistar n={14} litur="#9fe0ff" h={0.4} f={(u, i, o) => { o.set(-0.15 + (slembi(i, 1) - 0.5) * 0.9 * u, 1.85 + u * 0.6, 0.15) }} /></>, () => <><Kirtill hvad="apokrin" a="#b8a0ec" b="#7452b8" s={0.95} /></>],
}
/** Lokublað í bláæð sem opnast og lokast á víxl. */
function Lokublad({ y, h }: { y: number; h: number }) {
  const r = useRef<THREE.Group>(null); useFrame(({ clock }) => { if (r.current) r.current.rotation.z = h * (0.35 + 0.5 * mjuk(-0.2, 0.6, Math.sin(clock.elapsedTime * 1.4))) })
  return <group position={[h * 0.86, y, 0]}><group ref={r}><mesh position={[0, 0.38, 0]} scale={[0.09, 0.5, 0.62]}><sphereGeometry args={[1, 24, 18]} /><meshPhysicalMaterial color="#c8b0e8" roughness={0.4} transparent opacity={0.8} side={THREE.DoubleSide} /></mesh></group></group>
}
/** Tvö svið hlið við hlið. svar lýsir upp rétta hlið og ljós flýgur þangað. */
export function PorSena({ id, a, b, svar, fjoldi, nr, leikur = false }: { id: ParId; a: string; b: string; svar: 0 | 1 | null; fjoldi: [number, number]; nr: number; leikur?: boolean }) {
  const P = id in PAR ? PAR[id as keyof typeof PAR] : null, R = useRef<(THREE.Mesh | null)[]>([]), ref = useRef(svar); ref.current = svar; const t0 = useRef(9), sidast = useRef(nr)
  useFrame((_, dt) => { t0.current += Math.min(dt, 0.05); if (sidast.current !== nr) { sidast.current = nr; t0.current = 0 } R.current.forEach((m, i) => { if (m) { const e = (m.material as THREE.MeshStandardMaterial); e.emissiveIntensity += ((ref.current === i ? 2 : 0.35) - e.emissiveIntensity) * Math.min(1, dt * 6) } }) })
  const s = MJO ? 0.62 : 1
  return <group>{[0, 1].map((i) => { const F = P?.[i]; return <group key={id + i} position={[i ? X : -X, 0, 0]} scale={s}>{F ? <F leikur={leikur} /> : id === 'ofngerd' || id === 'ofnothol' ? <PorOfn id={id} hlid={i} leikur={leikur} /> : <PorStod id={id as ParIdStod} hlid={i} />}
    <mesh ref={(m) => { R.current[i] = m }} position={[0, -2.75, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.7, 0.035, 12, 96]} /><meshStandardMaterial color={HLID[i]} emissive={HLID[i]} emissiveIntensity={0.35} /></mesh>
    <Agnir key={fjoldi[i]} n={Math.max(1, fjoldi[i])} litur={HLID[i]} ljos={1.2} r={0.13} f={(k, t, o) => { if (!fjoldi[i]) return false; const q = (k / fjoldi[i]) * 6.283 + t * 0.35; o.position.set(Math.cos(q) * 1.7, -2.75, Math.sin(q) * 1.7) }} />
    <Merki position={[0, 2.85, 0]} texti={i ? b : a} flokkur={(i ? 'lina fremst' : 'lina fremst blar') + (leikur ? ' i-leik' : '')} /></group> })}
    <Agnir n={1} litur="#fff" ljos={2.4} r={0.16} f={(_i, _t, o) => { const u = t0.current / 0.8; if (u > 1 || svar === null) return false; const k = mjuk(0, 1, u); o.position.set((svar ? X : -X) * k, 3 * Math.sin(u * 3.14) * 0.5 - 2.75 * s * k, 2.2 * (1 - k) + 1.7 * s * k) }} />
  </group>
}

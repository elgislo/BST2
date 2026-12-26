import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gull, Helix, useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S } from '../Rammi'

const FJOLA = '#b88ae0', GULT = '#ffc050', BLATT = '#6ab0e0'

/* ---------- MeCP2 les merkin á erfðaefninu ---------- */
const MERKI = [0.2, 0.4, 0.6, 0.8]
export function Lesarinn({ v }: Senueigindi) {
  const k = useMjukt(v ? 0 : 1, 1.6), p = useRef<(THREE.Group | null)[]>([]), f = useMemo(() => (u: number, o: THREE.Vector3) => { o.set((u - 0.5) * 6, 0.12 * Math.sin(u * 7), 0) }, []), kul = useMemo(() => gull(9), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; p.current.forEach((g, i) => { if (!g) return; const q = S(k.current, i * 0.12, 0.5 + i * 0.12); g.position.set((MERKI[i] - 0.5) * 6, 0.62 + (1 - q) * 2.4 + 0.03 * Math.sin(t * 1.6 + i), 0.15); g.rotation.z = (1 - q) * 0.8 + 0.05 * Math.sin(t + i); g.scale.setScalar(Math.max(0.001, q)) }) })
  return <Rammi y={0.35} snu={[0.12, -0.18, 0]}><group position={[0, -0.3, 0]}>
    <Helix f={f} n={84} r={0.3} snun={34} k={0.075} litir={['#5a7ab8', '#8a6ab0']} />
    <Agnir n={4} litur={GULT} ljos={0.3} f={(i, t, o) => { o.position.set((MERKI[i] - 0.5) * 6, 0.12 * Math.sin(MERKI[i] * 7) + 0.4, 0.05); o.scale.setScalar(1 + 0.08 * Math.sin(t * 3 + i)) }}><sphereGeometry args={[0.13, 24, 18]} /></Agnir>
    {MERKI.map((_, i) => <group key={i} ref={(g) => { p.current[i] = g }}>
      {kul.map((q, j) => <mesh key={j} position={[q.x * 0.3, q.y * 0.24 + 0.18, q.z * 0.28]} raycast={() => null}><sphereGeometry args={[0.2, 22, 16]} /><Mott c={FJOLA} /></mesh>)}
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.3, -0.18, 0]} rotation={[0, 0, s * 0.35]} raycast={() => null}><capsuleGeometry args={[0.11, 0.25, 10, 20]} /><Mott c={FJOLA} /></mesh>)}
      <mesh position={[0, 0.78, 0]} scale={[1.3, 0.75, 1]} raycast={() => null}><sphereGeometry args={[0.27, 28, 20]} /><Mott c="#d07a80" /></mesh>
    </group>)}
    {/* Afrit streyma frá geninu þegar enginn heldur aftur af því */}
    <Agnir n={46} litur="#7ad8b0" ljos={0.25} f={(i, t, o) => { if ((i + 0.5) / 46 > 0.12 + 0.88 * (1 - k.current)) return false; const u = (slembi(i, 1) + t * 0.2) % 1; o.position.set((slembi(i, 2) - 0.5) * 5.4 + 0.2 * Math.sin(u * 8 + i), -0.45 - u * 1.35, 0.3 * Math.sin(i)); o.rotation.set(0, i, 1 + u * 3); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }}><capsuleGeometry args={[0.035, 0.17, 6, 12]} /></Agnir>
  </group>
    <Merki key={v} position={[0, -2.65, 0]} texti={v ? 'Enginn les merkin' : 'Gen sem á að vera hljótt er hljótt'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Tvær gerðir frumna ---------- */
export function Mosaikin({ v }: Senueigindi) {
  const N = 80, hlut = useMjukt(v ? 0.25 : 0.5, 1.6), R = useMemo(() => Array.from({ length: N }, (_, i) => ({ i, r: slembi(i, 31) })).sort((a, b) => a.r - b.r).reduce((m, q, n) => { m[q.i] = (n + 0.5) / N; return m }, new Array<number>(N)), []), a = useMemo(() => new THREE.Color('#7a80c8'), []), b = useMemo(() => new THREE.Color('#e08050'), [])
  const stad = (i: number, o: THREE.Object3D, t: number, z: number) => { const r = Math.floor(i / 10), c = i % 10; o.position.set((c - 4.5 + (r % 2 ? 0.25 : -0.25)) * 0.6, (3.5 - r) * 0.52 + 0.02 * Math.sin(t + i), z); return o }
  const breytt = (i: number) => S(hlut.current - R[i], -0.02, 0.02)
  return <Rammi y={0.4} snu={[-0.1, -0.2, 0]}>
    <Agnir n={N} litur="#fff" gegn={0.55} lita={(i, c) => { c.copy(a).lerp(b, breytt(i)) }} f={(i, t, o) => { stad(i, o, t, 0); o.scale.setScalar(1 + 0.03 * Math.sin(t * 1.5 + i)) }}><sphereGeometry args={[0.28, 28, 20]} /></Agnir>
    <Agnir n={N} litur={FJOLA} ljos={0.2} f={(i, t, o) => { const q = 1 - breytt(i); if (q < 0.03) return false; stad(i, o, t, 0.12); o.scale.setScalar(q) }}><sphereGeometry args={[0.12, 20, 14]} /></Agnir>
    <Merki key={v} position={[0, -2.7, 0.3]} texti={v ? 'Stundum er skiptingin skökk' : 'Um helming vantar virkt MeCP2'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Griplutré sem getur minnkað og vaxið aftur ---------- */
interface Grein { m: number; dir: THREE.Vector3; l: number; r: number; d: number; vid: number }
const TRE: Grein[] = (() => {
  const ut: Grein[] = [], y = new THREE.Vector3(0, 1, 0)
  const vaxa = (m: number, dir: THREE.Vector3, l: number, r: number, d: number) => { const nr = ut.length; ut.push({ m, dir, l, r, d, vid: slembi(nr, 5) }); if (d >= 4) return; const n = d < 3 ? 2 : slembi(nr, 6) > 0.35 ? 2 : 1; for (let i = 0; i < n; i++) { const q = dir.clone(), s = (i ? 1 : -1) * (0.3 + 0.35 * slembi(nr, 7 + i)); q.applyAxisAngle(new THREE.Vector3(0, 0, 1), s).applyAxisAngle(y, 0.9 * (slembi(nr, 9 + i) - 0.5)); vaxa(nr, q.normalize(), l * (0.72 + 0.14 * slembi(nr, 11 + i)), r * 0.72, d + 1) } }
  ;[[0, 1, 0], [-0.85, 0.5, 0.2], [0.85, 0.5, -0.2], [-0.95, -0.35, 0], [0.95, -0.35, 0.1]].forEach((d) => vaxa(-1, new THREE.Vector3(...d).normalize(), 0.72, 0.085, 0)); return ut
})(), NG = TRE.length, NABBI = 5
/** k: 1 er fullvaxið tré, 0 er tré með styttri og færri greinum. */
function Tre({ k, c = '#8a7ad0' }: { k: { current: number }; c?: string }) {
  const E = useMemo(() => TRE.map(() => new THREE.Vector3()), []), A = useMemo(() => TRE.map(() => new THREE.Vector3()), []), upp = useMemo(() => new THREE.Vector3(0, 1, 0), []), Q = useMemo(() => TRE.map((g) => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), g.dir)), [])
  const st = (i: number) => { const g = TRE[i]; return g.d < 3 ? 0.82 + 0.18 * k.current : g.vid < 0.4 ? S(k.current, 0.15 + g.vid, 0.6 + g.vid) : 0.82 + 0.18 * k.current }
  return <group>
    <mesh scale={[1, 1.1, 1]} raycast={() => null}><sphereGeometry args={[0.34, 40, 28]} /><Mott c={c} /></mesh>
    <mesh position={[0, 0, 0.24]} raycast={() => null}><sphereGeometry args={[0.15, 28, 20]} /><Mott c={GULT} /></mesh>
    <mesh position={[0, -1.15, 0]} raycast={() => null}><cylinderGeometry args={[0.05, 0.09, 1.8, 16]} /><Mott c={c} /></mesh>
    <Agnir n={NG} litur={c} ljos={0.06} f={(i, _t, o) => { const g = TRE[i], m = g.m < 0 ? 1 : st(g.m), s = st(i) * (m > 0.05 ? 1 : 0); if (g.m < 0) A[i].copy(g.dir).multiplyScalar(0.25); else A[i].copy(E[g.m]); E[i].copy(A[i]).addScaledVector(g.dir, g.l * s); if (s < 0.03) return false; o.position.copy(A[i]).add(E[i]).multiplyScalar(0.5); o.quaternion.copy(Q[i]); o.scale.set(g.r, g.l * s + g.r * 0.6, g.r) }}><cylinderGeometry args={[0.78, 1, 1, 14]} /></Agnir>
    <Agnir n={NG * NABBI} litur={BLATT} ljos={0.15} f={(i, t, o) => { const b = Math.floor(i / NABBI), g = TRE[b]; if (g.d < 1 || slembi(i, 21) > 0.45 + 0.55 * k.current) return false; const l = A[b].distanceTo(E[b]); if (l < 0.05) return false; const u = ((i % NABBI) + 0.5) / NABBI, a = i * 2.4; o.position.lerpVectors(A[b], E[b], u); o.position.x += Math.cos(a) * (g.r + 0.035); o.position.z += Math.sin(a) * (g.r + 0.035); o.position.y += 0.01 * Math.sin(t * 2 + i); void upp }}><sphereGeometry args={[0.032, 12, 9]} /></Agnir>
  </group>
}
export function Taugafruman({ v }: Senueigindi) {
  const k = useMjukt(v ? 0 : 1, 0.9), hop = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (hop.current) hop.current.rotation.y = 0.4 * Math.sin(clock.elapsedTime * 0.35) })
  return <Rammi y={0.05} snu={[0.05, -0.1, 0]}><group ref={hop} position={[0, -0.35, 0]}><Tre k={k} /></group>
    <Merki key={v} position={[0, -2.75, 0.4]} texti={v ? 'Færri greinar og snertistaðir' : 'Mörg taugamót'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Skeiðin fjögur ---------- */
const faerni = (u: number) => 0.1 + 0.62 * S(u, 0, 0.22) - 0.48 * S(u, 0.27, 0.47) + 0.06 * S(u, 0.55, 0.7) - 0.14 * S(u, 0.78, 1)
const SKL = ['#7ab8e0', '#e07a60', '#b0a0d8', '#8a90a8'], ALDUR = ['6 mán.', '1 árs', '4 ára', '10 ára']
export function Skeidin({ v }: Senueigindi) {
  const B = 6, H = 3.2, N = 200, k = useMjukt(v, 2.4), kula = useRef<THREE.Mesh>(null), L = useMemo(() => SKL.map((c) => new THREE.Color(c)), []), gra = useMemo(() => new THREE.Color('#5a5270'), [])
  useFrame(({ clock }) => { const u = (k.current + 0.5 + 0.38 * Math.sin(clock.elapsedTime * 0.9)) / 4; kula.current?.position.set((u - 0.5) * B, faerni(u) * H - 1.5 + 0.18, 0.1) })
  return <Rammi y={0.35} snu={[0.06, -0.14, 0]}>
    {[0, 1, 2, 3].map((i) => <mesh key={i} position={[((i + 0.5) / 4 - 0.5) * B, -1.62, 0]} raycast={() => null}><boxGeometry args={[B / 4 - 0.06, 0.12, 0.6]} /><Mott c={i === v ? SKL[i] : '#5a5270'} /></mesh>)}
    <Agnir n={N} litur="#fff" lita={(i, c) => { const j = Math.min(3, Math.floor((i / N) * 4)); c.copy(j === v ? L[j] : gra) }} f={(i, _t, o) => { const u = i / N, y0 = faerni(u) * H, dy = faerni(u + 1 / N) * H - y0, dx = B / N; o.position.set((u - 0.5) * B, y0 + dy / 2 - 1.5, 0); o.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; const b = Math.floor(u * 4) === v ? 1.5 : 1; o.scale.set(b, Math.hypot(dx, dy) + 0.015, b) }}><cylinderGeometry args={[0.05, 0.05, 1, 12]} /></Agnir>
    <mesh ref={kula} raycast={() => null}><sphereGeometry args={[0.17, 32, 24]} /><Mott c={GULT} /></mesh>
    {ALDUR.map((n, i) => <Merki key={n} position={[(i / 4 - 0.5) * B + 0.35, -2.05, 0]} texti={n} flokkur="daufur" />)}
    <Merki key={v} position={[0, -2.75, 0]} texti={['Þroskinn hægir á sér', 'Færni tapast', 'Jafnvægi', 'Hreyfingar þyngjast'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Öndunin ---------- */
const HAM = 9, hamur = (t: number) => { const u = ((t % HAM) + HAM) % HAM; return S(u, 0, 0.6) * (1 - S(u, 4.6, 5.2)) }
const LUNGU = ['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN']
export function Ondunin({ v }: Senueigindi) {
  const g = useNet('ondun'), k = useMjukt(v, 1.4), T = useRef(0), lunga = useRef<THREE.Group>(null)
  const y = (t: number) => { const q = k.current; return (1 - q) * 0.42 * Math.sin(t * 1.6) + q * hamur(t) * 0.55 * Math.sin(t * 4.2) }
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const s = 1 + 0.13 * y(T.current); lunga.current?.scale.set(s, 1 + (s - 1) * 0.7, s) })
  const N = 420, B = 6.2, dx = B / N
  return <Rammi y={0.35} snu={[0.05, -0.12, 0]}>
    <group position={[0, 1.05, 0]} scale={1.15}><group ref={lunga}><group position={[0, -4.1, -0.1]}>{LUNGU.map((n) => <mesh key={n} geometry={g[n]} raycast={() => null}><Mott c="#d08a90" /></mesh>)}{['barki', 'berkjur'].map((n) => <mesh key={n} geometry={g[n]} raycast={() => null}><Mott c="#c8b8c8" /></mesh>)}</group></group></group>
    <Agnir n={N} litur="#fff" lita={(i, c) => { const t = T.current - ((N - i) * dx) / 0.75; c.set('#7ac0e8').lerp(new THREE.Color(hamur(t) < 0.1 ? '#e06a60' : GULT), k.current) }} f={(i, _t, o) => { const t = T.current - ((N - i) * dx) / 0.75, a = y(t), dy = y(t + dx / 0.75) - a; o.position.set(i * dx - B / 2, -1.55 + a + dy / 2, 0.4); o.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; o.scale.y = Math.hypot(dx, dy) + 0.02 }}><cylinderGeometry args={[0.04, 0.04, 1, 8]} /></Agnir>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Hröð öndun og hlé til skiptis' : 'Jafn taktur'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Of lítið og of mikið ---------- */
export function Magnid({ v }: Senueigindi) {
  const M = [0.1, 0.5, 1], k = useMjukt(M[v], 1.5), nal = useRef<THREE.Group>(null), P = useMemo(() => gull(150), []), hop = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (nal.current) nal.current.position.y = -1.35 + 2.7 * k.current + 0.02 * Math.sin(t * 3); if (hop.current) hop.current.rotation.y = t * 0.15 })
  return <Rammi y={0.4} snu={[0.08, -0.15, 0]}>
    <group position={[-0.9, 0, 0]}><group ref={hop}>
      <Agnir n={150} litur={FJOLA} ljos={0.18} f={(i, t, o) => { const s = S(k.current * 150 - i, 0, 5); if (s < 0.03) return false; const q = P[(i * 61) % 150], r = 1.35 * Math.cbrt(slembi(i, 4)); o.position.set(q.x * r + 0.05 * Math.sin(t + i), q.y * r + 0.05 * Math.cos(t * 0.9 + i), q.z * r); o.scale.setScalar(s) }}><sphereGeometry args={[0.1, 18, 14]} /></Agnir>
    </group><mesh renderOrder={5} raycast={() => null}><sphereGeometry args={[1.62, 56, 40]} /><meshPhysicalMaterial color="#8a90d0" transparent opacity={0.2} roughness={0.4} clearcoat={0.6} depthWrite={false} /></mesh></group>
    <group position={[1.95, 0, 0]}>{[['#e07060', -0.95, 0.8], ['#70c090', 0, 1.1], ['#e07060', 0.95, 0.8]].map(([c, y, h], i) => <mesh key={i} position={[0, y as number, 0]} raycast={() => null}><boxGeometry args={[0.4, (h as number) - 0.04, 0.3]} /><Mott c={c as string} /></mesh>)}
      <group ref={nal}><mesh position={[-0.36, 0, 0.1]} rotation={[0, 0, -Math.PI / 2]} raycast={() => null}><coneGeometry args={[0.15, 0.28, 24]} /><Mott c="#f0e0b8" /></mesh></group></group>
    <Merki key={v} position={[0, -2.6, 0]} texti={['Of lítið MeCP2', 'Mátulegt', 'Tvöfalt magn'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Afturkoman og genaferjan ---------- */
export function Afturkoman({ v }: Senueigindi) {
  const k = useMjukt(v === 1 ? 1 : 0, 0.7), hop = useRef<THREE.Group>(null), t0 = useTimi(v), veira = useMemo(() => new THREE.IcosahedronGeometry(0.2, 0), [])
  useFrame(({ clock }) => { if (hop.current) hop.current.rotation.y = 0.35 * Math.sin(clock.elapsedTime * 0.35) })
  return <Rammi y={0.05} snu={[0.05, -0.1, 0]}><group position={[0, -0.35, 0]}><group ref={hop}><Tre k={k} c={v === 2 ? '#7a90c8' : '#8a7ad0'} /></group>
    {v === 1 && <Agnir n={18} litur={FJOLA} ljos={0.35} f={(i, t, o) => { const u = (i / 18 + t * 0.3) % 1, a = i * 2.4; o.position.set(Math.cos(a) * u * 0.45, Math.sin(a) * u * 0.45, 0.42); o.scale.setScalar(Math.min(1, t0.current) * Math.min(1, u * 5, (1 - u) * 4)) }}><sphereGeometry args={[0.055, 16, 12]} /></Agnir>}
    {v === 2 && <Agnir n={9} litur="#60c0a0" ljos={0.15} f={(i, t, o) => { const u = (i / 9 + t0.current * 0.11) % 1, a = (i / 9) * Math.PI * 2 + 0.4, r = 2.5 * (1 - S(u, 0, 0.8)) + 0.12; o.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.8, 0.5); o.rotation.set(t + i, t * 0.7, 0); o.scale.setScalar(Math.min(1, u * 6) * (1 - S(u, 0.75, 0.9))) }}><primitive object={veira} attach="geometry" /></Agnir>}
  </group>
    <Merki key={v} position={[0, -2.75, 0.4]} texti={['Slökkt á geninu', 'Kveikt aftur á geninu', 'Veiruskel ber gen inn'][v]} flokkur="fremst" />
  </Rammi>
}

export const Tolur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[88, 84, 84][v]} lit={[GULT, '#7ab8e0', '#e09070'][v]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={FJOLA} merki="Ein í 10 til 15 svona hópum" />

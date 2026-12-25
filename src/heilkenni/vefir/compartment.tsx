import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S } from '../Rammi'

const VODVI = '#a04850', FOLUR = '#8a7484', FASCIA = '#d8d0c0', BLOD = '#e05058', TAUG = '#e8c860', VOKVI = '#d8c878'

/* ---------- Þversnið af fótlegg ---------- */
type P2 = [number, number]
const HOLF: { n: string; c: string; p: P2[] }[] = [
  { n: 'fremra', c: VODVI, p: [[0.88, 1.56], [0.4, 1.78], [-0.08, 1.7], [0.1, 1.05], [-0.18, 0.4], [0.72, 0.2], [1.08, 0.6], [1.16, 1.2]] },
  { n: 'hlid', c: '#8a4a68', p: [[1.42, 1.18], [1.82, 0.65], [1.9, -0.05], [1.62, -0.5], [1.46, -0.05], [1.28, 0.5]] },
  { n: 'djupt', c: '#7a4450', p: [[-1.3, 0.4], [-0.4, 0.12], [0.7, -0.1], [0.95, -0.48], [0.3, -0.75], [-0.7, -0.62], [-1.42, -0.12]] },
  { n: 'grunnt', c: '#94504c', p: [[-1.62, -0.25], [-0.8, -0.9], [0.3, -1.04], [1.15, -0.8], [1.62, -0.85], [1.2, -1.52], [0, -1.86], [-1.15, -1.5], [-1.74, -0.85]] },
]
const ferill = (p: P2[], z = 0) => new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, z)), true, 'centripetal')
const midja = (p: P2[]): P2 => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length]
const kubbur = (p: P2[], d: number, b: number) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(ferill(p).getPoints(90).map((q) => new THREE.Vector2(q.x, q.y))), { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 5, curveSegments: 4 }); g.translate(0, 0, -d / 2); return g }
const SKOFL: P2[] = [[-1.25, 1.3], [-0.4, 1.6], [-0.15, 1.02], [-0.5, 0.38], [-1.2, 0.62]]
const HUD_R = 2.12, GAT = 0.5, MITT = Math.atan2(1.56, 0.88)
/** Boginn hluti af lokaðri línu, frá hlutfalli a til b. */
const hluti = (c: THREE.Curve<THREE.Vector3>, a: number, b: number, r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 90 }, (_, i) => c.getPoint((a + ((b - a) * i) / 89 + 1) % 1))), 160, r, 12)
/** v: 0 venjulega, 1 bólga í fremra hólfi, 2 skorið á fascíuna. */
function Snidid({ v, merki }: { v: number; merki: string }) {
  const k = useMjukt(v === 1 ? 1 : 0, 0.9), op = useMjukt(v === 2 ? 1 : 0, 1.1), hop = useRef<THREE.Group>(null), efni = useRef<THREE.MeshPhysicalMaterial>(null), hud = useRef<THREE.Group>(null)
  const G = useMemo(() => HOLF.map((q) => ({ m: midja(q.p), kub: kubbur(q.p.map(([x, y]): P2 => { const [a, b] = midja(q.p); return [(x - a) * 0.9, (y - b) * 0.9] }), 0.9, 0.05), fas: new THREE.TubeGeometry(ferill(q.p.map(([x, y]): P2 => { const [a, b] = midja(q.p); return [x - a, y - b] }), 0.52), 200, 0.045, 12, true), opin: hluti(ferill(q.p.map(([x, y]): P2 => { const [a, b] = midja(q.p); return [x - a, y - b] }), 0.52), 0.075, 0.925, 0.045) })), [])
  const bein = useMemo(() => kubbur(SKOFL, 1.05, 0.05), []), a = useMemo(() => new THREE.Color(VODVI), []), b = useMemo(() => new THREE.Color(FOLUR), [])
  const hringur = useMemo(() => [0, 1].map((o) => { const s = MITT + (o ? GAT / 2 : 0), L = Math.PI * 2 - (o ? GAT : 0), c = new THREE.CatmullRomCurve3(Array.from({ length: 80 }, (_, i) => { const h = s + (L * i) / (o ? 79 : 80); return new THREE.Vector3(Math.cos(h) * HUD_R, Math.sin(h) * HUD_R, 0.35) }), !o); return new THREE.TubeGeometry(c, 240, 0.14, 16, !o) }), [])
  const PT = useMemo(() => Array.from({ length: 120 }, (_, i) => { const j = i % 4, c = ferill(HOLF[j].p), q = c.getPoint(slembi(i, 621)), m = midja(HOLF[j].p), r = 0.8 * Math.sqrt(slembi(i, 622)); return [j, (q.x - m[0]) * r, (q.y - m[1]) * r] as const }), [])
  const staerd = () => 1 + 0.13 * k.current + 0.07 * op.current
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (hop.current) hop.current.scale.set(staerd() * (1 + 0.006 * k.current * Math.sin(t * 5)), staerd(), 1); efni.current?.color.copy(a).lerp(b, k.current); if (hud.current) hud.current.scale.setScalar(1 + 0.05 * k.current + 0.02 * op.current) })
  return <Rammi y={0.35} snu={[-0.32, -0.3, 0]}>
    <group ref={hud}><mesh geometry={hringur[v === 2 ? 1 : 0]} raycast={() => null}><Mott c="#b88a78" /></mesh></group>
    <mesh geometry={bein} raycast={() => null}><Mott c="#c8bca0" /></mesh>
    <mesh position={[1.12, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><cylinderGeometry args={[0.24, 0.24, 1.1, 32]} /><Mott c="#c8bca0" /></mesh>
    {G.map((q, i) => <group key={i} position={[q.m[0], q.m[1], 0]}><group ref={i ? undefined : hop}>
      <mesh geometry={q.kub} raycast={() => null}>{i ? <Mott c={HOLF[i].c} /> : <meshPhysicalMaterial ref={efni} color={VODVI} roughness={0.65} clearcoat={0.2} envMapIntensity={0.3} />}</mesh>
      <mesh geometry={!i && v === 2 ? q.opin : q.fas} raycast={() => null}><Mott c={FASCIA} /></mesh></group></group>)}
    {/* Blóð í háræðunum á skurðfletinum */}
    <Agnir n={120} litur={BLOD} ljos={0.3} r={0.045} f={(i, t, o) => { const [j, x, y] = PT[i], lif = j ? 1 : 1 - k.current; if (slembi(i, 623) > lif) return false; const u = (slembi(i, 624) + t * 0.35) % 1, s = j ? 1 : staerd(); o.position.set(G[j].m[0] + x * s + 0.05 * Math.cos(i) * u, G[j].m[1] + y * s + 0.05 * Math.sin(i) * u, 0.54); o.scale.setScalar(Math.sin(u * Math.PI)) }} />
    <Merki position={[0.75, 2.65, 0]} texti="Fremra hólf" flokkur="daufur" /><Merki position={[-1.9, 1.95, 0]} texti="Sköflungur" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Holfin = ({ v }: Senueigindi) => <Snidid v={v} merki={v ? 'Hólfið þrútnar en himnan gefur ekki eftir' : 'Fjögur hólf í fótleggnum'} />
export const Adgerdin = ({ v }: Senueigindi) => <Snidid v={v + 1} merki={v ? 'Þrýstingurinn fellur og blóðið kemur aftur' : 'Blóðið kemst ekki að'} />

/* ---------- Háræðin klemmist ---------- */
export function Haraedin({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), k = useMjukt(v, 0.8), T = useRef(0), aed = useRef<THREE.Group>(null), vod = useRef<(THREE.Group | null)[]>([])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) * (1 - 0.95 * k.current); aed.current?.scale.set(1, 1 - 0.66 * k.current, 1 - 0.2 * k.current); vod.current.forEach((m, i) => { if (m) { m.position.y = (i ? -1 : 1) * (1.55 - 0.42 * k.current); m.scale.set(1, 1 + 0.18 * k.current, 1 + 0.1 * k.current) } }) })
  return <Rammi y={0.35} snu={[0.16, -0.2, 0]}>
    {[0, 1].map((h) => <group key={h} ref={(m) => { vod.current[h] = m }}>{[-1, 0, 1].map((j) => <mesh key={j} position={[0, h ? 0.12 * Math.abs(j) : -0.12 * Math.abs(j), j * 0.72 - 0.2]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.46, 6.2, 16, 36]} /><Mott c={j ? '#8a4048' : VODVI} /></mesh>)}</group>)}
    <group ref={aed}><mesh rotation={[0, 0, Math.PI / 2]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.62, 0.62, 7.2, 48, 1, true]} /><meshPhysicalMaterial color="#c86a78" transparent opacity={0.36} depthWrite={false} side={THREE.DoubleSide} roughness={0.6} envMapIntensity={0.3} /></mesh></group>
    <Agnir n={26} litur="#b03440" ljos={0.08} f={(i, t, o) => { if (i > 26 - 10 * k.current) return false; const u = (i / 26 + T.current * 0.09) % 1; o.position.set(-3.5 + 7 * u + 0.015 * Math.sin(t * 2 + i), (slembi(i, 631) - 0.5) * 0.6 * (1 - 0.85 * k.current), (slembi(i, 632) - 0.5) * 0.4); o.rotation.set(Math.PI / 2 * k.current + i * (1 - k.current), i * 2 * (1 - k.current), 0); o.scale.setScalar(0.3 * (1 - 0.35 * k.current) * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Bjúgur á milli frumnanna þrýstir á æðina */}
    <Agnir n={90} litur={VOKVI} ljos={0.2} r={0.06} f={(i, t, o) => { if (slembi(i, 633) > k.current) return false; const h = i % 2 ? 1 : -1; o.position.set(-3.2 + 6.4 * slembi(i, 634), h * (0.36 + 0.22 * slembi(i, 635) + 0.04 * Math.sin(t * 2 + i)), 0.35 + 0.6 * slembi(i, 636)) }} />
    <Merki position={[-2.8, 2.45, 0]} texti="Vöðvi" flokkur="daufur" /><Merki position={[2.7, 2.45, 0]} texti="Háræð í miðjunni" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Þrýstingurinn lokar háræðinni' : 'Blóðið streymir hjá'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Tíminn ---------- */
const TR: P2[] = (() => { const u: P2[] = [[0, 0]]; for (let r = 1; r < 4; r++) for (let i = 0; i < r * 6; i++) { const a = (i * Math.PI) / (r * 3); u.push([Math.cos(a) * r * 0.44, Math.sin(a) * r * 0.44]) } return u })()
/** Vöðvaþræðir og taug eftir 1, 3 og 12 tíma. Hlutföllin eru til skýringar. */
export function Klukkan({ v }: Senueigindi) {
  const dau = useMjukt([0, 0.22, 0.85][v], 0.7), taug = useMjukt([0.45, 0.2, 0][v], 0.8), a = useMemo(() => new THREE.Color(VODVI), []), b = useMemo(() => new THREE.Color('#5a5460'), []), T1 = useMemo(() => new THREE.Color(TAUG), []), ef = useRef<THREE.MeshPhysicalMaterial>(null)
  const D = useMemo(() => TR.map((_, i) => slembi(i, 641)), [])
  useFrame(() => { ef.current?.color.copy(b).lerp(T1, 0.25 + 1.6 * taug.current) })
  return <Rammi y={0.35} snu={[0.12, -0.62, 0]}>
    <Agnir n={TR.length} litur="#fff" ljos={0} lita={(i, c) => { c.copy(a).lerp(b, S(dau.current - D[i], -0.08, 0.08)) }} f={(i, t, o) => { const d = S(dau.current - D[i], -0.08, 0.08); o.position.set(0.02 * (1 - d) * Math.sin(t * 2 + i), 0.55 + TR[i][1], TR[i][0]); o.rotation.z = Math.PI / 2; o.scale.set(1 - 0.12 * d, 1, 1 - 0.12 * d) }}><capsuleGeometry args={[0.2, 4.6, 12, 22]} /></Agnir>
    <mesh position={[0, -1.55, 0.3]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.17, 5.4, 14, 26]} /><meshPhysicalMaterial ref={ef} color={TAUG} roughness={0.6} clearcoat={0.2} envMapIntensity={0.3} /></mesh>
    <Agnir n={12} litur="#fff0b0" ljos={0.35} r={0.1} f={(i, t, o) => { if (slembi(i, 642) > taug.current * 1.6) return false; const u = (i / 12 + t * 0.25) % 1; o.position.set(-2.7 + 5.4 * u, -1.55, 0.47); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Merki position={[-2, 2.55, 0]} texti="Vöðvaþræðir" flokkur="daufur" /><Merki position={[2.9, -1.75, 0]} texti="Taug" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={['Taugin dofnar en getur jafnað sig', 'Fyrstu vöðvaþræðirnir deyja', 'Varanlegur skaði'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Fótleggurinn ---------- */
const FREMRA = ['skoflung_fr', 'storuta_rettir', 'taerettir'], ONNUR = ['dalk_langi', 'dalk_stutti', 'kalf_innri', 'kalf_ytri', 'solavodvi', 'hasin']
/** v: 0 verkur, 1 dofi, 2 lömun. Boðin fara frá fætinum og upp eftir fremra hólfinu. */
export function Leggurinn({ v }: Senueigindi) {
  const b = useNet('stod-leggur'), g = useNet('stod-vodvar'), verk = useMjukt([1, 0.35, 0][v], 1), bod = useMjukt([1, 0.3, 0][v], 1), efni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c04a40', roughness: 0.6, clearcoat: 0.2, envMapIntensity: 0.3, emissive: new THREE.Color('#ff4020'), emissiveIntensity: 0 }), []), a = useMemo(() => new THREE.Color('#c04038'), []), c = useMemo(() => new THREE.Color(FOLUR), [])
  const leid = useMemo(() => new THREE.CatmullRomCurve3([[1.15, -10.45, 2.1], [0.98, -10.15, 1.55], [0.86, -9.7, 1.2], [0.95, -8.6, 1.25], [1.12, -7.4, 1.25], [1.12, -6.4, 0.9]].map((q) => new THREE.Vector3(...(q as [number, number, number])))), [])
  useFrame(({ clock }) => { efni.color.copy(c).lerp(a, verk.current); efni.emissiveIntensity = 0.28 * verk.current * (0.5 + 0.5 * Math.sin(clock.elapsedTime * 5)) })
  return <Rammi y={0.35} snu={[0.08, -0.75, 0]}><group scale={0.98} position={[-0.9, 8.25, -1.05]}>
    {['skoflungur', 'dalkur', 'vala', 'fotur'].map((n) => <mesh key={n} geometry={b[n]} raycast={() => null}><Mott c="#c8bca0" /></mesh>)}
    {ONNUR.map((n) => g[n] && <mesh key={n} geometry={g[n]} raycast={() => null}><Mott c={n === 'hasin' ? '#b8b0a0' : '#6a3a44'} /></mesh>)}
    {FREMRA.map((n) => g[n] && <mesh key={n} geometry={g[n]} material={efni} raycast={() => null} />)}
    <Agnir n={26} litur="#f0d070" ljos={0.35} r={0.055} f={(i, t, o) => { if (slembi(i, 651) > bod.current) return false; const u = (i / 26 + t * 0.16) % 1; leid.getPoint(u, o.position); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
  </group><Merki key={v} position={[0, -2.95, 0]} texti={['Verkur sem fer vaxandi', 'Færri boð berast frá fætinum', 'Vöðvinn svarar ekki'][v]} flokkur="fremst" /></Rammi>
}

export const Orsakir = () => <Sulur s={[{ n: 'Leggur: 40%', h: 0.4, c: '#d8a860' }, { n: 'Mar: 23%', h: 0.23, c: '#c86a6a' }, { n: 'Armur: 18%', h: 0.18, c: '#7aa8c8' }]} merki="Hlutfall tilfella eftir áverka" />
export const Maelingin = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Neðri mörk: 80', h: 0.8, c: '#d06a70' }, { n: `Í hólfinu: ${v ? 55 : 10}`, h: v ? 0.55 : 0.1, c: v ? '#e0a040' : '#6aa890' }]} merki={v ? 'Munurinn er 25 mmHg' : 'Munurinn er 70 mmHg'} />
export const Fjoldinn = () => { useTimi(0); return <Hundrad hlutlaust fjoldi={7} lit="#d8a860" /> }

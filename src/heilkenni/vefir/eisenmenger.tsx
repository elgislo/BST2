import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { useSima } from '../Litningar'
import { Mott, Rammi, S, type P3 } from '../Rammi'
import { AEDAR, BLATT, HOLF, LEID, LOKUR, RAUTT, UTAN, lina } from './down'

/* ---------- Hjarta með opi milli slegla ---------- */
const TIL_HAEGRI: P3[] = [[2.9, 2.2, 0], [1.7, 1.5, 0], [1.05, 1, 0], [1, 0.1, 0], [0.85, -0.7, 0.05], [0, -0.88, 0.1], [-0.6, -1, 0.45], [-0.45, 0.4, 0.85], [-0.4, 2, 0.8], [-0.9, 3.1, 0.6]]
const TIL_VINSTRI: P3[] = [[-2.9, 2.5, 0], [-1.7, 1.7, 0], [-1.1, 1, 0], [-0.95, 0.1, 0], [-0.85, -0.7, 0.05], [0, -0.88, 0.1], [0.55, -1.1, 0.35], [0.4, 0.4, 0.6], [0.45, 2.1, 0.5], [0.85, 3.2, 0.3]]
const GAT = [[-0.4, -0.88], [-0.2, -0.58], [0.2, -0.58], [0.4, -0.88], [0.2, -1.18], [-0.2, -1.18]]
/** atta: -1 blóð fer frá vinstri til hægri, 1 frá hægri til vinstri, 0 ekkert fer yfir. */
function Hjarta({ op, atta, bot = 0, merki, lykill }: { op: number; atta: number; bot?: number; merki: string; lykill: number }) {
  const sima = useSima(), o0 = useMjukt(op, 1.8), b0 = useMjukt(bot, 1.6), slag = useRef<THREE.Group>(null), gat = useRef<THREE.Mesh>(null), botin = useRef<THREE.Mesh>(null), lok = useRef<(THREE.Group | null)[]>([])
  const N = useMemo(() => {
    const u = lina(UTAN); u.holes.push(...HOLF.map((h) => new THREE.Path(lina(h).getPoints()))); const st = { depth: 0.8, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.07, bevelSegments: 5, curveSegments: 60 }
    return { heilt: new THREE.ExtrudeGeometry(u, st), gat: new THREE.ExtrudeGeometry(lina(GAT), { ...st, depth: 0.86 }), bak: new THREE.ExtrudeGeometry(lina(UTAN), { ...st, depth: 0.1 }), leid: [LEID[0], LEID[1], TIL_HAEGRI, TIL_VINSTRI].map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')) }
  }, [])
  const aedar = useMemo(() => AEDAR.map((a) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(a.p.map((q) => new THREE.Vector3(...q))), 40, a.r, 24)), [])
  const takt = (t: number) => { const u = (t * 0.95) % 1; return Math.max(0, Math.sin(u * Math.PI * 2)) ** 2 }
  useFrame(({ clock }) => {
    const s = takt(clock.elapsedTime), a = o0.current * (1 - b0.current); slag.current?.scale.setScalar(1 - 0.025 * s)
    if (gat.current) { (gat.current.material as THREE.MeshPhysicalMaterial).opacity = 0.96 * a; gat.current.visible = a > 0.03 }
    if (botin.current) { const b = b0.current; botin.current.visible = b > 0.03; botin.current.scale.setScalar(1); (botin.current.material as THREE.MeshPhysicalMaterial).opacity = b }
    lok.current.forEach((g) => { if (g) g.rotation.x = 0.9 * (1 - s) })
  })
  return <group position={sima ? [0.1, 0.95, 0] : [1.05, 0.02, 0]} scale={sima ? 0.47 : 0.9} rotation={[0.05, -0.12, 0]}><group ref={slag}>
    <mesh geometry={N.bak} position={[0, 0, -0.62]} raycast={() => null}><meshPhysicalMaterial color="#5a2230" roughness={0.7} /></mesh>
    <mesh geometry={N.heilt} position={[0, 0, -0.5]} raycast={() => null}><meshPhysicalMaterial color="#b8485a" roughness={0.45} clearcoat={0.5} envMapIntensity={0.4} /></mesh>
    <mesh ref={gat} geometry={N.gat} position={[0, 0, -0.44]} raycast={() => null}><meshPhysicalMaterial color="#2a0d18" roughness={0.8} transparent opacity={0} /></mesh>
    <mesh ref={botin} geometry={N.gat} position={[0, 0, -0.42]} raycast={() => null}><meshPhysicalMaterial color="#cfe8dc" roughness={0.75} transparent opacity={0} /></mesh>
    {AEDAR.map((a, i) => <mesh key={i} geometry={aedar[i]} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color={a.c} transparent opacity={0.42} roughness={0.35} clearcoat={0.5} side={THREE.DoubleSide} depthWrite={false} /></mesh>)}
    {LOKUR.map(([x, y], i) => <group key={i} position={[x, y, 0.1]} ref={(m) => { lok.current[i] = m }}>{[-1, 1].map((h) => <mesh key={h} position={[h * 0.22, 0, 0.1]} rotation={[0, 0, h * 0.25]} raycast={() => null}><boxGeometry args={[0.4, 0.05, 0.5]} /><meshPhysicalMaterial color="#f0d8c0" roughness={0.5} clearcoat={0.4} /></mesh>)}</group>)}
    <Agnir key={atta} n={200} litur="#fff" lita={(i, c) => { const h = i % 20; c.copy(h < 7 || (h >= 14 && atta > 0) ? BLATT : RAUTT) }} r={0.085} f={(i, t, o) => {
      const h = i % 20, yfir = h >= 14, k = h < 7 ? 0 : h < 14 ? 1 : atta > 0 ? 3 : 2; if (yfir && (!atta || slembi(i, 5) > o0.current * (1 - b0.current))) return false
      const u = (slembi(i, 6) + t * 0.13 + 0.012 * takt(t)) % 1; N.leid[k].getPointAt(u, o.position); o.position.x += (slembi(i, 7) - 0.5) * 0.34; o.position.y += (slembi(i, 8) - 0.5) * 0.3; o.position.z += 0.42 + (slembi(i, 9) - 0.5) * 0.12; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9))
    }} />
    <Merki key={lykill} position={sima ? [0, -3.35, 0.5] : [0, -3.05, 0.5]} texti={merki} flokkur="fremst" />
    <Merki position={[-1.25, 3.25, 0.6]} texti="Til lungna" flokkur="daufur" /><Merki position={[1.2, 3.35, 0.4]} texti="Út í líkamann" flokkur="daufur" />
  </group></group>
}
export const Opid = ({ v }: Senueigindi) => <Hjarta op={v} atta={-1} lykill={v} merki={v ? 'Blóð fer yfir til hægri' : 'Veggurinn er heill'} />
export const Snuningur = ({ v }: Senueigindi) => <Hjarta op={1} atta={v ? 1 : -1} lykill={v} merki={v ? 'Blátt blóð fer út í líkamann' : 'Rautt blóð fer aftur til lungna'} />
export const Lokun = ({ v }: Senueigindi) => <Hjarta op={1} bot={v ? 0 : 1} atta={v ? 1 : -1} lykill={v} merki={v ? 'Straumurinn hefur snúist' : 'Bót lokar opinu'} />

/* ---------- Þverskurður af lungnaæð ---------- */
/** k: 0 þunnur veggur, 1 þykkur og þröngt gat. */
function Lungnaaed({ mark, merki, lykill, lyf = false, boð = 0 }: { mark: number; merki: string; lykill: number; lyf?: boolean; boð?: number }) {
  const g = useNet('blodfrumur'), k = useMjukt(mark, 0.6), veggur = useRef<THREE.Mesh>(null), thel = useRef<THREE.Mesh>(null), YTRI = 1.95, innra = () => 1.5 - 0.95 * k.current
  const vod = useMemo(() => Array.from({ length: 84 }, (_, i) => ({ h: (i % 28) * ((Math.PI * 2) / 28) + Math.floor(i / 28) * 0.11, l: Math.floor(i / 28) })), [])
  useFrame(({ clock }) => { const p = 1 + 0.015 * Math.sin(clock.elapsedTime * 3); thel.current?.scale.set(innra() * p, innra() * p, 1); if (veggur.current) veggur.current.rotation.z = 0.02 * Math.sin(clock.elapsedTime) })
  return <Rammi y={0.35} snu={[-0.28, -0.32, 0]}>
    <mesh ref={veggur} raycast={() => null}><torusGeometry args={[YTRI + 0.12, 0.14, 24, 120]} /><Mott c="#8a5a78" /></mesh>
    {/* Sléttir vöðvar vefjast um æðina og þykkna */}
    <Agnir n={84} litur="#c06a78" ljos={0.03} f={(i, t, o) => { const { h, l } = vod[i], th = YTRI - innra(), r = innra() + 0.1 + (th - 0.1) * ((l + 0.5) / 3); o.position.set(Math.cos(h) * r, Math.sin(h) * r, 0); o.rotation.z = h; o.scale.set(Math.max(0.08, th / 3) * 1.05 / 0.2, (0.62 * r) / 1.8 * 1.1, 1 + 0.03 * Math.sin(t + i)) }}><capsuleGeometry args={[0.1, 0.32, 10, 18]} /></Agnir>
    <mesh ref={thel} raycast={() => null}><torusGeometry args={[1, 0.05, 18, 100]} /><Mott c="#e8b0a0" /></mesh>
    <Agnir n={22} litur="#b03440" ljos={0.05} f={(i, t, o) => { const u = (slembi(i, 821) + t * (0.12 - 0.05 * k.current)) % 1, R = innra() - 0.3, h = i * 2.4, r = Math.max(0, R) * Math.sqrt(slembi(i, 822)); if (slembi(i, 823) > 1 - 0.7 * k.current) return false; o.position.set(Math.cos(h) * r, Math.sin(h) * r, -1.6 + 3.2 * u); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(0.36 * Math.min(1, u * 6, (1 - u) * 6)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Endothelin (gult) festist á vöðvann, lyfið (grænt) situr fyrir */}
    {boð > 0 && <Agnir n={26} litur="#e8c850" ljos={0.25} r={0.085} f={(i, t, o) => { const h = i * 2.4 + 0.1 * Math.sin(t + i), r = lyf ? innra() * (0.35 + 0.35 * slembi(i, 824)) : innra() + 0.12; o.position.set(Math.cos(h) * r, Math.sin(h) * r, 0.42 + (lyf ? 0.2 * Math.sin(t * 1.3 + i) : 0)) }} />}
    {boð > 0 && lyf && <Agnir n={26} litur="#6ac890" ljos={0.25} f={(i, t, o) => { const h = i * 2.4, r = innra() + 0.12, a = S(t, 0, 0.1); o.position.set(Math.cos(h) * r, Math.sin(h) * r, 0.42); o.rotation.set(i, t * 0.3 + i, 0); o.scale.setScalar(0.12 * a) }}><octahedronGeometry args={[1, 0]} /></Agnir>}
    <Merki key={lykill} position={[0, -2.9, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Lungnaaedin = ({ v }: Senueigindi) => <Lungnaaed mark={v} lykill={v} merki={v ? 'Þykkur veggur, þröng æð' : 'Þunnur veggur, víð æð'} />
export const Lyfid = ({ v }: Senueigindi) => <Lungnaaed mark={v ? 0.62 : 1} lykill={v} boð={1} lyf={!!v} merki={v ? 'Lyfið situr fyrir og æðin víkkar' : 'Endothelin þrengir æðina'} />

/* ---------- Blóðið ---------- */
export function Blodid({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), k = useMjukt(v, 0.7), t0 = useTimi(v), R = useMemo(() => new THREE.Color('#c03440'), []), B = useMemo(() => new THREE.Color('#5a58a8'), [])
  const lit = useMemo(() => new THREE.Color(), []), n = 74
  return <Rammi y={0.35} snu={[0.14, -0.2, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[1.45, 1.45, 7, 64, 1, true]} /><meshPhysicalMaterial color="#c05a60" transparent opacity={0.16} depthWrite={false} side={THREE.DoubleSide} roughness={0.6} envMapIntensity={0.3} /></mesh>
    <Agnir n={n} litur="#fff" ljos={0} lita={(i, c) => { c.copy(lit.copy(R).lerp(B, slembi(i, 831) < 0.42 ? k.current : 0)) }} f={(i, t, o) => { const s = i < 26 ? 1 : S(k.current, (i - 26) / 60, (i - 26) / 60 + 0.2); if (s < 0.03) return false; const u = (slembi(i, 832) + t * (0.08 - 0.03 * k.current)) % 1, h = i * 2.4, r = 1.12 * Math.sqrt(slembi(i, 833)); o.position.set(-3.5 + 7 * u, Math.cos(h) * r, Math.sin(h) * r * 0.8); o.rotation.set(t * 0.4 + i, i * 2, 0); o.scale.setScalar(0.42 * s * Math.min(1, u * 9, (1 - u) * 9, 0.4 + t0.current)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Fleiri blóðkorn, minna súrefni' : 'Næstum öll blóðkornin eru full'} flokkur="fremst" />
  </Rammi>
}
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={8} c="#d86a78" merki="Um 8 af 1000 fæðast með hjartagalla" />

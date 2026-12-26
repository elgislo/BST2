import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Hringur, Slokkt as SlokktSena } from '../Kynlitningar'
import { Settid, useSima, type Sett } from '../Litningar'

const SETT: Sett[] = [
  { par: 23, kyn: [23], skuggi: true, merki: 'Einn X', undir: '45 litningar' },
  { par: 23, kyn: [23, 23], blikk: 1, merki: 'Annan X vantar í sumar', undir: 'Sumar frumur 45, aðrar 46' },
  { par: 23, kyn: [23, 23], styttur: 1, merki: 'Stutta arminn vantar', undir: '46 litningar, en einn styttri' },
]
export const Litningarnir = ({ v }: Senueigindi) => <Settid s={SETT[v]} />
const XX = [23, 23], X = [23]
export const Slokkt = ({ v }: Senueigindi) => <SlokktSena x={v ? X : XX} />
const HRINGUR = [{ bod: 0.32, hormon: 0.8, merki: 'Jafnvægi' }, { bod: 0.95, hormon: 0.06, merki: 'FSH hækkar' }, { bod: 0.35, hormon: 0.05, lyf: 0.75, merki: 'Hringurinn róast' }]
export const Hormonin = ({ v }: Senueigindi) => <Hringur s={HRINGUR[v]} kirtill="eggjastokkur" nafn="Eggjastokkur" hormon="Estrógen" lit="#ff8ac0" />

/* ---------- Eggin ---------- */
const EGG = 230, MAGN = [[1, 1], [0.45, 0.03], [0.17, 0.02]]
/** Staðir eggja í berki eggjastokksins, þéttast yst. */
const STADIR = Array.from({ length: EGG }, (_, i) => { const a = Math.acos(1 - 2 * (i + 0.5) / EGG), f = i * 2.39996, r = 0.62 + 0.32 * slembi(i, 1); return [Math.sin(a) * Math.cos(f) * r, Math.cos(a) * r, Math.sin(a) * Math.sin(f) * r] as P3 })
/** Tveir eggjastokkar hlið við hlið. Eggjunum fækkar með aldri, mun hraðar með einum X. */
export function Eggin({ v }: Senueigindi) {
  const sima = useSima(), m = [useMjukt(MAGN[v][0], 1.1), useMjukt(MAGN[v][1], 1.1)], st = useRef<(THREE.Group | null)[]>([])
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f0a8a8', transparent: true, opacity: 0.26, roughness: 0.4, clearcoat: 0.6, depthWrite: false }), [])
  useFrame(({ clock }) => st.current.forEach((g, i) => { if (!g) return; const s = i ? 0.42 + 0.58 * Math.min(1, m[1].current * 1.4) : 1; g.scale.set(1, s, s); g.rotation.y = clock.elapsedTime * 0.12 }))
  const xs = [-1.85, 1.85]
  return <group position={sima ? [0.1, 1, 0] : [1.05, 0.2, 0]} scale={sima ? 0.46 : 0.96}>
    {xs.map((x, s) => <group key={s} position={[x, 0, 0]} rotation={[0, 0, s ? -0.25 : 0.25]}><group ref={(g) => { st.current[s] = g }}>
      <mesh scale={[1.6, 1.05, 1.05]} material={e} renderOrder={5} raycast={() => null}><sphereGeometry args={[1, 64, 48]} /></mesh>
      {[1, 0.5].map((h) => <Agnir key={h} n={EGG} litur={h === 1 ? '#ffd9b8' : '#c8506a'} ljos={h === 1 ? 0.15 : 0.1} f={(i, t, o) => { const k = Math.min(1, Math.max(0, (m[s].current * 1.06 - slembi(i, 2 + s)) * 14)); if (k < 0.03) return false; const q = STADIR[i]; o.position.set(q[0] * 1.5, q[1] * 0.98, q[2] * 0.98 + (h === 1 ? 0 : 0.045)); o.scale.setScalar(k * h * (0.075 + 0.035 * slembi(i, 4)) * (1 + 0.04 * Math.sin(t * 2 + i))) }}><sphereGeometry args={[1, 16, 12]} /></Agnir>)}
    </group></group>)}
    <Merki position={[xs[0], 1.75, 0]} texti="Tveir X" flokkur="daufur" /><Merki position={[xs[1], 1.75, 0]} texti="Turner" flokkur="fremst" />
    <Merki key={v} position={[0, -1.75, 0]} texti={['Milljónir eggja', 'Eggin eyðast mishratt', 'Um 400.000 á móti fáum eða engum'][v]} flokkur="daufur" />
  </group>
}

/* ---------- Hæðin ---------- */
/** Lengd skaftsins og aukningin: 6,5 cm af um 150 cm. */
const SKAFT = 1.45, AUKI = 6.5 / 150, HEILD = 2.2
const rennt = (p: number[][]) => new THREE.LatheGeometry(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(60).map((q) => new THREE.Vector2(Math.max(0.0001, q.x), q.y)), 48)
/** Langt bein með vaxtarlínu við hvorn enda. Brjóskfrumur skipta sér þar og verða að beini. */
export function Haedin({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v, 1.4), skaft = useRef<THREE.Mesh>(null), endar = useRef<(THREE.Group | null)[]>([]), lina = useRef<THREE.Mesh>(null), band = useRef<THREE.Mesh>(null), fasi = useRef(0)
  const N = useMemo(() => ({ skaft: rennt([[0.66, -SKAFT], [0.5, -1.2], [0.34, -0.7], [0.3, 0], [0.34, 0.7], [0.5, 1.2], [0.66, SKAFT]]), endi: rennt([[0.68, 0.14], [0.76, 0.32], [0.72, 0.56], [0.46, 0.73], [0, 0.76]]), brjosk: new THREE.CylinderGeometry(0.68, 0.66, 0.15, 48) }), [])
  const auki = () => HEILD * AUKI * k.current
  useFrame((_, dt) => {
    const a = auki(); fasi.current += Math.min(dt, 0.05) * (0.16 + 0.22 * k.current)
    if (skaft.current) skaft.current.scale.y = (SKAFT + a) / SKAFT
    endar.current.forEach((g, i) => { if (g) g.position.y = (i ? -1 : 1) * (SKAFT + a) })
    if (lina.current) lina.current.position.y = SKAFT + 0.76 + a
    if (band.current) { band.current.visible = k.current > 0.02; band.current.scale.y = Math.max(0.001, 2 * a); band.current.position.y = SKAFT + 0.76 }
  })
  return <group position={sima ? [0.1, 0.95, 0] : [1.05, 0.2, 0]} scale={sima ? 0.46 : 0.98} rotation={[0, -0.2, 0]}>
    <mesh ref={skaft} geometry={N.skaft} raycast={() => null}><meshPhysicalMaterial color="#c4b08a" roughness={0.75} envMapIntensity={0.35} /></mesh>
    {[1, -1].map((h, i) => <group key={h} ref={(g) => { endar.current[i] = g }} scale={[1, h, 1]} position={[0, h * SKAFT, 0]}>
      <mesh geometry={N.endi} raycast={() => null}><meshPhysicalMaterial color="#c4b08a" roughness={0.75} envMapIntensity={0.35} side={THREE.DoubleSide} /></mesh>
      <mesh geometry={N.brjosk} position={[0, 0.07, 0]} raycast={() => null}><meshPhysicalMaterial color="#7fd0ff" emissive="#4fb0ff" emissiveIntensity={0.35} roughness={0.35} clearcoat={0.6} /></mesh>
    </group>)}
    {/* Brjóskfrumur færast frá vaxtarlínunni inn í skaftið og verða að beini */}
    <Agnir n={132} litur="#fff" lita={(i, c) => { const u = (Math.floor(i / 44) / 3 + fasi.current + slembi(i % 44, 1) * 0.12) % 1; c.set('#7fd0ff').lerp(new THREE.Color('#fff0d0'), u) }} f={(i, _t, o) => { const h = i % 2 ? -1 : 1, a = Math.floor((i % 44) / 2) / 22 * Math.PI * 2, u = (Math.floor(i / 44) / 3 + fasi.current + slembi(i % 44, 1) * 0.12) % 1, r = 0.68 - 0.2 * u; o.position.set(Math.cos(a) * r, h * (SKAFT + auki() - u * 0.42), Math.sin(a) * r); o.rotation.set(0, -a, 0); const s = Math.min(1, u * 6, (1 - u) * 4); o.scale.set(s, s * 0.55, s) }}><sphereGeometry args={[0.085, 16, 12]} /></Agnir>
    <mesh position={[1.9, 0.1, 0]} raycast={() => null}><boxGeometry args={[0.36, 4.9, 0.09]} /><meshPhysicalMaterial color="#e8d8b0" roughness={0.6} /></mesh>
    <Agnir n={49} litur="#5a4a40" f={(i, _t, o) => { const st = i % 5 ? 0.12 : 0.24; o.position.set(1.72 + st / 2, -2.3 + i * 0.1, 0.06); o.scale.set(st, 0.018, 0.02) }}><boxGeometry args={[1, 1, 1]} /></Agnir>
    <mesh ref={lina} position={[1, SKAFT + 0.76, 0]} raycast={() => null}><boxGeometry args={[2.1, 0.026, 0.3]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.7} /></mesh>
    <mesh ref={band} position={[1.9, SKAFT + 0.76, 0.07]} raycast={() => null}><boxGeometry args={[0.4, 1, 0.09]} /><meshBasicMaterial color="#8fe06a" /></mesh>
    <Agnir n={46} litur="#b8f08a" ljos={0.4} r={0.06} f={(i, t, o) => { if ((i + 0.5) / 46 > k.current) return false; const u = (slembi(i, 1) + t * 0.2) % 1, h = i % 2 ? -1 : 1, a = Math.PI * (0.75 + 0.5 * slembi(i, 2)), r = 2.6 - 1.9 * u; o.position.set(Math.cos(a) * r, h * (SKAFT + 0.07) + (1 - u) * (slembi(i, 3) - 0.5) * 1.4, Math.sin(a) * r + 0.6 * (1 - u) + 0.3); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Merki position={[-0.8, SKAFT + 0.1, 0.2]} hlid={sima ? 0 : -40} texti="Vaxtarlína" flokkur="lina daufur" />
    <Merki key={v} position={[1.9, -2.65, 0.1]} texti={v ? 'Um 4% lengra' : 'Án meðferðar'} flokkur="fremst" />
  </group>
}

/* ---------- Ósæðarlokan og ósæðin ---------- */
const NA = 26, NS = 9, RADIUS = 1.62
/** Ein blaðka: frá veggnum inn að frjálsa jaðrinum. o er opnun frá 0 til 1. */
export function Bladka({ fra, til, opnun, lit }: { fra: number; til: number; lit: string; opnun: { current: number } }) {
  const g = useMemo(() => { const q = new THREE.PlaneGeometry(1, 1, NA, NS); return q }, [])
  useFrame(() => {
    const p = g.attributes.position, o = opnun.current; let n = 0
    for (let j = 0; j <= NS; j++) for (let i = 0; i <= NA; i++) {
      const a = i / NA, s = j / NS, f = fra + (til - fra) * a, vx = Math.cos(f) * RADIUS, vy = Math.sin(f) * RADIUS
      /* Lokuð: jaðarinn fer frá horni inn að miðju og út aftur. Opin: jaðarinn liggur nær veggnum. */
      const h = a < 0.5 ? fra : til, w = Math.abs(1 - 2 * a) ** 0.85, lx = Math.cos(h) * RADIUS * w, ly = Math.sin(h) * RADIUS * w, breidd = Math.sin(a * Math.PI), inn = til - fra > 2.6 ? 0.52 : 0.26, ox = vx * (1 - inn * breidd), oy = vy * (1 - inn * breidd)
      const jx = lx + (ox - lx) * o, jy = ly + (oy - ly) * o
      p.setXYZ(n++, vx + (jx - vx) * s, vy + (jy - vy) * s, (-0.55 * Math.sin(s * Math.PI * 0.8) * (1 - o) + 0.5 * s * o) * breidd ** 0.7)
    }
    p.needsUpdate = true; g.computeVertexNormals()
  })
  return <mesh geometry={g} raycast={() => null}><meshPhysicalMaterial color={lit} side={THREE.DoubleSide} roughness={0.6} clearcoat={0.2} envMapIntensity={0.25} /></mesh>
}
const TH = Math.PI * 2 / 3
export const THRJAR = [0, 1, 2].map((i) => [Math.PI / 2 + i * TH, Math.PI / 2 + (i + 1) * TH]), TVAER = [[0.2, Math.PI + 0.2], [Math.PI + 0.2, 2 * Math.PI + 0.2]]
function Lokan({ tvaer }: { tvaer: boolean }) {
  const o = useRef(0), sima = useSima()
  const takt = (t: number) => { const u = (t * 0.55) % 1; return THREE.MathUtils.smoothstep(u, 0.08, 0.2) * (1 - THREE.MathUtils.smoothstep(u, 0.4, 0.52)) }
  useFrame(({ clock }) => { o.current = takt(clock.elapsedTime) * (tvaer ? 0.92 : 1) })
  return <group rotation={[-0.38, 0.2, 0]}>
    <mesh raycast={() => null}><torusGeometry args={[RADIUS + 0.14, 0.17, 28, 96]} /><meshPhysicalMaterial color="#d85a66" roughness={0.45} clearcoat={0.5} /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.95]} raycast={() => null}><cylinderGeometry args={[RADIUS + 0.16, RADIUS + 0.05, 1.9, 80, 1, true]} /><meshPhysicalMaterial color="#8f2f40" side={THREE.DoubleSide} roughness={0.6} /></mesh>
    {(tvaer ? TVAER : THRJAR).map(([a, b], i) => <Bladka key={`${tvaer}${a}`} fra={a} til={b} opnun={o} lit={['#d89a88', '#c47f78', '#e0ac90'][i]} />)}
    <Agnir n={120} litur="#ff4a4a" ljos={0.12} f={(i, t, q) => { const u = (slembi(i, 1) + t * 0.55) % 1; if (o.current < 0.25 && u < 0.6) return false; const r = Math.sqrt(slembi(i, 2)) * (tvaer ? 0.62 : 0.95), a = slembi(i, 3) * 6.28; q.position.set(Math.cos(a) * r * (tvaer ? 1.35 : 1), Math.sin(a) * r * (tvaer ? 0.62 : 1), -1.3 + u * 4); q.rotation.set(i, i * 2, 0); const s = Math.min(1, u * 6, (1 - u) * 4); q.scale.set(s, s, s * 0.45) }}><sphereGeometry args={[0.12, 16, 12]} /></Agnir>
    <Merki key={String(tvaer)} position={[0, -RADIUS - 0.5, 0.2]} texti={tvaer ? 'Tvær blöðkur, þrengra op' : 'Þrjár blöðkur'} flokkur="fremst" />{!sima && <Merki position={[RADIUS + 0.3, 0.9, 0.2]} hlid={30} texti="Ósæðarloka" flokkur="lina daufur" />}
  </group>
}
const BOGI: P3[] = [[-1.2, -2.4, 0], [-1.25, -0.6, 0], [-1.05, 0.9, 0], [-0.1, 1.65, -0.1], [0.95, 0.95, -0.2], [1.15, -0.4, -0.2], [1.15, -1.5, -0.2], [1.15, -2.7, -0.2]], THRONG = 0.6
/** Hve víð ósæðin er á hverjum stað. Þrengingin er rétt handan við greinina til vinstri handleggs. */
const vidd = (u: number) => (0.46 - 0.08 * u) * (1 - 0.66 * Math.exp(-(((u - THRONG) / 0.035) ** 2)))
function Aedin() {
  const sima = useSima(), kv = useMemo(() => new THREE.CatmullRomCurve3(BOGI.map((q) => new THREE.Vector3(...q))), []), w = useMemo(() => new THREE.Vector3(), [])
  const N = useMemo(() => {
    const n = 150, r = 30, g = new THREE.TubeGeometry(kv, n, 1, r), p = g.attributes.position, c = new THREE.Vector3(), q = new THREE.Vector3(), lit = new Float32Array(p.count * 3), hatt = new THREE.Color('#ff4a4a'), lagt = new THREE.Color('#b86a8a'), k = new THREE.Color()
    for (let i = 0; i <= n; i++) { const u = i / n; kv.getPointAt(u, c); k.copy(hatt).lerp(lagt, THREE.MathUtils.smoothstep(u, THRONG - 0.03, THRONG + 0.08)); for (let j = 0; j <= r; j++) { const m = i * (r + 1) + j; q.set(p.getX(m), p.getY(m), p.getZ(m)).sub(c).multiplyScalar(vidd(u)).add(c); p.setXYZ(m, q.x, q.y, q.z); k.toArray(lit, m * 3) } }
    g.setAttribute('color', new THREE.BufferAttribute(lit, 3)); g.computeVertexNormals()
    const greinar = [[0.42, -0.55, 0.15], [0.48, 0.15, 0.1], [0.54, 0.75, 0]].map(([u, dx, dz]) => { const s = kv.getPointAt(u); return new THREE.CatmullRomCurve3([s.clone(), s.clone().add(new THREE.Vector3(dx * 0.35, 0.7, dz)), s.clone().add(new THREE.Vector3(dx, 1.5, dz))]) })
    return { g, greinar, gr: greinar.map((x) => new THREE.TubeGeometry(x, 30, 0.16, 18)) }
  }, [kv])
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ vertexColors: true, transparent: true, opacity: 0.4, roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide, depthWrite: false }), []), eg = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ff4a4a', transparent: true, opacity: 0.4, roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide, depthWrite: false }), [])
  const th = kv.getPointAt(THRONG)
  return <group>
    <mesh geometry={N.g} material={e} renderOrder={5} raycast={() => null} />{N.gr.map((g, i) => <mesh key={i} geometry={g} material={eg} renderOrder={5} raycast={() => null} />)}
    <Agnir n={150} litur="#ff5a5a" ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.09 + 0.012 * Math.sin(t * 6)) % 1, neda = u > THRONG; if (neda && slembi(i, 2) > 0.5) return false; kv.getPointAt(u, w); const r = vidd(u) * 0.72 * Math.sqrt(slembi(i, 3)), a = slembi(i, 4) * 6.28; o.position.set(w.x + Math.cos(a) * r, w.y + Math.sin(a) * r * 0.4, w.z + Math.sin(a) * r); o.rotation.set(i, t, 0); const s = Math.min(1, u * 14, (1 - u) * 14); o.scale.set(s, s, s * 0.45) }}><sphereGeometry args={[0.095, 14, 10]} /></Agnir>
    <Agnir n={60} litur="#ff5a5a" ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 6) + t * 0.45) % 1; N.greinar[i % 3].getPointAt(u, w); o.position.set(w.x + (slembi(i, 7) - 0.5) * 0.16, w.y, w.z + (slembi(i, 8) - 0.5) * 0.16); o.rotation.set(i, t, 0); const s = Math.min(1, u * 8, (1 - u) * 8); o.scale.set(s, s, s * 0.45) }}><sphereGeometry args={[0.075, 14, 10]} /></Agnir>
    <Merki position={[th.x + 0.1, th.y, 0.2]} hlid={sima ? 20 : 60} texti="Þrenging" flokkur="lina fremst" /><Merki position={[-1.35, 2.5, 0]} texti="Hár þrýstingur" flokkur="daufur" /><Merki position={[2.05, -2, 0]} texti="Lægri þrýstingur" flokkur="daufur" />
  </group>
}
export function Hjartad({ v }: Senueigindi) {
  const sima = useSima()
  return <group position={sima ? [0.1, 1, 0] : [1.05, 0.15, 0]} scale={sima ? 0.46 : 0.95}>{v < 2 ? <Lokan tvaer={v === 1} /> : <Aedin />}</group>
}

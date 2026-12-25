import { useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { HJH, Hjartahluti } from '../../lyfin/vefir/sameiginlegt/hjarta'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { useSima } from '../Litningar'
import { K, Mott, Rammi, Rit, S, slanga, type P3 } from '../Rammi'

const KAL = '#8a5ad0', NAT = '#d88a30'
const bolur = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2))

/* ---------- Hjartað og línuritið ---------- */
function Hjarta({ dr, y = 0.85, s = 2.25 }: { dr: () => [number, number]; y?: number; s?: number }) {
  const g = useNet('hjarta'), h = useRef({ sl: 0, ga: 0 }), hlutar = useMemo(() => Object.keys(HJH).filter((n) => g[n] && !/^lungna(slag|blaa)/.test(n)), [g])
  useFrame(() => { const [sl, ga] = dr(); h.current.sl = sl; h.current.ga = ga })
  return <group rotation={[0.08, -0.12, 0]} scale={s} position={[0, y, 0]}>{hlutar.map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={h as RefObject<{ sl: number; ga: number }>} />)}</group>
}
/** Eitt slag. q er tími frá P-bylgju og qt er hvar T-bylgjan er. */
const slag = (q: number, qt: number) => 0.12 * bolur(q, 0.06, 0.03) - 0.09 * bolur(q, 0.17, 0.012) + 0.95 * bolur(q, 0.2, 0.015) - 0.2 * bolur(q, 0.235, 0.014) + 0.24 * bolur(q, qt, 0.055)
const dratt = (q: number): [number, number] => [0.1 * (S(q, 0.18, 0.28) - S(q, 0.4, 0.58)), 0.07 * (S(q, 0.02, 0.1) - S(q, 0.18, 0.32))]
const T = 1.25
export function Slagid({ v }: Senueigindi) {
  const k = useMjukt(v, 1.2), t = useRef(0), qt = () => 0.5 + 0.34 * k.current, gra = useMemo(() => new THREE.Color('#8a7a90'), []), app = useMemo(() => new THREE.Color('#f07a38'), [])
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05) })
  return <Rammi snu={[0, 0, 0]} y={0.3}>
    <Hjarta dr={() => dratt(t.current % T)} />
    <group position={[0, -1.75, 0.8]}><Rit nu={() => t.current + 40} y={(x) => slag((x - 40 + 40 * T) % T, qt())} lita={(x, c) => { const q = (x - 40 + 40 * T) % T; c.copy(q > 0.155 && q < qt() + 0.1 ? app : gra) }} /></group>
    <Merki key={v} position={[0, -2.7, 0.8]} texti={v ? 'QT-bilið er of langt' : 'QT-bilið er stutt'} flokkur="fremst" />
  </Rammi>
}

/** Tími frá því valið var. Fyrir það slær hjartað eins og venjulega. st: 0 aukaslag, 1 torsades, 2 tif. */
const HR = 1.25, UPPHAF = 1.9
const vik = (u: number) => 0.85 * Math.sin(u * 23) * (0.22 + 0.78 * Math.abs(Math.sin(u * 1.55))) + 0.12 * Math.sin(u * 3.1)
const tif = (u: number) => 0.2 * Math.sin(u * 31) + 0.15 * Math.sin(u * 43 + 1) + 0.12 * Math.sin(u * 19 + 2) * Math.sin(u * 2.3)
const auka = (q: number) => 0.8 * bolur(q, 0, 0.06) - 0.45 * bolur(q, 0.16, 0.07)
const venj = (x: number) => slag((x + 100 * HR) % HR, 0.84)
function takt(st: number, x: number) {
  if (st === 0) { const L = 4 * HR, q = (x + 40 * L) % L, a = 0.84 + HR; return q > a - 0.1 && q < 2.1 * HR ? venj(Math.min(q, a - 0.02)) * (1 - S(q, a - 0.1, a)) + auka(q - a - 0.02) : q >= 2 * HR && q < 3 * HR ? 0 : venj(q) }
  if (x < UPPHAF) return venj(x)
  const u = x - UPPHAF, b = S(u, 0, 0.25)
  if (st === 1) return b * vik(u)
  const f = S(u, 2.2, 4); return b * (vik(u) * (1 - f) + tif(u) * f)
}
function drattur(st: number, x: number): [number, number] {
  if (st === 0) { const L = 4 * HR, q = (x + 40 * L) % L, a = q - 0.84 - HR; return a > -0.1 && a < 0.5 ? [0.06 * (S(a, -0.05, 0.05) - S(a, 0.15, 0.4)), 0] : q >= 2 * HR && q < 3 * HR ? [0, 0] : dratt(q % HR) }
  if (x < UPPHAF) return dratt((x + 100 * HR) % HR)
  const f = st === 2 ? S(x - UPPHAF, 2.2, 4) : 0; return [0.035 * Math.sin((x - UPPHAF) * 23) * (1 - f) + 0.008 * Math.sin(x * 47) * f, 0]
}
export function Takttruflun({ v }: Senueigindi) {
  const t0 = useTimi(v), rau = useMemo(() => new THREE.Color('#e04a40'), []), gra = useMemo(() => new THREE.Color('#c09a68'), [])
  const ohefd = (x: number) => (v ? x > UPPHAF : (() => { const L = 4 * HR, q = (x + 40 * L) % L; return Math.abs(q - 0.9 - HR) < 0.25 })())
  return <Rammi snu={[0, 0, 0]} y={0.3}>
    <Hjarta dr={() => drattur(v, t0.current)} />
    <group position={[0, -1.75, 0.8]}><Rit nu={() => t0.current} y={(x) => takt(v, x)} lita={(x, c) => { c.copy(ohefd(x) ? rau : gra) }} /></group>
    <Merki key={v} position={[0, -2.85, 0.8]} texti={['Aukaslag í miðri hleðslu', 'Topparnir snúast um línuna', 'Sleglarnir titra og dæla engu'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Göngin ---------- */
const LOTA = 3.6, GX = [-2.1, 0, 2.1]
const PRO = new THREE.CapsuleGeometry(0.2, 0.95, 10, 20)
/** Fjórar einingar í hring um gat. */
const Rasin = ({ x, c }: { x: number; c: string }) => <group position={[x, 0, 0]}>{[0, 1, 2, 3].map((i) => { const a = i * Math.PI / 2 + 0.6; return <mesh key={i} geometry={PRO} position={[Math.cos(a) * 0.36, 0, Math.sin(a) * 0.36]} raycast={() => null}><Mott c={c} transparent opacity={Math.sin(a) > 0 ? 0.45 : 1} depthWrite={Math.sin(a) <= 0} /></mesh> })}</group>
const spenna = (u: number, d: number) => S(u, 0.12, 0.17) * (1 - 0.22 * K((u - 0.17) / d, 0, 1)) * (1 - S(u, d - 0.14, d + 0.14))
export function Gongin({ v }: Senueigindi) {
  const t = useRef(0), l = [useMjukt(v === 1 ? 0.12 : 1), useMjukt(v === 2 ? 0.12 : 1), useMjukt(v === 3 ? 1 : 0)], lengd = useMjukt(v ? 0.72 : 0.46, 1.2)
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05) })
  const fas = () => (t.current % LOTA) / LOTA
  return <Rammi y={0.55} snu={[0.12, 0, 0]}>
    <mesh position={[0, 0.27, 0]} raycast={() => null}><boxGeometry args={[6.6, 0.06, 1.7]} /><Mott c="#7a6a48" transparent opacity={0.4} depthWrite={false} /></mesh>
    <Agnir n={176} litur="#a08a58" ljos={0.04} r={0.13} f={(i, tt, o) => { const upp = i % 2, j = Math.floor(i / 2), x = -3.2 + (j % 22) * 0.305, z = (Math.floor(j / 22) - 1.5) * 0.42; if (GX.some((q) => Math.hypot(x - q, z) < 0.62)) return false; o.position.set(x, (upp ? 0.3 : -0.3) + 0.02 * Math.sin(tt * 1.6 + i), z) }} />
    {GX.map((x, i) => <Rasin key={x} x={x} c={['#5a7ab8', '#4a9a90', '#a86a48'][i]} />)}
    {/* Kalíum út um tvenn göng */}
    {[0, 1].map((r) => <Agnir key={r} n={16} litur={KAL} ljos={0.18} r={0.12} f={(i, _t, o) => { const u = fas(), d = lengd.current, op = S(u, 0.2, 0.32) * (1 - S(u, d + 0.05, d + 0.18)), s = slembi(i, 91 + r) < l[r].current ? op : 0; const w = (i / 16 + t.current * 0.55) % 1; if (s < 0.05) return false; o.position.set(GX[r] + 0.05 * Math.sin(i * 3) + (slembi(i, 93) - 0.5) * 0.9 * Math.abs(w - 0.5) * 2, -1.15 + 2.3 * w, 0.1 * Math.cos(i * 2)); o.scale.setScalar(s * Math.min(1, w * 6, (1 - w) * 6)) }} />)}
    <Agnir n={16} litur={NAT} ljos={0.18} r={0.12} f={(i, _t, o) => { const u = fas(), byrj = S(u, 0.08, 0.12) * (1 - S(u, 0.2, 0.26)), leki = l[2].current * S(u, 0.2, 0.26) * (1 - S(u, lengd.current, lengd.current + 0.1)) * (i % 3 ? 0 : 1), s = Math.max(byrj, leki); if (s < 0.05) return false; const w = (i / 16 + t.current * 0.8) % 1; o.position.set(GX[2] + (slembi(i, 94) - 0.5) * 0.9 * Math.abs(w - 0.5) * 2, 1.15 - 2.3 * w, 0.1 * Math.cos(i * 2)); o.scale.setScalar(s * Math.min(1, w * 6, (1 - w) * 6)) }} />
    {/* Spennan í frumunni: grá er venjuleg, lituð er þessi */}
    <group position={[-2.6, -2.75, 0.3]}>
      {[0, 1].map((r) => <Agnir key={r} n={200} litur={r ? '#e0705a' : '#7a7088'} ljos={r ? 0.3 : 0.05} f={(i, _t, o) => { const u = i / 200, f = (q: number) => spenna(q, r ? lengd.current : 0.46), y0 = f(u), dy = f(u + 0.005) - y0, dx = 5.2 / 200; if (!r && v === 0) return false; o.position.set(u * 5.2, y0 + dy / 2, r ? 0.04 : 0); o.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; o.scale.y = Math.hypot(dx, dy) + 0.01 }}><cylinderGeometry args={[0.028, 0.028, 1, 8]} /></Agnir>)}
      <Agnir n={1} litur="#fff0c8" ljos={0.4} r={0.1} f={(_i, _t, o) => { const u = fas(); o.position.set(u * 5.2, spenna(u, lengd.current), 0.1) }} />
    </group>
    <Merki position={[GX[0], 1.55, 0]} texti="Hæg kalíumgöng" flokkur="daufur" /><Merki position={[GX[1], 1.95, 0]} texti="hERG" flokkur="daufur" /><Merki position={[GX[2], 1.55, 0]} texti="Natríumgöng" flokkur="daufur" />
    <Merki key={v} position={[0, -3.3, 0]} texti={['Hleðslan gengur hratt', 'Hæg kalíumgöng bregðast', 'hERG-göng bregðast', 'Natríum lekur áfram inn'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Kveikjurnar ---------- */
const MANI = (() => { const s = new THREE.Shape(); s.absarc(0, 0, 1, 0.9, -0.9 + Math.PI * 2, false); s.absarc(0.62, 0, 0.785, -Math.PI / 2 - 0.0 + -0.02, Math.PI / 2 + 0.02, true); return new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 48 }).center() })()
function Sund() {
  const g = useNet('likami'), m = useRef<THREE.Group>(null), haf = useMemo(() => new THREE.PlaneGeometry(6.6, 3.4, 90, 46).rotateX(-Math.PI / 2), []), t = useRef(0)
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); const p = haf.attributes.position, q = t.current; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, 0.09 * Math.sin(x * 2.1 + q * 2.4) + 0.06 * Math.sin(z * 3 - q * 1.8 + x)) } p.needsUpdate = true; haf.computeVertexNormals(); if (m.current) { m.current.position.y = 0.12 + 0.07 * Math.sin(q * 2.4); m.current.rotation.x = 0.18 * Math.sin(q * 2.4) } })
  return <group rotation={[0.25, 0, 0]} position={[0, 0.2, 0]}><group ref={m}><mesh geometry={g.hud} rotation={[Math.PI / 2, 0, -Math.PI / 2]} scale={0.29} raycast={() => null}><Mott c="#a87a68" /></mesh></group><mesh geometry={haf} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#2a78a8" transparent opacity={0.62} roughness={0.25} envMapIntensity={0.4} side={THREE.DoubleSide} depthWrite={false} /></mesh></group>
}
function Klukka() {
  const m = useRef<THREE.Group>(null), t = useRef(0), hringir = () => t.current % 3.4 > 1.2 && t.current % 3.4 < 2.9
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); if (m.current) m.current.rotation.z = hringir() ? 0.07 * Math.sin(t.current * 55) : 0 })
  return <group position={[0, 0.2, 0]}><group ref={m}>
    <mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><cylinderGeometry args={[1.15, 1.15, 0.5, 64]} /><Mott c="#a83c48" /></mesh><mesh position={[0, 0, 0.26]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><cylinderGeometry args={[0.98, 0.98, 0.04, 64]} /><Mott c="#d8ccb8" /></mesh>
    {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[Math.sin(i * Math.PI / 6) * 0.82, Math.cos(i * Math.PI / 6) * 0.82, 0.3]} rotation={[0, 0, -i * Math.PI / 6]} raycast={() => null}><boxGeometry args={[0.05, i % 3 ? 0.1 : 0.18, 0.03]} /><Mott c="#4a3a40" /></mesh>)}
    {([[0.5, 0.1, -2.1], [0.72, 0.06, 0]] as const).map(([l, b, a]) => <group key={a} rotation={[0, 0, a]} position={[0, 0, 0.32]}><mesh position={[0, l / 2, 0]} raycast={() => null}><boxGeometry args={[b, l, 0.04]} /><Mott c="#2a2028" /></mesh></group>)}
    {[-1, 1].map((h) => <group key={h}><mesh position={[h * 0.72, 1.15, 0]} rotation={[0, 0, -h * 0.55]} raycast={() => null}><sphereGeometry args={[0.42, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /><Mott c="#b88a38" /></mesh><mesh position={[h * 0.75, -1.2, 0]} rotation={[0, 0, h * 0.5]} raycast={() => null}><capsuleGeometry args={[0.1, 0.35, 8, 16]} /><Mott c="#7a4a50" /></mesh></group>)}
    <mesh position={[0, 1.38, 0]} raycast={() => null}><capsuleGeometry args={[0.07, 0.3, 8, 14]} /><Mott c="#7a4a50" /></mesh></group>
    <Agnir n={3} litur="#e8c070" ljos={0.25} gegn={0.55} f={(i, _t, o) => { const u = (t.current * 1.4 + i / 3) % 1; if (!hringir()) return false; o.position.set(0, 0.1, -0.3); o.scale.setScalar(1.5 + u * 1.2) }}><torusGeometry args={[1, 0.022, 10, 90]} /></Agnir>
  </group>
}
function Hvild() {
  const m = useRef<THREE.Group>(null); useFrame(({ clock }) => { if (m.current) m.current.rotation.y = 0.35 * Math.sin(clock.elapsedTime * 0.5) })
  return <group position={[0, 0.3, 0]}><group ref={m} rotation={[0, 0, 0]}><mesh geometry={MANI} rotation={[0, 0, -0.4]} scale={1.35} raycast={() => null}><Mott c="#c8b070" /></mesh></group><Agnir n={16} litur="#d8cca0" ljos={0.3} r={0.05} f={(i, t, o) => { const a = i * 2.4, r = 1.9 + slembi(i, 95) * 1.1; o.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.72, -0.6); o.scale.setScalar(0.6 + 0.6 * Math.abs(Math.sin(t * 0.7 + i))) }} /></group>
}
/** Neðst er hjartslátturinn: hraður, kippur eða hægur. */
export function Kveikjan({ v }: Senueigindi) {
  const t0 = useTimi(v), P = [0.95, 1.1, 1.75][v]
  return <Rammi snu={[0, 0, 0]} y={0.35}>{v === 0 ? <Sund /> : v === 1 ? <Klukka /> : <Hvild />}
    <group position={[0, -2.15, 0.6]}><Rit nu={() => t0.current} y={(x) => 0.7 * slag((x + 200 * P) % P, v === 2 ? 0.95 : 0.76)} /></group>
    <Merki key={v} position={[0, -2.95, 0.6]} texti={['Hraður sláttur', 'Skyndilegt hljóð', 'Hægur sláttur'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Göngin stíflast ---------- */
const LYF: P3[] = [[0, 0, 0], [0.24, 0.1, 0], [-0.22, 0.12, 0.05], [0.02, -0.24, 0.05], [0.42, -0.06, 0.05], [-0.4, -0.05, 0]]
export function Stiflan({ v }: Senueigindi) {
  const lyf = useMjukt(v === 1 ? 1 : 0, 1.1), lag = useMjukt(v === 2 ? 1 : 0, 1), kubb = useRef<THREE.Group>(null), fas = useRef(0)
  useFrame(({ clock }, dt) => { fas.current += Math.min(dt, 0.05) * 0.3 * (1 - 0.6 * lag.current); const m = kubb.current; if (!m) return; const k = lyf.current; m.visible = k > 0.03; m.position.set(1.5 * (1 - k), -2.4 + 2.05 * k, 0); m.rotation.set(0.3 * Math.sin(clock.elapsedTime), clock.elapsedTime * 0.3 * (1.1 - k), 0) })
  return <Rammi y={0.3} snu={[0.12, -0.15, 0]}>
    <Agnir n={240} litur="#a08a58" ljos={0.04} r={0.19} f={(i, t, o) => { const upp = i % 2, j = Math.floor(i / 2), x = -3 + (j % 15) * 0.43, z = -1.5 + Math.floor(j / 15) * 0.42; if (Math.hypot(x, z) < 1.3 || z > 0.9) return false; o.position.set(x, (upp ? 0.62 : -0.62) + 0.03 * Math.sin(t * 1.5 + i), z) }} />
    {[0, 1, 2, 3].map((i) => { const a = i * Math.PI / 2 + Math.PI / 4, fram = Math.sin(a) > 0; return <mesh key={i} position={[Math.cos(a) * 0.95, 0, Math.sin(a) * 0.95]} raycast={() => null} renderOrder={fram ? 5 : 0}><capsuleGeometry args={[0.52, 1.5, 16, 32]} /><Mott c="#3f8a82" transparent={fram} opacity={fram ? 0.2 : 1} depthWrite={!fram} /></mesh> })}
    <Agnir n={18} litur={KAL} ljos={0.18} r={0.19} f={(i, t, o) => { const w = (i / 18 + fas.current) % 1, st = lyf.current; if (w > 0.36 && st > 0.4) return false; if (slembi(i, 96) < 0.55 * lag.current) return false; const f = Math.abs(w - 0.5) * 2; o.position.set((slembi(i, 97) - 0.5) * 2.4 * f * f, -2.3 + 4.6 * w, (slembi(i, 98) - 0.5) * 1.6 * f * f); o.position.x += 0.03 * Math.sin(t * 3 + i); o.scale.setScalar(Math.min(1, w * 8, (1 - w) * 8, st > 0.4 ? (0.36 - w) * 12 : 1)) }} />
    <group ref={kubb}>{LYF.map((p, i) => <mesh key={i} position={p} raycast={() => null}><sphereGeometry args={[i ? 0.17 : 0.2, 28, 20]} /><Mott c={i % 3 === 1 ? '#a84830' : '#d8703c'} /></mesh>)}</group>
    <Merki position={[-2.5, 1.5, 0]} texti="Utan frumu" flokkur="daufur" /><Merki position={[-2.5, -1.4, 0]} texti="Inni í frumu" flokkur="daufur" />
    <Merki key={v} position={[0, -3.0, 0]} texti={['Kalíum fer hratt út', 'Lyfið situr í göngunum', 'Hægari hleðsla'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Meðferðin ---------- */
const TAUGH = slanga([[2.6, 2.9, -0.2], [2.2, 2.2, 0.1], [1.7, 1.7, 0.4], [1.05, 1.45, 0.6], [0.6, 1.25, 0.75]], 0.07), TF = new THREE.CatmullRomCurve3(([[2.6, 2.9, -0.2], [2.2, 2.2, 0.1], [1.7, 1.7, 0.4], [1.05, 1.45, 0.6], [0.6, 1.25, 0.75]] as P3[]).map((p) => new THREE.Vector3(...p)))
const SNURA = slanga([[2.3, 2.1, 0.3], [1.5, 2.6, 0.5], [0.4, 2.7, 0.5], [-0.5, 2.3, 0.6], [-0.75, 1.4, 0.6], [-0.7, 0.9, 0.5]], 0.045)
/** v: 0 beta-blokkar við viðtakana, 1 taugin klippt, 2 bjargráður stöðvar torsades með stuði. */
export function Medferdin({ v }: Senueigindi) {
  const t0 = useTimi(v), L = 9, lota = () => t0.current % L, STUD = 5.2, blossi = useRef<THREE.PointLight>(null)
  useFrame(() => { if (blossi.current) blossi.current.intensity = v === 2 ? 26 * Math.max(0, 1 - Math.abs(lota() - STUD) / 0.18) : 0 })
  const y = (x: number) => { if (v < 2) return venj(x); const q = ((x % L) + L) % L; if (q < UPPHAF) return venj(q); if (q < STUD) return S(q - UPPHAF, 0, 0.25) * vik(q - UPPHAF); if (q < STUD + 0.12) return 1.1 * Math.sin(((q - STUD) / 0.12) * Math.PI * 2); return q < STUD + 0.6 ? 0 : venj(q - STUD - 0.6) }
  const dr = (): [number, number] => { const q = v === 2 ? lota() : t0.current; if (v < 2 || q < UPPHAF) return dratt(q % HR); if (q < STUD) return [0.035 * Math.sin((q - UPPHAF) * 23), 0]; return q < STUD + 0.6 ? [0.08 * Math.max(0, 1 - (q - STUD) * 3), 0] : dratt((q - STUD - 0.6) % HR) }
  const kl = v === 1 ? 0.45 : 1
  return <Rammi snu={[0, 0, 0]} y={0.3}>
    <Hjarta dr={dr} /><pointLight ref={blossi} position={[0.4, 0.4, 2.6]} color="#bfe0ff" intensity={0} distance={7} />
    {v === 1 && <><mesh geometry={TAUGH} raycast={() => null}><Mott c="#c8a040" /></mesh><Agnir n={5} litur="#ffe8a0" ljos={0.5} r={0.11} f={(i, _t, o) => { const u = (i / 5 + t0.current * 0.25) % 1; if (u > kl && t0.current > 1.5) return false; TF.getPoint(u, o.position) }} />
      <Agnir n={2} litur="#b0b4c0" ljos={0.05} f={(i, _t, o) => { TF.getPoint(kl, o.position); const a = 0.5 * (1 - S(t0.current, 0.8, 1.5)) + 0.18; o.rotation.z = (i ? 1 : -1) * a + 0.9; o.position.z += 0.12 }}><boxGeometry args={[0.07, 1.1, 0.04]} /></Agnir></>}
    {v === 0 && <><Agnir n={10} litur="#5a84c8" ljos={0.1} r={0.16} f={(i, _t, o) => { const a = -0.5 + i * 0.36; o.position.set(0.15 + Math.cos(a * 2) * 1.05, 0.55 + Math.sin(a * 2) * 1.0, 1.25); o.scale.setScalar(S(t0.current, 0.2 + i * 0.12, 0.8 + i * 0.12)) }} />
      <Agnir n={22} litur="#d8a030" ljos={0.2} r={0.1} f={(i, t, o) => { const u = (slembi(i, 99) + t * 0.18) % 1, a = i * 2.4, b = u < 0.5 ? u * 2 : 2 - u * 2, r = 3.0 - 1.35 * b; o.position.set(0.15 + Math.cos(a) * r, 0.6 + Math.sin(a) * r * 0.8, 1.35); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} /></>}
    {v === 2 && <><mesh position={[2.55, 1.9, 0.3]} rotation={[0, -0.2, 0.15]} raycast={() => null}><capsuleGeometry args={[0.38, 0.35, 16, 32]} /><Mott c="#8a90a0" /></mesh><mesh geometry={SNURA} raycast={() => null}><Mott c="#a0a8b8" /></mesh></>}
    <group position={[0, -1.75, 0.8]}><Rit nu={() => t0.current} y={y} /></group>
    <Merki position={v === 0 ? [2.6, 2.1, 1] : v === 1 ? [2.75, 1.7, 0.3] : [2.75, 1.05, 0.3]} texti={['Adrenalín', 'Driftaug', 'Bjargráður'][v]} flokkur="daufur" />{v === 0 && <Merki position={[-1.55, 0.2, 1.25]} texti="Beta-blokki" flokkur="daufur" />}
    <Merki key={v} position={[0, -2.85, 0.8]} texti={['Adrenalínið kemst ekki að', 'Boðin komast ekki til hjartans', 'Rafstuð stöðvar takttruflunina'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Fjöldinn ---------- */
export function Fjoldinn({ v }: Senueigindi) {
  const sima = useSima(), g = useMemo(() => new THREE.Color('#5a5478'), []), r = useMemo(() => new THREE.Color('#ff6a58'), [])
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.3, 0]} scale={sima ? 0.47 : 0.95} rotation={[0, v ? 0 : -0.12, 0]}>
    {v === 0 ? <Agnir key="a" n={2000} litur="#fff" r={0.045} lita={(i, c) => { c.copy(i === 1233 ? r : g) }} f={(i, t, o) => { o.position.set((i % 50 - 24.5) * 0.125, (Math.floor(i / 50) - 19.5) * 0.115, 0); if (i === 1233) { o.position.z = 0.15; o.scale.setScalar(2.6 + 0.4 * Math.sin(t * 3)) } }} />
      : <Agnir key="b" n={10} litur="#fff" r={0.42} lita={(i, c) => { c.copy([0, 3, 4, 7, 9].includes(i) ? r : g) }} f={(i, t, o) => { o.position.set((i % 5 - 2) * 1.15, 0.65 - Math.floor(i / 5) * 1.3 + 0.03 * Math.sin(t * 1.5 + i), 0) }} />}
    <Merki key={v} position={[0, -2.8, 0]} texti={v ? 'Um helmingur nánustu ættingja' : '1 af 2000'} flokkur="fremst" />
  </group>
}

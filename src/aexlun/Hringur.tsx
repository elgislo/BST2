import { useMemo, useRef, type PointerEvent } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { mjuk, Slanga, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { gull, useMjukt, useNet, useVef, type P3 } from '../sjukdomar/Senur'
import { useGler } from '../hormon/Ahrif'

const lerp = THREE.MathUtils.lerp
type Ferill = [number, number][]
/**
 * Hlutfallslegur styrkur eftir dögum, 28 daga hringur.
 * LH, estrógen og prógesterón: miðgildi úr töflu 1 í Anckaert o.fl. 2021 (85 konur, 7 hlutar hringsins).
 * FSH: miðgildi úr töflu 3 í Salmi o.fl. 2026. Toppur FSH og LH degi fyrir egglos: ref 'egglos26'.
 * Punktarnir á milli eru okkar tenging. Þykkt slímunnar og hitinn fylgja lýsingu í texta.
 */
export const KURFUR: Record<'fsh' | 'lh' | 'est' | 'pro' | 'hiti' | 'slima', Ferill> = {
  fsh: [[0, 0.21], [2.5, 0.24], [9, 0.225], [11.4, 0.2], [13, 0.5], [15, 0.24], [21, 0.1], [25, 0.1], [28, 0.2]],
  lh: [[0, 0.2], [2.5, 0.23], [7, 0.26], [11.5, 0.31], [13, 0.86], [14.8, 0.42], [17, 0.35], [21.5, 0.19], [25.5, 0.18], [28, 0.2]],
  est: [[0, 0.12], [2.5, 0.12], [7, 0.17], [11, 0.45], [12.5, 0.8], [15, 0.37], [17, 0.38], [21.5, 0.49], [25.5, 0.39], [28, 0.12]],
  pro: [[0, 0.02], [2.5, 0.01], [12, 0.005], [14, 0.04], [17, 0.46], [21.5, 0.8], [25.5, 0.37], [28, 0.02]],
  hiti: [[0, 0.45], [2, 0.2], [13.4, 0.12], [15.5, 0.75], [18, 0.95], [25, 0.92], [27, 0.7], [28, 0.45]],
  slima: [[0, 0.9], [1, 0.74], [3, 0.34], [5, 0.15], [9, 0.42], [13.5, 0.82], [21, 1], [26, 0.97], [28, 0.9]],
}
/** Einhalla ferill gegnum punktana (Fritsch og Carlson), svo hann sveiflast aldrei út fyrir mælingarnar. */
export function gildi(f: Ferill, d: number) {
  const h = (j: number) => (f[j + 1][1] - f[j][1]) / (f[j + 1][0] - f[j][0]), n = f.length - 1
  const m = (j: number) => { if (j === 0) return h(0); if (j === n) return h(n - 1); const a = h(j - 1), b = h(j); return a * b <= 0 ? 0 : (2 * a * b) / (a + b) }
  let i = 0; while (i < n - 1 && f[i + 1][0] < d) i++
  const w = f[i + 1][0] - f[i][0], u = Math.min(1, Math.max(0, (d - f[i][0]) / w)), v = 1 - u
  return f[i][1] * (1 + 2 * u) * v * v + f[i + 1][1] * u * u * (3 - 2 * u) + w * u * v * (m(i) * v - m(i + 1) * u)
}
export const LITIR = { fsh: '#c48aff', lh: '#5ab0ff', est: '#ff9ad0', pro: '#ffc24a' }

const RX = 2.15, RY = 1.45, ADAL: P3 = [0.75, 0.5, 0]
const SMA: P3[] = [[-0.7, 0.75, 0.32], [-1.35, 0.25, 0.26], [-0.2, -0.75, 0.3], [0.95, -0.65, 0.24], [0.05, 0.95, 0.2]]
/** Eggbú í skurðfleti: hjúpur, kornlag, vökvahol og eggfruma. r breytist með dögum. */
function Eggbu({ p, r, hol, egg = 1 }: { p: P3; r: () => number; hol: () => number; egg?: number }) {
  const g = useRef<THREE.Group>(null), v = useRef<THREE.Mesh>(null), e = useRef<THREE.Group>(null)
  useFrame(() => { const R = r(), h = hol(); if (!g.current || !v.current || !e.current) return; g.current.visible = R > 0.02; g.current.scale.setScalar(Math.max(0.001, R)); v.current.scale.setScalar(Math.max(0.001, 0.72 * h)); const s = lerp(0.42, 0.17 / Math.max(0.3, R), Math.min(1, Math.max(0, (R - 0.2) / 0.5))) * egg; e.current.scale.setScalar(Math.max(0.001, s)); e.current.position.set(-0.3 * h, -0.36 * h, 0.12) })
  return <group ref={g} position={p}>
    <mesh position={[0, 0, 0.015]}><circleGeometry args={[1, 56]} /><meshPhysicalMaterial color="#b07ac0" roughness={0.6} envMapIntensity={0.2} /></mesh>
    <Agnir n={78} litur="#d9a8e6" ljos={0.06} f={(i, _t, o) => { const k = i < 30 ? 0 : i < 56 ? 1 : 2, a = i * 2.399 + k, R = [0.93, 0.85, 0.77][k]; o.position.set(Math.cos(a) * R, Math.sin(a) * R, 0.03); o.scale.setScalar(0.075) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
    <mesh><torusGeometry args={[1, 0.055, 12, 64]} /><meshPhysicalMaterial color="#f0a8a8" roughness={0.5} /></mesh>
    <mesh ref={v} position={[0, 0, 0.05]}><circleGeometry args={[1, 48]} /><meshPhysicalMaterial color="#ffe9c4" emissive="#ffcf8a" emissiveIntensity={0.12} roughness={0.12} clearcoat={1} /></mesh>
    <group ref={e}><mesh><sphereGeometry args={[1, 28, 20]} /><meshPhysicalMaterial color="#ffb03a" emissive="#ff8a1a" emissiveIntensity={0.3} roughness={0.4} /></mesh><mesh><torusGeometry args={[1.25, 0.2, 10, 30]} /><meshPhysicalMaterial color="#d9a8e6" /></mesh></group>
  </group>
}
/** Eggjastokkur, heiladingull og legslíma sem fylgja degi tíðahringsins. */
export function Hringrasin({ d, pilla = false }: { d: number; /** Pillan heldur hormónum niðri og ekkert eggbú verður ríkjandi. */ pilla?: boolean }) {
  const g = useNet('sjuk'), k = useNet('kirtlar'), D = useMjukt(d, 5), P = useMjukt(pilla ? 1 : 0, 2), st = useVef({ a: '#e2a890', b: '#a8604e', tid: 1.8, hryf: 0.04 }), gult = useMemo(() => new THREE.Color('#ffc93a'), []), folt = useMemo(() => new THREE.Color('#e8dccb'), [])
  const fr = useVef({ a: '#e8a08a', b: '#a85a4a', tid: 12, hryf: 0.01 }), af = useVef({ a: '#e8c8a8', b: '#b0805a', tid: 12, hryf: 0.01 }), stilk = useVef({ a: '#d8a890', tid: 14, hryf: 0.006 })
  const V = (h: keyof typeof KURFUR) => gildi(KURFUR[h], D.current) * (1 - 0.62 * P.current)
  const gb = () => mjuk(14.3, 18.5, D.current) * (1 - 0.62 * mjuk(24, 28, D.current))
  const egg = useRef<THREE.Group>(null), gler = useGler('#ffe2c8', 1.1), skaf = useMemo(() => gull(22), [])
  useFrame(() => { const q = egg.current; if (!q) return; const u = (D.current - 13.9) / 1.7; q.visible = u > 0 && u < 1; q.position.set(lerp(ADAL[0] - 0.1, 2.35, u), lerp(1.2, 2.35, Math.sin(Math.min(1, u) * 1.5)), 0.3); q.scale.setScalar(Math.min(1, u * 5, (1 - u) * 5)) })
  const flaedi = (h: 'fsh' | 'lh' | 'est' | 'pro', n: number, leid: (u: number, i: number, o: THREE.Vector3) => void) => (
    <Agnir n={n} litur={LITIR[h]} ljos={1} r={0.062} f={(i, t, o) => { if (slembi(i, 4) > V(h) * 1.25) return false; const u = (slembi(i) + t * 0.16) % 1; leid(u, i, o.position); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />)
  return (
    <group position={[0.2, 0.15, 0]}>
      <group position={[-0.55, 0.05, 0]}>
        <mesh material={st} scale={[RX, 1.2, RY]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[1, 64, 40, 0, 6.2832, Math.PI / 2 - 0.001, Math.PI / 2]} /></mesh>
        <group scale={[RX, RY, 1]}><mesh material={st} raycast={() => null}><circleGeometry args={[1, 90]} /></mesh></group>
        <Agnir n={46} litur="#f6e2c0" ljos={0.12} f={(i, _t, o) => { const a = i * 0.1366 * 1.02 + slembi(i) * 0.05, q = 0.88 + 0.06 * slembi(i, 1); if (a > 0.72 && a < 1.2) return false; o.position.set(Math.cos(a) * RX * q, Math.sin(a) * RY * q, 0.02); const r = 0.055 + 0.03 * slembi(i, 2); o.scale.set(r, r, 0.4 * r) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
        {SMA.map((p, i) => <Eggbu key={i} p={[p[0], p[1], 0]} r={() => p[2] * (0.35 + 0.65 * mjuk(0, 5.5, D.current) - 0.72 * mjuk(6, 10, D.current) + 0.37 * mjuk(25, 28, D.current))} hol={() => 0.7 * mjuk(2, 6, D.current) * (1 - mjuk(6, 10, D.current))} />)}
        <Eggbu p={ADAL} r={() => (lerp(0.16, 0.8, mjuk(0, 13.4, D.current)) + 0.05 * mjuk(12, 13.8, D.current)) * (1 - mjuk(14, 14.9, D.current)) * (1 - 0.55 * P.current)} hol={() => mjuk(3, 11, D.current)} />
        {/* Gulbú og ljósabú */}
        <group position={[ADAL[0], ADAL[1] - 0.05, 0.06]}><Agnir n={54} litur="#fff" lita={(_i, c) => { c.copy(gult).lerp(folt, mjuk(25, 28, D.current)) }} f={(i, t, o) => { const q = gb(), R = Math.sqrt((i + 0.5) / 54) * 0.74 * q, a = i * 2.399; o.position.set(Math.cos(a) * R, Math.sin(a) * R, 0.05 * Math.cos(R * 3)); o.rotation.set(i, i * 2, 0.05 * t); o.scale.setScalar(0.135 * q) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir></group>
        <Agnir n={16} litur="#efe8dc" ljos={0.05} f={(i, _t, o) => { const R = Math.sqrt((i + 0.5) / 16) * 0.3, a = i * 2.399; o.position.set(-1.05 + Math.cos(a) * R, -0.5 + Math.sin(a) * R * 0.8, 0.02); o.scale.set(0.1, 0.09, 0.05) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
        <group ref={egg}><mesh><sphereGeometry args={[0.15, 28, 20]} /><meshPhysicalMaterial color="#ffb03a" emissive="#ff8a1a" emissiveIntensity={0.4} /></mesh><mesh material={gler} renderOrder={5}><sphereGeometry args={[0.21, 28, 20]} /></mesh><Agnir n={22} litur="#d9a8e6" f={(i, _t, o) => { o.position.copy(skaf[i]).multiplyScalar(0.24); o.scale.setScalar(0.045) }}><sphereGeometry args={[1, 8, 6]} /></Agnir><Merki position={[0, 0.42, 0]} texti="Eggið losnar" flokkur="fremst" /></group>
      </group>
      <group position={[-0.65, 3.15, 0]} scale={7.5}><group position={[0, -6.8, -0.15]}><mesh geometry={k.framhluti} material={fr} raycast={() => null} /><mesh geometry={k.afturhluti} material={af} raycast={() => null} /><mesh geometry={k.stilkur} material={stilk} raycast={() => null} /></group></group>
      {flaedi('fsh', 60, (u, i, o) => { o.set(lerp(-0.75, -0.6 + (slembi(i, 1) - 0.5) * 2.4, u), lerp(2.75, 0.9 - slembi(i, 2) * 0.9, u), 0.5) })}
      {flaedi('lh', 90, (u, i, o) => { o.set(lerp(-0.5, 0.25 + (slembi(i, 1) - 0.5) * 1, u), lerp(2.75, 0.7 - slembi(i, 2) * 0.5, u), 0.65) })}
      {flaedi('est', 70, (u, i, o) => { o.set(lerp(0.4, 3.4 + slembi(i, 1) * 2.1, u), lerp(0.6, -0.9 + slembi(i, 2) * 0.5, u) + 1.1 * Math.sin(u * 3.14), 0.7) })}
      {flaedi('pro', 80, (u, i, o) => { o.set(lerp(0.4, 3.4 + slembi(i, 1) * 2.1, u), lerp(0.4, -1 + slembi(i, 2) * 0.5, u) + 0.8 * Math.sin(u * 3.14), 0.85) })}
      <Slima D={D} />
      <Nofn d={d} pilla={pilla} />
    </group>
  )
}
function Nofn({ d, pilla }: { d: number; pilla: boolean }) {
  const eg = pilla ? 'Ekkert ríkjandi eggbú' : d < 13.9 ? (d < 6.5 ? 'Eggbú vaxa' : 'Ríkjandi eggbú') : d < 15.6 ? '' : d < 27 ? 'Gulbú' : 'Gulbúið rýrnar'
  return <>{eg && <Merki position={[0.35, d < 13.9 ? 1.6 : 1.45, 0.3]} texti={eg} />}<Merki position={[-1.7, -0.95, 0.2]} texti="Ljósabú" flokkur="daufur" /><Merki position={[-1.35, 3.2, 0.2]} hlid={-26} texti="Heiladingull" flokkur="lina" /><Merki position={[4.45, -2.12, 0.6]} texti="Vöðvalag legsins" flokkur="daufur" /></>
}
/** Bútur af legslímu: kirtlar og hlykkjóttar slagæðar lengjast með þykktinni. */
function Slima({ D }: { D: { current: number } }) {
  const g = useNet('sjuk'), jord = useMemo(() => vefjaefni({ a: '#d9606a', b: '#9a2f3c', tid: 2, hryf: 0.03 }), []), vodvi = useVef({ a: '#b04a52', b: '#74242e', tid: 1.6, hryf: 0.05 }), kassi = useRef<THREE.Mesh>(null), grunn = useVef({ a: '#c24a58', b: '#8a2636', tid: 3, hryf: 0.03 })
  const K = useMemo(() => Array.from({ length: 4 }, () => new Slanga(40, 10)), []), A = useMemo(() => Array.from({ length: 3 }, () => new Slanga(70, 9)), []), km = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7a1f4a', roughness: 0.3, clearcoat: 0.8 }), []), am = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ff3a3a', emissive: '#c01010', emissiveIntensity: 0.35, roughness: 0.35 }), [])
  const H = () => 0.32 + 2.35 * gildi(KURFUR.slima, D.current), X = (i: number) => 3.35 + i * 0.77
  useFrame(() => {
    const h = H(), b = 0.1 + 0.75 * mjuk(15, 22, D.current)
    if (kassi.current) { kassi.current.scale.y = h; kassi.current.position.y = -1.75 + h / 2 }
    K.forEach((s, i) => { for (let j = 0; j < s.n; j++) { const u = j / (s.n - 1); s.p[j * 3] = X(i) + 0.16 * b * Math.sin(u * 17 + i); s.p[j * 3 + 1] = -1.55 + u * (h - 0.16); s.p[j * 3 + 2] = 0.72 } s.uppfaera((u) => (0.085 + 0.035 * b) * (0.8 + 0.35 * u)) })
    A.forEach((s, i) => { for (let j = 0; j < s.n; j++) { const u = j / (s.n - 1); s.p[j * 3] = X(i) + 0.385 + 0.1 * Math.sin(u * 30) * mjuk(0.1, 0.3, u); s.p[j * 3 + 1] = -1.95 + u * (0.2 + h * 0.86); s.p[j * 3 + 2] = 0.74 + 0.05 * Math.cos(u * 30) } s.uppfaera(0.045) })
  })
  return <>
    <mesh material={vodvi} position={[4.5, -2.12, 0]} raycast={() => null}><boxGeometry args={[3.2, 0.74, 1.45]} /></mesh>
    <mesh ref={kassi} material={jord} position={[4.5, -1, 0]} raycast={() => null}><boxGeometry args={[3.2, 1, 1.4]} /></mesh>
    <mesh material={grunn} position={[4.5, -1.6, 0]} raycast={() => null}><boxGeometry args={[3.22, 0.3, 1.42]} /></mesh>
    {K.map((s, i) => <mesh key={i} geometry={s.geo} material={km} frustumCulled={false} raycast={() => null} />)}{A.map((s, i) => <mesh key={i} geometry={s.geo} material={am} frustumCulled={false} raycast={() => null} />)}
    <Agnir n={18 * 5} litur="#f0a0a0" ljos={0.05} f={(i, _t, o) => { const r = Math.floor(i / 18), x = 2.98 + (i % 18) * 0.179; if (gildi(KURFUR.slima, D.current) < 0.9 && D.current < 4.6 && slembi(i) < 0.8) return false; o.position.set(x, -1.75 + H() + 0.05, 0.62 - r * 0.29); o.scale.set(0.185, 0.17, 0.27) }}><primitive object={g.thekja} attach="geometry" /></Agnir>
    <Agnir n={110} litur="#c8141e" ljos={0.3} f={(i, t, o) => { const m = mjuk(0, 0.8, D.current) * (1 - mjuk(4, 5.4, D.current)) + mjuk(27.4, 28, D.current); if (slembi(i, 4) > m) return false; const u = (slembi(i) + t * 0.12) % 1; o.position.set(3 + slembi(i, 1) * 3 + u * 0.4, -1.75 + H() + u * 1.5, (slembi(i, 2) - 0.4) * 1.3); o.rotation.set(i + t, i, 0); const s = (i % 6 === 0 ? 0.17 : 0.07) * Math.min(1, u * 8, (1 - u) * 4); o.scale.set(s, s * 0.8, s) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
    <Merki position={[6.05, -0.95, 0.7]} hlid={16} texti="Legslíma" flokkur="lina" />
  </>
}

const W = 1000, X0 = 96, X = (d: number) => X0 + (d / 28) * (W - X0 - 14)
const slod = (f: Ferill, y0: number, h: number) => Array.from({ length: 141 }, (_, i) => i / 5).map((d, i) => `${i ? 'L' : 'M'}${X(d).toFixed(1)} ${(y0 - gildi(f, d) * h).toFixed(1)}`).join('')
/** Fimm raðir tíðahringsins. Dragðu til að velja dag. */
export function Dagarit({ d, onD }: { d: number; onD: (d: number) => void }) {
  const faera = (e: PointerEvent<SVGSVGElement>) => { if (e.buttons || e.type === 'pointerdown') { const b = e.currentTarget.getBoundingClientRect(), k = Math.max(W / b.width, 176 / b.height), x = (e.clientX - b.left - (b.width - W / k) / 2) * k; onD(Math.min(28, Math.max(0, ((x - X0) / (W - X0 - 14)) * 28))) } }
  const L = useMemo(() => ({ fsh: slod(KURFUR.fsh, 58, 58), lh: slod(KURFUR.lh, 58, 58), est: slod(KURFUR.est, 108, 60), pro: slod(KURFUR.pro, 108, 60), hiti: slod(KURFUR.hiti, 134, 18), slima: slod(KURFUR.slima, 160, 21) }), [])
  return <svg className="dagarit" viewBox={`0 0 ${W} 176`} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); faera(e) }} onPointerMove={faera} tabIndex={0} role="slider" aria-label="Dagur tíðahringsins" aria-valuemin={0} aria-valuemax={28} aria-valuenow={Math.round(d)} onKeyDown={(e) => { const s = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (s) onD(Math.min(28, Math.max(0, d + s))) }}>
    <rect x={X(0)} y="0" width={X(5) - X(0)} height="162" fill="#ff4a5a" opacity=".13" /><rect x={X(13.5)} y="0" width={X(14.5) - X(13.5)} height="162" fill="#ffc45a" opacity=".2" />
    {[62, 112, 138, 162].map((y) => <path key={y} d={`M${X0} ${y}H${W - 14}`} stroke="#8d6f6c" strokeWidth="1" opacity=".5" />)}
    <path d={`${L.slima}L${X(28)} 162L${X0} 162Z`} fill="#c8303c" opacity=".75" /><path d={L.hiti} stroke="#fdeee9" />
    <path d={L.fsh} stroke={LITIR.fsh} /><path d={L.lh} stroke={LITIR.lh} /><path d={L.est} stroke={LITIR.est} /><path d={L.pro} stroke={LITIR.pro} />
    {([[22, 'FSH', LITIR.fsh], [44, 'LH', LITIR.lh], [76, 'Estrógen', LITIR.est], [98, 'Prógesterón', LITIR.pro], [130, 'Líkamshiti', '#fdeee9'], [155, 'Legslíma', '#ff8a90']] as [number, string, string][]).map(([y, t, c]) => <text key={t} x={X0 - 10} y={y} textAnchor="end" style={{ fill: c }}>{t}</text>)}
    {[1, 5, 10, 14, 20, 24, 28].map((k) => <text key={k} x={X(k)} y="175" textAnchor={k === 28 ? 'end' : 'middle'} className="dagur">{k}</text>)}
    <path d={`M${X(d)} 0V163`} stroke="#fff" strokeWidth="2" /><circle cx={X(d)} cy="6" r="6" fill="#fff" stroke="none" />
  </svg>
}

import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import LYF from '../data/lyf.json'
import ELV from '../data/elvanse.json'
import { Aedabutur, useGler } from '../hormon/Ahrif'
import { Eitt, useLikan } from '../liffaerin/Senur'
import { LIFFAERI } from '../liffaerin/gogn'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { gull, Helix, useMjukt, useNet, useTimi, useVef, type P3 } from '../sjukdomar/Senur'

const lerp = THREE.MathUtils.lerp, YY = new THREE.Vector3(0, 1, 0)
type Atom = [string, number, number, number]
export interface Sameind { a: Atom[]; t: [number, number][] }
const FRUM: Record<string, string> = { C: '#ffd24a', N: '#5a8cff', O: '#ff4a4a', CL: '#6be06b', F: '#6be06b', S: '#ffb03a', I: '#b58cff', K: '#b98aff' }
/** Lyfjasameind sem kúlur og stafir, hnit úr kristalbyggingu. */
export function Lyfjasameind({ m, r = 0.062, birta = 1, kol }: { m: Sameind; r?: number; birta?: number; kol?: string }) {
  const v = useMemo(() => m.t.map(([i, j]) => { const a = new THREE.Vector3(m.a[i][1], m.a[i][2], m.a[i][3]), b = new THREE.Vector3(m.a[j][1], m.a[j][2], m.a[j][3]); return { p: a.clone().add(b).multiplyScalar(0.5), l: a.distanceTo(b), q: new THREE.Quaternion().setFromUnitVectors(YY, b.clone().sub(a).normalize()) } }), [m]), c = useMemo(() => m.a.map((a) => new THREE.Color(a[0] === 'C' && kol ? kol : FRUM[a[0]] ?? '#ffd24a')), [m, kol])
  return <group renderOrder={4}><Agnir n={m.a.length} litur="#fff" lita={(i, o) => { o.copy(c[i]) }} f={(i, _t, o) => { const a = m.a[i]; o.position.set(a[1], a[2], a[3]); o.scale.setScalar(birta) }}><sphereGeometry args={[r, 18, 14]} /></Agnir>
    <Agnir n={v.length} litur={kol ?? '#ffe08a'} ljos={0.25} f={(i, _t, o) => { o.position.copy(v[i].p); o.quaternion.copy(v[i].q); o.scale.set(birta, v[i].l, birta) }}><cylinderGeometry args={[r * 0.42, r * 0.42, 1, 8]} /></Agnir></group>
}
export const Flotur = ({ c }: { c: string }) => <meshPhysicalMaterial color={c} roughness={0.6} envMapIntensity={0.25} side={THREE.DoubleSide} polygonOffset polygonOffsetFactor={-1} />
/** Endurupptökuferja í himnu, skorin í sundur. Lyfið situr í miðjunni og boðefnið kemst ekki í gegn. */
export function Ferja({ hver, lyf, litur, ofug = false, faein = false }: { hver: 'dat' | 'sert'; lyf: boolean; litur: string; ofug?: boolean; faein?: boolean }) {
  const mid = useMemo(() => { const a = (LYF[hver] as unknown as { lyf: Sameind }).lyf.a; return ([1, 2, 3] as const).map((k) => a.reduce((s, x) => s + x[k], 0) / a.length) as P3 }, [hver])
  const g = useNet('lyf'), D = LYF[hver] as unknown as { lyf: Sameind; jonir: Atom[] }, V = hver === 'dat' ? ['#6a8fd8', '#33508f', '#a9c0ee'] : ['#5fae9a', '#2c6a5a', '#a5d8ca'], e = useVef({ a: V[0], b: V[1], tid: 2.6, hryf: 0.03 }), T = useTimi(lyf), l = useRef<THREE.Group>(null), w = useRef<THREE.Group>(null), L = useMjukt(lyf ? 1 : 0, 2.2)
  useFrame(({ clock }) => { const u = mjuk(0, 1.8, T.current); if (l.current && ofug) { const c = (T.current * 0.17) % 1; l.current.visible = lyf && c < 0.56; l.current.position.set(0, c < 0.2 ? 3.4 * (1 - mjuk(0, 0.2, c)) : c > 0.36 ? -3.6 * mjuk(0.36, 0.56, c) : 0, 0.12); l.current.scale.setScalar(Math.max(0.01, Math.min(1, c * 14, (0.56 - c) * 14))) } else if (l.current) { l.current.visible = L.current > 0.03; l.current.position.y = lyf ? 3.6 * (1 - u) : 3.6 * u; l.current.position.z = 0.35 * Math.sin((lyf ? u : 1 - u) * Math.PI) + 0.12 } if (w.current) w.current.rotation.z = (1 - L.current) * 0.035 * Math.sin(clock.elapsedTime * 1.6) })
  return <group position={[0.8, 0, 0]} scale={1.15}>
    <group ref={w}><mesh geometry={g[hver]} material={e} raycast={() => null} /><mesh geometry={g[`${hver}_flotur`]} raycast={() => null}><Flotur c={V[2]} /></mesh></group>
    <group ref={l}>{ofug ? <group position={mid} scale={1 / 17}><Lyfjasameind m={ELV.dex as Sameind} r={1.25} /></group> : <Lyfjasameind m={D.lyf} r={0.075} />}</group>
    <Agnir n={D.jonir.length} litur="#b98cff" ljos={0.5} f={(i, _t, o) => { const a = D.jonir[i]; o.position.set(a[1], a[2], Math.max(a[3], 0.16)) }}><sphereGeometry args={[0.09, 16, 12]} /></Agnir>
    <Himna r={5.6} gat={2.05} h={0.9} />
    <Agnir n={46} litur={litur} ljos={0.7} r={0.085} f={(i, t, o) => {
      const inn = i < 16
      if (ofug && inn && L.current > 0.5) { const c = (T.current * 0.17) % 1, q = mjuk(0, 1, (c - 0.54 - 0.014 * i) / 0.2), a = i * 2.4; o.position.set(lerp(Math.cos(a) * 1.5, Math.sin(a) * 1.7, q) * (1 - 0.95 * mjuk(0.05, 0.3, q) * (1 - mjuk(0.7, 0.95, q))) + 0.08 * Math.sin(T.current * 2 + i) * (1 - Math.sin(q * 3.14)), lerp(-2.3 - slembi(i, 2) * 0.9, 2 + slembi(i, 3) * 1.5, q), 0.32); o.scale.setScalar(Math.max(0.01, Math.min(1, c * 12, (1 - c) * 12))); return }
      if (inn) { const u = (slembi(i) + t * 0.13) % 1, s = 1 - L.current; if (s < 0.5) { o.position.set(Math.sin(i * 2.4 + t * 0.6) * (0.5 + slembi(i, 1)), 1.7 + slembi(i, 2) * 1.8 + 0.15 * Math.sin(t * 1.7 + i), 0.35 + slembi(i, 3) * 0.7); return } o.position.set((1 - mjuk(0, 0.3, u)) * (slembi(i, 1) - 0.5) * 3 + mjuk(0.7, 1, u) * (slembi(i, 4) - 0.5) * 2.4, lerp(3.2, -3.4, u), 0.28); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)); return }
      const s = L.current; if (slembi(i, 5) > 0.35 + 0.65 * s) return false
      o.position.set((slembi(i, 1) - 0.5) * 8.5 + 0.2 * Math.sin(t + i), 1.7 + slembi(i, 2) * 2 + 0.15 * Math.cos(t * 1.2 + i), (slembi(i, 3) - 0.3) * 1.6)
    }} />
    {!faein && <><Merki position={[2.6, 2.15, 0.4]} texti="Taugamótabil" flokkur="daufur" /><Merki position={[-1.9, -2.15, 0.4]} texti="Inni í símahnúðnum" flokkur="daufur" /><Merki position={[1.8, 0.9, 0.2]} hlid={95} texti={hver === 'dat' ? 'Dópamínferja' : 'Serótónínferja'} flokkur="lina" />
    {lyf && !ofug && <Merki position={[-0.25, -0.05, 0.6]} hlid={-150} texti={hver === 'dat' ? 'Metýlfenídat' : 'Sertralín'} flokkur="lina fremst" />}{lyf && ofug && <Merki position={[-0.4, -0.05, 0.6]} hlid={-140} texti="Lyfið inn, dópamín út" flokkur="lina fremst" />}</>}
  </group>
}
export function Himna({ r, gat, h }: { r: number; gat: number; h: number }) {
  const st = useMemo(() => { const u: P3[] = []; for (let x = -r; x <= r; x += 0.34) for (let z = -2.6; z <= 0.01; z += 0.34) if (Math.abs(x) > gat || z < -2.2) u.push([x + (slembi(u.length) - 0.5) * 0.06, 0, z]); return u }, [r, gat]), n = st.length
  return <><Agnir n={n * 2} litur="#d8a878" ljos={0.04} f={(i, t, o) => { const p = st[i % n]; o.position.set(p[0], (i < n ? h : -h) + 0.03 * Math.sin(t + i), p[2]) }}><sphereGeometry args={[0.18, 14, 10]} /></Agnir>
    <Agnir n={n * 2} litur="#8f6a4a" ljos={0.03} f={(i, _t, o) => { const p = st[i % n], s = i < n ? 1 : -1; o.position.set(p[0], s * h * 0.5, p[2]) }}><cylinderGeometry args={[0.035, 0.035, h * 0.85, 6]} /></Agnir></>
}

/** COX-2 skorið í sundur. Arakídonsýra fer inn um göng að neðan, prostaglandín kemur út. */
export function Cox({ lyf }: { lyf: boolean }) {
  const g = useNet('lyf'), D = LYF.cox as unknown as { lyf: Sameind[]; hem: Sameind[] | Sameind }, e = useVef({ a: '#d88a52', b: '#8a4a22', tid: 2.2, hryf: 0.03 }), T = useTimi(lyf), l = useRef<THREE.Group>(null)
  const M = D.lyf.map((m) => { const s = m.a.reduce((v, a) => v.add(new THREE.Vector3(a[1], a[2], a[3])), new THREE.Vector3()).multiplyScalar(1 / m.a.length); return s })
  useFrame(() => { const u = mjuk(0, 2, T.current); if (l.current) { l.current.position.y = -3.4 * (lyf ? 1 - u : u); l.current.visible = lyf || u < 0.97 } })
  return <group position={[0.8, 0.35, 0]} scale={1.05}>
    <mesh geometry={g.cox} material={e} raycast={() => null} /><mesh geometry={g.cox_flotur} raycast={() => null}><Flotur c="#f0c49a" /></mesh>
    <group ref={l} position={[0, 0, 0.16]}>{D.lyf.map((m, i) => <Lyfjasameind key={i} m={m} r={0.07} />)}</group>
    <Agnir n={34} litur="#8fd0ff" ljos={0.5} f={(i, t, o) => { const k = i % 2, m = M[k], u = (slembi(i) + t * 0.12) % 1; if (lyf) { o.position.set(m.x + (slembi(i, 1) - 0.5) * 2.4, -2.5 - slembi(i, 2) * 1.1 + 0.12 * Math.sin(t * 1.5 + i), 0.3 + slembi(i, 3) * 0.5) } else { if (u > 0.55) return false; const q = u / 0.55; o.position.set(lerp(m.x + (slembi(i, 1) - 0.5) * 2, m.x, mjuk(0, 0.5, q)), lerp(-3.2, m.y, q), 0.3) } o.rotation.set(0, 0, 0.3 * Math.sin(t + i)); o.scale.setScalar(Math.min(1, lyf ? 1 : u * 12)) }}><capsuleGeometry args={[0.055, 0.32, 6, 12]} /></Agnir>
    <Agnir n={34} litur="#ffd84a" ljos={0.9} f={(i, t, o) => { if (lyf && T.current > 1.6) return false; const k = i % 2, m = M[k], u = (slembi(i) + t * 0.12) % 1; if (u < 0.55) return false; const q = (u - 0.55) / 0.45, s = k ? Math.sign(m.x) : Math.sign(m.x); o.position.set(lerp(m.x, m.x + s * (1.6 + slembi(i, 4) * 1.6), q), lerp(m.y, -2.2 + slembi(i, 5) * 5, q ** 1.4), 0.3 + q * 0.9); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, (1 - q) * 5)) }}><octahedronGeometry args={[0.13, 0]} /></Agnir>
    <Merki position={[M[0].x, M[0].y + 1.55, 0.3]} texti="COX-2" /><Merki position={[-3.1, -2.45, 0.5]} texti="Arakídonsýra" flokkur="daufur" />{!lyf && <Merki position={[3, 1.9, 0.8]} texti="Prostaglandín" />}{lyf && <Merki position={[Math.max(M[0].x, M[1].x) + 0.1, M[0].y, 0.5]} hlid={90} texti="Íbúprófen í göngunum" flokkur="lina fremst" />}
  </group>
}

const TAUG: P3[][] = [[[0.9, -0.2, 0.7], [1.9, -0.5, 0.7], [3, -0.2, 0.6], [4.4, 0.35, 0.4], [7.6, 0.9, 0.2]], [[0.7, 0.35, 0.6], [1.5, 0.15, 0.7], [2.4, 0, 0.65], [3.3, -0.05, 0.6]], [[1, -0.95, 0.8], [1.8, -0.85, 0.75], [2.5, -0.5, 0.7], [3.3, -0.08, 0.6]]]
/** Sár í húð: COX myndar prostaglandín sem æsir verkjanema og víkkar æðar. */
export function Sar({ lyf }: { lyf: boolean }) {
  const g = useNet('sjuk'), c = useNet('lyf'), m = useMjukt(lyf ? 0.12 : 1, 0.55), jord = useVef({ a: '#c0655e', b: '#7f3038', tid: 1.4, hryf: 0.03, gljai: 0.2 }), tg = useVef({ a: '#f0dc8a', b: '#b89a3a', tid: 5, hryf: 0.01 }), aed = useRef<THREE.Group>(null), cx = useVef({ a: '#d88a52', b: '#8a4a22', tid: 2, hryf: 0.03 })
  const K = useMemo(() => TAUG.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))), []), R = useMemo(() => K.map((k, i) => new THREE.TubeGeometry(k, 60, i ? 0.075 : 0.12, 12)), [K]), COX: P3[] = [[-1.7, -0.35, 0.6], [-0.5, -0.95, 0.75], [-2.1, -1.4, 0.75], [-0.15, 0.25, 0.55]]
  useFrame(() => { aed.current?.scale.set(1, 0.75 + 0.6 * m.current, 0.75 + 0.6 * m.current); jord.color.set('#b5706a').lerp(new THREE.Color('#e2463e'), 0.85 * m.current) })
  return <group position={[0.6, 0.7, 0]}>
    <Agnir n={96} litur="#fff" lita={(_i, k) => { k.set('#eab09c') }} f={(i, _t, o) => { const r = Math.floor(i / 16), x = ((i % 16) - 7.5 + (r % 2) * 0.5) * 0.86, z = -r * 0.62; if (Math.abs(x + 0.75) < 0.75 - z * 0.05) return false; o.position.set(x, 1.45, z); o.rotation.z = Math.abs(x + 0.75) < 1.8 ? -Math.sign(x + 0.75) * 0.22 : 0; o.scale.setScalar(0.88) }}><primitive object={g.thekja} attach="geometry" /></Agnir>
    <mesh material={jord} position={[0, -1.55, -1.7]} raycast={() => null}><boxGeometry args={[14.5, 4.6, 3.6]} /></mesh>
    {COX.map((p, i) => <group key={i} position={p} scale={0.19} rotation={[0.3, i * 1.3, i]}><mesh geometry={c.cox} material={cx} raycast={() => null} /></group>)}
    <Agnir n={110} litur="#ffd84a" ljos={0.9} f={(i, t, o) => { if (slembi(i, 6) > m.current) return false; const u = (slembi(i) + t * 0.11) % 1, p = COX[i % 4], k = i % 5; let x = 1 + slembi(i, 1) * 0.9, y = -0.9 + slembi(i, 2) * 1.4; if (k > 2) { x = -4 + slembi(i, 1) * 7; y = -2.35 } o.position.set(lerp(p[0], x, u) + 0.12 * Math.sin(t * 2 + i), lerp(p[1], y, u) + 0.12 * Math.cos(t * 2 + i), 0.85 + 0.2 * slembi(i, 3)); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>
    {R.map((r, i) => <mesh key={i} geometry={r} material={tg} raycast={() => null} />)}
    <Agnir n={9} litur="#ffb03a" ljos={2.4} r={0.17} f={(i, t, o) => { if (slembi(i, 2) > m.current * 1.05) return false; const u = (i / 9 + t * 0.28) % 1; K[0].getPoint(u, o.position) }} />
    <group position={[0, -2.95, 0.15]}><group ref={aed}><Aedabutur y={0} r={0.5} l={14.5} korn={28} /></group></group>
    {lyf && <Agnir n={16} litur="#ff7a9a" ljos={0.6} r={0.075} f={(i, t, o) => { const p = COX[i % 4], a = i * 1.7 + t * 0.5; o.position.set(p[0] + Math.cos(a) * 0.36, p[1] + Math.sin(a) * 0.36, p[2] + 0.35) }} />}
    <Merki position={[-0.75, 1.9, 0.4]} texti="Sár" flokkur="daufur" /><Merki position={[3, 0.62, 0.8]} texti={lyf ? 'Verkjanemi, fá boð' : 'Verkjanemi sendir boð'} flokkur={lyf ? '' : 'fremst'} /><Merki position={[COX[2][0], COX[2][1] - 0.55, 0.8]} texti="COX-2" flokkur="daufur" />{!lyf && <Merki position={[1.1, -1.65, 0.9]} texti="Prostaglandín" />}<Merki position={[3.6, -2.95, 0.7]} texti={lyf ? 'Æð' : 'Æð víkkar'} flokkur="daufur" />
  </group>
}
/** Magaslímhúð. COX-1 heldur slímlaginu við og íbúprófen veikir það. */
export function Magaslim({ lyf }: { lyf: boolean }) {
  const g = useNet('sjuk'), m = useMjukt(lyf ? 0.3 : 1, 0.5), jord = useVef({ a: '#b8544c', b: '#7a2a30', tid: 1.6, hryf: 0.03, gljai: 0.2 }), geo = useMemo(() => { const p = new THREE.BoxGeometry(14.5, 1, 3.7, 80, 4, 12); return p }, []), y0 = useMemo(() => Float32Array.from(geo.attributes.position.array as Float32Array), [geo]), a = useMemo(() => new THREE.Color('#e88a7a'), []), b = useMemo(() => new THREE.Color('#7a1420'), [])
  const H = (x: number) => 0.14 + m.current * 1.35 - (1 - m.current) * 0.42 * Math.exp(-((x - 0.8) ** 2) / 1.5)
  useFrame(({ clock }) => { const p = geo.attributes.position as THREE.BufferAttribute, t = clock.elapsedTime; for (let i = 0; i < p.count; i++) { const x = y0[i * 3], u = y0[i * 3 + 1] + 0.5; p.setY(i, u * Math.max(0.02, H(x) + 0.05 * Math.sin(x * 2 + t))) } p.needsUpdate = true; geo.computeVertexNormals() })
  return <group position={[0.4, -0.7, 0]}>
    <Agnir n={102} litur="#fff" lita={(i, c) => { const x = ((i % 17) - 8) * 0.84; c.copy(a).lerp(b, (1 - m.current) * Math.exp(-((x - 0.8) ** 2) / 1.2)) }} f={(i, _t, o) => { const r = Math.floor(i / 17), x = ((i % 17) - 8 + (r % 2) * 0.5) * 0.84, e = (1 - m.current) * Math.exp(-((x - 0.8) ** 2) / 1.2); o.position.set(x, -0.78 - e * 0.35, -r * 0.62); o.scale.set(0.86, 0.95 * (1 - 0.5 * e), 0.86) }}><primitive object={g.thekja} attach="geometry" /></Agnir>
    <mesh material={jord} position={[0, -2.9, -1.7]} raycast={() => null}><boxGeometry args={[14.5, 2.7, 3.7]} /></mesh>
    <mesh geometry={geo} position={[0, 0, -1.5]} renderOrder={3} raycast={() => null}><meshPhysicalMaterial color="#bfe0b0" transparent opacity={0.42} roughness={0.12} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    <Agnir n={120} litur="#e6ff4a" ljos={0.9} r={0.07} f={(i, t, o) => { const x = (slembi(i, 1) - 0.5) * 13, h = Math.max(0, H(x)), u = (slembi(i) + t * 0.09) % 1; o.position.set(x + 0.2 * Math.sin(t + i), lerp(4, h + 0.1 - (m.current < 0.6 ? 0.25 : 0), Math.min(1, u * 1.3)), (slembi(i, 2) - 0.75) * 2.4); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <Agnir n={46} litur="#ffd84a" ljos={0.9} f={(i, t, o) => { if (slembi(i, 6) > m.current * 1.2 - 0.25) return false; const u = (slembi(i) + t * 0.12) % 1; o.position.set((slembi(i, 1) - 0.5) * 12, lerp(-0.6, Math.max(0.1, m.current * 1.1), u), 0.5); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><octahedronGeometry args={[0.09, 0]} /></Agnir>
    {lyf && <Agnir n={26} litur="#d8202c" ljos={0.2} r={0.09} f={(i, t, o) => { if (m.current > 0.55) return false; const u = (slembi(i) + t * 0.12) % 1; o.position.set(0.8 + (slembi(i, 1) - 0.5) * (0.6 + u * 1.6), -0.35 + u * 1.5, 0.45); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 3)) }} />}
    <group position={[0, -2.9, -0.25]}><Aedabutur y={0} r={0.42} l={14.5} korn={24} /></group>
    <Merki position={[-3.2, 3.1, 0.4]} texti="Magasýra" /><Merki position={[3.9, lyf ? 0.55 : 0.95, 0.5]} texti={lyf ? 'Þynnra slímlag' : 'Slímlag'} flokkur={lyf ? 'fremst' : ''} />{!lyf && <Merki position={[-0.6, 0.35, 0.7]} texti="Prostaglandín frá COX-1" flokkur="daufur" />}{lyf && <Merki position={[0.8, -1.55, 0.6]} texti="Sár getur myndast" />}
  </group>
}

/** Líkaminn með völdum líffærum lýstum. */
export function Likami({ lysa }: { lysa: { id: string; texti: string; hlid: number }[] }) {
  const { g, kassi } = useLikan(), hud = useMemo(() => glerefni('#a98ac8', 0.6), []), aed = useMemo(() => glerefni('#ff4a42', 0.35), []), M = (id: string) => LIFFAERI.find((x) => x.id === id)?.p ?? (kassi[id].getCenter(new THREE.Vector3()).toArray() as P3)
  return <group><mesh geometry={g['likami/hud']} material={hud} renderOrder={6} raycast={() => null} /><mesh geometry={g['aedar/slagaedar']} material={aed} renderOrder={4} raycast={() => null} />
    {LIFFAERI.filter((l) => ['heili', 'hjarta', 'magi', 'skeifugorn', 'asgorn', 'dausgorn', 'thverristill', 'risristill', 'fallristill', 'undirstuka'].includes(l.id)).map((l) => { const v = lysa.some((x) => x.id === l.id); return <Eitt key={l.id} l={l} g={g} birta={v ? 1 : 0.1} valid={v} /> })}
    {lysa.map((x) => <Merki key={x.id} position={M(x.id)} hlid={x.hlid} texti={x.texti} flokkur="lina" />)}
  </group>
}

/* ---------- Krabbameinslyf ---------- */
export type Krabbalyf = 'paklitaxel' | 'cisplatin' | 'doxorubisin'
const NL = 12
function Spunaskipting({ lyf }: { lyf: boolean }) {
  const T = useTimi(lyf), gl = useGler('#c8a0ff', 0.9), P = useMemo(() => (lyf ? [new THREE.Vector3(-2.5, 1.3, 0), new THREE.Vector3(2.5, 1.5, 0), new THREE.Vector3(0.2, -2.7, 0)] : [new THREE.Vector3(-2.7, 0, 0), new THREE.Vector3(2.7, 0, 0)]), [lyf])
  const kr = useMemo(() => Array.from({ length: NL }, (_, i) => { const a = (i / NL) * 6.283, r = 0.5 + slembi(i, 1) * 1.3, m = lyf ? new THREE.Vector3((slembi(i, 2) - 0.5) * 1.6, (slembi(i, 3) - 0.5) * 1.5, (slembi(i, 4) - 0.5) * 1.2) : new THREE.Vector3(0, Math.sin(a) * r, Math.cos(a) * r * 0.8), p1 = lyf ? Math.floor(slembi(i, 5) ** 1.7 * 3) : 0, p2 = lyf ? (p1 + 1 + Math.floor(slembi(i, 6) * 1.99)) % 3 : 1; return { m, p: [p1, p2] } }), [lyf]), LI = useMemo(() => ['#ff6a7a', '#5ab0ff', '#ffc24a', '#7fe08a', '#c48aff', '#ff9ad0'].map((c) => new THREE.Color(c)), [])
  const st = (i: number, o: THREE.Vector3) => { const k = kr[i >> 1], u = mjuk(2.2, 5.2, T.current % 8), q = P[k.p[i % 2]]; o.copy(k.m).lerp(q, u * 0.86); o.x += (i % 2 ? 0.1 : -0.1) * (1 - u); o.y += (slembi(i, 7) - 0.5) * u * 0.9; o.z += (slembi(i, 8) - 0.5) * u * 0.9; return q }
  const a = useMemo(() => new THREE.Vector3(), []), d = useMemo(() => new THREE.Vector3(), [])
  return <group scale={0.84}>
    <mesh material={gl} renderOrder={6} raycast={() => null}><sphereGeometry args={[3.6, 64, 48]} /></mesh>
    <Agnir n={P.length} litur="#fff0b0" ljos={1.4} r={0.2} f={(i, _t, o) => { o.position.copy(P[i]) }} />
    <Agnir n={NL * 2} litur="#ffe6a0" ljos={0.5} f={(i, _t, o) => { const q = st(i, a); d.copy(q).sub(a); const l = d.length(); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(YY, d.normalize()); o.scale.set(1, l, 1) }}><cylinderGeometry args={[0.022, 0.022, 1, 6]} /></Agnir>
    <Agnir n={P.length * 26} litur="#e8c868" ljos={0.35} f={(i, _t, o) => { const k = i % P.length, n = gull(26)[Math.floor(i / P.length)]; d.copy(P[k]).multiplyScalar(-1).normalize().addScaledVector(n, 0.9).normalize(); const l = 1 + slembi(i) * 1; o.position.copy(P[k]).addScaledVector(d, l / 2); o.quaternion.setFromUnitVectors(YY, d); o.scale.set(1, l, 1) }}><cylinderGeometry args={[0.016, 0.016, 1, 5]} /></Agnir>
    <Agnir n={NL * 2} litur="#fff" lita={(i, c) => { c.copy(LI[(i >> 1) % 6]) }} f={(i, _t, o) => { st(i, o.position); o.rotation.set(0.3 * i, 0, (i % 2 ? 1 : -1) * 0.35 + (i >> 1)) }}><capsuleGeometry args={[0.13, 0.55, 8, 16]} /></Agnir>
    {lyf && <Agnir n={60} litur="#5ff0e0" ljos={0.9} r={0.055} f={(i, t, o) => { const k = i % 3, n = gull(60)[i]; o.position.copy(P[k]).multiplyScalar(0.55 + 0.4 * slembi(i)).addScaledVector(n, 0.6); o.position.y += 0.05 * Math.sin(t * 2 + i) }} />}
    <Merki position={[P[0].x, P[0].y + 0.55, 0.2]} texti="Skaut spólunnar" flokkur="daufur" />{lyf && <Merki position={[P[2].x, P[2].y + 0.62, 0.3]} hlid={80} texti="Aukaskaut" flokkur="lina fremst" />}<Merki position={[0, 3.95, 0]} texti={lyf ? 'Litningarnir skiptast ójafnt' : 'Litningarnir skiptast jafnt'} />
  </group>
}
function Erfdaefni({ lyf, hver }: { lyf: boolean; hver: 'cisplatin' | 'doxorubisin' }) {
  const L = useMjukt(lyf ? 1 : 0, 0.9), dox = hver === 'doxorubisin'
  const f = (u: number, o: THREE.Vector3) => { o.set((u - 0.5) * 9.5, 0.35 * Math.sin(u * 7) + (dox ? 0 : L.current * 0.9 * Math.exp(-((u - 0.5) ** 2) / 0.02)), 0) }, p = useMemo(() => new THREE.Vector3(), [])
  const BR = [0.3, 0.64], ST = [0.2, 0.5, 0.79]
  return <group>
    <Helix f={f} n={110} r={0.95} k={0.17} snun={34} syna={(u) => !dox || L.current < 0.6 || BR.every((b) => Math.abs(u - b) > 0.028)} />
    {!dox && <Agnir n={ST.length * 3} litur="#e6eef8" ljos={0.35} f={(i, t, o) => { const u = ST[Math.floor(i / 3)], k = i % 3; if (L.current < 0.02) return false; f(u, p); const a = u * 34 + 0.5; o.position.set(p.x + (k - 1) * 0.3 * (k ? 1 : 1), p.y + Math.sin(a) * 0.9 + (1 - L.current) * 4 + (k === 1 ? 0.24 : 0), Math.abs(Math.cos(a)) * 0.9 + 0.35); o.scale.setScalar((k === 1 ? 1.5 : 0.8) * L.current); o.rotation.y = t }}><sphereGeometry args={[0.17, 24, 18]} /></Agnir>}
    {dox && <><Agnir n={26} litur="#ff5a2a" ljos={0.7} f={(i, t, o) => { if (L.current < 0.05) return false; const u = 0.06 + (i / 26) * 0.88; f(u, p); const a = t * 0.7 + i * 2.1, r = 1.5 + 0.35 * Math.sin(t + i); o.position.set(p.x, p.y + Math.cos(a) * r + (1 - L.current) * 4, Math.sin(a) * r); o.rotation.set(a, i, 0); o.scale.setScalar(L.current) }}><boxGeometry args={[0.34, 0.05, 0.16]} /></Agnir>
      <Agnir n={70} litur="#fff06a" ljos={2} r={0.05} f={(i, t, o) => { const u = (slembi(i) + t * 0.7) % 1; if (slembi(i, 4) > L.current) return false; f(BR[i % 2], p); const n = gull(70)[i]; o.position.copy(p).addScaledVector(n, 0.3 + u * 1.5); o.scale.setScalar(1 - u) }} /></>}
    <Merki position={[-2.4, -1.6, 0.5]} texti="DNA krabbameinsfrumu" flokkur="daufur" />{lyf && !dox && <Merki position={[0.1, 2.35, 0.9]} texti="Cisplatín bindur púrínbasa saman" flokkur="fremst" />}{lyf && dox && <><Merki position={[(BR[0] - 0.5) * 9.5, 1.95, 0.5]} texti="DNA skemmist" flokkur="fremst" /><Merki position={[2.9, -1.9, 0.6]} texti="Hvarfgjarnt súrefni" /></>}
  </group>
}
export const Aras = ({ hver, lyf }: { hver: Krabbalyf; lyf: boolean }) => <group position={[0.9, 0, 0]}>{hver === 'paklitaxel' ? <Spunaskipting key={String(lyf)} lyf={lyf} /> : <Erfdaefni key={hver} lyf={lyf} hver={hver} />}</group>

/** Einfaldað líkan af lyfjagjöf. Tímaeining er dagur, stærðir eru hlutföll. */
const KM0 = () => ({ t: 0, S: 0.32, R: 0.002, hvit: 1, har: 1, thekja: 1, c: 0, tvo: false, skammtar: [] as number[], saga: [[0, 0.32, 1]] as [number, number, number][], stada: 'gengur' as 'gengur' | 'laeknad' | 'syking' | 'vaxid', ts: 0, faest: 1, keyra: false })
export const KM = KM0()
export const nullaKM = () => { const tvo = KM.tvo; Object.assign(KM, KM0(), { tvo }) }
export function gefa() { if (KM.stada !== 'gengur') return; KM.keyra = true; const a = KM.tvo; KM.S *= a ? 0.075 : 0.1; KM.R *= a ? 0.14 : 1; KM.hvit *= a ? 0.3 : 0.38; KM.har *= 0.62; KM.thekja *= 0.5; KM.c = 1; KM.skammtar.push(KM.t) }
export function tifKM(dt: number) {
  if (!KM.keyra || KM.stada !== 'gengur') { KM.c *= Math.exp(-dt); return }
  const d = dt * 2.6, N = KM.S + KM.R; KM.t += d; KM.S += KM.S * 0.05 * (1 - N) * d; KM.R += KM.R * 0.05 * (1 - N) * d; KM.hvit += (1 - KM.hvit) * 0.09 * d; KM.har += (1 - KM.har) * 0.009 * d; KM.thekja += (1 - KM.thekja) * 0.2 * d; KM.c *= Math.exp(-d * 0.6); KM.faest = Math.min(KM.faest, KM.hvit); KM.ts += d
  if (KM.ts > 0.7) { KM.ts = 0; KM.saga.push([KM.t, N, KM.hvit]) }
  if (KM.hvit < 0.17) KM.stada = 'syking'; else if (N < 0.0004) KM.stada = 'laeknad'; else if (N > 0.8) KM.stada = 'vaxid'
}
const KP = Array.from({ length: 150 }, (_, i) => { let v = 0, f = 0.5; for (let k = i + 1; k; k >>= 1, f /= 2) v += f * (k & 1); const y = 1 - 2 * v, q = Math.sqrt(1 - y * y), a = i * 2.399963, r = i ? 0.4 * Math.cbrt(i + 1) : 0; return new THREE.Vector3(Math.cos(a) * q * r, y * r, Math.sin(a) * q * r) })
export function Medferd() {
  const g = useNet('sjuk'), st = useMemo(() => new Float32Array(150), []), A = useMemo(() => new THREE.Color('#9a5fb0'), []), B = useMemo(() => new THREE.Color('#ff9a2a'), []), n = useRef([0, 0])
  useEffect(() => { nullaKM() }, [])
  useFrame((_, dt) => { tifKM(Math.min(dt, 0.05)); const N = KM.S + KM.R, k = N < 0.0004 ? 0 : Math.ceil(150 * Math.min(1, N) ** 0.42); n.current = [k, KM.R < 1e-5 ? 0 : Math.max(1, Math.round(k * (KM.R / N) ** 0.75))]; for (let i = 0; i < 150; i++) st[i] += ((i < k ? 1 : 0) - st[i]) * Math.min(1, dt * 3) })
  return <group>
    <group position={[-0.2, 0.5, 0]}><Agnir n={150} litur="#fff" lita={(i, c) => { const [k, r] = n.current; c.copy((i * 7) % Math.max(1, k) < r && i < k ? B : A) }} f={(i, t, o) => { o.position.copy(KP[i]); o.rotation.set(i, i * 2 + 0.05 * t, 0); o.scale.setScalar(0.37 * st[i] * (1 + 0.03 * Math.sin(t * 2 + i))) }}><primitive object={g.krabbi1} attach="geometry" /></Agnir>
      <Agnir n={110} litur="#5ff0e0" ljos={1.1} r={0.06} f={(i, t, o) => { if (slembi(i) > KM.c * 1.4) return false; const u = (slembi(i, 1) + t * 0.5) % 1, v = gull(110)[i]; o.position.copy(v).multiplyScalar(lerp(4.6, 0.8, u)); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 5)) }} /></group>
    {/* Beinmergur og hvít blóðkorn, hár og þarmaþekja */}
    <group position={[5, 2.3, 0]}><Agnir n={22} litur="#efe2b8" ljos={0.1} f={(i, t, o) => { const v = gull(22)[i]; o.position.set(v.x * 1.15 + 0.06 * Math.sin(t + i), v.y * 0.8 + 0.06 * Math.cos(t + i), v.z * 0.6); o.scale.setScalar(0.24 * Math.min(1, Math.max(0, KM.hvit * 22 - i))) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir><Merki position={[0, -1.15, 0.4]} texti="Hvít blóðkorn" flokkur="daufur" /></group>
    <group position={[5, -0.2, 0]}><Agnir n={15} litur="#8a5a3a" ljos={0.05} f={(i, t, o) => { const h = 1.25 * Math.min(1, Math.max(0.03, KM.har * 15 - ((i * 7) % 15))); o.position.set((i - 7) * 0.16, -0.5 + h / 2, 0.1 * Math.sin(i * 3)); o.rotation.z = (i - 7) * 0.02 + 0.03 * Math.sin(t + i); o.scale.set(1, h, 1) }}><cylinderGeometry args={[0.025, 0.045, 1, 8]} /></Agnir><mesh position={[0, -0.62, 0]}><boxGeometry args={[2.6, 0.24, 0.9]} /><meshPhysicalMaterial color="#e0a58e" roughness={0.5} /></mesh><Merki position={[0, -1.05, 0.4]} texti="Hár" flokkur="daufur" /></group>
    <group position={[5, -2.35, 0]}><Agnir n={8} litur="#e88f7f" ljos={0.05} f={(i, _t, o) => { o.position.set((i - 3.5) * 0.34, 0, 0); o.scale.set(0.36, 0.5 * (0.15 + 0.85 * KM.thekja), 0.36) }}><primitive object={g.thekja} attach="geometry" /></Agnir><Merki position={[0, -0.72, 0.4]} texti="Þekja í meltingarvegi" flokkur="daufur" /></group>
    <Merki position={[-0.2, 3.5, 0.3]} texti="Æxlið" />
  </group>
}

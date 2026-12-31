import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Helix, useMjukt, useNet, useTimi, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Flotur, Himna, Lyfjasameind, type Sameind } from './Senur'

type P3 = [number, number, number]
type Nafn = [texti: string, hlid: number]
/** Stillingar fyrir próteinið sem lyfið binst. teg 'kyrr' sýnir aðeins próteinið og lyfið, þegar ekki er vitað hvað próteinið flytur. Hnit eru í hnitakerfi líkansins (17 Å í einingu, himnan í y = 0). */
export interface MarkStill {
  skra: string; teg: 'ensim' | 'gong' | 'blokki' | 'orvi' | 'daela' | 'kjarni' | 'ferja' | 'sog' | 'stera' | 'klorid' | 'asetyl' | 'samferja' | 'nemi' | 'innlimun' | 'bodgong' | 'kyrr'; skali: number; litir: [string, string, string]
  n: [string, P3, number]; lyf: Nafn; himna?: number
  /** Litur og nafn á því sem fer inn og því sem kemur út. */
  inn: [string, string]; ut?: [string, string]; fra?: P3; til?: P3
  uti?: string; inni?: string
  /** Hæð myndarinnar á sviðinu, miðja ganganna og hve stór hluti kemst framhjá lyfinu. */
  y?: number; gangur?: number; leki?: number
  /** Lárétt staða myndarinnar ef hún er ósamhverf, til dæmis mótefni á hlið viðtakans. */
  x?: number
  /** G-próteinið dregur úr boðefninu inni í frumunni í stað þess að auka það. */
  deyfir?: boolean
  /** Kjarnaviðtakinn er bundinn fylgipróteinum og sest ekki á DNA fyrr en hormónið kemur. */
  fylgd?: boolean
  /** Litir jóna og sameinda sem fara saman í hverri ferð (samferja). */
  farmur?: string[]
  /** Hve oft göngin opnast með lyfinu í sætinu, 0 til 1, ef það er hlutaörvi (bodgong). */
  halft?: number
  /** Jónirnar fara út úr frumunni um göngin (kalíum), ekki inn. */
  utur?: boolean
  /** Litur kolefnis í lyfinu ef sá venjulegi er of líkur öðru á myndinni. */
  kol?: string
  /** Litur mótefnisins. Þegar líkanið hefur Fab-arm (fab) er hann teiknaður í stað sameindar. */
  mot?: string
}
const SAMEINDIR = import.meta.glob<{ default: { lyf: Sameind; vasi: P3; kassi: [P3, P3] } }>('../data/mork/*.json', { eager: true })
const lerp = THREE.MathUtils.lerp

/** Próteinið skorið í tvennt við vasann þar sem lyfið sest. */
export function Mark({ m, lyf }: { m: MarkStill; lyf: boolean }) {
  const g = useNet(`mark-${m.skra}`), D = SAMEINDIR[`../data/mork/${m.skra}.json`].default, [a, b, c] = m.litir, V = D.vasi
  const e = useVef({ a, b, tid: 2.4, hryf: 0.03 }), fe = useVef({ a: m.mot ?? '#58c8d8', b: '#1c4a58', tid: 3, hryf: 0.02 }), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 2), s = useRef<THREE.Group>(null), w = useRef<THREE.Group>(null)
  const kr = useMemo(() => new THREE.CatmullRomCurve3(([[0, 3.4, 1.6], [0.5, 1.7, 1.1], [0, 0, 0]] as P3[]).map((p) => new THREE.Vector3(...p))), [])
  useFrame(({ clock }) => {
    const u = lyf ? mjuk(0, 1.9, T.current) : 1 - mjuk(0, 1.4, T.current), o = s.current
    if (o) { o.visible = u > 0.02; kr.getPoint(u, o.position); o.scale.setScalar(Math.min(1, u * 5)) }
    if (w.current) w.current.rotation.z = (1 - L.current) * 0.022 * Math.sin(clock.elapsedTime * 1.5)
  })
  return <group position={[m.x ?? 0.8, m.y ?? 0, 0]} scale={m.skali}>
    {m.teg !== 'nemi' && <group ref={w}><mesh geometry={g.mark} material={e} raycast={() => null} /><mesh geometry={g.mark_flotur} raycast={() => null}><Flotur c={c} /></mesh></group>}
    <group ref={s}>{m.teg === 'asetyl' ? <Asetyl m={D.lyf} T={T} lyf={lyf} /> : g.fab ? <mesh geometry={g.fab} material={fe} raycast={() => null} /> : <Lyfjasameind m={D.lyf} r={0.075} kol={m.kol} />}</group>
    {m.himna && <Himna r={5.4 / m.skali} gat={m.himna} h={0.9} />}
    {m.teg === 'asetyl' && g.heme && <mesh geometry={g.heme} raycast={() => null}><meshPhysicalMaterial color="#e2483a" roughness={0.35} clearcoat={0.6} emissive="#e2483a" emissiveIntensity={0.2} /></mesh>}
    {(m.teg === 'ensim' || m.teg === 'asetyl') && <Hvarf m={m} V={V} L={L} />}
    {m.teg === 'nemi' && <Nemi g={g} m={m} L={L} T={T} lyf={lyf} />}
    {m.teg === 'gong' && <Gong m={m} V={V} L={L} />}
    {m.teg === 'daela' && <Daela m={m} V={V} L={L} />}
    {m.teg === 'orvi' && <Gprotein g={g} L={L} T={T} m={m} />}
    {m.teg === 'kjarni' && <Kjarnavidtaki L={L} T={T} m={m} lyf={lyf} />}
    {m.teg === 'stera' && <Steravidtaki T={T} m={m} lyf={lyf} />}
    {m.teg === 'blokki' && <Bodefni m={m} V={V} L={L} />}
    {m.teg === 'klorid' && <Klorid m={m} V={V} L={L} />}
    {m.teg === 'bodgong' && <Bodgong m={m} V={V} L={L} />}
    {m.teg === 'samferja' && <Samferja m={m} V={V} L={L} />}
    {m.teg === 'innlimun' && <Innlimun g={g} m={m} V={V} L={L} lyf={lyf} />}
    {m.teg === 'sog' && <Sog m={m} V={V} L={L} />}
    {m.teg === 'ferja' && <Ferja m={m} V={V} L={L} lyf={lyf} />}
    {m.uti && <Merki position={[-2.9 / m.skali, 1.9 / m.skali, 0.4]} texti={m.uti} flokkur="daufur" />}{m.inni && <Merki position={[-2.9 / m.skali, -1.9 / m.skali, 0.4]} texti={m.inni} flokkur="daufur" />}
    <Merki position={m.n[1]} hlid={m.n[2]} texti={m.n[0]} flokkur="lina" />
    {lyf && <Merki position={[V[0], V[1], V[2] + 0.15]} hlid={m.lyf[1]} texti={m.lyf[0]} flokkur="lina fremst" />}
  </group>
}
/** Fyrstu þrjú atómin eru asetýlhópurinn. Hann færist af lyfinu yfir á ensímið og salisýlatið fer burt. */
function Asetyl({ m, T, lyf }: { m: Sameind; T: React.RefObject<number>; lyf: boolean }) {
  const hluti = (a: number, b: number): Sameind => ({ ...m, a: m.a.slice(a, b), t: m.t.filter(([i, j]) => i >= a && i < b && j >= a && j < b).map(([i, j]) => [i - a, j - a]) as Sameind['t'] })
  const [as, sal] = useMemo(() => [hluti(0, 3), hluti(3, m.a.length)], [m]), ga = useRef<THREE.Group>(null), gs = useRef<THREE.Group>(null)
  const byrjun = useMemo(() => { const O = m.a[12], c = m.a[7], n = m.a[1], d = new THREE.Vector3(O[1] - c[1], O[2] - c[2], O[3] - c[3]).normalize().multiplyScalar(0.085); return new THREE.Vector3(O[1] - n[1], O[2] - n[2], O[3] - n[3]).add(d) }, [m])
  useFrame(() => {
    const k = lyf ? mjuk(2.6, 4, T.current) : 1, f = lyf ? mjuk(4.6, 7.4, T.current) : 1
    ga.current?.position.copy(byrjun).multiplyScalar(1 - k); if (gs.current) { gs.current.position.set(1.1 * f, -2.6 * f, 1.5 * Math.sin(f * Math.PI * 0.5)); gs.current.rotation.z = f * 0.8; gs.current.scale.setScalar(Math.max(0.001, 1 - mjuk(0.75, 1, f))) }
  })
  return <><group ref={ga}><Lyfjasameind m={as} r={0.085} kol="#ff8a3c" /></group><group ref={gs}><Lyfjasameind m={sal} r={0.075} /></group></>
}
/** Hvarfefni fer í vasann og myndefni kemur út. Með lyfi kemst ekkert að. */
function Hvarf({ m, V, L }: { m: MarkStill; V: P3; L: React.RefObject<number> }) {
  const F = m.fra!, U = m.til!, z = V[2] + 0.28
  return <>
    <Agnir n={30} litur={m.inn[0]} ljos={0.55} f={(i, t, o) => {
      const u = (slembi(i) + t * 0.11) % 1, h: P3 = [F[0] + (slembi(i, 1) - 0.5) * 1.6, F[1] + (slembi(i, 2) - 0.5) * 1.6, F[2] + slembi(i, 3) * 0.5]
      if (L.current > 0.5) { const k = 0.62 * mjuk(0, 0.5, u) * (1 - mjuk(0.55, 1, u)); o.position.set(lerp(h[0], V[0], k), lerp(h[1], V[1], k), lerp(h[2], z + 0.6, k)) }
      else { if (u > 0.52) return false; const k = mjuk(0, 0.5, u); o.position.set(lerp(h[0], V[0], k), lerp(h[1], V[1], k), lerp(h[2], z, k)); }
      o.position.x += 0.05 * Math.sin(t * 2 + i); o.position.y += 0.05 * Math.cos(t * 1.7 + i); o.rotation.z = t + i; o.scale.setScalar(Math.min(1, u * 10, L.current > 0.5 ? (1 - u) * 10 : 1))
    }}><capsuleGeometry args={[0.07, 0.17, 6, 12]} /></Agnir>
    <Agnir n={30} litur={m.ut![0]} ljos={0.8} f={(i, t, o) => {
      const u = (slembi(i) + t * 0.11) % 1; if (u < 0.52 || slembi(i, 7) < L.current * 1.05) return false
      const k = mjuk(0.5, 1, u); o.position.set(lerp(V[0], U[0] + (slembi(i, 4) - 0.5) * 1.6, k), lerp(V[1], U[1] + (slembi(i, 5) - 0.5) * 1.6, k), lerp(z, U[2], k)); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, (1 - u) * 7))
    }}><octahedronGeometry args={[0.12, 0]} /></Agnir>
    <Merki position={[F[0], F[1] + 0.9, F[2]]} texti={m.inn[1]} flokkur="daufur" /><Merki position={[U[0], U[1] + 0.95, U[2]]} texti={m.ut![1]} flokkur="daufur" />
  </>
}

type Hluti = { m: MarkStill; V: P3; L: React.RefObject<number> }
/** Jónir streyma niður um göngin. Með lyfi kemst lítið í gegn. */
function Gong({ m, V, L }: Hluti) {
  const x0 = m.gangur ?? 0, z = V[2] + 0.34
  return <><Agnir n={54} litur={m.inn[0]} ljos={0.7} r={0.105} f={(i, t, o) => {
    const u = (slembi(i) + t * 0.13) % 1, fer = i < 34 && slembi(i, 7) > L.current * (1 - (m.leki ?? 0.15)), a = slembi(i, 1) - 0.5
    const sn = m.utur ? -1 : 1
    if (!fer) { o.position.set(x0 + a * 6 + 0.12 * Math.sin(t + i), sn * (1.9 + slembi(i, 2) * 1.5) + 0.12 * Math.cos(t * 1.3 + i), z + slembi(i, 3) * 1.2); return }
    const y = m.utur ? lerp(-3.6, 3.3, u) : lerp(3.3, -3.6, u), b = mjuk(0.9, 2.6, Math.abs(y + 0.1)); o.position.set(x0 + a * 4 * b + 0.06 * Math.sin(t * 5 + i), y, z + b * slembi(i, 3) * 0.9); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9))
  }} /><Merki position={[x0 + 2.3, m.utur ? -2.75 : 2.75, z]} texti={m.inn[1]} flokkur="daufur" /></>
}
/** Dælan flytur eina jón út og aðra inn. */
function Daela({ m, V, L }: Hluti) {
  const z = V[2] + 0.34, A: P3 = [2.9, -1.7, z + 0.5], ut = useMemo(() => new THREE.CatmullRomCurve3(([A, [1.2, -1, z + 0.1], [V[0] + 0.1, V[1] - 0.3, z], [V[0], 1.6, z], [V[0] + 0.4, 3.4, z + 0.4]] as P3[]).map((p) => new THREE.Vector3(...p))), [z]), inn = useMemo(() => new THREE.CatmullRomCurve3(([[-2, 2.7, z + 0.4], [-0.5, 1.6, z], [V[0] - 0.1, V[1], z], [-1.1, -1, z + 0.1], [-2.7, -1.9, z + 0.5]] as P3[]).map((p) => new THREE.Vector3(...p))), [z])
  const fall = (c: THREE.CatmullRomCurve3, bid: P3) => (i: number, t: number, o: THREE.Object3D) => {
    if (slembi(i, 7) < L.current * 1.05) { o.position.set(bid[0] + (slembi(i, 1) - 0.5) * 2.4 + 0.1 * Math.sin(t + i), bid[1] + (slembi(i, 2) - 0.5) * 1.4 + 0.1 * Math.cos(t * 1.3 + i), bid[2] + slembi(i, 3) * 0.6); return }
    const u = (slembi(i) + t * 0.12) % 1, d = 0.9 * (1 - Math.sin(Math.PI * u)); c.getPoint(u, o.position); o.position.x += (slembi(i, 1) - 0.5) * 2 * d; o.position.y += (slembi(i, 2) - 0.5) * d; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9))
  }
  return <><Agnir n={30} litur={m.inn[0]} ljos={0.8} r={0.1} f={fall(ut, A)} /><Agnir n={16} litur={m.ut![0]} ljos={0.5} r={0.13} f={fall(inn, [-2, 2.5, z + 0.4])} />
    <Merki position={[A[0], A[1] - 0.9, A[2]]} texti={m.inn[1]} flokkur="daufur" /><Merki position={[-2.3, 3.1, z]} texti={m.ut![1]} flokkur="daufur" /></>
}
/** Flutningsprótein sem hleypir efnum inn í frumuna. Lyfið notar sömu leið og efni líkamans. */
function Ferja({ m, V, L, lyf }: Hluti & { lyf: boolean }) {
  const z = V[2] + 0.36, kr = useMemo(() => new THREE.CatmullRomCurve3(([[0.3, 4.6, z + 0.9], [0.2, 3.1, z + 0.5], [V[0], 1.3, z], [V[0], V[1], z], [V[0] - 0.1, -1.2, z], [-0.5, -2.4, z + 0.5]] as P3[]).map((p) => new THREE.Vector3(...p))), [z])
  // Hver sameind bíður augnablik í vasanum áður en hún losnar inni í frumunni.
  const ferd = (i: number, n: number, t: number, o: THREE.Object3D) => { const w = (i / n + t * 0.075) % 1, u = w < 0.45 ? 0.6 * mjuk(0, 0.45, w) : w < 0.55 ? 0.6 : 0.6 + 0.4 * mjuk(0.55, 1, w), d = 1.5 * mjuk(0.3, 0, u) + 1.5 * mjuk(0.75, 1, u); kr.getPoint(u, o.position); o.position.x += (slembi(i, 1) - 0.5) * 2 * d; o.position.y += (slembi(i, 2) - 0.5) * 0.6 * d; o.rotation.set(0.3, 0, i + t * 0.8); return Math.min(1, w * 9, (1 - w) * 9) }
  return <><Agnir n={12} litur={m.inn[0]} ljos={0.5} r={0.13} f={(i, t, o) => { if (slembi(i, 6) < L.current * 0.8) return false; o.scale.setScalar(ferd(i, 12, t, o)) }} />
    <Agnir n={22} litur="#5fd0ff" ljos={0.6} f={(i, t, o) => { if (L.current < 0.05) return false; o.scale.setScalar(ferd(i, 22, t + 3, o) * L.current) }}><capsuleGeometry args={[0.085, 0.2, 8, 14]} /></Agnir>
    <Agnir n={26} litur={lyf ? '#5fd0ff' : m.inn[0]} ljos={0.5} r={0.1} f={(i, t, o) => { const inni = i % 2, k = inni ? (lyf ? 1 : 0.4) : 0.8; if (slembi(i, 7) > k) return false; o.position.set((slembi(i, 1) - 0.5) * 6.4 + 0.12 * Math.sin(t + i), inni ? -2.2 - slembi(i, 2) * 1.1 : 3 + slembi(i, 2) * 1.6, z + slembi(i, 3)); o.position.y += 0.1 * Math.cos(t * 1.3 + i) }} />
    {!lyf && <Merki position={[1.9, 3.9, z]} texti={m.inn[1]} flokkur="daufur" />}</>
}
/** Ferja sýgur boðefni úr taugamótunum aftur inn í taugaendann. Með lyfi situr það eftir úti. */
/** Upphafstímar síðustu skota. bil segir hve langt er í næsta skot, í sekúndum. */
export function useSkot(bil: () => number, n = 6) {
  const s = useRef({ t: 0, nu: 0, a: Array.from({ length: n }, () => -99), i: 0 })
  useFrame((_, dt) => { const q = s.current; q.t += Math.min(dt, 0.05); if (q.t - q.nu > bil()) { q.nu = q.t; q.i = (q.i + 1) % n; q.a[q.i] = q.t } })
  return s
}
/** GABA opnar klóríðgöng stutta stund í einu. Lyfið lætur þau opnast oftar. */
function Klorid({ m, V, L }: Hluti) {
  const z = V[2] + 0.4, s = useSkot(() => lerp(3.2, 0.95, L.current))
  return <><Agnir n={72} litur={m.inn[0]} ljos={0.55} r={0.085} f={(i, _t, o) => {
    const k = i % 6, u = (s.current.t - s.current.a[k] - slembi(i, 1) * 0.55) / 1.5; if (u < 0 || u > 1) return false
    const y = lerp(4.6, -3, u), b = mjuk(1.2, 3.4, Math.abs(y - 0.7)); o.position.set((slembi(i, 2) - 0.5) * (0.12 + 2.2 * b), y, z + b * slembi(i, 3) * 0.8 - 0.1); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9))
  }} />
    <Agnir n={26} litur={m.inn[0]} ljos={0.55} r={0.085} f={(i, t, o) => { o.position.set((slembi(i, 4) - 0.5) * 7 + 0.15 * Math.sin(t + i), 4.1 + slembi(i, 5) * 1 + 0.12 * Math.cos(t * 1.2 + i), z + (slembi(i, 6) - 0.4) * 1.4) }} />
    <Agnir n={12} litur={m.ut![0]} ljos={0.45} f={(i, t, o) => { const u = (i / 12 + t * 0.06) % 1, h = i % 2 ? 1 : -1, k = mjuk(0, 0.45, u); o.position.set(h * lerp(3 + slembi(i, 7), 1.1, k), lerp(3.9 + slembi(i, 8), 2.5, k), lerp(0.7, -1.5, mjuk(0.2, 0.5, u))); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, Math.max(0.01, (0.75 - u) * 6))) }}><icosahedronGeometry args={[0.13, 0]} /></Agnir>
    <Merki position={[1.4, 4.75, z]} texti={m.inn[1]} flokkur="daufur" /><Merki position={[2.7, 3.2, 0.4]} texti={m.ut![1]} flokkur="daufur" /></>
}
/** Göng sem opnast þegar boðefnið sest í sæti lyfsins. Með lyfinu kemst boðefnið ekki að og göngin haldast lokuð. */
function Bodgong({ m, V, L }: Hluti) {
  const x0 = m.gangur ?? 0, z = V[2] + 0.45, hv = (t: number) => (t * 0.55) % 1, opid = (t: number) => Math.max((1 - Math.min(1, L.current * 1.2)) * mjuk(0.34, 0.42, (t * 0.16) % 1) * (1 - mjuk(0.86, 0.94, (t * 0.16) % 1)), (m.halft ?? 0) * L.current * mjuk(0.1, 0.25, hv(t)) * (1 - mjuk(0.6, 0.75, hv(t))))
  return <><Agnir n={60} litur={m.inn[0]} ljos={0.6} r={0.09} f={(i, t, o) => {
    const u = (slembi(i) + t * 0.42) % 1, y = lerp(4.9, -3.6, u), b = mjuk(1.4, 3.6, Math.abs(y - 0.8)); if (slembi(i, 9) > opid(t)) return false
    o.position.set(x0 + (slembi(i, 1) - 0.5) * (0.14 + 2.6 * b), y, z + b * slembi(i, 3) * 0.7); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9))
  }} />
    <Agnir n={30} litur={m.inn[0]} ljos={0.6} r={0.09} f={(i, t, o) => { o.position.set(x0 + (slembi(i, 4) - 0.5) * 7 + 0.15 * Math.sin(t + i), 4.3 + slembi(i, 5) * 0.9 + 0.12 * Math.cos(t * 1.2 + i), z + (slembi(i, 6) - 0.4) * 1.4) }} />
    <Agnir n={12} litur={m.ut![0]} ljos={0.45} f={(i, t, o) => {
      const w = (t * 0.16) % 1, bid: P3 = [V[0] - 1.6 - slembi(i, 7) * 1.6 + 0.1 * Math.sin(t + i), V[1] + (slembi(i, 8) - 0.4) * 2 + 0.1 * Math.cos(t * 1.1 + i), z + 0.3 + slembi(i, 10) * 0.6]
      const k = i === 0 ? mjuk(0.05, 0.32, w) * (1 - mjuk(0.9, 1, w)) * (1 - 0.55 * Math.min(1, L.current * 1.2)) : 0; o.position.set(lerp(bid[0], V[0], k), lerp(bid[1], V[1], k), lerp(bid[2], z - 0.1, k)); o.rotation.set(t + i, i, 0); o.scale.setScalar(1)
    }}><icosahedronGeometry args={[0.13, 1]} /></Agnir>
    <Merki position={[x0 + 1.6, 4.95, z]} texti={m.inn[1]} flokkur="daufur" /><Merki position={[V[0] - 2.1, V[1] + 1.7, z + 0.4]} texti={m.ut![1]} flokkur="daufur" /></>
}
/** Ferja sem tekur eina natríumjón, eina kalíumjón og tvær klóríðjónir í hverri ferð. Með lyfi kemst ekkert í gegn. */
const FARMUR = ['#ffa06a', '#b98aff', '#7ee0a0', '#7ee0a0'], SAETI: P3[] = [[0, 0, 0], [0.15, 0.2, 0], [-0.16, 0.17, 0], [-0.02, 0.38, 0]]
function Samferja({ m, V, L }: Hluti) {
  const z = V[2] + 0.34, F = 5, FARM = m.farmur ?? FARMUR
  return <>{FARM.map((c, k) => <Agnir key={k} n={F} litur={c} ljos={0.5} r={k === 1 ? 0.12 : 0.1} f={(i, t, o) => {
      const u = (i / F + t * 0.085) % 1, x = (slembi(i * 4 + k, 1) - 0.5) * 4.2, y = 2.6 + slembi(i * 4 + k, 2) * 1.1, s = SAETI[k], a = mjuk(0, 0.36, u), b = mjuk(0.5, 1, u)
      if (L.current > 0.5) { const q = 0.55 * mjuk(0, 0.4, u) * (1 - mjuk(0.5, 1, u)); o.position.set(lerp(x, V[0] + s[0] * 3, q), lerp(y, 1.5 + s[1], q), z + 0.2) }
      else o.position.set(lerp(lerp(x, V[0] + s[0], a), (slembi(i * 4 + k, 3) - 0.5) * 3.6, b * b), u < 0.5 ? lerp(y, V[1] + s[1] - 0.1, a) : lerp(V[1] + s[1] - 0.1, -2.7 - slembi(i * 4 + k, 4) * 0.9, b), z)
      o.position.x += 0.04 * Math.sin(t * 1.6 + i + k); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9))
    }} />)}
    {FARM.map((c, k) => <Agnir key={k + 4} n={7} litur={c} ljos={0.5} r={k === 1 ? 0.12 : 0.1} f={(i, t, o) => { o.position.set((slembi(i * 4 + k, 5) - 0.5) * 8 + 0.2 * Math.sin(t * 0.7 + i), 2.7 + slembi(i * 4 + k, 6) * 1.6 + 0.14 * Math.cos(t + i + k), z + (slembi(i * 4 + k, 7) - 0.4) * 1.4) }} />)}
    <Merki position={[2.3, 3.7, z]} texti={m.inn[1]} flokkur="daufur" /></>
}
function Sog({ m, V, L }: Hluti) {
  const z = V[2] + 0.34
  return <><Agnir n={24} litur={m.inn[0]} ljos={0.6} r={0.095} f={(i, t, o) => {
      const u = (i / 24 + t * 0.085) % 1, x = (slembi(i, 1) - 0.5) * 4.4, y = 2.7 + slembi(i, 2) * 1.2
      if (slembi(i, 6) < L.current * 1.02) { o.position.set(x + 0.18 * Math.sin(t * 0.9 + i), y - (i % 5 ? 0 : 0.9 * mjuk(0.1, 0.3, u) * (1 - mjuk(0.4, 0.6, u))) + 0.12 * Math.cos(t * 1.2 + i), z + slembi(i, 3) * 0.8); return }
      const k = mjuk(0, 0.38, u), n = mjuk(0.5, 1, u); o.position.set(lerp(lerp(x, V[0], k), (slembi(i, 4) - 0.5) * 3, n * n), u < 0.5 ? lerp(y, V[1], k) : lerp(V[1], -3 - slembi(i, 5) * 0.8, n), z); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8))
    }} />
    <Agnir n={46} litur={m.inn[0]} ljos={0.6} r={0.095} f={(i, t, o) => { if (slembi(i, 7) > 0.12 + 0.88 * L.current) return false; o.position.set((slembi(i, 1) - 0.5) * 8 + 0.2 * Math.sin(t * 0.8 + i), 2.75 + slembi(i, 2) * 1.7 + 0.15 * Math.cos(t * 1.1 + i), z + (slembi(i, 3) - 0.4) * 1.6) }} />
    <Merki position={[2.4, 3.6, z]} texti={m.inn[1]} flokkur="daufur" /></>
}
/** Lyfið virkjar viðtakann. Þá sest G-próteinið á hann, klofnar og sendir boðið áfram inn í frumuna. */
function Gprotein({ g, m, L, T }: { g: Record<string, THREE.BufferGeometry>; m: MarkStill; L: React.RefObject<number>; T: React.RefObject<number> }) {
  const al = useRef<THREE.Group>(null), be = useRef<THREE.Group>(null), ea = useVef({ a: '#f0a94e', b: '#8f5a1e', tid: 2.4, hryf: 0.03 }), eb = useVef({ a: '#9a8ad8', b: '#4c3f8a', tid: 2.4, hryf: 0.03 }), fer = useRef(0)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, s = L.current * mjuk(1.3, 2.8, T.current), c = T.current > 3.4 ? ((T.current - 3.4) % 9) / 9 : 0, k = s * mjuk(0.05, 0.3, c) * (1 - mjuk(0.82, 1, c)); fer.current = k
    al.current?.position.set((1 - s) * 0.9 + k * 1.9, (1 - s) * -0.9 + 0.05 * Math.sin(t * 1.3), k * 0.4); be.current?.position.set((1 - s) * -0.3 - k * 0.5, (1 - s) * -1 + 0.05 * Math.cos(t * 1.1), 0)
  })
  return <><group ref={al}><mesh geometry={g.galfa} material={ea} raycast={() => null} /><Merki position={[0.9, -2.9, 1]} hlid={60} texti="G-prótein" flokkur="lina" /></group><group ref={be}><mesh geometry={g.gbeta} material={eb} raycast={() => null} /></group>
    <Agnir n={46} litur={m.inn[0]} ljos={1} f={(i, t, o) => { const u = (slembi(i) + t * 0.22) % 1; if (slembi(i, 6) > (m.deyfir ? 1 - 0.85 * L.current * mjuk(2, 3.6, T.current) : fer.current)) return false; const a = (slembi(i, 1) - 0.35) * 2.2; o.position.set(3 + Math.sin(a) * u * 2.2, -2 - Math.cos(a) * u * 2.6, 0.8 + slembi(i, 2) * 0.8); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><octahedronGeometry args={[0.1, 0]} /></Agnir></>
}
/** Tvíhliða viðtaki með tveimur kínösum undir himnunni. Hormónið dregur helmingana saman, kínasarnir virkja hvor annan og senda boð inn. */
function Nemi({ g, m, L, T, lyf }: { g: Record<string, THREE.BufferGeometry>; m: MarkStill; L: React.RefObject<number>; T: React.RefObject<number>; lyf: boolean }) {
  const h = useRef<(THREE.Group | null)[]>([]), n = useRef<(THREE.Group | null)[]>([]), ki = useRef<(THREE.Group | null)[]>([]), st = useRef<(THREE.Mesh | null)[]>([]), kv = useRef(0), [a, b] = m.litir
  const e1 = useVef({ a, b, tid: 2.4, hryf: 0.03 }), e2 = useVef({ a: '#8fb4e0', b: '#3c5a8c', tid: 2.4, hryf: 0.03 }), ei = useVef({ a: '#ffc23a', b: '#a8690c', tid: 2.4, hryf: 0.02 }), ek = useVef({ a: '#e08a5a', b: '#8a3f22', tid: 2.4, hryf: 0.03 })
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, u = lyf ? mjuk(0, 1.8, T.current) : 1 - mjuk(0, 1.2, T.current), s = L.current * mjuk(1.4, 3, T.current); kv.current = L.current * mjuk(2.8, 4.2, T.current)
    ;[-1, 1].forEach((p, i) => {
      const op = (1 - s) * 0.2 + 0.008 * Math.sin(t * 1.3 + i); h.current[i]?.rotation.set(0, 0, p * op); n.current[i]?.position.set((1 - u) * p * 2.4, (1 - u) * 1.6, (1 - u) * 2.2); if (n.current[i]) { n.current[i]!.visible = u > 0.02; n.current[i]!.scale.setScalar(Math.min(1, u * 4)) }
      const x = p * (0.45 + 5 * Math.sin(op)); st.current[i]?.position.set(x, -0.15, 0); ki.current[i]?.position.set(p * (0.98 + 4.2 * Math.sin(op)), -2.15 + 0.04 * Math.sin(t * 1.2 + i * 2), 0.1)
    })
  })
  return <>{[-1, 1].map((p, i) => <group key={p}>
      <group position={[0, 5.4, 0]}><group ref={(o) => { h.current[i] = o }}><group position={[0, -5.4, 0]}><mesh geometry={i ? g.helft : g.mark} material={i ? e2 : e1} raycast={() => null} /><group ref={(o) => { n.current[i] = o }}><mesh geometry={i ? g.ins_helft : g.ins_mark} material={ei} raycast={() => null} /></group></group></group></group>
      <mesh ref={(o) => { st.current[i] = o }} material={i ? e2 : e1} raycast={() => null}><capsuleGeometry args={[0.17, 2.1, 10, 20]} /></mesh>
      <group ref={(o) => { ki.current[i] = o }}><mesh geometry={g.kinasi} material={ek} rotation={[0, p * 1.2, 0]} raycast={() => null} /><Agnir n={3} litur="#ffe27a" ljos={0.9} f={(j, t, o) => { if (kv.current < 0.05) return false; o.position.set(-p * (0.35 + 0.2 * j), 0.45 - 0.42 * j, 0.95); o.scale.setScalar(kv.current * (1 + 0.12 * Math.sin(t * 4 + j))) }}><sphereGeometry args={[0.12, 18, 14]} /></Agnir></group>
    </group>)}
    <Agnir n={44} litur={m.inn[0]} ljos={0.9} f={(i, t, o) => { if (slembi(i, 6) > kv.current) return false; const u = (slembi(i) + t * 0.2) % 1, w = (slembi(i, 1) - 0.5) * 2.6; o.position.set(Math.sin(w) * (0.6 + u * 3), -2.7 - Math.cos(w) * u * 1.5, 0.9 + slembi(i, 2) * 0.8); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><octahedronGeometry args={[0.11, 0]} /></Agnir>
    <Merki position={[1.5, -2.1, 0.8]} hlid={60} texti={lyf ? 'Kínasar virkjast' : 'Kínasar í hvíld'} flokkur="lina" /></>
}
/** Boðefni líkamans sest í vasann og sendir boð. Með lyfi er sætið upptekið. */
function Bodefni({ m, V, L }: Hluti) {
  const z = V[2] + 0.3
  return <><Agnir n={22} litur={m.inn[0]} ljos={0.6} f={(i, t, o) => {
      const u = (slembi(i) + t * 0.09) % 1, h: P3 = [(slembi(i, 1) - 0.5) * 5, 2.5 + slembi(i, 2) * 1.1, z + slembi(i, 3)], q = mjuk(0, 0.35, u) * (1 - mjuk(0.75, 1, u)) * (i % 4 ? 0.35 : L.current > 0.5 ? 0.72 : 1)
      o.position.set(lerp(h[0], V[0], q) + 0.08 * Math.sin(t * 1.4 + i), lerp(h[1], V[1] + (L.current > 0.5 ? 0.6 : 0.05), q) + 0.08 * Math.cos(t * 1.7 + i), lerp(h[2], z, q)); o.rotation.set(0, 0, i + t * 0.5 * (1 - q))
    }}><capsuleGeometry args={[0.1, 0.32, 6, 14]} /></Agnir>
    <Agnir n={44} litur={m.ut![0]} ljos={0.9} f={(i, t, o) => { if (slembi(i, 6) < L.current * 0.94) return false; const u = (slembi(i) + t * 0.2) % 1, a = (slembi(i, 1) - 0.5) * 2.2; o.position.set(Math.sin(a) * (0.3 + u * 2.6), -1.9 - Math.cos(a) * u * 1.9, 0.5 + slembi(i, 2) * 0.8); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>
    <Merki position={[2.5, 2.05, z]} texti={m.inn[1]} flokkur="daufur" />{<Merki position={[1.9, -2.7, 0.8]} texti={m.ut![1]} flokkur="daufur" />}</>
}
/** Ójafn klumpur sem líkist próteini. */
function klumpur(r: number, fr: number) {
  const g = new THREE.IcosahedronGeometry(r, 24), p = g.attributes.position, v = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const k = 1 + 0.16 * Math.sin(v.x * 4.1 + fr) * Math.cos(v.y * 3.7 - fr) + 0.09 * Math.sin(v.z * 8 + v.x * 6 + fr * 2) + 0.045 * Math.sin(v.y * 17 + v.z * 13); p.setXYZ(i, v.x * r * k * 1.1, v.y * r * k * 0.92, v.z * r * k * 0.8) }
  g.computeVertexNormals(); return g
}
const DNA = (u: number, o: THREE.Vector3) => { o.set(-8 + u * 16, -3.35 + 0.12 * Math.sin(u * 9), -0.2) }
/** Viðtakinn situr á DNA í kjarnanum. Hormónið losar bælinn, virkjandi prótein tekur við og genið er lesið. */
function Kjarnavidtaki({ L, T, m, lyf }: { L: React.RefObject<number>; T: React.RefObject<number>; m: MarkStill; lyf: boolean }) {
  const dn = useRef<THREE.Group>(null), ba = useRef<THREE.Group>(null), vi = useRef<THREE.Group>(null), gb = useMemo(() => klumpur(1.05, 1), []), gv = useMemo(() => klumpur(1.15, 4.2), []), gd = useMemo(() => klumpur(0.62, 2.6), []), eb = useVef({ a: '#b0688f', b: '#5c2a52', tid: 2.6, hryf: 0.03 }), ev = useVef({ a: '#4fb58a', b: '#1f5e4c', tid: 2.6, hryf: 0.03 }), ed = useVef({ a: m.litir[0], b: m.litir[1], tid: 2.6, hryf: 0.03 }), les = useRef(0)
  const rna = useMemo(() => new THREE.CatmullRomCurve3(([[1.9, -3.2, 0.5], [2.5, -2.5, 1.1], [3.3, -2.3, 1.3], [4, -1.5, 1.2], [4.1, -0.5, 1], [4.8, 0.5, 0.9], [4.6, 1.8, 0.7]] as P3[]).map((p) => new THREE.Vector3(...p))), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, b = L.current * mjuk(1.2, 2.6, T.current), v = L.current * mjuk(2.4, 4, T.current); les.current = L.current * mjuk(3.8, 5, T.current); if (dn.current) dn.current.position.y = m.fylgd ? -1.15 * (1 - L.current * mjuk(1.8, 3, T.current)) : 0
    ba.current?.position.set(2.15 + b * 1.6, -1.35 + b * 5.2 + 0.05 * Math.sin(t * 1.2), 0.1 + b * 0.4); ba.current?.scale.setScalar(Math.max(0.001, 1 - mjuk(0.55, 1, b)))
    vi.current?.position.set(2.2 + (1 - v) * 4.2, -1.3 + (1 - v) * 1.6 + 0.05 * Math.cos(t * 1.1), 0.1); vi.current?.scale.setScalar(Math.max(0.001, mjuk(0, 0.3, v)))
  })
  return <>{lyf ? <Merki position={[2.9, -0.75, 0.9]} hlid={50} texti="Prótein sem virkja genið" flokkur="lina" /> : <Merki position={[2.8, -0.85, 0.9]} hlid={50} texti={m.fylgd ? 'Fylgiprótein' : 'Bælir'} flokkur="lina" />}
    <group ref={dn}><Merki position={[-2.4, -2.75, 0.4]} texti="DNA" flokkur="daufur" /><Helix f={DNA} n={190} snun={62} r={0.34} k={0.085} /></group>
    <mesh geometry={gd} material={ed} position={[-0.15, -2.7, 0]} raycast={() => null} />
    <group ref={ba}><mesh geometry={gb} material={eb} raycast={() => null} /></group><group ref={vi}><mesh geometry={gv} material={ev} raycast={() => null} /></group>
    <Agnir n={64} litur={m.inn[0]} ljos={0.22} f={(i, t, o) => { const u = (i / 64 + t * 0.035) % 1; if (u > les.current * 1.02) return false; rna.getPoint(u, o.position); o.position.x += 0.07 * Math.sin(u * 26 + t); o.position.z += 0.07 * Math.cos(u * 22 + t); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 8)) }}><sphereGeometry args={[0.095, 12, 10]} /></Agnir></>
}
/** Sykursteraviðtakinn bíður í umfryminu. Með lyfi fer hann inn um kjarnagat og þaggar niður í bólgugeni. Viðtakinn er kyrr á myndinni og kjarninn kemur til hans. */
function Steravidtaki({ T, m, lyf }: { T: React.RefObject<number>; m: MarkStill; lyf: boolean }) {
  const kj = useRef<THREE.Group>(null), hv = useRef<THREE.Group>(null), em = useVef({ a: '#8f74c4', b: '#46307c', tid: 2.2, hryf: 0.03, gljai: 0.4 }), eg = useVef({ a: '#c9a2e6', b: '#6a4a9a', tid: 3, hryf: 0.03 }), eh = useVef({ a: '#f07a5a', b: '#8e2f24', tid: 2.6, hryf: 0.03 }), gh = useMemo(() => klumpur(0.8, 2.1), []), tek = useRef(0), st = useRef(0), hj = useRef<THREE.Group>(null), litur = useMemo(() => eh.color.clone(), [eh]), U = useMemo(() => new THREE.Vector3(), [])
  const hjupur = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-9, -2.6); s.lineTo(9, -2.6); s.lineTo(9, 4.4); s.lineTo(-9, 4.4); s.closePath(); for (const [x, y, r] of [[0.1, 0, 2.35], [-5.4, 0.9, 1.15], [5.6, 0.7, 1.15]]) { const p = new THREE.Path(); p.absarc(x, y, r, 0, Math.PI * 2, true); s.holes.push(p) } const g = new THREE.ExtrudeGeometry(s, { depth: 0.26, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 4, curveSegments: 48 }); g.rotateX(-Math.PI / 2); return g }, [])
  const rna = useMemo(() => new THREE.CatmullRomCurve3(([[2, -5.4, 0.3], [2.6, -4.7, 0.8], [2, -3.8, 1], [1.5, -2.9, 0.8], [2.4, -1.9, 0.9], [3.1, -0.9, 1], [2.9, 0.4, 1.1], [3.7, 1.6, 1]] as P3[]).map((p) => new THREE.Vector3(...p))), [])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime, mark = lyf && T.current > 1.7 ? 1 : 0; st.current += (mark - st.current) * Math.min(1, Math.min(dt, 0.05) * 1.5)
    if (kj.current) kj.current.position.y = lerp(0, 3.4, mjuk(0, 1, st.current)); tek.current = mjuk(0.72, 0.98, st.current)
    if (hv.current) { hv.current.position.set(0.95, -5.02 + 0.04 * Math.sin(t * 1.4), 0.1); hv.current.scale.setScalar(1 - 0.12 * tek.current) } eh.color.copy(litur).multiplyScalar(1 - 0.5 * tek.current); if (hj.current) hj.current.position.y = -2.55 + lerp(0, 2.55, mjuk(0, 1, st.current))
  })
  return <group ref={kj}>
    <group ref={hj} rotation={[0.2, 0, 0]} position={[0, -2.55, 0]}><mesh geometry={hjupur} material={em} raycast={() => null} />
      {[[0.1, 0, 2.35], [-5.4, 0.9, 1.15], [5.6, 0.7, 1.15]].map(([x, z, r], k) => <Agnir key={k} n={8} litur="#c9a2e6" ljos={0.1} f={(i, _t, o) => { const a = (i / 8) * 6.283 + 0.2; o.position.set(x + Math.cos(a) * r, 0.14, -z + Math.sin(a) * r); o.scale.set(1, 0.8, 1) }}><sphereGeometry args={[r * 0.17, 24, 16]} /></Agnir>)}<Merki position={[-3.4, 0.5, -0.6]} texti="Kjarnahjúpur" flokkur="daufur" /></group>
    <group position={[0, -2.35, 0]}><Helix f={DNA} n={190} snun={62} r={0.34} k={0.085} /></group>
    <group ref={hv}><mesh geometry={gh} material={eh} raycast={() => null} /></group>
    <Agnir n={58} litur={m.inn[0]} ljos={0.35} f={(i, t, o) => { if (slembi(Math.floor(i / 6), 5) < tek.current * 0.95) return false; const u = (i / 58 + t * 0.045) % 1; rna.getPoint(u, U); o.position.set(U.x + 0.07 * Math.sin(u * 26 + t), U.y, U.z + 0.07 * Math.cos(u * 22 + t)); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 8)) }}><sphereGeometry args={[0.095, 12, 10]} /></Agnir>
    <Merki position={[-2.4, -5.1, 0.4]} texti="DNA" flokkur="daufur" /><Merki position={[1.7, -5, 0.7]} hlid={60} texti={lyf ? 'NF-κB, þaggað niður' : 'NF-κB kveikir á bólgugeni'} flokkur="lina" />
    {!lyf && <Merki position={[3.6, 1.1, 1.1]} texti={m.inn[1]} flokkur="daufur" />}
  </group>
}
/** Ensím veirunnar heldur um enda veiru-DNA og límir þá í DNA frumunnar. Með lyfi kemst DNA frumunnar ekki að. */
function Innlimun({ g, m, V, L, lyf }: Hluti & { g: Record<string, THREE.BufferGeometry>; lyf: boolean }) {
  const e = useVef({ a: m.inn[0], b: '#5a2a10', tid: 2, hryf: 0.02, gljai: 0.5 }), t = useRef(0)
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05) })
  // Án lyfs leggst DNA frumunnar að hvarfstöðinni. Með lyfi hrekkur það frá aftur og aftur.
  const f = (u: number, o: THREE.Vector3) => { const w = 0.5 + 0.5 * Math.sin(t.current * 0.9), fj = lerp(0.1, 0.95 + 0.5 * w, L.current), b = 1 - 0.75 * Math.exp(-(((u - 0.5) / 0.22) ** 2)); o.set(V[0] + 0.15 + fj * 0.75 + b * 0.75, V[1] + lerp(3.6, -3.6, u), V[2] + 0.55 + fj * 0.6 + b * 0.5) }
  return <>
    {g.dna && <mesh geometry={g.dna} material={e} raycast={() => null} />}
    <Helix f={f} n={74} snun={34} r={0.26} k={0.075} litir={[m.ut![0], '#b4d6ff']} />
    <Agnir n={18} litur="#ffe27a" ljos={1} r={0.05} f={(i, T, o) => { const u = (slembi(i, 570) + T * 0.7) % 1, a = slembi(i, 571) * 6.283, k = 1 - L.current; if (k < 0.1) return false; o.position.set(V[0] + 0.2 + Math.cos(a) * u * 0.6, V[1] + Math.sin(a) * u * 0.6, V[2] + 0.75); o.scale.setScalar(Math.sin(Math.PI * u) * k) }} />
    <Merki position={[V[0] + (lyf ? 1.85 : 0.95), V[1] - 2, V[2] + 0.9]} hlid={90} texti={m.ut![1]} flokkur="lina" />
    <Merki position={[-1.3, V[1] + 0.35, V[2] + 0.5]} hlid={-90} texti={m.inn[1]} flokkur="lina" />
    {!lyf && <Merki position={[V[0] + 0.25, V[1], V[2] + 0.8]} hlid={80} texti="Hér límist DNA saman" flokkur="lina fremst" />}
  </>
}

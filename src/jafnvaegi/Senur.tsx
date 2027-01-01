import { useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { LIFFAERI } from '../liffaerin/gogn'
import { Eitt, useLikan } from '../liffaerin/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Nofn } from '../svid/Nofn'
import type { Atvik, Skref, Straumteg, Syra } from './gogn'

type P3 = [number, number, number]
const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches), V = (p: P3) => new THREE.Vector3(...p), L = (id: string) => LIFFAERI.find((x) => x.id === id)!
export const LITIR: Record<Straumteg, string> = { taug: '#ffd84a', hormon: '#d884ff', vatn: '#5ab8ff', blod: '#ff4a4a', loft: '#b4c4d4' }
/** Æskileg gildi líkamans. Senan eltir þau mjúklega. */
export interface Lif { puls: number; ond: number; thr: number; vod: number; mag: number }
export const HVILD: Lif = { puls: 1, ond: 1, thr: 0.5, vod: 0, mag: 0 }

/* ---------- Líkaminn með öllum kerfum ---------- */
const SYNA = ['heili', 'undirstuka', 'heiladingull', 'lungu', 'thind', 'lifur', 'magi', 'gallbladra', 'bris', 'skeifugorn', 'asgorn', 'nyrnahettur', 'nyru', 'thvagbladra', 'beinmergur']
const PUNKTAR: Record<string, P3> = { laeri: [0.95, -2.8, 0.3], laeriV: [-0.95, -2.8, 0.3], armur: [2.05, 2.7, 0.1], munnur: [0, 6.55, 0.95], vodvar: [-1, -2.5, 0.6] }
const HEITI: Record<string, string> = { vodvar: 'Vöðvar', laeri: 'Sár' }
function Straumur({ a, b, teg, i }: { a: P3; b: P3; teg: Straumteg; i: number }) {
  const q = useMemo(() => { const p = V(a), r = V(b), m = p.clone().lerp(r, 0.5), d = p.distanceTo(r); m.x += (i % 2 ? -1 : 1) * Math.min(0.9, d * 0.22); m.z += 0.55 + d * 0.06; return new THREE.QuadraticBezierCurve3(p, m, r) }, [])
  const t = useMemo(() => new THREE.TubeGeometry(q, 60, 0.02, 8), [q]), N = 12
  return <><mesh geometry={t} renderOrder={8} raycast={() => null}><meshBasicMaterial color={LITIR[teg]} transparent opacity={0.4} depthWrite={false} /></mesh>
    <Agnir n={N} litur={LITIR[teg]} ljos={teg === 'blod' || teg === 'loft' ? 0.7 : 1.7} r={0.075} f={(k, s, o) => { const u = (k / N + s * (teg === 'taug' ? 0.75 : 0.3)) % 1; q.getPoint(u, o.position); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8) * mjuk(0, 0.7, s)) }} /></>
}
export function KerfaSena({ lif, lysa, straumar, nofn }: { lif: () => Lif; lysa: string[]; straumar?: Skref['str']; nofn: boolean }) {
  const m = useLikan(), S = useRef<Lif>({ ...HVILD }), hj = useRef<THREE.Group>(null), lu = useRef<THREE.Group>(null), mg = useRef<THREE.Group>(null), fa = useRef(0), fo = useRef(0), ref = useRef(lif); ref.current = lif
  const hud = useMemo(() => glerefni('#a98ac8', 0.55), []), vod = useMemo(() => glerefni('#ff6a5a', 0), []), aed = useMemo(() => glerefni('#ff4a42', 0.5), []), bla = useMemo(() => glerefni('#4a80ff', 0.28), [])
  const mid = useMemo(() => Object.fromEntries([...SYNA, 'hjarta'].map((id) => [id, V(L(id).p ?? (m.kassi[id].getCenter(new THREE.Vector3()).toArray() as P3))])), [m])
  const P = (id: string): P3 => PUNKTAR[id] ?? (mid[id].toArray() as P3)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = Math.min(1, dt * 1.8), s = S.current, M = ref.current()
    for (const x of Object.keys(s) as (keyof Lif)[]) s[x] += (M[x] - s[x]) * k
    fa.current = (fa.current + dt * s.puls * 1.15) % 1; fo.current = (fo.current + dt * s.ond * 0.25) % 1
    const b = Math.exp(-(((fa.current - 0.15) / 0.08) ** 2)), o = Math.sin(fo.current * 6.283), g = Math.sin(fo.current * 12.566)
    hj.current?.scale.setScalar(1 - 0.1 * b); lu.current?.scale.set(1 + 0.05 * o, 1 + 0.035 * o, 1 + 0.07 * o); mg.current?.scale.set(1 + 0.05 * s.mag * g, 1 - 0.05 * s.mag * g, 1)
    aed.uniforms.s.value = 0.16 + s.thr * 0.75 + 0.22 * b * (0.4 + s.thr); vod.uniforms.s.value = s.vod * (0.85 + 0.25 * b)
  })
  const um = (id: string, r: RefObject<THREE.Group | null>, birta: number) => { const c = mid[id]; return <group key={id} position={c}><group ref={r}><group position={c.clone().negate()}><Eitt l={L(id)} g={m.g} birta={birta} valid={lysa.includes(id)} /></group></group></group> }
  const inni = lysa.includes('undirstuka') || lysa.includes('heiladingull')
  return <group>
    <mesh geometry={m.g['likami/hud']} material={hud} renderOrder={6} raycast={() => null} /><mesh geometry={m.g['vefir/vodvar']} material={vod} renderOrder={5} raycast={() => null} />
    <mesh geometry={m.g['aedar/slagaedar']} material={aed} renderOrder={4} raycast={() => null} /><mesh geometry={m.g['aedar/blaaedar']} material={bla} renderOrder={4} raycast={() => null} />
    {um('hjarta', hj, 1)}{um('lungu', lu, lysa.includes('lungu') ? 0.62 : 0.14)}{um('magi', mg, lysa.includes('magi') ? 1 : 0.12)}
    {SYNA.filter((x) => x !== 'lungu' && x !== 'magi').map((id) => <Eitt key={id} l={L(id)} g={m.g} birta={lysa.includes(id) ? (id === 'heili' && inni ? 0.3 : id === 'beinmergur' ? 0.8 : 1) : id === 'heili' ? 0.3 : id === 'beinmergur' ? 0 : 0.12} valid={lysa.includes(id)} />)}
    {straumar?.map(([a, b, t], i) => <Straumur key={`${a}${b}${t}`} a={P(a)} b={P(b)} teg={t} i={i} />)}
    {lysa.includes('laeri') && <Agnir n={26} litur="#c8202a" ljos={0.4} r={0.06} f={(i, t, o) => { const u = (slembi(i) + t * 0.5) % 1; o.position.set(PUNKTAR.laeri[0] + 0.45 + u * 0.7, PUNKTAR.laeri[1] + (slembi(i, 1) - 0.5) * 0.12 - u * u * 1.4, 0.75 + (slembi(i, 2) - 0.5) * 0.15); o.scale.setScalar((1 - u) * (1 - mjuk(1, 6, t) * 0.85)) }} />}
    {nofn && <Nofn key={lysa.join()} listi={lysa.map((id) => ({ id, p: P(id), texti: HEITI[id] ?? L(id).n }))} jadar={MJO ? 14 : 60} />}
  </group>
}

/* ---------- Blóðþrýstingur ---------- */
export const BTH = { a: 'ekkert' as Atvik, t: 99, V: 1, n: 0, h: 0, p: 1, hr: 75, r: 1, taug: true, horm: true, saga: [] as number[], s: 0 }
export const nullaBth = (a: Atvik = 'ekkert') => Object.assign(BTH, { a, t: a === 'ekkert' ? 99 : 0, V: 1, n: 0, h: 0, p: 1, hr: 75, r: 1, saga: [] })
export const ofBth = () => ({ slag: Math.round(110 * BTH.p), than: Math.round(70 * BTH.p * (1 + 0.35 * (BTH.r - 1))) })
/** P = útfall × viðnám. Taugarnar svara á sekúndum, hormónin hægt. Tíminn er þjappaður. */
function skrefBth(dt: number) {
  const B = BTH, c = THREE.MathUtils.clamp; B.t += dt
  if (B.a === 'blaeding' && B.t < 2.2) B.V -= dt * 0.14
  if (B.a === 'salt' && B.t < 3) B.V += dt * 0.075
  const ut = B.a === 'standa' ? 0.3 * mjuk(0, 0.6, B.t) * (1 - 0.6 * mjuk(5, 11, B.t)) : 0
  B.n += ((B.taug ? Math.tanh(4.2 * (1 - B.p)) : 0) - B.n) * Math.min(1, dt / 1.1)
  B.h += ((B.horm ? c((1 - B.V) * 4.5, -1, 1) : 0) - B.h) * Math.min(1, dt / 3.5)
  B.V += B.h * dt * 0.02
  B.hr = 75 * (1 + (B.n > 0 ? 0.75 : 0.45) * B.n); B.r = 1 + 0.35 * B.n + 0.12 * B.h
  const m = (B.hr / 75) * c(1 + 1.7 * (B.V - 1) - ut, 0.25, 1.7) * B.r
  B.p += (m - B.p) * Math.min(1, dt / 0.45)
  B.s += dt; if (B.s > 0.1) { B.s = 0; B.saga.push(110 * B.p); if (B.saga.length > 190) B.saga.shift() }
}
export const bthSkref = () => { const B = BTH; if (B.t > 40) return -1; if (B.a === 'standa') return B.t < 1.4 ? 0 : B.t < 3 ? 1 : B.t < 12 ? 2 : -1; return B.t < 2 ? 0 : B.t < 6 ? 1 : B.t < 11 ? 2 : 3 }
export function BthSena({ a, skref, taug, horm, nofn }: { a: Atvik; skref: number; taug: boolean; horm: boolean; nofn: boolean }) {
  useFrame((_, dt) => skrefBth(Math.min(dt, 0.05)))
  const lif = () => ({ puls: BTH.hr / 75, ond: 1, thr: THREE.MathUtils.clamp((BTH.p - 0.55) * 1.1, 0, 1), vod: 0, mag: 0 })
  const T = a !== 'ekkert' && skref >= 0 && taug && (a === 'standa' || skref < 2), H = horm && a !== 'standa' && a !== 'ekkert' && skref >= 2, st: NonNullable<Skref['str']> = []
  const lysa = ['hjarta']
  if (T) { st.push(['hjarta', 'heili', 'taug']); lysa.push('heili'); if (skref > 0) st.push(['heili', 'hjarta', 'taug']) }
  if (H && a === 'blaeding') { lysa.push('nyru', 'nyrnahettur'); st.push(['nyru', 'nyrnahettur', 'hormon']); if (skref > 2) { lysa.push('heiladingull'); st.push(['nyrnahettur', 'nyru', 'hormon'], ['heiladingull', 'nyru', 'hormon'], ['nyru', 'hjarta', 'vatn']) } }
  if (H && a === 'salt') { lysa.push('nyru'); st.push(['hjarta', 'nyru', 'hormon']); if (skref > 2) { lysa.push('thvagbladra'); st.push(['nyru', 'thvagbladra', 'vatn']) } }
  return <><KerfaSena lif={lif} lysa={lysa} straumar={st} nofn={nofn} /><Aedarbutur /></>
}
/** Slagæðlingur í stækkun. Víddin fylgir viðnáminu og fjöldi blóðkorna blóðmagninu. */
function Aedarbutur() {
  const g = useMemo(() => glerefni('#ff7a6a', 1.1), []), ve = useMemo(() => glerefni('#ff3a4a', 0.9), []), a = useRef<THREE.Mesh>(null), b = useRef<THREE.Mesh>(null), v = useRef(1), fl = useRef(0), N = 46
  useFrame((_, dt) => { v.current += (THREE.MathUtils.clamp(1 - (BTH.r - 1) * 1.6, 0.42, 1.4) - v.current) * Math.min(1, dt * 4); fl.current += Math.min(dt, 0.05) * (0.12 + 0.16 * BTH.p); a.current?.scale.set(v.current * 0.62, 1, v.current * 0.62); b.current?.scale.set(0.95 + (v.current - 1) * 0.35, 1, 0.95 + (v.current - 1) * 0.35) })
  return <group position={MJO ? [2.5, 2.2, 1] : [4.5, 3, 0]} rotation={[0, 0, -0.16]} scale={MJO ? 0.62 : 1}>
    <mesh ref={b} material={ve} renderOrder={5}><cylinderGeometry args={[1, 1, 4.6, 48, 1, true]} /></mesh><mesh ref={a} material={g} renderOrder={6}><cylinderGeometry args={[1, 1, 4.6, 48, 1, true]} /></mesh>
    <Agnir n={N} litur="#d02a30" ljos={0.25} f={(i, t, o) => { if (slembi(i, 6) > (BTH.V - 0.45) * 1.05) return false; const u = (i / N + fl.current * (0.85 + 0.3 * slembi(i, 3))) % 1, q = slembi(i, 1) * 6.283, r = Math.sqrt(slembi(i, 2)) * 0.44 * v.current; o.position.set(Math.cos(q) * r, (u - 0.5) * 4.4, Math.sin(q) * r); o.rotation.set(t + i, i, t * 0.5); const s = 0.17 * Math.min(1, u * 9, (1 - u) * 9); o.scale.set(s, s * 0.42, s) }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
    <Merki position={[0, 2.75, 0]} texti="Slagæðlingur" />
  </group>
}

/* ---------- Sýrustig ---------- */
export const SY = { a: 'edl' as Syra, t: 0, co2: 40, hco3: 24, vent: 1, ph: 7.4, lungu: true, nyru: true, sprakk: false, saga: [] as number[], s: 0 }
export const nullaSyra = (a: Syra) => Object.assign(SY, { a, t: 0, sprakk: false }, a === 'edl' ? {} : { co2: 40, hco3: 24, vent: 1, ph: 7.4, saga: [] })
/** Henderson–Hasselbalch með einfaldri stýringu öndunar og nýrna. Tíminn er þjappaður. */
function skrefSyra(dt: number) {
  const S = SY, c = THREE.MathUtils.clamp; S.t += dt
  const met = S.a === 'hlaup' ? 2.2 : 1, stjorn = S.lungu ? 1 + 20 * (7.4 - S.ph) : 1
  let v = c(stjorn, 0.78, S.a === 'hlaup' ? 2.6 : 1.7)
  if (S.a === 'halda') { if (S.co2 > 53) S.sprakk = true; v = S.sprakk ? (S.co2 > 40.4 ? 2.1 : 1) : 0 }
  if (S.a === 'ofondun') v = 1.7
  S.vent += (v - S.vent) * Math.min(1, dt / 0.5)
  S.co2 += 7 * (met - (S.vent * S.co2) / 40) * dt
  const mark = S.a === 'uppkost' ? (S.nyru && S.t > 5 ? 29 : 36) : S.a === 'keton' ? (S.nyru && S.t > 5 ? 10 : 8) : 24
  S.hco3 += (mark - S.hco3) * Math.min(1, dt / (S.a === 'edl' ? 1.2 : S.t > 5 ? 7 : 2.2))
  S.ph = 6.1 + Math.log10(S.hco3 / (0.03 * S.co2))
  S.s += dt; if (S.s > 0.1) { S.s = 0; S.saga.push(S.ph); if (S.saga.length > 190) S.saga.shift() }
}
const HR = 1.35, XM = 5, LIT = { co2: '#c8d2dc', h: '#ffe04a', bik: '#36d6c0' }
export function SyruSena() {
  const m = useLikan(), gl = useMemo(() => glerefni('#ff6a72', 0.75), []), lu = useRef<THREE.Group>(null), ny = useRef<THREE.Group>(null), fo = useRef(0), jafn = useRef(0)
  const cL = useMemo(() => m.kassi.lungu.getCenter(new THREE.Vector3()).negate(), [m]), cN = useMemo(() => m.kassi.nyru.getCenter(new THREE.Vector3()).negate(), [m])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); skrefSyra(dt); fo.current += dt * SY.vent * 1.9; const s = 0.05 * Math.sin(fo.current) * Math.min(1, SY.vent)
    lu.current?.scale.set(1.45 * (1 + s), 1.45 * (1 + s * 0.6), 1.45 * (1 + s)); ny.current?.scale.setScalar(1.7 + 0.03 * Math.sin(fo.current * 0.7))
    jafn.current += (THREE.MathUtils.clamp((7.4 - SY.ph) * 9 + (SY.co2 - 40) / 14, -1, 1) - jafn.current) * dt * 2
  })
  const Hj = () => 10 ** (7.4 - SY.ph)
  const korn = (i: number, k: number, t: number, o: THREE.Object3D, x0: number, x1: number) => { const u = (slembi(i, k) + t * 0.03 * (0.6 + slembi(i, k + 1))) % 1, q = slembi(i, k + 2) * 6.283 + t * 0.2, r = Math.sqrt(slembi(i, k + 3)) * (HR - 0.28); o.position.set(x0 + (x1 - x0) * u, Math.sin(q) * r, Math.cos(q) * r); return Math.min(1, u * 9, (1 - u) * 9) }
  // Hvert spor hvarfast frá vinstri til hægri eða öfugt eftir því hvert jafnan leitar.
  const NR = 12, spor = (i: number, t: number) => { const h = slembi(i, 20) < (jafn.current + 1) / 2 ? 1 : -1, u = (i / NR + t * 0.13) % 1; return { u: h > 0 ? u : 1 - u, y: (slembi(i, 21) - 0.5) * 1.5, z: 0.35 + slembi(i, 22) * 0.6, s: Math.min(1, u * 7, (1 - u) * 7) } }
  const saman = (u: number) => mjuk(0.28, 0.44, u), sundur = (u: number) => mjuk(0.56, 0.72, u)
  return <group position={MJO ? [0, 0.6, 0] : [0.9, 0.1, 0]} scale={MJO ? 0.5 : 1}>
    <mesh rotation={[0, 0, Math.PI / 2]} material={gl} renderOrder={6}><cylinderGeometry args={[HR, HR, XM * 2, 64, 1, true]} /></mesh>
    <group position={[-2.3, 3.55, -0.4]}><group ref={lu}><group position={cL}><Eitt l={L('lungu')} g={m.g} birta={0.8} valid={false} /></group></group></group>
    <group position={[2.6, -2.9, -0.3]}><group ref={ny}><group position={cN}><Eitt l={L('nyru')} g={m.g} birta={1} valid={false} /></group></group></group>
    <Agnir n={60} litur={LIT.co2} ljos={0.12} f={(i, t, o) => { if (i / 60 > (SY.co2 / 40) * 0.42) return false; const s = korn(i, 1, t, o, -XM + 0.2, -0.9); o.rotation.set(t * 0.6 + i, i, t * 0.4); o.scale.setScalar(s) }}><capsuleGeometry args={[0.09, 0.2, 8, 14]} /></Agnir>
    <Agnir n={60} litur={LIT.bik} ljos={0.3} r={0.14} f={(i, t, o) => { if (i / 60 > (SY.hco3 / 24) * 0.42) return false; o.scale.setScalar(korn(i, 6, t, o, 0.9, XM - 0.2)) }} />
    <Agnir n={60} litur={LIT.h} ljos={1.5} r={0.085} f={(i, t, o) => { if (i / 60 > Hj() * 0.3) return false; o.scale.setScalar(korn(i, 11, t * 2, o, 0.9, XM - 0.2)) }} />
    <Agnir n={NR} litur={LIT.co2} ljos={0.12} f={(i, t, o) => { const q = spor(i, t), k = saman(q.u); if (sundur(q.u) > 0.9) return false; o.position.set(-3.4 + q.u * 6.8, q.y + 0.2 * (1 - k), q.z); o.rotation.z = t + i; o.scale.setScalar(q.s * (1 - sundur(q.u))) }}><capsuleGeometry args={[0.09, 0.2, 8, 14]} /></Agnir>
    <Agnir n={NR} litur="#5ab0ff" ljos={0.35} r={0.1} f={(i, t, o) => { const q = spor(i, t), k = saman(q.u); if (sundur(q.u) > 0.9) return false; o.position.set(-3.4 + q.u * 6.8, q.y - 0.32 * (1 - k) - 0.12 * k, q.z); o.scale.setScalar(q.s * (1 - sundur(q.u))) }} />
    <Agnir n={NR} litur={LIT.bik} ljos={0.3} r={0.14} f={(i, t, o) => { const q = spor(i, t), k = sundur(q.u); if (k < 0.1) return false; o.position.set(-3.4 + q.u * 6.8, q.y - 0.3 * k, q.z); o.scale.setScalar(q.s * k) }} />
    <Agnir n={NR} litur={LIT.h} ljos={1.5} r={0.085} f={(i, t, o) => { const q = spor(i, t), k = sundur(q.u); if (k < 0.1) return false; o.position.set(-3.4 + q.u * 6.8 + 0.2 * k, q.y + 0.34 * k, q.z); o.scale.setScalar(q.s * k) }} />
    <Agnir n={40} litur={LIT.co2} ljos={0.25} f={(i, t, o) => { if (slembi(i, 30) > (SY.vent * SY.co2) / 40 / 2.4) return false; const u = (slembi(i, 31) + t * 0.22) % 1; o.position.set(-2.3 + (slembi(i, 32) - 0.5) * 1.6 * (1 - u * 0.8), 1 + u * 5.6, 0.7 + slembi(i, 33) * 0.4); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }}><capsuleGeometry args={[0.075, 0.16, 8, 12]} /></Agnir>
    <Agnir n={30} litur={LIT.h} ljos={1.5} r={0.085} f={(i, t, o) => { if (!SY.nyru || slembi(i, 40) > THREE.MathUtils.clamp(0.28 + (7.4 - SY.ph) * 3 + (SY.a === 'keton' ? 0.4 : 0), 0, 1)) return false; const u = (slembi(i, 41) + t * 0.14) % 1; o.position.set(2.6 + (slembi(i, 42) - 0.5) * 2.2, -0.9 - u * 3.6, 0.6); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Merki position={[-3.6, -1.75, 0]} texti="CO₂ + H₂O" /><Merki position={[0, -1.75, 0]} texti="H₂CO₃" /><Merki position={[3.6, 1.75, 0]} texti="H⁺ + HCO₃⁻" />
    <Merki position={[-1.2, 4.6, 0.3]} hlid={70} texti={MJO ? 'Lungun' : 'Lungun losa CO₂'} flokkur="lina" /><Merki position={[1.7, -2.6, 0.3]} hlid={-60} texti={MJO ? 'Nýrun' : 'Nýrun losa H⁺'} flokkur="lina" />
  </group>
}

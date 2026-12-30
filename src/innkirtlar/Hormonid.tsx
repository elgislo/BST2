import { Suspense, useMemo, useState } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, ror, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, type P3 } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { frumusnid, SKURD, SNIDMID as M, ut } from '../utkirtlar/frumur'
import { MJO } from './Likon'

export const JOD = '#b48aff'
const NA = '#ffd24a', K = '#ff8a5a', TG = '#7fd4b8', HRING = '#f4e6c8', LOK = '#ff4a6a', Z = SKURD + 0.12
type Skref = 0 | 1 | 2 | 3 | 4 | 5 | 6
type Lokun = 'opid' | 'dæla' | 'ptu'
const SKREF: { t: string; h: string; x: string; b: string }[] = [
  { t: 'Joð inn', h: 'Joð er dregið inn úr blóðinu', x: 'Ferja á botni frumunnar tekur eina joðjón og tvær natríumjónir. Saltdælan heldur ferjunni gangandi. Kirtillinn nær um 30 sinnum meira joði í sig en er í blóðinu.', b: 'Gu 908' },
  { t: 'Í holið', h: 'Pendrín hleypir joðinu í gegn', x: 'Joðið fer þvert yfir frumuna og út í holið. Pendrín er ferja sem skiptir því út fyrir klóríð.', b: 'Gu 908' },
  { t: 'Próteinið', h: 'Fruman býr til þýróglóbúlín', x: 'Frymisnet og Golgi búa til stórt prótein og losa það í holið. Í því eru um 70 týrósín, amínósýran sem hormónin verða til úr.', b: 'Gu 908' },
  { t: 'Joðbinding', h: 'Joð sest á próteinið', x: 'Peroxíðasi við holið hleður joðið með hjálp vetnisperoxíðs. Þá binst það týrósíni. Eitt joð gerir MIT og tvö gera DIT.', b: 'Gu 908, 909' },
  { t: 'Pörun', h: 'Tvö týrósín verða að einu hormóni', x: 'DIT og DIT verða T4 með fjórum joðum. MIT og DIT verða T3 með þremur. Hormónin sitja áfram föst á próteininu.', b: 'Gu 909' },
  { t: 'Upptaka', h: 'Fruman gleypir dropa af colloidi', x: 'Totur teygja sig út í holið og loka utan um dropa. Leysikorn renna saman við þá og klippa hormónin laus.', b: 'Gu 909' },
  { t: 'Út í blóð', h: 'T4 og T3 fara út í blóðið', x: 'Um 93% af því sem losnar er T4 og 7% T3. Þrír fjórðu af joðuðu týrósínunum urðu aldrei hormón. Joðið af þeim er notað aftur.', b: 'Gu 909' },
]
/** Tveir sexhringir hlið við hlið eins og í T3 og T4. */
const hringur = (x = 0, r = 0.13) => new THREE.TorusGeometry(r, 0.032, 10, 6).rotateZ(Math.PI / 6).translate(x, 0, 0)
export const hormonhringir = () => mergeGeometries([hringur(-0.17), hringur(0.17), new THREE.SphereGeometry(0.04, 10, 8)])!
/** Joðin utan á hringjunum, fjögur á T4 og þrjú á T3. */
export const hormonjod = (n: 3 | 4) => mergeGeometries([[-0.2, 0.2], [-0.2, -0.2], [0.2, 0.2], [0.2, -0.2]].slice(0, n).map(([x, y]) => new THREE.SphereGeometry(0.075, 14, 10).translate(x, y, 0)))!
/** Straumur af T4 eða T3. */
export function Hormonar({ leid, n, jod, magn, hradi = 0.12, dreif = 0.12, k = 1 }: { leid: P3[]; n: number; jod: 3 | 4; magn: () => number; hradi?: number; dreif?: number; k?: number }) {
  const a = useMemo(() => hormonhringir().scale(k, k, k), [k]), b = useMemo(() => hormonjod(jod).scale(k, k, k), [jod, k]), p = { leid, n, magn, hradi, dreif }
  return <><Fljot {...p} litur={HRING} ljos={0.35}><primitive object={a} attach="geometry" /></Fljot><Fljot {...p} litur={JOD} ljos={0.5}><primitive object={b} attach="geometry" /></Fljot></>
}
const SAETI = 14, POR: [number, number, 3 | 4][] = [[3, 4, 4], [9, 10, 3]], EITT = new Set([1, 6, 9, 12])
const kedja = (u: number, t: number, o: THREE.Vector3) => { const w = u * Math.PI * 5.2; return o.set(-2.35 + 4.7 * u + 0.35 * Math.sin(w * 1.3 + 1), 6.05 + 0.72 * Math.sin(w) + 0.06 * Math.sin(t * 1.4 + u * 9), 0.95 + 0.28 * Math.cos(w)) }
/** Þýróglóbúlínkeðja í holinu: j er hve mikið joð er bundið og p hve langt pörunin er komin. */
function Protein({ syn, j, p }: { syn: { current: number }; j: { current: number }; p: { current: number } }) {
  const a = useMemo(() => new THREE.Vector3(), []), b = useMemo(() => new THREE.Vector3(), []), geo = useMemo(() => hringur(0, 0.15), [])
  const stadur = (i: number, t: number, o: THREE.Vector3) => { kedja((i + 0.5) / SAETI, t, o); o.y += i % 2 ? 0.3 : -0.3; o.z += 0.12; const q = POR.find((x) => x[1] === i); if (q) { stadurB(q[0], t, b); b.x += 0.36; o.lerp(b, mjuk(0, 1, p.current)) } return o }
  const stadurB = (i: number, t: number, o: THREE.Vector3) => { kedja((i + 0.5) / SAETI, t, o); o.y += i % 2 ? 0.3 : -0.3; o.z += 0.12; return o }
  return <>
    <Agnir n={150} litur={TG} ljos={0.12} f={(i, t, o) => { const u = i / 149; if (syn.current < 0.02) return false; kedja(u * Math.min(1, syn.current), t, o.position); o.scale.setScalar(0.11 * (0.9 + 0.2 * slembi(i))) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
    <Agnir n={SAETI} litur={HRING} ljos={0.3} f={(i, t, o) => { if (syn.current < (i + 0.5) / SAETI) return false; stadur(i, t, o.position) }}><primitive object={geo} attach="geometry" /></Agnir>
    <Agnir n={SAETI * 2} litur={JOD} ljos={0.6} f={(i, t, o) => { const s = Math.floor(i / 2), e = i % 2; if (e && EITT.has(s)) return false; const u = mjuk(0, 1, (j.current * 1.5 - slembi(i, 3) * 0.5)); if (u < 0.01 || syn.current < 0.9) return false; stadur(s, t, a); a.x += POR.some((x) => x[1] === s) ? 0.16 : POR.some((x) => x[0] === s) ? -0.16 : e ? 0.2 : -0.2; a.y += e ? 0.17 : 0.17 * (e ? 1 : -1); o.position.set(-0.3 + (slembi(i, 5) - 0.5) * 0.6, 3.9, Z + 0.1).lerp(a, u); o.scale.setScalar(Math.min(1, u * 4)) }}><sphereGeometry args={[0.095, 16, 12]} /></Agnir>
  </>
}
/** Himnuprótein sem klofinn hólkur. */
function Himna({ p, litur, virk, k = 1 }: { p: P3; litur: string; virk: boolean; k?: number }) {
  return <Agnir n={2} litur={litur} ljos={virk ? 0.35 : 0.05} f={(i, t, o) => { const s = i ? 1 : -1, d = (0.17 + (virk ? 0.04 * Math.sin(t * 5) : 0)) * k; o.position.set(p[0] + d * s, p[1], p[2]); o.rotation.z = s * (virk ? 0.1 * Math.sin(t * 5) : 0.12) }}><capsuleGeometry args={[0.15 * k, 0.5 * k, 8, 16]} /></Agnir>
}
function Senan({ s, lok }: { s: Skref; lok: Lokun }) {
  const f = useMemo(frumusnid, []), kj = useMemo(() => new THREE.SphereGeometry(0.92, 40, 28), []), ae = useMemo(() => ror([[-9, -5.5, -0.6], [-4, -5.8, -0.2], [1, -5.65, 0], [5, -5.4, -0.3], [9, -4.7, -1]], 0.72, 80, 20), [])
  const hol = useMemo(() => { const g = new THREE.SphereGeometry(3.36, 80, 60), P = g.attributes.position; for (let i = 0; i < P.count; i++) if (P.getZ(i) > 0.3) { const x = P.getX(i), y = P.getY(i), l = Math.hypot(x, y) || 1, m = Math.min(1, Math.sqrt(3.36 ** 2 - 0.09) / l); P.setXYZ(i, x * m, y * m, 0.3) } g.translate(M.x, M.y, M.z); g.computeVertexNormals(); return g }, [])
  const er = useMemo(() => [0, 1, 2, 3].map((i) => ror([[-1.3 + i * 0.12, -0.55 + i * 0.36, SKURD], [-0.5, -0.15 + i * 0.36, SKURD + 0.05], [0.5, -0.17 + i * 0.36, SKURD + 0.05], [1.3 - i * 0.12, -0.6 + i * 0.36, SKURD]], 0.1, 40, 12)), []), golgi = useMemo(() => [0, 1, 2].map((i) => ror([[-0.75 + i * 0.08, 1.35 + i * 0.22, SKURD], [-0.25, 1.22 + i * 0.22, SKURD + 0.06], [0.25, 1.24 + i * 0.22, SKURD + 0.06], [0.7 - i * 0.08, 1.4 + i * 0.22, SKURD]], 0.085, 30, 12)), [])
  const inn = lok !== 'dæla', bindur = inn && lok !== 'ptu', hormon = bindur && s >= 4
  const G = { inn: useMjukt(inn ? (s === 0 ? 1 : 0.45) : 0, 1.4), yfir: useMjukt(inn && s >= 1 ? (s === 1 ? 1 : 0.4) : 0, 1.2), laust: useMjukt(inn && s >= 1 && (s < 3 || !bindur) ? 1 : 0, 1), syn: useMjukt(s >= 2 ? 1 : 0, 0.9), j: useMjukt(bindur && s >= 3 ? 1 : 0, 0.7), p: useMjukt(hormon ? 1 : 0, 0.7), dropi: useMjukt(s >= 5 ? 1 : 0, 1), utl: useMjukt(s >= 6 && bindur ? 1 : 0, 1), jod: useMjukt(s >= 6 && bindur ? 1 : 0, 0.8) }
  return <group position={[0, -1.4, 0]}>
    {f.map((x, i) => <Hluti key={i} geo={x.geo} gerd={i === 4 ? { a: '#e8a08c', b: '#c06a5c', tid: 1.1, hryf: 0.01, gljai: 0.5 } : { a: '#b86658', b: '#7c3a34', tid: 1.1, hryf: 0.014, gljai: 0.4 }} />)}
    <Hluti geo={hol} gerd={{ a: '#d8923e', b: '#a8602a', tid: 0.7, hryf: 0.006, gljai: 1 }} />
    <Hluti geo={kj} gerd={{ a: '#7a5ab8', b: '#4a2e84', tid: 2.4, hryf: 0.02 }} stad={[0, -1.95, SKURD - 0.1]} />
    {er.map((g, i) => <Hluti key={i} geo={g} gerd={{ a: '#8ab8c8', b: '#4a7a8c', tid: 3 }} valid={s === 2} />)}{golgi.map((g, i) => <Hluti key={i} geo={g} gerd={{ a: '#8ad0b0', b: '#4a8c70', tid: 3 }} valid={s === 2} />)}
    <Aed geo={ae} litur="#c03a3a" dokk="#7a1a1e" ljos="#ff8a7a" puls={0.4} hradi={0.6} />
    {/* Joð í blóðinu og inn um ferjuna */}
    <Fljot leid={[[-8, -5.2, 0.9], [-4, -5.3, 0.9], [0, -5.2, 0.9], [4, -5, 0.8], [8, -4.4, 0.2]]} n={20} litur={JOD} magn={() => 1} r={0.1} hradi={0.07} dreif={0.24} />
    <Fljot leid={[[-3, -5.3, 0.9], [-1.4, -4.8, 1], [-1.2, -3.7, Z + 0.15], [-1.1, -2.9, Z + 0.15], [-0.75, -2.6, Z + 0.3]]} n={14} litur={JOD} magn={() => G.inn.current} r={0.1} hradi={0.2} dreif={0.06} />
    <Fljot leid={[[-2.2, -4.6, 1], [-1.45, -4.3, 1.05], [-1.3, -3.6, Z + 0.15], [-1.2, -2.8, Z + 0.15], [0, -2.95, Z + 0.35], [1.05, -3, Z + 0.15], [1.25, -3.6, Z + 0.15], [1.4, -4.7, 1]]} n={26} litur={NA} magn={() => G.inn.current} r={0.075} hradi={0.16} dreif={0.06} />
    <Fljot leid={[[2.2, -4.7, 1], [1.5, -4.2, 1.05], [1.35, -3.5, Z + 0.15], [1.3, -2.8, Z + 0.15], [1.1, -2.3, Z + 0.1]]} n={9} litur={K} magn={() => G.inn.current} r={0.09} hradi={0.18} dreif={0.05} />
    <Himna p={[-1.2, -3.52, Z]} litur="#5aa0ff" virk={inn} /><Himna p={[1.28, -3.52, Z]} litur="#ff9a4a" virk={inn} />
    {/* Yfir frumuna og út um pendrín */}
    <Fljot leid={[[-0.75, -2.6, Z + 0.3], [-1.25, -1, Z + 0.1], [-1.1, 1.2, Z + 0.05], [-0.78, 3, Z + 0.05], [-0.62, 4.1, Z + 0.1], [-0.6, 4.9, 0.9]]} n={24} litur={JOD} magn={() => G.yfir.current} r={0.1} hradi={0.12} dreif={0.07} />
    <Himna p={[-0.62, 4.02, Z]} litur="#c89aff" virk={inn && s >= 1} k={0.8} />
    <Agnir n={26} litur={JOD} ljos={0.6} f={(i, x, o) => { if (slembi(i, 2) > G.laust.current) return false; const w = i * 2.4, r = 2.3 * Math.sqrt(slembi(i, 4)); o.position.set(Math.cos(w) * r + 0.1 * Math.sin(x + i), 6.3 + Math.sin(w) * r * 0.75 + 0.1 * Math.cos(x * 0.8 + i), 0.75 + 0.4 * slembi(i, 5)) }}><sphereGeometry args={[0.095, 16, 12]} /></Agnir>
    {/* Próteinið á leið úr frymisneti um Golgi */}
    <Fljot leid={[[0, 0.4, Z + 0.1], [0.1, 1.4, Z + 0.2], [0.2, 2.5, Z + 0.1], [0.2, 3.7, Z + 0.05], [0.2, 4.6, 0.9]]} n={9} litur={TG} magn={() => (s >= 2 && s < 5 ? 1 : s >= 5 ? 0.3 : 0)} r={0.19} hradi={0.12} dreif={0.1} ljos={0.2} />
    <Protein syn={G.syn} j={G.j} p={G.p} />
    {/* Peroxíðasi við holið */}
    <Agnir n={3} litur={lok === 'ptu' ? '#7a5a68' : '#ff7aa8'} ljos={bindur && s >= 3 ? 0.45 : 0.1} f={(i, x, o) => { o.position.set(-0.18 + i * 0.16, 4.06 + (i === 1 ? 0.12 : 0), Z + 0.1); o.scale.setScalar(1 + (bindur && s >= 3 ? 0.06 * Math.sin(x * 6 + i) : 0)) }}><sphereGeometry args={[0.17, 24, 18]} /></Agnir>
    {/* Totur og dropar */}
    <Agnir n={2} litur="#e8a08c" ljos={0.1} f={(i, x, o) => { const k = G.dropi.current * (0.75 + 0.25 * Math.sin(x * 1.3)); if (k < 0.03) return false; o.position.set(0.5 + i * 0.42, 4.15 + 0.22 * k, 0.72); o.rotation.z = (i ? 1 : -1) * 0.35 * k; o.scale.set(1, k, 1) }}><capsuleGeometry args={[0.1, 0.55, 8, 16]} /></Agnir>
    <Fljot leid={[[0.72, 4.7, 0.85], [0.7, 4, Z + 0.1], [0.78, 2.8, Z + 0.12], [0.9, 1.6, Z + 0.15], [1, 0.4, Z + 0.15]]} n={7} litur="#e8a04a" magn={() => G.dropi.current} r={0.26} hradi={0.09} dreif={0.05} ljos={0.15} />
    <Agnir n={7} litur="#6ad06a" ljos={0.25} f={(i, x, o) => { const u = (x * 0.09 + i / 7) % 1; if (G.dropi.current < 0.1) return false; o.position.set(1.15 - 0.12 * Math.sin(u * 3), 2.7 - 2.2 * u, Z + 0.28); o.scale.setScalar(G.dropi.current * Math.min(1, u * 5, (1 - u) * 5)) }}><sphereGeometry args={[0.13, 20, 14]} /></Agnir>
    {/* Hormónin út í blóðið, T4 langtum fleiri */}
    <Hormonar leid={[[1, 0.4, Z + 0.3], [1.2, -1, Z + 0.3], [0.9, -2.8, Z + 0.4], [0.35, -4, 1.1], [0.8, -5.1, 1.1], [4, -5, 1], [8, -4.4, 0.3]]} n={14} jod={4} magn={() => G.utl.current} hradi={0.09} dreif={0.1} />
    <Hormonar leid={[[0.8, 0.5, Z + 0.35], [0.9, -1.2, Z + 0.4], [0.5, -2.9, Z + 0.45], [0, -4.2, 1.15], [0.8, -5.3, 1.15], [4, -5.2, 1.05], [8, -4.6, 0.35]]} n={1} jod={3} magn={() => G.utl.current} hradi={0.07} dreif={0.02} />
    {/* Joðið endurnýtt */}
    <Fljot leid={[[0.9, 0.9, Z + 0.2], [0.2, 1.1, Z + 0.35], [-0.7, 1.5, Z + 0.25], [-0.9, 2.4, Z + 0.1]]} n={10} litur={JOD} magn={() => G.jod.current} r={0.09} hradi={0.2} dreif={0.08} />
    {lok === 'dæla' && <mesh position={[-1.2, -4.05, Z + 0.25]}><icosahedronGeometry args={[0.28, 1]} /><meshPhysicalMaterial color={LOK} emissive={LOK} emissiveIntensity={0.5} roughness={0.35} /></mesh>}
    {lok === 'ptu' && <mesh position={[-0.02, 4.3, Z + 0.32]}><icosahedronGeometry args={[0.24, 1]} /><meshPhysicalMaterial color={LOK} emissive={LOK} emissiveIntensity={0.5} roughness={0.35} /></mesh>}
    {(!MJO || s === 0) && <Merki position={[-1.35, -3.6, 1]} hlid={-80} texti="Natríum-joð-ferja" flokkur="lina" />}{(!MJO || s === 1) && <Merki position={[-0.72, 4.05, 1]} hlid={-110} texti="Pendrín" flokkur="lina" />}
    {(!MJO || s === 3) && <Merki position={[0.18, 4.1, 1]} hlid={s >= 5 ? 175 : 130} texti="Peroxíðasi" flokkur="lina" />}{s >= 2 && !(MJO && s === 6) && <Merki position={[1.9, 6.7, 1]} hlid={90} texti="Þýróglóbúlín" flokkur="lina" />}
    {!MJO && <><Merki position={[1.4, -3.6, 1]} hlid={110} texti="Saltdæla" flokkur="lina" /><Merki position={[0, 7.75, 0.4]} texti="Colloid" flokkur="daufur" /><Merki position={[4.6, -5.4, 0]} texti="Háræð" flokkur="daufur" />{s >= 5 && <Merki position={[1.2, 1.9, 1]} hlid={120} texti="Leysikorn" flokkur="lina" />}</>}
  </group>
}
/** Þegar joðið binst og hormónin parast færist myndavélin að holinu. */
const HORN = (s: Skref): Horn => (s === 3 || s === 4 ? { fra: MJO ? [-1, 4.4, 17] : [-1.4, 5.4, 14], a: [0, MJO ? 2.6 : 4, 0] } : { fra: MJO ? [-2, s === 0 || s === 6 ? -0.6 : 2.4, 32] : [-3.2, 2.2, 26], a: [0, MJO ? (s === 0 ? -6.8 : s === 6 ? -6 : -2.6) : 0, 0] })
export default function Hormonid({ ramma }: { ramma: Rammi }) {
  const [s, setS] = useState<Skref>(0), [lok, setL] = useState<Lokun>('opid'), S = SKREF[s]
  return <Leiksvid {...ramma} lykill={`${s}${lok}`} blad={<><p className="talning">{s + 1} / 7</p><h2>{lok === 'dæla' ? 'Hvað ef joðið kemst ekki inn?' : lok === 'ptu' ? 'Hvað ef peroxíðasinn stöðvast?' : S.h}</h2>
    <Mal>{lok === 'dæla' ? <>Fruman býr áfram til þýróglóbúlín en án joðs verður ekkert T3 eða T4 til. Þetta gerist þegar perklórat eða þíósýanat keppa við joðið um ferjuna. Joðskortur í fæðu endar eins. <H b="Gu 915, 917" /></> : lok === 'ptu' ? <>Joðið festist ekki á próteinið og engin ný hormón verða til. Lyfið própýlþíóúrasíl gerir þetta viljandi þegar kirtillinn er ofvirkur. Áhrifin koma á nokkrum vikum, því eldri birgðir þurfa fyrst að klárast. <H b="Gu 915; RD 454" /></> : <>{S.x} <H b={S.b} /></>}</Mal>
    {s === 0 && lok === 'opid' && <Mal className="smatt">T3 og T4 auka hraða efnaskipta í næstum öllum frumum líkamans. Hér sérðu hvernig ein fruma í skjaldkirtlinum býr þau til úr joði. <H b="Gu 907" /></Mal>}
    <div className="valkostir i-rod" role="group" aria-label="Skref">{SKREF.map((x, i) => <button key={x.t} type="button" aria-pressed={i === s} onClick={() => { setS(i as Skref); setL('opid') }}>{x.t}</button>)}</div>
    <div className="takkar">{lok !== 'opid' ? <button type="button" className="adal" onClick={() => setL('opid')}>Til baka í skrefin</button> : <button type="button" className="adal" onClick={() => setS(((s + 1) % 7) as Skref)}>{s === 6 ? 'Byrja aftur' : 'Næsta skref'}</button>}
      {lok !== 'dæla' && <button type="button" onClick={() => { setL('dæla'); setS(4) }}>Hvað ef joðið kemst ekki inn?</button>}{lok !== 'ptu' && <button type="button" onClick={() => { setL('ptu'); if (s < 3) setS(3) }}>Hvað ef peroxíðasinn stöðvast?</button>}</div>
    {lok !== 'opid' && <Mal className="smatt">Þegar T3 og T4 vantar hækkar TSH og kirtillinn stækkar. <H b="Gu 915" /></Mal>}
    <ul className="lykill i-rod">{([['Joð', JOD], ['Natríum', NA], ['Kalíum', K], ['Þýróglóbúlín', TG]] as const).map(([n, c]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul></>}>
    <Strigi horn={HORN(s)} hlidrun={0.12} min={4} max={60} ljomi={0.22} lysing="Fruma í skjaldkirtli, skorin eftir endilöngu, með colloid ofan við og háræð neðan við"><Suspense fallback={null}><Senan s={s} lok={lok} /></Suspense></Strigi>
  </Leiksvid>
}

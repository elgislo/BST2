import { Suspense, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, MJO, ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import type { P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { stokkva } from '../svid/leid'
import { beygja, Fotleggir, type Taugleid, type Vodvi } from './Fotur'
import { gangz } from './likan'
import { Maena } from './Likon'
import { Sneid, stadir } from './Sneid'

/* Allt gerist miklu hægar hér en í líkamanum. Tíminn er í sekúndum á skjánum. */
const SKYN = '#5fb4ff', KVEIK = '#6fe09a', HEML = '#ff6a6a', HEILI = '#c08aff', LENGD = 10.5, YM = 1.95
const zm = gangz(YM), M: P3 = [-0.03, YM, zm]
const LEIDIR: Taugleid[] = [
  { litur: SKYN, p: [[-0.95, -9.05, 0.45], [-0.88, -8.75, -0.25], [-0.85, -7, -0.45], [-0.85, -4.8, -0.36], [-0.92, -2.6, -0.35], [-0.72, -0.7, -0.6], [-0.2, 0.9, -0.5], M] },
  { litur: KVEIK, p: [M, [-0.24, 0.85, -0.42], [-0.8, -0.7, -0.5], [-1.02, -1.8, -0.35], [-1, -2.7, -0.3]] },
  { litur: KVEIK, p: [M, [0.2, 1.2, -0.3], [0.62, 0, 0.3], [0.88, -1.2, 0.45], [0.92, -2.4, 0.42]] },
  { litur: HEILI, p: [M, [0.02, 2.6, gangz(2.6)], [0.02, 3.4, gangz(3.4)], [0.02, 4.4, gangz(4.4)]] },
]
const VODVAR: Vodvi[] = [{ a: [-0.9, -0.9, -0.42], b: [-0.88, -4.3, -0.42], r: 0.34, litur: KVEIK }, { a: [0.95, -0.9, 0.4], b: [0.85, -4.2, 0.35], r: 0.38, litur: KVEIK }]
/** Hvenær boðin leggja af stað og koma á leiðarenda. */
const TIMI: [number, number][] = [[1, 2.6], [3.3, 4], [4.3, 5.1], [3.1, 4.6]]
const beyging = (t: number) => { const s = mjuk(4, 4.6, t) * (1 - mjuk(8.6, 9.8, t)); return { mjodm: 0.95 * s, hne: 1.5 * s } }
function Naglinn({ t }: { t: MutableRefObject<number> }) {
  const f = useRef<THREE.Mesh>(null), k = useMemo(() => LEIDIR.map((x) => new THREE.CatmullRomCurve3(x.p.map((p) => new THREE.Vector3(...p)), false, 'centripetal')), []), [golf, nagli] = useMemo(() => { const n = new THREE.ConeGeometry(0.07, 0.62, 24); n.translate(0, 0.31, 0); return [new THREE.CylinderGeometry(3.4, 3.5, 0.16, 90), n] }, [])
  useFrame((_, dt) => { t.current = (t.current + Math.min(dt, 0.05)) % LENGD; const m = f.current; if (m) { const u = t.current - 0.9, v = u > 0 && u < 0.9 ? u / 0.9 : 0; m.visible = v > 0; m.scale.setScalar(0.3 + 1.4 * v); (m.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - v) } })
  const virk = (i: number) => mjuk(TIMI[i][0], TIMI[i][0] + 0.2, t.current) * (1 - mjuk(i === 0 ? 5 : 8.2, i === 0 ? 6 : 9.2, t.current))
  return <group><Fotleggir f={() => beyging(t.current)} leidir={LEIDIR} taug={virk} vodvar={VODVAR} vodvi={(i) => (i ? mjuk(5, 5.5, t.current) * (1 - mjuk(8.6, 9.6, t.current)) : mjuk(3.9, 4.4, t.current) * (1 - mjuk(8.4, 9.2, t.current)))} />
    <Maena litud={0.3} raetur={false} birta={0.7} />
    <Agnir n={28} litur="#ffffff" ljos={0.8} f={(i, _t, o) => { const l = i % 4, q = Math.floor(i / 4), [a, b] = TIMI[l], u = (t.current - a - q * 0.16) / (b - a); if (u <= 0 || u >= 1) return false; k[l].getPointAt(u, o.position); const g = beyging(t.current); beygja(o.position, g.mjodm, g.hne); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><sphereGeometry args={[0.095, 14, 12]} /></Agnir>
    <group position={[0, -9.42, 0.2]}><Hluti geo={golf} gerd={{ a: '#6a5a52', b: '#3c302c', tid: 1.4, hryf: 0.05, gljai: 0.2 }} birta={0.7} /><mesh geometry={nagli} position={[-0.95, 0.05, 0.25]} raycast={() => null}><meshStandardMaterial color="#c8ccd4" metalness={0.8} roughness={0.3} /></mesh></group>
    <mesh ref={f} position={[-0.95, -8.95, 0.45]} raycast={() => null}><sphereGeometry args={[0.4, 24, 18]} /><meshBasicMaterial color="#ff5040" transparent opacity={0} depthWrite={false} toneMapped={false} /></mesh>
    {!MJO && <><Merki position={[-0.1, YM, zm]} hlid={-90} texti="Mæna" flokkur="lina" /><Merki position={[-1.15, -1.6, -0.3]} hlid={-90} texti="Aftanlærisvöðvar" flokkur="lina" /><Merki position={[1.15, -2.3, 0.4]} hlid={90} texti="Fjórhöfði læris" flokkur="lina" /><Merki position={[0.05, 4, gangz(4)]} hlid={110} texti="Upp til heila" flokkur="lina" /></>}</group>
}

/* ---------- Inni í mænunni ---------- */
const S = 22, a = stadir(S, -1), b = stadir(S, 1), Z = 0.36, p2 = (x: number, y: number, z = Z): P3 => [x, y, z]
type Hnutur = { id: string; p: P3; r: number; l: string; k: number; n?: string; hl?: number }
/** Taugafrumurnar og tíminn þegar þær kvikna. Hægri hlið líkamans er við -x. */
const FRUMUR: Hnutur[] = [
  { id: 'hnod', p: p2(-2.05, 0.62, 0.1), r: 0.13, l: SKYN, k: 1.2, n: 'Skyntaugafruma', hl: -40 },
  { id: 'milli', p: p2(-0.42, 0.22), r: 0.075, l: KVEIK, k: 2.6, n: 'Millitaugafruma', hl: -120 },
  { id: 'hemH', p: p2(-0.24, -0.16), r: 0.065, l: HEML, k: 3, n: 'Hamlandi fruma' },
  { id: 'beyH', p: p2(-0.66, -0.52), r: 0.11, l: KVEIK, k: 3.2, n: 'Beygir hnéð', hl: -90 },
  { id: 'retH', p: p2(-0.38, -0.62), r: 0.11, l: HEML, k: 3.4 },
  { id: 'milliV', p: p2(0.34, 0.1), r: 0.075, l: KVEIK, k: 4.2 },
  { id: 'hemV', p: p2(0.5, -0.18), r: 0.065, l: HEML, k: 4.7 },
  { id: 'retV', p: p2(0.38, -0.62), r: 0.11, l: KVEIK, k: 4.9, n: 'Réttir úr hinu hnénu', hl: 100 },
  { id: 'beyV', p: p2(0.68, -0.5), r: 0.11, l: HEML, k: 5.1 },
]
const F = Object.fromEntries(FRUMUR.map((x) => [x.id, x.p])) as Record<string, P3>
const SIMAR: { p: P3[]; l: string; t: [number, number] }[] = [
  { l: SKYN, t: [0.6, 2.5], p: [p2(-3.3, 0.1, 0.05), F.hnod, p2(a.rotA[0] - 0.12, a.rotA[1] + 0.08, 0.2), p2(a.afturhorn[0], a.afturhorn[1]), F.milli] },
  { l: KVEIK, t: [2.7, 3.2], p: [F.milli, p2(-0.6, -0.12), F.beyH] }, { l: KVEIK, t: [2.7, 3], p: [F.milli, p2(-0.28, 0.04), F.hemH] }, { l: HEML, t: [3.05, 3.4], p: [F.hemH, p2(-0.27, -0.42), F.retH] },
  { l: KVEIK, t: [2.9, 4.2], p: [F.milli, p2(-0.16, 0.0), p2(0.12, 0.0), F.milliV] }, { l: KVEIK, t: [4.25, 4.7], p: [F.milliV, p2(0.5, 0), F.hemV] }, { l: KVEIK, t: [4.3, 4.9], p: [F.milliV, p2(0.27, -0.25), F.retV] }, { l: HEML, t: [4.75, 5.1], p: [F.hemV, p2(0.66, -0.32), F.beyV] },
  { l: KVEIK, t: [3.3, 4.7], p: [F.beyH, p2(a.rotF[0], a.rotF[1], 0.2), p2(-1.7, -0.95, 0.1), p2(-3.3, -0.55, 0.05)] }, { l: KVEIK, t: [5, 6.4], p: [F.retV, p2(b.rotF[0], b.rotF[1], 0.2), p2(1.7, -0.95, 0.1), p2(3.3, -0.55, 0.05)] },
]
function Inni({ t }: { t: MutableRefObject<number> }) {
  const G = useMemo(() => SIMAR.map((x) => ({ g: ror(x.p, 0.024, 60, 9), k: new THREE.CatmullRomCurve3(x.p.map((p) => new THREE.Vector3(...p)), false, 'centripetal') })), []), m = useRef<(THREE.MeshStandardMaterial | null)[]>([]), k = useRef<(THREE.Mesh | null)[]>([])
  useFrame((_, dt) => { t.current = (t.current + Math.min(dt, 0.05)) % LENGD; FRUMUR.forEach((x, i) => { const s = mjuk(x.k - 0.1, x.k + 0.15, t.current) * (1 - mjuk(8, 9.4, t.current)), e = m.current[i], q = k.current[i]; if (e) { e.emissiveIntensity = 0.12 + 1.1 * s } if (q) q.scale.setScalar(x.r * (1 + 0.22 * s)) }) })
  return <><Sneid i={S} d={0.5} birta={(h) => (h === 'gratt' ? 0.62 : 0.42)} />{G.map((x, i) => <Hluti key={i} geo={x.g} gerd={{ a: SIMAR[i].l, tid: 14, hryf: 0.003, gljai: 0.6 }} rod={3} />)}
    {FRUMUR.map((x, i) => <mesh key={x.id} ref={(e) => { k.current[i] = e }} position={x.p} scale={x.r} renderOrder={4} raycast={() => null}><icosahedronGeometry args={[1, 5]} /><meshStandardMaterial ref={(e) => { m.current[i] = e }} color={x.l} emissive={x.l} emissiveIntensity={0.1} roughness={0.4} /></mesh>)}
    <Agnir n={SIMAR.length * 4} litur="#ffffff" ljos={0.8} f={(i, _t, o) => { const l = i % SIMAR.length, q = Math.floor(i / SIMAR.length), [x, y] = SIMAR[l].t, u = (t.current - x - q * 0.32) / (y - x); if (u <= 0 || u >= 1) return false; G[l].k.getPointAt(u, o.position); o.position.z += 0.02; o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }}><sphereGeometry args={[0.044, 14, 12]} /></Agnir>
    {FRUMUR.filter((x) => x.n && x.hl && (!MJO || x.id !== 'milli')).map((x) => <Merki key={x.id} position={x.p} hlid={x.hl} texti={x.n!} flokkur="lina" />)}
    <Merki position={[-3.2, 0.14, 0.05]} texti="Frá hægri fæti" flokkur="daufur" /><Merki position={[3.2, -0.72, 0.05]} texti="Í vinstri fót" flokkur="daufur" /></>
}
type Syn = 'nagli' | 'inni'
const SKREF: [number, string, ReactNode][] = [
  [0.9, 'Þú stígur á nagla', <>Allt þetta gerist án þess að heilinn ákveði neitt. <H b="Gu 662" /></>],
  [2.6, 'Boðin fara upp í mænuna', <>Sársaukanemar í ilinni senda boð með skyntaug inn um afturrótina. <H b="Gu 662; Gr 106" /></>],
  [4, 'Millitaugafrumur dreifa boðunum', <>Sumar örva hreyfitaugarnar sem beygja fótinn. Aðrar hamla þeim sem rétta úr honum. <H b="Gu 662, 663" /></>],
  [4.9, 'Hægri fóturinn kippist upp', <>Stysta leiðin er aðeins þrjár eða fjórar taugafrumur. <H b="Gu 662" /></>],
  [8.4, 'Vinstri fóturinn réttir úr sér', <>Boðin fara líka yfir í hina hliðina svo þú dettir ekki. Það byrjar 0,2 til 0,5 sekúndum síðar. <H b="Gu 663" /></>],
  [99, 'Fóturinn sígur aftur niður', <>Mænan heldur fætinum uppi í smástund eftir að sársaukinn hættir. <H b="Gu 662" /></>],
]
export default function Vidbragd({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['nagli', 'inni'] as const, 'nagli')), t = useRef(0), [sk, setSk] = useState(0)
  return <Leiksvid {...ramma} lykill={`${syn}${sk}`} blad={<><Takkar merki="Sýn" kostir={[['nagli', 'Líkaminn'], ['inni', 'Inni í mænunni']]} gildi={syn} velja={setSyn} /><h2>{SKREF[sk][1]}</h2><Mal>{SKREF[sk][2]}</Mal><div className="takkar"><button type="button" className="adal" onClick={() => { t.current = 0.5 }}>Stíga aftur á naglann</button></div>
    {syn === 'inni' && <p className="maenulykill"><i style={{ background: KVEIK }} /><span>Örvar</span> <i style={{ background: HEML }} /><span>Hamlar</span></p>}<Mal className="smatt">Hér er hægt mikið á. Í líkamanum svarar vöðvinn á nokkrum millisekúndum. <H b="Gu 662" /></Mal>
    <div className="takkar"><button type="button" onClick={() => stokkva('/maena/brautir')}>Hvert fara boðin upp til heilans?</button></div></>}>
    <Strigi key={syn} horn={syn === 'nagli' ? { fra: MJO ? [-19, 1.5, 34] : [-15, 0.5, 27], a: [0, -2.9, 0] } : { fra: [0, 0.5, MJO ? 15 : 11.4], a: [0, -0.1, 0] }} hlidrun={syn === 'inni' ? 0.13 : 0.12} min={3} max={50} ljomi={0.35} lysing="Viðbragð þegar stigið er á nagla"><Suspense fallback={null}>
      {syn === 'nagli' ? <Naglinn t={t} /> : <Inni t={t} />}<Skrefin t={t} set={setSk} /></Suspense></Strigi>
  </Leiksvid>
}
/** Skiptir um texta þegar næsta skref byrjar. */
function Skrefin({ t, set }: { t: MutableRefObject<number>; set: (n: number) => void }) { const s = useRef(-1); useFrame(() => { const n = SKREF.findIndex((x) => t.current < x[0]); if (n !== s.current) { s.current = n; set(n) } }); return null }

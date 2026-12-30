import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import type { P3 } from '../sjukdomar/Senur'
import { Fljot } from '../svid/Agnir'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { MJO } from './Likon'
import { HLIT } from './Nyrnahettan'

/* ---------- Sterasameindir: fjórir hringir með súrefni á réttum stöðum ---------- */
const V = Math.sqrt(3), C: Record<string, [number, number]> = {
  1: [0, 1], 2: [-V / 2, 0.5], 3: [-V / 2, -0.5], 4: [0, -1], 5: [V / 2, -0.5], 10: [V / 2, 0.5], 6: [V, -1], 7: [1.5 * V, -0.5], 8: [1.5 * V, 0.5], 9: [V, 1], 11: [V, 2], 12: [1.5 * V, 2.5], 13: [2 * V, 2], 14: [2 * V, 1], 15: [2 * V + 0.95, 0.69], 16: [2 * V + 1.54, 1.5], 17: [2 * V + 0.95, 2.31],
  18: [2 * V, 3], 19: [V / 2, 1.5], 20: [2 * V + 1.25, 3.25], 21: [2 * V + 2.2, 3.55], 22: [2 * V + 2.2, 3.05], 23: [2 * V + 3.1, 3.5], 24: [2 * V + 4, 3.05], 25: [2 * V + 4.9, 3.5], O3: [-V, -1], O11: [V / 2 + 0.05, 2.5], O17: [2 * V + 1.75, 2.15], O18: [2 * V - 0.8, 3.5], O20: [2 * V + 0.7, 4.05], O21: [2 * V + 2.9, 2.9],
}
const HRINGIR = '1-2 2-3 3-4 4-5 5-10 10-1 5-6 6-7 7-8 8-9 9-10 9-11 11-12 12-13 13-14 14-8 14-15 15-16 16-17 17-13 13-18 10-19'
const tengi = (s: string, k: number) => s.split(' ').map((x) => { const [a, b] = x.split('-').map((n) => new THREE.Vector3(...C[n], 0)), d = b.clone().sub(a), l = d.length(); return new THREE.CapsuleGeometry(k, l, 4, 8).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate((a.x + b.x) / 2, (a.y + b.y) / 2, 0) })
const MIDJA = (g: THREE.BufferGeometry, s: number) => g.translate(-2.4, -1.2, 0).scale(s, s, s)
const kolefni = (auka: string, s = 0.3, k = 0.13) => MIDJA(mergeGeometries(tengi(`${HRINGIR} ${auka}`.trim(), k))!, s)
const surefni = (o: string[], s = 0.3) => MIDJA(mergeGeometries(o.map((x) => new THREE.SphereGeometry(0.34, 18, 14).translate(...C[x], 0)))!, s)

type Id = 'kol' | 'preg' | 'prog' | 'doc' | 'kort' | 'ald' | 'hpreg' | 'hprog' | 'deox' | 'kortisol' | 'dhea' | 'andro'
const X = [-5.2, 0, 5.2], Y = [6.4, 3.7, 1, -1.7, -4.4, -7.1]
interface Hnutur { n: string; p: [number, number]; o: string[]; t: string; c: string }
const ROT = '#f2dcb8', HNUTAR: Record<Id, Hnutur> = {
  kol: { n: 'Kólesteról', p: [0, 0], o: ['O3'], t: '3-O3 17-20 20-21 20-22 22-23 23-24 24-25', c: ROT }, preg: { n: 'Pregnenólón', p: [0, 1], o: ['O3', 'O20'], t: '3-O3 17-20 20-21 20-O20', c: ROT }, prog: { n: 'Prógesterón', p: [0, 2], o: ['O3', 'O20'], t: '3-O3 17-20 20-21 20-O20', c: ROT },
  doc: { n: '11-deoxýkortikósterón', p: [0, 3], o: ['O3', 'O20', 'O21'], t: '3-O3 17-20 20-21 20-O20 21-O21', c: HLIT.ald }, kort: { n: 'Kortikósterón', p: [0, 4], o: ['O3', 'O20', 'O21', 'O11'], t: '3-O3 17-20 20-21 20-O20 21-O21 11-O11', c: HLIT.ald }, ald: { n: 'Aldósterón', p: [0, 5], o: ['O3', 'O20', 'O21', 'O11', 'O18'], t: '3-O3 17-20 20-21 20-O20 21-O21 11-O11 18-O18', c: HLIT.ald },
  hpreg: { n: '17-hýdroxýpregnenólón', p: [1, 1], o: ['O3', 'O20', 'O17'], t: '3-O3 17-20 20-21 20-O20 17-O17', c: ROT }, hprog: { n: '17-hýdroxýprógesterón', p: [1, 2], o: ['O3', 'O20', 'O17'], t: '3-O3 17-20 20-21 20-O20 17-O17', c: ROT },
  deox: { n: '11-deoxýkortisól', p: [1, 3], o: ['O3', 'O20', 'O21', 'O17'], t: '3-O3 17-20 20-21 20-O20 21-O21 17-O17', c: HLIT.kort }, kortisol: { n: 'Kortisól', p: [1, 4], o: ['O3', 'O20', 'O21', 'O17', 'O11'], t: '3-O3 17-20 20-21 20-O20 21-O21 17-O17 11-O11', c: HLIT.kort },
  dhea: { n: 'DHEA', p: [2, 1], o: ['O3', 'O17'], t: '3-O3 17-O17', c: HLIT.andr }, andro: { n: 'Andróstenedíón', p: [2, 2], o: ['O3', 'O17'], t: '3-O3 17-O17', c: HLIT.andr },
}
const stad = (id: Id): P3 => [X[HNUTAR[id].p[0]], Y[HNUTAR[id].p[1]], 0]
type Ens = 'scc' | '17a' | '3b' | '21' | '11b' | 'as' | '1720'
type Lagid = 'allt' | 'hnod' | 'band' | 'net'
/** Ensím sem hvert lag hefur. */
const ENSIM: Record<Lagid, Ens[]> = { allt: ['scc', '17a', '3b', '21', '11b', 'as', '1720'], hnod: ['scc', '3b', '21', '11b', 'as'], band: ['scc', '17a', '3b', '21', '11b'], net: ['scc', '17a', '1720', '3b'] }
const LEIDIR: [Id, Id, Ens, 'm' | 'g' | 'a' | 'r'][] = [['kol', 'preg', 'scc', 'r'], ['preg', 'prog', '3b', 'm'], ['prog', 'doc', '21', 'm'], ['doc', 'kort', '11b', 'm'], ['kort', 'ald', 'as', 'm'], ['preg', 'hpreg', '17a', 'g'], ['prog', 'hprog', '17a', 'g'], ['hpreg', 'hprog', '3b', 'g'], ['hprog', 'deox', '21', 'g'], ['deox', 'kortisol', '11b', 'g'], ['hpreg', 'dhea', '1720', 'a'], ['hprog', 'andro', '1720', 'a'], ['dhea', 'andro', '3b', 'a']]
/** Hlið: ensímið situr þvert á leiðirnar sem það opnar. [nafn, miðja, breidd, hæð] */
const mi = (a: number) => Y[a] * 0.42 + Y[a + 1] * 0.58
const HLID: Record<Ens, { n: string; bitar: [number, number, number, number][] }> = {
  scc: { n: 'Kólesteróldesmólasi', bitar: [[X[0], mi(0), 2.4, 0.2]] }, '3b': { n: '3β-HSD', bitar: X.map((x) => [x, mi(1), 2.4, 0.2]) }, '21': { n: '21-hýdroxýlasi', bitar: [0, 1].map((i) => [X[i], mi(2), 2.4, 0.2]) }, '11b': { n: '11β-hýdroxýlasi', bitar: [0, 1].map((i) => [X[i], mi(3), 2.4, 0.2]) }, as: { n: 'Aldósterónsynþasi', bitar: [[X[0], mi(4), 2.4, 0.2]] },
  '17a': { n: '17α-hýdroxýlasi', bitar: [1, 2].map((i) => [(X[0] + X[1]) / 2, Y[i], 0.2, 1.5]) }, '1720': { n: '17,20-lýasi', bitar: [1, 2].map((i) => [(X[1] + X[2]) / 2, Y[i], 0.2, 1.5]) },
}
/** Efri röð láréttu hliðanna. Hin tvö standa á milli dálka. */
const ROD: Partial<Record<Ens, number>> = { scc: 0, '3b': 1, '21': 2, '11b': 3, as: 4 }
interface Flaedi { acth: number; ald: number; kort: number; andr: number; doc: number; hprog: number }
/** Einfalt jafnvægi: kortisól hemur ACTH og það sem kemst ekki í gegnum hliðið fer yfir í andrógen. */
export function reikna(e21: number, e11: number): Flaedi {
  let acth = 1; for (let i = 0; i < 40; i++) { const k = Math.min(1, acth * Math.min(1, e21 * 1.15) * Math.min(1, e11 * 1.15)); acth += (1 + 2 * (1 - k) - acth) * 0.4 }
  const a = Math.min(1, e21 * 1.15), b = Math.min(1, e11 * 1.15), kort = Math.min(1.05, acth * a * b)
  return { acth, kort, ald: Math.min(1, a * 1.25) * Math.min(1, b * 1.25), andr: 1 + (acth - 1) * 0.9, doc: 0.2 + (1 - b) * a * acth * 0.7, hprog: 0.2 + (1 - a) * acth * 0.7 }
}
function Hlidid({ e, opid, til, bent }: { e: Ens; opid: number; /** hvaða hlutar hliðsins eru í notkun */ til: boolean[]; bent: boolean }) {
  const h = HLID[e], r = useRef<(THREE.Mesh | null)[]>([]), m = useMemo(() => HLID[e].bitar.map(() => new THREE.MeshPhysicalMaterial({ color: '#8ad0a0', roughness: 0.35, clearcoat: 0.7, envMapIntensity: 0.4, transparent: true })), []), op = useRef(opid), lit = useMemo(() => ({ a: new THREE.Color('#5ac08a'), b: new THREE.Color('#ff4a5a') }), [])
  useFrame(({ clock }, dt) => { op.current += (opid - op.current) * Math.min(1, dt * 3); m.forEach((x, i) => { x.color.copy(lit.b).lerp(lit.a, op.current); x.emissive.copy(x.color); x.emissiveIntensity = bent ? 0.35 + 0.15 * Math.sin(clock.elapsedTime * 4) : 0.12; x.opacity += ((til[i] ? 1 : 0.08) - x.opacity) * Math.min(1, dt * 4) }); r.current.forEach((x, i) => { if (!x) return; const s = i % 2 ? 1 : -1, b = h.bitar[Math.floor(i / 2)], lod = b[2] < 1, l = (lod ? b[3] : b[2]) / 2, bil = 0.04 + 0.34 * op.current; const d = bil + (l - bil) / 2 + 0.1 * op.current; x.position.set(b[0] + (lod ? 0 : d * s), b[1] + (lod ? d * s : 0), 0); x.rotation.z = lod ? 0 : Math.PI / 2 }) })
  return <>{h.bitar.flatMap((b, i) => [0, 1].map((k) => <mesh key={`${i}${k}`} ref={(x) => { r.current[i * 2 + k] = x }} material={m[i]} raycast={() => null}><capsuleGeometry args={[0.17, (b[2] < 1 ? b[3] : b[2]) / 2 - 0.42, 8, 20]} /></mesh>))}</>
}
function Hnuturinn({ id, magn, virkt, nafn }: { id: Id; magn: number; virkt: boolean; nafn: boolean }) {
  const h = HNUTAR[id], g = useMemo(() => ({ c: kolefni(h.t), o: surefni(h.o) }), []), r = useRef<THREE.Group>(null), s = useRef(1), m = useMemo(() => ({ c: new THREE.MeshPhysicalMaterial({ color: h.c, emissive: h.c, emissiveIntensity: 0.1, roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.4, transparent: true }), o: new THREE.MeshPhysicalMaterial({ color: '#ff5a4a', emissive: '#ff5a4a', emissiveIntensity: 0.15, roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.4, transparent: true }) }), []), p = stad(id)
  useFrame(({ clock }, dt) => { const k = Math.min(1, dt * 3); s.current += (0.82 + 0.3 * Math.min(2, magn) - s.current) * k; r.current?.scale.setScalar(s.current); if (r.current) r.current.rotation.y = 0.28 * Math.sin(clock.elapsedTime * 0.7 + p[0] + p[1]); const o = virkt ? Math.min(1, 0.25 + magn) : 0.1; m.c.opacity += (o - m.c.opacity) * k; m.o.opacity = m.c.opacity })
  return <group position={p}><group ref={r}><mesh geometry={g.c} material={m.c} raycast={() => null} /><mesh geometry={g.o} material={m.o} raycast={() => null} /></group>{nafn && virkt && <Merki position={[0, -0.98, 0.2]} texti={h.n} flokkur={['ald', 'kortisol', 'andro'].includes(id) ? '' : 'daufur'} />}</group>
}
function Kortid({ lag, e21, e11, bent }: { lag: Lagid; e21: number; e11: number; bent: Ens | null }) {
  const f = reikna(e21, e11), til = (e: Ens) => ENSIM[lag].includes(e), opid = (e: Ens) => (e === '21' ? e21 : e === '11b' ? e11 : 1), a21 = Math.min(1, e21 * 1.15), a11 = Math.min(1, e11 * 1.15)
  const litur = { m: HLIT.ald, g: HLIT.kort, a: HLIT.andr, r: ROT }, sameind = useMemo(() => kolefni('', 0.085, 0.2), [])
  /** Hvaða hnútar eru notaðir í laginu. */
  const notad = useMemo(() => { const u = new Set<Id>(['kol']); for (let k = 0; k < 6; k++) for (const [a, b, e] of LEIDIR) if (u.has(a) && ENSIM[lag].includes(e)) u.add(b); return u }, [lag])
  const magn = (a: Id, b: Id, t: string) => { const g = Math.min(1, f.acth / 2.2); if (t === 'r') return Math.min(1, 0.45 * f.acth); const l = t === 'm' ? 0.32 : t === 'g' ? 0.45 * f.acth : 0.3 * f.andr; const nedar = b === 'doc' || b === 'deox' ? a21 : b === 'kort' || b === 'kortisol' ? a21 * a11 : b === 'ald' ? a21 * a11 : 1; return Math.min(1, l * nedar + (t === 'a' ? 0.1 * g : 0)) }
  const birgdir: Partial<Record<Id, number>> = { hprog: 0.7 + (1 - a21) * 1.3, prog: 0.7 + (1 - a21) * 0.7, deox: a21 * (0.7 + (1 - a11) * 1.2), doc: a21 * (0.7 + (1 - a11) * 1.2), kort: 0.7 * a21 * a11, ald: a21 * a11, kortisol: f.kort, dhea: 0.6 + 0.35 * f.andr, andro: 0.6 + 0.4 * f.andr }
  return <group>
    {(Object.keys(HNUTAR) as Id[]).map((id) => <Hnuturinn key={id} id={id} virkt={notad.has(id)} magn={birgdir[id] ?? 0.75} nafn={!MJO || ['kol', 'ald', 'kortisol', 'dhea', 'andro'].includes(id)} />)}
    {(Object.keys(HLID) as Ens[]).map((e) => <group key={e}><Hlidid e={e} opid={opid(e)} til={HLID[e].bitar.map((_, i) => til(e) && notad.has((Object.keys(HNUTAR) as Id[]).find((k) => { const [a, b] = HNUTAR[k].p, r = ROD[e]; return r === undefined ? a === (e === '17a' ? 0 : 1) && b === i + 1 : a === i && b === r })!))} bent={bent === e} />{til(e) && (!MJO || bent === e) && <Merki position={[HLID[e].bitar[0][0] + (HLID[e].bitar[0][2] < 1 ? 0 : MJO ? 1.4 : -1.4), HLID[e].bitar[0][1] + (HLID[e].bitar[0][2] < 1 ? 1.15 : 0), 0.1]} hlid={HLID[e].bitar[0][2] < 1 ? 0 : MJO ? 20 : -24} texti={HLID[e].n} flokkur={HLID[e].bitar[0][2] < 1 ? 'daufur' : 'lina'} />}</group>)}
    {LEIDIR.map(([a, b, e, t]) => { const p = stad(a), q = stad(b); return <Fljot key={a + b} leid={[p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0.02], q].map((x) => [x[0], x[1], 0.4]) as P3[]} n={18} litur={litur[t]} magn={() => (til(e) && notad.has(a) ? magn(a, b, t) : 0)} hradi={0.17} dreif={0.13} ljos={0.6}><primitive object={sameind} attach="geometry" /></Fljot> })}
  </group>
}
type Bilad = 'ekkert' | '21' | '11b'
const LAGTEXTI: Record<Lagid, { h: string; x: string; b: string }> = {
  allt: { h: 'Allt byrjar á kólesteróli', x: 'Um 80% af kólesterólinu kemur með LDL úr blóðinu. Fyrsta skrefið er hægast og ræður hraðanum: kólesteról verður pregnenólón inni í hvatberunum.', b: 'Gu 922' },
  hnod: { h: 'Zona glomerulosa endar á aldósteróni', x: 'Aldósterónsynþasi er bara í þessu lagi. Hér vantar 17α-hýdroxýlasa svo leiðin að kortisóli er lokuð.', b: 'Gu 921, 923; GG 1211' },
  band: { h: 'Zona fasciculata endar á kortisóli', x: '17α-hýdroxýlasi og 11β-hýdroxýlasi eru hér. Saman búa þeir til kortisól.', b: 'Gu 923; GG 1211' },
  net: { h: 'Zona reticularis endar á andrógenum', x: 'Sama ensím og setti OH-hóp á kolefni 17 klippir líka hliðarkeðjuna af. Eftir verða DHEA og andróstenedíón.', b: 'Gu 922, 923; GG 1211' },
}
export default function Sterarnir({ ramma }: { ramma: Rammi }) {
  const [lag, setLag] = useState<Lagid>('allt'), [bilad, setB] = useState<Bilad>('ekkert'), [v, setV] = useState(1), e21 = bilad === '21' ? v : 1, e11 = bilad === '11b' ? v : 1, f = reikna(e21, e11), T = LAGTEXTI[lag], til = useRef<Flaedi>(f)
  const velja = (x: Bilad) => { setB(x); setV(x === 'ekkert' ? 1 : 0.08); if (x !== 'ekkert') setLag('allt') }
  return <Leiksvid {...ramma} lykill={`${lag}${bilad}`} blad={<><h2>{bilad === '21' ? 'Hvað ef 21-hýdroxýlasa vantar?' : bilad === '11b' ? 'Hvað ef 11β-hýdroxýlasa vantar?' : T.h}</h2>
    <Mal>{bilad === '21' ? <>Kortisól fellur og heiladingullinn svarar með meira ACTH. Leiðin niður er lokuð svo efnið rennur yfir í andrógen. Þetta er langalgengasta orsök meðfæddrar ofvaxtar nýrnahetta. <H b="Ro 756, 757" /></> : bilad === '11b' ? <>Kortisól vantar hér líka og andrógen hækka. En 11-deoxýkortikósterón safnast upp og verkar eins og aldósterón, svo líkaminn heldur í salt. <H b="Ro 756; Gu 922, 923" /></> : <>{T.x} <H b={T.b} /></>}</Mal>
    {bilad === 'ekkert' && lag === 'allt' && <Mal className="smatt">Nýrnahettubörkurinn býr til mörg hormón úr sama efninu. Það fer eftir ensímunum í hverju lagi hvar leiðin endar. Veldu lag til að sjá hana. <H b="Gu 922, 923; GG 1211" /></Mal>}
    {bilad === 'ekkert' && <Takkar merki="Lag" kostir={[['allt', 'Allar leiðir'], ['hnod', 'Zona glomerulosa'], ['band', 'Zona fasciculata'], ['net', 'Zona reticularis']]} gildi={lag} velja={setLag} />}
    <Takkar merki="Ensím" kostir={[['ekkert', 'Öll ensím virk'], ['21', 'Hvað ef 21-hýdroxýlasa vantar?'], ['11b', 'Hvað ef 11β-hýdroxýlasa vantar?']]} gildi={bilad} velja={velja} />
    {bilad !== 'ekkert' && <Sledi n="Virkni ensímsins" v={v} set={setV} gildi={`${Math.round(v * 100)}%`} />}
    {(lag === 'allt') && <Maelar merki={[['ACTH', '#ff7a9a'], ['Aldósterón', HLIT.ald], ['Kortisól', HLIT.kort], ['Andrógen', HLIT.andr]]} f={() => { const t = til.current; for (const k of Object.keys(f) as (keyof Flaedi)[]) t[k] += (f[k] - t[k]) * 0.06; return [[t.acth / 3], [t.ald * 0.4], [t.kort * 0.4], [t.andr / 3]] }} />}
    {bilad !== 'ekkert' && <Mal className="smatt">{bilad === '21' ? <>Um þriðjungur fólks með þennan galla fær líka alvarlegt salttap. Sykursterar bæta upp kortisólið og lækka ACTH um leið. <H b="Ro 756, 757" /></> : 'Mælarnir sýna einfaldaða mynd af jafnvæginu, ekki mæligildi.'}</Mal>}</>}>
    <Strigi horn={{ fra: MJO ? [0, 0, 52] : [-3, 0.4, 33], a: [0, MJO ? -3.6 : -1, 0] }} hlidrun={0.16} min={6} max={80} ljomi={0.24} lysing="Kort af því hvernig nýrnahettubörkurinn býr til sterahormón úr kólesteróli"><Suspense fallback={null}><Kortid lag={lag} e21={e21} e11={e11} bent={bilad === '21' ? '21' : bilad === '11b' ? '11b' : lag === 'hnod' ? 'as' : lag === 'band' ? '11b' : lag === 'net' ? '1720' : 'scc'} /></Suspense></Strigi>
  </Leiksvid>
}

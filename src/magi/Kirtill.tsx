import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aedabutur } from '../hormon/Ahrif'
import { ror, smellur, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { LITIR as LJ, MJO } from './efni'
import type { P3 } from './form'
import { pudi } from './pudi'
import { SKREF, Veggfruma, type Bil } from './Veggfruma'

/* ---------- Frumur kirtilsins ---------- */
type Teg = 'yfir' | 'hals' | 'vegg' | 'hofud' | 'ecl'
const FRUMUR: Record<Teg, { n: string; gerd: Vefjagerd; x: string; b: string }> = {
  yfir: { n: 'Slímfruma', gerd: { a: '#f0b8a4', b: '#c8787a', tid: 2.4, hryf: 0.02, gljai: 0.8 }, x: 'Þekur allt yfirborð magans og opið niður í kirtilinn. Hún losar þykkt og basískt slím sem ver vegginn.', b: 'Gu 779' },
  hals: { n: 'Hálsfruma', gerd: { a: '#8fc4c8', b: '#4c8690', tid: 2.4, hryf: 0.02, gljai: 0.6 }, x: 'Situr í hálsi kirtilsins og losar aðallega slím.', b: 'Gu 777' },
  vegg: { n: 'Veggfruma', gerd: { a: '#ee8f86', b: '#b0484c', tid: 2.2, hryf: 0.025, gljai: 0.6 }, x: 'Eina fruman sem losar saltsýru. Sýran drepur bakteríur og gerir pepsín virkt. Fruman losar líka innri þátt, sem þarf til að taka upp B12-vítamín í dausgörninni.', b: '464; Gu 777–779' },
  hofud: { n: 'Höfuðfruma', gerd: { a: '#9d82cf', b: '#5b3f94', tid: 2.6, hryf: 0.03, gljai: 0.5 }, x: 'Losar mikið af pepsínógeni. Það er óvirkt þar til sýran breytir því í pepsín, sem klippir sundur prótein.', b: 'Gu 777, 778' },
  ecl: { n: 'ECL-fruma', gerd: { a: '#ff9cc4', b: '#c04480', tid: 3, hryf: 0.02, gljai: 0.6 }, x: 'Liggur djúpt í kirtlinum, þétt upp við veggfrumurnar, og losar histamín beint á þær.', b: 'Gu 779' },
}
const TEGUNDIR = Object.keys(FRUMUR) as Teg[]
/** Geisli holsins í hæð y. Það víkkar í trekt efst. */
const INNR = (y: number) => 0.36 + 0.16 * mjuk(1.2, 2.4, y) + 1.05 * mjuk(2.6, 4.3, y) ** 1.6
const HB = 5, HV = Math.PI / HB
const RADIR: { teg: Teg; y0: number; y1: number }[] = [
  ...[3.7, 3.15, 2.6].map((y) => ({ teg: 'yfir' as Teg, y0: y, y1: y + 0.53 })), ...[2.0, 1.4].map((y) => ({ teg: 'hals' as Teg, y0: y, y1: y + 0.58 })),
  ...[0.66, -0.08, -0.82, -1.56, -2.3, -3.04].map((y) => ({ teg: 'vegg' as Teg, y0: y, y1: y + 0.72 })), { teg: 'hofud', y0: -3.62, y1: -3.06 },
]
/** Staðir við holið í skurðfletinum þaðan sem agnirnar koma. */
const UPPTOK: Record<Teg, P3[]> = { yfir: [], hals: [], vegg: [], hofud: [], ecl: [] }
const tegund = (k: number, j: number): Teg => (RADIR[k].teg !== 'vegg' ? RADIR[k].teg : (k * 3 + j * 2) % 5 < (k > 7 ? 3 : 1) ? 'hofud' : 'vegg')
function kirtill() {
  const F: Record<Teg, THREE.BufferGeometry[]> = { yfir: [], hals: [], vegg: [], hofud: [], ecl: [] }, K: THREE.BufferGeometry[] = []
  const kjarni = (p: P3, s: number) => { const g = new THREE.SphereGeometry(s, 18, 14); g.translate(...p); K.push(g) }
  RADIR.forEach((r, k) => { for (let j = 0; j < HB; j++) {
    const teg = tegund(k, j), h0 = Math.PI / 2 + j * HV, th = teg === 'yfir' ? 0.95 : teg === 'vegg' ? 1.32 : 1.08
    F[teg].push(pudi((u, v, w, o) => { const h = h0 + ((u + 1) / 2) * HV - 0.02 * u, y = r.y0 + 0.02 + ((v + 1) / 2) * (r.y1 - r.y0 - 0.02), t = (w + 1) / 2, R = INNR(y) + t * (th + (teg === 'vegg' ? 0.16 * (1 - v * v) * t : 0)); o.set(Math.sin(h) * R, y - (teg === 'yfir' ? 0.32 * t : 0), Math.cos(h) * R) }))
    if (j === 0 || j === HB - 1) { const s = j ? -1 : 1, y = (r.y0 + r.y1) / 2; kjarni([s * (INNR(y) + th * 0.62), y - (teg === 'yfir' ? 0.2 : 0), 0], teg === 'vegg' ? 0.2 : 0.16); UPPTOK[teg].push([s * (INNR(y) + 0.1), y, 0.12]) }
  } })
  // Botninn: höfuðfrumur í sveig
  for (let j = 0; j < 6; j++) for (let z = 0; z < 2; z++) {
    const a0 = Math.PI + (j * Math.PI) / 6
    F.hofud.push(pudi((u, v, w, o) => { const a = a0 + ((u + 1) / 2) * (Math.PI / 6), R = 0.34 + ((w + 1) / 2) * 1.05, Z = z * 0.62 + ((v + 1) / 2) * 0.6, m = Math.cos(Z * 0.8); o.set(Math.cos(a) * R * (0.4 + 0.6 * m), -3.64 + Math.sin(a) * R * (0.5 + 0.5 * m), -Z) }))
    if (!z) { const a = a0 + Math.PI / 12; kjarni([Math.cos(a), -3.64 + Math.sin(a), 0], 0.16); UPPTOK.hofud.push([Math.cos(a) * 0.42, -3.64 + Math.sin(a) * 0.42, 0.12]) }
  }
  // ECL-frumur utan á, upp við veggfrumurnar
  for (const [x, y] of [[1.92, -1.95], [-1.92, -0.45], [-1.9, -2.7]]) { F.ecl.push(pudi((u, v, w, o) => { o.set(x + u * 0.2, y + v * 0.34 + 0.05 * u * u, w * 0.3) })); kjarni([x, y - 0.05, 0.24], 0.12); UPPTOK.ecl.push([x, y, 0.35]) }
  return { ...(Object.fromEntries(TEGUNDIR.map((t) => [t, mergeGeometries(F[t])])) as Record<Teg, THREE.BufferGeometry>), kjarnar: mergeGeometries(K) }
}
/** Yfirborð slímhúðarinnar á milli kirtla. */
function yfirbord(op: number[], x0: number, x1: number) {
  const g: THREE.BufferGeometry[] = [], d = 0.6
  for (let z = 0; z < 6; z++) for (let x = x0 + (z % 2 ? d / 2 : 0); x < x1; x += d) { const Z = -d / 2 - z * d; if (op.some((o) => Math.hypot(x - o, Z) < 2.45)) continue; g.push(pudi((u, v, w, o) => { o.set(x + u * d * 0.49, 3.72 + v * 0.62 + 0.05 * Math.sin(x * 2 + z), Z + w * d * 0.49) })) }
  return mergeGeometries(g)
}
const STADIR = MJO ? [0] : [-4.9, 0, 4.9]
let geymt: { k: ReturnType<typeof kirtill>; y: THREE.BufferGeometry } | null = null
const saekja = () => (geymt ??= { k: kirtill(), y: yfirbord(STADIR, -7.6, 7.7) })

function Frumur({ teg, valid, onVelja }: { teg: Teg; valid: boolean; onVelja: () => void }) {
  const m = useVef(FRUMUR[teg].gerd), yfir = useRef(false), g = saekja()
  useEffect(() => () => m.dispose(), [m])
  useFrame((_, dt) => { m.emissive.copy(m.color); m.emissiveIntensity += ((valid ? 0.32 : yfir.current ? 0.2 : 0.02) - m.emissiveIntensity) * Math.min(1, dt * 6) })
  const s = smellur({ onVelja, yfir: (b) => { yfir.current = b } })
  return <>{STADIR.map((x) => <mesh key={x} position={[x, 0, x ? -0.35 : 0]} geometry={g.k[teg]} material={m} {...s} />)}{teg === 'yfir' && <mesh geometry={g.y} material={m} {...s} />}</>
}
interface Bod { ach: boolean; gas: boolean; his: boolean }
const syrumagn = (b: Bod) => Math.min(1, 0.04 + (b.ach ? 0.4 : 0) + (b.gas ? 0.45 : 0) + (b.his ? 0.4 : 0))
const lerp = THREE.MathUtils.lerp
/** Ögn sem fer frá frumu inn í holið og upp úr kirtlinum. */
const ferd = (u: number, p: P3, i: number, o: THREE.Object3D) => { const y = lerp(p[1], 6.3, mjuk(0.06, 1, u) ** 1.15), r = y > 2.6 ? 0.2 + (y - 2.6) * 0.62 : 0.2; o.position.set(lerp(p[0], (slembi(i, 7) - 0.5) * 2 * r, mjuk(0, 0.14, u)), y + 0.04 * Math.sin(u * 40 + i), 0.1 + (slembi(i, 8) - 0.2) * 0.3) }
const TAUGAR: [P3[], number][] = [[[[-2.75, -6.4, 0.3], [-2.7, -4, 0.45], [-2.4, -2.2, 0.5], [-2.05, -1.25, 0.45], [-1.85, -1.05, 0.4]], 0.075], [[[-2.7, -3.8, 0.45], [-2.5, -3.4, 0.5], [-2, -3.35, 0.45], [-1.55, -3.45, 0.4]], 0.06], [[[-2.4, -2.2, 0.5], [-2.55, -0.6, 0.45], [-2.4, 0.9, 0.42], [-1.75, 1.7, 0.4]], 0.06]]
const ENDAR: P3[] = [[-1.85, -1.05, 0.4], [-1.55, -3.45, 0.4], [-1.75, 1.7, 0.4]], MARK: P3[] = [[-1.45, -1, 0.35], [-1.15, -3.4, 0.3], [-1.35, 1.7, 0.3]]
const MERKI: { t: Teg; p: P3; h: number }[] = [{ t: 'yfir', p: [1.7, 3.5, 0.3], h: 60 }, { t: 'hals', p: [1.35, 1.7, 0.2], h: 130 }, { t: 'vegg', p: [1.45, 0.3, 0.2], h: 130 }, { t: 'ecl', p: [2, -1.95, 0.4], h: 92 }, { t: 'hofud', p: [1.1, -4.1, 0.2], h: 130 }]
function Kirtilsena({ valin, setValin, bod }: { valin: Teg; setValin: (t: Teg) => void; bod: Bod }) {
  const g = saekja(), syra = useMjukt(syrumagn(bod), 0.9), pep = useMjukt(bod.ach ? 1 : 0.1, 0.9), slim = useMjukt(bod.ach ? 1 : 0.4, 0.9), hist = useMjukt(bod.gas ? 1 : bod.his ? 0.9 : bod.ach ? 0.35 : 0.08, 1.2)
  const kj = useVef({ a: '#5a3a86', b: '#33205a', tid: 5, hryf: 0.02, gljai: 0.5 }), vef = useVef({ a: '#8e4650', b: '#4e2030', tid: 1.2, hryf: 0.05, gljai: 0.15 }), taug = useVef({ a: '#f2d46a', b: '#a8842a', tid: 4, hryf: 0.02, gljai: 0.5 })
  const taugar = useMemo(() => TAUGAR.map(([p, r]) => ror(p, r, 60, 12)), []), pc = useMemo(() => [new THREE.Color(LJ.pepsin), new THREE.Color('#ff5ad0')], []), age = useRef(new Float32Array(60)), a = useMemo(() => new THREE.Vector3(), []), b = useMemo(() => new THREE.Vector3(), [])
  return <group position={[0, 0.2, 0]}>
    {TEGUNDIR.map((t) => <Frumur key={t} teg={t} valid={valin === t} onVelja={() => setValin(t)} />)}
    {STADIR.map((x) => <mesh key={x} geometry={g.k.kjarnar} material={kj} position={[x, 0, x ? -0.35 : 0]} raycast={() => null} />)}
    <mesh position={[0, -1.7, -2.9]} material={vef} raycast={() => null}><boxGeometry args={[16, 9.8, 3.2]} /></mesh>
    <group position={[2.62, -1.6, 0.35]} rotation={[0, 0, Math.PI / 2]}><Aedabutur y={0} r={0.3} l={9.4} korn={22} /></group>
    {taugar.map((t, i) => <mesh key={i} geometry={t} material={taug} raycast={() => null} />)}
    {ENDAR.map((p, i) => <mesh key={i} position={p} material={taug} raycast={() => null}><sphereGeometry args={[0.14, 20, 16]} /></mesh>)}
    {/* Saltsýra */}
    <Agnir n={130} litur={LJ.syra} ljos={0.9} r={0.055} f={(i, t, o) => { if (slembi(i, 3) > syra.current) return false; const u = (slembi(i) + t * 0.12) % 1; ferd(u, UPPTOK.vegg[i % UPPTOK.vegg.length], i, o); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 6)) }} />
    {/* Pepsínógen verður að pepsíni þegar það mætir sýrunni */}
    <Agnir n={60} litur="#fff" f={(i, t, o) => { if (slembi(i, 4) > pep.current) return false; const u = (slembi(i, 1) + t * 0.1) % 1; age.current[i] = u; ferd(u, UPPTOK.hofud[i % UPPTOK.hofud.length], i + 200, o); o.rotation.set(i, t + i, 0); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 6)) }} lita={(i, c) => { c.copy(pc[0]).lerp(pc[1], mjuk(0.22, 0.34, age.current[i]) * mjuk(0.15, 0.4, syra.current)) }}><tetrahedronGeometry args={[0.1, 1]} /></Agnir>
    {/* Slím */}
    <Agnir n={70} litur={LJ.slimlag} ljos={0.35} gegn={0.75} r={0.1} f={(i, t, o) => { if (slembi(i, 5) > slim.current) return false; const u = (slembi(i, 2) + t * 0.07) % 1, L = i % 3 ? UPPTOK.yfir : UPPTOK.hals; ferd(u, L[i % L.length], i + 400, o); o.scale.setScalar(1.1 * Math.min(1, u * 10, (1 - u) * 6)) }} />
    {/* Gastrín úr blóðinu, mest á ECL-frumuna */}
    <Agnir n={34} litur={LJ.gastrin} ljos={0.8} r={0.07} f={(i, t, o) => { if (!bod.gas) return false; const u = (slembi(i) + t * 0.13) % 1, y = -1.95 + (slembi(i, 1) - 0.5) * 0.4, v = (u - 0.5) * 2; if (v < 0) o.position.set(2.62 + (slembi(i, 2) - 0.5) * 0.3, lerp(-6.4, y, u * 2), 0.4); else o.position.set(lerp(2.62, i % 3 ? 2.1 : 1.72, v), i % 3 ? y : y + 0.7 * v, 0.42); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 8)) }} />
    {/* Histamín */}
    <Agnir n={54} litur={LJ.hista} ljos={0.8} r={0.055} f={(i, t, o) => { if (slembi(i, 6) > hist.current) return false; const u = (slembi(i, 1) + t * 0.22) % 1, p = UPPTOK.ecl[i % 3]; o.position.set(p[0] - Math.sign(p[0]) * u * 0.62, p[1] + (slembi(i, 2) - 0.5) * 1.6 * u, 0.36 + 0.05 * Math.sin(i)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* Asetýlkólín úr taugaendum */}
    <Agnir n={48} litur={LJ.ach} ljos={0.9} r={0.05} f={(i, t, o) => { if (!bod.ach) return false; const u = (slembi(i, 1) + t * 0.4) % 1, k = i % 3; o.position.copy(a.set(...ENDAR[k])).lerp(b.set(...MARK[k]), u); o.position.y += (slembi(i, 2) - 0.5) * 0.8 * u; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    {MERKI.map((m) => <Merki key={m.t} position={m.p} hlid={m.h} texti={FRUMUR[m.t].n} flokkur={valin === m.t ? 'lina fremst' : 'lina'} onSmell={() => setValin(m.t)} />)}
    {!MJO && <><Merki position={[-2.55, -4.6, 0.45]} hlid={-40} texti="Taugaþráður" flokkur="lina daufur" /><Merki position={[2.62, -5.3, 0.5]} hlid={68} texti="Háræð" flokkur="lina daufur" /></>}
  </group>
}

type Syn = 'kirtill' | 'veggfruma'
const HORN: Record<Syn, Horn> = { kirtill: { fra: [1.8, 1.6, MJO ? 21 : 18.5], a: [0, -0.2, 0] }, veggfruma: { fra: [0.8, 0.8, 14.5], a: [0.3, 0, 0] } }
const BOD: { k: keyof Bod; n: string; c: string }[] = [{ k: 'ach', n: 'Asetýlkólín', c: LJ.ach }, { k: 'gas', n: 'Gastrín', c: LJ.gastrin }, { k: 'his', n: 'Histamín', c: LJ.hista }]
const Stika = ({ n, v, c }: { n: string; v: number; c: string }) => <div><span>{n}</span><i><em style={{ width: `${v * 100}%`, background: c, opacity: 0.8, transition: 'width .8s' }} /></i></div>
const BIL: Record<Exclude<Bil, ''>, { h: string; x: string; b: string }> = {
  daela: { h: 'Hvað ef dælan stöðvast?', x: 'Þá komast vetnisjónirnar ekki út í rásina og nær engin sýra verður til, sama hvaða boð berast. Þannig virka lyf eins og ómeprazól. Þau festast við dæluna og sár fær frið til að gróa.', b: 'RD 398, 399' },
  eydd: { h: 'Hvað ef veggfrumurnar eyðast?', x: 'Þá hverfur sýran og pepsínið virkar ekki. Þetta gerist til dæmis í langvinnri magabólgu. Oft vantar líka innri þátt úr sömu frumum. Án hans nýtist B12-vítamín ekki og blóðleysi getur fylgt.', b: 'Gu 778, 800' },
}
export default function Kirtill({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['kirtill', 'veggfruma'] as const, 'kirtill')), [valin, setValin] = useState<Teg>('vegg'), [bod, setBod] = useState<Bod>({ ach: false, gas: false, his: false }), [skref, setSkref] = useState(0), [bil, setBil] = useState<Bil>('')
  const F = FRUMUR[valin], S = SKREF[skref], n = +bod.ach + +bod.gas + +bod.his
  const bodtexti = bod.ach ? 'Asetýlkólín frá flökkutauginni örvar allar frumurnar: sýru, pepsínógen og slím.' : bod.gas ? 'Gastrín kemur með blóðinu frá portvarðarhlutanum. Það fær ECL-frumurnar til að losa histamín sem kveikir á veggfrumunum.' : bod.his ? 'Histamín berst stutta leið að veggfrumunum og eykur sýruna. Hinar frumurnar svara því lítið.' : 'Án boða losar kirtillinn mest slím og næstum enga sýru.'
  const blad = <><Takkar merki="Sýn" kostir={[['kirtill', 'Kirtillinn'], ['veggfruma', 'Veggfruman']]} gildi={syn} velja={setSyn} />
    {syn === 'kirtill' ? <>{!n && <Mal className="smatt">Magasafinn verður til í milljónum svona kirtla. Smelltu á frumu til að sjá hvað hún losar og sendu svo boðin. <H b="Gu 777; 464" /></Mal>}<h2>{F.n}</h2><Mal>{F.x} <H b={F.b} /></Mal>
      <div className="valkostir i-rod" role="group" aria-label="Boð til kirtilsins">{BOD.map((b) => <button key={b.k} type="button" aria-pressed={bod[b.k]} onClick={() => setBod({ ...bod, [b.k]: !bod[b.k] })}><span aria-hidden="true" style={{ display: 'inline-block', width: 9, height: 9, borderRadius: 9, background: b.c, marginRight: 7 }} />{b.n}</button>)}</div>
      <Mal>{bodtexti} <H b={n ? 'Gu 778, 779; RD 396' : 'Gu 780'} /></Mal>
      <div className="lifrarmaelar"><Stika n="Saltsýra" c={LJ.syra} v={syrumagn(bod)} /><Stika n="Pepsínógen" c={LJ.pepsin} v={bod.ach ? 1 : 0.1} /><Stika n="Slím" c={LJ.slimlag} v={bod.ach ? 1 : 0.4} /></div>
      <Mal className="smatt">Svona kirtlar eru í efstu 80% magans. Neðst í honum eru aðrir kirtlar sem losa slím og gastrín. Stikurnar sýna áttina, ekki mælingar. <H b="Gu 777, 778" /></Mal></>
      : bil ? <><h2>{BIL[bil].h}</h2><Mal>{BIL[bil].x} <H b={BIL[bil].b} /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => setBil('')}>Til baka í skrefin</button></div></>
      : <><p className="talning">{skref + 1} / {SKREF.length}</p><h2>{S.n}</h2><Mal>{S.x} <H b={S.b} /></Mal><div className="takkar">{skref > 0 && <button type="button" onClick={() => setSkref(skref - 1)}>Til baka</button>}<button type="button" className="adal" onClick={() => setSkref((skref + 1) % SKREF.length)}>{skref === SKREF.length - 1 ? 'Byrja aftur' : 'Næsta skref'}</button><button type="button" onClick={() => setBil('daela')}>{BIL.daela.h}</button><button type="button" onClick={() => setBil('eydd')}>{BIL.eydd.h}</button></div></>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${valin}${n}${skref}${bil}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.11} lysing={syn === 'kirtill' ? 'Magakirtill opnaður að framan' : 'Veggfruma í nærmynd'}><Suspense fallback={null}>{syn === 'kirtill' ? <Kirtilsena valin={valin} setValin={setValin} bod={bod} /> : <Veggfruma skref={skref} bilun={bil} />}</Suspense></Strigi>
  </Leiksvid>
}

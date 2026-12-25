import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Fljot } from '../svid/Agnir'
import { HR, tifa } from '../svid/hradi'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { LIT, NYRA } from './hlutar'
import { MJO, Skorin, type Lag } from './Likon'
import { HLIT } from './Nyrnahettan'

/** Lögin sem losa hormón. Hýðið gerir það ekki og smellur á það gildir sem lagið næst undir. */
type Virkt = Exclude<Lag, 'hydi'>
type Bod = 'taug' | 'ang' | 'kal' | 'acth'
const VIRK: Virkt[] = ['hnod', 'band', 'net', 'mergur']
const LOG: Record<Virkt, { n: string; h: string; litur: string }> = {
  hnod: { n: 'Zona glomerulosa', h: 'Aldósterón', litur: HLIT.ald }, band: { n: 'Zona fasciculata', h: 'Kortisól', litur: HLIT.kort },
  net: { n: 'Zona reticularis', h: 'Andrógen', litur: HLIT.andr }, mergur: { n: 'Mergur', h: 'Adrenalín', litur: HLIT.adr },
}
const BOD: Record<Bod, { n: string; litur: string }> = { taug: { n: 'Taugaboð frá mænu', litur: '#ffe06a' }, ang: { n: 'Angíótensín II', litur: '#8affd0' }, kal: { n: 'Kalíum', litur: '#c49aff' }, acth: { n: 'ACTH', litur: '#ff5a8a' } }

/** Gildi mælanna. 0,5 er eðlilegt. */
interface Gildi { hj: number; thr: number; syk: number; kal: number }
const EDL: Gildi = { hj: 0.5, thr: 0.5, syk: 0.5, kal: 0.5 }
/** Staðan í líkamanum. Senan les hana í hverjum ramma og mælarnir líka. */
interface Stada extends Gildi { los: Record<Virkt, number>; puls: number; dagar: number; salt: number; sla: number }
const nyStada = (): Stada => ({ ...EDL, los: { hnod: 0, band: 0, net: 0, mergur: 0 }, puls: 99, dagar: 0, salt: 1, sla: 0 })

/* ---------- Atvikin ---------- */
interface Skref { bod: Bod; lag: Virkt; q: string; x: string; xb: string; h: string; t: string; b: string; hve: string; vandi: Partial<Gildi>; lausn: Partial<Gildi> }
const ATVIK: { n: string; s: Skref[] }[] = [
  { n: 'Hundur', s: [{ bod: 'taug', lag: 'mergur', q: 'Hundur stekkur geltandi að þér', x: 'Undirstúkan ræsir driftaugarnar. Boðin þjóta niður mænuna og beint til þín.', xb: 'Gu 738', h: 'Adrenalín á svipstundu', t: 'Hjartað slær hraðar og lifrin losar glúkósa. Taugarnar ná líka beint til hjartans, svo líkaminn fær sömu boð eftir tveimur leiðum.', b: 'Gu 736, 738', hve: 'Hverfur úr blóðinu á 2 til 4 mínútum', vandi: {}, lausn: { thr: 0.66, syk: 0.68 } }] },
  { n: 'Sviti', s: [{ bod: 'ang', lag: 'hnod', q: 'Þú hefur svitnað lengi í miklum hita', x: 'Salt og vatn hafa tapast og blóðþrýstingurinn sígur. Nýrun losa renín og það kemur myndun angíótensíns II af stað.', xb: 'Gu 220, 927', h: 'Aldósterón heldur í saltið', t: 'Nýrun taka upp meira natríum og vatnið fylgir. Svitakirtlarnir spara líka salt. Þetta er hæg leið því frumurnar þurfa fyrst að smíða ný prótein.', b: 'Gu 925, 926, 927', hve: 'Byrjar að virka eftir um 45 mínútur', vandi: { thr: 0.24, hj: 0.66 }, lausn: { thr: 0.5, hj: 0.5 } }] },
  { n: 'Kalíum', s: [{ bod: 'kal', lag: 'hnod', q: 'Kalíum hækkar í blóðinu', x: 'Mikið kalíum truflar hjartsláttinn. Hér þarf engan millilið, því kirtillinn finnur sjálfur fyrir kalíum í blóðinu.', xb: 'Gu 926, 927', h: 'Aldósterón losar kalíum út', t: 'Nýrun skila kalíum í þvagið um leið og þau halda í natríum. Lítil hækkun á kalíum dugar til að margfalda aldósterón.', b: 'Gu 925, 927', hve: 'Nær hámarki eftir nokkrar klukkustundir', vandi: { kal: 0.92 }, lausn: { kal: 0.5 } }] },
  { n: 'Beinbrot', s: [{ bod: 'acth', lag: 'band', q: 'Þú dettur og fótbrotnar', x: 'Sársaukaboðin ná til undirstúkunnar. Hún lætur heiladingulinn losa ACTH út í blóðið.', xb: 'Gu 932', h: 'Kortisól losar um forðann', t: 'Lifrin býr til glúkósa úr amínósýrum, sem koma mest úr vöðvum. Fitusýrur losna líka. Kortisól getur orðið tuttugufalt við mikið álag.', b: 'Gu 928, 929, 932', hve: 'Hækkar á nokkrum mínútum', vandi: {}, lausn: { syk: 0.7 } }] },
  { n: 'Blóðsykur', s: [
    { bod: 'taug', lag: 'mergur', q: 'Blóðsykurinn hrapar', x: 'Heilinn þarf glúkósa og undirstúkan finnur strax að hann vantar. Hún sendir fyrsta boðið.', xb: 'Gu 949', h: 'Fyrst kemur adrenalín', t: 'Adrenalín lætur lifrina losa glúkósa sem hún átti til. Það bjargar í bili en áhrifin eru stutt.', b: 'Gu 736, 949', hve: 'Hverfur úr blóðinu á 2 til 4 mínútum', vandi: { syk: 0.12 }, lausn: { syk: 0.34 } },
    { bod: 'acth', lag: 'band', q: 'Blóðsykurinn er enn lágur', x: 'Klukkustundir líða og þú hefur ekkert borðað. Nú berst annað boð, í þetta sinn með blóðinu.', xb: 'Gu 949', h: 'Svo tekur kortisól við', t: 'Kortisól lætur flestar frumur nota minni glúkósa og brenna fitu í staðinn. Lifrin býr líka til nýjan glúkósa.', b: 'Gu 928, 949', hve: 'Virkar í klukkustundir og daga', vandi: { syk: 0.26 }, lausn: { syk: 0.5 } }] },
]
const RANGT: Record<Virkt, { t: string; b: string }> = {
  mergur: { t: 'Adrenalín herðir á hjartanu en hverfur á fáeinum mínútum. Vandinn er enn til staðar.', b: 'Gu 736' },
  hnod: { t: 'Aldósterón stýrir salti og kalíum og er lengi að byrja. Það hjálpar ekki hér.', b: 'Gu 925, 927' },
  band: { t: 'Kortisól breytir orkubúskapnum. Það er ekki svarið við þessu boði.', b: 'Gu 928' },
  net: { t: 'Hér verða til andrógen. Þau eru veik og breyta engu núna.', b: 'Gu 934' },
}

/* ---------- Þegar lag vantar ---------- */
type Mynd = 'heilt' | 'syking' | 'kreppa' | 'salt' | 'lost' | 'sykur' | 'andr' | 'mergur'
const AN: Record<Mynd, { h: string; t: string; b: string }> = {
  heilt: { h: 'Taktu lag burt', t: 'Smelltu á lag í kirtlinum og sjáðu hvað gerist næstu daga. Smelltu aftur til að setja það í.', b: '' },
  syking: { h: 'Kortisól rýkur upp', t: 'Sýkingin er álag. ACTH hækkar og heill börkur svarar með miklu kortisóli.', b: 'Gu 929, 932' },
  kreppa: { h: 'Líkaminn ræður ekki við sýkinguna', t: 'Hér á kortisól að stórhækka en getur það ekki. Þetta heitir addisonian crisis. Þá getur jafnvel væg öndunarfærasýking verið lífshættuleg.', b: 'Gu 934, 935' },
  salt: { h: 'Saltið lekur út', t: 'Án aldósteróns geta 10 til 20 g af natríum tapast í þvagi á dag. Vatnið fylgir með en kalíum safnast upp í blóðinu.', b: 'Gu 925' },
  lost: { h: 'Blóðþrýstingurinn hrynur', t: 'Blóðið er orðið of lítið og kalíum truflar hjartað. Án meðferðar leiðir þetta til dauða á 4 dögum til 2 vikum.', b: 'Gu 926, 934' },
  sykur: { h: 'Blóðsykurinn fellur milli máltíða', t: 'Lifrin býr til lítinn glúkósa án kortisóls og vöðvarnir verða slappir. Prófaðu nú að bæta sýkingu við.', b: 'Gu 934' },
  andr: { h: 'Hér breytist lítið', t: 'Andrógen úr nýrnahettunni eru veik. Hjá konum ráða þau þó miklu um hárvöxt í handarkrikum og á kynfærasvæði.', b: 'Gu 934' },
  mergur: { h: 'Þú finnur varla mun', t: 'Driftaugarnar ná sjálfar til hjartans og flestra annarra líffæra. Þær taka við þegar mergurinn er farinn.', b: 'Gu 736' },
}
const SYKING = 6

/* ---------- Senan ---------- */
/** Kirtillinn er vinstra megin og líffærin hægra megin. Í síma er kirtillinn efst og líffærin í röð undir honum. */
const U = MJO ? { k: [0.1, 4.2, 0] as P3, ks: 0.8, hj: [-3.6, -2.7, 0] as P3, li: [0.1, -3.1, 0] as P3, ny: [3.7, -2.9, 0] as P3, ut: [0.2, 1.1, 0.7] as P3, mot: [0.2, 0, 0.5] as P3 }
  : { k: [-4, 0.1, 0] as P3, ks: 0.8, hj: [5.4, 4, 0] as P3, li: [6.3, 0.2, 0] as P3, ny: [5.4, -3.9, 0] as P3, ut: [-0.2, 0.2, 0.7] as P3, mot: [2.3, 0.2, 0.5] as P3 }
const STAD: Record<Virkt, P3> = { hnod: [2.97, 1.9, 0.02], band: [3.28, 0.7, 0.03], net: [-1.88, 2.2, 0.02], mergur: [-0.3, 3.05, 0] }
const ihnit = ([x, y, z]: P3): P3 => [U.k[0] + x * U.ks, U.k[1] + y * U.ks, U.k[2] + z * U.ks]
const fram = ([x, y]: P3, z = 0.5): P3 => [x, y, z]
/** Greinar blóðrásarinnar frá kirtlinum að líffærunum. */
const GREIN: Record<'hj' | 'li' | 'ny', P3[]> = MJO
  ? { hj: [U.ut, U.mot, [-2, -0.5, 0.5], [-3.4, -1.3, 0.5]], li: [U.ut, U.mot, [0.1, -0.9, 0.5], [0.1, -1.9, 0.6]], ny: [U.ut, U.mot, [2, -0.5, 0.5], [3.5, -1.5, 0.5]] }
  : { hj: [U.ut, U.mot, [3.4, 1.9, 0.5], [4.5, 3.4, 0.5]], li: [U.ut, U.mot, [3.6, 0.2, 0.5], [4.9, 0.2, 0.6]], ny: [U.ut, U.mot, [3.4, -1.7, 0.5], [4.8, -3.3, 0.5]] }
const FER: Record<Virkt, ('hj' | 'li' | 'ny')[]> = { hnod: ['ny'], band: ['li'], net: [], mergur: ['hj', 'li'] }
const leidUt = (l: Virkt, g: 'hj' | 'li' | 'ny'): P3[] => { const a = ihnit(STAD[l]); return [a, [(a[0] + U.ut[0]) / 2, (a[1] + U.ut[1]) / 2, 1], ...GREIN[g]] }
/** Boðin koma að hýðinu. Taugin fer á bak við kirtilinn svo hún segi ekki til um svarið. */
const TAUG: P3[] = MJO ? [[-4.6, 9.6, -0.4], [-3.4, 8.6, -0.5], [-2, 7.4, -0.7], [-1.2, 6.2, -1]] : [[-8.8, 6.6, -0.4], [-7.6, 5.7, -0.5], [-6, 4.2, -0.7], [-4.9, 2.4, -1]]
const SLAG: P3[] = MJO ? [[4.6, 9.6, 0.2], [3.8, 8.7, 0.3], [3.1, 7.6, 0.3], [2.6, 6.6, 0.2]] : [[0.9, 6.8, 0.2], [0, 5.6, 0.3], [-0.8, 4.4, 0.3], [-1.5, 3, 0.2]]
const THVAG = (s: number): P3[] => { const [x, y] = U.ny; return [[x - 0.35, y + 0.1, 0.7], [x - 0.75, y - 0.5, 0.6], [x - 0.8 + s, y - 1.6, 0.5], [x - 0.8 + s, y - (MJO ? 2.4 : 2.7), 0.4]] }
/** Bláæðar sem taka við glúkósa úr lifrinni og natríum úr nýranu. */
const LIFBL: P3[] = MJO ? [[U.li[0] + 0.9, U.li[1] + 0.1, 0.9], [U.li[0] + 1.6, U.li[1] - 0.6, 0.8], [U.li[0] + 1.75, U.li[1] - 1.4, 0.6], [U.li[0] + 1.75, U.li[1] - 2.3, 0.4]] : [[U.li[0] + 1, U.li[1] + 0.3, 0.9], [U.li[0] + 1.9, U.li[1] + 0.8, 0.8], [U.li[0] + 2.25, U.li[1] + 1.7, 0.6], [U.li[0] + 2.3, U.li[1] + 3, 0.4]]
const NYRBL: P3[] = MJO ? [[U.ny[0] + 0.1, U.ny[1] + 0.3, 0.8], [U.ny[0] + 0.75, U.ny[1] + 1, 0.8], [U.ny[0] + 0.95, U.ny[1] + 1.9, 0.6], [U.ny[0] + 0.95, U.ny[1] + 2.9, 0.4]] : [[U.ny[0] + 0.2, U.ny[1] + 0.2, 0.8], [U.ny[0] + 1.3, U.ny[1] + 0.5, 0.8], [U.ny[0] + 2.2, U.ny[1] + 1.2, 0.6], [U.ny[0] + 2.7, U.ny[1] + 2.4, 0.4]]
const mid = (g: THREE.BufferGeometry) => { g.computeBoundingBox(); return g.boundingBox!.getCenter(new THREE.Vector3()) }
/** Vinstra nýrað úr netinu með báðum nýrum. */
function annad(g: THREE.BufferGeometry) { const p = g.attributes.position, i = g.index!, u: number[] = []; for (let a = 0; a < i.count; a += 3) if (p.getX(i.getX(a)) > 0) u.push(i.getX(a), i.getX(a + 1), i.getX(a + 2)); const n = g.clone(); n.setIndex(u); return n.toNonIndexed() }

function Hjartad({ geo, s }: { geo: THREE.BufferGeometry; s: MutableRefObject<Stada> }) {
  const r = useRef<THREE.Group>(null), f = useRef(0), m = useMemo(() => mid(geo), [geo])
  useFrame((_, dt) => {
    const x = s.current; f.current = (f.current + Math.min(dt, 0.05) * (0.55 + x.hj * 1.5)) % 1; const t = f.current
    const slag = Math.exp(-(((t - 0.16) / 0.07) ** 2)) + 0.55 * Math.exp(-(((t - 0.36) / 0.07) ** 2)); x.sla = slag
    r.current?.scale.setScalar((MJO ? 2.2 : 2.7) * (1 + (0.03 + 0.07 * x.thr) * slag))
  })
  return <group position={U.hj}><group ref={r}><group position={[-m.x, -m.y, -m.z]}><Hluti geo={geo} gerd={{ a: '#c8403c', b: '#7a1c20', tid: 6, hryf: 0.004, gljai: 0.6 }} /></group></group></group>
}
function Liffaeri({ geo, gerd, stad, k }: { geo: THREE.BufferGeometry; gerd: Parameters<typeof Hluti>[0]['gerd']; stad: P3; k: number }) {
  const m = useMemo(() => mid(geo), [geo])
  return <group position={stad} scale={k}><group position={[-m.x, -m.y, -m.z]}><Hluti geo={geo} gerd={gerd} /></group></group>
}
interface Senugogn { s: MutableRefObject<Stada>; bod: Bod | null; svarad: boolean; valid?: string; burt: Virkt[]; onVelja: (l: Virkt) => void; hormonheiti: Virkt | null }
function Svidid({ s, bod, svarad, valid, burt, onVelja, hormonheiti }: Senugogn) {
  const li = useNet('likami'), la = useNet('liffaeri'), nyra = useMemo(() => annad(li.nyru), [li])
  const aedar = useMemo(() => mergeGeometries([ror(GREIN.hj, 0.2, 80, 16), ror(GREIN.li, 0.2, 80, 16), ror(GREIN.ny, 0.2, 80, 16)])!, []), slag = useMemo(() => ror(SLAG, 0.24, 60, 16), []), taug = useMemo(() => ror(TAUG, 0.15, 60, 14), []), leidari = useMemo(() => ror(THVAG(0), 0.26, 60, 16), []), blaaed = useMemo(() => mergeGeometries([ror(LIFBL, 0.24, 60, 16), ror(NYRBL, 0.22, 60, 16)])!, [])
  const velja = (id: string) => onVelja(id === 'hydi' ? 'hnod' : id as Virkt), L = (l: Virkt) => s.current.los[l]
  // Eftir rétt svar nær boðið alla leið inn í lagið.
  const inn = useMemo<P3[] | null>(() => { if (!bod || !svarad || bod === 'taug') return null; const l: Virkt = bod === 'acth' ? 'band' : 'hnod'; const e = ihnit(STAD[l]); return [SLAG[3], [(SLAG[3][0] + e[0]) / 2 + 0.3, (SLAG[3][1] + e[1]) / 2 + 0.2, 0.7], fram(e, 0.35)] }, [bod, svarad])
  return <group>
    <group position={U.k} scale={U.ks}><Skorin valid={valid} onVelja={velja} dauft={(l) => burt.includes(l as Virkt)} /></group>
    <Hjartad geo={la.hjarta} s={s} />
    <Liffaeri geo={li.lifur} gerd={{ a: '#94423a', b: '#5a201c', tid: 5, hryf: 0.004, gljai: 0.55 }} stad={U.li} k={MJO ? 1.45 : 1.75} />
    <Liffaeri geo={nyra} gerd={NYRA} stad={U.ny} k={MJO ? 1.9 : 2.3} />
    <Aed geo={aedar} litur="#c8484a" dokk="#7a2026" ljos="#ff9a8a" birta={0.32} puls={0.5} hradi={0.9} />
    <Aed geo={slag} litur="#d8383a" dokk="#8a1a20" ljos="#ff9a8a" birta={0.34} puls={0.4} hradi={0.9} />
    <Aed geo={blaaed} litur={LIT.blaaed} dokk="#22408a" ljos="#9ac0ff" birta={0.34} puls={0.4} hradi={0.7} />
    <Aed geo={leidari} litur="#e8c89a" dokk="#a88050" birta={0.3} puls={0.15} hradi={0.6} />
    <Aed geo={taug} litur={LIT.taug} dokk="#c89a1a" ljos="#fff6b0" puls={bod === 'taug' ? 2.3 : 0.1} hradi={bod === 'taug' ? 3 : 0.5} />
    {(['ang', 'kal', 'acth'] as const).map((b) => <Fljot key={b} leid={SLAG} n={34} litur={BOD[b].litur} magn={() => (bod === b ? 1 : 0)} r={0.11} hradi={0.22} dreif={0.13}>{b === 'kal' ? undefined : <octahedronGeometry args={[0.15, 0]} />}</Fljot>)}
    {inn && <Fljot key={bod} leid={inn} n={22} litur={BOD[bod!].litur} magn={() => 0.9} r={0.09} hradi={0.3} dreif={0.12}>{bod === 'kal' ? undefined : <octahedronGeometry args={[0.13, 0]} />}</Fljot>}
    {VIRK.flatMap((l) => (FER[l].length ? FER[l] : (['hj', 'li', 'ny'] as const)).map((g) => <Fljot key={l + g} leid={leidUt(l, g)} n={l === 'net' ? 14 : 46} litur={LOG[l].litur} magn={() => L(l)} r={0.115} ljos={0.8} hradi={l === 'mergur' ? 0.32 : 0.17} dreif={0.13} />))}
    {/* Lifrin losar glúkósa */}
    <Fljot leid={LIFBL} n={50} litur="#ffd84a" magn={() => Math.min(1, 0.08 + L('mergur') + L('band') * 0.8)} r={0.12} hradi={0.22} dreif={0.13}><cylinderGeometry args={[0.11, 0.11, 0.06, 6]} /></Fljot>
    {/* Nýrað: natríum fer aftur í blóðið eða tapast í þvagið, og kalíum fer út þegar aldósterón er til staðar */}
    <Fljot leid={NYRBL} n={40} litur="#ffffff" magn={() => L('hnod')} r={0.1} hradi={0.24} dreif={0.12} />
    <Fljot leid={THVAG(0)} n={60} litur="#ffffff" magn={() => (burt.includes('hnod') ? 1 : 0.05)} r={0.1} hradi={0.26} dreif={0.13} />
    <Fljot leid={THVAG(0)} n={44} litur={BOD.kal.litur} magn={() => (burt.includes('hnod') ? 0 : L('hnod') * 0.9)} r={0.1} hradi={0.24} dreif={0.13} />
    {VIRK.map((l) => (!MJO || !bod || !svarad || valid === l) && <Merki key={l} position={ihnit(MJO && l === 'band' ? [4, -1, 0.03] : MJO && l === 'net' ? [-2.9, 0.4, 0.02] : STAD[l])} hlid={l === 'mergur' ? (MJO ? 0 : -170) : l === 'net' ? (MJO ? -26 : -78) : MJO ? 26 : 60} texti={LOG[l].n} flokkur={`lina ${burt.includes(l) ? 'daufur' : ''}`} onSmell={() => onVelja(l)} />)}
    {bod && <Merki position={bod === 'taug' ? TAUG[1] : SLAG[1]} hlid={bod === 'taug' ? (MJO ? 20 : 30) : MJO ? -20 : 40} texti={BOD[bod].n} flokkur="lina fremst" />}
    {hormonheiti && <Merki position={MJO ? U.mot : [U.mot[0], U.mot[1] - 1.1, 0.5]} texti={LOG[hormonheiti].h} flokkur="fremst" />}
    <Merki position={[U.hj[0], U.hj[1] + (MJO ? -1.7 : 1.7), 0.4]} texti="Hjarta" flokkur="daufur" /><Merki position={[U.li[0] + (MJO ? 0 : 0.2), U.li[1] + (MJO ? -1.4 : 1.7), 0.4]} texti="Lifur" flokkur="daufur" /><Merki position={[U.ny[0] + (MJO ? 0.3 : 1), U.ny[1] + (MJO ? -1.6 : -1.1), 0.4]} texti="Nýra" flokkur="daufur" />
  </group>
}

/* ---------- Klukkan sem knýr líkamann ---------- */
interface Stilling { mark: Gildi; svar: Virkt | null; an: boolean; burt: Virkt[]; syking: number }
function Hermir({ s, st }: { s: MutableRefObject<Stada>; st: MutableRefObject<Stilling> }) {
  useFrame((_, dt0) => {
    const dt = HR.stopp ? 0 : Math.min(dt0, 0.05), x = s.current, v = st.current, k = (h: number) => Math.min(1, dt * h); x.puls += dt
    const til = (l: Virkt, m: number, h: number) => { x.los[l] += (m - x.los[l]) * k(h) }
    if (!v.an) {
      // Adrenalín kemur í stuttri bylgju en sterarnir endast.
      til('mergur', v.svar === 'mergur' && x.puls < 3 ? 1 : 0, x.puls < 3 ? 3 : 0.28); for (const l of ['hnod', 'band', 'net'] as const) til(l, v.svar === l ? 1 : 0, 1.1)
      const a = x.los.mergur, h = v.svar === 'hnod' ? 0.35 : 0.9
      x.hj += (Math.min(1, v.mark.hj + 0.42 * a) - x.hj) * k(1.8); x.thr += (v.mark.thr - x.thr) * k(h); x.syk += (v.mark.syk - x.syk) * k(h); x.kal += (v.mark.kal - x.kal) * k(h)
      return
    }
    const vantar = (l: Virkt) => v.burt.includes(l), syk = v.syking > 0, vandi = v.burt.length > 0 || syk, d = dt / 1.7
    if (vandi) x.dagar = Math.min(14, x.dagar + d); if (syk) v.syking = Math.max(0, v.syking - dt)
    til('hnod', vantar('hnod') ? 0 : 0.45, 2); til('band', vantar('band') ? 0 : syk ? 1 : 0.35, 2); til('net', vantar('net') ? 0 : 0.35, 2); til('mergur', vantar('mergur') ? 0 : syk ? 0.4 : 0.14, 2)
    // Saltið tapast á nokkrum dögum en jafnar sig fljótt þegar lagið kemur aftur.
    x.salt += ((vantar('hnod') ? 0.1 : 1) - x.salt) * (vantar('hnod') ? Math.min(1, d / 4) : k(0.9))
    const kreppa = syk && vantar('band')
    x.kal += (0.5 + 0.55 * (1 - x.salt) - x.kal) * k(2); x.syk += ((vantar('band') ? (kreppa ? 0.12 : 0.28) : syk ? 0.62 : 0.5) - x.syk) * k(0.7)
    x.thr += ((kreppa ? 0.1 : 0.5 - 0.44 * (1 - x.salt) - (syk ? 0.05 : 0)) - x.thr) * k(1); x.hj += ((kreppa ? 0.85 : 0.5 + 0.3 * (1 - x.salt) + (syk ? 0.15 : 0)) - x.hj) * k(1)
  })
  return null
}

const ORD = (v: number) => (v < 0.22 ? 'mjög lágt' : v < 0.42 ? 'lágt' : v > 0.84 ? 'mjög hátt' : v > 0.6 ? 'hátt' : 'eðlilegt')
const MAELAR: [string, string][] = [['Hjartsláttur', '#ff7a8a'], ['Blóðþrýstingur', '#ffb09a'], ['Blóðsykur', '#ffd84a'], ['Kalíum í blóði', BOD.kal.litur]]
const HRADI = (v: number) => (v > 0.84 ? 'mjög hraður' : v > 0.6 ? 'hraður' : v < 0.42 ? 'hægur' : 'eðlilegur'), KK = (v: number) => (v < 0.22 ? 'mjög lágur' : v < 0.42 ? 'lágur' : v > 0.84 ? 'mjög hár' : v > 0.6 ? 'hár' : 'eðlilegur')
const lesaMaela = (x: Stada): [number, string][] => [[x.hj, HRADI(x.hj)], [x.thr, KK(x.thr)], [x.syk, KK(x.syk)], [x.kal, ORD(x.kal)]]
const HORN: Horn = MJO ? { fra: [0, 1, 39], a: [0, -2.6, 0] } : { fra: [0, 0.6, 29], a: [0, 0.4, 0] }

export default function Stjornin({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<'bod' | 'an'>(() => undirslod(['bod', 'an'] as const, 'bod'))
  const [i, setI] = useState(0), [j, setJ] = useState(0), [svar, setSvar] = useState<Virkt | null>(null), [buid, setBuid] = useState<number[]>([])
  const [burt, setBurt] = useState<Virkt[]>([]), [mynd, setMynd] = useState<Mynd>('heilt'), [syk, setSyk] = useState(false)
  const s = useRef<Stada>(nyStada()), A = ATVIK[i], S = A.s[j], rett = svar === S.lag, sidasta = j === A.s.length - 1
  const st = useRef<Stilling>({ mark: EDL, svar: null, an: false, burt: [], syking: 0 })
  Object.assign(st.current, { an: syn === 'an', svar, burt, mark: { ...EDL, ...S.vandi, ...(rett ? S.lausn : {}) } })

  const fara = (n: number) => { setI(n); setJ(0); setSvar(null) }
  const svara = (l: Virkt) => { if (rett) { if (l === S.lag) s.current.puls = 0; return } s.current.puls = 0; setSvar(l); if (l === S.lag && sidasta) setBuid((b) => [...new Set([...b, i])]) }
  const hreinsa = () => { setBurt([]); setSyk(false); st.current.syking = 0; s.current = nyStada() }
  const taka = (l: Virkt) => { const n = burt.includes(l) ? burt.filter((x) => x !== l) : [...burt, l]; setBurt(n); s.current.dagar = 0 }
  // Textinn fylgir stöðunni í líkamanum.
  useEffect(() => {
    if (syn !== 'an') return
    return tifa(() => {
      const v = st.current, x = s.current, sy = v.syking > 0, u = (l: Virkt) => v.burt.includes(l); setSyk(sy); if (!sy && !v.burt.length) x.dagar = 0
      setMynd(sy && u('band') ? 'kreppa' : u('hnod') ? (x.salt < 0.45 ? 'lost' : 'salt') : sy ? 'syking' : u('band') ? 'sykur' : u('net') ? 'andr' : u('mergur') ? 'mergur' : 'heilt')
    }, 200)
  }, [syn])
  const skipta = (x: 'bod' | 'an') => { hreinsa(); setMynd('heilt'); fara(i); setSyn(x) }

  const naest = ATVIK.findIndex((_, n) => n !== i && !buid.includes(n)), alltBuid = buid.length === ATVIK.length
  const M = AN[mynd]
  const blad = <><Takkar merki="Sýn" kostir={[['bod', 'Svaraðu boðinu'], ['an', 'Taktu lag burt']]} gildi={syn} velja={skipta} />
    {syn === 'bod' ? <>
      <div className="valkostir i-rod" role="group" aria-label="Atvik">{ATVIK.map((a, n) => <button key={a.n} type="button" aria-pressed={n === i} onClick={() => fara(n)}>{a.n}{buid.includes(n) ? ' ✓' : ''}</button>)}</div>
      <h2>{rett ? S.h : S.q}</h2>
      {rett ? <><Mal>{S.t} <H b={S.b} /></Mal><p className="talning">{LOG[S.lag].h}: {S.hve.toLowerCase()}</p></> : <>
        <Mal>{S.x} <H b={S.xb} /></Mal>
        {svar ? <><p className="domur rangt">{LOG[svar].h} leysir þetta ekki</p><Mal className="smatt">{RANGT[svar].t} <H b={RANGT[svar].b} /></Mal></> : <p className="talning">Þú ert nýrnahettan. Hvaða lag svarar?</p>}
        <div className="valkostir i-rod" role="group" aria-label="Lag">{VIRK.map((l) => <button key={l} type="button" aria-pressed={svar === l} onClick={() => svara(l)}>{LOG[l].n}</button>)}</div></>}
      <Maelar merki={MAELAR} f={() => lesaMaela(s.current)} />
      {rett && <div className="takkar">{!sidasta ? <button type="button" className="adal" onClick={() => { setJ(j + 1); setSvar(null) }}>Hvað svo?</button> : alltBuid ? <button type="button" className="adal" onClick={() => skipta('an')}>Taktu lag burt</button> : <button type="button" className="adal" onClick={() => fara(naest)}>Næsta atvik</button>}{S.lag === 'mergur' && <button type="button" onClick={() => { s.current.puls = 0 }}>Losa aftur</button>}</div>}
      {rett && sidasta && alltBuid && <Mal className="smatt">Þú svaraðir öllum boðunum. Sjáðu nú hvað gerist þegar lag vantar.</Mal>}</>
      : <>
      <h2>{M.h}</h2><Mal>{M.t} {M.b && <H b={M.b} />}</Mal>
      <div className="valkostir i-rod" role="group" aria-label="Lög sem eru til staðar">{VIRK.map((l) => <button key={l} type="button" aria-pressed={!burt.includes(l)} onClick={() => taka(l)}>{LOG[l].h}</button>)}</div>
      <Maelar merki={[['Tími', '#c8b8b0'], ...MAELAR]} f={() => [[s.current.dagar / 14, s.current.dagar ? `dagur ${Math.max(1, Math.ceil(s.current.dagar))}` : ''], ...lesaMaela(s.current)]} />
      <div className="takkar"><button type="button" className="adal" disabled={syk} onClick={() => { st.current.syking = SYKING; setSyk(true) }}>{syk ? 'Sýking í gangi' : 'Bæta við sýkingu'}</button><button type="button" onClick={hreinsa}>Byrja aftur</button></div></>}
    <ul className="lykill i-rod">{([['Glúkósi', '#ffd84a'], ['Natríum', '#ffffff'], ['Kalíum', BOD.kal.litur]] as const).map(([n, c]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul></>
  return <Leiksvid {...ramma} lykill={`${syn}${i}${j}${svar}${mynd}`} blad={blad}>
    <Strigi key="s" horn={HORN} hlidrun={0.12} min={8} max={80} ljomi={0.22} lysing="Nýrnahetta skorin í sundur, tengd hjarta, lifur og nýra með æðum"><Suspense fallback={null}>
      <Hermir s={s} st={st} />
      <Svidid s={s} bod={syn === 'bod' ? S.bod : syk ? 'acth' : null} svarad={syn === 'bod' ? rett : !burt.includes('band')} valid={syn === 'bod' ? svar ?? undefined : undefined} burt={syn === 'an' ? burt : []} onVelja={syn === 'bod' ? svara : taka} hormonheiti={syn === 'bod' ? svar : null} />
    </Suspense></Strigi>
  </Leiksvid>
}

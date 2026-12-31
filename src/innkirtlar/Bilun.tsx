import { Suspense, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, type P3 } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { HR } from '../svid/hradi'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { geislar } from './eggbu'
import { Vefurinn } from './Eggbuvefur'
import { EFRI, NEDRI } from './hlutar'
import { JOD } from './Hormonid'
import { Hals, K, MJO, Skorin, type Gerd } from './Likon'
import { HLIT } from './Nyrnahettan'

const SYNIR = [['graves', 'Graves'], ['jod', 'Joðskortur'], ['hashimoto', 'Hashimoto'], ['addison', 'Addison'], ['cushing', 'Cushing'], ['conn', 'Conn'], ['feo', 'Feókrómócýtóma']] as const
type Syn = (typeof SYNIR)[number][0]
const THYR = '#ffe07a', TSHL = '#8ab4ff', ACTHL = '#ff6a9a', MOT = '#f4ecff', EITIL = '#7aa8ff', THRYST = '#ff8a6a'
type Tolur = Record<string, number>
/** Gildi sem mælarnir og senan elta mjúkt. */
function Elta({ t, mark }: { t: MutableRefObject<Tolur>; mark: Tolur }) { useFrame((_, dt) => { const k = Math.min(1, (HR.stopp ? HR.raun : Math.min(dt, 0.05)) * 1.3); for (const x in mark) t.current[x] = (t.current[x] ?? mark[x]) + (mark[x] - (t.current[x] ?? mark[x])) * k }); return null }

/** Mótefni: Y úr þremur stöfum. */
const motefni = () => mergeGeometries([new THREE.CapsuleGeometry(0.045, 0.22, 4, 10).translate(0, -0.13, 0), new THREE.CapsuleGeometry(0.045, 0.2, 4, 10).rotateZ(0.7).translate(-0.09, 0.09, 0), new THREE.CapsuleGeometry(0.045, 0.2, 4, 10).rotateZ(-0.7).translate(0.09, 0.09, 0)])!
/** Hormón sem streyma úr eggbúinu. */
const Ut = ({ h, magn }: { h: MutableRefObject<number>; magn: () => number }) => <Agnir n={170} litur={THYR} ljos={0.8} f={(i, t, o) => { if (slembi(i, 3) > magn()) return false; const [, r1] = geislar(h.current), w = i * 2.4 + 0.3, u = (slembi(i, 4) + t * 0.1) % 1, r = r1 - 0.3 + u * 1.1; o.position.set(Math.cos(w + u * 0.12) * r, Math.sin(w + u * 0.12) * r, 0.36 + 0.2 * u); o.scale.setScalar(0.055 * Math.min(1, u * 6, (1 - u) * 5)) }}><sphereGeometry args={[1, 12, 10]} /></Agnir>
function Gravesvefur({ veik }: { veik: boolean }) {
  const h = useMjukt(veik ? 1 : 0.5, 1.1), m = useMjukt(veik ? 1 : 0, 1.2), g = useMemo(motefni, [])
  return <Vefurinn h={h}>
    <Ut h={h} magn={() => (veik ? 1.05 : 0.4)} />
    <Agnir n={30} litur={MOT} ljos={0.35} f={(i, t, o) => { const x = slembi(i, 1); if (x > m.current) return false; const [, r1] = geislar(h.current), w = (i / 30) * 6.283, fast = Math.min(1, m.current * 1.4 - x * 0.4), r = r1 + 0.3 + (1 - fast) * 3 + 0.03 * Math.sin(t * 2 + i); o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.42); o.rotation.z = w + Math.PI / 2; o.scale.setScalar(1.5) }}><primitive object={g} attach="geometry" /></Agnir>
    {veik && <Merki position={[Math.cos(2.35) * 3.75, Math.sin(2.35) * 3.75, 0.5]} hlid={-90} texti="Mótefni á TSH-viðtaka" flokkur="lina" />}{!MJO && <Merki position={[0, 0, 0.4]} texti="Colloid" flokkur="daufur" />}
  </Vefurinn>
}
const EITLAR = 260
function Hashimotovefur({ p }: { p: number }) {
  const h = useMjukt(0.5, 1), P = useMjukt(p, 1.4), eftir = useRef(1), magn = useRef(1), v = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => { eftir.current = Math.max(0.05, 1 - Math.max(0, P.current - 0.15) * 1.12); magn.current = Math.max(0.05, 1 - Math.max(0, P.current - 0.2) * 1.1) })
  const leid = (i: number, t: number, o: THREE.Object3D) => { const u = Math.max(0, Math.min(1, (P.current * 1.2 - 0.9 * (i / EITLAR)) * 6)); if (u < 0.01 || P.current < 0.04) return false; const w = i * 2.4, r = 3.9 - 1.9 * P.current * slembi(i, 5) + 0.9 * slembi(i, 6), ut = i % 3 === 0; v.set(Math.cos(w) * 4.1, Math.sin(w) * 4.1, 0); o.position.copy(v).lerp(ut ? new THREE.Vector3(Math.cos(w) * (4.4 + 2.4 * slembi(i, 7)), Math.sin(w) * (4.4 + 2 * slembi(i, 7)), 0.2) : new THREE.Vector3(Math.cos(w) * r, Math.sin(w) * r, 0.5 + 0.35 * slembi(i, 8)), u); o.position.x += 0.05 * Math.sin(t + i); o.position.y += 0.05 * Math.cos(t * 0.8 + i); o.scale.setScalar(u * (0.85 + 0.3 * slembi(i, 9))) }
  return <Vefurinn h={h} magn={magn} eftir={eftir}>
    <Ut h={h} magn={() => 0.45 * eftir.current * (eftir.current < 0.1 ? 0 : 1)} />
    <Agnir n={EITLAR} litur={EITIL} gegn={0.5} ljos={0.12} f={leid}><sphereGeometry args={[0.27, 18, 14]} /></Agnir><Agnir n={EITLAR} litur="#3e4ea8" ljos={0.15} f={leid}><sphereGeometry args={[0.2, 16, 12]} /></Agnir>
    {p > 0.2 && <Merki position={[-2.9, 2.6, 0.7]} hlid={-90} texti="Eitilfrumur" flokkur="lina" />}
  </Vefurinn>
}
/** Hálsinn með stækkuðum kirtli. Joð berst með slagæðunum. */
function Halsinn({ staerd, jod, litur }: { staerd: number; jod?: number; litur?: string }) {
  const leidir = useMemo(() => [EFRI[0], NEDRI[0]].flatMap((p) => [1, -1].map((s) => p.map(([x, y, z]): P3 => [x * s * K, (y - 5.25) * K, z * K + 0.35]))), []), m = useMjukt(jod ?? 0, 1.5)
  return <group><Hals staerd={staerd} litur={litur} />{jod !== undefined && leidir.map((l, i) => <Fljot key={i} leid={l} n={22} litur={JOD} magn={() => m.current} r={0.13} hradi={0.22} dreif={0.1} ljos={0.7} />)}{staerd > 1.7 && <Merki position={[-3, 0.8, 4]} hlid={-110} texti="Struma" flokkur="lina" />}</group>
}

/* ---------- Nýrnahettan ---------- */
function Aexli({ p, r, litur, dokk, til }: { p: P3; r: number; litur: string; dokk: string; til: boolean }) {
  const s = useMjukt(til ? 1 : 0, 1.6), g = useRef<THREE.Group>(null), geo = useMemo(() => { const x = new THREE.IcosahedronGeometry(1, 24), P = x.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const k = 1 + 0.07 * Math.sin(v.x * 4 + 1) * Math.sin(v.y * 3.6) + 0.05 * Math.sin(v.z * 5 + v.x * 3); P.setXYZ(i, v.x * k, v.y * k, v.z * k * 0.8) } x.computeVertexNormals(); return x }, [])
  useFrame(() => { if (g.current) { g.current.visible = s.current > 0.02; g.current.scale.setScalar(Math.max(0.001, s.current * r)) } })
  return <group ref={g} position={p}><Hluti geo={geo} gerd={{ a: litur, b: dokk, tid: 2.2, hryf: 0.03, blodrur: 0.4, btid: 4, gljai: 0.6 }} /></group>
}
interface Flaedi { acth: number; kort: number; ald: number; adr: number }
function Hettan({ gerd, f, eitlar = 0, kort, acth, children }: { kort: boolean; acth: boolean; gerd: Gerd; f: MutableRefObject<Tolur>; eitlar?: number; children?: ReactNode }) {
  const E = useMjukt(eitlar, 1.2), m = (k: keyof Flaedi) => () => f.current[k] ?? 0
  const eitill = (i: number, t: number, o: THREE.Object3D) => { const u = Math.max(0, Math.min(1, (E.current * 1.2 - 0.9 * slembi(i, 1)) * 5)); if (u < 0.01) return false; const s = slembi(i, 2) * 2 - 1, x = s * 4.6, y = 3.4 - Math.abs(s) ** 1.4 * 5.6, w = i * 2.4, r = (0.62 + 0.4 * slembi(i, 3)) * (0.8 + 0.85 * (1 - Math.abs(s))); o.position.set(x + Math.cos(w) * r, y + Math.sin(w) * r, 0.25 + 2.5 * (1 - u)); o.position.x += 0.04 * Math.sin(t + i); o.scale.setScalar(u) }
  return <group rotation={[0, 0.1, 0]}><Skorin gerd={gerd} />{children}
    <Fljot leid={[[1.5, 8, 0.8], [0.8, 6, 0.9], [0.1, 4.6, 0.9], [-0.2, 3.7, 0.6]]} n={60} litur={ACTHL} magn={m('acth')} hradi={0.16} dreif={0.35}><octahedronGeometry args={[0.13, 0]} /></Fljot>
    {([[HLIT.kort, 'kort', 0.4], [HLIT.ald, 'ald', -0.5]] as const).map(([c, k, x]) => [-1, 1].map((h) => <Fljot key={c + h} leid={[[h * 2.6 + x * 0.3, 1.1, 0.4], [h * 1.4 + x * 0.4, 0, 0.8], [h * 0.4 + x, -2, 0.9], [x, -6.4, 0.6]]} n={56} litur={c} magn={m(k)} r={0.09} hradi={0.14} dreif={0.26} />))}
    <Fljot leid={[[0, 2.6, 0.5], [0, 1, 0.9], [0, -2, 1], [0, -6.6, 0.8]]} n={150} litur={HLIT.adr} magn={m('adr')} r={0.09} hradi={0.3} dreif={0.42} />
    <Agnir n={150} litur={EITIL} gegn={0.55} ljos={0.12} f={eitill}><sphereGeometry args={[0.17, 16, 12]} /></Agnir><Agnir n={150} litur="#3e4ea8" ljos={0.15} f={eitill}><sphereGeometry args={[0.12, 14, 10]} /></Agnir>
    {!MJO && <>{acth && <Merki position={[1, 6.4, 0.9]} hlid={60} texti="ACTH" flokkur="lina" />}{kort && <Merki position={[0.4, -4, 0.9]} hlid={90} texti="Kortisól" flokkur="lina" />}</>}
  </group>
}
type Orsok = 'lyf' | 'dingull' | 'borkur'
const VEFUR: Horn = { fra: MJO ? [-3, 2, 24] : [-4.5, 2.4, 17], a: [0, MJO ? -2.6 : 0, 0] }, HALSHORN: Horn = { fra: MJO ? [-6, 3, 38] : [-8, 3, 28], a: [0, MJO ? -3 : 0.2, 1] }, HETTUHORN: Horn = { fra: MJO ? [-3, 2, 31] : [-5, 2.6, 24], a: [0, MJO ? -2.6 : 0.2, 0] }
export default function Bilun({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn0] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'graves')), [hals, setHals] = useState(false), [veik, setVeik] = useState(true), [p, setP] = useState(0.5), [jod, setJod] = useState(0.1), [orsok, setO] = useState<Orsok>('lyf'), [alag, setAlag] = useState(false), [kast, setKast] = useState(0), t = useRef<Tolur>({}), kastTimi = useRef(99)
  const setSyn = (x: Syn) => { setSyn0(x); setVeik(true); setP(0.5); setAlag(false); setHals(false); t.current = {} }
  const T = (m: [string, string, string][]) => <Maelar merki={m.map(([n, , c]) => [n, c])} f={() => m.map(([, k]) => [t.current[k] ?? 0])} />
  // Markgildi mælanna. 0,4 er venjulegt gildi.
  const add = Math.max(0, 1 - p * 1.1), cus = { lyf: { acth: 0.02, eigid: 0.03, blod: 0.95 }, dingull: { acth: 0.95, eigid: 0.95, blod: 0.95 }, borkur: { acth: 0.02, eigid: 0.95, blod: 0.95 } }[orsok]
  const mark: Tolur = syn === 'graves' ? (veik ? { tsh: 0.02, t4: 0.95, mot: 0.85 } : { tsh: 0.4, t4: 0.4, mot: 0 }) : syn === 'jod' ? { jod, t4: 0.16 + 0.24 * Math.min(1, jod * 2.4), tsh: 0.4 + 0.58 * Math.max(0, 1 - jod * 2.4) } : syn === 'hashimoto' ? { t4: 0.42 - 0.4 * Math.max(0, p - 0.3) / 0.7, tsh: 0.4 + 0.58 * Math.max(0, p - 0.25) / 0.75, mot: 0.2 + 0.7 * p }
    : syn === 'addison' ? { acth: 0.35 + 0.6 * Math.max(0, 1 - add * 1.3), kort: 0.4 * Math.min(1, add * 1.3) * (alag && p < 0.3 ? 2.3 : 1), ald: 0.4 * Math.min(1, add * 1.3), thorf: alag ? 0.95 : 0.35 } : syn === 'cushing' ? (alag && orsok === 'lyf' ? { acth: 0.08, kort: 0.03, ald: 0.35, blod: 0.04 } : { acth: cus.acth, kort: cus.eigid, ald: 0.35, blod: cus.blod }) : syn === 'conn' ? { acth: 0.35, kort: 0.35, ald: veik ? 0.95 : 0.35, ren: veik ? 0.03 : 0.4, kal: veik ? 0.14 : 0.4, bth: veik ? 0.85 : 0.4 } : { acth: 0.3, kort: 0.3, ald: 0.25 }
  const B: Record<Syn, ReactNode> = {
    graves: <><h2>{veik ? 'Mótefni þykjast vera TSH' : 'TSH stýrir hraðanum'}</h2><Mal>{veik ? hals ? <>Kirtillinn verður tvisvar til þrisvar sinnum stærri og hver fruma losar margfalt meira. <H b="Gu 916" /></> : <>Mótefnin setjast á TSH-viðtakann og kveikja á honum í allt að 12 klukkustundir, en TSH í um eina. Frumurnar verða háar og colloidið étið í jöðrunum. <H b="Gu 916; Ro 727" /></> : <>Heiladingullinn losar passlega mikið TSH og hættir þegar nóg er af T3 og T4. <H b="Gu 915" /></>}</Mal>
      <Takkar merki="Ástand" kostir={[['nei', 'Heilbrigt'], ['ja', 'Graves-sjúkdómur']]} gildi={veik ? 'ja' : 'nei'} velja={(x) => setVeik(x === 'ja')} /><Takkar merki="Sýn" kostir={[['vefur', 'Vefurinn'], ['hals', 'Hálsinn']]} gildi={hals ? 'hals' : 'vefur'} velja={(x) => setHals(x === 'hals')} />{T([['Mótefni', 'mot', MOT], ['T3 og T4', 't4', THYR], ['TSH', 'tsh', TSHL]])}
      <Mal className="smatt">Fólki verður heitt, það léttist, svitnar, skelfur og sefur illa. Augun geta líka þrýst fram. <H b="Gu 916" /></Mal></>,
    jod: <><h2>{jod < 0.25 ? 'Kirtilinn vantar hráefni og hann stækkar' : jod < 0.45 ? 'Kirtillinn rétt heldur í við þörfina' : 'Nóg joð'}</h2><Mal>{jod < 0.45 ? <>Án joðs verður lítið af T3 og T4. TSH helst því hátt og kirtilfrumurnar losa stöðugt þýróglóbúlín. Kirtillinn getur orðið 10 til 20 sinnum stærri. <H b="Gu 917" /></> : <>Líkaminn þarf um 1 mg af joði á viku. Víða er því bætt í matarsalt til að koma í veg fyrir skort. <H b="Gu 907" /></>}</Mal>
      <Sledi n="Joð í fæðu" v={jod} set={setJod} gildi={jod < 0.25 ? 'lítið' : jod < 0.45 ? 'í lægri kantinum' : 'nóg'} />{T([['Joð', 'jod', JOD], ['T3 og T4', 't4', THYR], ['TSH', 'tsh', TSHL]])}
      <Mal className="smatt">Stækkaður skjaldkirtill kallast struma. Mjög stór struma getur þrengt að öndun. Ef barn fæðist án skjaldkirtilshormóna þarf meðferð innan fárra vikna til að vernda þroska heilans. <H b="Gr 1021; Gu 918" /></Mal></>,
    hashimoto: <><h2>{p < 0.15 ? 'Heilbrigð eggbú' : p < 0.6 ? 'Ónæmiskerfið ræðst á eggbúin' : 'Fáar frumur eru eftir'}</h2><Mal>{p < 0.15 ? <>Frumurnar mynda heilt lag og colloidið er fullt af hormónum. <H b="Gu 907" /></> : p < 0.6 ? <>Eitilfrumur safnast í kirtilinn og drepa frumurnar smám saman. Mótefni gegn próteinum kirtilsins finnast líka í blóðinu. <H b="Ro 724" /></> : <>T3 og T4 falla og TSH rýkur upp, en það eru engar frumur til að svara. Brennslan hægir á sér. <H b="Gu 917" /></>}</Mal>
      <Sledi n="Framvinda" v={p} set={setP} gildi={p < 0.15 ? 'engin' : p < 0.6 ? 'miðlungs' : 'mikil'} />{T([['Mótefni', 'mot', MOT], ['T3 og T4', 't4', THYR], ['TSH', 'tsh', TSHL]])}
      <Mal className="smatt">Hashimoto er algengasta orsök vanvirks skjaldkirtils þar sem nóg er af joði, og miklu algengara hjá konum. T4 í töflu verkar svo lengi að ein á dag heldur styrknum jöfnum. <H b="Ro 724, 726; Gu 918" /></Mal></>,
    addison: <><h2>{alag && p > 0.35 ? 'Líkaminn þolir ekki álagið' : p < 0.15 ? 'Heill börkur' : p < 0.55 ? 'Börkurinn eyðist' : 'Bæði kortisól og aldósterón vantar'}</h2><Mal>{alag && p > 0.35 ? <>Við veikindi eða slys þarf líkaminn miklu meira kortisól en venjulega. Kirtillinn getur ekki svarað og blóðþrýstingurinn hrynur. Þetta er bráð lífshætta. <H b="Gu 935" /></> : p < 0.15 ? <>Börkurinn getur margfaldað kortisól þegar á þarf að halda. <H b="Gu 932" /></> : p < 0.55 ? <>Í um 80% tilvika ræðst ónæmiskerfið á börkinn. Berklar og krabbamein geta líka eytt honum. <H b="Gu 934" /></> : <>Natríum og vatn tapast, kalíum hækkar og blóðþrýstingur lækkar. Hátt ACTH fylgir og húðin getur dökknað. <H b="Gu 934" /></>}</Mal>
      <Sledi n="Framvinda" v={p} set={setP} gildi={p < 0.15 ? 'engin' : p < 0.55 ? 'miðlungs' : 'mikil'} /><div className="takkar"><button type="button" className="adal" aria-pressed={alag} onClick={() => setAlag(!alag)}>{alag ? 'Enda álagið' : 'Hvað ef líkaminn lendir í álagi?'}</button></div>{T([['ACTH', 'acth', ACTHL], ['Kortisól', 'kort', HLIT.kort], ['Aldósterón', 'ald', HLIT.ald], ['Þörf fyrir kortisól', 'thorf', '#d8c8e8']])}</>,
    cushing: <><h2>{orsok === 'lyf' ? alag ? 'Kirtillinn vaknar ekki strax' : 'Lyfið svæfir börkinn' : orsok === 'dingull' ? 'Heiladingullinn heimtar meira' : 'Æxlið hlustar ekki á neinn'}</h2><Mal>{orsok === 'lyf' ? alag ? <>Eftir langa meðferð er börkurinn rýr. Ef lyfinu er hætt skyndilega vantar kortisól og fólk getur veikst hættulega. Þess vegna er skammturinn trappaður niður. <H b="Gu 933; Ro 757" /></> : <>Sykursterar hemja ACTH. Zona fasciculata og zona reticularis rýrna en zona glomerulosa heldur sér. <H b="Ro 753, 754; GG 1211" /></> : orsok === 'dingull' ? <>Lítið æxli í heiladingli losar ACTH í sífellu. Báðar nýrnahettur þykkna og losa of mikið kortisól. Þetta heitir Cushing-sjúkdómur. <H b="Gu 935; Ro 754" /></> : <>Æxli í berkinum losar kortisól á eigin spýtur. ACTH fellur og heilbrigði hluti barkarins rýrnar. <H b="Gu 935; Ro 754" /></>}</Mal>
      <Takkar merki="Orsök" kostir={[['lyf', 'Steralyf'], ['dingull', 'Heiladingulsæxli'], ['borkur', 'Æxli í berki']]} gildi={orsok} velja={(x) => { setO(x); setAlag(false) }} />{orsok === 'lyf' && <div className="takkar"><button type="button" className="adal" aria-pressed={alag} onClick={() => setAlag(!alag)}>{alag ? 'Byrja aftur á lyfinu' : 'Hvað ef lyfinu er hætt skyndilega?'}</button></div>}{T([['ACTH', 'acth', ACTHL], ['Sterar í blóði', 'blod', '#ffd08a'], ['Eigið kortisól', 'kort', HLIT.kort]])}
      <Mal className="smatt">Fita safnast á bol og andlit, húðin þynnist og fær slit, beinin veikjast og hjá 80% hækkar blóðþrýstingurinn. <H b="Gu 935, 936" /></Mal></>,
    conn: <><h2>{veik ? 'Of mikið aldósterón' : 'Æxlið er farið'}</h2><Mal>{veik ? <>Lítið æxli í berkinum losar aldósterón. Nýrun halda í natríum og missa kalíum. Blóðþrýstingur hækkar og renín fellur. <H b="Gu 936; Ro 755, 756" /></> : <>Þegar æxlið er tekið stýra renín og kalíum aftur aldósteróni. <H b="Gu 922; Ro 756" /></>}</Mal>
      <div className="takkar"><button type="button" className="adal" onClick={() => setVeik(!veik)}>{veik ? 'Hvað ef æxlið er tekið?' : 'Setja æxlið aftur'}</button></div>{T([['Aldósterón', 'ald', HLIT.ald], ['Renín', 'ren', '#8affd0'], ['Kalíum', 'kal', '#ff8a5a'], ['Blóðþrýstingur', 'bth', THRYST]])}
      <Mal className="smatt">Of lítið kalíum getur valdið vöðvaslappleika. Ólíkt kortisólæxli slekkur þetta æxli ekki á ACTH svo börkurinn í kring rýrnar ekki. <H b="Ro 756; Gu 936" /></Mal></>,
    feo: <><h2>{veik ? kast ? 'Adrenalíngusa hækkar þrýstinginn' : 'Æxli í mergnum' : 'Blóðþrýstingurinn jafnar sig'}</h2><Mal>{veik ? <>Æxlið er úr mergfrumum og losar adrenalín og noradrenalín án þess að taugin biðji um það. Þá rýkur blóðþrýstingurinn upp. Hjá öðrum er hann stöðugt hár. <H b="Ro 760, 761; RD 210" /></> : <>Þetta er ein af fáum orsökum háþrýstings sem hægt er að lækna með skurðaðgerð. <H b="Ro 760" /></>}</Mal>
      <div className="takkar">{veik && <button type="button" className="adal" onClick={() => { kastTimi.current = 0; setKast(kast + 1) }}>Koma af stað kasti</button>}<button type="button" onClick={() => { setVeik(!veik); setKast(0) }}>{veik ? 'Hvað ef æxlið er tekið?' : 'Setja æxlið aftur'}</button></div>{T([['Adrenalín', 'adr', HLIT.adr], ['Blóðþrýstingur', 'bth', THRYST]])}
      <Mal className="smatt">Um 10 til 15% eru utan nýrnahettna og álíka mörg beggja vegna. Um 10 til 20% mynda meinvörp. Allt að 40% tengjast erfðum. <H b="Ro 760" r={['siddiqui21', 'prinzi22', 'choi20']} /></Mal></>,
  }
  const gerd: Gerd = syn === 'addison' ? (p < 0.2 ? 'n' : p < 0.55 ? 'm' : 'a') : syn === 'cushing' ? (orsok === 'dingull' ? 's' : 'm') : 'n', skjald = syn === 'graves' || syn === 'jod' || syn === 'hashimoto', halssyn = syn === 'jod' || (syn === 'graves' && hals)
  return <Leiksvid {...ramma} lykill={`${syn}${hals}${veik}${orsok}${alag}`} blad={<><Takkar merki="Vandi" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />{B[syn]}</>}>
    <Strigi key={halssyn ? 'hals' : skjald ? syn : 'hetta'} horn={halssyn ? HALSHORN : skjald ? VEFUR : HETTUHORN} hlidrun={0.13} min={5} max={80} ljomi={0.22} lysing={SYNIR.find((x) => x[0] === syn)![1]}><Suspense fallback={null}>
      <Elta t={t} mark={mark} />
      {halssyn ? <Halsinn staerd={syn === 'jod' ? 1 + 1.15 * Math.max(0, 1 - jod * 2.2) : veik ? 1.38 : 1} jod={syn === 'jod' ? jod : undefined} litur={syn === 'graves' && veik ? '#e0503c' : undefined} /> : syn === 'graves' ? <Gravesvefur veik={veik} /> : syn === 'hashimoto' ? <Hashimotovefur p={p} />
        : <Hettan gerd={gerd} f={t} kort={(mark.kort ?? 0) > 0.1} acth={(mark.acth ?? 0) > 0.1} eitlar={syn === 'addison' ? Math.max(0, p - 0.1) : 0}>
          <Aexli til={syn === 'cushing' && orsok === 'borkur'} p={[3.3, 0.7, 0.1]} r={1.25} litur="#f0c050" dokk="#b0782a" /><Aexli til={syn === 'conn' && veik} p={[-3, 0.8, 0.15]} r={0.72} litur="#ffd84a" dokk="#c89020" /><Aexli til={syn === 'feo' && veik} p={[0.1, 2.35, 0.25]} r={1.3} litur="#b07a5a" dokk="#5c2030" />
          {syn === 'feo' && <Kast t={t} timi={kastTimi} veik={veik} />}
          {syn === 'cushing' && orsok === 'borkur' && <Merki position={[3.5, 1, 1]} hlid={90} texti="Æxli í berki" flokkur="lina" />}{syn === 'conn' && veik && <Merki position={[-3.1, 1, 0.8]} hlid={-90} texti="Aldósterónæxli" flokkur="lina" />}{syn === 'feo' && veik && <Merki position={[-0.6, 2.6, 1.2]} hlid={-120} texti="Feókrómócýtóma" flokkur="lina" />}{syn === 'addison' && p > 0.3 && <Merki position={[-3.4, 0.2, 0.6]} hlid={-90} texti="Eitilfrumur" flokkur="lina" />}
        </Hettan>}
    </Suspense></Strigi>
  </Leiksvid>
}
/** Kast: adrenalín rýkur upp og fjarar út, blóðþrýstingurinn eltir. */
function Kast({ t, timi, veik }: { t: MutableRefObject<Tolur>; timi: MutableRefObject<number>; veik: boolean }) {
  useFrame((_, dt0) => { const dt = HR.stopp ? 0 : Math.min(dt0, 0.05), x = t.current; timi.current += dt; const a = !veik ? 0.05 : timi.current < 3 ? 1 : 0.22; x.adr = (x.adr ?? 0.2) + (a - (x.adr ?? 0.2)) * dt * (a > 0.5 ? 1.6 : 0.5); x.bth = (x.bth ?? 0.45) + (0.36 + 0.6 * Math.max(0, x.adr - 0.05) - (x.bth ?? 0.45)) * dt * 1.8 })
  return null
}

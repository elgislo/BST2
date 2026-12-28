import { Suspense, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, useNet, type P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Nofn } from '../svid/Nofn'
import type { Vefjagerd } from '../svid/vefur'
import type { Nofnin } from './Profa'
import { BEIN, BRJOSK, MJO } from './Likon'

const V: Vefjagerd = { a: '#c2504c', b: '#7e2a30', tid: 3, hryf: 0.012, gljai: 0.5 }, HIMNA: Vefjagerd = { a: '#e6dcc4', b: '#bcae8e', tid: 3, hryf: 0.006, gljai: 0.4 }
/** ut segir hvert hluturinn færist þegar líkanið er dregið í sundur. */
/** p er staður nafnsins framan frá og pa aftan frá, ef hluturinn sést ekki á sama stað frá báðum hliðum. */
interface Hl { id: string; n: string; l: string; x: string; b: string; g: Vefjagerd; ut: P3; p: P3; pa?: P3; hl: -1 | 1 }
const HL: Hl[] = [
  { id: 'malbein', n: 'Málbein', l: 'Os hyoideum', x: 'Heldur barkakýlinu uppi og lyftir því þegar þú kyngir. Þá lokast öndunarvegurinn og vélindað opnast. Beinið tengist engu öðru beini, aðeins vöðvum og böndum.', b: 'Gr 1007, 1053; 132', g: BEIN, ut: [0, 1.9, 0], p: [-0.828, -7.818, 4.402], pa: [1.633, -7.537, 2.317], hl: -1 },
  { id: 'himna', n: 'Thyrohyoid membrane', l: 'Membrana thyrohyoidea', x: 'Tengir skjaldbrjóskið við málbeinið. Taug og æðar fara í gegnum hana inn í barkakýlið. Taugin ber skyn frá slímhúðinni niður að raddböndunum.', b: 'Gr 1053, 1056, 1068', g: HIMNA, ut: [0, 1.1, 0], p: [-1.681, -8.46, 2.49], pa: [-1.742, -8.059, 1.788], hl: -1 },
  { id: 'lok', n: 'Barkakýlislok', l: 'Epiglottis', x: 'Leggst yfir innganginn þegar þú kyngir, svo maturinn fari í vélindað en ekki í barkann. Það sveiflast niður af því að barkakýlið lyftist. Þetta er blaðlaga brjósk sem festist neðst innan á skjaldbrjóskið.', b: '432; Gr 1055, 1065', g: { a: '#ead9a0', b: '#bda466', tid: 3, gljai: 0.6 }, ut: [0, 1.5, -1.4], p: [-0.133, -7.024, 2.786], pa: [-0.281, -7.905, 2.819], hl: 1 },
  { id: 'skjoldur', n: 'Skjaldbrjósk', l: 'Cartilago thyroidea', x: 'Raddböndin eru fest innan á það að framan. Þegar það hallast fram strekkist á þeim og tónninn hækkar. Þetta eru tvær plötur sem mætast að framan. Hornið á milli þeirra er um 90° hjá körlum en 120° hjá konum og því sést það oft betur á körlum.', b: 'Gr 1054, 1059; Gu 474', g: BRJOSK, ut: [0, 0.3, 2.5], p: [-0.938, -9.839, 2.886], pa: [1.514, -9.801, 1.098], hl: -1 },
  { id: 'skjaldkonnu', n: 'Thyroarytenoid', l: 'Musculus thyroarytenoideus', x: 'Togar könnubrjóskin fram, svo raddböndin slakna og tónninn lækkar. Hann þrengir líka holið fyrir ofan raddböndin og hjálpar til við að loka innganginum.', b: 'Gu 474, 475; Gr 1063', g: V, ut: [0, 0.6, 1.1], p: [-0.821, -8.883, 2.656], pa: [0.485, -9.567, 2.202], hl: 1 },
  { id: 'lokvodvi', n: 'Aryepiglottic muscle', l: 'Musculus aryepiglotticus', x: 'Þrengir innganginn í barkakýlið, svo matur komist síður þar inn þegar þú kyngir. Hann liggur í fellingunni frá könnubrjóski að barkakýlisloki.', b: 'Gr 1063, 1065', g: V, ut: [0, 0.9, -0.5], p: [-0.816, -7.619, 2.62], pa: [0.594, -8.342, 2.283], hl: -1 },
  { id: 'horn', n: 'Corniculate og cuneiform cartilage', l: 'Cartilago corniculata, cartilago cuneiformis', x: 'Styrkja fellingarnar við innganginn. Þetta eru tvö pör af örsmáum brjóskum. Annað situr ofan á könnubrjóskunum en hitt hangir í himnunni framan við þau.', b: 'Gr 1056, 1059', g: BRJOSK, ut: [0, 0.9, -1.6], p: [-0.523, -9.222, 1.86], pa: [0.248, -9.521, 1.336], hl: 1 },
  { id: 'konnur', n: 'Könnubrjósk', l: 'Cartilago arytenoidea', x: 'Opna og loka raddböndunum. Þau snúast og renna til ofan á hringbrjóskinu og bera aftari enda raddbandanna með sér. Færist þau í sundur kemst loftið niður, mætist þau getur röddin myndast.', b: 'Gr 1059, 1064, 1065', g: { ...BRJOSK, a: '#8fd0e8', b: '#5a9ab8' }, ut: [0, 0.4, -1.6], p: [-0.542, -10.056, 1.638], pa: [-0.318, -9.742, 1.378], hl: -1 },
  { id: 'thver', n: 'Arytenoid muscles', l: 'Musculi arytenoidei', x: 'Draga könnubrjóskin hvort að öðru og loka opinu aftast á milli raddbandanna. Það þarf að vera lokað svo böndin titri þegar þú talar.', b: 'Gr 1063, 1065', g: V, ut: [0, 0.3, -2.7], p: [-0.192, -10.013, 1.264], pa: [0.07, -10.093, 1.154], hl: 1 },
  { id: 'opnari', n: 'Posterior cricoarytenoid', l: 'Musculus cricoarytenoideus posterior', x: 'Opnar raddböndin svo loftið komist niður í lungun, mest þegar þú andar djúpt. Enginn annar vöðvi sér um það, svo hann er ómissandi við öndun.', b: 'Gr 1062, 1064', g: { a: '#e07a3c', b: '#9a4418', tid: 3, hryf: 0.012, gljai: 0.5 }, ut: [0, -0.6, -2.6], p: [0.411, -10.992, 1.243], pa: [0.491, -10.93, 1.054], hl: -1 },
  { id: 'lokari', n: 'Lateral cricoarytenoid', l: 'Musculus cricoarytenoideus lateralis', x: 'Snýr könnubrjóskunum inn á við svo raddböndin mætast. Þá geta þau titrað og búið til röddina.', b: 'Gr 1062, 1065', g: { a: '#d8506a', b: '#8a2440', tid: 3, hryf: 0.012, gljai: 0.5 }, ut: [0, -0.5, 1], p: [-1.025, -10.871, 2.11], pa: [0.761, -10.408, 1.534], hl: 1 },
  { id: 'hringband', n: 'Cricothyroid ligament', l: 'Ligamentum cricothyroideum medianum', x: 'Tengir hringbrjóskið við skjaldbrjóskið. Það liggur grunnt undir húðinni og er neðan við raddböndin. Þess vegna er hægt að opna öndunarveginn þar í neyð ef allt er stíflað fyrir ofan.', b: 'Gr 1057, 1065', g: HIMNA, ut: [0, -0.7, 2.2], p: [-0.163, -11.411, 2.819], pa: [-0.111, -11.039, 3.008], hl: 1 },
  { id: 'hringskjaldar', n: 'Cricothyroid', l: 'Musculus cricothyroideus', x: 'Hallar skjaldbrjóskinu fram og strekkir á raddböndunum, svo tónninn hækkar. Hann er sá eini sem fær boð frá efri barkakýlistaug.', b: 'Gr 1062; Gu 474', g: { a: '#e8a03c', b: '#a8641a', tid: 3, hryf: 0.012, gljai: 0.5 }, ut: [0, -1, 2.4], p: [-0.896, -11.371, 2.623], pa: [1.166, -11.171, 1.595], hl: -1 },
  { id: 'hringur', n: 'Hringbrjósk', l: 'Cartilago cricoidea', x: 'Umlykur opið niður í barkann, sem er alltaf opið. Þetta er eina brjóskið sem nær allan hringinn. Könnubrjóskin sitja ofan á því. Það er eins og innsiglishringur, breitt að aftan og mjótt að framan.', b: 'Gr 1053, 1059', g: BRJOSK, ut: [0, -1.4, 0], p: [-0.187, -11.885, 2.776], pa: [-0.009, -10.908, 1.011], hl: 1 },
  { id: 'barki', n: 'Barki', l: 'Trachea', x: 'Leiðir loftið áfram niður í lungun. C-laga brjósk halda honum opnum, annars félli hann saman. Hann tekur við neðan við hringbrjóskið.', b: '433; Gr 1053', g: { a: '#d8a8a0', b: '#a8706c', tid: 2, hryf: 0.01, gljai: 0.6 }, ut: [0, -2.6, 0], p: [-0.532, -13.284, 2.369], pa: [0.25, -13.136, 1.106], hl: -1 },
]
type Verk = 'hvild' | 'opna' | 'loka' | 'strekkja' | 'slaka'
const VERK: Record<Verk, { n: string; h: string; x: ReactNode; v: string[]; snu: number; ut: number; halla: number }> = {
  hvild: { n: 'Hvíld', h: 'Raddböndin hálfopin', x: <>Svona standa raddböndin þegar þú andar rólega. Hvít strik sýna þau. Þau liggja frá horninu innan á skjaldbrjóskinu og aftur í könnubrjóskin. <H b="Gr 1057, 1064" /></>, v: [], snu: 0.12, ut: 0.03, halla: 0 },
  opna: { n: 'Opna', h: 'Einn vöðvi opnar', x: <>Þetta gerist þegar þú andar djúpt og þarft meira loft. Posterior cricoarytenoid snýr könnubrjóskunum út á við og böndin færast í sundur. <H b="Gr 1062, 1064" /></>, v: ['opnari'], snu: 0.62, ut: 0.1, halla: 0 },
  loka: { n: 'Loka', h: 'Könnubrjóskin snúast inn og renna saman', x: <>Þetta gerist þegar þú talar og þegar þú kyngir. Hliðlægi vöðvinn snýr þeim inn á við og arytenoid muscles draga þau hvort að öðru. <H b="Gr 1062, 1063, 1065" /></>, v: ['lokari', 'thver'], snu: -0.1, ut: -0.1, halla: 0 },
  strekkja: { n: 'Strekkja', h: 'Skjaldbrjóskið hallar fram', x: <>Þá lengist bilið aftur í könnubrjóskin. Böndin strekkjast og tónninn hækkar. <H b="Gr 1059, 1062; Gu 474" /></>, v: ['hringskjaldar', 'lokari'], snu: -0.1, ut: -0.1, halla: 0.2 },
  slaka: { n: 'Slaka', h: 'Könnubrjóskin dragast fram', x: <>Thyroarytenoid styttir bilið. Böndin slakna og tónninn lækkar. <H b="Gu 475" /></>, v: ['skjaldkonnu'], snu: -0.06, ut: -0.09, halla: -0.09 },
}
const VODN: Record<Verk, [string, P3, -1 | 1][]> = {
  hvild: [['Raddbönd', [-0.1, -10.3, 2.7], 1], ['Könnubrjósk', [0.5, -10.1, 1.5], -1], ['Skjaldbrjósk', [1.3, -9.4, 2.6], -1]],
  opna: [['Posterior cricoarytenoid', [0.6, -11, 1.15], -1], ['Könnubrjósk', [-0.6, -10.1, 1.5], 1], ['Raddband', [-0.25, -10.3, 2.5], 1]],
  loka: [['Arytenoid muscles', [0, -10.1, 1.1], 1], ['Lateral cricoarytenoid', [1, -10.7, 2], -1], ['Raddbönd', [-0.1, -10.3, 2.7], 1]],
  strekkja: [['Cricothyroid', [1.1, -11.2, 2.2], -1], ['Raddbönd', [-0.1, -10.3, 2.7], 1], ['Skjaldbrjósk', [-1.3, -9.4, 2.6], 1]],
  slaka: [['Thyroarytenoid', [0.75, -10, 2.6], -1], ['Raddbönd', [-0.1, -10.3, 2.7], 1]],
}
/** Miðja hvors könnubrjósks, festing raddbandsins á því og festingin að framan. Vinstri hlið er við +x. */
const KM: P3 = [0.46, -10.2, 1.55], RP: P3 = [0.2, -10.32, 1.96], HORNID: P3 = [0.04, -10.33, 3.22], LIDUR: P3 = [0, -11.3, 1.5]
function hlid(g: THREE.BufferGeometry, f: 1 | -1, m: P3) { const p = g.attributes.position, i = g.index!, u: number[] = []; for (let a = 0; a < i.count; a += 3) if (Math.sign(p.getX(i.getX(a)) + 0.06) === f) u.push(i.getX(a), i.getX(a + 1), i.getX(a + 2)); const n = g.clone(); n.setIndex(u); n.translate(-f * m[0], -m[1], -m[2]); return n }
/** Neðri endi barkans er rifinn í líkaninu sjálfu (skarð með oddum að aftan), svo hann er klipptur beint af fyrir ofan skarðið. */
const SKURDUR = -14.8
function stytta(a: THREE.BufferGeometry) {
  const c = a.clone(), p = c.attributes.position, i = c.index!, u: number[] = []
  // Þríhyrningar sem eru allir fyrir neðan skurðinn falla flatir og mynda odda, svo þeir fara.
  for (let t = 0; t < i.count; t += 3) if (Math.max(p.getY(i.getX(t)), p.getY(i.getX(t + 1)), p.getY(i.getX(t + 2))) >= SKURDUR) u.push(i.getX(t), i.getX(t + 1), i.getX(t + 2))
  c.setIndex(u)
  for (let t = 0; t < p.count; t++) p.setY(t, Math.max(p.getY(t), SKURDUR))
  c.computeVertexNormals(); return c
}
const FALIN = ['malbein', 'himna', 'barki', 'lok', 'horn', 'lokvodvi']
/** Hlutar sem sjást ekki frá hvorri hlið þegar líkanið er samsett. Í sundur sést allt frá báðum hliðum. Mælt með geislaprófi á sviðinu. */
const FALID = { framan: ['lokari', 'opnari', 'konnur', 'thver', 'horn', 'skjaldkonnu'], aftan: ['hringband'] }
/** Hlutar sem sjást betur aftan frá þegar líkanið er í sundur. Aðeins nafnaleikurinn notar listann. */
const LEIKUR_AFTAN = ['lok', 'lokvodvi', 'lokari', 'opnari', 'konnur', 'thver', 'horn', 'skjaldkonnu']
const hlid_ = (a: boolean) => (a ? 'aftan' : 'framan') as 'framan' | 'aftan'
function Likanid({ e, verk, valid, adeins, onVelja }: { e: number; adeins: boolean; verk: Verk; valid: string; onVelja?: (id: string) => void }) {
  const g0 = useNet('barkakyli'), g = useMemo((): Record<string, THREE.BufferGeometry> => ({ ...g0, barki: stytta(g0.barki) }), [g0]), E = useMjukt(e, 3), W = VERK[verk], snu = useMjukt(W.snu, 3.5), ut = useMjukt(W.ut, 3.5), halla = useMjukt(W.halla, 3), r = useRef<Record<string, THREE.Group | null>>({}), kn = useRef<(THREE.Group | null)[]>([]), bond = useRef<(THREE.Mesh | null)[]>([]), a = useMemo(() => new THREE.Vector3(), []), b = useMemo(() => new THREE.Vector3(), []), y = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  const k = useMemo(() => ([1, -1] as const).map((f) => ({ konna: hlid(g.konnur, f, KM), horn: hlid(g.horn, f, KM) })), [g]), cyl = useMemo(() => new THREE.CapsuleGeometry(1, 1, 8, 20), [])
  useFrame(() => {
    for (const x of HL) { const q = r.current[x.id]; q?.position.set(x.ut[0] * E.current, x.ut[1] * E.current, x.ut[2] * E.current) }
    const K = HL.find((x) => x.id === 'konnur')!.ut, S = HL.find((x) => x.id === 'skjoldur')!.ut, h = halla.current * (1 - E.current), c = Math.cos(h), n = Math.sin(h)
    const til = r.current.halli; if (til) { til.rotation.x = h; til.position.set(0, LIDUR[1] - (LIDUR[1] * c - LIDUR[2] * n), LIDUR[2] - (LIDUR[1] * n + LIDUR[2] * c)) }
    ;[1, -1].forEach((f, i) => {
      const u = ut.current, s = snu.current * f, q = kn.current[i]; q?.position.set(f * (KM[0] + u) + K[0] * E.current, KM[1] + K[1] * E.current, KM[2] + K[2] * E.current); if (q) q.rotation.y = s
      const dx = f * (RP[0] - KM[0]), dz = RP[2] - KM[2]; b.set(f * (KM[0] + u) + dx * Math.cos(s) + dz * Math.sin(s), RP[1] + K[1] * E.current, KM[2] - dx * Math.sin(s) + dz * Math.cos(s) + K[2] * E.current)
      const ay = HORNID[1] - LIDUR[1], az = HORNID[2] - LIDUR[2]; a.set(f * HORNID[0], LIDUR[1] + ay * c - az * n + S[1] * E.current, LIDUR[2] + ay * n + az * c + S[2] * E.current)
      const m = bond.current[i]; if (m) { const l = a.distanceTo(b); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(y, b.sub(a).normalize()); m.scale.set(0.045, l / 3, 0.045); m.scale.y = l / 3 }
    })
  })
  const birta = (id: string) => (verk === 'hvild' ? 1 : W.v.includes(id) ? 1 : ['skjoldur', 'himna', 'malbein', 'lok', 'lokvodvi', 'skjaldkonnu', 'hringband', 'barki'].includes(id) ? (id === 'skjoldur' ? 0.32 : 0.16) : HL.find((x) => x.id === id)!.g.a === V.a ? 0.25 : 1)
  const hluti = (x: Hl) => (verk !== 'hvild' || adeins) && FALIN.includes(x.id) ? null : <group key={x.id} ref={(q) => { r.current[x.id] = q }}>{x.id !== 'konnur' && x.id !== 'horn' && <Hluti geo={g[x.id]} gerd={x.g} birta={birta(x.id)} valid={valid === x.id || W.v.includes(x.id)} onVelja={onVelja && (() => onVelja(x.id))} />}</group>
  return <group scale={1.75} position={[0, 10.4 * 1.75, -2.2 * 1.75]}>
    <group ref={(q) => { r.current.halli = q }}>{HL.filter((x) => ['skjoldur', 'himna', 'malbein', 'lok'].includes(x.id)).map(hluti)}</group>{HL.filter((x) => !['skjoldur', 'himna', 'malbein', 'lok'].includes(x.id)).map(hluti)}
    {k.map((x, i) => <group key={i} ref={(q) => { kn.current[i] = q }}><Hluti geo={x.konna} gerd={HL.find((q) => q.id === 'konnur')!.g} valid={valid === 'konnur'} onVelja={onVelja && (() => onVelja('konnur'))} />{!adeins && <Hluti geo={x.horn} gerd={BRJOSK} valid={valid === 'horn'} onVelja={onVelja && (() => onVelja('horn'))} />}</group>)}
    {[0, 1].map((i) => <mesh key={i} ref={(q) => { bond.current[i] = q }} geometry={cyl} raycast={() => null}><meshPhysicalMaterial color="#fff4e2" emissive="#fff0d8" emissiveIntensity={0.25} roughness={0.3} clearcoat={1} envMapIntensity={0.4} /></mesh>)}
  </group>
}
type Syn = 'hlutar' | 'vodvar'
const HORN: Record<string, Horn> = { framan: { fra: MJO ? [-9, 5, 34] : [-11.2, 6.9, 27.2], a: [0, MJO ? -2.6 : -0.45, 0] }, aftan: { fra: MJO ? [10, 5, -34] : [12.8, 6.7, -30.4], a: [0, MJO ? -2.6 : -1.3, 0] }, framanS: { fra: MJO ? [-14, 7, 50] : [-18.7, 8, 44.1], a: [0, MJO ? -4 : -1.2, 0] }, aftanS: { fra: MJO ? [14, 7, -50] : [19.5, 8, -44.1], a: [0, MJO ? -4 : -1.2, 0] }, ofan: { fra: [0, 16, MJO ? -3.4 : -4], a: [0, 0, MJO ? -1.2 : 0.4] } }
const NEDRI: P3 = [0, 10.4, -2.2]
const KONNUR = HL.find((x) => x.id === 'konnur')!
/** Staður nafnsins í heiminum. Hornbrjóskin hreyfast með könnubrjóskunum. */
const stadur = (x: Hl, e: number, aftan: boolean): P3 => { const u = x.id === 'horn' ? KONNUR.ut : x.ut, p = aftan && x.pa ? x.pa : x.p; return [0, 1, 2].map((i) => (p[i] + u[i] * e + NEDRI[i]) * 1.75) as P3 }
const leikurAftan = (id: string | null) => !!id && LEIKUR_AFTAN.includes(id)
/** Nöfn á hlutunum. Með `spurt` sést aðeins hlutinn sem spurt er um, með spurningarmerki þar til búið er að svara. */
export function Nafnasyn({ e, aftan, valid, onSmell, spurt }: { e: number; aftan: boolean; valid: string | null; onSmell: (id: string) => void; spurt?: 'nafn' | 'svar' }) {
  const f = aftan ? -1 : 1, adeins = MJO || !!spurt
  const listi = HL.filter((x) => x.id === valid || (!adeins && (e > 0.45 || !FALID[hlid_(aftan)].includes(x.id)))).map((x) => ({ id: x.id, p: stadur(x, e, aftan), texti: spurt === 'nafn' ? '?' : x.n, hlid: x.hl * f, bent: x.id === valid }))
  return <Nofn key={String(aftan)} listi={listi} onSmell={onSmell} jadar={40} />
}
/** Líkanið í sundur fyrir nafnaleikinn í Prófa mig. */
function Sena({ valid, spurt, smella }: { valid: string | null; alla: boolean; spurt: boolean; smella: (id: string) => void }) {
  return <><Likanid adeins={false} e={1} verk="hvild" valid={valid ?? ''} onVelja={smella} /><Nafnasyn e={1} aftan={leikurAftan(valid)} valid={valid} spurt={spurt ? 'nafn' : 'svar'} onSmell={smella} /></>
}
/** Nafnaleikurinn í Prófa mig. Kaflinn sendir hann inn í Raddkafli.tsx. */
export const NOFN: Nofnin = { titill: 'Nöfnin á barkakýlinu', hlutar: HL.map(({ id, n, x, b }) => ({ id, n, x, b })), horn: (id) => HORN[leikurAftan(id) ? 'aftanS' : 'framanS'], lysing: 'Barkakýlið tekið í sundur', Sena }
export default function Barkakylid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['hlutar', 'vodvar'] as const, 'hlutar')), [v, setV] = useState('allt'), [e, setE] = useState(0), [aftan, setA] = useState(false), [verk, setVerk] = useState<Verk>('opna'), h = HL.find((x) => x.id === v)
  const vodvar = syn === 'vodvar'
  // Hlutur sem sést ekki frá núverandi hlið samsettur: líkanið snýst að honum. Sami hlutur smelltur aftur fer í heildina.
  const velja = (id: string) => {
    if (id === v || id === 'allt') return setV('allt')
    setV(id)
    if (e <= 0.45 && FALID[hlid_(aftan)].includes(id)) setA(!aftan)
  }
  const skipta = (x: Syn) => { setSyn(x); setV('allt') }
  const W = VERK[verk], takki = <Takkar merki="Sýn" kostir={[['hlutar', 'Hlutarnir'], ['vodvar', 'Vöðvarnir að verki']]} gildi={syn} velja={skipta} />
  const blad = vodvar ? <>{takki}<h2>{W.h}</h2><Mal>{W.x}</Mal><Takkar merki="Verk" kostir={(Object.keys(VERK) as Verk[]).map((x) => [x, VERK[x].n])} gildi={verk} velja={setVerk} />
    <Mal className="smatt">Horft er ofan frá og framhliðin snýr upp. Raddbandataugin stýrir öllum þessum vöðvum nema þeim sem strekkir. Skaddist hún verður röddin fyrst hás og getur svo horfið. <H b="Gr 1034, 1062" /></Mal></>
    : <>{takki}
      {h ? <><h2>{h.n}</h2>{h.l && <p className="latina">{h.l}</p>}<Mal>{h.x} <H b={h.b} /></Mal></>
        : <><h2>Barkakýlið ver lungun og býr til röddina</h2>
          <Mal>Barkakýlið er loka á öndunarveginum. Það er opið þegar þú andar en lokast þegar þú kyngir, svo matur og drykkur fari ekki ofan í lungun. Komist eitthvað annað en loft þangað inn hóstarðu. <H b="432; Gr 1052, 1065" /></Mal>
          <Mal>Röddin verður til þegar loft frá lungunum þrýstist á milli lokaðra raddbanda og þau titra. Barkakýlið er úr níu brjóskum sem vöðvar hreyfa. Það hangir í málbeininu framan á hálsinum, á milli koks og barka. <H b="Gr 1052, 1053, 1065; 432" /></Mal></>}
      {MJO && <Takkar merki="Hlutar" kostir={[['allt', 'Allt barkakýlið'], ...HL.map((x) => [x.id, x.n] as [string, string])]} gildi={v} velja={velja} />}
      <Sledi n="Taka í sundur" v={e} set={setE} gildi={e < 0.05 ? 'saman' : e > 0.95 ? 'allt í sundur' : 'á milli'} />
      <div className="takkar s-val">{!MJO && h && <button type="button" onClick={() => setV('allt')}>Allt barkakýlið</button>}<button type="button" aria-pressed={aftan} onClick={() => setA(!aftan)}>{aftan ? 'Skoða framan frá' : 'Skoða aftan frá'}</button></div>
      {!h && <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir.</Mal>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${v}${verk}`} blad={blad}>
    <Strigi horn={vodvar ? HORN.ofan : HORN[hlid_(aftan) + (e > 0.45 ? 'S' : '')]} hlidrun={0.12} min={5} max={90} ljomi={0.2} lysing="Barkakýlið úr brjóskum, böndum og vöðvum"><Suspense fallback={null}>
      <Likanid adeins={vodvar} e={vodvar ? 0 : e} verk={vodvar ? verk : 'hvild'} valid={vodvar ? '' : h ? v : ''} onVelja={vodvar ? undefined : velja} />
      {vodvar && !MJO && <Nofn key={verk} listi={VODN[verk].map(([texti, p, hlid], i) => ({ id: texti, p: p.map((x, k) => (x + NEDRI[k]) * 1.75) as P3, texti, hlid, bent: i === 0 }))} onSmell={() => {}} jadar={40} />}
      {!vodvar && <Nafnasyn e={e} aftan={aftan} valid={h ? v : null} onSmell={velja} />}
    </Suspense></Strigi>
  </Leiksvid>
}

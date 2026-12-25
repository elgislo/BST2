import { Suspense, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, useNet, type P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import type { Vefjagerd } from '../svid/vefur'
import { BEIN, BRJOSK, MJO } from './Likon'

const V: Vefjagerd = { a: '#c2504c', b: '#7e2a30', tid: 3, hryf: 0.012, gljai: 0.5 }, HIMNA: Vefjagerd = { a: '#e6dcc4', b: '#bcae8e', tid: 3, hryf: 0.006, gljai: 0.4 }
/** ut segir hvert hluturinn færist þegar líkanið er dregið í sundur. */
interface Hl { id: string; n: string; l: string; x: string; b: string; g: Vefjagerd; ut: P3; p: P3; hl: -1 | 1 }
const HL: Hl[] = [
  { id: 'malbein', n: 'Málbein', l: 'Os hyoideum', x: 'Barkakýlið hangir í því. Beinið tengist engu öðru beini, aðeins vöðvum og böndum.', b: 'Gr 1053; 132', g: BEIN, ut: [0, 1.9, 0], p: [0, -8, 4.5], hl: -1 },
  { id: 'himna', n: 'Tungubeins- og skjaldarhimna', l: 'Membrana thyrohyoidea', x: 'Himna sem tengir skjaldbrjóskið við málbeinið. Taug og æðar fara í gegnum hana inn í barkakýlið.', b: 'Gr 1046, 1053', g: HIMNA, ut: [0, 1.1, 0], p: [-1.4, -8.4, 2.4], hl: -1 },
  { id: 'lok', n: 'Barkakýlislok', l: 'Epiglottis', x: 'Blaðlaga brjósk sem festist neðst innan á skjaldbrjóskið. Það leggst yfir opið við kyngingu.', b: 'Gr 1052, 1064', g: { a: '#ead9a0', b: '#bda466', tid: 3, gljai: 0.6 }, ut: [0, 1.5, -1.4], p: [0, -7.6, 2.8], hl: 1 },
  { id: 'skjoldur', n: 'Skjaldbrjósk', l: 'Cartilago thyroidea', x: 'Tvær plötur sem mætast að framan. Hornið á milli þeirra er um 90° hjá körlum en 120° hjá konum og því sést það oft betur á körlum.', b: 'Gr 1054', g: BRJOSK, ut: [0, 0.3, 2.5], p: [-1.2, -9.7, 3.2], hl: -1 },
  { id: 'skjaldkonnu', n: 'Skjaldar- og könnuvöðvi', l: 'Musculus thyroarytenoideus', x: 'Þrengir holið fyrir ofan raddböndin. Hann togar líka könnubrjóskin fram og slakar þannig á raddböndunum.', b: 'Gr 1063; Gu 475', g: V, ut: [0, 0.6, 1.1], p: [0.75, -10, 2.6], hl: 1 },
  { id: 'lokvodvi', n: 'Könnu- og lokvöðvi', l: 'Musculus aryepiglotticus', x: 'Vöðvi sem liggur í fellingunni frá könnubrjóski að barkakýlisloki og þrengir innganginn.', b: 'Gr 1063', g: V, ut: [0, 0.9, -0.5], p: [-0.8, -8.6, 2], hl: -1 },
  { id: 'horn', n: 'Hnýfilbrjósk og fleygbrjósk', l: 'Cartilago corniculata, cartilago cuneiformis', x: 'Tvö pör af örsmáum brjóskum sem styrkja fellinguna aftan við innganginn.', b: 'Gr 1053, 1059', g: BRJOSK, ut: [0, 0.9, -1.6], p: [0.4, -9.2, 1.4], hl: 1 },
  { id: 'konnur', n: 'Könnubrjósk', l: 'Cartilago arytenoidea', x: 'Tvö lítil brjósk ofan á hringbrjóskinu. Þau snúast og renna til og bera aftari enda raddbandanna með sér.', b: 'Gr 1059', g: { ...BRJOSK, a: '#8fd0e8', b: '#5a9ab8' }, ut: [0, 0.4, -1.6], p: [-0.5, -10, 1.6], hl: -1 },
  { id: 'thver', n: 'Könnuvöðvar', l: 'Musculi arytenoidei', x: 'Draga könnubrjóskin hvort að öðru og loka opinu aftast.', b: 'Gr 1063', g: V, ut: [0, 0.3, -2.7], p: [0.1, -10.1, 1.15], hl: 1 },
  { id: 'opnari', n: 'Aftari hrings- og könnuvöðvi', l: 'Musculus cricoarytenoideus posterior', x: 'Opnar raddböndin. Enginn annar vöðvi sér um það, svo hann er ómissandi við öndun.', b: 'Gr 1062', g: { a: '#e07a3c', b: '#9a4418', tid: 3, hryf: 0.012, gljai: 0.5 }, ut: [0, -0.6, -2.6], p: [-0.6, -11, 1.05], hl: -1 },
  { id: 'lokari', n: 'Hliðlægi hrings- og könnuvöðvi', l: 'Musculus cricoarytenoideus lateralis', x: 'Snýr könnubrjóskunum inn á við svo raddböndin mætast.', b: 'Gr 1062', g: { a: '#d8506a', b: '#8a2440', tid: 3, hryf: 0.012, gljai: 0.5 }, ut: [0, -0.5, 1], p: [1, -10.7, 2], hl: 1 },
  { id: 'hringband', n: 'Hrings- og skjaldarband', l: 'Ligamentum cricothyroideum medianum', x: 'Liggur grunnt undir húðinni fyrir neðan skjaldbrjóskið. Þar er hægt að opna öndunarveginn í neyð ef allt er stíflað fyrir ofan.', b: 'Gr 1057, 1065', g: HIMNA, ut: [0, -0.7, 2.2], p: [0, -11, 3.2], hl: 1 },
  { id: 'hringskjaldar', n: 'Hrings- og skjaldarvöðvi', l: 'Musculus cricothyroideus', x: 'Hallar skjaldbrjóskinu fram og strekkir á raddböndunum. Hann er sá eini sem fær boð frá efri barkakýlistaug.', b: 'Gr 1062', g: { a: '#e8a03c', b: '#a8641a', tid: 3, hryf: 0.012, gljai: 0.5 }, ut: [0, -1, 2.4], p: [-0.9, -11.3, 2.6], hl: -1 },
  { id: 'hringur', n: 'Hringbrjósk', l: 'Cartilago cricoidea', x: 'Eina brjóskið sem nær allan hringinn. Það er eins og innsiglishringur, breitt að aftan og mjótt að framan.', b: 'Gr 1053', g: BRJOSK, ut: [0, -1.4, 0], p: [0.9, -11.6, 1.9], hl: 1 },
  { id: 'barki', n: 'Barki', l: 'Trachea', x: 'Tekur við neðan við hringbrjóskið.', b: 'Gr 1053', g: { a: '#d8a8a0', b: '#a8706c', tid: 2, hryf: 0.01, gljai: 0.6 }, ut: [0, -2.6, 0], p: [-0.6, -13.4, 2], hl: -1 },
]
type Verk = 'hvild' | 'opna' | 'loka' | 'strekkja' | 'slaka'
const VERK: Record<Verk, { n: string; h: string; x: ReactNode; v: string[]; snu: number; ut: number; halla: number }> = {
  hvild: { n: 'Hvíld', h: 'Raddböndin hálfopin', x: <>Hvít strik sýna raddböndin. Þau liggja frá horninu innan á skjaldbrjóskinu og aftur í könnubrjóskin. <H b="Gr 1057" /></>, v: [], snu: 0.12, ut: 0.03, halla: 0 },
  opna: { n: 'Opna', h: 'Einn vöðvi opnar', x: <>Aftari hrings- og könnuvöðvinn snýr könnubrjóskunum út á við og böndin færast í sundur. <H b="Gr 1062" /></>, v: ['opnari'], snu: 0.62, ut: 0.1, halla: 0 },
  loka: { n: 'Loka', h: 'Könnubrjóskin snúast inn og renna saman', x: <>Hliðlægi vöðvinn snýr þeim inn á við og könnuvöðvarnir draga þau hvort að öðru. <H b="Gr 1062, 1063" /></>, v: ['lokari', 'thver'], snu: -0.1, ut: -0.1, halla: 0 },
  strekkja: { n: 'Strekkja', h: 'Skjaldbrjóskið hallar fram', x: <>Þá lengist bilið aftur í könnubrjóskin. Böndin strekkjast og tónninn hækkar. <H b="Gr 1059, 1062; Gu 474" /></>, v: ['hringskjaldar', 'lokari'], snu: -0.1, ut: -0.1, halla: 0.2 },
  slaka: { n: 'Slaka', h: 'Könnubrjóskin dragast fram', x: <>Skjaldar- og könnuvöðvinn styttir bilið. Böndin slakna og tónninn lækkar. <H b="Gu 475" /></>, v: ['skjaldkonnu'], snu: -0.06, ut: -0.09, halla: -0.09 },
}
const VODN: Record<Verk, [string, P3, -1 | 1][]> = {
  hvild: [['Raddbönd', [-0.1, -10.3, 2.7], 1], ['Könnubrjósk', [0.5, -10.1, 1.5], -1], ['Skjaldbrjósk', [1.3, -9.4, 2.6], -1]],
  opna: [['Aftari hrings- og könnuvöðvi', [0.6, -11, 1.15], -1], ['Könnubrjósk', [-0.6, -10.1, 1.5], 1], ['Raddband', [-0.25, -10.3, 2.5], 1]],
  loka: [['Könnuvöðvar', [0, -10.1, 1.1], 1], ['Hliðlægi hrings- og könnuvöðvi', [1, -10.7, 2], -1], ['Raddbönd', [-0.1, -10.3, 2.7], 1]],
  strekkja: [['Hrings- og skjaldarvöðvi', [1.1, -11.2, 2.2], -1], ['Raddbönd', [-0.1, -10.3, 2.7], 1], ['Skjaldbrjósk', [-1.3, -9.4, 2.6], 1]],
  slaka: [['Skjaldar- og könnuvöðvi', [0.75, -10, 2.6], -1], ['Raddbönd', [-0.1, -10.3, 2.7], 1]],
}
/** Miðja hvors könnubrjósks, festing raddbandsins á því og festingin að framan. Vinstri hlið er við +x. */
const KM: P3 = [0.46, -10.2, 1.55], RP: P3 = [0.2, -10.32, 1.96], HORNID: P3 = [0.04, -10.33, 3.22], LIDUR: P3 = [0, -11.3, 1.5]
function hlid(g: THREE.BufferGeometry, f: 1 | -1, m: P3) { const p = g.attributes.position, i = g.index!, u: number[] = []; for (let a = 0; a < i.count; a += 3) if (Math.sign(p.getX(i.getX(a)) + 0.06) === f) u.push(i.getX(a), i.getX(a + 1), i.getX(a + 2)); const n = g.clone(); n.setIndex(u); n.translate(-f * m[0], -m[1], -m[2]); return n }
const FALIN = ['malbein', 'himna', 'barki', 'lok', 'horn', 'lokvodvi']
function Likanid({ e, verk, valid, adeins, onVelja }: { e: number; adeins: boolean; verk: Verk; valid: string; onVelja?: (id: string) => void }) {
  const g = useNet('barkakyli'), E = useMjukt(e, 3), W = VERK[verk], snu = useMjukt(W.snu, 3.5), ut = useMjukt(W.ut, 3.5), halla = useMjukt(W.halla, 3), r = useRef<Record<string, THREE.Group | null>>({}), kn = useRef<(THREE.Group | null)[]>([]), bond = useRef<(THREE.Mesh | null)[]>([]), a = useMemo(() => new THREE.Vector3(), []), b = useMemo(() => new THREE.Vector3(), []), y = useMemo(() => new THREE.Vector3(0, 1, 0), [])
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
const HORN: Record<string, Horn> = { framan: { fra: MJO ? [-9, 5, 34] : [-10, 5, 24], a: [0, MJO ? -2.6 : 0, 0] }, aftan: { fra: MJO ? [10, 5, -34] : [11, 5, -24], a: [0, MJO ? -2.6 : 0, 0] }, framanS: { fra: MJO ? [-14, 7, 50] : [-14, 6, 34], a: [0, MJO ? -4 : -0.6, 0] }, aftanS: { fra: MJO ? [14, 7, -50] : [15, 6, -34], a: [0, MJO ? -4 : -0.6, 0] }, ofan: { fra: [0, 16, MJO ? -3.4 : -4], a: [0, 0, MJO ? -1.2 : 0.4] } }
export default function Barkakylid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['hlutar', 'vodvar'] as const, 'hlutar')), [v, setV] = useState('skjoldur'), [e, setE] = useState(0), [aftan, setA] = useState(false), [verk, setVerk] = useState<Verk>('opna'), nl = useNafnaleikur(HL.map(({ id, n, x, b }) => ({ id, n, x, b }))), h = HL.find((x) => x.id === v)!
  const E = nl.virkt ? 1 : e, valid = nl.virkt ? nl.lyst ?? '' : v, vodvar = syn === 'vodvar', f = aftan ? -1 : 1, FALID = aftan ? ['hringband', 'hringskjaldar', 'skjaldkonnu', 'malbein'] : ['thver', 'opnari', 'horn', 'konnur', 'lokvodvi', 'skjaldkonnu', 'lokari']
  const nofn = HL.filter((x) => x.id === v || (!MJO && (e > 0.45 || !FALID.includes(x.id)))).map((x) => ({ id: x.id, p: [0, 1, 2].map((i) => (x.p[i] + x.ut[i] * e + [0, 10.4, -2.2][i]) * 1.75) as P3, texti: x.n, hlid: x.hl * f, bent: x.id === v }))
  const W = VERK[verk], takki = <Takkar merki="Sýn" kostir={[['hlutar', 'Hlutarnir'], ['vodvar', 'Vöðvarnir að verki']]} gildi={syn} velja={setSyn} />
  const blad = nl.virkt ? nl.blad : vodvar ? <>{takki}<h2>{W.h}</h2><Mal>{W.x}</Mal><Takkar merki="Verk" kostir={(Object.keys(VERK) as Verk[]).map((x) => [x, VERK[x].n])} gildi={verk} velja={setVerk} />
    <Mal className="smatt">Horft er ofan frá og framhliðin snýr upp. Raddbandataugin stýrir öllum þessum vöðvum nema þeim sem strekkir. <H b="Gr 1062" /></Mal></>
    : <>{takki}<h2>{h.n}</h2>{h.l && <p className="latina">{h.l}</p>}<Mal>{h.x} <H b={h.b} /></Mal><Sledi n="Taka í sundur" v={e} set={setE} gildi={e < 0.05 ? 'saman' : e > 0.95 ? 'allt í sundur' : 'á milli'} />
      <div className="takkar"><button type="button" className="adal" onClick={nl.byrja}>Nafnaleikur</button><button type="button" aria-pressed={aftan} onClick={() => setA(!aftan)}>{aftan ? 'Skoða framan frá' : 'Skoða aftan frá'}</button></div></>
  return <Leiksvid {...ramma} lykill={`${syn}${v}${verk}${nl.lykill}`} blad={blad}>
    <Strigi horn={vodvar && !nl.virkt ? HORN.ofan : HORN[(aftan ? 'aftan' : 'framan') + (E > 0.45 ? 'S' : '')]} hlidrun={0.12} min={5} max={90} ljomi={0.2} lysing="Barkakýlið úr brjóskum, böndum og vöðvum"><Suspense fallback={null}>
      <Likanid adeins={vodvar && !nl.virkt} e={vodvar && !nl.virkt ? 0 : E} verk={vodvar && !nl.virkt ? verk : 'hvild'} valid={vodvar && !nl.virkt ? '' : valid} onVelja={vodvar && !nl.virkt ? undefined : nl.virkt ? nl.smella : setV} />
      {vodvar && !nl.virkt && !MJO && <Nofn key={verk} listi={VODN[verk].map(([texti, p, hlid], i) => ({ id: texti, p: p.map((x, k) => (x + [0, 10.4, -2.2][k]) * 1.75) as P3, texti, hlid, bent: i === 0 }))} onSmell={() => {}} jadar={40} />}
      {!nl.virkt && !vodvar && <Nofn key={String(aftan)} listi={nofn} onSmell={setV} jadar={40} />}
    </Suspense></Strigi>
  </Leiksvid>
}

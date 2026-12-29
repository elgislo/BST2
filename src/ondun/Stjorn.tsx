import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import type { P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { AND, Brjost, nullstilla, Ondunarrit } from './Senur'

const SYNIR = [['nemar', 'Efnanemarnir'], ['taktur', 'Takturinn'], ['prufa', 'Aðstæður']] as const
type Syn = (typeof SYNIR)[number][0]
const STJ: { n: string; q: string; o: string[]; takt: number; dypt: number; halda?: boolean; t: string; b: string; co2: number }[] = [
  { n: 'Þú byrjar að hlaupa', q: 'Öndunin eykst strax, áður en CO₂ hækkar. Hvað veldur því?', o: ['Heilinn örvar öndunarstöðina um leið og vöðvana', 'Miðlægir efnanemar', 'Teygjunemar í berkjum'], takt: 26, dypt: 1700, t: 'Um leið og heilinn sendir boð í vöðvana sendir hann líka boð í öndunarstöðina. Efnanemarnir fínstilla svo öndunina á næstu 30 til 40 sekúndum.', b: 'Gu 510, 511', co2: 0.5 },
  { n: 'Þú heldur niðri í þér andanum', q: 'Hvað neyðir þig að lokum til að anda?', o: ['Hækkandi CO₂ og H⁺', 'Lækkandi köfnunarefni', 'Þreyta í þindinni'], takt: 20, dypt: 1500, halda: true, t: 'Koltvísýringurinn safnast upp, smýgur inn í heilann og myndar H⁺. Það örvar efnanæma svæðið í mænukylfunni þar til öndunin tekur völdin.', b: 'Gu 507, 508', co2: 0.95 },
  { n: 'Þú oföndar', q: 'Þú andar hratt og djúpt af ásettu ráði. Hvað gerist við CO₂ í blóðinu?', o: ['Það lækkar', 'Það hækkar', 'Það stendur í stað'], takt: 32, dypt: 1900, t: 'Oföndun blæs koltvísýringnum út og þá hverfur helsti hvatinn til að anda. Þess vegna er hættulegt að ofanda fyrir köfun: súrefnið getur klárast áður en þörfin fyrir að anda lætur vita af sér.', b: 'Gu 508; 448', co2: 0.18 },
  { n: 'Þú færð hita', q: 'Líkamshitinn hækkar. Hvað gerir öndunin?', o: ['Hún verður hraðari', 'Hún verður hægari', 'Hún stöðvast'], takt: 22, dypt: 600, t: 'Hiti eykur öndunartíðnina. Skyndilegur kuldi stöðvar hana hins vegar um stund.', b: '448', co2: 0.45 },
  { n: 'Verkjastingur', q: 'Þú færð skyndilegan og sáran verk. Hvað gerist fyrst?', o: ['Öndunin stöðvast stutta stund', 'Öndunin verður hraðari', 'Ekkert'], takt: 18, dypt: 600, halda: true, t: 'Skyndilegur verkur stöðvar öndunina stutt. Langvarandi verkur í líkamanum eykur hana.', b: '448', co2: 0.5 },
]
/* Loftun miðað við hvíld. Lögunin fylgir ferlunum í Guyton 508 og 509 en er einfölduð. */
const fCo2 = (p: number) => (p < 40 ? Math.max(0.15, 1 - (40 - p) * 0.05) : 1 + (p - 40) * 0.24)
const fO2 = (p: number) => (p > 100 ? 1 : 1 + ((100 - p) / 40) ** 2.6)
const fPh = (p: number) => Math.max(0.5, 1 + (7.4 - p) * 3)

const KYLFA = new THREE.Vector3(0, 6.35, -0.24)
const HALS: P3[] = [[-0.24, 5.82, 0.02], [0.24, 5.82, 0.02]], BOGI: P3 = [0.12, 4.62, 0.12]
/** Útlægu efnanemarnir og taugaboðin frá þeim upp í mænukylfu. afl er 0 til 1. */
function Nemar({ utl, mid }: { utl: number; mid: number }) {
  const kr = useMemo(() => [...HALS, BOGI].map((p, i) => new THREE.CatmullRomCurve3([new THREE.Vector3(...p), new THREE.Vector3(p[0] * 1.25 + (i === 2 ? 0.12 : 0), (p[1] + 6.35) / 2, i === 2 ? -0.02 : -0.14), KYLFA], false, 'centripetal')), []), g = useMemo(() => kr.map((c) => new THREE.TubeGeometry(c, 40, 0.016, 8)), [kr]), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ff8a5a', emissive: '#ff6a3a', emissiveIntensity: 0.3, roughness: 0.4 }), []), n = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7fb4ff', emissive: '#4a8aff', emissiveIntensity: 0.3, transparent: true, opacity: 0.9 }), [])
  useFrame(({ clock }, dt) => { const p = 0.5 + 0.5 * Math.sin(clock.elapsedTime * 6), k = Math.min(1, dt * 5); m.emissiveIntensity += (0.15 + utl * (0.8 + 1.4 * p) - m.emissiveIntensity) * k; n.emissiveIntensity += (0.1 + mid * (0.7 + 1.3 * p) - n.emissiveIntensity) * k })
  return <>{[...HALS, BOGI].map((p, i) => <mesh key={i} position={p} material={m}><sphereGeometry args={[i === 2 ? 0.055 : 0.065, 20, 14]} /></mesh>)}{g.map((x, i) => <mesh key={i} geometry={x} raycast={() => null}><meshPhysicalMaterial color="#ffd08a" emissive="#ff9a4a" emissiveIntensity={0.2} /></mesh>)}{[-1, 1].map((s) => <mesh key={s} position={[s * 0.09, 6.38, -0.08]} material={n} scale={[0.05, 0.14, 0.04]}><sphereGeometry args={[1, 20, 14]} /></mesh>)}
    <Agnir n={36} litur="#ffe0b0" ljos={1.6} f={(i, t, o) => { if (slembi(i) > 0.08 + utl) return false; const u = (slembi(i, 2) + t * (0.3 + 0.5 * utl)) % 1; kr[i % 3].getPoint(u, o.position); o.scale.setScalar(Math.min(1, u / 0.1, (1 - u) / 0.1)) }}><sphereGeometry args={[0.032, 10, 8]} /></Agnir></>
}
const ST: Horn = { fra: [1.4, 4.6, 16.5], a: [0, 4.3, 0] }, HN: Horn = { fra: [2.6, 5.9, 8.2], a: [0, 5.35, 0] }

export default function Stjorn({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'nemar')), [st, setSt] = useState(0), [ss, setSs] = useState(''), [c, setC] = useState(40), [o, setO] = useState(100), [ph, setPh] = useState(7.4), [br, setBr] = useState(0.5), [djup, setDjup] = useState(0.3), hem = useRef(0)
  const V = Math.min(20, fCo2(c) * fO2(o) * fPh(ph)), S = STJ[st], sr = ss === S.o[0], sk = useMemo(() => [...S.o].map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]), [st])
  // Rofstöðin í brúnni styttir innöndunina. Teygjunemarnir grípa inn í þegar andardrátturinn fer yfir 1,5 lítra.
  const inn0 = 0.5 + 4.5 * (1 - br) ** 1.6, hr = 120 + 700 * djup, teygja = inn0 * hr > 1500, inn = teygja ? 1500 / hr : inn0, dypt = Math.round(inn * hr), takt = Math.round(60 / (inn * 2.5))
  const velja = (k: number) => { setSt(k); setSs(''); nullstilla(); if (STJ[k].halda) AND.halda = true }
  useEffect(() => { nullstilla(); if (syn === 'prufa') velja(0) }, [syn])
  useEffect(() => { if (syn === 'nemar') { AND.takt = 12 * V ** 0.4; AND.dypt = Math.min(3000, 500 * V ** 0.6) } if (syn === 'taktur') { AND.takt = takt; AND.dypt = dypt } }, [syn, V, takt, dypt])
  hem.current = V
  const T: Record<Syn, ReactNode> = {
    nemar: <><h2>{o < 62 ? 'Nemarnir í hálsinum kalla á hjálp' : c > 46 ? 'Koltvísýringur er sterkasti hvatinn' : c < 36 ? 'Hvatinn til að anda dofnar' : ph < 7.33 ? 'Súrt blóð örvar öndunina' : 'Öndunin heldur gildunum jöfnum'}</h2><Mal>{o < 62 ? <>Lítil líffæri í hálsslagæðunum og ósæðarboganum skynja súrefnið sjálft. Boðin verða sterk þegar það er á milli 60 og 30 mmHg. <H b="Gu 508, 509" /></> : c > 46 ? <>Hann smýgur inn í heilann og myndar H⁺ sem örvar svæði rétt undir yfirborði mænukylfunnar. Lítil hækkun margfaldar öndunina. <H b="Gu 507, 508" /></> : c < 36 ? <>Þegar þú blæst út koltvísýringi hægir öndunarstöðin á sér þar til hann hefur safnast upp aftur. <H b="Gu 507, 508" /></> : ph < 7.33 ? <>H⁺ úr blóðinu kemst illa inn í heilann. Þess vegna hefur sýra í blóði mun minni áhrif en koltvísýringur. <H b="Gu 507, 508" /></> : <>Prófaðu að breyta einu gildi í einu og sjáðu hvað hefur mest áhrif. <H b="Gu 507, 508" /></>}</Mal>
      <Sledi n="Koltvísýringur" v={c} set={setC} min={25} max={70} step={1} gildi={`${c} mmHg`} /><Sledi n="Súrefni" v={o} set={setO} min={30} max={110} step={1} gildi={`${o} mmHg`} /><Sledi n="pH í blóði" v={ph} set={setPh} min={7.1} max={7.6} gildi={ph.toFixed(2).replace('.', ',')} />
      <Maelar merki={[['Öndun miðað við hvíld', '#7fe0b0']]} f={() => [[Math.log2(hem.current + 0.4) / 4.4, `${hem.current.toFixed(1).replace('.', ',')}-föld`]]} />{(c !== 40 || o !== 100 || ph !== 7.4) && <div className="takkar"><button type="button" onClick={() => { setC(40); setO(100); setPh(7.4) }}>Eðlileg gildi</button></div>}
      <Mal className="smatt">Ferlarnir eru einfaldaðir. Eftir einn til tvo daga dofna áhrif koltvísýrings niður í fimmtung því nýrun jafna sýrustigið. <H b="Gu 508, 509" /></Mal></>,
    taktur: <><h2>{teygja ? 'Teygjunemar stöðva innöndunina' : inn < 0.9 ? 'Stuttur og hraður andardráttur' : inn > 3 ? 'Löng og hæg innöndun' : 'Tvær sekúndur inn, þrjár út'}</h2><Mal>{teygja ? <>Þegar lungun þenjast um meira en 1,5 lítra senda nemar í berkjunum boð með skreyjutaug og innöndunin hættir. Þetta kallast Hering-Breuer-viðbragð. <H b="Gu 506" /></> : inn < 0.9 ? <>Stöð í brúnni slekkur fyrr á innönduninni. Sterk boð þaðan geta aukið tíðnina í 30 til 40 á mínútu. <H b="Gu 506" /></> : inn > 3 ? <>Þegar boðin úr brúnni eru veik getur innöndunin staðið í fimm sekúndur eða lengur. <H b="Gu 506" /></> : <>Öndunarstöðin í mænukylfunni sendir boð sem vaxa jafnt og þétt í um tvær sekúndur. Svo þagnar hún í þrjár og lungun tæmast af sjálfu sér. <H b="Gu 505, 506" /></>}</Mal>
      <Sledi n="Boð úr brúnni" v={br} set={setBr} gildi={br < 0.3 ? 'veik' : br < 0.7 ? 'venjuleg' : 'sterk'} /><Sledi n="Hve hratt boðin vaxa" v={djup} set={setDjup} gildi={djup < 0.2 ? 'hægt' : djup < 0.6 ? 'jafnt' : 'bratt'} /><Maelar merki={[['Tíðni', '#8fd4ff'], ['Dýpt', '#7fe0b0']]} f={() => [[takt / 48, `${takt} á mínútu`], [dypt / 1500, `${dypt} ml`]]} />
      <Mal className="smatt">Kviðlægi hópurinn í mænukylfunni þegir í rólegri öndun. Hann bætir við krafti þegar mikið liggur við, bæði í inn- og útöndun. <H b="Gu 506" /></Mal></>,
    prufa: <><div className="valkostir i-rod">{STJ.map((x, k) => <button key={x.n} type="button" aria-pressed={k === st} onClick={() => velja(k)}>{x.n}</button>)}</div><h2>{S.q}</h2>
      {!ss && <div className="valkostir">{sk.map((x) => <button key={x} type="button" onClick={() => { setSs(x); AND.halda = false; AND.takt = S.takt; AND.dypt = S.dypt }}>{x}</button>)}</div>}
      {ss && <><p className={`domur ${sr ? 'rett' : 'rangt'}`}>{sr ? 'Rétt' : 'Ekki rétt'}: {S.o[0][0].toLowerCase() + S.o[0].slice(1)}</p><Mal>{S.t} <H b={S.b} /></Mal></>}
      <div className="maelistikur"><div><span>CO₂ í blóði</span><i><u style={{ width: `${(ss ? S.co2 : S.halda ? 0.75 : 0.5) * 100}%` }} /></i></div></div></>,
  }
  const utl = Math.min(1, Math.max(0, (fO2(o) - 1) / 3)), mid = Math.min(1, Math.max(0, (c - 38) / 25))
  return <Leiksvid {...ramma} lykill={syn + (syn === 'prufa' ? st : '')} nidri={<Ondunarrit />} blad={<><Takkar merki="Sýn" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />{syn === 'nemar' && <Mal className="smatt">Þú andar án þess að hugsa um það, líka í svefni. Heilastofninn mælir blóðið stöðugt og stillir öndunina svo súrefni og koltvísýringur haldist nær óbreytt. <H b="Gu 505, 507" /></Mal>}{T[syn]}</>}>
    <Strigi horn={syn === 'nemar' ? HN : ST} hlidrun={0.1} ljomi={0.3} lysing="Heilastofn, taugar og brjóstkassi sem andar"><Suspense fallback={null}><Brjost rif={syn === 'nemar' ? 0.12 : 0.34} lunga={syn === 'nemar' ? 0.35 : 0.9} taugar={syn !== 'nemar' || MJO} stofn={syn === 'nemar'} skinn />
      {syn === 'nemar' && <><Nemar utl={utl} mid={mid} />{!MJO && <><Merki position={[0.09, 6.4, -0.05]} hlid={150} texti="Efnanæmt svæði í mænukylfu" flokkur="lina" /><Merki position={[0.24, 5.82, 0.05]} hlid={150} texti="Nemar í hálsslagæðum" flokkur="lina" /><Merki position={[0.12, 4.62, 0.15]} hlid={190} texti="Nemar í ósæðarboga" flokkur="lina" /></>}</>}</Suspense></Strigi>
  </Leiksvid>
}

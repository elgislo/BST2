import { Suspense, useEffect, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { MJO } from './Likon'
import { nyBond, Raddbond, STODUR, type Bond } from './Raddbond'
import { Rodd } from './rodd'

export const ROP: Horn = { fra: [0, MJO ? -4.4 : -3, 21], a: [0, MJO ? -2.4 : 0.2, 0] }
export const KV = 2.05
/** Eltir markstöðu raddbandanna mjúkt. */
export function Fylgja({ s, mark, k = 6 }: { s: MutableRefObject<Bond>; mark: Partial<Bond>; k?: number }) {
  useFrame((_, dt) => { const a = Math.min(1, Math.min(dt, 0.05) * k); for (const x in mark) { const n = x as keyof Bond; s.current[n] += (mark[n]! - s.current[n]) * a } }); return null
}
/** Loft sem streymir upp úr barkanum, að áhorfandanum, eða niður við innöndun. */
export function Andi({ s, magn, att }: { s: MutableRefObject<Bond>; magn: (t: number) => number; att: (t: number) => number }) {
  const f = useRef(0), t0 = useRef(0)
  useFrame((_, dt0) => { const dt = HR.stopp ? 0 : Math.min(dt0, 0.05); t0.current += dt; f.current += dt * att(t0.current) })
  return <Agnir n={90} litur="#a8dcff" gegn={0.8} ljos={0.5} f={(i, _t, o) => {
    if (slembi(i, 1) > magn(t0.current)) return false; const u = (((slembi(i) + f.current) % 1) + 1) % 1, z = -4.5 + 8 * u, w = slembi(i, 2) * 6.283, r = Math.sqrt(slembi(i, 3)), n = Math.exp(-((z / 0.55) ** 2)), b = Math.min(0.6, (s.current.op / 20) * (1 - 0.2 * n))
    o.position.set(Math.cos(w) * r * (0.62 * (1 - n) + b * 0.55 * n), Math.sin(w) * r * 0.7 - 0.05 - 0.25 * n, z); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5))
  }}><sphereGeometry args={[0.03, 12, 10]} /></Agnir>
}
type Ham = keyof typeof STODUR | 'hosti'
const HAMIR: [Ham, string][] = [['ondun', 'Róleg öndun'], ['djup', 'Djúp innöndun'], ['rodd', 'Rödd'], ['hvisl', 'Hvísl'], ['areynsla', 'Áreynsla'], ['hosti', 'Hósti']]
const TEXTI: Record<Ham, [string, ReactNode]> = {
  ondun: ['Þríhyrningur sem loftið fer um', <>Raddböndin eru föst saman að framan en könnubrjóskin að aftan halda þeim í sundur. <H b="Gr 1064; Gu 474" /></>],
  djup: ['Opið verður tígullaga', <>Einn vöðvi snýr könnubrjóskunum út á við. Hann er sá eini sem getur opnað raddböndin af krafti. <H b="Gr 1062, 1064, 1065" /></>],
  rodd: ['Loftið hristir raddböndin', <>Raddböndin leggjast saman og loftið að neðan ýtir þeim í sundur aftur og aftur. Neðri brúnin opnast fyrst og bylgja gengur upp slímhúðina. <H b="Gu 474; Gr 1065" r={['zhang16rodd']} /></>],
  hvisl: ['Loftið suðar en ekkert titrar', <>Raddböndin eru hálfopin. Loftið hvín um rifuna en böndin slást ekki saman. <H b="Gu 474" /></>],
  areynsla: ['Allt læsist', <>Þegar þú lyftir þungu lokast bæði raddböndin og fellingarnar fyrir ofan. Loftið situr eftir í brjóstholinu og heldur bolnum stífum. <H b="Gr 1065" /></>],
  hosti: ['Þrýstingur og svo sprenging', <>Þú dregur inn allt að 2,5 lítra, raddböndin skella saman og þrýstingurinn fer í 100 mmHg. Svo opnast allt í einu. <H b="Gu 473" /></>],
}
/** Hóstinn: inn, lokað, opnað. Endurtekur sig á sex sekúndum. */
function Hostinn({ s, t }: { s: MutableRefObject<Bond>; t: MutableRefObject<number> }) {
  useFrame((_, dt0) => { const dt = HR.stopp ? 0 : Math.min(dt0, 0.05); t.current = (t.current + dt) % 6; const x = t.current, m = x < 1.8 ? STODUR.djup : x < 3.6 ? STODUR.areynsla : x < 4.4 ? STODUR.djup : STODUR.ondun, k = Math.min(1, dt * (x > 3.6 && x < 4.4 ? 26 : 7)); for (const n in m) { const q = n as 'op'; s.current[q] += (m[q] - s.current[q]) * k } s.current.slag += ((x > 3.65 && x < 4.6 ? 0.7 : 0) - s.current.slag) * k })
  return null
}
export default function Roddin({ ramma }: { ramma: Rammi }) {
  const [ham, setH] = useState<Ham>('rodd'), [f0, setF] = useState(120), [v, setV] = useState(0.5), [hljod, setHljod] = useState(false), s = useRef(nyBond()), r = useRef<Rodd | null>(null), ht = useRef(0), titrar = ham === 'rodd', teygja = Math.log2(f0 / 80) / 2.4
  useEffect(() => { if (hljod && (titrar || ham === 'hvisl')) { r.current ??= new Rodd(f0, [700, 1200, 2600], v); r.current.tidni(f0); r.current.styrkur(v); r.current.hasi(titrar ? 0 : 1) } else { r.current?.haetta(); r.current = null } }, [hljod, titrar, ham, f0, v])
  useEffect(() => () => r.current?.haetta(), [])
  const mark: Partial<Bond> = ham === 'hosti' ? { teygja: 0.2 } : { ...STODUR[ham], teygja: titrar ? teygja : 0.2, slag: titrar ? 0.45 + 1.1 * v * (1 - 0.35 * teygja) : 0, hradi: f0 / 110 }
  return <Leiksvid {...ramma} lykill={ham} blad={<><Mal className="smatt">Raddböndin eru bæði hljóðfæri og hurð. Veldu hvað þau gera og sjáðu hvernig bilið á milli þeirra breytist. <H b="Gu 474; Gr 1065" /></Mal><Takkar merki="Hvað gera raddböndin" kostir={HAMIR} gildi={ham} velja={(x) => { setH(x); ht.current = 0 }} /><h2>{TEXTI[ham][0]}</h2><Mal>{TEXTI[ham][1]}</Mal>
    {titrar && <><Sledi n="Tónhæð" v={Math.log2(f0)} min={Math.log2(80)} max={Math.log2(420)} set={(x) => setF(Math.round(2 ** x))} gildi={`${f0} sveiflur á sekúndu`} /><Sledi n="Styrkur" v={v} set={setV} gildi={v < 0.33 ? 'lágur' : v < 0.7 ? 'miðlungs' : 'hár'} /></>}
    {(titrar || ham === 'hvisl') && <div className="takkar"><button type="button" className="adal" aria-pressed={hljod} onClick={() => setHljod(!hljod)}>{hljod ? 'Slökkva á hljóðinu' : 'Heyra'}</button></div>}
    <Mal className="smatt">{titrar ? <>Hér er hægt á titringnum um það bil 110-falt. Strekkt og þunn bönd gefa háan tón en meiri loftþrýstingur gefur hærra hljóð. Karlar tala að jafnaði á um 120 sveiflum á sekúndu og konur á um 200. <H b="Gu 474; 433" r={['cartei12']} /></> : ham === 'hosti' ? <>Við munninn er loftið að jafnaði á um 50 kílómetra hraða á klukkustund og mest á um 100. Það getur tekið aðskotahluti með sér. <H b="Gu 473" r={['han21', 'vansciver11']} /></> : <>Þetta sér læknir þegar hann kíkir niður kokið með spegli eða mjórri myndavél. Barkakýlislokið er efst á myndinni. <H b="Gr 1060, 1065" /></>}</Mal></>}>
    <Strigi horn={ROP} hlidrun={0.12} min={5} max={60} ljomi={0.2} lysing="Raddböndin séð ofan frá"><Suspense fallback={null}><group scale={KV}>
      {ham === 'hosti' && <Hostinn s={s} t={ht} />}<Fylgja s={s} mark={mark} />
      <Raddbond s={s}>
        <Andi s={s} att={(t) => (ham === 'ondun' ? 0.3 * Math.sin(t * 1.6) : ham === 'djup' ? -0.5 : ham === 'hosti' ? (ht.current < 1.8 ? -0.6 : ht.current < 3.6 ? 0 : 2.6) : 0.35)} magn={() => (ham === 'areynsla' || (ham === 'hosti' && ht.current > 1.8 && ht.current < 3.6) ? 0 : titrar ? 0.35 + 0.4 * v : 1)} />
        {!MJO && <><Merki position={[0.3, 1.2, 2.3]} hlid={90} texti="Barkakýlislok" flokkur="lina" /><Merki position={[0.72, -0.1, 0.5]} hlid={130} texti="Vestibular fold" flokkur="lina" /><Merki position={[-0.42, -1.3, 0.85]} hlid={-120} texti="Könnubrjósk undir slímhúð" flokkur="lina" /></>}{ham !== 'areynsla' && <Merki position={[-0.24, 0.2, 0.1]} hlid={-150} texti="Raddband" flokkur="lina" />}
      </Raddbond></group>
    </Suspense></Strigi>
  </Leiksvid>
}

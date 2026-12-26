import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import GOGN from '../data/sogleidir.json'
import { Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import type { P3 } from '../sjukdomar/Senur'
import { Kort } from '../sogaedar/Kort'
import { Fljot } from '../svid/Agnir'
import { stokkva } from '../svid/leid'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { MJO } from './Likon'

type Leid = 'allar' | 'holhond' | 'bringa'
const MOT = GOGN.mot.v as P3
/** Leiðirnar úr vinstra brjóstinu, í hnitum líkamans. */
const HOLHOND: P3[] = [[0.74, 3.62, 1.12], [0.98, 3.8, 1.3], [1.28, 3.92, 1.02], [1.46, 4, 0.5], [1.4, 4.08, 0.1]], AFRAM: P3[] = [[1.4, 4.08, 0.1], [1.25, 4.3, 0.06], [1.1, 4.45, 0.08], [0.7, 4.75, 0.2], MOT]
const BRINGA: P3[] = [[0.72, 3.62, 1.15], [0.55, 3.72, 1.24], [0.36, 3.9, 0.95], [0.26, 4.05, 0.5]], UPP: P3[] = [[0.26, 4.05, 0.5], [0.24, 4.35, 0.36], [0.22, 4.65, 0.3], MOT]
const V = '#7fe8a0'
export default function Sogaedarnar({ ramma }: { ramma: Rammi }) {
  const [l, setL] = useState<Leid>('allar'), a = l !== 'bringa', b = l !== 'holhond'
  const T = l === 'holhond' ? ['Þrír fjórðu fara í holhöndina', <>Þessi leið liggur út og upp á við. Eitlarnir í holhöndinni sía vessann áður en hann fer áfram í bláæð. <H b="Gr 139, 141" /></>] : l === 'bringa' ? ['Hin leiðin liggur inn á við', <>Mest af því sem eftir er fer í parasternal eitla. Þeir liggja innan á brjóstveggnum, með æðinni við hlið bringubeinsins. <H b="Gr 139" /></>] : ['Vessinn fer í tvær áttir', <>Um 75% vessans úr brjóstinu fara í holhandareitla og mest af hinu í eitla við bringubeinið. <H b="Gr 139" /></>]
  return <Leiksvid {...ramma} lykill={l} blad={<><h2>{T[0]}</h2><Mal>{T[1]}</Mal>
    <Takkar merki="Leið" kostir={[['allar', 'Báðar'], ['holhond', 'Í holhönd'], ['bringa', 'Að bringubeini']]} gildi={l} velja={setL} />
    <div className="lifrarmaelar">{([['Holhandareitlar', 75, a], ['Parasternal og aðrir', 25, b]] as const).map(([n, v, e]) => <div key={n}><span>{n}</span><i><em style={{ width: `${v}%`, background: V, opacity: e ? 0.65 : 0.2 }} /></i><span><b style={{ color: V }}>{v}%</b></span></div>)}</div>
    <Mal className="smatt">Frumur úr brjóstakrabbameini geta borist sömu leið. Þess vegna eru eitlarnir í holhöndinni skoðaðir þegar stig meinsins er metið. Smávegis af vessanum fer líka aftur með rifjunum. <H b="Gr 139, 141" /></Mal>
    <div className="takkar"><button type="button" onClick={() => stokkva('/sjukdomar/brjostakrabbamein')}>Sjá brjóstakrabbamein</button><button type="button" onClick={() => stokkva('/sogaedar')}>Sjá allt sogæðakerfið</button></div></>}>
    <Strigi horn={{ fra: MJO ? [2.2, 4.3, 7.4] : [2.6, 4.2, 6.2], a: [0.85, MJO ? 3.7 : 3.95, 0.4] }} hlidrun={0.12} min={2.5} max={22} ljomi={0.25} lysing="Brjóstkassi með sogæðum frá brjósti út í holhandareitla og inn að bringubeini"><Suspense fallback={null}>
      <Kort lysa={[...(a ? ['eitlar_holhond'] : []), ...(b ? ['eitlar_brjost'] : [])]} straumur={false} />
      {a && <><Fljot key="h" leid={HOLHOND} n={90} litur={V} magn={() => 0.95} r={0.019} hradi={0.13} dreif={0.07} ljos={0.45} /><Fljot leid={AFRAM} n={40} litur={V} magn={() => 0.95} r={0.019} hradi={0.13} dreif={0.03} ljos={0.45} /></>}
      {b && <><Fljot key="b" leid={BRINGA} n={30} litur={V} magn={() => 0.95} r={0.019} hradi={0.13} dreif={0.05} ljos={0.45} /><Fljot leid={UPP} n={14} litur={V} magn={() => 0.95} r={0.019} hradi={0.13} dreif={0.025} ljos={0.45} /></>}
      {a && <Merki position={[1.4, 4.08, 0.1]} hlid={90} texti="Holhandareitlar" flokkur="lina" />}{b && <Merki position={[0.24, 4.05, 0.5]} hlid={-110} texti="Parasternal eitlar" flokkur="lina" />}<Merki position={[0.74, 3.55, 1.15]} hlid={60} texti="Brjóst" flokkur="lina" />
    </Suspense></Strigi>
  </Leiksvid>
}

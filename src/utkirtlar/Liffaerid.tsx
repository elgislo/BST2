import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Nofn } from '../svid/Nofn'
import { HOFUD } from './hlutar'
import { Hofudid, MJO } from './Likon'

/** Sjónarhornið á höfuðið. Prófa mig notar það líka. */
export const HORN: Horn = { fra: MJO ? [-31.4, 5.2, 26.5] : [-28, 2, 23], a: MJO ? [0.6, -4.4, 2.6] : [-2.4, -1.6, 2.6] }
/** Táragöngin liggja inni í beini. Kúpan verður glær þegar þau eru valin eða spurt er um þau. */
export const kupa = (id?: string | null) => (id === 'taragangur' ? 0.3 : 1)
/** Nöfnin á kirtlunum. Í síma er hægri brúnin of nærri píplunum, nafnið (breitt) færi ofan á þær, svo það er vinstra megin. Með `alla` sést hvert nafn, annars aðeins það sem er valið. Með `spurt` er nafnið falið með spurningarmerki. */
export function Nafnasyn({ valid, alla, spurt = false, onSmell }: { valid: string | null; alla: boolean; spurt?: boolean; onSmell: (id: string) => void }) {
  return <Nofn listi={HOFUD.filter((h) => alla || h.id === valid).map((h) => ({ id: h.id, p: h.p, texti: spurt ? '?' : h.n, hlid: MJO && h.id === 'tarapiplur' ? -1 : h.hl, bent: h.id === valid }))} onSmell={onSmell} jadar={44} />
}

/** Kynningin: útkirtlarnir í heild, hvað þeir gera og hvar. Smellur á hluta segir hvað hann gerir. */
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [valid, setValid] = useState('allt'), h = HOFUD.find((x) => x.id === valid)
  // Sami hlutur smelltur aftur fer í heildina.
  const smella = (id: string) => setValid(id === valid ? 'allt' : id)
  const blad = <>
    {h ? <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} r={h.r} /></Mal></>
      : <><h2>Útkirtlarnir væta, verja og kæla</h2>
        <Mal>Útkirtill losar efni um gang, út á húð eða inn í hol. Þannig verða til munnvatn, tár, sviti, brjóstamjólk og meltingarensím. Innkirtlar hafa enga ganga og losa hormónin sín út í blóðið. <H b="77" /></Mal>
        <Mal>Hér sjást kirtlarnir í höfðinu. Munnvatnið bleytir matinn, byrjar að melta sterkju og ver tennurnar. Þorni munnurinn er erfitt að kyngja og tennurnar skemmast hratt. Tárin halda auganu röku og hreinu. Þorni augað bólgnar hornhimnan og getur fengið sár. <H b="286, 460; Gu 775, 776; Ro 132" /></Mal></>}
    {MJO ? <Takkar merki="Hlutar" kostir={[['allt', 'Allir kirtlarnir'], ...HOFUD.map((x) => [x.id, x.n] as [string, string])]} gildi={valid} velja={setValid} />
      : h && <div className="takkar s-val"><button type="button" onClick={() => setValid('allt')}>Allir kirtlarnir</button></div>}
    {!h && <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir. Hér er hægri hliðin sýnd og kjálkinn er hafður gegnsær. <a href="#/utkirtlar/svitinn">Svitakirtlarnir</a> eru líka útkirtlar en þeir eru um alla húðina.</Mal>}
  </>
  return <Leiksvid {...ramma} lykill={valid} blad={blad}>
    <Strigi horn={HORN} hlidrun={0.12} min={6} max={80} ljomi={0.2} lysing="Höfuð með munnvatnskirtlum, tárakirtli og táraleiðinni"><Suspense fallback={null}>
      <Hofudid valid={valid} onVelja={smella} kupa={kupa(valid)} />
      <Nafnasyn valid={valid} alla={!MJO} onSmell={smella} />
    </Suspense></Strigi>
  </Leiksvid>
}

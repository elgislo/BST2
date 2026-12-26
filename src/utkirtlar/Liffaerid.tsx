import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import type { Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { HOFUD } from './hlutar'
import { Hofudid, MJO } from './Likon'

export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [v, setV] = useState('vangakirtill'), nl = useNafnaleikur(HOFUD.map(({ id, n, x, b }) => ({ id, n, x, b })))
  const valid = nl.virkt ? nl.lyst ?? '' : v, smella = (id: string) => (nl.virkt ? nl.smella(id) : setV(id)), h = HOFUD.find((x) => x.id === v)!, nofn = HOFUD.map((x) => ({ id: x.id, p: x.p, texti: x.n, hlid: x.hl, bent: x.id === valid }))
  const blad = nl.virkt ? nl.blad : <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} r={h.r} /></Mal>
    <div className="takkar"><button type="button" className="adal" onClick={nl.byrja}>Nafnaleikur</button></div>
    <Mal className="smatt">Útkirtill losar efni um gang, út á húð eða inn í hol. Hér er hægri hliðin sýnd og kjálkinn er hafður gegnsær. <a href="#/utkirtlar/svitinn">Svitakirtlarnir</a> eru líka útkirtlar en þeir eru um alla húðina.</Mal></>
  return <Leiksvid {...ramma} lykill={`${valid}${nl.lykill}`} blad={blad}>
    <Strigi horn={{ fra: MJO ? [-27, 3, 21] : [-28, 2, 23], a: MJO ? [-2.4, -4.4, 2.6] : [-2.4, -1.6, 2.6] }} hlidrun={0.12} min={6} max={80} ljomi={0.2} lysing="Höfuð með munnvatnskirtlum, tárakirtli og táraleiðinni"><Suspense fallback={null}>
      <Hofudid valid={valid} onVelja={smella} />
      {!nl.virkt && <Nofn listi={MJO ? nofn.filter((x) => x.bent) : nofn} onSmell={setV} jadar={44} />}
    </Suspense></Strigi>
  </Leiksvid>
}

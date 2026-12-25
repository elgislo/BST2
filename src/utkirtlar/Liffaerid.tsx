import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { BRJOST, HOFUD } from './hlutar'
import { Brjostid, Hofudid, MJO } from './Likon'

type Syn = 'hofud' | 'brjost'
const HORN: Record<Syn, Horn> = {
  hofud: { fra: MJO ? [-27, 3, 21] : [-28, 2, 23], a: MJO ? [-2.4, -4.4, 2.6] : [-2.4, -1.6, 2.6] },
  brjost: { fra: MJO ? [-34, 5, 13] : [-28, 4, 11], a: MJO ? [0, -2.6, 1.6] : [0, 0, 1.6] },
}
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['hofud', 'brjost'] as const, 'hofud')), [v0, setV] = useState('vangakirtill')
  const LISTI = syn === 'hofud' ? HOFUD : BRJOST, v = LISTI.some((x) => x.id === v0) ? v0 : LISTI[0].id, nl = useNafnaleikur(LISTI.map(({ id, n, x, b }) => ({ id, n, x, b })))
  const valid = nl.virkt ? nl.lyst ?? '' : v, smella = (id: string) => (nl.virkt ? nl.smella(id) : setV(id)), h = LISTI.find((x) => x.id === v)!, nofn = LISTI.map((x) => ({ id: x.id, p: x.p, texti: x.n, hlid: x.hl, bent: x.id === valid }))
  const blad = nl.virkt ? nl.blad : <><Takkar merki="Sýn" kostir={[['hofud', 'Höfuðið'], ['brjost', 'Brjóstið']]} gildi={syn} velja={setSyn} /><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} r={h.r} /></Mal>
    <div className="takkar"><button type="button" className="adal" onClick={nl.byrja}>Nafnaleikur</button></div>
    <Mal className="smatt">{syn === 'hofud' ? <>Útkirtill losar efni um gang, út á húð eða inn í hol. Hér er hægri hliðin sýnd og kjálkinn er hafður gegnsær.</> : <>Brjóstið er skorið í miðju og séð frá hlið. Kirtillinn er ummyndaður svitakirtill og hér sést hann eins og hann er við brjóstagjöf. <H b="Gr 139" /></>}</Mal></>
  return <Leiksvid {...ramma} lykill={`${syn}${valid}${nl.lykill}`} blad={blad}>
    <Strigi key={syn} horn={HORN[syn]} hlidrun={0.12} min={6} max={80} ljomi={0.2} lysing={syn === 'hofud' ? 'Höfuð með munnvatnskirtlum, tárakirtli og táraleiðinni' : 'Brjóst skorið í miðju'}><Suspense fallback={null}>
      {syn === 'hofud' ? <Hofudid valid={valid} onVelja={smella} /> : <Brjostid stig={{ gangar: 1, bledlar: 0.85, mjolk: 0.6 }} valid={valid} onVelja={smella} />}
      {!nl.virkt && <Nofn listi={MJO ? nofn.filter((x) => x.bent) : nofn} onSmell={setV} jadar={44} />}
    </Suspense></Strigi>
  </Leiksvid>
}

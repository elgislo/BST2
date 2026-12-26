import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import type { Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { BRJOST } from './hlutar'
import { Brjostid, MJO } from './Likon'

export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [v, setV] = useState('bledlar'), nl = useNafnaleikur(BRJOST.map(({ id, n, x, b }) => ({ id, n, x, b })))
  const valid = nl.virkt ? nl.lyst ?? '' : v, smella = (id: string) => (nl.virkt ? nl.smella(id) : setV(id)), h = BRJOST.find((x) => x.id === v)!, nofn = BRJOST.map((x) => ({ id: x.id, p: x.p, texti: x.n, hlid: x.hl, bent: x.id === valid }))
  const blad = nl.virkt ? nl.blad : <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} r={h.r} /></Mal>
    <div className="takkar"><button type="button" className="adal" onClick={nl.byrja}>Nafnaleikur</button></div>
    <Mal className="smatt">Brjóstið er skorið í miðju og séð frá hlið. Kirtillinn er ummyndaður svitakirtill og hér sést hann eins og hann er við brjóstagjöf. <H b="Gr 139" /></Mal></>
  return <Leiksvid {...ramma} lykill={`${valid}${nl.lykill}`} blad={blad}>
    <Strigi horn={{ fra: MJO ? [-34, 5, 13] : [-28, 4, 11], a: MJO ? [0, -2.6, 1.6] : [0, 0, 1.6] }} hlidrun={0.12} min={6} max={80} ljomi={0.2} lysing="Brjóst skorið í miðju, með göngum, bleðlum og fitu"><Suspense fallback={null}>
      <Brjostid stig={{ gangar: 1, bledlar: 0.85, mjolk: 0.6 }} valid={valid} onVelja={smella} />
      {!nl.virkt && <Nofn listi={MJO ? nofn.filter((x) => x.bent) : nofn} onSmell={setV} jadar={44} />}
    </Suspense></Strigi>
  </Leiksvid>
}

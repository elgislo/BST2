import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, type Rammi } from '../lifur/efni'
import { Fljot } from '../svid/Agnir'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Nofn } from '../svid/Nofn'
import { LIT } from '../utkirtlar/hlutar'
import { BRJOST } from './hlutar'
import { Brjostid, MJO } from './Likon'

/** Kynningin: brjóstið í heild, hvað það er, til hvers og hvar. Smellur á hluta segir hvað hann gerir. */
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [v, setV] = useState('allt'), h = BRJOST.find((x) => x.id === v), smella = (id: string) => setV(id === v ? 'allt' : id)
  // Mjólkin rennur þegar brjóstið sést í heild og þegar hlutarnir sem bera hana eru valdir.
  const rennur = !h || v === 'gangar' || v === 'varta', nofn = BRJOST.map((x) => ({ id: x.id, p: x.p, texti: x.n, hlid: x.hl, bent: x.id === v }))
  const blad = <>
    {h ? <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} r={h.r} /></Mal></>
      : <><h2>Brjóstið býr til mjólk handa barni</h2>
        <Mal>Inni í því er kirtill sem er ummyndaður svitakirtill. Mjólkin verður til í bleðlunum og rennur eftir göngum út um geirvörtuna. <H b="Gr 139; Gu 1014, 1015" /></Mal>
        <Mal>Brjóstið liggur framan á brjóstkassanum, á stóra brjóstvöðvanum. Það er að mestu fita þar til kirtillinn þroskast að fullu á meðgöngu. <H b="Gr 139; Gu 1014" /></Mal></>}
    {MJO ? <Takkar merki="Hlutar" kostir={[['allt', 'Allt brjóstið'], ...BRJOST.map((x) => [x.id, x.n] as [string, string])]} gildi={v} velja={setV} />
      : h && <div className="takkar"><button type="button" onClick={() => setV('allt')}>Allt brjóstið</button></div>}
    {!h && <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir. Brjóstið er skorið í miðju og séð frá hlið, eins og það er við brjóstagjöf.</Mal>}
  </>
  return <Leiksvid {...ramma} lykill={v} blad={blad}>
    <Strigi horn={{ fra: MJO ? [-34, 5, 13] : [-28, 4, 11], a: MJO ? [0, -2.6, 1.6] : [0, 0, 1.6] }} hlidrun={0.12} min={6} max={80} ljomi={0.2} lysing="Brjóst skorið í miðju, með göngum, bleðlum og fitu"><Suspense fallback={null}>
      <Brjostid stig={{ gangar: 1, bledlar: 0.85, mjolk: rennur || v === 'bledlar' ? 1 : 0.6, rennsli: rennur ? 1 : 0 }} valid={v} onVelja={smella} />
      <Fljot leid={[[-0.05, -1, 6.2], [-0.05, -1.3, 6.45], [-0.05, -2.3, 6.75], [-0.05, -4.4, 6.95], [-0.05, -7.5, 7.05]]} n={40} litur={LIT.mjolk} magn={() => (rennur ? 0.8 : 0)} r={0.1} hradi={0.4} dreif={0.1} ljos={0.4} />
      <Nofn listi={MJO ? nofn.filter((x) => x.bent) : nofn} onSmell={smella} jadar={44} />
    </Suspense></Strigi>
  </Leiksvid>
}

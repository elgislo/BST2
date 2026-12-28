import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Fljot } from '../svid/Agnir'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { MJO } from './Auga'
import './auga.css'
import { KV, LOGIN, TOTT } from './hlutar'
import { F, HORN, Login, Nafnasyn, Tott, type Syn } from './Likon'

/** Kynningin: hvað augað er, til hvers og hvar. Smellur á hluta segir hvað hann gerir. */
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['tott', 'log'] as const, 'tott')), [v, setV] = useState('allt')
  const L = syn === 'tott' ? TOTT : LOGIN, h = L.find((x) => x.id === v), heild = syn === 'tott' ? 'Allt augað' : 'Öll lögin', smella = (id: string) => setV(id === v ? 'allt' : id)
  const blad = <><Takkar merki="Sýn" kostir={[['tott', 'Í augntóttinni'], ['log', 'Lögin']]} gildi={syn} velja={(s) => { setSyn(s); setV('allt') }} />
    {h ? <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} r={h.r} /></Mal></>
      : syn === 'tott' ? <><h2>Augað breytir ljósi í boð til heilans</h2>
        <Mal>Hornhimnan og augasteinninn beina ljósinu á sjónhimnuna aftast í auganu. Þar verður það að taugaboðum sem fara með sjóntauginni til heilans. <H b="Gu 600, 609" /></Mal>
        <Mal>Augað er kúla framan til í augntóttinni. Sex vöðvar snúa því og tárin renna yfir það. <H b="Gr 932, 937, 947" /></Mal></>
        : <><h2>Veggur augans er þrjú lög</h2>
          <Mal>Yst eru hvítan og hornhimnan, í miðju æðan, brárbaugurinn og lithimnan og innst sjónhimnan. <H b="Gr 948" /></Mal>
          <Mal>Ljósið kemur inn að framan, í gegnum hornhimnuna, sjáaldrið, augasteininn og augnhlaupið, og lendir á sjónhimnunni. <H b="Gr 947; Gu 609" /></Mal></>}
    {MJO ? <Takkar merki="Hlutar" kostir={[['allt', heild], ...L.map((x) => [x.id, x.n] as [string, string])]} gildi={v} velja={setV} />
      : h && <div className="takkar"><button type="button" onClick={() => setV('allt')}>{heild}</button></div>}
    {!h && (syn === 'tott' ? <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir. Þetta er hægra augað. VI. heilataug er ekki í líkaninu en hún fer inn í hliðlæga beina vöðvann. <H b="Gr 943" /></Mal>
      : <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir. Hér eru þeir dregnir í sundur.</Mal>)}
  </>
  return <Leiksvid {...ramma} lykill={`${syn}${v}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.12} min={5} max={70} ljomi={0.2} lysing={syn === 'tott' ? 'Hægra auga með vöðvum og taugum' : 'Lög augans dregin í sundur'}><Suspense fallback={null}>
      {syn === 'tott' ? <Tott valid={v} onVelja={smella} /> : <><Login valid={v} onVelja={smella} />
        <Fljot leid={[[0, 0, 0.68 * F * KV], [0, 0, 0.3 * F * KV], [0, 0, (-0.13 * F - 0.08) * KV]]} n={46} litur="#ffe9b0" magn={() => (h ? 0 : 0.8)} r={0.09} hradi={0.3} dreif={0.16} ljos={0.9} /></>}
      <Nafnasyn syn={syn} valid={v} onSmell={smella} />
    </Suspense></Strigi>
  </Leiksvid>
}

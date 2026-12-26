import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Brjostid as Likan, MJO, type Brjoststig } from './Likon'

type Timi = 'barn' | 'kynthroski' | 'medganga' | 'gjof' | 'haett'
const TIMAR: Record<Timi, { n: string; h: string; x: string; b: string; r?: string[] }> = {
  barn: { n: 'Fyrir kynþroska', h: 'Aðeins stuttir gangar', x: 'Gangarnir eru litlir og ná ekki út fyrir vörtubauginn. Brjóst karla eru þannig alla ævi og gangarnir í þeim eru oft bara þræðir af frumum.', b: 'Gr 141' },
  kynthroski: { n: 'Eftir kynþroska', h: 'Estrógen lætur gangana greinast', x: 'Estrógen lætur gangana vaxa og greinast og fitu safnast fyrir. Bleðlarnir eru enn litlir og búa ekki til mjólk.', b: 'Gu 1014' },
  medganga: { n: 'Meðganga', h: 'Prógesterón fullgerir bleðlana', x: '', b: '' },
  gjof: { n: 'Brjóstagjöf', h: 'Bremsan fer með fylgjunni', x: 'Þegar fylgjan fæðist hrapa estrógen og prógesterón. Þá fær prólaktín að ráða og mjólkin kemur eftir 1 til 7 daga.', b: 'Gu 1015' },
  haett: { n: 'Brjóstagjöf hætt', h: 'Án sogs hættir framleiðslan', x: 'Hver gjöf tífaldar til tuttugufaldar prólaktín í um klukkustund. Hverfi þau boð missir brjóstið getuna til að búa til mjólk á um viku.', b: 'Gu 1015' },
}
/** Myndin og mælarnir fylgja vikum meðgöngunnar. Prólaktín fer að hækka í fimmtu viku. */
function gildi(t: Timi, v: number): { s: Brjoststig; m: [number, number, number, number]; o: [string, string, string, string] } {
  const u = v / 40, p = Math.max(0, (v - 5) / 35)
  if (t === 'barn') return { s: { gangar: 0.2, bledlar: 0, mjolk: 0 }, m: [0.02, 0.02, 0.04, 0], o: ['lágt', 'lágt', 'lágt', 'engin'] }
  if (t === 'kynthroski') return { s: { gangar: 1, bledlar: 0.16, mjolk: 0 }, m: [0.1, 0.1, 0.05, 0], o: ['sveiflast', 'sveiflast', 'lágt', 'engin'] }
  if (t === 'medganga') return { s: { gangar: 1, bledlar: 0.16 + 0.68 * u, mjolk: 0.18 * p }, m: [0.1 + 0.88 * u ** 1.4, 0.1 + 0.85 * u ** 1.1, 0.05 + 0.75 * p, 0.03 * p], o: ['hækkar', 'hækkar', v < 5 ? 'lágt' : v > 38 ? '10 til 20-falt' : 'hækkar', v > 24 ? 'dropar' : 'engin'] }
  if (t === 'gjof') return { s: { gangar: 1, bledlar: 0.92, mjolk: 1, rennsli: 1 }, m: [0.06, 0.04, 0.85, 0.95], o: ['lágt', 'lágt', 'toppur við hverja gjöf', 'allt að 1,5 l á dag'] }
  return { s: { gangar: 1, bledlar: 0.4, mjolk: 0.1 }, m: [0.1, 0.1, 0.05, 0], o: ['sveiflast', 'sveiflast', 'lágt', 'hverfur á um viku'] }
}
const LITIR = ['#ff9ac0', '#c58cff', '#ffb24a', '#fff0d0']
export default function Aevin({ ramma }: { ramma: Rammi }) {
  const [t, setT] = useState<Timi>('medganga'), [v, setV] = useState(24), T = TIMAR[t], g = gildi(t, v), med = t === 'medganga'
  return <Leiksvid {...ramma} lykill={t} blad={<><h2>{med && v < 8 ? 'Kirtillinn fer að stækka' : T.h}</h2>
    <Mal>{med ? v > 32 ? <>Kirtillinn er tilbúinn en estrógen og prógesterón halda aftur af mjólkinni. Aðeins fáeinir millilítrar af broddmjólk verða til á dag. <H b="Gu 1014" /></> : <>Estrógen og fleiri hormón lengja gangana. Prógesterón þarf til að bleðlarnir þroskist og frumurnar verði færar um að búa til mjólk. <H b="Gu 1014" /></> : <>{T.x} <H b={T.b} r={T.r} /></>}</Mal>
    <div className="valkostir i-rod" role="group" aria-label="Æviskeið">{(Object.keys(TIMAR) as Timi[]).map((k) => <button key={k} type="button" aria-pressed={k === t} onClick={() => setT(k)}>{TIMAR[k].n}</button>)}</div>
    {med && <Sledi n="Vika" v={v} set={setV} min={1} max={40} step={1} gildi={`${v}`} />}
    <div className="lifrarmaelar">{['Estrógen', 'Prógesterón', 'Prólaktín', 'Mjólk'].map((n, i) => <div key={n}><span>{n}</span><i><em style={{ width: `${g.m[i] * 100}%`, background: LITIR[i], opacity: 0.6, transition: 'width .6s' }} /></i><span><b style={{ color: LITIR[i] }}>{g.o[i]}</b></span></div>)}</div>
    <Mal className="smatt">{t === 'gjof' ? <>Broddmjólk er fyrsta mjólkin. Í henni er álíka mikið prótein og mjólkursykur og síðar en næstum engin fita. Framleiðslan minnkar oft mikið eftir 7 til 9 mánuði en getur haldist árum saman. Sogið hamlar líka oft egglosi, en ekki hjá öllum og ekki alla brjóstagjöfina. <H b="Gu 1014, 1015" /></> : 'Mælarnir sýna stefnuna, ekki nákvæmt magn.'}</Mal></>}>
    <Strigi horn={{ fra: MJO ? [-34, 5, 13] : [-26, 4, 10], a: MJO ? [0, -3.4, 1.8] : [0, 0, 1.8] }} hlidrun={0.12} min={5} max={80} ljomi={0.2} lysing="Brjóst skorið í miðju, með göngum og bleðlum"><Suspense fallback={null}><Likan stig={g.s} flatt={t === 'barn' ? 1 : 0} />{!MJO && <><Merki position={[-0.2, -0.95, t === 'barn' ? 1.98 : 6.2]} hlid={60} texti="Geirvarta" flokkur="lina" />{t !== 'barn' && <Merki position={[-0.2, 3.4, 2.6]} hlid={170} texti="Bleðlar" flokkur="lina" />}<Merki position={t === 'barn' ? [-0.2, -0.3, 1.5] : [-0.2, 0.9, 3.6]} hlid={t === 'barn' ? 130 : 190} texti="Mjólkurgangar" flokkur="lina" /></>}</Suspense></Strigi>
  </Leiksvid>
}

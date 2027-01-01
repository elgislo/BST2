import { Suspense, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Mastfruma, Vidbragd } from './Vorn'

export type Ham = 'ofnaemi'
interface Skref { t: string; h: string; x: string; b?: string; r?: string[] }
const OF: Skref[] = [
  { t: 'Fyrsta snerting', h: 'Næming', x: 'Við fyrstu snertingu mynda ofnæmisgjarnir einstaklingar IgE-mótefni gegn meinlausum vaka. IgE festist þétt við FcεRI-viðtaka á mastfrumum og basafrumum. Engin einkenni koma strax.', b: 'Ro 112' },
  { t: 'Önnur snerting', h: 'Mastfruman losar', x: 'Næst þegar vakinn kemur krossbindur hann IgE á mastfrumunni. Hún losar strax histamín og myndar prostaglandín og hvítkornaefni (leukótríen).', b: 'Ro 112–114' },
  { t: 'Viðbragð', h: 'Innan mínútna', x: 'Histamín, prostaglandín og leukótríen víkka æðar, auka æðaleka, herpa slétta vöðva í berkjum og auka slímseyti. Síðbúið bólguviðbragð getur svo fylgt 2 til 24 tímum síðar.', b: 'Ro 113' },
  { t: 'Ofnæmislost', h: 'Ofnæmislost', x: 'Berist vakinn um líkamann geta komið fram alvarlegur berkjukrampi, barkakýlisbjúgur og víðtæk æðavíkkun með lífshættulegu blóðþrýstingsfalli á örfáum mínútum.', b: 'Ro 113; Ja 621' },
  { t: 'Fjórar gerðir', h: 'Fjórar gerðir ofnæmis', x: '' },
]
const GERD: [string, string, string][] = [['I', 'Bráðaofnæmi. IgE á mastfrumum losar histamín og leukótríen innan mínútna.', 'Frjókorn, hnetur, býflugnaeitur, penicillín'], ['II', 'Mótefnamiðlað. Mótefni bindast vökum á frumum eða vefjum og valda eyðingu eða truflun.', 'Röng blóðgjöf, sjálfsofnæmisblóðrof'], ['III', 'Mótefnafléttur. Vaka-mótefnafléttur setjast í æðar, nýru eða liði og virkja komplement.', 'Gaukulbólga eftir streptókokka, rauðir úlfar'], ['IV', 'T-frumumiðlað (seint). T-frumur losa boðefni eða drepa frumur á 12 til 72 klukkustundum.', 'Berklapróf, snertiofnæmi (t.d. eiturflétta)']]
const MAST: Horn = { fra: [0.4, 0, 17.5], a: [-0.1, -0.5, 0] }, VID: Horn = { fra: [0.4, 0.6, 15.5], a: [0, -0.1, 0] }
const Strengur = ({ s, i, fara, lok = 99 }: { s: Skref[]; i: number; fara: (n: number) => void; lok?: number }) => <ol className="leidarkort">{s.map((x, n) => <li key={x.t} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === i} disabled={n > lok} onClick={() => fara(n)}>{x.t}</button></li>)}</ol>

/** Ofnæmi er með sína eigin framsetningu. */
export default function Fyrstu({ ham, hamir, onHam, heim, skapur }: { ham: Ham; hamir: [string, string][]; onHam: (h: string) => void; heim: () => void; skapur: ReactNode }) {
  const [i, setI] = useState(0), [adr, setAdr] = useState(false)
  const fara = (n: number) => { setI(n); setAdr(false) }
  const texti = (s: Skref) => <><h2>{s.h}</h2><Mal>{s.x} <H b={s.b} r={s.r} /></Mal></>
  const afram = (n: number) => <button type="button" className="adal" onClick={() => fara(n)}>Áfram</button>
  const blad: ReactNode = i === 4 ? <><h2>{OF[4].h}</h2><Mal sem="ul" className="radir">{GERD.map(([n, x, d]) => <li key={n}><b>{n}.</b> {x} <span className="smatt">{d}.</span></li>)}</Mal><Mal className="smatt"><H b="Ro 110, 111, 116–119; 425" /></Mal></>
      : <>{adr ? <><h2>Adrenalín virkar strax</h2><Mal>Adrenalín slakar á berkjuvöðvum gegnum β-viðtaka og þrengir æðar gegnum α-viðtaka til að snúa blóðþrýstingsfallinu við. <H b="Ja 621" /></Mal></> : texti(OF[i])}<div className="takkar">{i === 3 && <button type="button" className={adr ? '' : 'adal'} aria-pressed={adr} onClick={() => setAdr(!adr)}>Sprauta adrenalíni</button>}{i !== 3 ? afram(i + 1) : <button type="button" onClick={() => fara(4)}>Áfram</button>}</div></>
  return (
    <Leiksvid titill="Sjúkdómar" heim={heim} ham={ham} hamir={hamir} onHam={onHam} lykill={`${ham}${i}${adr}`} blad={blad} nidri={<Strengur s={OF} i={i} fara={fara} />}>
      <Strigi horn={i < 2 || i === 4 ? MAST : VID} hlidrun={0.1} ljomi={0.35} lysing="Þrívíddarmynd: mastfruma og æðar"><Suspense fallback={null}>{i < 2 ? <Mastfruma skref={i as 0 | 1} /> : i === 4 ? <Mastfruma skref={1} /> : <Vidbragd stig={adr ? 'lyf' : i === 3 ? 'lost' : 'vidbragd'} />}</Suspense></Strigi>
      {skapur}
    </Leiksvid>
  )
}

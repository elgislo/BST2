import { Suspense, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Botnlanginn } from '../sjukdomar/vefir/botnlangi'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Maelar } from '../utkirtlar/Maelar'

const STIG: { n: string; h: string; x: ReactNode; m: [number, string][] }[] = [
  { n: 'Heilbrigður', h: 'Slímið á greiða leið', m: [[0.45, '6 mm'], [0.08, 'lágur'], [0.15, 'fáar']], x: <>Slímhúðin býr stöðugt til slím. Það rennur út í ristilinn á meðan opið er frjálst. <H b="Ro 600" /></> },
  { n: 'Stífla', h: 'Eitthvað lokar opinu', m: [[0.52, 'þenst út'], [0.38, 'hækkar'], [0.28, 'fjölgar']], x: <>Stífla er talin finnast í 50 til 80% tilfella. Saurkökkur eða bólginn eitilvefur getur lokað opinu. Saurkökkur finnst þó aðeins hjá um fjórðungi og hann finnst líka í heilbrigðum botnlöngum. Hann skýrir því ekki öll tilfelli. <H b="Ro 600; Gr 322" r={['tran21']} /></> },
  { n: 'Þrýstingur', h: 'Blóðið kemst ekki burt', m: [[0.68, 'þenst út'], [0.85, 'hár'], [0.55, 'fjölgar']], x: <>Slímið safnast fyrir bak við stífluna. Þrýstingurinn klemmir bláæðarnar saman og veggurinn fær of lítið súrefni. <H b="Ro 600" /></> },
  { n: 'Bólga', h: 'Veggurinn fyllist af daufkyrningum', m: [[0.83, '11 mm'], [1, 'mjög hár'], [1, 'mjög margar']], x: <>Bakteríur komast inn í vegginn og daufkyrningar elta þær. Þegar þeir sjást í vöðvalaginu er greiningin staðfest. <H b="Ro 600, 601" /></> },
  { n: 'Rof', h: 'Gat kemur á vegginn', m: [[0.7, 'rofnar'], [0.5, 'fellur'], [1, 'leka út']], x: <>Hluti veggjarins deyr og rofnar. Þá berast bakteríur út í kviðarholið og valda lífhimnubólgu. <H b="Ro 601; Gr 322" /></> },
]
export default function Bolgan({ ramma }: { ramma: Rammi }) {
  const [i, setI] = useState(0), s = STIG[i]
  return <Leiksvid {...ramma} lykill={`${i}`} blad={<><Takkar merki="Stig" kostir={STIG.map((q, k) => [String(k), q.n] as [string, string])} gildi={String(i)} velja={(k) => setI(+k)} /><h2>{s.h}</h2><p className="latina">Appendicitis</p><Mal>{s.x}</Mal>
    <Maelar merki={[['Þvermál', '#e8a860'], ['Þrýstingur', '#ff7a5c'], ['Bakteríur', '#5fd0a0']]} f={() => STIG[i].m} />
    <div className="takkar"><button type="button" className="adal" onClick={() => setI((i + 1) % STIG.length)}>{i < STIG.length - 1 ? 'Næsta stig' : 'Byrja aftur'}</button></div>
    <Mal className="smatt">Þvermálið er meðaltal úr mörgum rannsóknum. Um 7% fólks fá botnlangabólgu einhvern tímann. <a href="#/sjukdomar/botnlangi">Meira um sjúkdóminn</a> <H b="Ro 600" r={['kacprzyk19']} /></Mal></>}>
    <Strigi horn={{ fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }} hlidrun={0.12} lysing={`Botnlangi, ${s.n}`}><Suspense fallback={null}><Botnlanginn s={i ? 1 : 0} stig={i} /></Suspense></Strigi>
  </Leiksvid>
}

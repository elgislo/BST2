import { Suspense, useEffect, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import type { P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Nofn } from '../svid/Nofn'
import { Hjarta } from './Likon'
import { Brjost, nullstilla } from './Senur'

const HORN: Horn = { fra: MJO ? [0.4, 3.9, 11] : [0.4, 4.1, 9.4], a: [0, MJO ? 3.1 : 4, 0] }
const HLUTAR: { id: string; n: string; l: string; x: string; b: string; p: P3; hl: -1 | 1 }[] = [
  { id: 'barkakyli', n: 'Barkakýli', l: 'Larynx', x: 'Hleypir loftinu niður í barkann og myndar röddina. Speldið lokar því þegar þú kyngir, annars færi matur niður í lungun.', b: 'Gu 474; Gr 854', p: [-0.1, 5.5, 0.2], hl: -1 },
  { id: 'barki', n: 'Barki', l: 'Trachea', x: 'Ber loftið niður að lungunum. Brjóskskeifur halda honum opnum, annars félli hann saman.', b: 'Gu 472', p: [0.1, 4.95, 0.1], hl: 1 },
  { id: 'berkjur', n: 'Berkjur', l: 'Bronchi', x: 'Dreifa loftinu um lungun. Þær greinast æ smærra og enda í lungnablöðrum, þar sem súrefnið fer út í blóðið.', b: 'Gu 472, 489', p: [0.3, 4.24, 0], hl: 1 },
  { id: 'haegra', n: 'Hægra lunga', l: 'Pulmo dexter', x: 'Er þrjú blöð og aðeins stærra en það vinstra, af því að hjartað er meira vinstra megin.', b: 'Gr 167, 169', p: [-0.95, 4.4, 0.6], hl: -1 },
  { id: 'vinstra', n: 'Vinstra lunga', l: 'Pulmo sinister', x: 'Er aðeins tvö blöð, af því að hjartað tekur pláss frá því.', b: 'Gr 167, 169', p: [0.95, 4.4, 0.6], hl: 1 },
  { id: 'rif', n: 'Rifin', l: 'Costae', x: 'Þegar þú andar djúpt lyfta vöðvar rifjunum. Þau vísa þá beint fram, svo brjóstholið dýpkar og meira loft kemst inn.', b: 'Gu 465', p: [-1.24, 3.3, 0.3], hl: -1 },
  { id: 'thind', n: 'Þind', l: 'Diaphragma', x: 'Aðalvöðvi öndunarinnar. Hún dregst saman, fer niður og togar lungun með sér, svo loft sogast inn. Þegar hún slakar á dragast lungun saman af sjálfu sér og loftið fer út.', b: 'Gu 465', p: [0.6, 2.95, 0.6], hl: 1 },
]
/** Kynningin: hvað lungun eru, til hvers og hvar. Smellur á hluta segir hvað hann gerir. */
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [v, setV] = useState('allt'), h = HLUTAR.find((x) => x.id === v), smella = (id: string) => setV(id === v ? 'allt' : id)
  useEffect(() => { nullstilla() }, [])
  const blad = <>
    {h ? <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} /></Mal></>
      : <><h2>Lungun koma súrefni í blóðið</h2>
        <Mal>Frumurnar þurfa súrefni og þurfa að losna við koltvísýring. Í lungunum skiptir blóðið öðru út fyrir hitt. Bregðist það er heilinn með fyrstu líffærum til að finna fyrir því. <H b="Gu 465, 501" /></Mal>
        <Mal>Þau eru í brjóstholinu, hvort sínum megin við hjartað, og hvíla á þindinni. <H b="Gr 167, 169" /></Mal></>}
    {MJO ? <Takkar merki="Hlutar" kostir={[['allt', 'Öll lungun'], ...HLUTAR.map((x) => [x.id, x.n] as [string, string])]} gildi={v} velja={setV} />
      : h && <div className="takkar"><button type="button" onClick={() => setV('allt')}>Öll lungun</button></div>}
    {!h && <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir. Lungun anda hér í hvíld, 12 sinnum á mínútu. <H b="Gu 472" /></Mal>}
  </>
  return <Leiksvid {...ramma} lykill={v} blad={blad}><Strigi horn={HORN} hlidrun={0.12} min={3} max={30} ljomi={0.3} lysing="Lungu í brjóstkassa sem andar"><Suspense fallback={null}>
    <Brjost rif={v === 'rif' ? 0.5 : 0.14} lunga={0.86} valid={v} onVelja={smella} /><Hjarta />
    <Nofn listi={HLUTAR.filter((x) => !MJO || x.id === v).map((x) => ({ id: x.id, p: x.p, texti: x.n, hlid: x.hl, bent: x.id === v }))} onSmell={smella} jadar={44} />
  </Suspense></Strigi></Leiksvid>
}

import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Bitur, Utlina } from '../magi/Likami'
import { useNet } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Nofn } from '../svid/Nofn'
import { Garnir, MJO } from './efni'
import { BIL, BOTNL, HLUTAR, X0 } from './form'

type Syn = 'utan' | 'rekja' | 'hengi'
export const ALLIR = [...HLUTAR.slice(0, 4), BOTNL, ...HLUTAR.slice(4)]
export const KVIDUR: Horn = { fra: [0.4, 1.4, MJO ? 8.6 : 7.4], a: [0, MJO ? 0.65 : 0.75, 0.2] }
const HORN: Record<Syn, Horn> = { utan: KVIDUR, rekja: { fra: MJO ? [5.6, -2, 48] : [5, 0, 37], a: MJO ? [5.6, -2, 0] : [5, -0.9, 0] }, hengi: { fra: [2.2, 1.6, MJO ? 8 : 6.6], a: [0, MJO ? 0.65 : 0.8, 0.2] } }
const RAUD = { a: '#c8323c', b: '#7a1420', tid: 6, hryf: 0.006, gljai: 0.8 }, BLA = { a: '#4a66b8', b: '#26346e', tid: 6, hryf: 0.006, gljai: 0.8 }
function Hengid({ syn }: { syn: boolean }) {
  const g = useNet('tharmar')
  return <><Bitur geo={g.hengi} gerd={{ a: '#f0c070', b: '#c8803e', tid: 5, hryf: 0.02, gljai: 0.8, tvihlida: true }} birta={syn ? 0.56 : 0} /><Bitur geo={g.botnlangahengi} gerd={{ a: '#f0c070', b: '#c8803e', tid: 5, hryf: 0.02, tvihlida: true }} birta={syn ? 0.56 : 0} /><Bitur geo={g.hengisslagaed} gerd={RAUD} birta={syn ? 1 : 0} ljos={0.12} /><Bitur geo={g.nedrislagaed} gerd={RAUD} birta={syn ? 1 : 0} ljos={0.12} /><Bitur geo={g.hengisblaaed} gerd={BLA} birta={syn ? 1 : 0} ljos={0.12} /></>
}
export function Magi({ birta }: { birta: number }) { const g = useNet('likami'); return <Bitur geo={g.magi} gerd={{ a: '#d98a7c', b: '#a24642', tid: 3, hryf: 0.01 }} birta={birta} /> }
/** Það sem er framan við hvern falinn hluta þegar horft er á kviðinn. Þegar hluturinn er valinn eða spurt er um hann verða þeir glærir. */
const FRAMAN: Record<string, string[]> = {
  skeifugorn: ['thverristill', 'asgorn'],
  fallristill: ['asgorn', 'dausgorn'],
  bugaristill: ['dausgorn', 'asgorn'],
  endatharmur: ['dausgorn', 'bugaristill'],
  botnlangi: ['dausgorn', 'asgorn'],
}
export const framan = (fal: string | null) => (id: string) => (fal && FRAMAN[fal]?.includes(id) ? 0.16 : 1)
/** Glærir hlutar taka ekki við smellum, svo smellur nær í gegn á hlutinn á bak við. */
export const smellanlegt = (fal: string | null) => (id: string) => framan(fal)(id) === 1
/** Nöfnin á þörmunum. Með `alla` sést hvert nafn, annars aðeins það sem er valið. Með `spurt` er nafnið falið með spurningarmerki. */
export function Nafnasyn({ valid, alla, spurt = false, onSmell }: { valid: string | null; alla: boolean; spurt?: boolean; onSmell: (id: string) => void }) {
  return <Nofn listi={ALLIR.filter((h) => alla || h.id === valid).map((h) => ({ id: h.id, p: h.p, texti: spurt ? '?' : h.n, hlid: h.hl, bent: h.id === valid }))} onSmell={onSmell} />
}
function Rakning({ upp, children }: { upp: boolean; children: (t: () => number) => React.ReactNode }) {
  const t = useRef(0)
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); t.current = Math.min(1, Math.max(0, t.current + (upp ? d / 5 : -d / 2.2))) })
  return <>{children(() => t.current)}</>
}
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['utan', 'rekja', 'hengi'] as const, 'utan')), [valid, setValid] = useState('allt')
  const v = ALLIR.find((h) => h.id === valid), lyst = syn === 'hengi' ? '' : valid
  // Sami hlutur smelltur aftur fer í heildina.
  const smella = (id: string) => setValid(id === valid ? 'allt' : id)
  const blad = <><Takkar merki="Sýn" kostir={[['utan', 'Í kviðnum'], ['rekja', 'Rekja upp'], ['hengi', 'Hengið']]} gildi={syn} velja={(s) => { setSyn(s); setValid('allt') }} />
    {syn === 'utan' ? <>{v ? <><h2>{v.n}</h2><p className="latina">{v.l}</p><Mal>{v.x} <H b={v.b2} /></Mal></>
      : <><h2>Þarmarnir taka næringu og vatn úr matnum</h2>
        <Mal>Maukið úr maganum fer fyrst um smáþarmana. Þar klárast meltingin og nær öll næringin og um 80 til 85% af vatninu fara út í blóðið og vessaæðarnar. Digurgirnið tekur við afganginum, dregur úr honum vatn og gerir hann að hægðum. Fari maukið of hratt í gegn næst vatnið ekki úr því og þú færð niðurgang. <H b="Gu 793, 794; 471, 474, 476, 478, 479" r={['kiela16']} /></Mal>
        <Mal>Þetta er eitt langt rör frá maganum að endaþarmsopinu. Smáþarmarnir liggja í lykkjum og digurgirnið fer eins og rammi í kringum þá. Veggurinn í smáþörmunum er allur í fellingum og totum, því meira næst úr matnum þegar hann snertir stærra yfirborð. <H b="471; Gr 312, 319" /></Mal></>}
      {MJO && <Takkar merki="Hlutar" kostir={[['allt', 'Allir þarmarnir'], ...ALLIR.map((h) => [h.id, h.n] as [string, string])]} gildi={valid} velja={setValid} />}
      {!MJO && v && <div className="takkar s-val"><button type="button" onClick={() => setValid('allt')}>Allir þarmarnir</button></div>}
      {!v && <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir. Ljósu rákirnar á ristlinum eru langvöðvinn. Hann er safnaður í þrjú bönd og þess vegna bungar veggurinn út á milli þeirra. <H b="Gu 770; Gr 320" /></Mal>}</>
      : syn === 'rekja' ? <><h2>Nær fjórar líkamslengdir</h2><Mal>Smáþarmarnir eru um 5 metrar í lifandi fólki og digurgirnið um einn og hálfur. Allt þetta kemst fyrir af því að það liggur í lykkjum. <H b="Gr 312, 319" r={['teitelbaum13']} /></Mal><Mal className="smatt">Í látnum mælast smáþarmarnir 6 til 7 metrar, því þá slaknar á vöðvunum í veggnum. Tortora segir um 3 metra í lifandi fólki. <H b="Gr 312; 470" /></Mal>
        <ul className="lykill i-rod">{[HLUTAR[0], HLUTAR[1], HLUTAR[2]].map((h) => <li key={h.id}><i style={{ background: h.a }} />{h.n}</li>)}<li><i style={{ background: '#a95845' }} />Digurgirni</li></ul>
        <Mal className="smatt">Hver dálkur er jafn langur og líkaminn. Þykktin er ýkt svo litirnir sjáist. <H b="Gr 312–314, 319" /></Mal></>
        : <><h2>Hengið heldur öllu saman</h2><Mal>Þarmarnir liggja ekki lausir. Þunn, tvöföld felling úr lífhimnunni festir ásgörn og dausgörn við bakvegg kviðarins eins og blævængur. Æðar, taugar og vessaæðar liggja í fitunni á milli blaðanna. <H b="Gr 309" /></Mal>
          <Mal className="smatt">Efri hengisslagæð nærir smáþarmana og fyrri hluta ristilsins. Neðri hengisslagæð tekur við í fallristlinum. <H b="Gr 313–315, 323" /></Mal></>}</>
  const fal = syn === 'utan' ? valid : null
  return <Leiksvid {...ramma} lykill={`${syn}${valid}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.12} min={2} max={70} lysing="Þarmarnir í þrívídd"><Suspense fallback={null}>
      <Utlina styrkur={syn === 'rekja' ? 0.75 : 0.22} />
      <Rakning upp={syn === 'rekja'}>{(t) => <Garnir rakt={t} valid={lyst} onVelja={syn === 'hengi' ? undefined : smella} smellanlegt={smellanlegt(fal)} birta={(id) => (syn === 'hengi' ? (id === 'asgorn' || id === 'dausgorn' ? 0.16 : 0.3) : framan(fal)(id))} />}</Rakning>
      <Magi birta={syn === 'rekja' ? 0.08 : 0.24} />
      <Hengid syn={syn === 'hengi'} />
      {syn === 'utan' && <Nafnasyn valid={valid} alla={!MJO} onSmell={smella} />}
      {syn === 'rekja' && <><Merki position={[X0 + 1.5 * BIL, MJO ? 0 : 8.6, 0.4]} texti="Smáþarmar, 6 til 7 m" /><Merki position={[X0 + 4 * BIL, -8.9, 0.4]} texti="Digurgirni, 1,5 m" /></>}
      {syn === 'hengi' && <><Merki position={[-0.1, 1.25, 0.75]} hlid={-60} texti="Efri hengisslagæð" flokkur="lina" /><Merki position={[0.3, 0.75, 0.6]} hlid={60} texti="Hengið" flokkur="lina fremst" /></>}
    </Suspense></Strigi>
  </Leiksvid>
}

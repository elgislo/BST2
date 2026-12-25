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
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { Garnir, MJO } from './efni'
import { BIL, BOTNL, HLUTAR, X0 } from './form'

type Syn = 'utan' | 'rekja' | 'hengi'
const ALLIR = [...HLUTAR.slice(0, 4), BOTNL, ...HLUTAR.slice(4)]
const KVIDUR: Horn = { fra: [0.4, 1.4, MJO ? 8.6 : 7.4], a: [0, MJO ? 0.65 : 0.75, 0.2] }
const HORN: Record<Syn, Horn> = { utan: KVIDUR, rekja: { fra: MJO ? [5.6, -2, 48] : [5, 0, 37], a: MJO ? [5.6, -2, 0] : [5, -0.9, 0] }, hengi: { fra: [2.2, 1.6, MJO ? 8 : 6.6], a: [0, MJO ? 0.65 : 0.8, 0.2] } }
const RAUD = { a: '#c8323c', b: '#7a1420', tid: 6, hryf: 0.006, gljai: 0.8 }, BLA = { a: '#4a66b8', b: '#26346e', tid: 6, hryf: 0.006, gljai: 0.8 }
function Hengid({ syn }: { syn: boolean }) {
  const g = useNet('tharmar')
  return <><Bitur geo={g.hengi} gerd={{ a: '#f0c070', b: '#c8803e', tid: 5, hryf: 0.02, gljai: 0.8, tvihlida: true }} birta={syn ? 0.56 : 0} /><Bitur geo={g.botnlangahengi} gerd={{ a: '#f0c070', b: '#c8803e', tid: 5, hryf: 0.02, tvihlida: true }} birta={syn ? 0.56 : 0} /><Bitur geo={g.hengisslagaed} gerd={RAUD} birta={syn ? 1 : 0} ljos={0.12} /><Bitur geo={g.nedrislagaed} gerd={RAUD} birta={syn ? 1 : 0} ljos={0.12} /><Bitur geo={g.hengisblaaed} gerd={BLA} birta={syn ? 1 : 0} ljos={0.12} /></>
}
function Magi({ birta }: { birta: number }) { const g = useNet('likami'); return <Bitur geo={g.magi} gerd={{ a: '#d98a7c', b: '#a24642', tid: 3, hryf: 0.01 }} birta={birta} /> }
function Rakning({ upp, children }: { upp: boolean; children: (t: () => number) => React.ReactNode }) {
  const t = useRef(0)
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); t.current = Math.min(1, Math.max(0, t.current + (upp ? d / 5 : -d / 2.2))) })
  return <>{children(() => t.current)}</>
}
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['utan', 'rekja', 'hengi'] as const, 'utan')), [valid, setValid] = useState('asgorn'), nl = useNafnaleikur(ALLIR.map(({ id, n, x, b2 }) => ({ id, n, x, b: b2 })))
  const s: Syn = nl.virkt ? 'utan' : syn, v = ALLIR.find((h) => h.id === valid)!, lyst = nl.virkt ? nl.lyst ?? '' : s === 'hengi' ? '' : valid
  const smella = (id: string) => (nl.virkt ? nl.smella(id) : setValid(id))
  const blad = nl.virkt ? nl.blad : <><Takkar merki="Sýn" kostir={[['utan', 'Í kviðnum'], ['rekja', 'Rekja upp'], ['hengi', 'Hengið']]} gildi={syn} velja={setSyn} />
    {syn === 'utan' ? <><h2>{v.n}</h2><p className="latina">{v.l}</p><Mal>{v.x} <H b={v.b2} /></Mal><div className="takkar"><button type="button" className="adal" onClick={nl.byrja}>Nafnaleikur</button></div><Mal className="smatt">Ljósu rákirnar á ristlinum eru langvöðvinn. Hann er safnaður í þrjú bönd og þess vegna bungar veggurinn út á milli þeirra. <H b="Gu 770; Gr 320" /></Mal></>
      : syn === 'rekja' ? <><h2>Nær fjórar líkamslengdir</h2><Mal>Smáþarmarnir eru 6 til 7 metrar og digurgirnið um einn og hálfur. Allt þetta kemst fyrir af því að það liggur í lykkjum. <H b="Gr 312, 319" /></Mal>
        <ul className="lykill i-rod">{[HLUTAR[0], HLUTAR[1], HLUTAR[2]].map((h) => <li key={h.id}><i style={{ background: h.a }} />{h.n}</li>)}<li><i style={{ background: '#a95845' }} />Digurgirni</li></ul>
        <Mal className="smatt">Hver dálkur er jafn langur og líkaminn. Þykktin er ýkt svo litirnir sjáist. <H b="Gr 312–314, 319" /></Mal></>
        : <><h2>Hengið heldur öllu saman</h2><Mal>Þarmarnir liggja ekki lausir. Þunn, tvöföld felling úr lífhimnunni festir ásgörn og dausgörn við bakvegg kviðarins eins og blævængur. Æðar, taugar og vessaæðar liggja í fitunni á milli blaðanna. <H b="Gr 309" /></Mal>
          <Mal className="smatt">Efri hengisslagæð nærir smáþarmana og fyrri hluta ristilsins. Neðri hengisslagæð tekur við í fallristlinum. <H b="Gr 313–315, 323" /></Mal></>}</>
  return <Leiksvid {...ramma} lykill={`${s}${valid}${nl.lykill}`} blad={blad}>
    <Strigi horn={HORN[s]} hlidrun={0.12} min={2} max={70} lysing="Þarmarnir í þrívídd"><Suspense fallback={null}>
      <Utlina styrkur={s === 'rekja' ? 0.75 : 0.22} />
      <Rakning upp={s === 'rekja'}>{(t) => <Garnir rakt={t} valid={lyst} onVelja={s === 'hengi' ? undefined : smella} birta={(id) => (s === 'hengi' ? (id === 'asgorn' || id === 'dausgorn' ? 0.16 : 0.3) : 1)} />}</Rakning>
      <Magi birta={s === 'rekja' ? 0.08 : 0.24} />
      <Hengid syn={s === 'hengi'} />
      {s === 'utan' && !nl.virkt && <Nofn listi={ALLIR.map((h) => ({ id: h.id, p: h.p, texti: h.n, hlid: h.hl, bent: h.id === valid }))} onSmell={setValid} />}
      {s === 'rekja' && <><Merki position={[X0 + 1.5 * BIL, MJO ? 0 : 8.6, 0.4]} texti="Smáþarmar, 6 til 7 m" /><Merki position={[X0 + 4 * BIL, -8.9, 0.4]} texti="Digurgirni, 1,5 m" /></>}
      {s === 'hengi' && <><Merki position={[-0.1, 1.25, 0.75]} hlid={-60} texti="Efri hengisslagæð" flokkur="lina" /><Merki position={[0.3, 0.75, 0.6]} hlid={60} texti="Hengið" flokkur="lina fremst" /></>}
    </Suspense></Strigi>
  </Leiksvid>
}

/** Flipinn Skipulagið: kort af taugakerfinu. Smelltu á kerfi á líkamanum eða í trénu, lestu eina málsgrein og farðu þangað sem þú færð að gera eitthvað.
 * Líkaminn er sá sami og annars staðar (Taugalikami í heili/Senur.tsx). Merkin eru lögð ofan á hann hér. */
import { Suspense, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Taugalikami, type Taugahopur } from '../heili/Senur'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { stokkva } from '../svid/leid'

const TRE: { k: string; d: number; n: string; synd: Partial<Record<Taugahopur, number>>; t: string; b: string; r?: string[]; leid: [string, string][]; m?: { p: [number, number, number]; h: number } }[] = [
  { k: 'mtk', d: 0, n: 'Miðtaugakerfi', synd: { heili: 1, maena: 1 }, t: 'Heili og mæna. Samþætta skynboð, geyma minningar og senda skipanir til vöðva og líffæra.', b: 'Gr 31, 32; Me 66', leid: [['/heilinn', 'Skoða heilann'], ['/maena', 'Skoða mænuna']] },
  { k: 'heili', d: 1, n: 'Heili', synd: { heili: 1 }, t: 'Í heilanum öllum eru um 86 milljarðar taugafrumna og um fimmtungur þeirra í heilaberkinum. Grátt efni (frumubolir) klæðir hvelin að utan en hvítt efni (símar) fyllir þau að innan.', b: 'Gr 32; Me 77', r: ['azevedo09', 'herculano09'], leid: [['/heilinn', 'Skoða heilann']], m: { p: [0.3, 7.9, 0.3], h: 90 } },
  { k: 'maena', d: 1, n: 'Mæna', synd: { maena: 1 }, t: 'Flytur skyn- og hreyfiboð milli heila og líkama og keyrir sjálfstæð mænuviðbrögð. Gráa efnið er fiðrildislaga innst en hvíta efnið utan um.', b: 'Gu 545; Gr 32; Me 71', leid: [['/maena', 'Skoða mænuna']], m: { p: [0, 3.6, -0.4], h: 130 } },
  { k: 'utk', d: 0, n: 'Úttaugakerfi', synd: { heilat: 1, maenut: 1 }, t: 'Allar taugar og hnoð utan heila og mænu: 12 pör heilatauga, 31 par mænutauga, taugahnoð og skynnemar.', b: 'Gr 31, 109, 850; Me 66, 67', leid: [['/maena/heilataugar', 'Heilataugarnar tólf'], ['/maena/geirar', 'Húðgeirarnir']], m: { p: [-2.2, 2.2, 0], h: -50 } },
  { k: 'vil', d: 1, n: 'Viltaugakerfi', synd: { maenut: 1, heilat: 0.6 }, t: 'Tekur við meðvituðu skyni og stýrir beinagrindarvöðvum. Ein hreyfitaugafruma nær alla leið frá mænu út í vöðvann.', b: 'Gr 33, 34; Gu 729; Me 66', leid: [['/heili/mtk/tain', 'Miðtaugakerfið: táin'], ['/heili/utk/leikur', 'Úttaugakerfið: strengirnir'], ['/stod-vodvar/taug', 'Taugarnar í vöðvunum']], m: { p: [0.84, -3, 0.38], h: 70 } },
  { k: 'dul', d: 1, n: 'Dultaugakerfi', synd: { drift: 0.9, sef: 0.9 }, t: 'Ósjálfráð stjórn á sléttum vöðvum, hjarta og kirtlum. Tvær hreyfitaugafrumur í röð tengjast yfirleitt í hnoði utan miðtaugakerfis.', b: 'Gr 38, 39; Gu 729; Me 68', leid: [['/heili/dul', 'Dul: togstreitan']], m: { p: [-0.5, 3, 0.45], h: -75 } },
  { k: 'drift', d: 2, n: 'Driftaugakerfi', synd: { drift: 1, maena: 0.6 }, t: 'Kemur úr brjóst- og efsta lendarhluta mænu (T1–L2). Hnoðin liggja nálægt hryggnum og kerfið virkjar líkamann til átaka.', b: 'Gr 39, 40; Gu 729; Me 68', leid: [['/heili/drif', 'Drif: Flóttinn']], m: { p: [-0.3, 4.6, 0.1], h: -85 } },
  { k: 'sef', d: 2, n: 'Seftaugakerfi', synd: { sef: 1, maena: 0.4 }, t: 'Kemur úr heilastofni (heilataugar III, VII, IX og X) og spjaldhluta mænu (S2–4). Um 75% þráðanna eru í flökkutauginni og hnoðin eru yfirleitt í vegg líffæranna eða rétt við þau.', b: 'Gr 39, 45, 46; Gu 730, 731', leid: [['/heili/sef', 'Sef: hættan er liðin']], m: { p: [0.26, 5.6, 0.06], h: 80 } },
  { k: 'ens', d: 2, n: 'Þarmataugakerfi', synd: { ens: 1 }, t: 'Tvö samofin tauganet í vegg meltingarvegarins með álíka mörgum taugafrumum og öll mænan. Stýrir hreyfingum og seyti þarmanna sjálfstætt en tekur við merkjum frá drif- og seftaugum.', b: 'Gr 47, 48; Gu 755', leid: [['/heili/tharmar', 'Þarmarnir ráða sér sjálfir'], ['/tharmar/hreyfing', 'Þarmarnir hreyfast sjálfir']], m: { p: [0.1, 1.1, 0.8], h: 70 } },
]
const HE: Horn = { fra: [0, 0.6, 32.5], a: [0, -0.7, 0] }

export default function Skipulagid({ ramma }: { ramma: Rammi }) {
  const [tre, setTre] = useState('mtk'), T = TRE.find((x) => x.k === tre)!
  const blad = <><h2>{T.n}</h2><Mal>{T.t} <H b={T.b} r={T.r} /></Mal>
    <div className="takkar">{T.leid.map(([slod, texti], i) => <button key={slod + texti} type="button" className={i ? '' : 'adal'} onClick={() => stokkva(slod)}>{texti}</button>)}</div>
    <p className="undirtitill">Smelltu á kerfi á líkamanum eða í trénu.</p>
    <div className="taugatre">{TRE.map((x) => <button key={x.k} type="button" style={{ marginLeft: x.d * 22 }} aria-pressed={x.k === tre} onClick={() => setTre(x.k)}>{x.n}</button>)}</div></>
  return <Leiksvid {...ramma} lykill={`kerfi${tre}`} stadur={T.n} blad={blad}>
    <Strigi key="l" horn={HE} hlidrun={0.07} ljomi={0.35} max={44} lysing="Líkami með taugum"><Suspense fallback={null}>
      <Taugalikami synd={T.synd} valid={null} stada={null} svar={false} />
      {TRE.filter((x) => x.m).map((x) => <Merki key={x.k} position={x.m!.p} hlid={x.m!.h} texti={x.n} flokkur={x.k === tre ? 'lina fremst' : 'lina'} onSmell={() => setTre(x.k)} />)}
    </Suspense></Strigi>
  </Leiksvid>
}

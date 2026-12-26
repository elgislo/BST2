/** Flipinn Drif eða sef: hundur eltir þig eða þú hvílist eftir mat, og þú segir hvað líffærin gera. */
import { Suspense, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { LIT_T, Taugalikami } from '../heili/Senur'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { stokkva } from '../svid/leid'

const AHRIF: Record<string, { d: string; s: string; q: string; dx: string; sx: string }> = {
  auga: { q: 'Hvað gerir sjáaldrið?', d: 'Víkkar', s: 'Þrengist', dx: 'Geislavöðvi lithimnunnar dregst saman.', sx: 'Hringvöðvi lithimnunnar dregst saman.' },
  hjarta: { q: 'Hvað gerir hjartað?', d: 'Slær hraðar og fastar', s: 'Slær hægar', dx: 'Bæði gáttir og hvolf dragast fastar saman.', sx: 'Asetýlkólín hægir á hjartslættinum.' },
  berkjur: { q: 'Hvað gera berkjurnar?', d: 'Víkka', s: 'Þrengjast', dx: 'Slétti vöðvinn slaknar og loftið á greiðari leið.', sx: 'Slétti vöðvinn dregst saman.' },
  munnvatn: { q: 'Hvað verður um munnvatnið?', d: 'Það minnkar', s: 'Það eykst', dx: 'Þess vegna þornar munnurinn þegar þú ert stressuð eða stressaður.', sx: 'Munnvatnið undirbýr meltinguna.' },
  magi: { q: 'Hvað gerist í maga og þörmum?', d: 'Hreyfingar minnka og hringvöðvar herpast', s: 'Hreyfingar aukast og hringvöðvar slaka á', dx: 'Meltingin getur beðið.', sx: 'Meltingin er á fullu.' },
  lifur: { q: 'Hvað gerir lifrin við sykurinn?', d: 'Brýtur glýkógen í glúkósa', s: 'Geymir hann sem glýkógen', dx: 'Glúkósinn fer í blóðið og verður að orku.', sx: 'Hún eykur líka gallseyti.' },
  bris: { q: 'Hvað gerir brisið?', d: 'Seytir glúkagoni en minna insúlíni og ensímum', s: 'Seytir insúlíni og meltingarensímum', dx: 'Blóðsykurinn hækkar.', sx: 'Næringin er melt og geymd.' },
  bladra: { q: 'Hvað gerir þvagblaðran?', d: 'Veggurinn slaknar og innri hringvöðvinn herpist', s: 'Veggurinn dregst saman og innri hringvöðvinn slaknar', dx: 'Þvagið situr kyrrt.', sx: 'Blaðran tæmist.' },
  merg: { q: 'Hvað gerir nýrnahettumergurinn?', d: 'Losar adrenalín og noradrenalín', s: 'Engin þekkt áhrif', dx: 'Fyrirhnoðafruman nær alla leið. Hormónin lengja áhrifin.', sx: 'Seftaugakerfið hefur engin þekkt áhrif þar.' },
  sviti: { q: 'Hvað gera svitakirtlarnir?', d: 'Seyta meira', s: 'Engin þekkt áhrif', dx: 'Svitinn eykst.', sx: 'Seftaugakerfið hefur engin þekkt áhrif þar.' },
}
const ROD = Object.keys(AHRIF)
const AN: Horn = { fra: [2.6, 4.2, 15.6], a: [0, 3.35, 0] }
const sam = <T,>(a: T[]) => [...a].map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1])

export default function Ans({ ramma }: { ramma: Rammi }) {
  const [stada, setStada] = useState<'drif' | 'sef'>('drif'), [ai, setAi] = useState(0), [asvar, setAsvar] = useState('')
  const org = ROD[ai], A = org ? AHRIF[org] : null, rettA = A ? (stada === 'drif' ? A.d : A.s) : '', ak = useMemo(() => (A ? sam([A.d, A.s]) : []), [ai])
  const byrja = (s: 'drif' | 'sef') => { setStada(s); setAi(0); setAsvar('') }
  const blad = (
    <><div className="valkostir i-rod"><button type="button" aria-pressed={stada === 'drif'} onClick={() => byrja('drif')}>Hundur eltir þig</button><button type="button" aria-pressed={stada === 'sef'} onClick={() => byrja('sef')}>Þú hvílist eftir mat</button></div>
      {A ? <><p className="talning">{stada === 'drif' ? 'Driftaugakerfið' : 'Seftaugakerfið'}, {ai + 1} / {ROD.length}</p><h2>{A.q}</h2><div className="valkostir">{ak.map((x) => <button key={x} type="button" className={asvar ? (x === rettA ? 'svar-rett' : x === asvar ? 'svar-rangt' : 'dauft') : ''} onClick={() => { if (!asvar) setAsvar(x) }}>{x}</button>)}</div>
        {asvar && <><Mal>{stada === 'drif' ? A.dx : A.sx} <H b="Gu 734, 735; Me 69" /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => { setAi(ai + 1); setAsvar('') }}>Næsta</button></div></>}</>
        : <><h2>{stada === 'drif' ? 'Tilbúin í átök' : 'Hvíld og melting'}</h2><Mal>{stada === 'drif' ? 'Driftaugakerfið virkjar orkuforða, hækkar hjartslátt og þrýsting og sendir blóð til vöðva. Adrenalín úr nýrnahettumerg lengir áhrifin um allan líkamann.' : 'Seftaugakerfið hægir á hjartanu, örvar meltingu og sparar orku. Hnoðin liggja við sjálf líffærin svo áhrifin verða staðbundnari.'} <H b="Gu 731, 734, 736; Me 68" /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => byrja(stada === 'drif' ? 'sef' : 'drif')}>{stada === 'drif' ? 'Prófa hvíldina' : 'Prófa flóttann'}</button></div></>}
      <ul className="lykill"><li><i style={{ background: stada === 'drif' ? LIT_T.driftF : LIT_T.sefF }} />Fyrirhnoðafruma, {stada === 'drif' ? 'stutt' : 'löng'}</li><li><i style={{ background: stada === 'drif' ? LIT_T.driftE : LIT_T.sefE }} />Eftirhnoðafruma, {stada === 'drif' ? 'löng' : 'stutt'}</li></ul>
      <div className="takkar"><button type="button" onClick={() => stokkva('/heili/drif')}>Drif: Flóttinn</button></div></>
  )
  return <Leiksvid {...ramma} lykill={`ans${stada}${ai}`} blad={blad}>
    <Strigi key="l" horn={AN} hlidrun={0.1} ljomi={0.35} max={44} lysing="Líkami með taugum"><Suspense fallback={null}>
      <Taugalikami synd={{}} stada={stada} valid={A ? org : null} svar={!!asvar} />
    </Suspense></Strigi>
  </Leiksvid>
}

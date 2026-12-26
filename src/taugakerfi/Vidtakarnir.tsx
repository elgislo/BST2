/** Flipinn Viðtakarnir: hvaða boðefni setjast á hvaða viðtaka og hvaða líffæri lýsast. */
import { Suspense, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Taugalikami } from '../heili/Senur'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'

/** Viðtakarnir sem boðefni dultaugakerfisins setjast á. Taflan er úr Guyton 733 og 736. */
const VIDTAKAR: { id: string; n: string; bod: string; t: string; liff: string[]; b: string }[] = [
  { id: 'a1', n: 'α1', bod: 'Noradrenalín', t: 'Dregur saman slétta vöðva. Æðar þrengjast, sjáaldrið víkkar, hringvöðvar í þörmum og þvagblöðru herpast og hárin rísa.', liff: ['auga', 'magi', 'bladra'], b: 'Gu 733, 734' },
  { id: 'a2', n: 'α2', bod: 'Noradrenalín', t: 'Situr meðal annars á taugaendanum sjálfum og hemur frekari losun boðefnis. Þannig heldur kerfið aftur af sér.', liff: [], b: 'Gu 733' },
  { id: 'b1', n: 'β1', bod: 'Noradrenalín og adrenalín', t: 'Hraðar hjartslættinum og eykur kraft hjartavöðvans. Hann losar líka fitu úr fituvef.', liff: ['hjarta'], b: 'Gu 733, 734' },
  { id: 'b2', n: 'β2', bod: 'Adrenalín', t: 'Slakar á sléttum vöðvum. Berkjur víkka, æðar í vöðvum víkka, þarmar og blöðruveggur slakna, og lifrin losar glúkósa úr glýkógeni.', liff: ['berkjur', 'lifur', 'magi', 'bladra'], b: 'Gu 733, 734' },
  { id: 'b3', n: 'β3', bod: 'Noradrenalín og adrenalín', t: 'Er einkum á fituvef og kveikir varmamyndun.', liff: [], b: 'Gu 733' },
  { id: 'm', n: 'Múskarínviðtaki', bod: 'Asetýlkólín', t: 'Er á öllum líffærum sem eftirhnoðafrumur með asetýlkólín örva: allt seftaugakerfið, og líka svitakirtlarnir, sem fá driftaugar en nota samt asetýlkólín.', liff: ['auga', 'munnvatn', 'hjarta', 'berkjur', 'magi', 'bladra', 'sviti'], b: 'Gu 731, 733' },
  { id: 'n', n: 'Nikótínviðtaki', bod: 'Asetýlkólín', t: 'Er í öllum taugahnoðum dultaugakerfisins, á frumum nýrnahettumergsins og í taugavöðvamótum beinagrindarvöðva.', liff: ['merg'], b: 'Gu 733' },
]
const VD: Horn = { fra: [2.3, 4.1, 18.8], a: [0, 3.3, 0] }
const BAEDI = { drift: 0.4, sef: 0.4 }

export default function Vidtakarnir({ ramma }: { ramma: Rammi }) {
  const [vi, setVi] = useState(0), V = VIDTAKAR[vi]
  const blad = (
    <><h2>{V.n}</h2><Mal className="meginmal lagmark">{V.t} <H b={V.b} /></Mal>
      <p className="domur" role="status">Boðefnið er {V.bod.toLowerCase()}{V.liff.length ? ` · ${V.liff.length} staðir lýsa` : ''}</p>
      <div className="valkostir i-rod">{VIDTAKAR.map((x, k) => <button key={x.id} type="button" aria-pressed={k === vi} onClick={() => setVi(k)}>{x.n}</button>)}</div>
      <Mal className="smatt">Driftaugakerfið notar noradrenalín á alla þessa staði nema svitakirtla og hnoðin, og adrenalín úr nýrnahettumergnum berst með blóðinu á sömu viðtaka. Seftaugakerfið notar asetýlkólín alls staðar. <H b="Gu 731, 736" /></Mal></>
  )
  return <Leiksvid {...ramma} lykill={`vidtakar${vi}`} blad={blad}>
    <Strigi key="l" horn={VD} hlidrun={0.1} ljomi={0.35} max={44} lysing="Líkami með taugum"><Suspense fallback={null}>
      <Taugalikami synd={BAEDI} valid={null} stada={null} svar={false} hopur={V.liff.length ? V.liff : undefined} />
    </Suspense></Strigi>
  </Leiksvid>
}

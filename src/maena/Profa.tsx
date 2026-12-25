import { Suspense } from 'react'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Hryggur, Maena } from './Likon'
import { SPURN } from './spurn'

export default function Profa({ ramma }: { ramma: Rammi }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}><Strigi horn={{ fra: [-5, 4.2, -13], a: [0, 3, -0.3] }} hlidrun={0.12} min={3} max={30} ljomi={0.25} lysing="Hryggsúla með mænu og taugum"><Suspense fallback={null}><Hryggur birta={0.28} /><Maena litud={0.6} /></Suspense></Strigi></Leiksvid>
}

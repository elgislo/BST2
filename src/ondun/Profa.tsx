import { Suspense, useEffect } from 'react'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Brjost, nullstilla } from './Senur'
import { SPURN } from './spurn'

const BR: Horn = { fra: [0.4, 3.9, 13], a: [0, 3.8, 0] }
export default function Profa({ ramma }: { ramma: Rammi }) {
  useEffect(() => { nullstilla() }, [])
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}><Strigi horn={BR} hlidrun={0.12} max={30} ljomi={0.3} lysing="Brjóstkassi sem andar"><Suspense fallback={null}><Brjost rif={0.3} lunga={0.9} /></Suspense></Strigi></Leiksvid>
}

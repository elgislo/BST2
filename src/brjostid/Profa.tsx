import { Suspense } from 'react'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Brjostid, MJO } from './Likon'
import { SPURN } from './spurn'

export default function Profa({ ramma }: { ramma: Rammi }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}><Strigi horn={{ fra: MJO ? [-34, 5, 13] : [-28, 4, 11], a: MJO ? [0, -3, 1.6] : [0, 0, 1.6] }} hlidrun={0.12} max={80} ljomi={0.2} lysing="Brjóst skorið í miðju"><Suspense fallback={null}><Brjostid stig={{ gangar: 1, bledlar: 0.85, mjolk: 0.8, rennsli: 0.6 }} /></Suspense></Strigi></Leiksvid>
}

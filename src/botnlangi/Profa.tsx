import { Suspense, useEffect, useState } from 'react'
import type { Rammi } from '../lifur/efni'
import { Utlina } from '../magi/Likami'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { MJO, type Lega } from './form'
import { Kvidur, Mjadmagrind, Totan } from './Likon'
import { SPURN } from './spurn'

const LEGUR: Lega[] = ['grind', 'dausg', 'likan']
/** Botnlanginn sveiflast á milli þeirra staða sem hann getur legið á. */
function Senan() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((q) => (q + 1) % LEGUR.length), 2600); return () => clearInterval(t) }, [])
  return <><Utlina styrkur={0.22} /><Mjadmagrind birta={0.4} /><Kvidur birta={0.07} ristill={0.75} /><Totan lega={LEGUR[i]} ljos={0.18} /></>
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}><Strigi horn={{ fra: [-0.2, 0.8, MJO ? 7.4 : 5.2], a: [MJO ? -0.5 : -0.35, MJO ? -0.4 : 0.3, 0.1] }} hlidrun={0.12} min={2} max={30} lysing="Botnlanginn og ristillinn í gegnsæjum líkama"><Suspense fallback={null}><Senan /></Suspense></Strigi></Leiksvid>
}

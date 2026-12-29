import { Suspense, useState } from 'react'
import { Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import Heilataugar, { HLUTIR } from './Heilataugar'
import { Hryggur, Maena } from './Likon'
import { SPURN } from './spurn'
import Thversnid, { HLUTAR } from './Thversnid'

type Hamur = 'spurningar' | 'snid' | 'taugar'
/** Hliðarhornið er aðeins í brjósthlutanum og sést ekki í sneiðinni sem leikurinn notar. */
const SNID = HLUTAR.filter((x) => x.id !== 'hlidarhorn')
export default function Profa({ ramma }: { ramma: Rammi }) {
  const [ham, setHam] = useState<Hamur>('spurningar'), snid = useNafnaleikur(SNID, { fjoldi: 8, adeinsNafn: true, lokatexti: 'Spurningar' }), taugar = useNafnaleikur(HLUTIR, { fjoldi: 12, lokatexti: 'Spurningar' })
  // Þegar hætt er í leiknum taka spurningarnar við.
  const h: Hamur = ham === 'snid' && snid.virkt ? 'snid' : ham === 'taugar' && taugar.virkt ? 'taugar' : 'spurningar'
  const val = <Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['snid', 'Þversniðið'], ['taugar', 'Heilataugarnar']]} gildi={h} velja={(x) => { if (x === h) return; snid.haetta(); taugar.haetta(); setHam(x); if (x === 'snid') snid.byrja(); if (x === 'taugar') taugar.byrja() }} />
  if (h === 'snid') return <Thversnid ramma={ramma} leikur={snid} val={val} />
  if (h === 'taugar') return <Heilataugar ramma={ramma} leikur={taugar} val={val} />
  return <Leiksvid {...ramma} lykill="prof" blad={<>{val}<Prof spurningar={SPURN} /></>}><Strigi horn={{ fra: [-5, 4.2, -13], a: [0, 3, -0.3] }} hlidrun={0.12} min={3} max={30} ljomi={0.25} lysing="Hryggsúla með mænu og taugum"><Suspense fallback={null}><Hryggur birta={0.28} /><Maena litud={0.6} /></Suspense></Strigi></Leiksvid>
}

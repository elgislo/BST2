/** Flipinn Dul. Undirsíður: togid (reipið, og leikurinn á #/heili/dul/togid/leikur) og vidtakar.
 * Hermunin er í dulherma.ts og dulvidt.ts, prófuð í dulprof.mjs. */
import { useEffect, useState } from 'react'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import { DulTog } from './DulTog'
import { DulLeikur } from './DulLeikur'
import { DulVidtakar } from './DulVidtakar'
import '../heilinn/heilinn.css'
import './dul.css'

type Undir = 'togid' | 'vidtakar'
const UNDIR: [Undir, string][] = [['togid', 'Togið'], ['vidtakar', 'Viðtakarnir']]
const lesa = () => ({ u: undirslod(['togid', 'vidtakar'] as const, 'togid'), leikur: location.hash.split('/')[4] === 'leikur' })

export default function Dul({ ramma }: { ramma: Rammi }) {
  const [{ u, leikur }, set] = useState(lesa)
  useEffect(() => { const f = () => { if (location.hash.split('/')[2] === 'dul') set(lesa()) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  const undir = <Takkar merki="Sýn" kostir={UNDIR} gildi={u} velja={(k) => { location.hash = `/heili/dul/${k}` }} />
  return <div className="dulid">{u === 'vidtakar' ? <DulVidtakar key="v" ramma={ramma} undir={undir} />
    : leikur ? <DulLeikur key="l" ramma={ramma} haetta={() => { location.hash = '/heili/dul/togid' }} />
    : <DulTog key="t" ramma={ramma} undir={undir} onLeikur={() => { location.hash = '/heili/dul/togid/leikur' }} />}</div>
}

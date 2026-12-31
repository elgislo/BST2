import { Suspense, useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Steinefnin, Vitaminin } from './Efnin'
import { HORN, Kort, SMA } from './Kort'
import Naeringin from './Naeringin'
import Orkan from './Orkan'
import { SPURN } from './spurn'

const Profa = ({ ramma }: { ramma: Rammi }) => <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}>
  <Strigi horn={HORN} hlidrun={0.08} simavidd={1.5} ljomi={0.35} lysing="Líkaminn með meltingarfærunum"><Suspense fallback={null}><Kort lyst={[...SMA, 'lifur']} nofn={false} /></Suspense></Strigi>
</Leiksvid>

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['naeringin', 'Næringin', Naeringin], ['vitamin', 'Vítamínin', Vitaminin], ['steinefni', 'Steinefnin', Steinefnin], ['orkan', 'Orkan', Orkan], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Naering({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'naering') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Næringin', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/naering/${h}` } }} />
}

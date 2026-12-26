import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Aevin from './Aevin'
import Barnid from './Barnid'
import Bolgan from './Bolgan'
import Gjofin from './Gjofin'
import Liffaerid from './Liffaerid'
import Losunin from './Losunin'
import Mjolkin from './Mjolkin'
import Modirin from './Modirin'
import Profa from './Profa'
import Sogaedarnar from './Sogaedarnar'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['liffaerid', 'Líffærið', Liffaerid], ['aevin', 'Yfir ævina', Aevin], ['mjolkin', 'Mjólkin', Mjolkin], ['losun', 'Losunin', Losunin], ['gjofin', 'Gjöfin', Gjofin], ['barnid', 'Hvað barnið fær', Barnid], ['modirin', 'Hvað móðirin gefur', Modirin], ['sogaedar', 'Sogæðarnar', Sogaedarnar], ['bolgan', 'Brjóstabólga', Bolgan], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Brjostid({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'brjostid') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Brjóstið', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/brjostid/${h}` } }} />
}

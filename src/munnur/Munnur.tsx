import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Barkakylid from './Barkakylid'
import Bilun from './Bilun'
import BragdFlipi from './Bragd'
import Kyngin from './Kyngin'
import Profa from './Profa'
import Roddin from './Roddin'
import Snidid from './Snidid'
import Talid from './Talid'
import Tennur from './Tennur'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['snidid', 'Í sneið', Snidid], ['tennur', 'Tennurnar', Tennur], ['bragd', 'Bragðið', BragdFlipi], ['kyngin', 'Kyngingin', Kyngin], ['barkakyli', 'Barkakýlið', Barkakylid], ['roddin', 'Röddin', Roddin], ['talid', 'Talið', Talid], ['bilun', 'Bilun', Bilun], ['profa', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Munnur({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'munnur') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Munnur og rödd', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/munnur/${h}` } }} />
}

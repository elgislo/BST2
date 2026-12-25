import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Attin from './Attin'
import Bogagongin from './Bogagongin'
import Harfruman from './Harfruman'
import Heyrnarbrautin from './Heyrnarbrautin'
import Heyrnin from './Heyrnin'
import Kristallarnir from './Kristallarnir'
import Kudungurinn from './Kudungurinn'
import Liffaerid from './Liffaerid'
import Midra from './Midra'
import Profa from './Profa'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['liffaerid', 'Líffærið', Liffaerid], ['midra', 'Miðeyrað', Midra], ['kudungur', 'Kuðungurinn', Kudungurinn], ['harfruma', 'Hárfruman', Harfruman], ['heyrnin', 'Heyrnin', Heyrnin], ['attin', 'Áttin', Attin], ['braut', 'Heyrnarbrautin', Heyrnarbrautin], ['bogagong', 'Bogagöngin', Bogagongin], ['kristallar', 'Kristallarnir', Kristallarnir], ['profa', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Eyrad({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'eyra') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Eyrað', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/eyra/${h}` } }} />
}

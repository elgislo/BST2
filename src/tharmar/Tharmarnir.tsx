import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Gestirnir from './Gestirnir'
import Hreyfingin from './Hreyfingin'
import Liffaerid from './Liffaerid'
import Endastodin from './Endastodin'
import Endurnyjun from './Endurnyjun'
import Profa from './Profa'
import Totan from './Totan'
import Yfirbord from './Yfirbord'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['liffaerid', 'Líffærið', Liffaerid], ['yfirbord', 'Yfirborðið', Yfirbord], ['totan', 'Totan', Totan], ['endurnyjun', 'Endurnýjunin', Endurnyjun], ['hreyfing', 'Hreyfingin', Hreyfingin], ['endastod', 'Endastöðin', Endastodin], ['gestir', 'Bakteríurnar', Gestirnir], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : 'liffaerid' }

export default function Tharmarnir({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'tharmar') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Þarmarnir', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/tharmar/${h}` } }} />
}

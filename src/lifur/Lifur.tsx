import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from './efni'
import Afeitrun from './Afeitrun'
import Bladka from './Bladka'
import Endurnyjun from './Endurnyjun'
import Gall from './Gall'
import Liffaerid from './Liffaerid'
import Profa from './Profa'
import Vertu from './Vertu'
import './lifur.css'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['liffaerid', 'Líffærið', Liffaerid], ['bladka', 'Blaðkan', Bladka], ['vertu', 'Vertu lifrin', Vertu], ['afeitrun', 'Afeitrun', Afeitrun], ['gall', 'Gall og gula', Gall], ['endurnyjun', 'Endurnýjun', Endurnyjun], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : 'liffaerid' }

export default function Lifur({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'lifur') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Lifrin', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/lifur/${h}` } }} />
}

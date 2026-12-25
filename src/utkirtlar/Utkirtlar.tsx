import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Bilun from './Bilun'
import Brjostid from './Brjostid'
import Kirtilfruman from './Kirtilfruman'
import Liffaerid from './Liffaerid'
import Losunin from './Losunin'
import Mjolkin from './Mjolkin'
import Munnvatnid from './Munnvatnid'
import Profa from './Profa'
import Tarin from './Tarin'
import Taugarnar from './Taugarnar'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['liffaerid', 'Líffærin', Liffaerid], ['munnvatn', 'Munnvatnið', Munnvatnid], ['fruma', 'Kirtilfruman', Kirtilfruman], ['taugar', 'Taugarnar', Taugarnar], ['tarin', 'Tárin', Tarin], ['brjostid', 'Brjóstið', Brjostid], ['mjolkin', 'Mjólkin', Mjolkin], ['losun', 'Losunin', Losunin], ['bilun', 'Bilun', Bilun], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Utkirtlar({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'utkirtlar') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Útkirtlarnir', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/utkirtlar/${h}` } }} />
}

import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Bilun from './Bilun'
import Braut from './Braut'
import Loftid from './Loftid'
import Lyktin from './Lyktin'
import Profa from './Profa'
import Skeljar from './Skeljar'
import Skutar from './Skutar'
import Slimid from './Slimid'
import Snidid from './Snidid'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['snidid', 'Líffærið', Snidid], ['loftid', 'Loftið', Loftid], ['slimid', 'Slímið', Slimid], ['skeljar', 'Nefskeljarnar', Skeljar], ['lyktin', 'Lyktin', Lyktin], ['braut', 'Til heilans', Braut], ['holur', 'Skútarnir', Skutar], ['bilun', 'Bilun', Bilun], ['profa', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }
export default function Nefid({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => { const f = () => { if (location.hash.split('/')[1] === 'nef') setHam(lesa()) }; addEventListener('hashchange', f); return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' } }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Nefið', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/nef/${h}` } }} />
}

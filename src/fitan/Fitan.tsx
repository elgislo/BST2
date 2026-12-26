import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Bilun from './Bilun'
import Bodin from './Bodin'
import Bruna from './Bruna'
import Fruman from './Fruman'
import Innogut from './Innogut'
import Profa from './Profa'
import Stadirnir from './Stadirnir'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['stadirnir', 'Hvar hún er', Stadirnir], ['fruman', 'Fitufruman', Fruman], ['innogut', 'Inn og út', Innogut], ['bodin', 'Boðin til heilans', Bodin], ['bruna', 'Brúna fitan', Bruna], ['bilun', 'Þegar hún bilar', Bilun], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Fitan({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'fitan') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Fitan', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/fitan/${h}` } }} />
}

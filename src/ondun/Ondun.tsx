import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Andadu from './Andadu'
import Bilun from './Bilun'
import Blodflaedi from './Blodflaedi'
import Flutningur from './Flutningur'
import Haed from './Haed'
import Hreinsun from './Hreinsun'
import Liffaerid from './Liffaerid'
import Loftvegir from './Loftvegir'
import Lungun from './Lungun'
import Profa from './Profa'
import Skipti from './Skipti'
import Spennan from './Spennan'
import Stjorn from './Stjorn'
import './ondun.css'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['liffaerid', 'Líffærið', Liffaerid], ['lungun', 'Lungnablöðin', Lungun], ['vegir', 'Loftvegir', Loftvegir], ['hreinsun', 'Hreinsun', Hreinsun], ['anda', 'Andaðu', Andadu], ['spenna', 'Spennan', Spennan], ['skipti', 'Loftskipti', Skipti], ['flutningur', 'Flutningur', Flutningur], ['blodflaedi', 'Blóðflæði', Blodflaedi], ['stjorn', 'Stjórn', Stjorn], ['haed', 'Fjall og haf', Haed], ['bilun', 'Bilun', Bilun], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Ondun({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'ondun') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Lungun', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/ondun/${h}` } }} />
}

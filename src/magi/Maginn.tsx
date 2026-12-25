import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Hnodari from './Hnodari'
import Kirtill from './Kirtill'
import Kveikja from './Kveikja'
import Liffaerid from './Liffaerid'
import Profa from './Profa'
import Slimvorn from './Slimvorn'
import Uppkost from './Uppkost'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['liffaerid', 'Líffærið', Liffaerid], ['hnodari', 'Hnoðarinn', Hnodari], ['kirtill', 'Kirtillinn', Kirtill], ['kveikja', 'Hver kveikir?', Kveikja], ['vorn', 'Slímvörnin', Slimvorn], ['uppkost', 'Uppköst', Uppkost], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : 'liffaerid' }

export default function Maginn({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'magi') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Maginn', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/magi/${h}` } }} />
}

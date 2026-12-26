import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Adlogun from './Adlogun'
import Brautin from './Brautin'
import Hiti from './Hiti'
import Nemarnir from './Nemarnir'
import Pacini from './Pacini'
import Profa from './Profa'
import Sarsauki from './Sarsauki'
import Stoduskyn from './Stoduskyn'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [
  ['nemarnir', 'Nemarnir í húðinni', Nemarnir],
  ['pacini', 'Frá þrýstingi í rafboð', Pacini],
  ['adlogun', 'Aðlögun og titringur', Adlogun],
  ['hiti', 'Hiti og kuldi', Hiti],
  ['sarsauki', 'Sársauki og kláði', Sarsauki],
  ['stoduskyn', 'Stöðuskyn', Stoduskyn],
  ['brautin', 'Leiðin í heilann', Brautin],
  ['profa', 'Prófa mig', Profa],
]

const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Snertiskyn({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'snertiskyn') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Snertiskynið', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/snertiskyn/${h}` } }} />
}

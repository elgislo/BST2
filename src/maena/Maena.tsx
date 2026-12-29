import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Bilun from './Bilun'
import Brautir from './Brautir'
import Heilataugar from './Heilataugar'
import Himnur from './Himnur'
import Hudgeirar from './Hudgeirar'
import Maenan from './Maenan'
import Profa from './Profa'
import Skadi from './Skadi'
import Skodun from './Skodun'
import Thversnid from './Thversnid'
import Vidbragd from './Vidbragd'
import '../lifur/lifur.css'
import './maena.css'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['maenan', 'Mænan', Maenan], ['thversnid', 'Þversnið', Thversnid], ['himnur', 'Himnur', Himnur], ['brautir', 'Brautir', Brautir], ['vidbragd', 'Viðbragð', Vidbragd], ['geirar', 'Húðgeirar', Hudgeirar], ['skadi', 'Mænuskaði', Skadi], ['heilataugar', 'Heilataugar', Heilataugar], ['skodun', 'Skoðun', Skodun], ['bilun', 'Bilun', Bilun], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Maena({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'maena') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Mænan', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/maena/${h}` } }} />
}

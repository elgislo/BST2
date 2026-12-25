import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Fokus from './Fokus'
import Liffaerid from './Liffaerid'
import Litirnir from './Litirnir'
import Ljosop from './Ljosop'
import Sjonhimnan from './Sjonhimnan'
import Profa from './Profa'
import Sjonbrautin from './Sjonbrautin'
import Stafurinn from './Stafurinn'
import Vodvar from './Vodvar'
import Vokvi from './Vokvi'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['liffaerid', 'Líffærið', Liffaerid], ['fokus', 'Fókusinn', Fokus], ['ljosop', 'Ljósopið', Ljosop], ['vokvi', 'Augnvökvinn', Vokvi], ['sjonhimna', 'Sjónhimnan', Sjonhimnan], ['stafur', 'Stafurinn', Stafurinn], ['litir', 'Litirnir', Litirnir], ['vodvar', 'Vöðvarnir', Vodvar], ['sjonbraut', 'Sjónbrautin', Sjonbrautin], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Augad({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'auga') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Augað', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/auga/${h}` } }} />
}

import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Ans from './Ans'
import Flottinn from './Flottinn'
import Profa from './Profa'
import Skipulagid from './Skipulagid'
import Vidtakarnir from './Vidtakarnir'
import '../lifur/lifur.css'

/** Taugakerfið raðast eftir kerfum og hvert þeirra fær eitt verk. Nýr flipi: ein skrá hér. */
const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['kerfi', 'Skipulagið', Skipulagid], ['drif', 'Drif', Flottinn], ['ans', 'Drif eða sef', Ans], ['vidtakar', 'Viðtakarnir', Vidtakarnir], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Taugakerfi({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'heili') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Taugakerfið', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/heili/${h}` } }} />
}

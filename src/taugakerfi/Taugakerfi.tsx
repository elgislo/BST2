import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Dul from './Dul'
import Flottinn from './Flottinn'
import Mtk from './Mtk'
import Profa from './Profa'
import Sef from './Sef'
import Skipulagid from './Skipulagid'
import Tharmar from './Tharmar'
import Utk from './Utk'
import '../lifur/lifur.css'

/** Taugakerfið raðast eftir kerfum og hvert þeirra fær eitt verk. Nýr flipi: ein skrá hér. */
const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['kerfi', 'Skipulagið', Skipulagid], ['mtk', 'Miðtaugakerfið', Mtk], ['utk', 'Úttaugakerfið', Utk], ['drif', 'Drif', Flottinn], ['sef', 'Sef', Sef], ['dul', 'Dul', Dul], ['tharmar', 'Þarmarnir', Tharmar], ['prof', 'Prófa mig', Profa]]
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

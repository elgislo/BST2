import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Bilun from './Bilun'
import Eggbuid from './Eggbuid'
import Hormonid from './Hormonid'
import Liffaerin from './Liffaerin'
import Mergurinn from './Mergurinn'
import Nyrnahettan from './Nyrnahettan'
import Profa from './Profa'
import Sterarnir from './Sterarnir'
import Stjornin from './Stjornin'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['liffaerin', 'Líffærin', Liffaerin], ['eggbuid', 'Eggbúið', Eggbuid], ['hormonid', 'Hormónið', Hormonid], ['nyrnahettan', 'Nýrnahettan', Nyrnahettan], ['stjornin', 'Stýrðu kirtlinum', Stjornin], ['sterarnir', 'Sterarnir', Sterarnir], ['mergurinn', 'Mergurinn', Mergurinn], ['bilun', 'Bilun', Bilun], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Innkirtlar({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'innkirtlar') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Innkirtlarnir', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/innkirtlar/${h}` } }} />
}

import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Hreyfingin from './Hreyfingin'
import Blodflaedi from './Blodflaedi'
import Vokvinn from './Vokvinn'
import Skynjunin from './Skynjunin'
import Malid from './Malid'
import Tilfinningar from './Tilfinningar'
import Throskinn from './Throskinn'
import Profa from './Profa'
import Liffaerid from './Liffaerid'
import Leikur from './Leikur'
import Minnid from './Minnid'
import Svefninn from './Svefninn'
import '../lifur/lifur.css'
import '../ondun/ondun.css'
import './heilinn.css'

/** Nýr flipi: ein skrá hér, sjá skipulagið í athugasemd efst í hverjum flipa. */
const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['liffaerid', 'Líffærið', Liffaerid], ['hreyfing', 'Hreyfingin', Hreyfingin], ['minni', 'Minnið', Minnid], ['svefn', 'Svefninn', Svefninn], ['blodflaedi', 'Blóðflæðið', Blodflaedi], ['vokvi', 'Vökvinn', Vokvinn], ['skynjun', 'Skynjunin', Skynjunin], ['mal', 'Málið', Malid], ['tilfinningar', 'Tilfinningar', Tilfinningar], ['throski', 'Þroskinn', Throskinn], ['leikur', 'Hvar gerist það?', Leikur], ['prof', 'Prófa mig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }

export default function Heilinn({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'heilinn') setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Heilinn', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/heilinn/${h}` } }} />
}

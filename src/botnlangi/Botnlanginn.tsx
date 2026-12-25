import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Adgerd from './Adgerd'
import Bolgan from './Bolgan'
import Hlutverk from './Hlutverk'
import Liffaerid from './Liffaerid'
import Profa from './Profa'
import Veggurinn from './Veggurinn'
import Verkurinn from './Verkurinn'

const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['liffaerid', 'Líffærið', Liffaerid], ['veggurinn', 'Veggurinn', Veggurinn], ['hlutverk', 'Hlutverkið', Hlutverk], ['bolgan', 'Bólgan', Bolgan], ['verkurinn', 'Verkurinn', Verkurinn], ['adgerd', 'Meðferðin', Adgerd], ['profa', 'Prófa þig', Profa]]
const HAMIR = FLIPAR.map(([h, t]) => [h, t] as [string, string])
const lesa = () => { const u = location.hash.split('/')[2]; return HAMIR.some(([h]) => h === u) ? u : FLIPAR[0][0] }
export default function Botnlanginn({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(lesa)
  useEffect(() => { const f = () => { if (location.hash.split('/')[1] === 'botnlangi') setHam(lesa()) }; addEventListener('hashchange', f); return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' } }, [])
  const Flipi = FLIPAR.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill: 'Botnlanginn', heim, hamir: HAMIR, ham, onHam: (h) => { location.hash = `/botnlangi/${h}` } }} />
}

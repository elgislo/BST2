import type { ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import { Munnbilun } from './Bilun'
import BragdFlipi from './Bragd'
import { Flipakafli } from './Flipakafli'
import Kyngin from './Kyngin'
import Profa from './Profa'
import Snidid, { NOFN } from './Snidid'
import { SPURN } from './spurn'
import Tennur from './Tennur'

const Prof = ({ ramma }: { ramma: Rammi }) => <Profa ramma={ramma} spurningar={SPURN} nofn={NOFN} />
const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['snidid', 'Líffærið', Snidid], ['tennur', 'Tennurnar', Tennur], ['bragd', 'Bragðið', BragdFlipi], ['kyngin', 'Kyngingin', Kyngin], ['bilun', 'Bilun', Munnbilun], ['profa', 'Prófa mig', Prof]]
export default function Munnur({ heim }: { heim: () => void }) { return <Flipakafli slod="munnur" titill="Munnur og kok" flipar={FLIPAR} heim={heim} /> }

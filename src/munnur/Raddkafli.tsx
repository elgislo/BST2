import type { ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'
import Barkakylid, { NOFN } from './Barkakylid'
import { Raddbilun } from './Bilun'
import { Flipakafli } from './Flipakafli'
import Profa from './Profa'
import Roddin from './Roddin'
import { SPURN_RODD } from './spurn'
import Talid from './Talid'

const Prof = ({ ramma }: { ramma: Rammi }) => <Profa ramma={ramma} spurningar={SPURN_RODD} nofn={NOFN} />
const FLIPAR: [string, string, ComponentType<{ ramma: Rammi }>][] = [['barkakyli', 'Barkakýlið', Barkakylid], ['roddin', 'Röddin', Roddin], ['talid', 'Talið', Talid], ['bilun', 'Bilun', Raddbilun], ['profa', 'Prófa mig', Prof]]
export default function Raddkafli({ heim }: { heim: () => void }) { return <Flipakafli slod="rodd" titill="Barkakýli og rödd" flipar={FLIPAR} heim={heim} /> }

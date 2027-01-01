import { SPURN } from '../vornir/spurn'
import { Kaflasimi, type Kafli } from './Kaflasimi'
import { HLUTAR, SPJOLD, TOMT, type Stada } from './varnaspjold'

const K: Kafli<Stada> = { slod: 'varnir', heiti: 'Ónæmiskerfið', hlutar: HLUTAR, spjold: SPJOLD, tomt: TOMT, spurn: SPURN, likon: ['protein'], auka: [['Horfa á teiknimyndina', 'onaemissaga']] }
export default function VarnirSimi({ heim }: { heim: () => void }) { return <Kaflasimi heim={heim} k={K} /> }

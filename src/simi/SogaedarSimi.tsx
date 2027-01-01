import { SPURN } from '../sogaedar/spurn'
import { Kaflasimi, type Kafli } from './Kaflasimi'
import { HLUTAR, SPJOLD, TOMT, type Stada } from './sogaedaspjold'

const K: Kafli<Stada> = { slod: 'sogaedar', heiti: 'Sogæðar', hlutar: HLUTAR, spjold: SPJOLD, tomt: TOMT, spurn: SPURN, likon: [] }
export default function SogaedarSimi({ heim }: { heim: () => void }) { return <Kaflasimi heim={heim} k={K} /> }

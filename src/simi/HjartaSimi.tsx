import { SPURN } from '../hjarta/spurn'
import { Kaflasimi, type Kafli } from './Kaflasimi'
import { HLUTAR, SPJOLD, TOMT, type Stada } from './hjartaspjold'

const K: Kafli<Stada> = { slod: 'hjarta', heiti: 'Hjartað', hlutar: HLUTAR, spjold: SPJOLD, tomt: TOMT, spurn: SPURN, likon: [] }
export default function HjartaSimi({ heim }: { heim: () => void }) { return <Kaflasimi heim={heim} k={K} /> }

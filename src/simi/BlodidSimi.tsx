import { SPURN } from '../blodid/spurn'
import { HLUTAR, SPJOLD, TOMT, type Stada } from './blodspjold'
import { Kaflasimi, type Kafli } from './Kaflasimi'

const K: Kafli<Stada> = { slod: 'blodid', heiti: 'Blóðið', hlutar: HLUTAR, spjold: SPJOLD, tomt: TOMT, spurn: SPURN, likon: [] }
export default function BlodidSimi({ heim }: { heim: () => void }) { return <Kaflasimi heim={heim} k={K} /> }

import { SPURN } from '../auga/spurn'
import { HLUTAR, SPJOLD, TOMT, type Stada } from './augaspjold'
import { Kaflasimi, type Kafli } from './Kaflasimi'

const K: Kafli<Stada> = { slod: 'auga', heiti: 'Augað', hlutar: HLUTAR, spjold: SPJOLD, tomt: TOMT, spurn: SPURN, likon: ['auga', 'sjonbraut', 'heili'] }
export default function AugadSimi({ heim }: { heim: () => void }) { return <Kaflasimi heim={heim} k={K} /> }

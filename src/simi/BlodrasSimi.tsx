import { SPURN } from '../blodras/spurn'
import { HLUTAR, SPJOLD, TOMT, type Stada } from './blodrasspjold'
import { Kaflasimi, type Kafli } from './Kaflasimi'

const K: Kafli<Stada> = { slod: 'blodras', heiti: 'Blóðrásin', hlutar: HLUTAR, spjold: SPJOLD, tomt: TOMT, spurn: SPURN, likon: [] }
export default function BlodrasSimi({ heim }: { heim: () => void }) { return <Kaflasimi heim={heim} k={K} /> }

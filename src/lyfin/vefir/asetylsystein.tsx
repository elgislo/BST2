import type { Senueigindi } from '../sena'
import { Napqi as Lifrin } from './parasetamol'

/** Asetýlsýsteín fær lánaða lifrarfrumuna úr parasetamóli. Hún sýnir eitrunina og glútaþíon fyllt á, ekki sameind lyfsins. */
export const Napqi = ({ lyf }: Senueigindi) => <Lifrin lyf={lyf} nac />

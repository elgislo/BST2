import type { Senueigindi } from '../sena'
import { Saetid } from './naloxon'

/* Sama sena og hjá naloxóni, merkt svo skýrt sé að myndin sýnir naloxón en ekki naltrexón. */
export const Motlyfid = (e: Senueigindi) => <Saetid {...e} nafn="Naloxón, ekki naltrexón" />

import { Harsekkur } from '../../sjukdomar/vefir/thrymlabolur'
import type { Senueigindi } from '../sena'

/** Bensóýlperoxíð fær hársekkinn úr sjúkdómasíðu þrymlabólna: graftarbóla án lyfs, færri bakteríur með því. */
export const Bakterian = ({ lyf }: Senueigindi) => <Harsekkur s={1} stig={lyf ? 6 : 3} />

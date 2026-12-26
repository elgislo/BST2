import type { ComponentType } from 'react'
import type { Rammi } from '../../lifur/efni'
import Fjallid from './Fjallid'
import Hradinn from './Hradinn'

/** Leikirnir í Hormónunum. Þú gerir með höndunum það sem hormónið gerir. Hver leikur er til á einum stað, #/kirtlar/leikur/<id>, og aðrir kaflar vísa þangað.
 * hormon eru id úr gogn.ts. */
export interface Leikur { id: string; nafn: string; x: string; hormon: string[]; Hluti: ComponentType<{ ramma: Rammi }> }
export const LEIKIR: Leikur[] = [
  { id: 'hradinn', nafn: 'Hraðinn', x: 'Þú ert T3 og T4 og stillir hve hratt allur líkaminn gengur', hormon: ['t3'], Hluti: Hradinn },
  { id: 'fjallid', nafn: 'Fjallið', x: 'Þú ert EPO og kemur súrefninu upp á tind', hormon: ['epo'], Hluti: Fjallid },
]

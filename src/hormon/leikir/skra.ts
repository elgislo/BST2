import { lazy, type ComponentType } from 'react'
import type { Rammi } from '../../lifur/efni'

/** Leikirnir í Hormónunum. Þú gerir með höndunum það sem hormónið gerir. Hver leikur er til á einum stað, #/kirtlar/leikur/<id>, og aðrir kaflar vísa þangað.
 * hormon eru id úr gogn.ts. Hver leikur er sóttur þegar hann er opnaður. */
export interface Leikur { id: string; nafn: string; x: string; hormon: string[]; Hluti: ComponentType<{ ramma: Rammi }> }
export const LEIKIR: Leikur[] = [
  { id: 'hradinn', nafn: 'Hraðinn', x: 'Þú ert T3 og T4 og stillir hve hratt allur líkaminn gengur', hormon: ['t3'], Hluti: lazy(() => import('./Hradinn')) },
  { id: 'fjallid', nafn: 'Fjallið', x: 'Þú ert EPO og kemur súrefninu upp á tind', hormon: ['epo'], Hluti: lazy(() => import('./Fjallid')) },
  { id: 'eydimorkin', nafn: 'Eyðimörkin', x: 'Þú ert ADH, aldósterón og ANP og passar upp á vatnið og saltið', hormon: ['adh', 'aldosteron', 'anp'], Hluti: lazy(() => import('./Eydimorkin')) },
  { id: 'eggid', nafn: 'Eggið', x: 'Þú ert FSH og LH og kemur einu eggi alla leið út', hormon: ['fsh', 'lh', 'estrogen', 'progesteron', 'inhibin'], Hluti: lazy(() => import('./Eggid')) },
]

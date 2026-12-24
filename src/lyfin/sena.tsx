import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

/** Það sem hver sena í vefir/ fær. id er afbrigðið þegar fleiri en eitt lyf er undir sama nafni og k hækkar þegar boð er sent aftur. */
export interface Senueigindi { lyf: boolean; k: number; id: string }
/** Það sem línurit og leikir í textanum fá. gildi er staða sleðans. */
export interface Hlutaeigindi { gildi: number }
type Allt = Senueigindi & Hlutaeigindi

/** Senur hvers lyfs eru sóttar fyrst þegar lyfið er opnað. */
const SKRAR = import.meta.glob<Record<string, ComponentType<Allt>>>('./vefir/*.tsx'), geymt = new Map<string, LazyExoticComponent<ComponentType<Allt>>>()
export function sena(lyf: string, nafn: string) {
  const k = `${lyf}/${nafn}`, til = geymt.get(k)
  if (til) return til
  const ny = lazy(async () => { const S = (await SKRAR[`./vefir/${lyf}.tsx`]?.())?.[nafn]; if (!S) throw new Error(`vefir/${lyf}.tsx flytur ekki út ${nafn}`); return { default: S } })
  geymt.set(k, ny); return ny
}
/** Sækir senur lyfsins strax, áður en komið er að þeim. */
export const forhlada = (lyf: string) => { SKRAR[`./vefir/${lyf}.tsx`]?.().catch(() => {}) }

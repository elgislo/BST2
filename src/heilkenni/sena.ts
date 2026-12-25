import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import * as Sam from './Senur'

type Hlutur = ComponentType<any>
const SKRAR = import.meta.glob<Record<string, Hlutur>>('./vefir/*.tsx'), geymt = new Map<string, LazyExoticComponent<Hlutur>>()
/** Sena eða leikur úr vefir/<id>.tsx, eða úr Senur.tsx ef nafnið byrjar á sam/. */
export function hlutur(id: string, nafn: string): Hlutur {
  if (nafn.startsWith('sam/')) { const S = (Sam as unknown as Record<string, Hlutur>)[nafn.slice(4)]; if (!S) throw new Error(`Senur.tsx flytur ekki út ${nafn}`); return S }
  const k = `${id}/${nafn}`, til = geymt.get(k)
  if (til) return til
  const ny = lazy(async () => { const S = (await SKRAR[`./vefir/${id}.tsx`]?.())?.[nafn]; if (!S) throw new Error(`vefir/${id}.tsx flytur ekki út ${nafn}`); return { default: S } })
  geymt.set(k, ny); return ny
}
export const forhlada = (id: string) => { SKRAR[`./vefir/${id}.tsx`]?.().catch(() => {}) }

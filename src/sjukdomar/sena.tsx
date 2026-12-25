import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

/** s fer frá 0, heilbrigt, að 1, langt gengið. stig er númer stigsins í framvindunni. */
export interface Senueigindi { s: number; stig: number }
/** Senurnar eru í vefir/ hjá Sjúkdómum eða Röskunum. */
const SKRAR = Object.fromEntries(Object.entries(import.meta.glob<Record<string, ComponentType<Senueigindi>>>(['./vefir/*.tsx', '../raskanir/vefir/*.tsx'])).map(([f, s]) => [f.slice(f.lastIndexOf('/') + 1, -4), s])), geymt = new Map<string, LazyExoticComponent<ComponentType<Senueigindi>>>()
export function sena(id: string, nafn: string) {
  const k = `${id}/${nafn}`, til = geymt.get(k)
  if (til) return til
  const ny = lazy(async () => { const S = (await SKRAR[id]?.())?.[nafn]; if (!S) throw new Error(`vefir/${id}.tsx flytur ekki út ${nafn}`); return { default: S } })
  geymt.set(k, ny); return ny
}
export const forhlada = (id: string) => { SKRAR[id]?.().catch(() => {}) }

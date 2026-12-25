/** Skrá yfir heilkennin. Hver skrá í skra/ kemur sjálfkrafa inn. */
import { AHRIF, LYFLITUR } from '../lyfin/gogn'
import type { Heilkenni } from './gerd'

const skrar = import.meta.glob<Record<string, Heilkenni>>('./skra/*.ts', { eager: true })
export const HEILKENNI: Heilkenni[] = Object.entries(skrar).map(([f, m]) => {
  const id = f.slice(7, -3), l = m[id]
  if (l?.id !== id) throw new Error(`${f} á að flytja út ${id} með sama id`)
  return l
}).sort((a, b) => Number(b.id === 'yfirlit') - Number(a.id === 'yfirlit') || a.n.localeCompare(b.n, 'is'))
export const HEILK: Record<string, Heilkenni> = Object.fromEntries(HEILKENNI.map((s) => [s.id, s]))
// Ahrifakort í Ferdin.tsx flettir staðsetningum og lit upp eftir id.
for (const h of HEILKENNI) { const s = h.skref.find((x) => x.stadir); if (s) { AHRIF[h.id] = s.stadir!; LYFLITUR[h.id] = h.litur } }

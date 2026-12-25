import { AHRIF, LYFLITUR } from '../lyfin/gogn'
import type { Sjukdomur } from './gerd'

/** Safnar skránum úr skra/ í lista í stafrófsröð og skráir staðina á líkamanum. Skráin heitir sama nafni og id. */
export function safna(skrar: Record<string, Record<string, Sjukdomur>>): Sjukdomur[] {
  const L = Object.entries(skrar).map(([f, m]) => {
    const id = f.slice(7, -3), l = m[id]
    if (l?.id !== id) throw new Error(`${f} á að flytja út ${id} með sama id`)
    return l
  }).sort((a, b) => a.n.localeCompare(b.n, 'is'))
  // Ahrifakort í Ferdin.tsx flettir staðsetningum og lit upp eftir id.
  for (const s of L) { AHRIF[s.id] = s.hvar.stadir; LYFLITUR[s.id] = s.litur }
  return L
}

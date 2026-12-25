/** Skrá yfir alla sjúkdóma. Hver skrá í skra/ kemur sjálfkrafa inn. */
import { AHRIF, LYFLITUR } from '../lyfin/gogn'
import type { Flokkur, Sjukdomur } from './gerd'

const skrar = import.meta.glob<Record<string, Sjukdomur>>('./skra/*.ts', { eager: true })
export const SJUKDOMAR: Sjukdomur[] = Object.entries(skrar).map(([f, m]) => {
  const id = f.slice(7, -3), l = m[id]
  if (l?.id !== id) throw new Error(`${f} á að flytja út ${id} með sama id`)
  return l
}).sort((a, b) => a.n.localeCompare(b.n, 'is'))
export const SJUK: Record<string, Sjukdomur> = Object.fromEntries(SJUKDOMAR.map((s) => [s.id, s]))
// Ahrifakort í Ferdin.tsx flettir staðsetningum og lit upp eftir id.
for (const s of SJUKDOMAR) { AHRIF[s.id] = s.hvar.stadir; LYFLITUR[s.id] = s.litur }

/** Fyrstu fimm efnin eru með sína eigin framsetningu í Fyrstu.tsx. */
export const FYRSTU: { id: 'krabbi' | 'hiv' | 'lunga' | 'covid' | 'ofnaemi'; n: string; flokkur: Flokkur; lina: string; litur: string; leit?: string }[] = [
  { id: 'krabbi', n: 'Krabbamein', flokkur: 'krabbi', lina: 'Frá stökkbreytingu að meinvarpi', litur: '#b07ad0', leit: 'æxli' },
  { id: 'hiv', n: 'Alnæmi', flokkur: 'syking', lina: 'HIV-veiran í hjálpar-T-frumu', litur: '#7fb4ff', leit: 'hiv' },
  { id: 'lunga', n: 'Lungnabólga', flokkur: 'syking', lina: 'Blöðrurnar fyllast af vökva', litur: '#e8b06a' },
  { id: 'covid', n: 'Covid-19', flokkur: 'syking', lina: 'Veiran, bóluefnið og lungun', litur: '#8f9fb8', leit: 'kórónuveira' },
  { id: 'ofnaemi', n: 'Ofnæmi', flokkur: 'onaemi', lina: 'Mastfruman og ofnæmislost', litur: '#f0c46a' },
]

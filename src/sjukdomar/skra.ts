/** Skrá yfir alla sjúkdóma. Hver skrá í skra/ kemur sjálfkrafa inn. */
import type { Flokkur, Sjukdomur } from './gerd'
import { safna } from './safna'

export const SJUKDOMAR = safna(import.meta.glob<Record<string, Sjukdomur>>('./skra/*.ts', { eager: true }))

/** Fyrstu fimm efnin eru með sína eigin framsetningu í Fyrstu.tsx. */
export const FYRSTU: { id: 'krabbi' | 'hiv' | 'lunga' | 'covid' | 'ofnaemi'; n: string; flokkur: Flokkur; lina: string; litur: string; leit?: string; lif?: string[] }[] = [
  { id: 'krabbi', n: 'Krabbamein', flokkur: 'krabbi', lina: 'Frá stökkbreytingu að meinvarpi', litur: '#b07ad0', leit: 'æxli' },
  { id: 'hiv', n: 'Alnæmi', flokkur: 'syking', lina: 'HIV-veiran í hjálpar-T-frumu', litur: '#7fb4ff', leit: 'hiv' },
  { id: 'lunga', n: 'Lungnabólga', flokkur: 'syking', lina: 'Blöðrurnar fyllast af vökva', litur: '#e8b06a', lif: ['lungu'] },
  { id: 'covid', n: 'Covid-19', flokkur: 'syking', lina: 'Veiran, bóluefnið og lungun', litur: '#8f9fb8', leit: 'kórónuveira', lif: ['lungu'] },
  { id: 'ofnaemi', n: 'Ofnæmi', flokkur: 'onaemi', lina: 'Mastfruman og ofnæmislost', litur: '#f0c46a', lif: ['lungu'] },
]

/** Skrá yfir alla sjúkdóma. Hver skrá í skra/ kemur sjálfkrafa inn. */
import type { Flokkur, Sjukdomur } from './gerd'
import { safna } from './safna'

export const SJUKDOMAR = safna(import.meta.glob<Record<string, Sjukdomur>>('./skra/*.ts', { eager: true }))

/** Ofnæmi er með sína eigin framsetningu í Fyrstu.tsx. */
export const FYRSTU: { id: 'ofnaemi'; n: string; flokkur: Flokkur; lina: string; litur: string; leit?: string; lif?: string[] }[] = [
  { id: 'ofnaemi', n: 'Ofnæmi', flokkur: 'onaemi', lina: 'Mastfruman og ofnæmislost', litur: '#f0c46a', lif: ['lungu'] },
]
